import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useRenameStore } from "@/hooks/useRenameStore";
import { buildParsedGroups, searchGroups } from "@/lib/media-scraper/matcher";
import { exportCsv, exportRows, exportScript, scriptable } from "@/lib/rename/export";
import { getGuidanceState } from "@/lib/rename/guidance";
import { computePreviewAsync } from "@/lib/rename/rules";
import { getDefaultConfig, type RuleConfig } from "@/lib/rename/types";

const state = useRenameStore.getState;
const prefix: RuleConfig = {
	type: "insert",
	config: { text: "new_", position: "start", index: 0 },
};
const regex = (pattern: string, replacement: string, flags = ""): RuleConfig => ({
	type: "regex",
	config: { pattern, replacement, flags },
});

function handle(name: string) {
	return {
		name,
		getFile: async () => ({ name, size: 40, lastModified: new Date(2026, 0, 1, 22).getTime() }),
		move: vi.fn(async (_target: string) => {}),
	};
}

async function importFiles(...names: string[]) {
	const handles = names.map(handle);
	await state().addFiles(names, handles as unknown as FileSystemFileHandle[]);
	return handles;
}

beforeEach(() => useRenameStore.setState(useRenameStore.getInitialState(), true));
afterEach(() => {
	vi.unstubAllGlobals();
	vi.useRealTimers();
});

