import { Github, Heart, Languages, Shield } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const LANGUAGES = [
	{ code: "en", nativeName: "English" },
	{ code: "zh", nativeName: "中文" },
	{ code: "ja", nativeName: "日本語" },
	{ code: "es", nativeName: "Español" },
	{ code: "fr", nativeName: "Français" },
	{ code: "ko", nativeName: "한국어" },
	{ code: "de", nativeName: "Deutsch" },
];

export function Footer() {
	const t = useTranslations("footer");
	const locale = useLocale();
	const tHeader = useTranslations("header");
	const year = new Date().getFullYear();

	return (
		<footer className="border-t bg-muted/30">
			<div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
				{/* Main Footer Content */}
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
					{/* Brand Column */}
					<div className="sm:col-span-2">
						<Link
							prefetch={false}
							href="/"
							className="inline-flex items-center gap-2 text-lg font-semibold text-foreground"
						>
							<Image
								src="/logo.svg"
								alt="Rename.Tools Logo"
								width={28}
								height={28}
								className="h-7 w-7 rounded-lg"
							/>
							Rename.Tools
						</Link>
						<p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
							{t("tagline")}
						</p>
						{/* Privacy Badge */}
						<div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
							<Shield className="h-3.5 w-3.5" />
							{t("privacyBadge")}
						</div>
					</div>

					{/* Legal Links */}
					<div>
						<p className="mb-4 text-sm font-semibold text-foreground">{t("legalTitle")}</p>
						<ul className="space-y-2.5 text-sm">
							<li>
								<Link
									prefetch={false}
									href="/terms"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("terms")}
								</Link>
							</li>
							<li>
								<Link
									prefetch={false}
									href="/privacy"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("privacyPolicy")}
								</Link>
							</li>
							<li>
								<Link
									prefetch={false}
									href="/disclaimer"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("disclaimer")}
								</Link>
							</li>
						</ul>
					</div>

					{/* Resources */}
					<div>
						<p className="mb-4 text-sm font-semibold text-foreground">{t("resourcesTitle")}</p>
						<ul className="space-y-2.5 text-sm">
							<li>
								<Link
									prefetch={false}
									href="/about"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{tHeader("about")}
								</Link>
							</li>
							<li>
								<Link
									prefetch={false}
									href="/rename-files"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("renameFiles")}
								</Link>
							</li>
							<li>
								<Link
									prefetch={false}
									href="/rename-pdf"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("renamePdf")}
								</Link>
							</li>
							<li>
								<Link
									prefetch={false}
									href="/features"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("features")}
								</Link>
							</li>
							<li>
								<Link
									prefetch={false}
									href="/guides"
									locale={locale}
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("guides")}
								</Link>
							</li>
							<li>
								<a
									href="https://github.com/chenz24/rename.tools"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
								>
									<Github className="h-4 w-4" />
									GitHub
								</a>
							</li>
							<li>
								<a
									href="https://github.com/chenz24/rename.tools/issues"
									target="_blank"
									rel="noopener noreferrer"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("reportIssue")}
								</a>
							</li>
							<li>
								<a
									href="https://github.com/chenz24/rename.tools/releases"
									target="_blank"
									rel="noopener noreferrer"
									className="text-muted-foreground transition-colors hover:text-foreground"
								>
									{t("changelog")}
								</a>
							</li>
						</ul>
					</div>

					{/* Languages */}
					<div>
						<p className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-foreground">
							<Languages className="h-4 w-4" />
							{t("languagesTitle")}
						</p>
						<ul className="space-y-2.5 text-sm">
							{LANGUAGES.map((lang) => (
								<li key={lang.code}>
									<Link
										prefetch={false}
										href="/"
										locale={lang.code}
										className={`transition-colors hover:text-foreground ${
											locale === lang.code ? "font-medium text-foreground" : "text-muted-foreground"
										}`}
										hrefLang={lang.code}
									>
										{lang.nativeName}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Divider */}
				<div className="mt-10 border-t border-border" />

				{/* Bottom Bar */}
				<div className="mt-6 flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
					<p>
						&copy; <span suppressHydrationWarning>{year}</span> Rename.Tools.{" "}
						{t("allRightsReserved")}
					</p>
					<p className="inline-flex items-center gap-1">
						{t("madeWith")} <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />{" "}
						{t("madeIn")}
					</p>
				</div>
			</div>
		</footer>
	);
}
