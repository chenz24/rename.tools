"use client";

import {
	ArrowDownAZ,
	Clapperboard,
	Database,
	FileUp,
	Filter,
	FlaskConical,
	FolderOpen,
	Loader2,
	Trash2,
	Upload,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useRef, useState } from "react";
import { FileTree } from "@/components/rename/FileTree";
import { FilterPanel } from "@/components/rename/FilterPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { MetadataLoadProgress } from "@/hooks/useMetadataLoader";
import type { SortMode, useRenameStore } from "@/hooks/useRenameStore";
import type { FileEntry, FilterCondition } from "@/lib/rename/types";

interface Props {
	onTryDemo?: () => Promise<void>;
	isDemo?: boolean;
	allFiles: FileEntry[];
	filteredFiles: FileEntry[];
	onAddFiles: ReturnType<typeof useRenameStore.getState>["addFiles"];
	onToggle: (id: string) => void;
	onSelectAll: (selected: boolean, filteredIds?: string[]) => void;
	onClear: () => void;
	onSortFiles: (mode: SortMode) => void;
	sortMode: SortMode;
	filterConditions: FilterCondition[];
	filterLogic: "AND" | "OR";
	onAddFilterCondition: () => void;
	onUpdateFilterCondition: (id: string, updates: Partial<FilterCondition>) => void;
	onRemoveFilterCondition: (id: string) => void;
	onSetFilterLogic: (logic: "AND" | "OR") => void;
	onClearFilter: () => void;
	onLoadMetadata?: () => void;
	metadataProgress?: MetadataLoadProgress;
	hasMetadata?: boolean;
	onOpenScraper?: () => void;
	scraperLoading?: boolean;
	hasScrapedData?: boolean;
	hasVideoFiles?: boolean;
}

