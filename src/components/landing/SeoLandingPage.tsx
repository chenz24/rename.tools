import {
	AlertTriangle,
	ArrowRight,
	ChevronDown,
	ChevronRight,
	Eye,
	FileText,
	Info,
	Layers,
	Shield,
	Sparkles,
	Terminal,
	Undo2,
} from "lucide-react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import type { BreadcrumbList, FAQPage, HowTo, WebApplication, WithContext } from "schema-dts";
import { HeroWorkbench, type WorkbenchPresetProp } from "@/components/home/HeroWorkbench";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { getGuideRecipe } from "@/lib/guides/recipes";
import { getLandingPage } from "@/lib/landing";
import type { LandingBenefit, LandingSlug } from "@/lib/landing/types";
import { charDiff } from "@/lib/rename/diff";
import { SITE_URL } from "@/lib/site";

const BENEFIT_ICON_STYLE: Record<
	LandingBenefit["icon"],
	{ icon: React.ElementType; color: string; bg: string }
> = {
	shield: {
		icon: Shield,
		color: "text-emerald-600 dark:text-emerald-400",
		bg: "bg-emerald-500/10",
	},
	layers: {
		icon: Layers,
		color: "text-rose-600 dark:text-rose-400",
		bg: "bg-rose-500/10",
	},
	eye: {
		icon: Eye,
		color: "text-blue-600 dark:text-blue-400",
		bg: "bg-blue-500/10",
	},
	undo: {
		icon: Undo2,
		color: "text-violet-600 dark:text-violet-400",
		bg: "bg-violet-500/10",
	},
	terminal: {
		icon: Terminal,
		color: "text-amber-600 dark:text-amber-400",
		bg: "bg-amber-500/10",
	},
	sparkles: {
		icon: Sparkles,
		color: "text-cyan-600 dark:text-cyan-400",
		bg: "bg-cyan-500/10",
	},
};

