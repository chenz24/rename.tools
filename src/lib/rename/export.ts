import type { PreviewResult } from "./types";

export function exportRows(
	preview: PreviewResult[],
	imported: ReadonlyArray<Pick<PreviewResult, "importRoot">> = preview,
) {
	if (preview.some((row) => row.conflict)) return [];
	const rows = preview.filter((row) => row.hasChange);
	const root = imported[0]?.importRoot;
	const insideRoot = root && imported.every((file) => file.importRoot === root);
	return rows.map((row) => {
		const dir = insideRoot ? (row.dirPath ?? "").split("/").slice(1).join("/") : row.dirPath;
		const prefix = dir ? dir + "/" : "";
		return {
			oldName: prefix + row.original,
			newName: prefix + row.newName,
			conflict: row.conflict,
		};
	});
}

type Plan = ReturnType<typeof exportRows>;

export function scriptable(
	plan: Plan,
	preview: PreviewResult[],
	format: "bash" | "powershell" | "undo" = "bash",
) {
	if (!plan.length || preview.some((row) => row.conflict || (row.hasChange && row.ambiguousSource)))
		return false;
	const seen = new Set<string>();
	return plan.every((row) => {
		const source = row.oldName.normalize("NFC").toLowerCase();
		if (seen.has(source)) return false;
		seen.add(source);
		return [row.oldName, row.newName].every(
			(path) =>
				!path.includes("\0") &&
				(format !== "powershell" || (!path.includes("\\") && !/^[a-z]:/i.test(path))) &&
				path.split("/").every((part) => part && part !== "." && part !== ".."),
		);
	});
}

export function exportCsv(plan: Plan) {
	const cell = (s: string) => '"' + s.replaceAll('"', '""') + '"';
	return ["oldName,newName", ...plan.map((r) => cell(r.oldName) + "," + cell(r.newName))].join(
		"\r\n",
	);
}

export function exportScript(plan: Plan, format: "bash" | "powershell" | "undo") {
	if (format === "powershell") {
		const quote = (s: string) =>
			"'" + s.replace(/['\u2018\u2019\u201a\u201b]/g, (ch) => "'" + ch) + "'";
		return [
			"# Run from the base directory of the exported paths.",
			"$ErrorActionPreference = 'Stop'",
			...plan.map(
				(row) =>
					"Rename-Item -LiteralPath " +
					quote("./" + row.oldName) +
					" -NewName " +
					quote(row.newName.split("/").at(-1)!),
			),
		].join("\r\n");
	}
	const quote = (s: string) => "'" + s.replaceAll("'", "'\\''") + "'";
	const lines = [
		"#!/usr/bin/env bash",
		"# Run from the base directory of the exported paths.",
		"set -eu",
		"rename_file() {",
		'  if [[ -e "$2" || -L "$2" ]]; then',
		'    printf "Destination exists: %s\\n" "$2" >&2',
		"    return 1",
		"  fi",
		'  mv -n "$1" "$2"',
		'  [[ ! -e "$1" && ! -L "$1" ]]',
		"}",
	];
	const reverse = format === "undo";
	for (const row of reverse ? [...plan].reverse() : plan) {
		const from = reverse ? row.newName : row.oldName;
		const to = reverse ? row.oldName : row.newName;
		lines.push("rename_file " + quote("./" + from) + " " + quote("./" + to));
	}
	return lines.join("\n") + "\n";
}
