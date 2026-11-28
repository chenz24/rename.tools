import { create } from "zustand";
import type { FileMetadata, MetadataLoadState } from "@/lib/file-metadata/types";
import { upgradeCustomJsPresetRule } from "@/lib/rename/custom-js-template";
import {
	canMove,
	entryKey,
	moveFile,
	renamedFile,
	splitFilename,
} from "@/lib/rename/file-operations";
import {
	autoFixConflicts,
	computePreview,
	computePreviewAsync,
	hasEnabledCustomJsRule,
} from "@/lib/rename/rules";
import type {
	ExtensionScope,
	FileEntry,
	FileFilter,
	FilterCondition,
	PreviewResult,
	RenameRule,
	RuleConfig,
	RuleType,
} from "@/lib/rename/types";
import { getDefaultConfig } from "@/lib/rename/types";
import { taskMode, trackTaskEvent } from "@/lib/task-analytics";

export interface LogEntry {
	fileId: string;
	original: string;
	newName: string;
	status: "success" | "failed" | "skipped";
	reason?: string;
}

export interface UndoableRename {
	fileId: string;
	original: string;
	newName: string;
}

export interface UndoableBatch {
	timestamp: number;
	entries: UndoableRename[];
}

export type SortMode = "import" | "name-asc" | "name-desc" | "ext-asc" | "ext-desc";

// ── helpers ──

let nextId = 1;
const genId = () => String(nextId++);

let nextFilterId = 1;
const genFilterId = () => String(nextFilterId++);

async function parseFileEntry(
	name: string,
	handle?: FileSystemFileHandle,
	relativePath?: string,
): Promise<FileEntry> {
	const { baseName, extension } = splitFilename(name);

	let size: number | undefined;
	let modified: number | undefined;

	if (handle) {
		try {
			const file = await handle.getFile();
			size = file.size;
			modified = file.lastModified;
		} catch {
			// ignore errors
		}
	}

	return {
		id: genId(),
		name,
		baseName,
		extension,
		selected: true,
		handle,
		relativePath,
		size,
		modified,
	};
}

// 解析文件大小字符串为字节数，支持 KB/MB/GB 单位
function parseSizeValue(value: string): number | null {
	const trimmed = value.trim().toUpperCase();
	const match = trimmed.match(/^([\d.]+)\s*(B|KB|MB|GB|TB)?$/);
	if (!match) return null;
	const num = Number.parseFloat(match[1]);
	if (Number.isNaN(num)) return null;
	const unit = match[2] || "B";
	switch (unit) {
		case "B":
			return num;
		case "KB":
			return num * 1024;
		case "MB":
			return num * 1024 * 1024;
		case "GB":
			return num * 1024 * 1024 * 1024;
		case "TB":
			return num * 1024 * 1024 * 1024 * 1024;
		default:
			return num;
	}
}

// 解析日期字符串为时间戳（毫秒）
function parseDateValue(value: string): number | null {
	const trimmed = value.trim();
	if (!trimmed) return null;
	const ts = Date.parse(trimmed + "T00:00:00");
	if (Number.isNaN(ts)) return null;
	return ts;
}

