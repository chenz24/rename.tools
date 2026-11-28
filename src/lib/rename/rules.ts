import { resolveMetadataVariable } from "@/lib/file-metadata";
import { createPreviewSandbox } from "@/lib/rename/js-sandbox";
import type {
	CaseStyleConfig,
	CustomJsOptions,
	ExtensionScope,
	FileEntry,
	FindReplaceConfig,
	InsertConfig,
	PreviewResult,
	RegexConfig,
	RemoveCleanupConfig,
	RenameRule,
	RuleContext,
	SequenceConfig,
} from "@/lib/rename/types";
import { directory, pathKey, splitFilename } from "./file-operations";

function formatDate(date: Date, format: string): string {
	const year = date.getUTCFullYear();
	const month = String(date.getUTCMonth() + 1).padStart(2, "0");
	const day = String(date.getUTCDate()).padStart(2, "0");
	const hour = String(date.getUTCHours()).padStart(2, "0");
	const minute = String(date.getUTCMinutes()).padStart(2, "0");
	const second = String(date.getUTCSeconds()).padStart(2, "0");

	return format
		.replace(/YYYY/g, String(year))
		.replace(/MM/g, month)
		.replace(/DD/g, day)
		.replace(/HH/g, hour)
		.replace(/mm/g, minute)
		.replace(/ss/g, second);
}

function resolveVariables(
	text: string,
	context: RuleContext,
	seq = String(context.index + 1),
): string {
	const now = new Date();
	return text.replace(
		/\{(date:[^}]+|date|time|datetime|timestamp|n|name|folderName|relativePath|(?:exif|media)\.[a-z]+)\}/g,
		(_, key: string) => {
			switch (key) {
				case "date":
					return formatDate(now, "YYYY-MM-DD");
				case "time":
					return formatDate(now, "HH-mm-ss");
				case "datetime":
					return formatDate(now, "YYYY-MM-DD_HH-mm-ss");
				case "timestamp":
					return String(now.getTime());
				case "n":
					return seq;
				case "name":
					return context.currentName ?? context.originalName;
				case "folderName":
					return context.folderName ?? "";
				case "relativePath":
					return context.relativePath ?? "";
				default: {
					if (key.startsWith("date:")) return formatDate(now, key.slice(5));
					const value = resolveMetadataVariable(key, context.metadata);
					if (value != null) return value;
					context.missingMetadata?.add(key);
					return "{" + key + "}";
				}
			}
		},
	);
}

function toAlpha(n: number): string {
	if (n <= 0) return "";
	let result = "";
	while (n > 0) {
		n--;
		result = String.fromCharCode(65 + (n % 26)) + result;
		n = Math.floor(n / 26);
	}
	return result;
}

function toRoman(n: number): string {
	if (n <= 0 || n >= 4000) return String(n);
	const map: [number, string][] = [
		[1000, "M"],
		[900, "CM"],
		[500, "D"],
		[400, "CD"],
		[100, "C"],
		[90, "XC"],
		[50, "L"],
		[40, "XL"],
		[10, "X"],
		[9, "IX"],
		[5, "V"],
		[4, "IV"],
		[1, "I"],
	];
	let result = "";
	for (const [value, symbol] of map) {
		while (n >= value) {
			result += symbol;
			n -= value;
		}
	}
	return result;
}

function getFileCategory(ext: string): string {
	const lowerExt = ext.toLowerCase();
	const categories: Record<string, string[]> = {
		image: [
			".jpg",
			".jpeg",
			".png",
			".gif",
			".bmp",
			".webp",
			".svg",
			".tiff",
			".ico",
			".heic",
			".heif",
			".avif",
		],
		video: [".mp4", ".mov", ".avi", ".mkv", ".wmv", ".flv", ".webm", ".m4v"],
		audio: [".mp3", ".wav", ".flac", ".aac", ".ogg", ".wma", ".m4a"],
		document: [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".rtf", ".odt"],
		code: [
			".js",
			".ts",
			".jsx",
			".tsx",
			".py",
			".java",
			".cpp",
			".c",
			".h",
			".css",
			".html",
			".json",
			".xml",
			".yml",
			".yaml",
		],
	};
	for (const [cat, exts] of Object.entries(categories)) {
		if (exts.includes(lowerExt)) return cat;
	}
	return "other";
}