function LandingDiffCard({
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

export async function SeoLandingPage({ slug, locale }: { slug: LandingSlug; locale: string }) {
	const { definition, copy, locale: resolvedLocale } = getLandingPage(slug, locale);
	const messages = await getMessages();
	const url = `${SITE_URL}/${resolvedLocale}/${slug}`;

	const workbenchPresets: WorkbenchPresetProp[] = definition.recipeIds.flatMap((id) => {
		const recipe = getGuideRecipe(id);
		if (!recipe) return [];
		return [
			{
				id: recipe.id,
				guideSlug: recipe.guideSlug,
				name: recipe.name[resolvedLocale],
				note: recipe.note[resolvedLocale],
			},
		];
	});

	const webAppSchema: WithContext<WebApplication> = {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: `Rename.Tools — ${copy.breadcrumbLabel}`,
		description: copy.seoDescription,
		url,
		inLanguage: resolvedLocale,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Web Browser",
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
		featureList: copy.benefits.map((item) => item.title),
	};

	const breadcrumbSchema: WithContext<BreadcrumbList> = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: copy.homeLabel,
				item: `${SITE_URL}/${resolvedLocale}`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: copy.breadcrumbLabel,
				item: url,
			},
		],
	};

	const howToSteps = copy.workflows.flatMap((section) => section.steps ?? []);
	const howToSchema: WithContext<HowTo> | null =
		howToSteps.length > 0
			? {
					"@context": "https://schema.org",
					"@type": "HowTo",
					name: copy.h1,
					description: copy.seoDescription,
					inLanguage: resolvedLocale,
					step: howToSteps.map((step, index) => ({
						"@type": "HowToStep",
						position: index + 1,
						text: step,
					})),
				}
			: null;

	const faqSchema: WithContext<FAQPage> = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: copy.faqs.map((faq) => ({
			"@type": "Question",
			name: faq.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.a,
			},
		})),
	};

	return (
		<>
			<JsonLd data={webAppSchema} />
			<JsonLd data={breadcrumbSchema} />
			{howToSchema && <JsonLd data={howToSchema} />}
			<JsonLd data={faqSchema} />

			<div className="min-h-screen bg-background text-foreground">
				{/* ─── Hero + Interactive Live Workbench ─────────────── */}
				<section className="relative overflow-hidden">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(59,136,195,0.22),transparent_70%)]"
					/>

					<div className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 md:pt-16 md:pb-24">
						{/* Breadcrumb */}
						<nav
							aria-label="Breadcrumb"
							className="mb-8 flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm"
						>
							<Link href="/" className="transition-colors hover:text-foreground">
								{copy.homeLabel}
							</Link>
							<ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
							<span className="text-foreground/85">{copy.breadcrumbLabel}</span>
						</nav>

						<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
							<div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-2xs backdrop-blur-xs">
								<span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
								<span>{copy.badge}</span>
							</div>

							<h1 className="mt-6 text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
								{copy.h1}
							</h1>

							<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
								{copy.heroLead}
							</p>

							<div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-foreground/85 sm:text-sm">
								{copy.heroPills.map((pill) => (
									<span key={pill} className="rounded-full bg-muted/70 px-3 py-1">
										{pill}
									</span>
								))}
							</div>

							<div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
								<Link
									href="/app"
									prefetch={false}
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
								>
									{copy.primaryCta}
									<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
										<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
									</span>
								</Link>
								<a
									href="#quick-methods"
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:w-auto"
								>
									{copy.secondaryCta}
								</a>
							</div>

							<p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
								{copy.browserNote}
							</p>
						</div>

						<NextIntlClientProvider messages={{ home: messages.home }}>
							<HeroWorkbench
								presets={workbenchPresets}
								locale={resolvedLocale}
								entry={slug}
								sampleFiles={definition.sampleFiles}
							/>
						</NextIntlClientProvider>
					</div>
				</section>

				{/* ─── Quick Single-File OS Methods ──────────────────── */}
				<section
					id="quick-methods"
					aria-labelledby="quick-methods-heading"
					className="scroll-mt-20 border-y border-border/60 bg-muted/20"
				>
					<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
						<div className="max-w-2xl">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-500" />
								<span className="font-medium">{copy.quickSectionBadge}</span>
								<ChevronRight className="h-4 w-4" aria-hidden="true" />
							</div>
							<h2
								id="quick-methods-heading"
								className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
							>
								{copy.quickSectionTitle}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
								{copy.quickSectionDesc}
							</p>
						</div>

						<div
							className={`mt-10 grid grid-cols-1 gap-5 ${
								copy.quickMethods.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
							}`}
						>
							{copy.quickMethods.map((method) => (
								<div
									key={method.platform}
									className="flex flex-col gap-3.5 rounded-2xl border border-border/70 bg-background p-6"
								>
									<div className="flex items-center justify-between gap-2">
										<h3 className="text-base font-semibold text-foreground">{method.platform}</h3>
										<span className="rounded-md border border-border/80 bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground/85">
											{method.shortcut}
										</span>
									</div>
									<p className="text-sm leading-relaxed text-muted-foreground">{method.summary}</p>
									<ol className="mt-auto space-y-2 border-t border-border/50 pt-3.5 text-xs leading-relaxed text-foreground/90 sm:text-sm">
										{method.steps.map((step, i) => (
											<li key={step} className="flex items-start gap-2.5">
												<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-[11px] font-semibold text-muted-foreground">
													{i + 1}
												</span>
												<span>{step}</span>
											</li>
										))}
									</ol>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* ─── Key Benefits Bento Grid ───────────────────────── */}
				<section
					aria-labelledby="benefits-heading"
					className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
				>
					<div className="max-w-2xl">
						<div className="flex items-center gap-2 text-sm text-muted-foreground">
							<span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
							<span className="font-medium">{copy.benefitsBadge}</span>
							<ChevronRight className="h-4 w-4" aria-hidden="true" />
						</div>
						<h2
							id="benefits-heading"
							className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl"
						>
							{copy.benefitsTitle}
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
							{copy.benefitsDesc}
						</p>
					</div>

					<div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{copy.benefits.map((benefit) => {
							const style = BENEFIT_ICON_STYLE[benefit.icon];
							const Icon = style.icon;
							return (
								<div
									key={benefit.title}
									className="flex flex-col gap-3.5 rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border"
								>
									<div
										className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.bg}`}
									>
										<Icon
											className={`h-5 w-5 ${style.color}`}
											strokeWidth={1.75}
											aria-hidden="true"
										/>
									</div>
									<h3 className="text-base font-semibold tracking-tight text-foreground">
										{benefit.title}
									</h3>
									<p className="text-sm leading-relaxed text-muted-foreground">{benefit.desc}</p>
								</div>
							);
						})}
					</div>
				</section>

				{/* ─── Naming Conventions Reference Table ────────────── */}
				{copy.namingSection && (
					<section
						aria-labelledby="naming-conventions-heading"
						className="border-t border-border/60 bg-muted/10"
					>
						<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
							<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
								<div className="max-w-2xl">
									<div className="flex items-center gap-2 text-sm text-muted-foreground">
										<span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" />
										<span className="font-medium">{copy.namingSection.badge}</span>
										<ChevronRight className="h-4 w-4" aria-hidden="true" />
									</div>
									<h2
										id="naming-conventions-heading"
										className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
									>
										{copy.namingSection.title}
									</h2>
									<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
										{copy.namingSection.desc}
									</p>
								</div>
								<Link
									href="/app"
									prefetch={false}
									className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:text-sm"
								>
									{copy.namingSection.ctaLabel}
									<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
								</Link>
							</div>

							<div className="mt-8 overflow-x-auto rounded-2xl border border-border/70 bg-card shadow-xs">
								<table className="w-full min-w-[600px] border-collapse text-left text-sm">
									<thead>
										<tr className="border-b border-border bg-muted/30">
											<th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
												{copy.namingSection.colUseCase}
											</th>
											<th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
												{copy.namingSection.colPattern}
											</th>
											<th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
												{copy.namingSection.colExample}
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-border/60">
										{copy.namingSection.rows.map((row) => (
											<tr key={row.useCase} className="transition-colors hover:bg-muted/20">
												<th
													scope="row"
													className="whitespace-nowrap px-5 py-3.5 font-medium text-foreground"
												>
													{row.useCase}
												</th>
												<td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">
													{row.pattern}
												</td>
												<td className="px-5 py-3.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
													{row.example}
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>

							<p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
								<Info
									className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/80"
									aria-hidden="true"
								/>
								<span>{copy.namingSection.safeCharsNote}</span>
							</p>
						</div>
					</section>
				)}

				{/* ─── In-Depth Practical Workflows ──────────────────── */}
				<section
					aria-labelledby="workflows-heading"
					className="border-t border-border/60 bg-muted/15"
				>
					<div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
						<div className="max-w-2xl">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />
								<span className="font-medium">{copy.workflowsBadge}</span>
								<ChevronRight className="h-4 w-4" aria-hidden="true" />
							</div>
							<h2
								id="workflows-heading"
								className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl"
							>
								{copy.workflowsTitle}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
								{copy.workflowsDesc}
							</p>
						</div>

						<div className="mt-12 space-y-12">
							{copy.workflows.map((section, sectionIndex) => (
								<div
									key={section.title}
									className={sectionIndex > 0 ? "border-t border-border/60 pt-10" : ""}
								>
									<div className="flex items-baseline gap-3">
										<span className="font-mono text-xs font-semibold text-muted-foreground/60">
											{String(sectionIndex + 1).padStart(2, "0")}
										</span>
										<h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
											{section.title}
										</h3>
									</div>

									<div className="mt-4 max-w-3xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
										{section.body.map((paragraph) => (
											<p key={paragraph}>{paragraph}</p>
										))}
									</div>

									{section.steps && section.steps.length > 0 && (
										<ol className="mt-6 max-w-3xl divide-y divide-border/50 overflow-hidden rounded-2xl border border-border/70 bg-card">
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

									{section.examples && section.examples.length > 0 && (
										<div className="mt-6 max-w-3xl space-y-3">
											{section.examples.map((example) => (
												<LandingDiffCard
													key={`${example.before}-${example.after}`}
													before={example.before}
													after={example.after}
													note={example.note}
													beforeLabel={copy.beforeLabel}
													afterLabel={copy.afterLabel}
												/>
											))}
										</div>
									)}

									{section.recipeId && copy.tryWorkflowInApp && (
										<div className="mt-5">
											<Link
												href={`/app?recipe=${section.recipeId}&entry=${slug}`}
												prefetch={false}
												rel="nofollow"
												className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:text-sm"
											>
												{copy.tryWorkflowInApp}
												<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
											</Link>
										</div>
									)}
								</div>
							))}
						</div>
					</div>
				</section>

				{/* ─── Filename vs Title & Troubleshooting ───────────── */}
				{copy.troubleshootingSection && (
					<section
						aria-labelledby="troubleshooting-heading"
						className="border-t border-border/60 bg-background"
					>
						<div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
							<div className="max-w-2xl">
								<div className="flex items-center gap-2 text-sm text-muted-foreground">
									<span className="inline-block h-2.5 w-2.5 rounded-full bg-cyan-500" />
									<span className="font-medium">{copy.troubleshootingSection.badge}</span>
									<ChevronRight className="h-4 w-4" aria-hidden="true" />
								</div>
								<h2
									id="troubleshooting-heading"
									className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
								>
									{copy.troubleshootingSection.title}
								</h2>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
									{copy.troubleshootingSection.desc}
								</p>
							</div>

							{/* Filename vs. PDF Document Title Callout */}
							<div className="mt-8 rounded-2xl border border-border/80 bg-muted/25 p-6 sm:p-7">
								<div className="flex items-center gap-2 text-base font-semibold text-foreground">
									<FileText
										className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400"
										aria-hidden="true"
									/>
									<h3>{copy.troubleshootingSection.filenameVsTitle.title}</h3>
								</div>
								<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
									<div className="rounded-xl border border-border/70 bg-background p-4">
										<p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
											{copy.troubleshootingSection.filenameVsTitle.filenameLabel}
										</p>
										<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
											{copy.troubleshootingSection.filenameVsTitle.filenameDesc}
										</p>
									</div>
									<div className="rounded-xl border border-border/70 bg-background p-4">
										<p className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
											{copy.troubleshootingSection.filenameVsTitle.docTitleLabel}
										</p>
										<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
											{copy.troubleshootingSection.filenameVsTitle.docTitleDesc}
										</p>
									</div>
								</div>
								<p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
									{copy.troubleshootingSection.filenameVsTitle.tip}
								</p>
							</div>

							{/* 4-Card Troubleshooting Grid */}
							<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
								{copy.troubleshootingSection.issues.map((issue) => (
									<div
										key={issue.problem}
										className="flex flex-col gap-2 rounded-2xl border border-border/70 bg-card p-5"
									>
										<div className="flex items-start gap-2">
											<AlertTriangle
												className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
												aria-hidden="true"
											/>
											<h3 className="text-sm font-semibold text-foreground sm:text-base">
												{issue.problem}
											</h3>
										</div>
										<p className="pl-6 text-xs leading-relaxed text-muted-foreground sm:text-sm">
											{issue.fix}
										</p>
									</div>
								))}
							</div>
						</div>
					</section>
				)}

				{/* ─── Related Workflows & Internal Links ────────────── */}
				<section
					aria-labelledby="related-heading"
					className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16"
				>
					<div className="flex items-center gap-2 text-sm text-muted-foreground">
						<span className="inline-block h-2.5 w-2.5 rounded-full bg-violet-500" />
						<span className="font-medium">{copy.relatedBadge}</span>
						<ChevronRight className="h-4 w-4" aria-hidden="true" />
					</div>
					<h2
						id="related-heading"
						className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
					>
						{copy.relatedTitle}
					</h2>

					<div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{copy.relatedLinks.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								prefetch={false}
								className="group flex flex-col justify-between gap-2.5 rounded-2xl border border-border/70 bg-card p-5 transition-colors hover:border-border hover:bg-muted/25"
							>
								<div>
									<h3 className="text-sm font-semibold text-foreground group-hover:underline">
										{item.label}
									</h3>
									<p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
										{item.desc}
									</p>
								</div>
								<span className="inline-flex items-center gap-1 text-xs font-medium text-foreground/80">
									<ArrowRight
										className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
										aria-hidden="true"
									/>
								</span>
							</Link>
						))}
					</div>
				</section>

				{/* ─── Elevated CTA Card ─────────────────────────────── */}
				<section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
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
									className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:w-auto"
								>
									{copy.ctaButton}
									<span className="flex h-5 w-5 items-center justify-center rounded-full bg-background/20">
										<ArrowRight className="h-3 w-3 text-background" aria-hidden="true" />
									</span>
								</Link>
								<span className="text-xs text-muted-foreground sm:text-sm">{copy.ctaSubtext}</span>
							</div>
						</div>
					</div>
				</section>

				{/* ─── FAQ Accordion ─────────────────────────────────── */}
				<section
					aria-labelledby="landing-faq-heading"
					className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:py-24"
				>
					<div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
						<div className="lg:col-span-4">
							<h2
								id="landing-faq-heading"
								className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
							>
								{copy.faqTitle}
							</h2>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4">
								{copy.faqSubtitle}
							</p>
						</div>

						<div className="lg:col-span-8">
							<div className="divide-y divide-border rounded-2xl border border-border/70 bg-card px-5 sm:px-6">
								{copy.faqs.map((faq, index) => (
									<details key={faq.q} name={`${slug}-faq`} open={index === 0} className="group">
										<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:text-base [&::-webkit-details-marker]:hidden">
											{faq.q}
											<ChevronDown
												aria-hidden="true"
												className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
											/>
										</summary>
										<p className="pb-5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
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