describe("Execution and history", () => {
	it("keeps directory paths and partial results in sync across execute, undo and redo", async () => {
		const handles = [handle("a.jpg"), handle("b.jpg")];
		handles[1].move.mockRejectedValueOnce(Error("denied"));
		await state().addFiles(["a.jpg", "b.jpg"], handles as unknown as FileSystemFileHandle[], [
			"sub/a.jpg",
			"sub/b.jpg",
		]);
		state().addRulesFromTemplate([regex("jpg$", "png")], "full");
		await state().execute();
		expect(state().files[0]).toMatchObject({
			name: "a.png",
			baseName: "a",
			extension: ".png",
			relativePath: "sub/a.png",
		});
		expect(
			state()
				.preview.filter((row) => row.hasChange)
				.map((row) => row.original),
		).toEqual(["b.jpg"]);
		await state().undo();
		expect(state().files[0].relativePath).toBe("sub/a.jpg");
		await state().redo();
		expect(state().files[0].relativePath).toBe("sub/a.png");
		state().clearFiles();
		await importFiles("fresh.jpg");
		await state().undo();
		expect(handles[0].move.mock.calls.flat()).toEqual(["a.png", "a.jpg", "a.png"]);
		expect(state()).toMatchObject({
			canUndo: false,
			canRedo: false,
			executionProgress: null,
			executionLog: [],
		});
	});

	it("keeps the confirmed Auto-Fix preview while metadata arrives and recomputes after cancellation", async () => {
		const [a, b] = await importFiles("a.jpg", "b.jpg");
		let finishMove!: () => void;
		a.move.mockImplementationOnce(
			() =>
				new Promise<void>((resolve) => {
					finishMove = resolve;
				}),
		);
		state().addRulesFromTemplate([regex("^[ab]$", "photo")]);
		state().applyAutoFix();
		const confirmed = state().preview;
		const batch = state().execute();
		try {
			const id = state().files[0].id;
			state().updateFileMetadata(id, null, "loading");
			state().updateFileMetadata(id, { kind: "image", cameraMake: "Canon" }, "loaded");
			expect(state().preview).toBe(confirmed);
			expect(state().hasAutoFix).toBe(true);
			expect(state().isPreviewComputing).toBe(false);
		} finally {
			state().cancelExecution();
			finishMove();
			await batch;
		}
		expect(a.move).toHaveBeenCalledWith(confirmed[0].newName);
		expect(b.move).not.toHaveBeenCalled();
		expect(state().filteredFiles[0]).toMatchObject({
			name: confirmed[0].newName,
			metadata: { cameraMake: "Canon" },
			metadataState: "loaded",
		});
		expect(state().preview).not.toBe(confirmed);
		expect(state().hasMetadata).toBe(true);
	});

	it.each([
		"undo",
		"redo",
	] as const)("defers a queued JS preview and metadata updates during %s", async (mode) => {
		const [file] = await importFiles("a.jpg");
		state().addRulesFromTemplate([prefix]);
		await state().execute();
		if (mode === "redo") await state().undo();
		vi.useFakeTimers();
		state().addRule("customJs");
		expect(state().isPreviewComputing).toBe(true);
		const preview = state().preview;
		let finishMove!: () => void;
		file.move.mockImplementationOnce(
			() =>
				new Promise<void>((resolve) => {
					finishMove = resolve;
				}),
		);
		const batch = state()[mode]();
		try {
			state().updateFileMetadata(state().files[0].id, { kind: "image", iso: 100 }, "loaded");
			await vi.advanceTimersByTimeAsync(200);
			expect(state().preview).toBe(preview);
			expect(state().isPreviewComputing).toBe(false);
		} finally {
			finishMove();
			await batch;
			state().clearRules();
		}
		expect(state().filteredFiles[0].metadata).toMatchObject({ iso: 100 });
	});

	it("rechecks selection after auto-fix and never calls move on the deselected handle", async () => {
		const handles = await importFiles("a.jpg", "b.jpg", "photo (1).jpg");
		state().addRulesFromTemplate([regex("^[ab]$", "photo")]);
		state().applyAutoFix();
		expect(state().preview.map((row) => row.newName)).toEqual([
			"photo (2).jpg",
			"photo (3).jpg",
			"photo (1).jpg",
		]);
		state().resetAutoFix();
		expect(state().preview[0].conflict).toBe(true);
		state().applyAutoFix();
		state().toggleFileSelection(state().files[0].id);
		expect(state().hasAutoFix).toBe(false);
		await state().execute();
		expect(handles[0].move).not.toHaveBeenCalled();
		expect(handles[1].move).toHaveBeenCalledWith("photo.jpg");
	});

	it.each([
		"unselected",
		"filtered",
	])("protects a %s case-insensitive destination", async (kind) => {
		const handles = await importFiles("source.jpg", "TAKEN.jpg");
		if (kind === "unselected") state().toggleFileSelection(state().files[1].id);
		else {
			state().addFilterCondition();
			state().updateFilterCondition(state().filter.conditions[0].id, { value: "source" });
		}
		state().addRulesFromTemplate([regex("source", "taken")]);
		expect(state().preview[0].conflict).toBe(true);
		expect(
			(await computePreviewAsync(state().filteredFiles, state().rules, "name", state().files))[0]
				.conflict,
		).toBe(true);
		await state().execute();
		expect(handles[0].move).not.toHaveBeenCalled();
	});

	it("blocks chains, swaps and new on-disk occupants in a picked directory", async () => {
		const handles = [handle("a.jpg"), handle("b.jpg")];
		const parent = { getFileHandle: vi.fn().mockResolvedValue(handle("taken.jpg")) };
		for (const h of handles) Object.assign(h, { isSameEntry: async () => false });
		await state().addFiles(
			["a.jpg", "b.jpg"],
			handles as unknown as FileSystemFileHandle[],
			["root/a.jpg", "root/b.jpg"],
			{ parents: [parent, parent] as unknown as FileSystemDirectoryHandle[] },
		);
		const [a, b] = state().files;
		for (const next of ["c", "a"]) {
			state().setScrapedNames(
				new Map([
					[a.id, "b"],
					[b.id, next],
				]),
			);
			expect(state().preview[0].conflict).toBe(true);
			await state().execute();
			expect(handles[0].move).not.toHaveBeenCalled();
		}
		state().setScrapedNames(
			new Map([
				[a.id, "taken"],
				[b.id, "b"],
			]),
		);
		await state().execute();
		expect(state().executionLog[0].status).toBe("failed");
		expect(handles[0].move).not.toHaveBeenCalled();
	});

	it("cancels while waiting for activation, keeps successes undoable, and excludes reentry", async () => {
		const [a, b] = await importFiles("a.jpg", "b.jpg");
		b.move.mockRejectedValueOnce(Error("not allowed by the user agent"));
		state().addRulesFromTemplate([prefix]);
		const batch = state().execute();
		await state().execute();
		await vi.waitFor(() => expect(state().needsUserActivation).toBe(true));
		state().clearFiles();
		state().cancelExecution();
		await batch;
		expect(state().files.map((f) => f.name)).toEqual(["new_a.jpg", "b.jpg"]);
		await state().undo();
		expect(a.move.mock.calls.flat()).toEqual(["new_a.jpg", "a.jpg"]);
		expect(b.move).toHaveBeenCalledTimes(1);
	});
});

