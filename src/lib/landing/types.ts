import type { GuideLocale } from "@/lib/guides/locales";

export type LandingSlug = "rename-pdf" | "rename-files";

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
	body: string[];
	steps?: string[];
	examples?: LandingExample[];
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
	workflowsBadge: string;
	workflowsTitle: string;
	workflowsDesc: string;
	workflows: LandingWorkflowSection[];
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
