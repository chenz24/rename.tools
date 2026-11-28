import {
	ArrowRight,
	Check,
	ChevronDown,
	ChevronRight,
	Eye,
	FolderOpen,
	Github,
	Globe,
	Layers,
	Minus,
	ScanEye,
	Shield,
	SlidersHorizontal,
	Terminal,
	Undo2,
	X,
} from "lucide-react";
import { NextIntlClientProvider, useMessages, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { FAQPage, WebApplication, WebSite, WithContext } from "schema-dts";
import { HeroWorkbench, type WorkbenchPresetProp } from "@/components/home/HeroWorkbench";
import { ProductScreenshot } from "@/components/home/ProductScreenshot";
import { UseCaseDemo } from "@/components/home/UseCaseDemo";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { getGuideLocale } from "@/lib/guides/locales";
import { getGuideRecipe } from "@/lib/guides/recipes";
import { SITE_URL } from "@/lib/site";

type Props = {
	params: Promise<{ locale: string }>;
};

const WORKBENCH_RECIPE_IDS = [
	"photo-date-sequence",
	"prefix-suffix",
	"spaces-to-underscores",
	"regex-date",
	"sequence-preserve",
] as const;

export default async function HomePage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);
	return <LandingContent locale={locale} />;
}

/* ─── Feature Card used in Highlights Bento Grid ─────────────────── */
function FeatureCard({
	icon: Icon,
	color,
	bg,
	title,
	desc,
}: {
	icon: React.ElementType;
	color: string;
	bg: string;
	title: string;
	desc: string;
}) {
	return (
		<div className="group flex flex-col gap-3.5 rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border">
			<div className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
				<Icon className={`h-5 w-5 ${color}`} strokeWidth={1.75} aria-hidden="true" />
			</div>
			<h3 className="text-base font-semibold tracking-tight text-foreground">{title}</h3>
			<p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
		</div>
	);
}

