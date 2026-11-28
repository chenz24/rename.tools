"use client";

import { ArrowRight, Github, Menu } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
	const t = useTranslations("header");
	const locale = useLocale();
	const pathname = usePathname();
	const [mobileOpen, setMobileOpen] = useState(false);

	const navItems = [
		{ href: "/features" as const, label: t("features") },
		{ href: "/guides" as const, label: t("guides"), locale },
		{ href: "/about" as const, label: t("about") },
	];

	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
			<div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
				<div className="flex items-center gap-6">
					<Link
						href="/"
						className="flex shrink-0 items-center gap-2 text-base font-bold tracking-tight text-foreground"
					>
						<Image
							src="/logo.svg"
							alt="Rename.Tools Logo"
							width={28}
							height={28}
							className="h-7 w-7 rounded-lg"
						/>
						<span>Rename.Tools</span>
					</Link>
					<nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
						{navItems.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								locale={item.locale}
								className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
									isActive(item.href)
										? "bg-muted font-medium text-foreground"
										: "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
								}`}
							>
								{item.label}
							</Link>
						))}
					</nav>
				</div>

				<div className="flex items-center gap-1">
					<LocaleSwitcher />
					<ThemeToggle />
					<a
						href="https://github.com/chenz24/rename.tools"
						target="_blank"
						rel="noopener noreferrer"
						className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
						aria-label="GitHub"
					>
						<Github className="h-4 w-4" />
					</a>
					<Link
						href="/app"
						prefetch={false}
						className="ml-1 hidden items-center gap-1.5 rounded-xl bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90 sm:inline-flex"
					>
						{t("openApp")}
						<ArrowRight className="h-3.5 w-3.5" />
					</Link>

					{/* Mobile navigation drawer */}
					<Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
						<SheetTrigger asChild>
							<Button variant="ghost" size="icon" className="md:hidden" aria-label={t("menu")}>
								<Menu className="h-5 w-5" />
							</Button>
						</SheetTrigger>
						<SheetContent side="right" className="w-[280px] sm:w-[320px]">
							<SheetHeader className="border-b border-border/60 pb-4 text-left">
								<SheetTitle className="flex items-center gap-2 text-base">
									<Image
										src="/logo.svg"
										alt="Rename.Tools Logo"
										width={24}
										height={24}
										className="h-6 w-6 rounded-md"
									/>
									Rename.Tools
								</SheetTitle>
								<SheetDescription className="sr-only">{t("menu")}</SheetDescription>
							</SheetHeader>
							<nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4">
								{navItems.map((item) => (
									<Link
										key={item.href}
										href={item.href}
										locale={item.locale}
										onClick={() => setMobileOpen(false)}
										className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
											isActive(item.href)
												? "bg-muted font-medium text-foreground"
												: "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
										}`}
									>
										{item.label}
									</Link>
								))}
								<a
									href="https://github.com/chenz24/rename.tools"
									target="_blank"
									rel="noopener noreferrer"
									onClick={() => setMobileOpen(false)}
									className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
								>
									<Github className="h-4 w-4" />
									GitHub
								</a>
							</nav>
							<div className="mt-auto border-t border-border/60 p-4">
								<Link
									href="/app"
									prefetch={false}
									onClick={() => setMobileOpen(false)}
									className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
								>
									{t("openApp")}
									<ArrowRight className="h-4 w-4" />
								</Link>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
}