// 过滤逻辑
function applyFilter(file: FileEntry, filter: FileFilter): boolean {
	if (filter.conditions.length === 0) return true;

	const active = filter.conditions.filter((condition) => condition.value.trim());
	if (!active.length) return true;
	const results = active.map((condition) => {
		const { field, operator, value, caseSensitive } = condition;

		if (field === "size") {
			const numericValue = parseSizeValue(value);
			if (numericValue === null) return true;
			const fileSize = file.size || 0;
			switch (operator) {
				case "greaterThan":
					return fileSize > numericValue;
				case "lessThan":
					return fileSize < numericValue;
				case "equals":
					return fileSize === numericValue;
				default:
					return true;
			}
		}

		if (field === "modified") {
			const dateValue = parseDateValue(value);
			if (dateValue === null) return true;
			if (file.modified === undefined) return false;
			const day = new Date(file.modified);
			const fileModified = day.setHours(0, 0, 0, 0);
			switch (operator) {
				case "greaterThan":
					return fileModified > dateValue;
				case "lessThan":
					return fileModified < dateValue;
				case "equals": {
					// 日期"等于"按天比较
					const fileDate = new Date(fileModified).toDateString();
					const targetDate = new Date(dateValue).toDateString();
					return fileDate === targetDate;
				}
				default:
					return true;
			}
		}

		let fieldValue = "";
		switch (field) {
			case "name":
				fieldValue = file.baseName;
				break;
			case "extension":
				// 去掉点号，如 ".jpg" → "jpg"
				fieldValue = file.extension ? file.extension.replace(/^\./, "") : "";
				break;
			default:
				return true;
		}

		const input = field === "extension" && operator !== "regex" ? value.replace(/^\./, "") : value;
		const compareValue = caseSensitive ? input : input.toLowerCase();
		const compareField = caseSensitive ? fieldValue : fieldValue.toLowerCase();

		switch (operator) {
			case "contains":
				return compareField.includes(compareValue);
			case "notContains":
				return !compareField.includes(compareValue);
			case "equals":
				return compareField === compareValue;
			case "notEquals":
				return compareField !== compareValue;
			case "startsWith":
				return compareField.startsWith(compareValue);
			case "endsWith":
				return compareField.endsWith(compareValue);
			case "regex":
				try {
					const regex = new RegExp(value, caseSensitive ? "" : "i");
					return regex.test(fieldValue);
				} catch {
					return false;
				}
			default:
				return true;
		}
	});

	return filter.logic === "AND" ? results.every((r) => r) : results.some((r) => r);
}