describe("Rules, import and filtering", () => {
	it("deduplicates by handle identity and retains distinct same-name files", async () => {
		const a = handle("video.mkv"),
			b = handle("video.mkv");
		const same = { ...a, isSameEntry: async (other: unknown) => other === a };
		await importFiles("unrelated.txt");
		await Promise.all(
			[a, same, b].map((h) => state().addFiles([h.name], [h as unknown as FileSystemFileHandle])),
		);
		expect(state().files).toHaveLength(3);
		state().addRulesFromTemplate([prefix]);
		state().toggleFileSelection(state().files[2].id);
		expect(scriptable(exportRows(state().preview), state().preview)).toBe(false);
	});

	it("keeps the selected file identity and gains a parent handle on folder reimport", async () => {
		const [original] = await importFiles("one.jpg");
		const id = state().files[0].id;
		state().toggleFileSelection(id);
		const parent = {} as FileSystemDirectoryHandle;
		await state().addFiles(
			["one.jpg"],
			[original as unknown as FileSystemFileHandle],
			["album/one.jpg"],
			{ folderPaths: true, parents: [parent] },
		);
		expect(state().files).toHaveLength(1);
		expect(state().files[0]).toMatchObject({
			id,
			selected: false,
			parentHandle: parent,
			importRoot: "album",
			relativePath: "album/one.jpg",
		});
	});

	it("uses the local calendar date, ignores blank OR conditions and accepts dotted extensions", async () => {
		await importFiles("a.jpg", "b.pdf");
		state().addFilterCondition();
		const id = state().filter.conditions[0].id;
		state().updateFilterCondition(id, { field: "extension", operator: "equals", value: ".jpg" });
		state().setFilterLogic("OR");
		state().addFilterCondition();
		expect(state().filteredFiles.map((f) => f.name)).toEqual(["a.jpg"]);
		state().updateFilterCondition(id, {
			field: "modified",
			operator: "equals",
			value: "2026-01-01",
		});
		expect(state().filteredFiles).toHaveLength(2);
		state().updateFilterCondition(id, { operator: "greaterThan" });
		expect(state().filteredFiles).toHaveLength(0);
	});

	it("formats filename-safe UTC time, replaces literal text once, and reports invalid regex", async () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-01-03T00:04:05Z"));
		await importFiles("{folderName}.jpg");
		state().addRulesFromTemplate([
			regex("^.*$", "aaa"),
			regex("a", "x"),
			{ type: "insert", config: { text: "{datetime}_{time}_", position: "start", index: 0 } },
		]);
		expect(state().preview[0]).toMatchObject({
			newName: "2026-01-03_00-04-05_00-04-05_xaa.jpg",
			conflict: false,
		});
		state().clearRules();
		state().addRulesFromTemplate([
			{ type: "insert", config: { text: "{name}_", position: "start", index: 0 } },
		]);
		expect(state().preview[0].newName).toBe("{folderName}_{folderName}.jpg");
		state().addRulesFromTemplate([regex("[", "")]);
		expect(state().preview[0]).toMatchObject({ error: "regex", conflict: true });
	});

	it("preserves zero and treats find/replace values as literal text", async () => {
		await importFiles("IMG_000.jpg");
		const sequence = getDefaultConfig("sequence");
		if (sequence.type !== "sequence") throw Error("Expected sequence");
		state().addRulesFromTemplate([
			{ ...sequence, config: { ...sequence.config, preserveOriginal: true, template: "{n}" } },
		]);
		expect(state().preview[0].newName).toBe("000.jpg");
		state().clearRules();
		const replace = getDefaultConfig("findReplace");
		if (replace.type !== "findReplace") throw Error("Expected findReplace");
		state().addRulesFromTemplate([
			{ ...replace, config: { ...replace.config, find: "0", replace: "$&" } },
		]);
		expect(state().preview[0].newName).toBe("IMG_$&$&$&.jpg");
		state().clearRules();
		state().addRulesFromTemplate([
			{
				...replace,
				config: {
					...replace.config,
					usePosition: true,
					fromEnd: true,
					positionStart: 5,
					positionCount: 5,
				},
			},
		]);
		expect(state().preview[0].newName).toBe("G_000.jpg");
	});

	it("keeps files imported after trying a shared recipe, even with the same name", async () => {
		await state().addFiles(["photo.jpg"], undefined, undefined, { demo: true });
		const [real] = await importFiles("photo.jpg");
		expect(state().files).toHaveLength(1);
		expect(state().files[0].handle).toBe(real);
	});
	it("keeps scraped names bound to file IDs and original extensions", async () => {
		await importFiles("Show.S01E01.mkv", "Show.S01E010.mkv");
		const [a, b] = state().files;
		state().toggleFileSelection(b.id);
		expect(buildParsedGroups(state().files).flatMap((g) => g.fileIds)).toEqual([a.id]);
		state().setExtensionScope("extension");
		state().setScrapedNames(new Map([[a.id, "My Show.01"]]));
		expect(state().preview.map((row) => row.newName)).toEqual(["My Show.01.mkv", b.name]);
		expect(getGuidanceState({ ...state(), selectedCount: 1 })).toBe("ready");
		vi.stubGlobal("fetch", vi.fn().mockRejectedValue(Error("offline")));
		await expect(searchGroups(buildParsedGroups(state().files), "test")).rejects.toThrow("offline");
	});
});

