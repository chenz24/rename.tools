"use client";

import {
	ArrowLeftRight,
	ArrowRight,
	BookOpen,
	Camera,
	Eye,
	File,
	FileText,
	GripVertical,
	Hash,
	Layers,
	Play,
	Regex,
	RotateCcw,
	Settings2,
	TextCursorInput,
	Type,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { type ElementType, type KeyboardEvent, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { charDiff, type DiffSegment } from "@/lib/rename/diff";

export type WorkbenchPresetProp = {
	id: string;
	guideSlug: string;
	name: string;
	note: string;
};

type RuleTypeKey = "sequence" | "insert" | "findReplace" | "regex";

/* Match exact editor rule card colors from src/components/rename/rules/constants.ts */
const EDITOR_RULE_STYLES: Record<
	RuleTypeKey,
	{
		icon: ElementType;
		border: string;
		bg: string;
		headerBg: string;
		iconColor: string;
		badgeBg: string;
	}
> = {
	findReplace: {
		icon: ArrowLeftRight,
		border: "border-l-blue-500",
		bg: "bg-blue-50/60 dark:bg-blue-500/5",
		headerBg: "bg-blue-100/60 dark:bg-blue-500/10",
		iconColor: "text-blue-600 dark:text-blue-400",
		badgeBg: "bg-blue-500",
	},
	insert: {
		icon: TextCursorInput,
		border: "border-l-emerald-500",
		bg: "bg-emerald-50/60 dark:bg-emerald-500/5",
		headerBg: "bg-emerald-100/60 dark:bg-emerald-500/10",
		iconColor: "text-emerald-600 dark:text-emerald-400",
		badgeBg: "bg-emerald-500",
	},
	sequence: {
		icon: Hash,
		border: "border-l-amber-500",
		bg: "bg-amber-50/60 dark:bg-amber-500/5",
		headerBg: "bg-amber-100/60 dark:bg-amber-500/10",
		iconColor: "text-amber-600 dark:text-amber-400",
		badgeBg: "bg-amber-500",
	},
	regex: {
		icon: Regex,
		border: "border-l-rose-500",
		bg: "bg-rose-50/60 dark:bg-rose-500/5",
		headerBg: "bg-rose-100/60 dark:bg-rose-500/10",
		iconColor: "text-rose-600 dark:text-rose-400",
		badgeBg: "bg-rose-500",
	},
};

const TAB_ICONS: Record<string, { icon: ElementType; activeColor: string }> = {
	"photo-date-sequence": { icon: Camera, activeColor: "text-amber-400" },
	"prefix-suffix": { icon: TextCursorInput, activeColor: "text-emerald-400" },
	"spaces-to-underscores": { icon: ArrowLeftRight, activeColor: "text-blue-400" },
	"regex-date": { icon: Regex, activeColor: "text-rose-400" },
	"sequence-preserve": { icon: Hash, activeColor: "text-amber-400" },
	"pdf-scan-sequence": { icon: FileText, activeColor: "text-amber-400" },
	"pdf-invoice-prefix": { icon: FileText, activeColor: "text-emerald-400" },
};

const PRESET_FILES: Record<string, string[]> = {
	"photo-date-sequence": ["IMG_0421.jpg", "IMG_0422.jpg", "IMG_0423.jpg", "IMG_0424.jpg"],
	"prefix-suffix": ["proposal.pdf", "budget.xlsx", "timeline.docx", "deck.pptx"],
	"spaces-to-underscores": [
		"Quarterly Report 2026.pdf",
		"draft  final.txt",
		"Product Spec v2.docx",
		"Meeting Notes.md",
	],
	"regex-date": [
		"2026-05-22 invoice client-a.pdf",
		"2026-05-18 kickoff notes.docx",
		"2026-05-10 design handoff.fig",
		"notes.pdf",
	],
	"sequence-preserve": ["photo1.jpg", "photo10.jpg", "photo42.jpg", "photo105.jpg"],
	"pdf-scan-sequence": ["Scan_0001.pdf", "Scan_0002.pdf", "Scan_0003.pdf", "Scan_0004.pdf"],
	"pdf-invoice-prefix": [
		"client-contract.pdf",
		"invoice-q4.pdf",
		"tax-summary.pdf",
		"expense-receipt.pdf",
	],
};

type DemoParams = {
	photoDate: string;
	photoTag: string;
	photoPadding: number;
	prefixText: string;
	suffixText: string;
	spaceReplacement: string;
	preserveSuffix: string;
	preservePadding: number;
	pdfDate: string;
	pdfTag: string;
	pdfPadding: number;
	pdfPrefix: string;
	pdfSuffix: string;
};

const DEFAULT_PARAMS: DemoParams = {
	photoDate: "2026-05-22",
	photoTag: "tokyo",
	photoPadding: 3,
	prefixText: "client-a_",
	suffixText: "_review",
	spaceReplacement: "_",
	preserveSuffix: "_photo",
	preservePadding: 3,
	pdfDate: "2026-11",
	pdfTag: "invoice",
	pdfPadding: 3,
	pdfPrefix: "2026_",
	pdfSuffix: "_signed",
};

function splitExt(filename: string): [string, string] {
	const dot = filename.lastIndexOf(".");
	if (dot <= 0) return [filename, ""];
	return [filename.slice(0, dot), filename.slice(dot)];
}

/* Match exact editor DiffOriginal / DiffNew styling from PreviewPanel.tsx */
function DiffOriginal({ segments }: { segments: DiffSegment[] }) {
	return (
		<span>
			{segments.map((seg, i) => {
				if (seg.type === "removed") {
					return (
						<span
							key={`${seg.type}-${i}`}
							className="rounded-xs bg-destructive/15 px-px text-destructive line-through"
						>
							{seg.text}
						</span>
					);
				}
				if (seg.type === "equal") {
					return <span key={`${seg.type}-${i}`}>{seg.text}</span>;
				}
				return null;
			})}
		</span>
	);
}

function DiffNew({ segments }: { segments: DiffSegment[] }) {
	return (
		<span>
			{segments.map((seg, i) => {
				if (seg.type === "added") {
					return (
						<span
							key={`${seg.type}-${i}`}
							className="rounded-xs bg-emerald-500/15 px-px font-medium text-emerald-700 dark:text-emerald-400"
						>
							{seg.text}
						</span>
					);
				}
				if (seg.type === "equal") {
					return <span key={`${seg.type}-${i}`}>{seg.text}</span>;
				}
				return null;
			})}
		</span>
	);
}

function EditorRuleCard({
	type,
	index,
	title,
	enabled,
	onToggle,
	children,
}: {
	type: RuleTypeKey;
	index: number;
	title: string;
	enabled: boolean;
	onToggle: () => void;
	children: React.ReactNode;
}) {
	const style = EDITOR_RULE_STYLES[type];
	const Icon = style.icon;
	return (
		<div
			className={`overflow-hidden rounded-lg border border-border/80 border-l-2 ${style.border} ${style.bg} shadow-xs transition-all duration-200 ${
				enabled ? "opacity-100" : "opacity-45"
			}`}
		>
			<div className={`flex items-center gap-1.5 px-2.5 py-1.5 ${style.headerBg}`}>
				<GripVertical className="h-3.5 w-3.5 text-muted-foreground/40" aria-hidden="true" />
				<span
					className={`flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none text-white ${style.badgeBg}`}
				>
					{index + 1}
				</span>
				<Icon className={`h-3.5 w-3.5 ${style.iconColor}`} aria-hidden="true" />
				<span className="flex-1 text-xs font-semibold text-foreground">{title}</span>
				<button
					type="button"
					role="switch"
					aria-checked={enabled}
					aria-label={title}
					onClick={onToggle}
					className={`inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
						enabled ? "bg-foreground dark:bg-emerald-500" : "bg-muted-foreground/30"
					}`}
				>
					<span
						className={`h-3 w-3 rounded-full bg-background shadow-2xs transition-transform dark:bg-white ${
							enabled ? "translate-x-3" : "translate-x-0"
						}`}
					/>
				</button>
			</div>
			<div className="space-y-2 px-3 py-2.5">{children}</div>
		</div>
	);
}

export function HeroWorkbench({
	presets,
	locale,
	entry = "home",
	sampleFiles,
}: {
	presets: WorkbenchPresetProp[];
	locale: string;
	entry?: string;
	sampleFiles?: Record<string, string[]>;
}) {
	const t = useTranslations("home.workbench");
	const tUseCases = useTranslations("home.useCases");
	const tRuleType = useTranslations("home.useCases.ruleType");

	const [activeId, setActiveId] = useState(presets[0]?.id ?? "photo-date-sequence");
	const [params, setParams] = useState<DemoParams>(DEFAULT_PARAMS);
	const [disabledRules, setDisabledRules] = useState<Record<string, boolean>>({});
	const [filter, setFilter] = useState<"all" | "affected" | "conflicts">("all");
	const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

	const isDirty =
		JSON.stringify(params) !== JSON.stringify(DEFAULT_PARAMS) ||
		Object.values(disabledRules).some(Boolean);

	function isRuleEnabled(key: string) {
		return !disabledRules[key];
	}

	function toggleRule(key: string) {
		setDisabledRules((prev) => ({ ...prev, [key]: !prev[key] }));
	}

	function resetDemo() {
		setParams(DEFAULT_PARAMS);
		setDisabledRules({});
		setFilter("all");
	}

	function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		let nextIndex = index;
		if (event.key === "ArrowRight") nextIndex = (index + 1) % presets.length;
		else if (event.key === "ArrowLeft") nextIndex = (index - 1 + presets.length) % presets.length;
		else if (event.key === "Home") nextIndex = 0;
		else if (event.key === "End") nextIndex = presets.length - 1;
		else return;

		event.preventDefault();
		setActiveId(presets[nextIndex].id);
		setFilter("all");
		tabRefs.current[nextIndex]?.focus();
	}

	function computeRows(presetId: string) {
		const files = sampleFiles?.[presetId] ?? PRESET_FILES[presetId] ?? [];
		const computed = files.map((filename, idx) => {
			const [base, ext] = splitExt(filename);
			let next = base;

			if (presetId === "photo-date-sequence") {
				if (isRuleEnabled("photo-seq")) {
					const num = String(idx + 1).padStart(params.photoPadding, "0");
					const parts = [params.photoDate.trim(), num, params.photoTag.trim()].filter(Boolean);
					next = parts.join("_") || num;
				}
			} else if (presetId === "pdf-scan-sequence") {
				if (isRuleEnabled("pdf-seq")) {
					const num = String(idx + 1).padStart(params.pdfPadding, "0");
					const parts = [params.pdfDate.trim(), params.pdfTag.trim(), num].filter(Boolean);
					next = parts.join("_") || num;
				}
			} else if (presetId === "pdf-invoice-prefix") {
				if (isRuleEnabled("pdf-prefix")) next = `${params.pdfPrefix}${next}`;
				if (isRuleEnabled("pdf-suffix")) next = `${next}${params.pdfSuffix}`;
			} else if (presetId === "prefix-suffix") {
				if (isRuleEnabled("ps-prefix")) next = `${params.prefixText}${next}`;
				if (isRuleEnabled("ps-suffix")) next = `${next}${params.suffixText}`;
			} else if (presetId === "spaces-to-underscores") {
				if (isRuleEnabled("space-replace")) {
					next = next.replaceAll(" ", params.spaceReplacement);
				}
			} else if (presetId === "regex-date") {
				if (isRuleEnabled("regex-move")) {
					next = next.replace(/^(\d{4}-\d{2}-\d{2})\s+(.+)$/, "$2_$1");
				}
				if (isRuleEnabled("regex-space")) {
					next = next.replaceAll(" ", "_");
				}
			} else if (presetId === "sequence-preserve") {
				if (isRuleEnabled("seq-preserve")) {
					const match = next.match(/(\d+)/);
					const num = match ? Number(match[1]) : idx + 1;
					next = `${String(num).padStart(params.preservePadding, "0")}${params.preserveSuffix}`;
				}
			}

			const after = `${next}${ext}`;
			return {
				before: filename,
				after,
				changed: filename !== after,
				segments: charDiff(filename, after),
			};
		});

		// Detect duplicate target filenames just like the real editor
		const counts = new Map<string, number>();
		for (const row of computed) {
			const k = row.after.toLowerCase();
			counts.set(k, (counts.get(k) ?? 0) + 1);
		}
		return computed.map((row) => ({
			...row,
			conflict: (counts.get(row.after.toLowerCase()) ?? 0) > 1,
		}));
	}

	const activePreset = presets.find((p) => p.id === activeId) ?? presets[0];

	return (
		<div className="mx-auto mt-10 max-w-5xl sm:mt-14">
			<div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl shadow-black/[0.06] ring-1 ring-border/40 dark:shadow-black/40">
				{/* Authentic Editor Dark Header (matches RenameHeader.tsx) */}
				<div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 bg-slate-900/95 px-3.5 py-2 text-slate-100 dark:bg-slate-950/95">
					<div className="flex items-center gap-2">
						<Image
							src="/logo.svg"
							alt="Rename.Tools Logo"
							width={22}
							height={22}
							className="h-5.5 w-5.5 rounded-md"
						/>
						<span className="text-sm font-semibold tracking-tight">
							<span className="text-slate-200">rename</span>
							<span className="text-blue-300">.tools</span>
						</span>
					</div>

					{/* Compact Short Preset Switcher Tabs (zero truncation on desktop) */}
					<div
						role="tablist"
						aria-label={t("interactiveBadge")}
						className="flex max-w-full items-center gap-1 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
					>
						{presets.map((preset, index) => {
							const tabMeta = TAB_ICONS[preset.id] ?? {
								icon: Hash,
								activeColor: "text-blue-400",
							};
							const TabIcon = tabMeta.icon;
							const isActive = preset.id === activeId;
							const shortLabel = t.has(`tabs.${preset.id}`) ? t(`tabs.${preset.id}`) : preset.name;

							return (
								<button
									key={preset.id}
									ref={(el) => {
										tabRefs.current[index] = el;
									}}
									type="button"
									role="tab"
									id={`wb-tab-${preset.id}`}
									aria-selected={isActive}
									aria-controls={`wb-panel-${preset.id}`}
									tabIndex={isActive ? 0 : -1}
									onClick={() => {
										setActiveId(preset.id);
										setFilter("all");
									}}
									onKeyDown={(e) => handleTabKeyDown(e, index)}
									className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
										isActive
											? "bg-slate-800 text-white ring-1 ring-slate-600/80 shadow-xs"
											: "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
									}`}
								>
									<TabIcon
										className={`h-3.5 w-3.5 ${isActive ? tabMeta.activeColor : "text-slate-400"}`}
										aria-hidden="true"
									/>
									<span>{shortLabel}</span>
								</button>
							);
						})}
					</div>
				</div>

				{/* Editor Two-Pane Workspace (render active panel only to avoid duplicate UI labels in DOM) */}
				{activePreset &&
					(() => {
						const preset = activePreset;
						const rows = computeRows(preset.id);
						const affectedCount = rows.filter((r) => r.changed).length;
						const conflictCount = rows.filter((r) => r.conflict).length;
						const visibleRows =
							filter === "affected"
								? rows.filter((r) => r.changed)
								: filter === "conflicts"
									? rows.filter((r) => r.conflict)
									: rows;

						return (
							<div
								key={preset.id}
								id={`wb-panel-${preset.id}`}
								role="tabpanel"
								aria-labelledby={`wb-tab-${preset.id}`}
							>
								<div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
									{/* ─── Left Pane: RulePanel Replica ─── */}
									<div className="flex flex-col bg-background lg:col-span-5">
										{/* Panel Header */}
										<div className="flex items-center justify-between gap-2 border-b bg-muted/30 px-3.5 py-2.5">
											<div className="flex items-center gap-2">
												<Layers className="h-4 w-4 text-primary" aria-hidden="true" />
												<span className="text-sm font-semibold tracking-tight text-foreground">
													{t("rulesHeading")}
												</span>
											</div>
											{isDirty && (
												<button
													type="button"
													onClick={resetDemo}
													className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
												>
													<RotateCcw className="h-3 w-3" aria-hidden="true" />
													{t("reset")}
												</button>
											)}
										</div>

										{/* Extension Scope Sub-bar (mirrors RulePanel) */}
										<div className="flex items-center justify-between gap-2 border-b bg-muted/10 px-3.5 py-1.5 text-xs">
											<span className="inline-flex items-center gap-1.5 text-muted-foreground">
												<Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
												{t("scopeLabel")}
											</span>
											<span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-background px-2 py-0.5 text-[11px] font-medium text-foreground shadow-2xs">
												<Type className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
												{t("scopeName")}
											</span>
										</div>

										{/* Interactive Rule Cards */}
										<div className="flex-1 space-y-2.5 p-3">
											{preset.id === "photo-date-sequence" && (
												<EditorRuleCard
													type="sequence"
													index={0}
													title={tRuleType("sequence")}
													enabled={isRuleEnabled("photo-seq")}
													onToggle={() => toggleRule("photo-seq")}
												>
													<div className="grid grid-cols-2 gap-2">
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.datePrefix")}
															</span>
															<input
																type="text"
																value={params.photoDate}
																onChange={(e) =>
																	setParams((p) => ({ ...p, photoDate: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.tag")}
															</span>
															<input
																type="text"
																value={params.photoTag}
																onChange={(e) =>
																	setParams((p) => ({ ...p, photoTag: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
													</div>
													<div className="flex items-center justify-between gap-2 pt-0.5">
														<span className="text-[11px] font-medium text-muted-foreground">
															{t("fields.padding")}
														</span>
														<div className="inline-flex rounded-md border border-input bg-background p-0.5">
															{[2, 3, 4].map((pad) => (
																<button
																	key={pad}
																	type="button"
																	onClick={() => setParams((p) => ({ ...p, photoPadding: pad }))}
																	className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
																		params.photoPadding === pad
																			? "bg-amber-500 text-white"
																			: "text-muted-foreground hover:text-foreground"
																	}`}
																>
																	{String(1).padStart(pad, "0")}
																</button>
															))}
														</div>
													</div>
												</EditorRuleCard>
											)}

											{preset.id === "prefix-suffix" && (
												<>
													<EditorRuleCard
														type="insert"
														index={0}
														title={tRuleType("insert")}
														enabled={isRuleEnabled("ps-prefix")}
														onToggle={() => toggleRule("ps-prefix")}
													>
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.prefix")}
															</span>
															<input
																type="text"
																value={params.prefixText}
																onChange={(e) =>
																	setParams((p) => ({ ...p, prefixText: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
													</EditorRuleCard>
													<EditorRuleCard
														type="insert"
														index={1}
														title={tRuleType("insert")}
														enabled={isRuleEnabled("ps-suffix")}
														onToggle={() => toggleRule("ps-suffix")}
													>
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.suffix")}
															</span>
															<input
																type="text"
																value={params.suffixText}
																onChange={(e) =>
																	setParams((p) => ({ ...p, suffixText: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
													</EditorRuleCard>
												</>
											)}

											{preset.id === "spaces-to-underscores" && (
												<EditorRuleCard
													type="findReplace"
													index={0}
													title={tRuleType("findReplace")}
													enabled={isRuleEnabled("space-replace")}
													onToggle={() => toggleRule("space-replace")}
												>
													<div className="flex items-center justify-between gap-2 text-xs">
														<span className="text-[11px] font-medium text-muted-foreground">
															{t("fields.find")}
														</span>
														<code className="rounded border border-border/70 bg-background px-2 py-0.5 font-mono text-[11px] text-foreground">
															&quot; &quot; ({t("fields.spaceChar")})
														</code>
													</div>
													<div className="flex items-center justify-between gap-2 pt-0.5">
														<span className="text-[11px] font-medium text-muted-foreground">
															{t("fields.replaceWith")}
														</span>
														<div className="inline-flex rounded-md border border-input bg-background p-0.5">
															{[
																{ value: "_", label: "_" },
																{ value: "-", label: "-" },
																{ value: "", label: t("fields.removeSpace") },
															].map((opt) => (
																<button
																	key={opt.value || "empty"}
																	type="button"
																	onClick={() =>
																		setParams((p) => ({ ...p, spaceReplacement: opt.value }))
																	}
																	className={`cursor-pointer rounded px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors ${
																		params.spaceReplacement === opt.value
																			? "bg-blue-500 text-white"
																			: "text-muted-foreground hover:text-foreground"
																	}`}
																>
																	{opt.label}
																</button>
															))}
														</div>
													</div>
												</EditorRuleCard>
											)}

											{preset.id === "regex-date" && (
												<>
													<EditorRuleCard
														type="regex"
														index={0}
														title={tRuleType("regex")}
														enabled={isRuleEnabled("regex-move")}
														onToggle={() => toggleRule("regex-move")}
													>
														<div className="space-y-1.5 text-xs">
															<div className="flex items-center justify-between gap-2">
																<span className="shrink-0 text-[11px] text-muted-foreground">
																	{t("fields.pattern")}
																</span>
																<code className="truncate rounded border border-border/70 bg-background px-2 py-0.5 font-mono text-[11px] text-rose-600 dark:text-rose-400">
																	^(\d&#123;4&#125;-\d&#123;2&#125;-\d&#123;2&#125;)\s+(.+)$
																</code>
															</div>
															<div className="flex items-center justify-between gap-2">
																<span className="shrink-0 text-[11px] text-muted-foreground">
																	{t("fields.replacement")}
																</span>
																<code className="rounded border border-border/70 bg-background px-2 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
																	$2_$1
																</code>
															</div>
														</div>
													</EditorRuleCard>
													<EditorRuleCard
														type="findReplace"
														index={1}
														title={tRuleType("findReplace")}
														enabled={isRuleEnabled("regex-space")}
														onToggle={() => toggleRule("regex-space")}
													>
														<div className="flex items-center justify-between text-xs">
															<span className="text-[11px] text-muted-foreground">
																{t("ruleLabels.replaceSpaces")}
															</span>
															<code className="rounded border border-border/70 bg-background px-2 py-0.5 font-mono text-[11px] text-foreground">
																&quot; &quot; → &quot;_&quot;
															</code>
														</div>
													</EditorRuleCard>
												</>
											)}

											{preset.id === "pdf-scan-sequence" && (
												<EditorRuleCard
													type="sequence"
													index={0}
													title={tRuleType("sequence")}
													enabled={isRuleEnabled("pdf-seq")}
													onToggle={() => toggleRule("pdf-seq")}
												>
													<div className="grid grid-cols-2 gap-2">
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.datePrefix")}
															</span>
															<input
																type="text"
																value={params.pdfDate}
																onChange={(e) =>
																	setParams((p) => ({ ...p, pdfDate: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.tag")}
															</span>
															<input
																type="text"
																value={params.pdfTag}
																onChange={(e) =>
																	setParams((p) => ({ ...p, pdfTag: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
													</div>
													<div className="flex items-center justify-between gap-2 pt-0.5">
														<span className="text-[11px] font-medium text-muted-foreground">
															{t("fields.padding")}
														</span>
														<div className="inline-flex rounded-md border border-input bg-background p-0.5">
															{[2, 3, 4].map((pad) => (
																<button
																	key={pad}
																	type="button"
																	onClick={() => setParams((p) => ({ ...p, pdfPadding: pad }))}
																	className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
																		params.pdfPadding === pad
																			? "bg-amber-500 text-white"
																			: "text-muted-foreground hover:text-foreground"
																	}`}
																>
																	{String(1).padStart(pad, "0")}
																</button>
															))}
														</div>
													</div>
												</EditorRuleCard>
											)}

											{preset.id === "pdf-invoice-prefix" && (
												<>
													<EditorRuleCard
														type="insert"
														index={0}
														title={tRuleType("insert")}
														enabled={isRuleEnabled("pdf-prefix")}
														onToggle={() => toggleRule("pdf-prefix")}
													>
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.prefix")}
															</span>
															<input
																type="text"
																value={params.pdfPrefix}
																onChange={(e) =>
																	setParams((p) => ({ ...p, pdfPrefix: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
													</EditorRuleCard>
													<EditorRuleCard
														type="insert"
														index={1}
														title={tRuleType("insert")}
														enabled={isRuleEnabled("pdf-suffix")}
														onToggle={() => toggleRule("pdf-suffix")}
													>
														<label className="space-y-1">
															<span className="block text-[11px] font-medium text-muted-foreground">
																{t("fields.suffix")}
															</span>
															<input
																type="text"
																value={params.pdfSuffix}
																onChange={(e) =>
																	setParams((p) => ({ ...p, pdfSuffix: e.target.value }))
																}
																className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
															/>
														</label>
													</EditorRuleCard>
												</>
											)}

											{preset.id === "sequence-preserve" && (
												<EditorRuleCard
													type="sequence"
													index={0}
													title={tRuleType("sequence")}
													enabled={isRuleEnabled("seq-preserve")}
													onToggle={() => toggleRule("seq-preserve")}
												>
													<label className="space-y-1">
														<span className="block text-[11px] font-medium text-muted-foreground">
															{t("fields.labelSuffix")}
														</span>
														<input
															type="text"
															value={params.preserveSuffix}
															onChange={(e) =>
																setParams((p) => ({ ...p, preserveSuffix: e.target.value }))
															}
															className="h-7 w-full rounded-md border border-input bg-background px-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
														/>
													</label>
													<div className="flex items-center justify-between gap-2 pt-0.5">
														<span className="text-[11px] font-medium text-muted-foreground">
															{t("fields.padding")}
														</span>
														<div className="inline-flex rounded-md border border-input bg-background p-0.5">
															{[2, 3, 4].map((pad) => (
																<button
																	key={pad}
																	type="button"
																	onClick={() => setParams((p) => ({ ...p, preservePadding: pad }))}
																	className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
																		params.preservePadding === pad
																			? "bg-amber-500 text-white"
																			: "text-muted-foreground hover:text-foreground"
																	}`}
																>
																	{String(1).padStart(pad, "0")}
																</button>
															))}
														</div>
													</div>
												</EditorRuleCard>
											)}
										</div>

										{/* Subtle Footer Note inside Left Pane */}
										<div className="border-t bg-muted/20 px-3.5 py-2.5 text-[11px] leading-relaxed text-muted-foreground">
											{preset.note}
										</div>
									</div>

									{/* ─── Right Pane: PreviewPanel Replica ─── */}
									<div className="flex flex-col bg-background lg:col-span-7">
										{/* Panel Header with Authentic Pill Filter Bar */}
										<div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/30 px-4 py-2.5">
											<div className="flex items-center gap-2">
												<Eye className="h-4 w-4 text-primary" aria-hidden="true" />
												<span className="text-sm font-semibold tracking-tight text-foreground">
													{t("previewHeading")}
												</span>
											</div>

											<div className="flex gap-0.5 rounded-full bg-muted p-0.5">
												{(
													[
														{ key: "all", label: t("filterAll"), count: rows.length },
														{ key: "affected", label: t("filterAffected"), count: affectedCount },
														{ key: "conflicts", label: t("filterConflicts"), count: conflictCount },
													] as const
												).map((item) => (
													<button
														key={item.key}
														type="button"
														onClick={() => setFilter(item.key)}
														className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-all ${
															filter === item.key
																? "bg-card text-foreground shadow-2xs"
																: "text-muted-foreground hover:text-foreground"
														}`}
													>
														{item.label}
														<span
															className={`ml-1 text-[10px] ${
																item.key === "conflicts" && item.count > 0
																	? "font-semibold text-destructive"
																	: "opacity-75"
															}`}
														>
															{item.count}
														</span>
													</button>
												))}
											</div>
										</div>

										{/* Column Headers */}
										<div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)] items-center gap-2 border-b bg-muted/10 px-4 py-1.5 text-[11px] font-medium text-muted-foreground">
											<span>{tUseCases("originalLabel")}</span>
											<ArrowRight className="h-3 w-3 opacity-50" aria-hidden="true" />
											<span>{tUseCases("newNameLabel")}</span>
										</div>

										{/* Diff Preview Rows */}
										<div className="flex-1 divide-y divide-border/40">
											{visibleRows.length === 0 ? (
												<div className="flex h-36 items-center justify-center text-xs text-muted-foreground">
													{t("unchanged")}
												</div>
											) : (
												visibleRows.map((row) => (
													<div
														key={row.before}
														className={`grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)] items-center gap-2 px-4 py-2.5 transition-colors hover:bg-muted/25 ${
															row.conflict ? "bg-destructive/5" : ""
														}`}
													>
														<div className="flex min-w-0 items-center gap-2">
															<File
																className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60"
																aria-hidden="true"
															/>
															<span className="truncate font-mono text-xs text-foreground/85">
																<DiffOriginal segments={row.segments} />
															</span>
														</div>
														<ArrowRight
															className={`h-3.5 w-3.5 shrink-0 ${
																row.conflict
																	? "text-destructive"
																	: row.changed
																		? "text-emerald-500"
																		: "text-muted-foreground/35"
															}`}
															aria-hidden="true"
														/>
														<div className="flex min-w-0 items-center justify-between gap-2">
															<span className="truncate font-mono text-xs text-foreground">
																<DiffNew segments={row.segments} />
															</span>
															{!row.changed && (
																<span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
																	{t("unchanged")}
																</span>
															)}
														</div>
													</div>
												))
											)}
										</div>

										{/* Authentic Editor Bottom Action Bar */}
										<div className="flex flex-wrap items-center justify-between gap-3 border-t bg-card px-4 py-2.5">
											<Link
												href={`/guides/${preset.guideSlug}`}
												locale={locale}
												hrefLang={locale}
												className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
											>
												<BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
												{t("readGuide")}
											</Link>
											<Link
												href={`/app?recipe=${preset.id}&entry=${entry}`}
												prefetch={false}
												rel="nofollow"
												className="inline-flex items-center gap-1.5 rounded-md brand-gradient px-4 py-2 text-xs font-medium text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md"
											>
												<Play className="h-3 w-3 fill-current" aria-hidden="true" />
												{t("tryInApp")} ({affectedCount})
											</Link>
										</div>
									</div>
								</div>
							</div>
						);
					})()}
			</div>
		</div>
	);
}