function naturalCompareName(a: string, b: string): number {
	return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function sortFileEntries(files: FileEntry[], mode: SortMode): FileEntry[] {
	const sorted = [...files];
	if (mode === "import") {
		return sorted.sort((a, b) => Number(a.id) - Number(b.id));
	}
	if (mode === "name-asc") {
		return sorted.sort((a, b) => naturalCompareName(a.name, b.name));
	}
	if (mode === "name-desc") {
		return sorted.sort((a, b) => naturalCompareName(b.name, a.name));
	}
	if (mode === "ext-asc") {
		return sorted.sort((a, b) => {
			const extA = a.extension || "";
			const extB = b.extension || "";
			if (extA === extB) return naturalCompareName(a.name, b.name);
			return extA.localeCompare(extB);
		});
	}
	if (mode === "ext-desc") {
		return sorted.sort((a, b) => {
			const extA = a.extension || "";
			const extB = b.extension || "";
			if (extA === extB) return naturalCompareName(a.name, b.name);
			return extB.localeCompare(extA);
		});
	}
	return sorted;
}

// ── derived state helpers ──

function deriveFilteredFiles(files: FileEntry[], filter: FileFilter): FileEntry[] {
	if (filter.conditions.length === 0) return files;
	return files.filter((file) => applyFilter(file, filter));
}

function deriveHasMetadata(files: FileEntry[]): boolean {
	return files.some((f) => f.metadataState === "loaded" && f.metadata != null);
}

// ── Store types ──

interface RenameState {
	// File state
	files: FileEntry[];
	sortMode: SortMode;
	filter: FileFilter;

	// Derived (cached)
	filteredFiles: FileEntry[];
	preview: PreviewResult[];
	isPreviewComputing: boolean;
	hasMetadata: boolean;

	// Preview override (auto-fix)
	_basePreview: PreviewResult[];
	hasAutoFix: boolean;

	// Rules state
	rules: RenameRule[];
	extensionScope: ExtensionScope;

	// Execution state
	executionLog: LogEntry[];
	executionProgress: { current: number; total: number } | null;
	isExecuting: boolean;
	_abortExecution: boolean;
	needsUserActivation: boolean;

	// Undo / Redo stacks
	undoStack: UndoableBatch[];
	redoStack: UndoableBatch[];
	canUndo: boolean;
	canRedo: boolean;

	// ── Actions ──
	// Files
	addFiles: (
		names: string[],
		handles?: FileSystemFileHandle[],
		relativePaths?: string[],
		options?: {
			folderPaths?: boolean;
			parents?: (FileSystemDirectoryHandle | undefined)[];
			demo?: boolean;
			sourceFiles?: File[];
		},
	) => Promise<void>;
	clearFiles: () => void;
	setScrapedNames: (names: Map<string, string>, reviewedIds?: Set<string>) => void;
	loadDemo: () => Promise<void>;
	toggleFileSelection: (id: string) => void;
	selectAll: (selected: boolean, filteredIds?: string[]) => void;
	sortFiles: (mode: SortMode) => void;

	// Rules
	addRule: (type: RuleType) => void;
	addRulesFromTemplate: (configs: RuleConfig[], scope?: ExtensionScope) => void;
	updateRule: (id: string, updates: Partial<RenameRule>) => void;
	removeRule: (id: string) => void;
	reorderRules: (newOrder: RenameRule[]) => void;
	cloneRule: (id: string) => void;
	clearRules: () => void;
	setExtensionScope: (scope: ExtensionScope) => void;

	// Metadata
	updateFileMetadata: (
		id: string,
		metadata: FileMetadata | null,
		state: MetadataLoadState,
		error?: string,
	) => void;

	// Filter
	addFilterCondition: () => void;
	updateFilterCondition: (id: string, updates: Partial<FilterCondition>) => void;
	removeFilterCondition: (id: string) => void;
	setFilterLogic: (logic: "AND" | "OR") => void;
	clearFilter: () => void;

	// Preview
	applyAutoFix: () => void;
	resetAutoFix: () => void;

	// Execution
	execute: () => Promise<void>;
	clearExecutionLog: () => void;
	confirmUserActivation: () => void;
	cancelExecution: () => void;
	undo: () => Promise<void>;
	redo: () => Promise<void>;
}

// ── Recompute derived state ──

function recomputeDerived(
	state: Pick<RenameState, "files" | "filter" | "rules" | "extensionScope">,
) {
	const filteredFiles = deriveFilteredFiles(state.files, state.filter);
	const preview = computePreview(filteredFiles, state.rules, state.extensionScope, state.files);
	const hasMetadata = deriveHasMetadata(state.files);
	const isPreviewComputing =
		hasEnabledCustomJsRule(state.rules) && filteredFiles.some((f) => f.selected);
	return {
		filteredFiles,
		hasAutoFix: false,
		_basePreview: preview,
		preview,
		hasMetadata,
		isPreviewComputing,
	};
}

// Batch UI update interval for execute / undo / redo
const EXEC_UI_UPDATE_INTERVAL = 5;

// Module-level resolver for user activation pause/resume
let _activationResolver: (() => void) | null = null;

// ── Zustand store ──

export const useRenameStore = create<RenameState>()((set, get) => {
	let previewGeneration = 0;
	let previewController: AbortController | undefined;
	let importGeneration = 0;
	let importQueue = Promise.resolve();
	let previewTimer: ReturnType<typeof setTimeout> | null = null;

	const cancelSandboxedPreview = () => {
		previewGeneration++;
		previewController?.abort();
		if (previewTimer) {
			clearTimeout(previewTimer);
			previewTimer = null;
		}
	};

	const queueSandboxedPreview = () => {
		cancelSandboxedPreview();
		const generation = previewGeneration;
		const snapshot = get();
		const needsSandbox =
			hasEnabledCustomJsRule(snapshot.rules) && snapshot.filteredFiles.some((f) => f.selected);

		if (!needsSandbox) {
			set({ isPreviewComputing: false });
			return;
		}

		set({ isPreviewComputing: true });

		previewTimer = setTimeout(() => {
			previewTimer = null;
			if (generation !== previewGeneration) return;

			const latest = get();
			const files = latest.filteredFiles.map((file) => ({ ...file }));
			const rules = JSON.parse(JSON.stringify(latest.rules)) as RenameRule[];
			const { extensionScope } = latest;

			previewController = new AbortController();
			void computePreviewAsync(files, rules, extensionScope, latest.files, previewController.signal)
				.then((basePreview) => {
					if (generation !== previewGeneration) return;
					set({ _basePreview: basePreview, preview: basePreview, isPreviewComputing: false });
				})
				.catch((error) => {
					if (generation !== previewGeneration) return;
					const failed = get()._basePreview.map((row) => ({
						...row,
						conflict: true,
						error: "customJs",
						errorDetail: String(error),
					}));
					set({ _basePreview: failed, preview: failed, isPreviewComputing: false });
				});
		}, 150);
	};

	type StoreUpdate =
		| RenameState
		| Partial<RenameState>
		| ((state: RenameState) => RenameState | Partial<RenameState>);

	const setAndQueuePreview = (updater: StoreUpdate) => {
		if (get().isExecuting) return;
		set(updater);
		queueSandboxedPreview();
	};

	async function runBatch(mode: "execute" | "undo" | "redo") {
		const state = get();
		if (state.isExecuting) return;
		const undo = mode === "undo";
		const history = (undo ? state.undoStack : state.redoStack).at(-1);
		const fileMap = new Map(state.files.map((file) => [file.id, file]));
		let entries: UndoableRename[];
		if (mode === "execute") {
			if (state.isPreviewComputing || state.preview.some((row) => row.conflict)) return;
			const selected = new Set(state.filteredFiles.filter((f) => f.selected).map((f) => f.id));
			entries = state.preview
				.filter((row) => row.hasChange && selected.has(row.fileId))
				.map(({ fileId, original, newName }) => ({ fileId, original, newName }));
		} else {
			if (!history) return;
			entries = undo ? [...history.entries].reverse() : history.entries;
		}
		if (!entries.length) return;
		cancelSandboxedPreview();
		importGeneration++;
		set({
			isExecuting: true,
			isPreviewComputing: false,
			_abortExecution: false,
			needsUserActivation: false,
			executionLog: [],
			executionProgress: { current: 0, total: entries.length },
		});
		const log: LogEntry[] = [];
		const changed = new Map<string, string>();
		const occupied = new Map<string, number>();
		for (const file of state.files) {
			const key = entryKey(file);
			occupied.set(key, (occupied.get(key) ?? 0) + 1);
		}
		for (const entry of entries) {
			if (get()._abortExecution) break;
			const file = fileMap.get(entry.fileId);
			const original = undo ? entry.newName : entry.original;
			const newName = undo ? entry.original : entry.newName;
			const row = { fileId: entry.fileId, original, newName };
			if (!file || !canMove(file.handle)) {
				log.push({ ...row, status: "skipped", reason: "No writable file handle" });
			} else {
				while (!get()._abortExecution) {
					try {
						if (file.name !== original) throw new Error("Source name has changed");
						const source = entryKey(file);
						const target = entryKey(file, newName);
						if ((occupied.get(target) ?? 0) > Number(source === target))
							throw new Error("Destination already exists");
						await moveFile(file, newName);
						occupied.set(source, occupied.get(source)! - 1);
						occupied.set(target, (occupied.get(target) ?? 0) + 1);
						changed.set(file.id, newName);
						log.push({ ...row, status: "success" });
						break;
					} catch (error) {
						const reason = error instanceof Error ? error.message : String(error);
						if (reason.includes("not allowed by the user agent") && !get()._abortExecution) {
							await new Promise<void>((resolve) => {
								_activationResolver = resolve;
								set({
									needsUserActivation: true,
									executionLog: [...log],
									executionProgress: { current: log.length, total: entries.length },
								});
							});
							continue;
						}
						log.push({ ...row, status: "failed", reason });
						break;
					}
				}
			}
			if (log.length % EXEC_UI_UPDATE_INTERVAL === 0)
				set({
					executionLog: [...log],
					executionProgress: { current: log.length, total: entries.length },
				});
		}

		let undoStack = state.undoStack;
		let redoStack = state.redoStack;
		const ordered = mode === "execute" ? entries : history!.entries;
		const done = ordered.filter((entry) => changed.has(entry.fileId));
		if (done.length) {
			const batch = { timestamp: Date.now(), entries: done };
			const remaining = ordered.filter((entry) => !changed.has(entry.fileId));
			const rest = remaining.length
				? [{ timestamp: history?.timestamp ?? batch.timestamp, entries: remaining }]
				: [];
			if (undo) {
				undoStack = [...undoStack.slice(0, -1), ...rest];
				redoStack = [...redoStack, batch];
			} else {
				undoStack = [...undoStack, batch];
				redoStack = mode === "redo" ? [...redoStack.slice(0, -1), ...rest] : [];
			}
		}
		if (mode === "execute") {
			const executionMode = taskMode(entries.map((e) => fileMap.get(e.fileId)!));
			if (executionMode !== "sample" && executionMode !== "empty")
				trackTaskEvent("rename_complete", {
					mode: executionMode,
					result: get()._abortExecution
						? "cancelled"
						: done.length === entries.length
							? "success"
							: done.length
								? "partial"
								: "failure",
				});
		}
		set((state) => {
			const updated = state.files.map((file) =>
				changed.has(file.id) ? renamedFile(file, changed.get(file.id)!) : file,
			);
			const files =
				state.sortMode === "import" ? updated : sortFileEntries(updated, state.sortMode);
			return {
				files,
				...recomputeDerived({ ...state, files }),
				undoStack,
				redoStack,
				canUndo: !!undoStack.length,
				canRedo: !!redoStack.length,
				executionLog: log,
				executionProgress: { current: log.length, total: entries.length },
				isExecuting: false,
				needsUserActivation: false,
			};
		});
		queueSandboxedPreview();
	}

	return {
		// ── Initial state ──
		files: [],
		sortMode: "import",
		filter: { conditions: [], logic: "AND" },

		filteredFiles: [],
		preview: [],
		isPreviewComputing: false,
		hasMetadata: false,

		_basePreview: [],
		hasAutoFix: false,

		rules: [],
		extensionScope: "name",

		executionLog: [],
		executionProgress: null,
		isExecuting: false,
		_abortExecution: false,
		needsUserActivation: false,

		undoStack: [],
		redoStack: [],
		canUndo: false,
		canRedo: false,

		// ── File actions ──
		loadDemo: async () => {
			if (get().files.length || get().rules.length || get().isExecuting) return;
			const entries = await Promise.all(
				["IMG_2048.jpg", "IMG_2051.jpg", "IMG_2063.jpg"].map((name) => parseFileEntry(name)),
			);
			setAndQueuePreview((state) => {
				// Do not replace work added while the demo was being prepared.
				if (state.files.length || state.rules.length || state.isExecuting) return state;
				const files = entries.map((file) => ({ ...file, isDemo: true }));
				const sequence = getDefaultConfig("sequence");
				if (sequence.type !== "sequence") return state;
				sequence.config.position = "replaceAll";
				sequence.config.template = "Photo_{n}";
				const rules = [{ id: genId(), enabled: true, ruleConfig: sequence }];
				const next = {
					...state,
					files,
					rules,
					extensionScope: "name" as const,
					filter: { conditions: [], logic: "AND" as const },
					sortMode: "import" as const,

					hasAutoFix: false,
				};
				return { ...next, ...recomputeDerived(next) };
			});
		},

		addFiles: (names, handles, relativePaths, options) => {
			const generation = importGeneration;
			const add = async () => {
				if (!names.length || generation !== importGeneration || get().isExecuting) return;
				const entries = await Promise.all(
					names.map(async (name, i) => {
						const entry = await parseFileEntry(name, handles?.[i], relativePaths?.[i]);
						entry.parentHandle = options?.parents?.[i];
						if (options?.folderPaths && entry.relativePath?.includes("/"))
							entry.importRoot = entry.relativePath.split("/")[0];
						if (options?.demo) entry.isDemo = true;
						const source = options?.sourceFiles?.[i];
						if (source) {
							entry.size = source.size;
							entry.modified = source.lastModified;
						}
						return entry;
					}),
				);
				const byName = new Map<string, FileEntry[]>();
				function index(file: FileEntry) {
					const group = byName.get(file.name) ?? [];
					group.push(file);
					byName.set(file.name, group);
				}
				get()
					.files.filter((f) => !f.isDemo)
					.forEach(index);
				const unique: FileEntry[] = [];
				const locations = new Map<
					string,
					Pick<FileEntry, "parentHandle" | "importRoot" | "relativePath">
				>();
				for (const entry of entries) {
					let duplicate = false;
					for (const other of byName.get(entry.name) ?? []) {
						if (entry.handle && other.handle) {
							duplicate =
								entry.handle === other.handle || !!(await entry.handle.isSameEntry?.(other.handle));
						} else if (
							!entry.handle &&
							!other.handle &&
							(!options?.sourceFiles || entry.importRoot)
						) {
							duplicate = (entry.relativePath || entry.name) === (other.relativePath || other.name);
						}
						if (duplicate) {
							if (entry.parentHandle && !other.parentHandle)
								locations.set(other.id, {
									parentHandle: entry.parentHandle,
									relativePath: entry.relativePath,
									importRoot: entry.importRoot,
								});
							break;
						}
					}
					if (!duplicate) {
						index(entry);
						unique.push(entry);
					}
				}
				if (generation !== importGeneration) return;
				setAndQueuePreview((state) => {
					const files = [...state.files.filter((f) => !f.isDemo), ...unique].map((file) =>
						locations.has(file.id) ? { ...file, ...locations.get(file.id) } : file,
					);
					return { files, ...recomputeDerived({ ...state, files }) };
				});
			};
			const pending = importQueue.then(add);
			importQueue = pending.catch(() => {});
			return pending;
		},

		setScrapedNames: (names, reviewedIds) =>
			setAndQueuePreview((state) => {
				const files = state.files.map((file) =>
					(reviewedIds ?? names).has(file.id)
						? { ...file, scrapedBaseName: names.get(file.id) }
						: file,
				);
				return { files, ...recomputeDerived({ ...state, files }) };
			}),

		clearFiles: () =>
			setAndQueuePreview((state) => {
				importGeneration++;
				const files: FileEntry[] = [];
				return {
					undoStack: [],
					redoStack: [],
					canUndo: false,
					canRedo: false,
					executionLog: [],
					executionProgress: null,
					files,
					...recomputeDerived({ ...state, files }),
				};
			}),

		toggleFileSelection: (id) =>
			setAndQueuePreview((state) => {
				const files = state.files.map((f) => (f.id === id ? { ...f, selected: !f.selected } : f));
				return { files, ...recomputeDerived({ ...state, files }) };
			}),

		selectAll: (selected, filteredIds?) =>
			setAndQueuePreview((state) => {
				const files = state.files.map((f) => {
					if (filteredIds && !filteredIds.includes(f.id)) return f;
					return { ...f, selected };
				});
				return { files, ...recomputeDerived({ ...state, files }) };
			}),

		sortFiles: (mode) =>
			setAndQueuePreview((state) => {
				const files = sortFileEntries(state.files, mode);
				return { files, sortMode: mode, ...recomputeDerived({ ...state, files }) };
			}),

		// ── Rule actions ──

		addRule: (type) =>
			setAndQueuePreview((state) => {
				const rule: RenameRule = { id: genId(), enabled: true, ruleConfig: getDefaultConfig(type) };
				const rules = [...state.rules, rule];
				return {
					rules,
					...recomputeDerived({ ...state, rules }),
				};
			}),

		addRulesFromTemplate: (configs, scope) =>
			setAndQueuePreview((state) => {
				const newRules: RenameRule[] = configs.map((rc) => ({
					id: genId(),
					enabled: true,
					ruleConfig: upgradeCustomJsPresetRule(rc),
				}));
				const rules = [...state.rules, ...newRules];
				// A preset sets scope only on an empty chain; existing work keeps its scope.
				const extensionScope =
					state.rules.length === 0 ? (scope ?? state.extensionScope) : state.extensionScope;
				return {
					rules,
					extensionScope,
					...recomputeDerived({ ...state, rules, extensionScope }),
				};
			}),

		updateRule: (id, updates) =>
			setAndQueuePreview((state) => {
				const rules = state.rules.map((r) => (r.id === id ? { ...r, ...updates } : r));
				return {
					rules,
					...recomputeDerived({ ...state, rules }),
				};
			}),

		removeRule: (id) =>
			setAndQueuePreview((state) => {
				const rules = state.rules.filter((r) => r.id !== id);
				return {
					rules,
					...recomputeDerived({ ...state, rules }),
				};
			}),

		reorderRules: (newOrder) =>
			setAndQueuePreview((state) => {
				const rules = newOrder;
				return {
					rules,
					...recomputeDerived({ ...state, rules }),
				};
			}),

		cloneRule: (id) =>
			setAndQueuePreview((state) => {
				const idx = state.rules.findIndex((r) => r.id === id);
				if (idx === -1) return state;
				const source = state.rules[idx];
				const cloned: RenameRule = {
					id: genId(),
					enabled: source.enabled,
					ruleConfig: JSON.parse(JSON.stringify(source.ruleConfig)),
				};
				const rules = [...state.rules];
				rules.splice(idx + 1, 0, cloned);
				return {
					rules,
					...recomputeDerived({ ...state, rules }),
				};
			}),

		clearRules: () =>
			setAndQueuePreview((state) => {
				const rules: RenameRule[] = [];
				const files = state.files.map((f) => ({ ...f, scrapedBaseName: undefined }));
				return {
					files,
					rules,
					...recomputeDerived({ ...state, files, rules }),
				};
			}),

		setExtensionScope: (scope) =>
			setAndQueuePreview((state) => {
				return {
					extensionScope: scope,

					...recomputeDerived({ ...state, extensionScope: scope }),
				};
			}),

		// ── Metadata ──

		updateFileMetadata: (id, metadata, metadataState) => {
			set((state) => {
				const files = state.files.map((file) =>
					file.id === id ? { ...file, metadata: metadata ?? file.metadata, metadataState } : file,
				);
				// runBatch recomputes the preview from the latest files when it finishes.
				if (state.isExecuting) return { files };
				return { files, ...recomputeDerived({ ...state, files }) };
			});
			if (!get().isExecuting) queueSandboxedPreview();
		},

		// ── Filter actions ──

		addFilterCondition: () =>
			setAndQueuePreview((state) => {
				const filter: FileFilter = {
					...state.filter,
					conditions: [
						...state.filter.conditions,
						{
							id: genFilterId(),
							field: "name",
							operator: "contains",
							value: "",
							caseSensitive: false,
						},
					],
				};
				return { filter, ...recomputeDerived({ ...state, filter }) };
			}),

		updateFilterCondition: (id, updates) =>
			setAndQueuePreview((state) => {
				const filter: FileFilter = {
					...state.filter,
					conditions: state.filter.conditions.map((c) => (c.id === id ? { ...c, ...updates } : c)),
				};
				return { filter, ...recomputeDerived({ ...state, filter }) };
			}),

		removeFilterCondition: (id) =>
			setAndQueuePreview((state) => {
				const filter: FileFilter = {
					...state.filter,
					conditions: state.filter.conditions.filter((c) => c.id !== id),
				};
				return { filter, ...recomputeDerived({ ...state, filter }) };
			}),

		setFilterLogic: (logic) =>
			setAndQueuePreview((state) => {
				const filter: FileFilter = { ...state.filter, logic };
				return { filter, ...recomputeDerived({ ...state, filter }) };
			}),

		clearFilter: () =>
			setAndQueuePreview((state) => {
				const filter: FileFilter = { conditions: [], logic: "AND" };
				return { filter, ...recomputeDerived({ ...state, filter }) };
			}),

		// ── Preview ──

		applyAutoFix: () =>
			set((state) => {
				if (state.isExecuting || state.isPreviewComputing) return state;
				const fixed = autoFixConflicts(state._basePreview, state.extensionScope, state.files);
				return { preview: fixed, hasAutoFix: true };
			}),

		resetAutoFix: () =>
			set((state) =>
				state.isExecuting
					? state
					: {
							preview: state._basePreview,
							hasAutoFix: false,
						},
			),

		execute: () => runBatch("execute"),
		undo: () => runBatch("undo"),
		redo: () => runBatch("redo"),
		clearExecutionLog: () => {
			if (!get().isExecuting) set({ executionLog: [], executionProgress: null });
		},
		confirmUserActivation: () => {
			set({ needsUserActivation: false });
			_activationResolver?.();
			_activationResolver = null;
		},
		cancelExecution: () => {
			set({ _abortExecution: true });
			get().confirmUserActivation();
		},
	};
});
