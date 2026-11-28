import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { getGuideLocale } from "@/lib/guides/locales";
import { OG_LOCALES } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { renameFilesLanding } from "./rename-files";
import { renamePdfLanding } from "./rename-pdf";
import type { LandingLocaleCopy, LandingPageDefinition, LandingSlug } from "./types";

export const LANDING_PAGES: Record<LandingSlug, LandingPageDefinition> = {
	"rename-pdf": renamePdfLanding,
	"rename-files": renameFilesLanding,
};

export const LANDING_SLUGS: readonly LandingSlug[] = ["rename-pdf", "rename-files"] as const;

export function getLandingPage(
	slug: LandingSlug,
	locale: string,
): {
	definition: LandingPageDefinition;
	copy: LandingLocaleCopy;
	locale: ReturnType<typeof getGuideLocale>;
} {
	const definition = LANDING_PAGES[slug];
	const resolvedLocale = getGuideLocale(locale);
	return {
		definition,
		copy: definition.content[resolvedLocale],
		locale: resolvedLocale,
	};
}

export function generateLandingMetadata(slug: LandingSlug, locale: string): Metadata {
	const { copy, locale: resolvedLocale } = getLandingPage(slug, locale);
	const path = `/${slug}`;
	const url = `${SITE_URL}/${resolvedLocale}${path}`;
	const imageUrl = `${SITE_URL}/opengraph-image.png`;
	const alternateLanguages = Object.fromEntries(
		routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
	);

	return {
		title: copy.seoTitle,
		description: copy.seoDescription,
		metadataBase: new URL(SITE_URL),
		alternates: {
			canonical: url,
			languages: {
				...alternateLanguages,
				"x-default": `${SITE_URL}/en${path}`,
			},
		},
		openGraph: {
			title: copy.seoTitle,
			description: copy.seoDescription,
			url,
			siteName: "Rename.Tools",
			locale: OG_LOCALES[resolvedLocale] ?? resolvedLocale,
			type: "website",
			images: [
				{
					url: imageUrl,
					width: 1200,
					height: 630,
					alt: copy.seoTitle,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: copy.seoTitle,
			description: copy.seoDescription,
			images: [imageUrl],
		},
	};
}
