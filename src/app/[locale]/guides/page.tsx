import { ArrowRight, BookOpen, CalendarDays, ChevronRight, Clock3, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { BreadcrumbList, CollectionPage, WithContext } from "schema-dts";
import { GuideScreenshot } from "@/components/guides/GuideScreenshot";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import {
	type GuideCategory,
	getAllGuides,
	getGuideIndexCopy,
	getGuidePrimaryImage,
	isIndexableGuideLocale,
} from "@/lib/guides/content";
import { getGuideLanguages } from "@/lib/guides/locales";
import { getRecipeForGuide } from "@/lib/guides/recipes";
import { getLandingPage } from "@/lib/landing";
import { OG_LOCALES } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

type Props = {
	params: Promise<{ locale: string }>;
};

const CATEGORY_DOT: Record<GuideCategory, string> = {
	"getting-started": "bg-emerald-500",
	photos: "bg-amber-500",
	patterns: "bg-rose-500",
	numbering: "bg-blue-500",
	media: "bg-violet-500",
};

const DIRECTORY_GROUPS = [
	{
		key: "byTask" as const,
		dot: "bg-blue-500",
		slugs: [
			"batch-file-rename-basics",
			"regex-batch-rename",
			"sequence-file-numbering",
			"add-prefix-suffix-to-filenames",
			"replace-spaces-in-filenames",
		],
	},
	{
		key: "byMaterial" as const,
		dot: "bg-violet-500",
		slugs: ["organize-photos-by-date-sequence", "organize-music-video-files"],
	},
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	const copy = getGuideIndexCopy(locale);
	const isIndexable = isIndexableGuideLocale(locale);
	const canonicalLocale = isIndexable ? locale : "en";
	const canonical = `${SITE_URL}/${canonicalLocale}/guides`;
	const imageUrl = `${SITE_URL}/opengraph-image.png`;

	return {
		title: copy.title,
		description: copy.description,
		metadataBase: new URL(SITE_URL),
		alternates: {
			canonical,
			languages: getGuideLanguages("/guides"),
		},
		openGraph: {
			title: copy.title,
			description: copy.description,
			url: canonical,
			siteName: "Rename.Tools",
			locale: OG_LOCALES[canonicalLocale] ?? canonicalLocale,
			type: "website",
			images: [
				{
					url: imageUrl,
					width: 1200,
					height: 630,
					alt: copy.heading,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: copy.title,
			description: copy.description,
			images: [imageUrl],
		},
		robots: isIndexable ? undefined : { index: false, follow: true },
	};
}

export default async function GuidesPage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);

	const copy = getGuideIndexCopy(locale);
	const guides = getAllGuides(locale);
	const featuredGuides = guides.slice(0, 3);
	const renameFilesLanding = getLandingPage("rename-files", locale);
	const renamePdfLanding = getLandingPage("rename-pdf", locale);
	const guideLinkLocale = isIndexableGuideLocale(locale) ? locale : "en";
	const canonicalUrl = `${SITE_URL}/${guideLinkLocale}/guides`;

	const breadcrumbSchema: WithContext<BreadcrumbList> = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Rename.Tools",
				item: `${SITE_URL}/${guideLinkLocale}`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: copy.eyebrow,
				item: canonicalUrl,
			},
		],
	};

	const collectionSchema: WithContext<CollectionPage> = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: copy.title,
		description: copy.description,
		url: canonicalUrl,
		inLanguage: guideLinkLocale,
		isPartOf: {
			"@type": "WebSite",
			name: "Rename.Tools",
			url: SITE_URL,
		},
	};

	return (
		<>
			<JsonLd data={breadcrumbSchema} />
			<JsonLd data={collectionSchema} />
			<div className="min-h-screen bg-background text-foreground">
				{/* ─── Asymmetric Hero + Quick Directory Card ────────── */}
				<section className="relative overflow-hidden">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(16,185,129,0.10),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(16,185,129,0.18),transparent_70%)]"
					/>

					<div className="mx-auto max-w-5xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 md:pt-20">
						<div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
							{/* Left: Editorial Intro */}
							<div className="lg:col-span-7">
								<div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-2xs backdrop-blur-xs">
									<span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
									<span>{copy.eyebrow}</span>
								</div>

								<h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl md:text-[3rem]">
									{copy.heading}
								</h1>
								<p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
									{copy.intro}
								</p>

								<div className="mt-7 flex flex-wrap items-center gap-3">
									<Link
										href="/app"
										prefetch={false}
										className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-opacity hover:opacity-90"
									>
										{copy.startRenaming}
										<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
											<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
										</span>
									</Link>
									<a
										href="#all-guides"
										className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
									>
										<BookOpen className="h-4 w-4" aria-hidden="true" />
										{copy.allGuides} ({guides.length})
									</a>
								</div>
							</div>

							{/* Right: Unified Quick Directory Card (By Task + By Material) */}
							<nav
								aria-label={copy.findGuides}
								className="overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-xs backdrop-blur-xs lg:col-span-5"
							>
								<div className="divide-y divide-border/60">
									{DIRECTORY_GROUPS.map((group) => (
										<div key={group.key} className="p-4 sm:p-5">
											<div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
												<span className={`h-2 w-2 rounded-full ${group.dot}`} aria-hidden="true" />
												<h2>{copy[group.key]}</h2>
											</div>
											<ul className="mt-3 space-y-1">
												{group.slugs.map((slug) => {
													const guide = guides.find((item) => item.slug === slug);
													return guide ? (
														<li key={slug}>
															<Link
																prefetch={false}
																href={`/guides/${slug}`}
																locale={guideLinkLocale}
																className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground/90 transition-colors hover:bg-muted/60 hover:text-foreground"
															>
																<span className="truncate">{guide.title}</span>
																<ChevronRight
																	className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5"
																	aria-hidden="true"
																/>
															</Link>
														</li>
													) : null;
												})}
											</ul>
										</div>
									))}
									<div className="bg-muted/20 p-4 sm:px-5 sm:py-3.5">
										<div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium">
											<Link
												prefetch={false}
												href="/rename-files"
												className="inline-flex items-center gap-1 text-foreground/90 underline underline-offset-4 transition-colors hover:text-foreground"
											>
												{renameFilesLanding.copy.breadcrumbLabel}
												<ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
											</Link>
											<Link
												prefetch={false}
												href="/rename-pdf"
												className="inline-flex items-center gap-1 text-foreground/90 underline underline-offset-4 transition-colors hover:text-foreground"
											>
												{renamePdfLanding.copy.breadcrumbLabel}
												<ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
											</Link>
										</div>
									</div>
								</div>
							</nav>
						</div>
					</div>
				</section>

				{/* ─── Featured Workflows (3-Card Visual Showcase) ────── */}
				<section
					aria-labelledby="featured-guides-heading"
					className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14 md:py-16"
				>
					<div className="flex items-center gap-2 text-sm text-muted-foreground">
						<Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
						<h2
							id="featured-guides-heading"
							className="text-lg font-semibold tracking-tight text-foreground sm:text-xl"
						>
							{copy.featured}
						</h2>
					</div>

					<div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
						{featuredGuides.map((guide) => {
							const primaryImage = getGuidePrimaryImage(guide);
							return (
								<Link
									prefetch={false}
									key={guide.slug}
									href={`/guides/${guide.slug}`}
									locale={guideLinkLocale}
									className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all hover:border-border hover:shadow-md"
								>
									{primaryImage && (
										<div className="overflow-hidden border-b border-border/60 bg-muted/30">
											<GuideScreenshot
												src={primaryImage.src}
												alt={primaryImage.alt}
												sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 33vw, 314px"
												className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
											/>
										</div>
									)}
									<div className="flex flex-1 flex-col p-5">
										<div className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
											<span
												className={`h-2 w-2 rounded-full ${CATEGORY_DOT[guide.category]}`}
												aria-hidden="true"
											/>
											<span>{guide.categoryLabel}</span>
										</div>
										<h3 className="mt-2.5 text-base font-semibold leading-snug tracking-tight text-foreground group-hover:underline sm:text-lg">
											{guide.title}
										</h3>
										<p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
											{guide.description}
										</p>
										<div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3.5 text-xs text-muted-foreground">
											<div className="flex items-center gap-3">
												<span className="inline-flex items-center gap-1">
													<Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
													{guide.readingTime} {copy.minRead}
												</span>
												<span className="inline-flex items-center gap-1">
													<CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
													{guide.updatedAt}
												</span>
											</div>
											<ArrowRight
												className="h-3.5 w-3.5 text-foreground/70 transition-transform group-hover:translate-x-0.5"
												aria-hidden="true"
											/>
										</div>
									</div>
								</Link>
							);
						})}
					</div>
				</section>

				{/* ─── All Guides (Tinted Band + Clean Hairline List) ── */}
				<section
					id="all-guides"
					aria-labelledby="all-guides-heading"
					className="scroll-mt-24 border-y border-border/60 bg-muted/20"
				>
					<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
						<div className="flex items-center justify-between gap-4">
							<div className="flex items-center gap-2">
								<BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
								<h2
									id="all-guides-heading"
									className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
								>
									{copy.allGuides}
								</h2>
							</div>
							<span className="rounded-full border border-border/70 bg-background px-2.5 py-0.5 font-mono text-xs tabular-nums text-muted-foreground">
								{guides.length}
							</span>
						</div>

						<div className="mt-6 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-background shadow-2xs">
							{guides.map((guide, index) => {
								const hasRecipe = Boolean(getRecipeForGuide(guide.slug));
								return (
									<Link
										prefetch={false}
										key={guide.slug}
										href={`/guides/${guide.slug}`}
										locale={guideLinkLocale}
										className="group grid gap-4 p-5 transition-colors hover:bg-muted/30 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-6"
									>
										<span className="hidden font-mono text-xs font-medium text-muted-foreground/60 sm:block">
											{String(index + 1).padStart(2, "0")}
										</span>

										<div className="min-w-0">
											<div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
												<span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
													<span
														className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[guide.category]}`}
														aria-hidden="true"
													/>
													{guide.categoryLabel}
												</span>
												<span aria-hidden="true">·</span>
												<span>
													{guide.readingTime} {copy.minRead}
												</span>
												<span aria-hidden="true">·</span>
												<span>{guide.updatedAt}</span>
												{hasRecipe && (
													<span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
														<Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
														{copy.tryExample}
													</span>
												)}
											</div>
											<h3 className="mt-1.5 text-base font-semibold tracking-tight text-foreground group-hover:underline sm:text-lg">
												{guide.title}
											</h3>
											<p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
												{guide.description}
											</p>
										</div>

										<div className="flex items-center gap-1.5 text-sm font-medium text-foreground sm:pl-4">
											<span>{copy.readGuide}</span>
											<ArrowRight
												className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
												aria-hidden="true"
											/>
										</div>
									</Link>
								);
							})}
						</div>
					</div>
				</section>

				{/* ─── Elevated CTA Card (Unified with Home & Features) ─ */}
				<section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
					<div className="relative overflow-hidden rounded-3xl border border-border/80 bg-muted/40 p-8 sm:p-12 md:p-14">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
						/>
						<div className="relative max-w-2xl">
							<h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
								{copy.ctaTitle}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
								{copy.ctaDesc}
							</p>
							<div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
								<Link
									href="/app"
									prefetch={false}
									rel="nofollow"
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:w-auto"
								>
									{copy.startRenaming}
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
		</>
	);
}
