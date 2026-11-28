import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { useRenameStore } from "@/hooks/useRenameStore";
import { routing } from "@/i18n/routing";
import { computePreview } from "@/lib/rename/rules";
import { getDefaultConfig, type FileEntry, type RuleConfig } from "@/lib/rename/types";

const MESSAGES_DIR = path.resolve(process.cwd(), "messages");

function loadLocale(locale: string) {
	return JSON.parse(fs.readFileSync(path.join(MESSAGES_DIR, `${locale}.json`), "utf8"));
}

function flatten(obj: Record<string, unknown>, prefix = ""): Record<string, string> {
	const out: Record<string, string> = {};
	for (const [k, v] of Object.entries(obj)) {
		const key = prefix ? `${prefix}.${k}` : k;
		if (v && typeof v === "object" && !Array.isArray(v)) {
			Object.assign(out, flatten(v as Record<string, unknown>, key));
		} else {
			out[key] = String(v);
		}
	}
	return out;
}

function mockFile(name: string, id = "1"): FileEntry {
	const dot = name.lastIndexOf(".");
	return {
		id,
		name,
		baseName: dot > 0 ? name.slice(0, dot) : name,
		extension: dot > 0 ? name.slice(dot) : "",
		selected: true,
	};
}

const en = loadLocale("en");
const enAll = flatten(en);
const enFeatures = flatten(en.features);
const enGuideLinks = flatten(en.guideLinks);

describe("features localization & metadata parity", () => {
	it.each(routing.locales)(
		"%s has 100% key parity across all namespaces and complete translations",
		(locale) => {
			const data = loadLocale(locale);
			const all = flatten(data);
			const features = flatten(data.features);
			const guideLinks = flatten(data.guideLinks);
			const legal = flatten(data.legal);
			const enLegal = flatten(en.legal);

			expect(Object.keys(all).sort()).toEqual(Object.keys(enAll).sort());
			expect(Object.keys(features).sort()).toEqual(Object.keys(enFeatures).sort());
			expect(Object.keys(guideLinks).sort()).toEqual(Object.keys(enGuideLinks).sort());
			expect(data.metadata.features.title).toBeTruthy();
			expect(data.metadata.features.description).toBeTruthy();
			expect(data.metadata.app.title).toBeTruthy();

			if (locale !== "en") {
				for (const [key, value] of Object.entries(features)) {
					expect(value.trim().length).toBeGreaterThan(0);
					if (key.endsWith(".before") || key.endsWith(".after")) continue;
					expect(value, `${locale}.features.${key} should not stay in English`).not.toBe(
						enFeatures[key],
					);
				}
				for (const [key, value] of Object.entries(legal)) {
					expect(value.trim().length).toBeGreaterThan(0);
					expect(value, `${locale}.legal.${key} should not stay in English`).not.toBe(enLegal[key]);
				}
				expect(data.metadata.features.title).not.toBe(en.metadata.features.title);
				expect(data.metadata.app.title).not.toBe(en.metadata.app.title);
			}
		},
	);
});

describe("features rule examples are reproducible by the rename engine", () => {
	it("findReplace example", () => {
		const def = getDefaultConfig("findReplace");
		if (def.type !== "findReplace") throw new Error("invalid default");
		const rule: RuleConfig = {
			type: "findReplace",
			config: { ...def.config, find: "IMG_", replace: "Photo_" },
		};
		const [res] = computePreview([mockFile(en.features.findReplace.before)], [{ id: "1", enabled: true, ruleConfig: rule }], "name");
		expect(res.newName).toBe(en.features.findReplace.after);
	});

	it("insert example", () => {
		const rule: RuleConfig = {
			type: "insert",
			config: { text: "2024-03-15_", position: "start", index: 0 },
		};
		const [res] = computePreview([mockFile(en.features.insert.before)], [{ id: "1", enabled: true, ruleConfig: rule }], "name");
		expect(res.newName).toBe(en.features.insert.after);
	});

	it("sequence example", () => {
		const def = getDefaultConfig("sequence");
		if (def.type !== "sequence") throw new Error("invalid default");
		const rule: RuleConfig = {
			type: "sequence",
			config: { ...def.config, start: 1, padding: 3, template: "{n}_{name}" },
		};
		const inputs = en.features.sequence.before.split(", ").map((n: string, i: number) => mockFile(n, String(i + 1)));
		const results = computePreview(inputs, [{ id: "1", enabled: true, ruleConfig: rule }], "name");
		expect(results.map((r) => r.newName).join(", ")).toBe(en.features.sequence.after);
	});

	it("caseStyle example", () => {
		const rule: RuleConfig = {
			type: "caseStyle",
			config: { mode: "kebab-case", style: "none" },
		};
		const [res] = computePreview([mockFile(en.features.caseStyle.before)], [{ id: "1", enabled: true, ruleConfig: rule }], "name");
		expect(res.newName).toBe(en.features.caseStyle.after);
	});

	it("regex example", () => {
		const rule: RuleConfig = {
			type: "regex",
			config: {
				pattern: "^(\\d{4}-\\d{2}-\\d{2})_(.+?)\\s*\\[DRAFT\\]$",
				replacement: "$2_$1",
				flags: "",
			},
		};
		const [res] = computePreview([mockFile(en.features.regex.before)], [{ id: "1", enabled: true, ruleConfig: rule }], "name");
		expect(res.newName).toBe(en.features.regex.after);
	});

	it("removeCleanup example", () => {
		const def = getDefaultConfig("removeCleanup");
		if (def.type !== "removeCleanup") throw new Error("invalid default");
		const rule: RuleConfig = {
			type: "removeCleanup",
			config: {
				...def.config,
				mode: "cleanup",
				removeDigits: true,
				removeSymbols: true,
				removeSpaces: true,
			},
		};
		const [res] = computePreview([mockFile(en.features.removeCleanup.before)], [{ id: "1", enabled: true, ruleConfig: rule }], "name");
		expect(res.newName).toBe(en.features.removeCleanup.after);
	});
});

describe("file list sorting uses natural numeric ordering", () => {
	it("orders 1, 2, 10 instead of 1, 10, 2", async () => {
		const store = useRenameStore.getState();
		store.clearFiles();
		await store.addFiles(["photo10.jpg", "photo2.jpg", "photo1.jpg"]);
		useRenameStore.getState().sortFiles("name-asc");
		expect(useRenameStore.getState().files.map((f) => f.name)).toEqual([
			"photo1.jpg",
			"photo2.jpg",
			"photo10.jpg",
		]);
		useRenameStore.getState().clearFiles();
	});
});
