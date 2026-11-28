import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getGuideIndexCopy } from "@/lib/guides/copy";
import { getGuideLocale } from "@/lib/guides/locales";
import type { GuideRecipe } from "@/lib/guides/recipes";
import { charDiff } from "@/lib/rename/diff";

function RecipeDiffRow({
	before,
	after,
	beforeLabel,
	afterLabel,
}: {
	before: string;
	after: string;
	beforeLabel: string;
	afterLabel: string;
}) {
	const raw = charDiff(before, after);
	let offset = 0;
	const segments = raw.map((seg) => {
		const key = `${seg.type}-${offset}-${seg.text}`;
		offset += seg.text.length;
		return { ...seg, key };
	});

	return (
		<div className="grid grid-cols-1 gap-2 px-4 py-3 font-mono text-xs leading-relaxed sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
			<div className="min-w-0">
				<span className="mr-2 inline-block rounded bg-muted px-1.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:hidden">
					{beforeLabel}
				</span>
				<span className="whitespace-pre-wrap break-all text-foreground/80">
					{segments.map((seg) => {
						if (seg.type === "removed") {
							return (
								<span
									key={`b-${seg.key}`}
									className="rounded-xs bg-rose-500/15 px-0.5 text-rose-700 line-through dark:bg-rose-500/20 dark:text-rose-300"
								>
									{seg.text}
								</span>
							);
						}
						if (seg.type === "equal") {
							return <span key={`b-${seg.key}`}>{seg.text}</span>;
						}
						return null;
					})}
				</span>
			</div>

			<ArrowRight
				className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground/60 sm:block"
				aria-hidden="true"
			/>

			<div className="min-w-0 border-t border-border/50 pt-2 sm:border-t-0 sm:pt-0">
				<span className="mr-2 inline-block rounded bg-emerald-500/10 px-1.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400 sm:hidden">
					{afterLabel}
				</span>
				<span className="whitespace-pre-wrap break-all text-foreground">
					{segments.map((seg) => {
						if (seg.type === "added") {
							return (
								<span
									key={`a-${seg.key}`}
									className="rounded-xs bg-emerald-500/15 px-0.5 font-medium text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
								>
									{seg.text}
								</span>
							);
						}
						if (seg.type === "equal") {
							return <span key={`a-${seg.key}`}>{seg.text}</span>;
						}
						return null;
					})}
				</span>
			</div>
		</div>
	);
}

/** Server-rendered examples use the same inputs and rules as the app's recipe dialog. */
export function RecipeExample({
	recipe,
	locale,
	entry,
}: {
	recipe: GuideRecipe;
	locale: string;
	entry: "home" | "guide";
}) {
	const language = getGuideLocale(locale);
	const copy = getGuideIndexCopy(language);
	const Heading = entry === "home" ? "h3" : "h2";

	return (
		<div
			className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border/70 bg-card text-sm shadow-2xs"
			lang={language}
		>
			<div className="p-5 sm:p-6">
				<div className="flex items-start gap-3">
					<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
						<Sparkles
							className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
							aria-hidden="true"
						/>
					</div>
					<div className="min-w-0">
						<Heading className="text-base font-semibold leading-snug tracking-tight text-foreground">
							{recipe.name[language]}
						</Heading>
						<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
							{recipe.note[language]}
						</p>
					</div>
				</div>

				<div className="mt-4 overflow-hidden rounded-xl border border-border/60 bg-muted/25">
					<div className="hidden grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-border/60 bg-muted/40 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground sm:grid">
						<span>{copy.before}</span>
						<span className="w-3.5" aria-hidden="true" />
						<span>{copy.after}</span>
					</div>
					<div className="divide-y divide-border/50">
						{recipe.examples.map((example) => (
							<RecipeDiffRow
								key={example.before}
								before={example.before}
								after={example.after}
								beforeLabel={copy.before}
								afterLabel={copy.after}
							/>
						))}
					</div>
				</div>
			</div>

			<div className="mt-auto flex flex-col gap-3 border-t border-border/60 bg-muted/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<p className="text-xs leading-relaxed text-muted-foreground">{copy.reviewHint}</p>
				<div className="flex shrink-0 flex-wrap items-center gap-3">
					{entry === "home" && (
						<Link
							href={`/guides/${recipe.guideSlug}`}
							locale={language}
							hrefLang={language}
							className="text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
						>
							{copy.readGuide}
						</Link>
					)}
					<Link
						href={`/app?recipe=${recipe.id}&entry=${entry}`}
						prefetch={false}
						rel="nofollow"
						className="inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
					>
						{copy.tryExample}
						<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
					</Link>
				</div>
			</div>
		</div>
	);
}
