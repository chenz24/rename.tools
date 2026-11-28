import {
	ArrowLeft,
	ArrowRight,
	CalendarDays,
	ChevronRight,
	Clock3,
	ListTree,
	Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Article, BreadcrumbList, HowTo, WithContext } from "schema-dts";
import { GuideScreenshot } from "@/components/guides/GuideScreenshot";
import { JsonLd } from "@/components/JsonLd";
import { RecipeExample } from "@/components/RecipeExample";
import { Link } from "@/i18n/navigation";
import {
	GUIDE_LOCALES,
	type GuideCategory,
	getGuideBySlug,
	getGuideIndexCopy,
	getGuidePrimaryImage,
	getGuideSlugs,
	getRelatedGuides,
	isIndexableGuideLocale,
} from "@/lib/guides/content";
import { getGuideLanguages } from "@/lib/guides/locales";
import { getRecipeForGuide } from "@/lib/guides/recipes";
import { getLandingPage } from "@/lib/landing";
import { OG_LOCALES } from "@/lib/metadata";
import { charDiff } from "@/lib/rename/diff";
import { SITE_URL } from "@/lib/site";

type Props = {
	params: Promise<{ locale: string; slug: string }>;
};

const CATEGORY_DOT: Record<GuideCategory, string> = {
	"getting-started": "bg-emerald-500",
	photos: "bg-amber-500",
	patterns: "bg-rose-500",
	numbering: "bg-blue-500",
	media: "bg-violet-500",
};

const GUIDE_FEATURE_ANCHOR: Record<string, string> = {
	"batch-file-rename-basics": "/features#rules",
	"organize-photos-by-date-sequence": "/features#automation",
	"regex-batch-rename": "/features#regex",
	"sequence-file-numbering": "/features#sequence",
	"organize-music-video-files": "/features#automation",
	"add-prefix-suffix-to-filenames": "/features#insert",
	"replace-spaces-in-filenames": "/features#findReplace",
};

const GUIDE_LANDING_LINK: Record<string, "rename-pdf" | "rename-files"> = {
	"batch-file-rename-basics": "rename-files",
	"organize-photos-by-date-sequence": "rename-files",
	"regex-batch-rename": "rename-pdf",
	"sequence-file-numbering": "rename-files",
	"organize-music-video-files": "rename-files",
	"add-prefix-suffix-to-filenames": "rename-pdf",
	"replace-spaces-in-filenames": "rename-pdf",
};

// All guides ship with the build; unknown slugs must not trigger runtime rendering.
export const dynamicParams = false;

export function generateStaticParams() {
	return GUIDE_LOCALES.flatMap((locale) =>
		getGuideSlugs().map((slug) => ({
			locale,
			slug,
		})),
	);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale, slug } = await params;
	const guide = getGuideBySlug(slug, locale);

	if (!guide) {
		return {};
	}

	const isIndexable = isIndexableGuideLocale(locale);
	const canonicalLocale = isIndexable ? locale : "en";
	const canonical = `${SITE_URL}/${canonicalLocale}/guides/${guide.slug}`;
	const primaryImage = getGuidePrimaryImage(guide);
	const imageUrl = `${SITE_URL}${primaryImage?.src ?? "/opengraph-image.png"}`;
	const openGraphImages = [{ url: imageUrl }];

	return {
		title:
			guide.title.includes("Rename.Tools") || guide.title.length > 50
				? guide.title
				: `${guide.title} - Rename.Tools`,
		description: guide.description,
		metadataBase: new URL(SITE_URL),
		alternates: {
			canonical,
			languages: getGuideLanguages(`/guides/${guide.slug}`),
		},
		openGraph: {
			title: guide.title,
			description: guide.description,
			url: canonical,
			siteName: "Rename.Tools",
			locale: OG_LOCALES[canonicalLocale] ?? canonicalLocale,
			type: "article",
			publishedTime: guide.publishedAt,
			modifiedTime: guide.updatedAt,
			images: openGraphImages,
		},
		twitter: {
			card: "summary_large_image",
			title: guide.title,
			description: guide.description,
			images: [imageUrl],
		},
		robots: isIndexable ? undefined : { index: false, follow: true },
	};
}

