import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { getClientMessages } from "@/i18n/client-messages";
import { routing } from "@/i18n/routing";
import { generatePageMetadata } from "@/lib/metadata";

type Props = {
	children: ReactNode;
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Omit<Props, "children">) {
	const { locale } = await params;
	const metadata = await generatePageMetadata({
		locale,
		path: "/app",
		namespace: "metadata.app",
	});
	return {
		...metadata,
		robots: {
			index: false,
			follow: true,
		},
	};
}

export default async function AppLayout({ children, params }: Props) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);

	// The /app route uses its own full-screen layout (RenameHeader inside the page)
	// so we skip the default Header/Footer wrapper
	const messages = await getMessages();
	return (
		<NextIntlClientProvider messages={getClientMessages(messages, ["rename"])}>
			{children}
		</NextIntlClientProvider>
	);
}
