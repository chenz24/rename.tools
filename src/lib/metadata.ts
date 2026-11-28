import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

type GeneratePageMetadataParams = {
	locale: string;
	path?: string;
	namespace?: string;
	robots?: Metadata["robots"];
};

export const OG_LOCALES: Record<string, string> = {
	en: "en_US",
	zh: "zh_CN",
	ja: "ja_JP",
	ko: "ko_KR",
	es: "es_ES",
	fr: "fr_FR",
	de: "de_DE",
};

export async function generatePageMetadata({
	locale,
	path = "",
	namespace = "metadata",
	robots,
}: GeneratePageMetadataParams): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace });

	const url = `${SITE_URL}/${locale}${path}`;
	const imageUrl = `${SITE_URL}/opengraph-image.png`;
	const title = t("title");
	const description = t("description");

	const alternateLanguages = Object.fromEntries(
		routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
	);

	return {
		title,
		description,
		metadataBase: new URL(SITE_URL),
		alternates: {
			canonical: url,
			languages: {
				...alternateLanguages,
				"x-default": `${SITE_URL}/en${path}`,
			},
		},
		openGraph: {
			title,
			description,
			url,
			siteName: "Rename.Tools",
			locale: OG_LOCALES[locale] ?? locale,
			type: "website",
			images: [
				{
					url: imageUrl,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [imageUrl],
		},
		...(robots ? { robots } : {}),
	};
}
