// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { MediaScraperDialog } from "@/components/rename/MediaScraperDialog";
import { useMediaScraper } from "@/hooks/useMediaScraper";
import { searchTv } from "@/lib/media-scraper/tmdb";
import type { FileEntry } from "@/lib/rename/types";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/lib/media-scraper/tmdb", () => ({
	searchTv: vi.fn(),
	getSeasonDetail: async () => ({ episodes: [{ episode_number: 1, name: "Pilot" }] }),
}));

function Harness({ open, files }: { open: boolean; files: FileEntry[] }) {
	const scraper = useMediaScraper();
	return (
		<MediaScraperDialog
			open={open}
			files={files}
			scraper={scraper}
			apiKey="test"
			onOpenChange={() => {}}
			onApplyResults={() => {}}
		/>
	);
}

it("preserves a pending search, candidates and results through metadata updates, then reparses on reopen", async () => {
	vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		},
	);
	const root = createRoot(document.createElement("div"));
	const file: FileEntry = {
		id: "1",
		name: "Show.S01E01.mkv",
		baseName: "Show.S01E01",
		extension: ".mkv",
		selected: true,
	};
	const render = (open: boolean, files: FileEntry[]) =>
		act(async () => {
			root.render(<Harness open={open} files={files} />);
		});
	const dialog = () => document.querySelector('[role="dialog"]')!;
	const button = (text: string) =>
		[...dialog().querySelectorAll("button")].find((b) => b.textContent === text);
	let finishSearch!: (rows: Awaited<ReturnType<typeof searchTv>>) => void;
	vi.mocked(searchTv).mockImplementationOnce(
		() =>
			new Promise((resolve) => {
				finishSearch = resolve;
			}),
	);
	try {
		await render(true, [file]);
		await act(async () => {
			button("startSearch")!.click();
		});
		await render(true, [{ ...file, metadataState: "loading" }]);
		await act(async () => {
			finishSearch([{ id: 1, name: "Show", first_air_date: "2025-01-01" }]);
		});
		expect(button("steps.confirm")).toBeDefined();
		await render(true, [{ ...file, metadataState: "loaded" }]);
		await act(async () => {
			button("steps.confirm")!.click();
		});
		expect(dialog().textContent).toContain("Pilot");
		await render(true, [{ ...file, metadataState: "loaded", metadata: { kind: "media" } }]);
		expect(dialog().textContent).toContain("Pilot");
		await render(false, [file]);
		await render(true, [{ ...file, id: "2", name: "Other.S01E01.mkv", baseName: "Other.S01E01" }]);
		expect(button("startSearch")).toBeDefined();
		expect(dialog().textContent).toContain("Other");
		expect(dialog().textContent).not.toContain("Pilot");
	} finally {
		await act(async () => {
			root.unmount();
		});
		vi.unstubAllGlobals();
	}
});