export function FilePanel({
	onTryDemo,
	isDemo,
	allFiles,
	filteredFiles,
	onAddFiles,
	onToggle,
	onSelectAll,
	onClear,
	onSortFiles,
	sortMode,
	filterConditions,
	filterLogic,
	onAddFilterCondition,
	onUpdateFilterCondition,
	onRemoveFilterCondition,
	onSetFilterLogic,
	onClearFilter,
	onLoadMetadata,
	metadataProgress,
	hasMetadata,
	onOpenScraper,
	scraperLoading,
	hasScrapedData,
	hasVideoFiles,
}: Props) {
	const t = useTranslations("rename.files");
	const tGuide = useTranslations("rename.guidance");
	const [sampleMode, setSampleMode] = useState(false);
	const [sampleText, setSampleText] = useState("");
	const fileInput = useRef<HTMLInputElement>(null);
	const folderInput = useRef<HTMLInputElement>(null);
	const [filterOpen, setFilterOpen] = useState(false);
	const [isLoadingFiles, setIsLoadingFiles] = useState(false);
	const [loadingFileCount, setLoadingFileCount] = useState(0);

	const dropRef = useRef<HTMLDivElement>(null);
	const [dragging, setDragging] = useState(false);

	const addHandles = useCallback(
		async (handles: FileSystemHandle[]) => {
			const entries: FileSystemFileHandle[] = [];
			const paths: string[] = [];
			const parents: (FileSystemDirectoryHandle | undefined)[] = [];
			async function visit(
				handle: FileSystemHandle,
				path: string,
				parent?: FileSystemDirectoryHandle,
			) {
				if (handle.kind === "file") {
					entries.push(handle as FileSystemFileHandle);
					paths.push(path);
					parents.push(parent);
				} else {
					const directory = handle as FileSystemDirectoryHandle;
					for await (const child of directory.values())
						await visit(child, path + "/" + child.name, directory);
				}
			}
			for (const handle of handles) await visit(handle, handle.name);
			setLoadingFileCount(entries.length);
			await onAddFiles(
				entries.map((f) => f.name),
				entries,
				paths,
				{ parents, folderPaths: true },
			);
		},
		[onAddFiles],
	);

	const importFiles = async () => {
		if (typeof window.showOpenFilePicker !== "function") {
			fileInput.current?.click();
			return;
		}
		try {
			const handles = await window.showOpenFilePicker({ multiple: true });
			setIsLoadingFiles(true);
			await addHandles(handles);
		} catch (error) {
			if ((error as DOMException).name !== "AbortError") console.warn("File import failed", error);
		} finally {
			setIsLoadingFiles(false);
		}
	};

	const importFolder = async () => {
		if (typeof window.showDirectoryPicker !== "function") {
			folderInput.current?.click();
			return;
		}
		try {
			const directory = await window.showDirectoryPicker({ mode: "readwrite" });
			setLoadingFileCount(0);
			setIsLoadingFiles(true);
			await addHandles([directory]);
		} catch (error) {
			if ((error as DOMException).name !== "AbortError")
				console.warn("Folder import failed", error);
		} finally {
			setIsLoadingFiles(false);
		}
	};

	const handleDrop = async (event: React.DragEvent) => {
		event.preventDefault();
		setDragging(false);
		const items = Array.from(event.dataTransfer.items);
		const sourceFiles = Array.from(event.dataTransfer.files);
		setLoadingFileCount(0);
		setIsLoadingFiles(true);
		try {
			try {
				const handles = await Promise.all(items.map((item) => item.getAsFileSystemHandle?.()));
				const available = handles.filter((h): h is FileSystemHandle => !!h);
				if (available.length) {
					await addHandles(available);
					return;
				}
			} catch (error) {
				console.warn("Cannot read dropped handles", error);
			}
			await onAddFiles(
				sourceFiles.map((f) => f.name),
				undefined,
				undefined,
				{ sourceFiles },
			);
		} finally {
			setIsLoadingFiles(false);
		}
	};

	const importForPreview = (event: React.ChangeEvent<HTMLInputElement>) => {
		const sourceFiles = Array.from(event.currentTarget.files ?? []);
		event.currentTarget.value = "";
		void onAddFiles(
			sourceFiles.map((f) => f.name),
			undefined,
			sourceFiles.map((f) => f.webkitRelativePath || f.name),
			{ sourceFiles, folderPaths: true },
		);
	};

	const applySamples = useCallback(() => {
		const lines = sampleText
			.split("\n")
			.map((s) => s.trim())
			.filter(Boolean);

		const names: string[] = [];
		const relativePaths: string[] = [];

		for (const line of lines) {
			const normalized = line.replaceAll("\\", "/");
			const lastSlash = normalized.lastIndexOf("/");
			if (lastSlash >= 0) {
				const base = normalized.slice(lastSlash + 1);
				if (!base) continue;
				names.push(base);
				relativePaths.push(normalized);
			} else {
				names.push(normalized);
				relativePaths.push(normalized);
			}
		}

		if (names.length > 0) onAddFiles(names, undefined, relativePaths);
	}, [sampleText, onAddFiles]);

	const generateRandomSamples = useCallback(() => {
		const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
		const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
		const pad = (n: number, len: number) => String(n).padStart(len, "0");

		const roots = ["Photos", "Downloads", "Docs", "Music", "Videos", "Work"];
		const years = ["2022", "2023", "2024", "2025"];
		const months = Array.from({ length: 12 }, (_, i) => pad(i + 1, 2));
		const docNames = [
			"Report (Final)",
			"Meeting Notes",
			"Budget",
			"Proposal",
			"Invoice",
			"Resume",
			"Design Draft",
			"Plan",
		];
		const imageExts = ["jpg", "png", "webp"];
		const docExts = ["pdf", "docx", "xlsx", "pptx", "txt"];
		const musicExts = ["mp3", "flac", "m4a"];
		const videoExts = ["mp4", "mkv", "mov"];

		const total = rand(12, 24);
		const lines: string[] = [];

		for (let i = 0; i < total; i++) {
			const root = pick(roots);
			const year = pick(years);
			const month = pick(months);

			const kind = rand(1, 100);
			if (kind <= 45) {
				const ext = pick(imageExts);
				const idx = pad(rand(1, 9999), 4);
				lines.push(
					`${root}/${year}/${month}/IMG_${year}${month}${pad(rand(1, 28), 2)}_${idx}.${ext}`,
				);
			} else if (kind <= 75) {
				const ext = pick(docExts);
				const base = pick(docNames);
				const v = rand(1, 5);
				lines.push(`${root}/${year}/${base}_v${v}.${ext}`);
			} else if (kind <= 90) {
				const ext = pick(musicExts);
				const track = pad(rand(1, 20), 2);
				lines.push(
					`${root}/${pick(["Album A", "Album B", "Live"])}/${track} - ${pick(["Intro", "Theme", "Finale", "Bonus"])}` +
						`.${ext}`,
				);
			} else {
				const ext = pick(videoExts);
				lines.push(
					`${root}/${pick(["Season 01", "Season 02"])}/S${pad(rand(1, 2), 2)}E${pad(rand(1, 12), 2)} - ${pick(
						["Pilot", "The Return", "Final Cut", "Reunion"],
					)}.${ext}`,
				);
			}
		}

		setSampleText(lines.join("\n"));
	}, []);

	const selectedCount = filteredFiles.filter((f) => f.selected).length;
	const hasActiveFilter = filterConditions.length > 0;

	return (
		<div data-tour="files" className="flex h-full flex-col border-r">
			<input ref={fileInput} type="file" multiple hidden onChange={importForPreview} />
			<input
				ref={folderInput}
				type="file"
				multiple
				hidden
				{...{ webkitdirectory: "" }}
				onChange={importForPreview}
			/>
			{/* Panel Header + Import Buttons */}
			<div className="border-b bg-muted/20 px-3 py-3 flex items-center gap-2">
				<h2 className="text-sm font-medium text-foreground">{t("title")}</h2>
				<div className="ml-auto flex items-center gap-1">
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								size="sm"
								variant="outline"
								className="h-7 w-7 p-0"
								aria-label={t("importFiles")}
								onClick={importFiles}
							>
								<FileUp className="h-3.5 w-3.5" />
							</Button>
						</TooltipTrigger>
						<TooltipContent>
							<p>{t("importFiles")}</p>
						</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								size="sm"
								variant="outline"
								className="h-7 w-7 p-0"
								onClick={importFolder}
								aria-label={t("importFolder")}
							>
								<FolderOpen className="h-3.5 w-3.5" />
							</Button>
						</TooltipTrigger>
						<TooltipContent>
							<p>{t("importFolder")}</p>
						</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								size="sm"
								variant={sampleMode ? "default" : "outline"}
								className="h-7 w-7 p-0"
								onClick={() => setSampleMode(!sampleMode)}
								aria-label={t("sampleMode")}
								aria-expanded={sampleMode}
							>
								<FlaskConical className="h-3.5 w-3.5" />
							</Button>
						</TooltipTrigger>
						<TooltipContent>
							<p>{t("sampleMode")}</p>
						</TooltipContent>
					</Tooltip>
					{allFiles.some((f) => f.handle && f.metadataState !== "loaded") && onLoadMetadata && (
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									size="sm"
									variant={hasMetadata ? "default" : "outline"}
									className="h-7 w-7 p-0"
									aria-label={t("loadMetadata")}
									onClick={onLoadMetadata}
									disabled={metadataProgress?.state === "loading"}
								>
									{metadataProgress?.state === "loading" ? (
										<Loader2 className="h-3.5 w-3.5 animate-spin" />
									) : (
										<Database className="h-3.5 w-3.5" />
									)}
								</Button>
							</TooltipTrigger>
							<TooltipContent>
								<p>
									{metadataProgress?.state === "loading"
										? `${t("loadingMetadata")} (${metadataProgress.current}/${metadataProgress.total})`
										: t("loadMetadata")}
								</p>
							</TooltipContent>
						</Tooltip>
					)}
					{allFiles.length > 0 && hasVideoFiles && onOpenScraper && (
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									size="sm"
									variant={hasScrapedData ? "default" : "outline"}
									className="h-7 w-7 p-0"
									aria-label={t("scrapeMedia")}
									onClick={onOpenScraper}
									disabled={scraperLoading}
								>
									{scraperLoading ? (
										<Loader2 className="h-3.5 w-3.5 animate-spin" />
									) : (
										<Clapperboard className="h-3.5 w-3.5" />
									)}
								</Button>
							</TooltipTrigger>
							<TooltipContent>
								<p>{t("scrapeMedia")}</p>
							</TooltipContent>
						</Tooltip>
					)}
					{allFiles.length > 0 && (
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									size="sm"
									variant="ghost"
									aria-label={t("clear")}
									onClick={onClear}
									className="h-7 w-7 p-0"
								>
									<Trash2 className="h-3.5 w-3.5 text-destructive" />
								</Button>
							</TooltipTrigger>
							<TooltipContent>
								<p>{t("clear")}</p>
							</TooltipContent>
						</Tooltip>
					)}
				</div>
			</div>

			{isDemo && (
				<div className="border-b bg-primary/5 px-3 py-3 text-xs leading-relaxed">
					<p className="font-medium text-primary">{tGuide("demoLabel")}</p>
					<p className="mt-1 text-muted-foreground">{tGuide("demoHint")}</p>
				</div>
			)}

			{/* Sample Mode */}
			{sampleMode && (
				<div className="border-b px-3 py-2 space-y-2 animate-fade-in">
					<p className="text-xs text-muted-foreground">{t("sampleHint")}</p>
					<Textarea
						value={sampleText}
						onChange={(e) => setSampleText(e.target.value)}
						placeholder={t("samplePlaceholder")}
						aria-label={t("sampleHint")}
						className="text-xs min-h-[80px] max-h-40 overflow-y-auto"
					/>
					<div className="flex gap-2">
						<Button
							size="sm"
							variant="outline"
							onClick={generateRandomSamples}
							className="flex-1 text-xs"
						>
							{t("sampleGenerate")}
						</Button>
						<Button size="sm" onClick={applySamples} className="flex-1 text-xs">
							{t("importFiles")}
						</Button>
					</div>
				</div>
			)}

			{/* Drop Zone & File List */}
			<section
				ref={dropRef}
				aria-label={t("title")}
				className={`flex-1 min-h-0 flex flex-col transition-all duration-200 ${
					dragging ? "bg-primary/5 ring-2 ring-inset ring-primary/30" : ""
				}`}
				onDragOver={(e) => {
					e.preventDefault();
					setDragging(true);
				}}
				onDragLeave={() => setDragging(false)}
				onDrop={handleDrop}
			>
				{/* Select All + Sort + Filter */}
				{allFiles.length > 0 && (
					<div className="px-3 py-1.5 border-b">
						<div className="flex items-center gap-2">
							{filteredFiles.length > 0 && (
								// biome-ignore lint/a11y/useSemanticElements: <explanation>
								<div
									role="button"
									tabIndex={0}
									className="inline-flex items-center gap-1.5 text-xs h-7 px-2 cursor-pointer hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
									onClick={() =>
										onSelectAll(
											selectedCount !== filteredFiles.length,
											filteredFiles.map((f) => f.id),
										)
									}
									onKeyDown={(e) => {
										if (e.key === "Enter" || e.key === " ") {
											e.preventDefault();
											onSelectAll(
												selectedCount !== filteredFiles.length,
												filteredFiles.map((f) => f.id),
											);
										}
									}}
								>
									<Checkbox
										checked={filteredFiles.length > 0 && selectedCount === filteredFiles.length}
										onCheckedChange={() => {}}
									/>
									{selectedCount === filteredFiles.length ? t("deselectAll") : t("selectAll")}
								</div>
							)}

							<div className="flex-1" />

							{hasActiveFilter && (
								<span className="text-xs text-muted-foreground mr-2">
									{filteredFiles.length}/{allFiles.length}
								</span>
							)}

							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button size="sm" variant="outline" className="gap-1.5 text-xs h-7">
										<ArrowDownAZ className="h-3.5 w-3.5" />
										{t("sort")}
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end" className="w-48">
									<DropdownMenuRadioGroup
										value={sortMode}
										onValueChange={(v) => onSortFiles(v as SortMode)}
									>
										<DropdownMenuRadioItem value="import">
											{t("sortByImport")}
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="name-asc">
											{t("sortByNameAsc")}
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="name-desc">
											{t("sortByNameDesc")}
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="ext-asc">
											{t("sortByExtAsc")}
										</DropdownMenuRadioItem>
										<DropdownMenuRadioItem value="ext-desc">
											{t("sortByExtDesc")}
										</DropdownMenuRadioItem>
									</DropdownMenuRadioGroup>
								</DropdownMenuContent>
							</DropdownMenu>

							<Popover open={filterOpen} onOpenChange={setFilterOpen}>
								<PopoverTrigger asChild>
									<Button
										size="sm"
										variant={hasActiveFilter ? "default" : "outline"}
										className="gap-1.5 text-xs h-7 relative"
									>
										<Filter className="h-3.5 w-3.5" />
										{t("filter")}
										{hasActiveFilter && (
											<Badge
												variant="secondary"
												className="ml-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]"
											>
												{filterConditions.length}
											</Badge>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent align="end" className="w-[min(600px,calc(100vw-2rem))]">
									<FilterPanel
										conditions={filterConditions}
										logic={filterLogic}
										onAddCondition={onAddFilterCondition}
										onUpdateCondition={onUpdateFilterCondition}
										onRemoveCondition={onRemoveFilterCondition}
										onSetLogic={onSetFilterLogic}
										onClearAll={onClearFilter}
									/>
								</PopoverContent>
							</Popover>
						</div>
					</div>
				)}

				{/* Loading State */}
				{isLoadingFiles ? (
					<div className="flex-1 flex items-center justify-center p-3 overflow-y-auto">
						<div className="flex flex-col items-center gap-3 text-center">
							<Loader2 className="h-8 w-8 animate-spin text-primary" />
							<p className="text-sm text-muted-foreground">
								{loadingFileCount > 0
									? t("loadingFiles", { count: loadingFileCount })
									: t("scanningFiles")}
							</p>
						</div>
					</div>
				) : /* Empty State */
				allFiles.length === 0 ? (
					<div className="flex-1 flex items-center justify-center p-6">
						<div
							className={`flex flex-col items-center gap-3 w-full rounded-xl border-2 border-dashed px-3 py-6 text-center transition-colors ${
								dragging ? "border-primary bg-primary/5" : "border-muted-foreground/20"
							}`}
						>
							<div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
								<Upload className="h-6 w-6 text-primary" />
							</div>
							<p className="text-sm text-muted-foreground">{t("dropHint")}</p>
							<div className="flex flex-wrap justify-center gap-2 mt-2">
								<Button
									size="sm"
									variant="outline"
									className="gap-1.5 text-xs"
									onClick={importFiles}
								>
									<FileUp className="h-3.5 w-3.5" /> {t("importFiles")}
								</Button>
								<Button
									size="sm"
									variant="outline"
									className="gap-1.5 text-xs"
									onClick={importFolder}
								>
									<FolderOpen className="h-3.5 w-3.5" /> {t("importFolder")}
								</Button>
							</div>
							{onTryDemo && (
								<div className="w-full border-t pt-3 mt-1">
									<Button
										variant="secondary"
										size="sm"
										onClick={onTryDemo}
										className="w-full text-xs"
									>
										<FlaskConical className="size-3.5" /> {tGuide("tryDemo")}
									</Button>
									<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
										{tGuide("demoSafe")}
									</p>
								</div>
							)}
							{!onTryDemo && (
								<Button
									variant="link"
									size="sm"
									className="gap-1.5 text-xs text-muted-foreground mt-1"
									onClick={() => setSampleMode(true)}
								>
									<FlaskConical className="h-3.5 w-3.5" /> {t("trySampleMode")}
								</Button>
							)}
						</div>
					</div>
				) : (
					<ScrollArea className="flex-1">
						<div className="px-1 py-1">
							<FileTree files={filteredFiles} onToggle={onToggle} />
						</div>
					</ScrollArea>
				)}
			</section>

			{/* Status Bar */}
			<div className="border-t bg-muted/20 px-3 py-1.5 text-xs text-muted-foreground flex justify-between">
				<span>
					{t("total")} {allFiles.length} {t("items")}
					{hasActiveFilter && (
						<span className="ml-1 text-primary">
							({t("filtered")} {filteredFiles.length})
						</span>
					)}
				</span>
				<span>
					{t("selected")} {selectedCount} {t("items")}
				</span>
			</div>
		</div>
	);
}