/* ═══════════════════════════════════════════════════════════════════ */
function LandingContent({ locale }: { locale: string }) {
	const t = useTranslations("home");
	const tFooter = useTranslations("footer");
	const messages = useMessages();
	const guideLocale = getGuideLocale(locale);
	const [heroTitleMain, ...heroTitleRest] = t("heroTitle").split("\n");
	const heroTitleSub = heroTitleRest.join("\n");

	const workbenchPresets: WorkbenchPresetProp[] = WORKBENCH_RECIPE_IDS.flatMap((id) => {
		const recipe = getGuideRecipe(id);
		if (!recipe) return [];
		return [
			{
				id: recipe.id,
				guideSlug: recipe.guideSlug,
				name: recipe.name[guideLocale],
				note: recipe.note[guideLocale],
			},
		];
	});

	const webSiteSchema: WithContext<WebSite> = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: "Rename.Tools",
		url: SITE_URL,
		inLanguage: locale,
	};

	const webAppSchema: WithContext<WebApplication> = {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: "Rename.Tools",
		description: t("heroDescription"),
		url: `${SITE_URL}/${locale}`,
		inLanguage: locale,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Web Browser",
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
		featureList: [
			t("hl1Title"),
			t("hl2Title"),
			t("hl3Title"),
			t("hl4Title"),
			t("hl5Title"),
			t("hl6Title"),
		],
	};

	const faqIndices = [1, 2, 3, 4, 5, 6, 7, 8] as const;

	const faqSchema: WithContext<FAQPage> = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqIndices.map((i) => ({
			"@type": "Question",
			name: t(`faq${i}Q`),
			acceptedAnswer: {
				"@type": "Answer",
				text: t(`faq${i}A`),
			},
		})),
	};

	const comparisonRows = [
		{ id: "r1", cloudBad: true, desktopMixed: false },
		{ id: "r2", cloudBad: false, desktopMixed: true },
		{ id: "r3", cloudBad: false, desktopMixed: true },
		{ id: "r4", cloudBad: true, desktopMixed: true },
		{ id: "r5", cloudBad: true, desktopMixed: true },
		{ id: "r6", cloudBad: true, desktopMixed: true },
	] as const;

	const howItWorksSteps = [
		{
			number: "01",
			icon: FolderOpen,
			color: "text-blue-600 dark:text-blue-400",
			bg: "bg-blue-500/10",
			title: t("howItWorks.step1Title"),
			desc: t("howItWorks.step1Desc"),
		},
		{
			number: "02",
			icon: SlidersHorizontal,
			color: "text-violet-600 dark:text-violet-400",
			bg: "bg-violet-500/10",
			title: t("howItWorks.step2Title"),
			desc: t("howItWorks.step2Desc"),
		},
		{
			number: "03",
			icon: Terminal,
			color: "text-emerald-600 dark:text-emerald-400",
			bg: "bg-emerald-500/10",
			title: t("howItWorks.step3Title"),
			desc: t("howItWorks.step3Desc"),
		},
	];

	return (
		<>
			<JsonLd data={webSiteSchema} />
			<JsonLd data={webAppSchema} />
			<JsonLd data={faqSchema} />
			<div className="min-h-screen bg-background text-foreground">
				{/* ─── Hero + Interactive Live Workbench ─────────────── */}
				<section className="relative overflow-hidden">
					{/* Subtle atmospheric backdrop */}
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.22),transparent_70%)]"
					/>

					<div className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24">
						<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
							{/* Trust pill badge */}
							<div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-2xs backdrop-blur-xs">
								<span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
								<span>{t("heroBadge")}</span>
							</div>

							{/* Headline */}
							<div className="mt-6 text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
								<h1>{heroTitleMain}</h1>
								{heroTitleSub && <p className="whitespace-pre-line">{heroTitleSub}</p>}
							</div>

							{/* Concise description */}
							<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
								{t("heroDescription")}
							</p>

							{/* Key capability pills */}
							<div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-foreground/85 sm:text-sm">
								<span className="rounded-full bg-muted/70 px-3 py-1">{t("heroFeature1")}</span>
								<span className="rounded-full bg-muted/70 px-3 py-1">{t("heroFeature2")}</span>
								<span className="rounded-full bg-muted/70 px-3 py-1">{t("heroFeature3")}</span>
							</div>

							{/* Primary & Secondary CTAs */}
							<div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
								<Link
									href="/app"
									prefetch={false}
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
								>
									{t("cta")}
									<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
										<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
									</span>
								</Link>
								<a
									href="https://github.com/chenz24/rename.tools"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:w-auto"
								>
									<Github className="h-4 w-4" aria-hidden="true" />
									{t("viewOnGithub")}
								</a>
							</div>

							{/* Compact browser compatibility note */}
							<p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
								{t("browserNote")}
							</p>
						</div>

						{/* Live Interactive Workbench directly in Hero */}
						<NextIntlClientProvider messages={{ home: messages.home }}>
							<HeroWorkbench presets={workbenchPresets} locale={guideLocale} />
						</NextIntlClientProvider>
					</div>
				</section>

				{/* ─── How It Works (3-Step Strip) ───────────────────── */}
				<section
					aria-labelledby="how-it-works-heading"
					className="border-y border-border/60 bg-muted/20"
				>
					<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
						<div className="max-w-2xl">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-500" />
								<span className="font-medium">{t("howItWorks.badge")}</span>
								<ChevronRight className="h-4 w-4" aria-hidden="true" />
							</div>
							<h2
								id="how-it-works-heading"
								className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
							>
								{t("howItWorks.title")}
							</h2>
						</div>

						<div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
							{howItWorksSteps.map((step) => {
								const StepIcon = step.icon;
								return (
									<div
										key={step.number}
										className="relative flex flex-col gap-3 rounded-2xl border border-border/70 bg-background p-6"
									>
										<div className="flex items-center justify-between">
											<div
												className={`flex h-10 w-10 items-center justify-center rounded-xl ${step.bg}`}
											>
												<StepIcon
													className={`h-5 w-5 ${step.color}`}
													strokeWidth={1.75}
													aria-hidden="true"
												/>
											</div>
											<span className="font-mono text-xs font-semibold text-muted-foreground/70">
												{step.number}
											</span>
										</div>
										<h3 className="text-base font-semibold text-foreground">{step.title}</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
									</div>
								);
							})}
						</div>
					</div>
				</section>

				{/* ─── Core Capabilities (Highlights + Full Workspace) ─ */}
				<section
					aria-labelledby="highlights-heading"
					className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:py-24"
				>
					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div className="max-w-2xl">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />
								<span className="font-medium">{t("highlightBadge")}</span>
								<ChevronRight className="h-4 w-4" aria-hidden="true" />
							</div>
							<h2
								id="highlights-heading"
								className="mt-4 whitespace-pre-line text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl"
							>
								{t("highlightTitle")}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
								{t("highlightDesc")}
							</p>
						</div>

						<Link
							href="/features"
							className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 transition-opacity hover:opacity-80 hover:underline"
						>
							{t("exploreFeatures")}
							<ArrowRight className="h-4 w-4" aria-hidden="true" />
						</Link>
					</div>

					{/* 2×3 Bento Grid */}
					<div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
						<FeatureCard
							icon={Layers}
							color="text-rose-600 dark:text-rose-400"
							bg="bg-rose-500/10"
							title={t("hl1Title")}
							desc={t("hl1Desc")}
						/>
						<FeatureCard
							icon={Eye}
							color="text-blue-600 dark:text-blue-400"
							bg="bg-blue-500/10"
							title={t("hl2Title")}
							desc={t("hl2Desc")}
						/>
						<FeatureCard
							icon={ScanEye}
							color="text-orange-600 dark:text-orange-400"
							bg="bg-orange-500/10"
							title={t("hl3Title")}
							desc={t("hl3Desc")}
						/>
						<FeatureCard
							icon={Shield}
							color="text-emerald-600 dark:text-emerald-400"
							bg="bg-emerald-500/10"
							title={t("hl4Title")}
							desc={t("hl4Desc")}
						/>
						<FeatureCard
							icon={Undo2}
							color="text-violet-600 dark:text-violet-400"
							bg="bg-violet-500/10"
							title={t("hl5Title")}
							desc={t("hl5Desc")}
						/>
						<FeatureCard
							icon={Globe}
							color="text-cyan-600 dark:text-cyan-400"
							bg="bg-cyan-500/10"
							title={t("hl6Title")}
							desc={t("hl6Desc")}
						/>
					</div>

					{/* Full Desktop Workspace Screenshot */}
					<div className="mt-12 overflow-hidden rounded-2xl border border-border/70 bg-muted/40 p-1.5 shadow-sm sm:mt-16 sm:rounded-3xl sm:p-2">
						<div className="overflow-hidden rounded-xl sm:rounded-2xl">
							<ProductScreenshot
								theme="light"
								alt={t("screenshotAlt")}
								className="block h-auto w-full dark:hidden"
							/>
							<ProductScreenshot
								theme="dark"
								alt={t("screenshotAlt")}
								className="hidden h-auto w-full dark:block"
							/>
						</div>
					</div>
				</section>

				{/* ─── Use Case Showcase ─────────────────────────────── */}
				<NextIntlClientProvider messages={{ home: messages.home, guideLinks: messages.guideLinks }}>
					<UseCaseDemo />
				</NextIntlClientProvider>

				{/* ─── Comparison Table ──────────────────────────────── */}
				<section
					aria-labelledby="comparison-heading"
					className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
				>
					<div className="max-w-2xl">
						<div className="flex items-center gap-2 text-sm text-muted-foreground">
							<span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
							<span className="font-medium">{t("comparison.badge")}</span>
							<ChevronRight className="h-4 w-4" aria-hidden="true" />
						</div>
						<h2
							id="comparison-heading"
							className="mt-4 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl"
						>
							{t("comparison.title")}
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
							{t("comparison.desc")}
						</p>
					</div>

					<div className="mt-10 overflow-x-auto rounded-2xl border border-border/70 bg-card shadow-xs">
						<table className="w-full min-w-[620px] border-collapse text-left text-sm">
							<thead>
								<tr className="border-b border-border bg-muted/30">
									<th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										{t("comparison.colFeature")}
									</th>
									<th className="bg-emerald-500/[0.06] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
										{t("comparison.colUs")}
									</th>
									<th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										{t("comparison.colCloud")}
									</th>
									<th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										{t("comparison.colDesktop")}
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-border/60">
								{comparisonRows.map((row) => (
									<tr key={row.id} className="transition-colors hover:bg-muted/20">
										<th
											scope="row"
											className="px-5 py-3.5 font-medium text-foreground whitespace-nowrap"
										>
											{t(`comparison.${row.id}Feature`)}
										</th>
										<td className="bg-emerald-500/[0.04] px-5 py-3.5 font-medium text-foreground">
											<span className="inline-flex items-center gap-2">
												<Check
													className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
													aria-hidden="true"
												/>
												{t(`comparison.${row.id}Us`)}
											</span>
										</td>
										<td className="px-5 py-3.5 text-muted-foreground">
											<span className="inline-flex items-center gap-2">
												{row.cloudBad ? (
													<X className="h-4 w-4 shrink-0 text-rose-500/80" aria-hidden="true" />
												) : (
													<Minus
														className="h-4 w-4 shrink-0 text-muted-foreground/60"
														aria-hidden="true"
													/>
												)}
												{t(`comparison.${row.id}Cloud`)}
											</span>
										</td>
										<td className="px-5 py-3.5 text-muted-foreground">
											<span className="inline-flex items-center gap-2">
												{row.desktopMixed ? (
													<Minus
														className="h-4 w-4 shrink-0 text-muted-foreground/60"
														aria-hidden="true"
													/>
												) : (
													<Check
														className="h-4 w-4 shrink-0 text-muted-foreground/70"
														aria-hidden="true"
													/>
												)}
												{t(`comparison.${row.id}Desktop`)}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>

				{/* ─── Elevated CTA Card ─────────────────────────────── */}
				<section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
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
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:w-auto"
								>
									{t("ctaButton")}
									<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
										<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
									</span>
								</Link>
								<span className="text-xs text-muted-foreground sm:text-sm">{t("ctaSubtext")}</span>
							</div>
						</div>
					</div>
				</section>

				{/* ─── FAQ (2-Column Editorial Layout) ───────────────── */}
				<section
					aria-labelledby="faq-heading"
					className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:py-24"
				>
					<div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
						<div className="lg:col-span-4">
							<h2
								id="faq-heading"
								className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
							>
								{t("faqTitle")}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4">
								{t("faqSubtitle")}
							</p>
							<div className="mt-6 flex flex-col gap-2 text-sm">
								<Link
									href="/rename-files"
									prefetch={false}
									className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 transition-opacity hover:opacity-80 hover:underline"
								>
									{tFooter("renameFiles")}
									<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
								</Link>
								<Link
									href="/rename-pdf"
									prefetch={false}
									className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 transition-opacity hover:opacity-80 hover:underline"
								>
									{tFooter("renamePdf")}
									<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
								</Link>
							</div>
						</div>

						<div className="lg:col-span-8">
							<div className="divide-y divide-border rounded-2xl border border-border/70 bg-card px-5 sm:px-6">
								{faqIndices.map((i) => (
									<details key={i} name="home-faq" open={i === 1} className="group">
										<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:text-base [&::-webkit-details-marker]:hidden">
											{t(`faq${i}Q`)}
											<ChevronDown
												aria-hidden="true"
												className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
											/>
										</summary>
										<p className="pb-5 text-sm leading-relaxed text-muted-foreground">
											{t(`faq${i}A`)}
										</p>
									</details>
								))}
							</div>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