function ExampleDiffCard({
	before,
	after,
	note,
	beforeLabel,
	afterLabel,
}: {
	before: string;
	after: string;
	note?: string;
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
		<div className="overflow-hidden rounded-2xl border border-border/70 bg-card">
			<div className="grid grid-cols-1 gap-2.5 px-4 py-3.5 font-mono text-xs leading-relaxed sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3 sm:px-5">
				<div className="min-w-0">
					<span className="mr-2 inline-block rounded bg-muted px-1.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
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

				<div className="min-w-0 border-t border-border/50 pt-2.5 sm:border-t-0 sm:pt-0">
					<span className="mr-2 inline-block rounded bg-emerald-500/10 px-1.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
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

			{note && (
				<p className="border-t border-border/60 bg-muted/25 px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5 sm:text-sm">
					{note}
				</p>
			)}
		</div>
	);
}

export default async function GuideDetailPage({ params }: Props) {
	const { locale, slug } = await params;
	setRequestLocale(locale);

	const guide = getGuideBySlug(slug, locale);
	if (!guide) {
		notFound();
	}

	const copy = getGuideIndexCopy(locale);
	const recipe = getRecipeForGuide(slug);
	const recipeLabel = copy.tryExample;
	const relatedGuides = getRelatedGuides(guide, locale);
	const landingSlug = GUIDE_LANDING_LINK[guide.slug] ?? "rename-files";
	const relatedLanding = getLandingPage(landingSlug, locale);
	const canonicalLocale = isIndexableGuideLocale(locale) ? locale : "en";
	const url = `${SITE_URL}/${canonicalLocale}/guides/${guide.slug}`;
	const primaryImage = getGuidePrimaryImage(guide);

	const articleSchema: WithContext<Article> = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: guide.title,
		description: guide.description,
		datePublished: guide.publishedAt,
		dateModified: guide.updatedAt,
		inLanguage: guide.locale,
		mainEntityOfPage: url,
		image: primaryImage ? `${SITE_URL}${primaryImage.src}` : undefined,
		author: {
			"@type": "Organization",
			name: "Rename.Tools",
			url: `${SITE_URL}/${canonicalLocale}/about`,
		},
		publisher: {
			"@type": "Organization",
			name: "Rename.Tools",
			logo: {
				"@type": "ImageObject",
				url: `${SITE_URL}/logo.svg`,
			},
		},
		articleBody: [
			guide.intro,
			...guide.sections.flatMap((section) => [
				section.title,
				...section.body,
				...(section.steps ?? []),
				...(section.examples ?? []).flatMap((example) => [
					`${example.before} -> ${example.after}`,
					example.note ?? "",
				]),
			]),
		]
			.filter(Boolean)
			.join("\n"),
	};

	const breadcrumbSchema: WithContext<BreadcrumbList> = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Rename.Tools",
				item: `${SITE_URL}/${canonicalLocale}`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: copy.eyebrow,
				item: `${SITE_URL}/${canonicalLocale}/guides`,
			},
			{
				"@type": "ListItem",
				position: 3,
				name: guide.title,
				item: url,
			},
		],
	};

	const howToSteps = guide.sections.flatMap((section) => section.steps ?? []);
	const howToSchema: WithContext<HowTo> | null =
		howToSteps.length > 0
			? {
					"@context": "https://schema.org",
					"@type": "HowTo",
					name: guide.title,
					description: guide.description,
					inLanguage: guide.locale,
					step: howToSteps.map((step, index) => ({
						"@type": "HowToStep",
						position: index + 1,
						text: step,
					})),
				}
			: null;

	const tocItems = guide.sections.map((section, index) => ({
		id: `section-${index + 1}`,
		num: String(index + 1).padStart(2, "0"),
		title: section.title,
	}));

	return (
		<>
			<JsonLd data={articleSchema} />
			<JsonLd data={breadcrumbSchema} />
			{howToSchema && <JsonLd data={howToSchema} />}
			<article className="min-h-screen bg-background text-foreground">
				{/* ─── Editorial Header ──────────────────────────────── */}
				<header className="relative overflow-hidden border-b border-border/60">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[360px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.10),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.18),transparent_70%)]"
					/>
					<div className="mx-auto max-w-5xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12">
						<nav
							aria-label="Breadcrumb"
							className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm"
						>
							<Link
								prefetch={false}
								href="/guides"
								className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
							>
								<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
								{copy.backToGuides}
							</Link>
							<ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
							<span className="inline-flex items-center gap-1.5 text-foreground/80">
								<span
									className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[guide.category]}`}
									aria-hidden="true"
								/>
								{guide.categoryLabel}
							</span>
						</nav>

						<div className="mt-6 max-w-3xl">
							<h1 className="text-3xl font-bold leading-[1.14] tracking-tight text-foreground sm:text-4xl md:text-[2.75rem]">
								{guide.title}
							</h1>
							<p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
								{guide.intro}
							</p>

							<div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground sm:text-sm">
								<Link
									prefetch={false}
									href="/about"
									className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
								>
									Rename.Tools
								</Link>
								<span aria-hidden="true">·</span>
								<span className="inline-flex items-center gap-1.5">
									<Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
									{guide.readingTime} {copy.minRead}
								</span>
								<span aria-hidden="true">·</span>
								<span className="inline-flex items-center gap-1.5">
									<CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
									{copy.updated} {guide.updatedAt}
								</span>
							</div>
						</div>
					</div>
				</header>

				{/* ─── Main 2-Column Reading Layout ──────────────────── */}
				<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 md:py-16">
					<div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_272px] lg:gap-12">
						{/* Article Body */}
						<div className="min-w-0 space-y-12">
							{recipe && <RecipeExample recipe={recipe} locale={locale} entry="guide" />}

							{guide.sections.map((section, sectionIndex) => (
								<section
									key={section.title}
									id={`section-${sectionIndex + 1}`}
									className={`scroll-mt-24 ${sectionIndex > 0 ? "border-t border-border/60 pt-10" : ""}`}
								>
									<div className="flex items-baseline gap-3">
										<span className="font-mono text-xs font-semibold text-muted-foreground/60">
											{String(sectionIndex + 1).padStart(2, "0")}
										</span>
										<h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
											{section.title}
										</h2>
									</div>

									<div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
										{section.body.map((paragraph) => (
											<p key={paragraph}>{paragraph}</p>
										))}
									</div>

									{section.image && (
										<figure className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-muted/30 p-1.5 shadow-xs">
											<div className="overflow-hidden rounded-xl border border-border/50 bg-background">
												<GuideScreenshot
													src={section.image.src}
													alt={section.image.alt}
													sizes="(max-width: 639px) calc(100vw - 44px), (max-width: 1023px) calc(100vw - 60px), 664px"
													className="block h-auto w-full"
												/>
											</div>
											{section.image.caption && (
												<figcaption className="px-3 pt-2.5 pb-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
													{section.image.caption}
												</figcaption>
											)}
										</figure>
									)}

									{section.steps && (
										<ol className="mt-6 divide-y divide-border/50 overflow-hidden rounded-2xl border border-border/70 bg-card">
											{section.steps.map((step, index) => (
												<li
													key={step}
													className="flex items-start gap-3.5 px-5 py-3.5 text-sm leading-relaxed"
												>
													<span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-muted font-mono text-xs font-semibold text-foreground">
														{index + 1}
													</span>
													<span className="text-foreground/95">{step}</span>
												</li>
											))}
										</ol>
									)}

									{section.examples && (
										<div className="mt-6 space-y-3">
											{section.examples.map((example) => (
												<ExampleDiffCard
													key={`${example.before}-${example.after}`}
													before={example.before}
													after={example.after}
													note={example.note}
													beforeLabel={copy.before}
													afterLabel={copy.after}
												/>
											))}
										</div>
									)}
								</section>
							))}
						</div>

						{/* Sticky Sidebar: TOC + Quick Action + Related Guides */}
						<aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
							{/* On This Page TOC */}
							<nav
								aria-label={copy.onThisPage}
								className="rounded-2xl border border-border/70 bg-card p-5"
							>
								<div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
									<ListTree className="h-3.5 w-3.5" aria-hidden="true" />
									<h2>{copy.onThisPage}</h2>
								</div>
								<ol className="mt-3.5 space-y-1 border-l border-border/70 pl-3">
									{tocItems.map((item) => (
										<li key={item.id}>
											<a
												href={`#${item.id}`}
												className="flex items-baseline gap-2 rounded-md px-2 py-1 text-xs leading-snug text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground sm:text-sm"
											>
												<span className="font-mono text-[11px] text-muted-foreground/60">
													{item.num}
												</span>
												<span>{item.title}</span>
											</a>
										</li>
									))}
								</ol>
							</nav>

							{/* Quick Try CTA Card */}
							<div className="rounded-2xl border border-border/70 bg-muted/30 p-5">
								<div className="flex items-center gap-2 text-xs font-semibold text-foreground">
									<Sparkles
										className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
										aria-hidden="true"
									/>
									<span>{recipe ? recipeLabel : copy.startRenaming}</span>
								</div>
								<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
									{copy.reviewHint}
								</p>
								<Link
									href={recipe ? `/app?recipe=${recipe.id}&entry=guide` : "/app"}
									prefetch={false}
									rel="nofollow"
									className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
								>
									{recipe ? recipeLabel : copy.startRenaming}
									<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
								</Link>
								<div className="mt-3 flex flex-col gap-1.5 border-t border-border/50 pt-3 text-xs">
									<Link
										href="/"
										className="font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
									>
										{copy.pillarHomeLabel}
									</Link>
									<Link
										href={`/${landingSlug}`}
										prefetch={false}
										className="text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
									>
										{relatedLanding.copy.breadcrumbLabel}
									</Link>
									<Link
										href={GUIDE_FEATURE_ANCHOR[guide.slug] ?? "/features"}
										className="text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
									>
										{copy.ruleReferenceLabel}
									</Link>
								</div>
							</div>

							{/* Related Guides */}
							<div className="rounded-2xl border border-border/70 bg-card p-5">
								<h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
									{copy.relatedGuides}
								</h2>
								<div className="mt-3.5 divide-y divide-border/50">
									{relatedGuides.map((relatedGuide) => (
										<Link
											prefetch={false}
											key={relatedGuide.slug}
											href={`/guides/${relatedGuide.slug}`}
											className="group block py-3 first:pt-0 last:pb-0"
										>
											<span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
												<span
													className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[relatedGuide.category]}`}
													aria-hidden="true"
												/>
												{relatedGuide.categoryLabel} · {relatedGuide.readingTime} {copy.minRead}
											</span>
											<span className="mt-1 block text-sm font-medium leading-snug text-foreground transition-colors group-hover:underline">
												{relatedGuide.title}
											</span>
										</Link>
									))}
								</div>
							</div>
						</aside>
					</div>

					{/* ─── Elevated CTA Card ─────────────────────────────── */}
					<section className="mt-16">
						<div className="relative overflow-hidden rounded-3xl border border-border/80 bg-muted/40 p-8 sm:p-12">
							<div
								aria-hidden="true"
								className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
							/>
							<div className="relative max-w-2xl">
								<h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
									{copy.ctaTitle}
								</h2>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
									{copy.ctaDesc}
								</p>
								<div className="mt-7 flex flex-wrap items-center gap-4">
									<Link
										href={recipe ? `/app?recipe=${recipe.id}&entry=guide` : "/app"}
										prefetch={false}
										rel="nofollow"
										className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:w-auto"
									>
										{recipe ? recipeLabel : copy.startRenaming}
										<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
											<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
										</span>
									</Link>
									<Link
										href="/"
										className="text-sm font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
									>
										{copy.pillarHomeLabel}
									</Link>
								</div>
							</div>
						</div>
					</section>
				</div>
			</article>
		</>
	);
}