function naturalCompare(a: string, b: string): number {
	return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

interface SequenceFileData {
	index: number;
	seqValue?: string;
}

function computeSequenceData(
	files: FileEntry[],
	config: SequenceConfig,
	getDirKey: (file: FileEntry) => string,
): Map<string, SequenceFileData> {
	const result = new Map<string, SequenceFileData>();

	// Preserve original numbers mode: extract number from filename and reformat
	// Files where extraction fails are skipped (no entry in map) and fall back to normal sequencing
	if (config.preserveOriginal) {
		for (const file of files) {
			try {
				const re = new RegExp(config.preservePattern);
				const match = file.baseName.match(re);
				if (match?.[1]) {
					const extractedNum = Number.parseInt(match[1], 10);
					if (
						!Number.isNaN(extractedNum) &&
						(extractedNum > 0 || (extractedNum === 0 && config.seqType === "numeric"))
					) {
						let seqValue: string;
						switch (config.seqType) {
							case "numeric":
								seqValue = String(extractedNum).padStart(config.padding, "0");
								break;
							case "alpha":
								seqValue = toAlpha(extractedNum);
								break;
							case "roman":
								seqValue = toRoman(extractedNum);
								break;
						}
						result.set(file.id, { index: extractedNum, seqValue });
					}
				}
			} catch {
				// invalid regex, skip this file
			}
		}
		return result;
	}

	// Group files by scope
	const groups = new Map<string, FileEntry[]>();
	for (const file of files) {
		let groupKey: string;
		switch (config.scope) {
			case "perFolder":
				groupKey = getDirKey(file);
				break;
			case "perExtension":
				groupKey = file.extension.toLowerCase();
				break;
			case "perCategory":
				groupKey = getFileCategory(file.extension);
				break;
			default:
				groupKey = "__global__";
				break;
		}
		if (!groups.has(groupKey)) groups.set(groupKey, []);
		groups.get(groupKey)!.push(file);
	}

	// Sort within groups if needed
	if (config.sortBeforeNumbering) {
		for (const group of groups.values()) {
			group.sort((a, b) => {
				let cmp: number;
				switch (config.sortBy) {
					case "name":
						cmp = config.naturalSort
							? naturalCompare(a.baseName, b.baseName)
							: a.baseName.localeCompare(b.baseName);
						break;
					case "size":
						cmp = (a.size ?? 0) - (b.size ?? 0);
						break;
					case "modified":
						cmp = (a.modified ?? 0) - (b.modified ?? 0);
						break;
					case "extension":
						cmp = a.extension.localeCompare(b.extension);
						break;
					default:
						cmp = 0;
				}
				return config.sortOrder === "desc" ? -cmp : cmp;
			});
		}
	}

	// Hierarchical numbering (requires non-global scope)
	if (config.hierarchical && config.scope !== "global") {
		const groupKeys = [...groups.keys()].sort();
		for (let g = 0; g < groupKeys.length; g++) {
			const groupFiles = groups.get(groupKeys[g])!;
			const level1 = config.start + g * config.step;
			for (let f = 0; f < groupFiles.length; f++) {
				const level2 = config.start + f * config.step;
				let seqValue: string;
				if (config.seqType === "numeric") {
					const pad = Math.max(1, config.padding);
					const l1 = String(level1).padStart(pad, "0");
					const l2 = String(level2).padStart(pad, "0");
					seqValue = `${l1}${config.hierarchySeparator}${l2}`;
				} else {
					const fmt = config.seqType === "alpha" ? toAlpha : toRoman;
					seqValue = `${fmt(level1)}${config.hierarchySeparator}${fmt(level2)}`;
				}
				result.set(groupFiles[f].id, { index: f, seqValue });
			}
		}
		return result;
	}

	// Regular indexing within groups
	for (const group of groups.values()) {
		for (let i = 0; i < group.length; i++) {
			result.set(group[i].id, { index: i });
		}
	}

	return result;
}

function applyFindReplace(name: string, c: FindReplaceConfig): string {
	if (c.usePosition) {
		const start = c.fromEnd
			? Math.max(0, name.length - c.positionStart - c.positionCount)
			: c.positionStart;
		const end = c.fromEnd ? Math.max(0, name.length - c.positionStart) : start + c.positionCount;
		return name.slice(0, start) + c.replace + name.slice(end);
	}
	if (!c.find) return name;
	if (c.matchAll) {
		const flags = c.caseSensitive ? "g" : "gi";
		return name.replace(new RegExp(escapeRegex(c.find), flags), () => c.replace);
	}
	if (c.caseSensitive) {
		const idx = name.indexOf(c.find);
		if (idx === -1) return name;
		return name.slice(0, idx) + c.replace + name.slice(idx + c.find.length);
	}
	const idx = name.toLowerCase().indexOf(c.find.toLowerCase());
	if (idx === -1) return name;
	return name.slice(0, idx) + c.replace + name.slice(idx + c.find.length);
}

function applyInsert(name: string, c: InsertConfig, context: RuleContext): string {
	if (!c.text) return name;
	const text = resolveVariables(c.text, context);
	switch (c.position) {
		case "start":
			return text + name;
		case "end":
			return name + text;
		case "index": {
			const i = Math.min(Math.max(0, c.index), name.length);
			return name.slice(0, i) + text + name.slice(i);
		}
	}
}

function applySequence(
	name: string,
	c: SequenceConfig,
	index: number,
	context: RuleContext,
	precomputedSeqValue?: string,
): string {
	let seqValue: string;

	if (precomputedSeqValue !== undefined) {
		seqValue = precomputedSeqValue;
	} else {
		const numValue = c.start + index * c.step;
		switch (c.seqType) {
			case "numeric":
				seqValue = String(numValue).padStart(c.padding, "0");
				break;
			case "alpha":
				seqValue = toAlpha(numValue);
				break;
			case "roman":
				seqValue = toRoman(numValue);
				break;
		}
	}

	if (c.template) {
		return resolveVariables(c.template, context, seqValue);
	}

	switch (c.position) {
		case "start":
			return seqValue + name;
		case "end":
			return name + seqValue;
		case "replaceAll":
			return seqValue;
	}
}

function toWords(str: string): string[] {
	return (
		str
			// 处理 camelCase 和 PascalCase 边界：myFileName -> my File Name
			.replace(/([a-z])([A-Z])/g, "$1 $2")
			// 处理连续大写后跟小写：XMLParser -> XML Parser
			.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
			// 将下划线和横线替换为空格
			.replace(/[_-]+/g, " ")
			.trim()
			// 按空格分割
			.split(/\s+/)
			// 过滤空字符串
			.filter(Boolean)
	);
}

function applyCaseStyle(name: string, c: CaseStyleConfig): string {
	let result = name;
	// style first
	switch (c.style) {
		case "spaceToDash":
			result = result.replace(/ /g, "-");
			break;
		case "spaceToUnderscore":
			result = result.replace(/ /g, "_");
			break;
		case "dashToSpace":
			result = result.replace(/-/g, " ");
			break;
		case "underscoreToSpace":
			result = result.replace(/_/g, " ");
			break;
	}
	// case
	switch (c.mode) {
		case "uppercase":
			return result.toUpperCase();
		case "lowercase":
			return result.toLowerCase();
		case "titlecase":
			return result.replace(/\b\w/g, (ch) => ch.toUpperCase());
		case "sentencecase":
			return result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
		case "camelCase": {
			const words = toWords(result);
			return words
				.map((w, i) =>
					i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(),
				)
				.join("");
		}
		case "PascalCase": {
			const words = toWords(result);
			return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
		}
		case "kebab-case": {
			const words = toWords(result);
			return words.map((w) => w.toLowerCase()).join("-");
		}
		case "snake_case": {
			const words = toWords(result);
			return words.map((w) => w.toLowerCase()).join("_");
		}
		default:
			return result;
	}
}

function applyRegex(name: string, c: RegexConfig): string {
	if (!c.pattern) return name;
	try {
		const re = new RegExp(c.pattern, c.flags ?? "g");
		return name.replace(re, c.replacement);
	} catch {
		return name;
	}
}

export function createCustomJsOptions(
	name: string,
	ext: string,
	index: number,
	context: RuleContext,
	value = name,
): CustomJsOptions {
	const normalizedExt = ext.startsWith(".") ? ext.slice(1) : ext;
	const suffix = normalizedExt ? `.${normalizedExt}` : "";
	return {
		value,
		name,
		ext: normalizedExt,
		fullName: suffix ? `${name}${suffix}` : name,
		index,
		size: context.size,
		modifiedTime: context.modified,
	};
}

function applyRemoveCleanup(name: string, c: RemoveCleanupConfig): string {
	switch (c.mode) {
		case "chars": {
			const count = Math.min(c.count, name.length);
			if (count <= 0) return name;
			return c.direction === "start" ? name.slice(count) : name.slice(0, name.length - count);
		}
		case "range": {
			const start = Math.max(0, Math.min(c.rangeStart, name.length));
			const end = Math.max(start, Math.min(c.rangeEnd, name.length));
			return name.slice(0, start) + name.slice(end);
		}
		case "cleanup": {
			let result = name;
			if (c.removeDigits) result = result.replace(/\d/g, "");
			if (c.removeEnglish) result = result.replace(/[a-zA-Z]/g, "");
			if (c.removeChinese) result = result.replace(/[\u4e00-\u9fff]/g, "");
			if (c.removeSpaces) result = result.replace(/\s+/g, "");
			if (c.removeSymbols) result = result.replace(/[^\w\s\u4e00-\u9fff]/g, "");
			return result;
		}
	}
}

function escapeRegex(s: string) {
	return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasInvalidFileNameChars(name: string) {
	if (/[<>:"/\\|?*]/.test(name)) return true;
	for (const ch of name) {
		if (ch.charCodeAt(0) <= 31) return true;
	}
	return false;
}

function getFilenameError(fullName: string, editablePart = fullName): string | undefined {
	const trimmedFullName = fullName.trim();
	const trimmedEditablePart = editablePart.trim();
	if (trimmedFullName === "" || trimmedFullName === "." || trimmedEditablePart === "") {
		return "empty";
	}
	if (hasInvalidFileNameChars(fullName)) {
		return "illegal";
	}
	return undefined;
}

export function applyRule(
	rule: RenameRule,
	name: string,
	_ext: string,
	index: number,
	context: RuleContext,
	precomputedSeqValue?: string,
): string {
	if (!rule.enabled) return name;
	const { ruleConfig } = rule;
	switch (ruleConfig.type) {
		case "findReplace":
			return applyFindReplace(name, ruleConfig.config);
		case "insert":
			return applyInsert(name, ruleConfig.config, context);
		case "sequence":
			return applySequence(name, ruleConfig.config, index, context, precomputedSeqValue);
		case "caseStyle":
			return applyCaseStyle(name, ruleConfig.config);
		case "regex":
			return applyRegex(name, ruleConfig.config);
		case "customJs":
			return name;
		case "removeCleanup":
			return applyRemoveCleanup(name, ruleConfig.config);
	}
}

export function regexError(
	pattern: string,
	flags = "",
	requireCapture = false,
): string | undefined {
	try {
		const re = new RegExp(pattern, flags);
		// An empty alternative exposes the capture slots even when the pattern doesn't match.
		if (requireCapture && new RegExp("(?:" + re.source + ")|").exec("")?.length === 1) {
			return "Expected a capture group for the original number";
		}
	} catch (error) {
		return error instanceof Error ? error.message : String(error);
	}
}

function prepareRules(files: FileEntry[], rules: RenameRule[]) {
	const selected = files.filter((file) => file.selected);
	let invalidPattern: string | undefined;
	const steps = rules
		.filter((rule) => rule.enabled)
		.map((rule) => {
			const rc = rule.ruleConfig;
			if (rc.type === "regex")
				invalidPattern ??= regexError(rc.config.pattern, rc.config.flags ?? "g");
			if (rc.type === "sequence" && rc.config.preserveOriginal)
				invalidPattern ??= regexError(rc.config.preservePattern, "", true);
			return {
				rule,
				sequence:
					rc.type === "sequence" ? computeSequenceData(selected, rc.config, directory) : undefined,
			};
		});
	return { selected, steps, invalidPattern };
}

function initialName(file: FileEntry, scope: ExtensionScope) {
	const base = file.scrapedBaseName ?? file.baseName;
	if (scope === "extension") return file.extension.slice(1);
	return scope === "full" ? base + file.extension : base;
}

function makeContext(file: FileEntry, index: number, name: string): RuleContext {
	return {
		index,
		missingMetadata: new Set(),
		originalName: file.baseName,
		currentName: name,
		ext: file.extension,
		folderName: directory(file).split("/").pop(),
		relativePath: file.relativePath,
		size: file.size,
		modified: file.modified,
		metadata: file.metadata,
	};
}

function previewRow(
	file: FileEntry,
	scope: ExtensionScope,
	value: string,
	context: RuleContext,
	ruleError?: string,
	detail?: string,
): PreviewResult {
	const base = file.scrapedBaseName ?? file.baseName;
	const newName =
		scope === "name"
			? value + file.extension
			: scope === "extension"
				? base + (value ? "." + value : "")
				: value;
	const missing = Array.from(context.missingMetadata ?? []).filter((key) =>
		newName.includes("{" + key + "}"),
	);
	const error =
		ruleError ??
		(missing.length ? "metadata" : undefined) ??
		getFilenameError(newName, scope === "name" ? value : newName);
	return {
		fileId: file.id,
		original: file.name,
		newName,
		hasChange: newName !== file.name,
		conflict: !!error,
		error,
		errorDetail: detail ?? (missing.length ? missing.join(", ") : undefined),
		importRoot: file.importRoot,
		dirPath: directory(file) || undefined,
	};
}

function finalizePreview(rows: PreviewResult[], visible: FileEntry[], allFiles: FileEntry[]) {
	const occupied = new Map<string, Set<string>>();
	for (const file of allFiles) {
		const key = pathKey(directory(file), file.name);
		if (!occupied.has(key)) occupied.set(key, new Set());
		occupied.get(key)!.add(file.id);
	}
	const counts = new Map<string, number>();
	for (const row of rows) {
		const key = pathKey(row.dirPath, row.newName);
		counts.set(key, (counts.get(key) ?? 0) + 1);
	}
	for (const row of rows) {
		const key = pathKey(row.dirPath, row.newName);
		row.ambiguousSource = (occupied.get(pathKey(row.dirPath, row.original))?.size ?? 0) > 1;
		const owners = occupied.get(key);
		if (
			row.hasChange &&
			((counts.get(key) ?? 0) > 1 || (owners && (owners.size > 1 || !owners.has(row.fileId))))
		)
			row.conflict = true;
	}
	for (const file of visible) {
		if (!file.selected)
			rows.push({
				fileId: file.id,
				original: file.name,
				newName: file.name,
				hasChange: false,
				conflict: false,
				importRoot: file.importRoot,
				dirPath: directory(file) || undefined,
			});
	}
	return rows;
}

export function computePreview(
	files: FileEntry[],
	rules: RenameRule[],
	scope: ExtensionScope,
	allFiles = files,
): PreviewResult[] {
	const { selected, steps, invalidPattern } = prepareRules(files, rules);
	const rows = selected.map((file, index) => {
		let value = initialName(file, scope);
		const context = makeContext(file, index, value);
		for (const { rule, sequence } of steps) {
			const seq = sequence?.get(file.id);
			value = applyRule(rule, value, file.extension, seq?.index ?? index, context, seq?.seqValue);
			context.currentName = value;
		}
		return previewRow(file, scope, value, context, invalidPattern && "regex", invalidPattern);
	});
	return finalizePreview(rows, files, allFiles);
}

export function autoFixConflicts(
	rows: PreviewResult[],
	scope: ExtensionScope,
	allFiles: FileEntry[] = [],
): PreviewResult[] {
	const reserved = new Set(allFiles.map((file) => pathKey(directory(file), file.name)));
	const suffixes = new Map<string, number>();
	for (const row of rows) {
		reserved.add(pathKey(row.dirPath, row.original));
		reserved.add(pathKey(row.dirPath, row.newName));
	}
	return rows.map((row) => {
		if (!row.hasChange || !row.conflict || row.error) return row;
		const { baseName, extension } =
			scope === "full" ? { baseName: row.newName, extension: "" } : splitFilename(row.newName);
		const group = pathKey(row.dirPath, row.newName);
		let n = suffixes.get(group) ?? 0;
		let newName: string;
		do {
			n++;
			newName = `${baseName} (${n})${extension}`;
		} while (reserved.has(pathKey(row.dirPath, newName)));
		suffixes.set(group, n);
		reserved.add(pathKey(row.dirPath, newName));
		return { ...row, newName, conflict: false };
	});
}

export function hasEnabledCustomJsRule(rules: RenameRule[]): boolean {
	return rules.some((rule) => rule.enabled && rule.ruleConfig.type === "customJs");
}

export async function computePreviewAsync(
	files: FileEntry[],
	rules: RenameRule[],
	scope: ExtensionScope,
	allFiles = files,
	signal?: AbortSignal,
): Promise<PreviewResult[]> {
	const { selected, steps, invalidPattern } = prepareRules(files, rules);
	const rows: PreviewResult[] = [];
	const sandbox = createPreviewSandbox(signal);
	try {
		for (const [index, file] of selected.entries()) {
			let value = initialName(file, scope);
			const context = makeContext(file, index, value);
			let jsError: string | undefined;
			let errorRuleId: string | undefined;
			for (const { rule, sequence } of steps) {
				signal?.throwIfAborted();
				const rc = rule.ruleConfig;
				if (rc.type === "customJs") {
					const { baseName, extension } =
						scope === "full"
							? splitFilename(value)
							: {
									baseName: scope === "extension" ? (file.scrapedBaseName ?? file.baseName) : value,
									extension: scope === "extension" ? value : file.extension,
								};
					const options = createCustomJsOptions(baseName, extension, index, context, value);
					const result = await sandbox.run(rc.config.code, options);
					if (result.success) value = result.result;
					else {
						jsError = result.error || "Custom JS execution failed";
						errorRuleId = rule.id;
						break;
					}
				} else {
					const seq = sequence?.get(file.id);
					value = applyRule(
						rule,
						value,
						file.extension,
						seq?.index ?? index,
						context,
						seq?.seqValue,
					);
				}
				context.currentName = value;
			}
			const row = previewRow(
				file,
				scope,
				value,
				context,
				jsError ? "customJs" : invalidPattern && "regex",
				jsError ?? invalidPattern,
			);
			row.errorRuleId = errorRuleId;
			rows.push(row);
		}
		return finalizePreview(rows, files, allFiles);
	} finally {
		sandbox.dispose();
	}
}
