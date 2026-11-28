import {
	ArrowLeftRight,
	ArrowRight,
	BookOpen,
	BookTemplate,
	Brain,
	Check,
	ChevronRight,
	CloudOff,
	Code2,
	Cpu,
	Download,
	Eraser,
	Eye,
	FileText,
	Filter,
	Github,
	Hash,
	Heart,
	ListOrdered,
	Lock,
	MousePointerClick,
	Regex,
	Shield,
	SortAsc,
	Sparkles,
	Terminal,
	TextCursorInput,
	Tv,
	Type,
	Undo2,
	Variable,
	WifiOff,
	Zap,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { BreadcrumbList, WebPage, WithContext } from "schema-dts";
import { FeatureCategoryNav } from "@/components/features/FeatureCategoryNav";
import { GuideLink } from "@/components/GuideLink";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { generatePageMetadata } from "@/lib/metadata";
import { charDiff } from "@/lib/rename/diff";
import { SITE_URL } from "@/lib/site";

type Props = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
	const { locale } = await params;
	return generatePageMetadata({ locale, path: "/features", namespace: "metadata.features" });
}

/* ─── Category nav ─────────────────────────────────────────────── */
const CATEGORIES = [
	{ id: "rules", color: "bg-rose-500", count: 7 },
	{ id: "preview", color: "bg-blue-500", count: 8 },
	{ id: "automation", color: "bg-violet-500", count: 7 },
	{ id: "privacy", color: "bg-emerald-500", count: 6 },
] as const;

/* ─── Rule definitions ─────────────────────────────────────────── */
const RULES = [
	{
		id: "findReplace",
		num: "01",
		icon: ArrowLeftRight,
		color: "text-blue-600 dark:text-blue-400",
		bgColor: "bg-blue-500/10",
		capCount: 5,
		recipeId: "spaces-to-underscores",
	},
	{
		id: "insert",
		num: "02",
		icon: TextCursorInput,
		color: "text-emerald-600 dark:text-emerald-400",
		bgColor: "bg-emerald-500/10",
		capCount: 5,
		recipeId: "prefix-suffix",
	},
	{
		id: "sequence",
		num: "03",
		icon: Hash,
		color: "text-amber-600 dark:text-amber-400",
		bgColor: "bg-amber-500/10",
		capCount: 7,
		recipeId: "sequence-preserve",
	},
	{
		id: "caseStyle",
		num: "04",
		icon: Type,
		color: "text-violet-600 dark:text-violet-400",
		bgColor: "bg-violet-500/10",
		capCount: 5,
		recipeId: undefined,
	},
	{
		id: "regex",
		num: "05",
		icon: Regex,
		color: "text-rose-600 dark:text-rose-400",
		bgColor: "bg-rose-500/10",
		capCount: 5,
		recipeId: "regex-date",
	},
	{
		id: "customJs",
		num: "06",
		icon: Code2,
		color: "text-cyan-600 dark:text-cyan-400",
		bgColor: "bg-cyan-500/10",
		capCount: 6,
		recipeId: undefined,
	},
	{
		id: "removeCleanup",
		num: "07",
		icon: Eraser,
		color: "text-orange-600 dark:text-orange-400",
		bgColor: "bg-orange-500/10",
		capCount: 5,
		recipeId: undefined,
	},
] as const;

/* ─── Supported template variables with universal sample outputs ─ */
const COMMON_TEMPLATE_VARS = [
	{ token: "{name}", sample: "vacation" },
	{ token: "{n}", sample: "001" },
	{ token: "{date}", sample: "2026-05-22" },
	{ token: "{date:YYYY-MM}", sample: "2026-05" },
	{ token: "{time}", sample: "14:30:00" },
	{ token: "{datetime}", sample: "2026-05-22_14:30:00" },
	{ token: "{timestamp}", sample: "1779460200000" },
	{ token: "{folderName}", sample: "Tokyo" },
	{ token: "{relativePath}", sample: "2026/Tokyo/IMG.jpg" },
] as const;

