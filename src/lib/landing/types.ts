import type { GuideLocale } from "@/lib/guides/locales";

export type LandingSlug = "rename-pdf";

export interface LandingQuickMethod {
	platform: string;
	shortcut: string;
	summary: string;
	steps: string[];
}

export interface LandingBenefit {
	icon: "shield" | "layers" | "eye" | "undo" | "terminal" | "sparkles";
	title: string;
	desc: string;
}

export interface LandingExample {
	before: string;
	after: string;
	note?: string;
}

export interface LandingWorkflowSection {
	title: string;
	recipeId?: string;
	body: string[];
	steps?: string[];
	examples?: LandingExample[];
}

export interface LandingNamingRow {
	useCase: string;
	pattern: string;
	example: string;
}

export interface LandingNamingSection {
	badge: string;
	title: string;
	desc: string;
	colUseCase: string;
	colPattern: string;
	colExample: string;
	rows: LandingNamingRow[];
	safeCharsNote: string;
	ctaLabel: string;
}

export interface LandingFilenameVsTitle {
	title: string;
	filenameLabel: string;
	filenameDesc: string;
	docTitleLabel: string;
	docTitleDesc: string;
	tip: string;
}

export interface LandingTroubleshootingItem {
	problem: string;
	fix: string;
}

export interface LandingTroubleshootingSection {
	badge: string;
	title: string;
	desc: string;
	filenameVsTitle: LandingFilenameVsTitle;
	issues: LandingTroubleshootingItem[];
}

export interface LandingFaqItem {
	q: string;
	a: string;
}

export interface LandingRelatedLink {
	href: string;
	label: string;
	desc: string;
}

export interface LandingLocaleCopy {
	seoTitle: string;
	seoDescription: string;
	breadcrumbLabel: string;
	badge: string;
	h1: string;
	heroLead: string;
	heroPills: [string, string, string];
	primaryCta: string;
	secondaryCta: string;
	browserNote: string;
	quickSectionBadge: string;
	quickSectionTitle: string;
	quickSectionDesc: string;
	quickMethods: LandingQuickMethod[];
	benefitsBadge: string;
	benefitsTitle: string;
	benefitsDesc: string;
	benefits: LandingBenefit[];
	namingSection?: LandingNamingSection;
	workflowsBadge: string;
	workflowsTitle: string;
	workflowsDesc: string;
	tryWorkflowInApp?: string;
	workflows: LandingWorkflowSection[];
	troubleshootingSection?: LandingTroubleshootingSection;
	relatedBadge: string;
	relatedTitle: string;
	relatedLinks: LandingRelatedLink[];
	ctaTitle: string;
	ctaDesc: string;
	ctaButton: string;
	ctaSubtext: string;
	faqTitle: string;
	faqSubtitle: string;
	faqs: LandingFaqItem[];
	beforeLabel: string;
	afterLabel: string;
	homeLabel: string;
}

export interface LandingPageDefinition {
	slug: LandingSlug;
	recipeIds: readonly string[];
	sampleFiles?: Record<string, string[]>;
	content: Record<GuideLocale, LandingLocaleCopy>;
}
