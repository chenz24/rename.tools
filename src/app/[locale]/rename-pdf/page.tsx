import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SeoLandingPage } from "@/components/landing/SeoLandingPage";
import { generateLandingMetadata } from "@/lib/landing";

type Props = {
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	return generateLandingMetadata("rename-pdf", locale);
}

export default async function RenamePdfPage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);
	return <SeoLandingPage slug="rename-pdf" locale={locale} />;
}