describe("Portable export", () => {
	it.each([
		"taken",
		"bad:name",
	])("withholds the entire export plan when a destination is %s", async (target) => {
		await importFiles("source.txt", "taken.txt", "safe.txt");
		state().addRulesFromTemplate([regex("^source$", target), regex("^safe$", "valid")]);
		expect(state().preview.some((row) => row.conflict)).toBe(true);
		expect(exportRows(state().preview, state().files)).toEqual([]);
	});

	it("keeps the imported roots in exported paths even when a filter hides the second root", async () => {
		await state().addFiles(
			["one.jpg", "two.jpg"],
			undefined,
			["Album/sub/one.jpg", "Other/two.jpg"],
			{ folderPaths: true },
		);
		state().addRulesFromTemplate([regex("^one$", "photo")]);
		const expected = [
			{ oldName: "Album/sub/one.jpg", newName: "Album/sub/photo.jpg", conflict: false },
		];
		expect(exportRows(state().preview, state().files)).toEqual(expected);
		state().addFilterCondition();
		state().updateFilterCondition(state().filter.conditions[0].id, { value: "one" });
		expect(state().preview).toHaveLength(1);
		expect(exportRows(state().preview, state().files)).toEqual(expected);
	});

	it("exports paths relative to an imported root and round-trips Bash and undo in a scratch folder", async () => {
		const names = ["O'Brien $5.jpg", 'read "me".jpg'];
		await state().addFiles(names, undefined, ["Album/one/" + names[0], "Album/two/" + names[1]], {
			folderPaths: true,
		});
		state().addRulesFromTemplate([regex("^.*$", "done")]);
		const plan = exportRows(state().preview);
		expect(scriptable(plan, state().preview)).toBe(true);
		expect(exportCsv(plan)).toContain('"two/read ""me"".jpg"');
		expect(exportScript(plan, "powershell")).toContain(
			"-LiteralPath './one/O''Brien $5.jpg' -NewName 'done.jpg'",
		);
		const scratch = mkdtempSync(join(tmpdir(), "rename-export-"));
		try {
			for (const [i, dir] of ["one", "two"].entries()) {
				mkdirSync(join(scratch, dir));
				writeFileSync(join(scratch, dir, names[i]), String(i));
			}
			execFileSync("bash", ["-c", exportScript(plan, "bash")], { cwd: scratch });
			expect(readFileSync(join(scratch, "one/done.jpg"), "utf8")).toBe("0");
			expect(readFileSync(join(scratch, "two/done.jpg"), "utf8")).toBe("1");
			execFileSync("bash", ["-c", exportScript(plan, "undo")], { cwd: scratch });
			expect(readFileSync(join(scratch, "one", names[0]), "utf8")).toBe("0");
		} finally {
			rmSync(scratch, { recursive: true, force: true });
		}
	});
});
