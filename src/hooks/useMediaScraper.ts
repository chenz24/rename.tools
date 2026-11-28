"use client";

import { useCallback, useRef, useState } from "react";
import {
	buildParsedGroups,
	type FileMatchResult,
	matchFiles,
	type ParsedGroup,
	type ScraperState,
	searchGroups,
} from "@/lib/media-scraper";
import { formatScrapedName } from "@/lib/media-scraper/matcher";
import { DEFAULT_NAMING_TEMPLATES } from "@/lib/media-scraper/types";
import type { FileEntry } from "@/lib/rename/types";

export interface UseMediaScraperReturn {
	state: ScraperState;
	groups: ParsedGroup[];
	matchResults: FileMatchResult[];
	progress: { current: number; total: number };
	selectedTemplate: string;
	error: string | null;

	startParsing: (files: FileEntry[]) => void;
	startSearching: (apiKey: string, language?: string) => Promise<ParsedGroup[]>;
	updateGroupTitle: (groupId: string, title: string) => void;
	selectTmdbResult: (groupId: string, tmdbId: number) => void;
	fetchMatches: (
		files: FileEntry[],
		apiKey: string,
		groups?: ParsedGroup[],
		language?: string,
	) => Promise<void>;
	toggleMatch: (fileId: string) => void;
	toggleAllMatches: (selected: boolean) => void;
	setSelectedTemplate: (template: string) => void;
	getFormattedResults: (template: string) => Map<string, string>;
	reset: () => void;
}

export function useMediaScraper(): UseMediaScraperReturn {
	const [state, setState] = useState<ScraperState>("idle");
	const generation = useRef(0);
	const [groups, setGroups] = useState<ParsedGroup[]>([]);
	const [matchResults, setMatchResults] = useState<FileMatchResult[]>([]);
	const [progress, setProgress] = useState({ current: 0, total: 0 });
	const [selectedTemplate, setSelectedTemplate] = useState(DEFAULT_NAMING_TEMPLATES[0].template);
	const [error, setError] = useState<string | null>(null);

	const startParsing = useCallback((files: FileEntry[]) => {
		generation.current++;
		setState("parsing");
		setError(null);
		const parsed = buildParsedGroups(files);
		setGroups(parsed);
		setProgress({ current: 0, total: parsed.length });
		setState(parsed.length > 0 ? "parsing" : "idle");
	}, []);

	const startSearching = useCallback(
		async (apiKey: string, language = "en-US"): Promise<ParsedGroup[]> => {
			const request = ++generation.current;
			setState("searching");
			setError(null);
			try {
				const total = groups.length;
				setProgress({ current: 0, total });

				const updated = await searchGroups(groups, apiKey, language);

				if (request !== generation.current) throw new Error("Cancelled");
				setGroups(updated);
				setProgress({ current: total, total });
				setState("parsing");
				return updated;
			} catch (err: unknown) {
				if (request !== generation.current) throw err;
				const message = err instanceof Error ? err.message : "Search failed";
				setError(message);
				setState("error");
				throw err;
			}
		},
		[groups],
	);

	const updateGroupTitle = useCallback((groupId: string, title: string) => {
		setGroups((prev) => prev.map((g) => (g.id === groupId ? { ...g, title } : g)));
	}, []);

	const selectTmdbResult = useCallback((groupId: string, tmdbId: number) => {
		setGroups((prev) => prev.map((g) => (g.id === groupId ? { ...g, selectedTmdbId: tmdbId } : g)));
	}, []);

	const fetchMatches = useCallback(
		async (files: FileEntry[], apiKey: string, groupsToUse?: ParsedGroup[], language = "en-US") => {
			const request = ++generation.current;
			setState("searching");
			setError(null);
			try {
				const effectiveGroups = groupsToUse ?? groups;
				const results = await matchFiles(files, effectiveGroups, apiKey, language);
				if (request !== generation.current) throw new Error("Cancelled");
				setMatchResults(results);
				setState("matched");
			} catch (err: unknown) {
				if (request !== generation.current) throw err;
				const message = err instanceof Error ? err.message : "Match failed";
				setError(message);
				setState("error");
				throw err;
			}
		},
		[groups],
	);

	const toggleMatch = useCallback((fileId: string) => {
		setMatchResults((prev) =>
			prev.map((r) => (r.fileId === fileId ? { ...r, selected: !r.selected } : r)),
		);
	}, []);

	const toggleAllMatches = useCallback((selected: boolean) => {
		setMatchResults((prev) => prev.map((r) => (r.match ? { ...r, selected } : r)));
	}, []);

	const getFormattedResults = useCallback(
		(template: string) => {
			const names = new Map<string, string>();
			for (const row of matchResults) {
				if (row.selected && row.match)
					names.set(row.fileId, formatScrapedName(row.match, template));
			}
			return names;
		},
		[matchResults],
	);

	const reset = useCallback(() => {
		generation.current++;
		setState("idle");
		setGroups([]);
		setMatchResults([]);
		setProgress({ current: 0, total: 0 });
		setError(null);
	}, []);

	return {
		state,
		groups,
		matchResults,
		progress,
		selectedTemplate,
		error,
		startParsing,
		startSearching,
		updateGroupTitle,
		selectTmdbResult,
		fetchMatches,
		toggleMatch,
		toggleAllMatches,
		setSelectedTemplate,
		getFormattedResults,
		reset,
	};
}