const METADATA_TEMPLATE_VARS = [
	{ token: "{exif.date}", sample: "2026-05-22" },
	{ token: "{exif.camera}", sample: "Sony A7IV" },
	{ token: "{media.artist}", sample: "Taylor Swift" },
	{ token: "{media.title}", sample: "Love Story" },
	{ token: "{media.album}", sample: "Fearless" },
	{ token: "{media.year}", sample: "2008" },
	{ token: "{media.track}", sample: "01" },
] as const;

/* ─── Preview features (8 items -> seamless 2×4 hairline matrix) ─ */
const PREVIEW_FEATURES = [
	{ id: "livePreview", icon: Eye, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
	{
		id: "conflictDetection",
		icon: Shield,
		color: "text-rose-600 dark:text-rose-400",
		bg: "bg-rose-500/10",
	},
	{
		id: "filterViews",
		icon: Filter,
		color: "text-emerald-600 dark:text-emerald-400",
		bg: "bg-emerald-500/10",
	},
	{
		id: "extensionControl",
		icon: FileText,
		color: "text-violet-600 dark:text-violet-400",
		bg: "bg-violet-500/10",
	},
	{
		id: "undoRedo",
		icon: Undo2,
		color: "text-amber-600 dark:text-amber-400",
		bg: "bg-amber-500/10",
	},
	{
		id: "oneClickExecute",
		icon: MousePointerClick,
		color: "text-cyan-600 dark:text-cyan-400",
		bg: "bg-cyan-500/10",
	},
	{
		id: "advancedFilter",
		icon: ListOrdered,
		color: "text-orange-600 dark:text-orange-400",
		bg: "bg-orange-500/10",
	},
	{
		id: "sorting",
		icon: SortAsc,
		color: "text-pink-600 dark:text-pink-400",
		bg: "bg-pink-500/10",
	},
] as const;

/* ─── Universal pattern badges for Bento cards ─────────────────── */
const TEMPLATE_PATTERN_PILLS = [
	"[draft] → ∅",
	"YYYY-MM-DD_",
	"S01E01 -",
	"camelCase → kebab-case",
	"IMG_ → Photo_001",
	"01. Track",
] as const;

const EXPORT_FORMATS = [
	"Bash (.sh)",
	"PowerShell (.ps1)",
	"Undo (.sh)",
	"JSON (.json)",
	"CSV (.csv)",
] as const;

/* ─── Privacy features (6 items -> seamless 2×3 hairline matrix) ─ */
const PRIVACY_FEATURES = [
	{
		id: "localProcessing",
		icon: Cpu,
		color: "text-emerald-600 dark:text-emerald-400",
		bg: "bg-emerald-500/10",
	},
	{
		id: "noUpload",
		icon: CloudOff,
		color: "text-blue-600 dark:text-blue-400",
		bg: "bg-blue-500/10",
	},
	{
		id: "noRetention",
		icon: Lock,
		color: "text-violet-600 dark:text-violet-400",
		bg: "bg-violet-500/10",
	},
	{
		id: "offlineReady",
		icon: WifiOff,
		color: "text-orange-600 dark:text-orange-400",
		bg: "bg-orange-500/10",
	},
	{
		id: "openSource",
		icon: Github,
		color: "text-cyan-600 dark:text-cyan-400",
		bg: "bg-cyan-500/10",
	},
	{
		id: "freeForever",
		icon: Heart,
		color: "text-rose-600 dark:text-rose-400",
		bg: "bg-rose-500/10",
	},
] as const;

/* ─── Compact Workbench-Style Diff Strip ───────────────────────── */
function DiffStrip({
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
	const rawSegments = charDiff(before, after);
	let offset = 0;
	const segments = rawSegments.map((seg) => {
		const key = `${seg.type}-${offset}-${seg.text}`;
		offset += seg.text.length;
		return { ...seg, key };
	});

	return (
		<div className="rounded-xl border border-border/70 bg-muted/35 px-3.5 py-3 font-mono text-xs leading-relaxed">
			<div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
				<div className="min-w-0">
					<span className="mr-2 inline-block rounded bg-background/80 px-1.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
						{beforeLabel}
					</span>
					<span className="break-all text-foreground/80">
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
					<span className="mr-2 inline-block rounded bg-emerald-500/10 px-1.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
						{afterLabel}
					</span>
					<span className="break-all text-foreground">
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
		</div>
	);
}

/* ═══════════════════════════════════════════════════════════════════ */
export default async function FeaturesPage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations("features");
	const tHeader = await getTranslations("header");
	const tMeta = await getTranslations("metadata.features");

	const pageUrl = `${SITE_URL}/${locale}/features`;
	const breadcrumbSchema: WithContext<BreadcrumbList> = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Rename.Tools",
				item: `${SITE_URL}/${locale}`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: tHeader("features"),
				item: pageUrl,
			},
		],
	};

	const webPageSchema: WithContext<WebPage> = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name: tMeta("title"),
		description: tMeta("description"),
		url: pageUrl,
		inLanguage: locale,
		isPartOf: {
			"@type": "WebSite",
			name: "Rename.Tools",
			url: SITE_URL,
		},
	};

	return (
		<>
			<JsonLd data={breadcrumbSchema} />
			<JsonLd data={webPageSchema} />
			<div className="min-h-screen bg-background text-foreground">
				{/* ─── Asymmetric Editorial Hero ─────────────────────── */}
				<section className="relative overflow-hidden">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.13),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.22),transparent_70%)]"
					/>
					<div className="mx-auto max-w-5xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 md:pt-20">
						<div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
							{/* Left: Headline + Description + CTAs */}
							<div className="lg:col-span-7">
								<div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-2xs backdrop-blur-xs">
									<span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" />
									<span>{t("heroBadge")}</span>
								</div>

								<h1 className="mt-5 whitespace-pre-line text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl md:text-[3rem]">
									{t("heroTitle")}
								</h1>
								<p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
									{t("heroDesc")}
								</p>

								<div className="mt-7 flex flex-wrap items-center gap-3">
									<Link
										href="/app"
										prefetch={false}
										className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-opacity hover:opacity-90"
									>
										{t("cta")}
										<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
											<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
										</span>
									</Link>
									<Link
										href="/guides"
										className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
									>
										<BookOpen className="h-4 w-4" aria-hidden="true" />
										{t("browseGuides")}
									</Link>
								</div>
							</div>

							{/* Right: Compact Architecture & Spec Overview Card */}
							<div className="lg:col-span-5">
								<div className="overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-xs backdrop-blur-xs">
									<div className="divide-y divide-border/60">
										{CATEGORIES.map((cat) => (
											<a
												key={cat.id}
												href={`#${cat.id}`}
												className="group flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted/40"
											>
												<span className="flex items-center gap-2.5 font-medium text-foreground">
													<span
														className={`h-2 w-2 rounded-full ${cat.color}`}
														aria-hidden="true"
													/>
													{t(`category.${cat.id}`)}
												</span>
												<span className="flex items-center gap-1.5 font-mono text-xs tabular-nums text-muted-foreground">
													<span>{cat.count}</span>
													<ChevronRight
														className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
														aria-hidden="true"
													/>
												</span>
											</a>
										))}
									</div>
									<div className="grid grid-cols-2 gap-px border-t border-border/60 bg-border/60 text-xs">
										<div className="bg-muted/25 px-3.5 py-2.5 text-muted-foreground">
											{t("specRules")}
										</div>
										<div className="bg-muted/25 px-3.5 py-2.5 text-muted-foreground">
											{t("specTemplates")}
										</div>
										<div className="bg-muted/25 px-3.5 py-2.5 text-muted-foreground">
											{t("specVariables")}
										</div>
										<div className="bg-muted/25 px-3.5 py-2.5 font-medium text-emerald-700 dark:text-emerald-400">
											{t("specLocal")}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* ─── Sticky Category Nav (Scroll Spy + Quick CTA) ──── */}
				<FeatureCategoryNav
					ariaLabel={t("navLabel")}
					ctaLabel={tHeader("openApp")}
					categories={CATEGORIES.map((category) => ({
						...category,
						label: t(`category.${category.id}`),
					}))}
				/>

				{/* ══════════════════════════════════════════════════════ */}
				{/* SECTION 1: Rule System (Sticky Master-Detail Layout)  */}
				{/* ══════════════════════════════════════════════════════ */}
				<section
					id="rules"
					aria-labelledby="rules-heading"
					className="mx-auto max-w-5xl scroll-mt-28 px-4 py-14 sm:px-6 sm:py-16 md:py-20"
				>
					<div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
						{/* Sticky Left Index */}
						<div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<span
									className="inline-block h-2.5 w-2.5 rounded-full bg-rose-500"
									aria-hidden="true"
								/>
								<span className="font-medium">{t("category.rules")}</span>
								<ChevronRight className="h-4 w-4" aria-hidden="true" />
							</div>
							<h2
								id="rules-heading"
								className="mt-3 whitespace-pre-line text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl"
							>
								{t("rules.title")}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{t("rules.desc")}
							</p>

							{/* Desktop Quick-Jump Rule List */}
							<ol className="mt-6 hidden space-y-1 border-l border-border/70 pl-3 lg:block">
								{RULES.map((rule) => {
									const Icon = rule.icon;
									return (
										<li key={rule.id}>
											<a
												href={`#${rule.id}`}
												className="group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
											>
												<span className="font-mono text-[11px] text-muted-foreground/60">
													{rule.num}
												</span>
												<Icon className={`h-3.5 w-3.5 shrink-0 ${rule.color}`} aria-hidden="true" />
												<span className="truncate">{t(`${rule.id}.title`)}</span>
											</a>
										</li>
									);
								})}
							</ol>
						</div>

						{/* Right Editorial Rule Stack */}
						<div className="space-y-4 lg:col-span-8">
							{RULES.map((rule) => {
								const Icon = rule.icon;
								const capKeys = Array.from({ length: rule.capCount }, (_, i) => `c${i + 1}`);
								const tryHref = rule.recipeId
									? `/app?recipe=${rule.recipeId}&entry=features`
									: "/app";

								return (
									<article
										key={rule.id}
										id={rule.id}
										className="scroll-mt-32 overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors hover:border-border"
									>
										<div className="p-5 sm:p-6">
											{/* Header Row */}
											<div className="flex items-start gap-3.5">
												<div
													className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${rule.bgColor}`}
												>
													<Icon
														className={`h-5 w-5 ${rule.color}`}
														strokeWidth={1.75}
														aria-hidden="true"
													/>
												</div>
												<div className="min-w-0 flex-1">
													<div className="flex items-center justify-between gap-2">
														<h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
															{t(`${rule.id}.title`)}
														</h3>
														<span className="font-mono text-xs font-medium text-muted-foreground/60">
															{rule.num}
														</span>
													</div>
													<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
														{t(`${rule.id}.desc`)}
													</p>
												</div>
											</div>

											{/* Compact Workbench Diff Strip */}
											<div className="mt-4">
												<DiffStrip
													before={t(`${rule.id}.before`)}
													after={t(`${rule.id}.after`)}
													beforeLabel={t("before")}
													afterLabel={t("after")}
												/>
											</div>

											{/* 2-Column Compact Capabilities */}
											<ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2">
												{capKeys.map((ck) => (
													<li
														key={ck}
														className="flex items-start gap-2 text-[13px] leading-snug text-foreground/90"
													>
														<Check
															className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${rule.color}`}
															aria-hidden="true"
														/>
														<span>{t(`${rule.id}.capabilities.${ck}`)}</span>
													</li>
												))}
											</ul>
										</div>

										{/* Subtle Action & Best-For Footer Bar */}
										<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/60 bg-muted/20 px-5 py-3 text-xs sm:px-6">
											<p className="text-muted-foreground">
												<span className="font-medium text-foreground">{t("bestFor")}:</span>{" "}
												{t(`${rule.id}.bestFor`)}
											</p>
											<div className="flex shrink-0 items-center gap-3.5">
												<GuideLink
													topic={rule.id}
													className="inline-block text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
												/>
												<Link
													href={tryHref}
													prefetch={false}
													rel="nofollow"
													className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
												>
													{t("tryInApp")}
													<ArrowRight className="h-3 w-3" aria-hidden="true" />
												</Link>
											</div>
										</div>
									</article>
								);
							})}
						</div>
					</div>

					{/* Hairline Template Variables Reference Table */}
					<div className="mt-12 overflow-hidden rounded-2xl border border-border/70 bg-card">
						<div className="flex flex-col gap-2 border-b border-border/60 bg-muted/25 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
							<div className="flex items-center gap-2.5">
								<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
									<Variable className="h-4 w-4 text-primary" aria-hidden="true" />
								</div>
								<div>
									<h3 className="text-sm font-semibold text-foreground sm:text-base">
										{t("variables.title")}
									</h3>
									<p className="text-xs leading-relaxed text-muted-foreground">
										{t("variables.desc")}
									</p>
								</div>
							</div>
						</div>

						<div className="grid grid-cols-1 divide-y divide-border/60 md:grid-cols-2 md:divide-x md:divide-y-0">
							<div className="p-5 sm:p-6">
								<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
									{t("variables.commonLabel")}
								</p>
								<div className="mt-3.5 flex flex-wrap gap-2">
									{COMMON_TEMPLATE_VARS.map((item) => (
										<div
											key={item.token}
											className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-2.5 py-1 font-mono text-xs"
										>
											<code className="font-medium text-foreground">{item.token}</code>
											<span className="text-muted-foreground/50" aria-hidden="true">
												→
											</span>
											<span className="text-muted-foreground">{item.sample}</span>
										</div>
									))}
								</div>
							</div>

							<div className="p-5 sm:p-6">
								<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
									{t("variables.metadataLabel")}
								</p>
								<div className="mt-3.5 flex flex-wrap gap-2">
									{METADATA_TEMPLATE_VARS.map((item) => (
										<div
											key={item.token}
											className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-2.5 py-1 font-mono text-xs"
										>
											<code className="font-medium text-foreground">{item.token}</code>
											<span className="text-muted-foreground/50" aria-hidden="true">
												→
											</span>
											<span className="text-muted-foreground">{item.sample}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* ══════════════════════════════════════════════════════ */}
				{/* SECTION 2: Preview & Workflow (Seamless 2×4 Matrix)   */}
				{/* ══════════════════════════════════════════════════════ */}
				<section
					id="preview"
					aria-labelledby="preview-heading"
					className="scroll-mt-28 border-y border-border/60 bg-muted/20"
				>
					<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
						<div className="max-w-2xl">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<span
									className="inline-block h-2.5 w-2.5 rounded-full bg-blue-500"
									aria-hidden="true"
								/>
								<span className="font-medium">{t("category.preview")}</span>
								<ChevronRight className="h-4 w-4" aria-hidden="true" />
							</div>
							<h2
								id="preview-heading"
								className="mt-3 whitespace-pre-line text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl"
							>
								{t("preview.title")}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
								{t("preview.desc")}
							</p>
						</div>

						{/* Architectural 1px Hairline Matrix */}
						<div className="mt-10 overflow-hidden rounded-2xl border border-border/70 bg-border/60 shadow-2xs">
							<div className="grid grid-cols-1 gap-px sm:grid-cols-2">
								{PREVIEW_FEATURES.map((feat) => {
									const Icon = feat.icon;
									return (
										<div
											key={feat.id}
											className="flex items-start gap-4 bg-background p-5 transition-colors hover:bg-muted/20 sm:p-6"
										>
											<div
												className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${feat.bg}`}
											>
												<Icon
													className={`h-4 w-4 ${feat.color}`}
													strokeWidth={1.75}
													aria-hidden="true"
												/>
											</div>
											<div className="min-w-0">
												<h3 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
													{t(`previewFeatures.${feat.id}.title`)}
												</h3>
												<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
													{t(`previewFeatures.${feat.id}.desc`)}
												</p>
											</div>
										</div>
									);
								})}
							</div>
						</div>
					</div>
				</section>

				{/* ══════════════════════════════════════════════════════ */}
				{/* SECTION 3: Templates & Automation (Asymmetric Bento)  */}
				{/* ══════════════════════════════════════════════════════ */}
				<section
					id="automation"
					aria-labelledby="automation-heading"
					className="mx-auto max-w-5xl scroll-mt-28 px-4 py-14 sm:px-6 sm:py-16 md:py-20"
				>
					<div className="max-w-2xl">
						<div className="flex items-center gap-2 text-sm text-muted-foreground">
							<span
								className="inline-block h-2.5 w-2.5 rounded-full bg-violet-500"
								aria-hidden="true"
							/>
							<span className="font-medium">{t("category.automation")}</span>
							<ChevronRight className="h-4 w-4" aria-hidden="true" />
						</div>
						<h2
							id="automation-heading"
							className="mt-3 whitespace-pre-line text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl"
						>
							{t("automation.title")}
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
							{t("automation.desc")}
						</p>
					</div>

					{/* 7-Item Asymmetric Bento: Row 1 (7+5) · Row 2 (4+4+4) · Row 3 (5+7) */}
					<div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
						{/* Row 1 Left: 11 Built-in Templates (7 cols) */}
						<div className="flex flex-col justify-between gap-5 rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border sm:col-span-2 lg:col-span-7">
							<div>
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
									<BookTemplate
										className="h-5 w-5 text-violet-600 dark:text-violet-400"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</div>
								<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground sm:text-lg">
									{t("automationFeatures.templateLibrary.title")}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{t("automationFeatures.templateLibrary.desc")}
								</p>
							</div>
							<div className="flex flex-wrap gap-1.5">
								{TEMPLATE_PATTERN_PILLS.map((pattern) => (
									<span
										key={pattern}
										className="rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-xs text-foreground/85"
									>
										{pattern}
									</span>
								))}
							</div>
						</div>

						{/* Row 1 Right: Intelligent Suggestions (5 cols) */}
						<div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border lg:col-span-5">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
								<Brain
									className="h-5 w-5 text-amber-600 dark:text-amber-400"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</div>
							<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground sm:text-lg">
								{t("automationFeatures.intelligentSuggestions.title")}
							</h3>
							<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
								{t("automationFeatures.intelligentSuggestions.desc")}
							</p>
						</div>

						{/* Row 2 Left: Custom User Presets (4 cols) */}
						<div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border lg:col-span-4">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/10">
								<Sparkles
									className="h-5 w-5 text-pink-600 dark:text-pink-400"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</div>
							<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
								{t("automationFeatures.userPresets.title")}
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{t("automationFeatures.userPresets.desc")}
							</p>
						</div>

						{/* Row 2 Middle: Import, Export & Share (4 cols) */}
						<div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border lg:col-span-4">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
								<Download
									className="h-5 w-5 text-blue-600 dark:text-blue-400"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</div>
							<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
								{t("automationFeatures.presetManagement.title")}
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{t("automationFeatures.presetManagement.desc")}
							</p>
						</div>

						{/* Row 2 Right: Metadata Extraction (4 cols) */}
						<div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border lg:col-span-4">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
								<Zap
									className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</div>
							<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
								{t("automationFeatures.metadataExtraction.title")}
							</h3>
							<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
								{t("automationFeatures.metadataExtraction.desc")}
							</p>
							<div className="mt-4 pt-3 border-t border-border/50">
								<GuideLink
									topic="metadataExtraction"
									className="inline-block text-xs font-medium underline underline-offset-4 transition-colors hover:text-primary"
								/>
							</div>
						</div>

						{/* Row 3 Left: TMDb Media Scraper (5 cols) */}
						<div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border lg:col-span-5">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10">
								<Tv
									className="h-5 w-5 text-cyan-600 dark:text-cyan-400"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</div>
							<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground sm:text-lg">
								{t("automationFeatures.mediaScraper.title")}
							</h3>
							<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
								{t("automationFeatures.mediaScraper.desc")}
							</p>
							<div className="mt-4 pt-3 border-t border-border/50">
								<GuideLink
									topic="mediaScraper"
									className="inline-block text-xs font-medium underline underline-offset-4 transition-colors hover:text-primary"
								/>
							</div>
						</div>

						{/* Row 3 Right: Script & Plan Export (7 cols) */}
						<div className="flex flex-col justify-between gap-5 rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border lg:col-span-7">
							<div>
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
									<Terminal
										className="h-5 w-5 text-orange-600 dark:text-orange-400"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</div>
								<h3 className="mt-4 text-base font-semibold tracking-tight text-foreground sm:text-lg">
									{t("automationFeatures.scriptExport.title")}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{t("automationFeatures.scriptExport.desc")}
								</p>
							</div>
							<div className="flex flex-wrap gap-1.5">
								{EXPORT_FORMATS.map((fmt) => (
									<span
										key={fmt}
										className="rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-xs text-foreground/85"
									>
										{fmt}
									</span>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* ══════════════════════════════════════════════════════ */}
				{/* SECTION 4: Privacy & Security (Editorial 4/8 Split)   */}
				{/* ══════════════════════════════════════════════════════ */}
				<section
					id="privacy"
					aria-labelledby="privacy-heading"
					className="scroll-mt-28 border-y border-border/60 bg-muted/20"
				>
					<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
						<div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
							{/* Left Sticky Editorial Summary */}
							<div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
								<div className="flex items-center gap-2 text-sm text-muted-foreground">
									<span
										className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500"
										aria-hidden="true"
									/>
									<span className="font-medium">{t("category.privacy")}</span>
									<ChevronRight className="h-4 w-4" aria-hidden="true" />
								</div>
								<h2
									id="privacy-heading"
									className="mt-3 whitespace-pre-line text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl"
								>
									{t("privacy.title")}
								</h2>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
									{t("privacy.desc")}
								</p>

								{/* Local Architecture Visual Pill */}
								<div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5 font-mono text-xs text-emerald-800 dark:text-emerald-300">
									<div className="flex items-center justify-between gap-2">
										<span>Local Disk</span>
										<span
											className="text-emerald-600/70 dark:text-emerald-400/70"
											aria-hidden="true"
										>
											↔
										</span>
										<span>Browser</span>
									</div>
									<div className="mt-2 flex items-center gap-1.5 border-t border-emerald-500/20 pt-2 font-sans text-[11px] font-medium">
										<CloudOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
										<span>{t("specLocal")}</span>
									</div>
								</div>
							</div>

							{/* Right 2×3 Seamless Hairline Matrix */}
							<div className="lg:col-span-8">
								<div className="overflow-hidden rounded-2xl border border-border/70 bg-border/60 shadow-2xs">
									<div className="grid grid-cols-1 gap-px sm:grid-cols-2">
										{PRIVACY_FEATURES.map((feat) => {
											const Icon = feat.icon;
											return (
												<div
													key={feat.id}
													className="bg-background p-5 transition-colors hover:bg-muted/20 sm:p-6"
												>
													<div
														className={`flex h-9 w-9 items-center justify-center rounded-xl ${feat.bg}`}
													>
														<Icon
															className={`h-4 w-4 ${feat.color}`}
															strokeWidth={1.75}
															aria-hidden="true"
														/>
													</div>
													<h3 className="mt-3.5 text-sm font-semibold tracking-tight text-foreground sm:text-base">
														{t(`privacyFeatures.${feat.id}.title`)}
													</h3>
													<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
														{t(`privacyFeatures.${feat.id}.desc`)}
													</p>
												</div>
											);
										})}
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* ══════════════════════════════════════════════════════ */}
				{/* Elevated CTA Card (Unified with Homepage)             */}
				{/* ══════════════════════════════════════════════════════ */}
				<section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
					<div className="relative overflow-hidden rounded-3xl border border-border/80 bg-muted/40 p-8 sm:p-12 md:p-14">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
						/>
						<div className="relative max-w-2xl">
							<h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
								{t("ctaTitle")}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
								{t("ctaDesc")}
							</p>
							<div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
								<Link
									href="/app"
									prefetch={false}
									rel="nofollow"
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:w-auto"
								>
									{t("ctaButton")}
									<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
										<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
									</span>
								</Link>
								<Link
									href="/"
									className="text-sm font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
								>
									{tHeader("home")}
								</Link>
								<span className="text-xs text-muted-foreground sm:text-sm">{t("ctaSubtext")}</span>
							</div>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
