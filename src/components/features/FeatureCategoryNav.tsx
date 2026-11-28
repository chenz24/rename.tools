"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";

interface FeatureCategory {
	id: string;
	color: string;
	label: string;
	count?: number;
}

export function FeatureCategoryNav({
	categories,
	ariaLabel,
	ctaLabel,
}: {
	categories: FeatureCategory[];
	ariaLabel: string;
	ctaLabel?: string;
}) {
	const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? "rules");

	useEffect(() => {
		const ids = categories.map((category) => category.id);
		const syncFromHash = () => {
			const hashId = window.location.hash.slice(1);
			if (ids.includes(hashId)) {
				setActiveCategory(hashId);
			}
		};

		syncFromHash();
		window.addEventListener("hashchange", syncFromHash);

		const sections = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
			return () => {
				window.removeEventListener("hashchange", syncFromHash);
			};
		}

		const visible = new Map<string, number>();
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						visible.set(entry.target.id, entry.boundingClientRect.top);
					} else {
						visible.delete(entry.target.id);
					}
				}
				if (visible.size > 0) {
					const topSection = [...visible.entries()].sort((a, b) => a[1] - b[1])[0]?.[0];
					if (topSection) {
						setActiveCategory(topSection);
					}
				}
			},
			{
				rootMargin: "-120px 0px -55% 0px",
				threshold: 0,
			},
		);

		for (const section of sections) {
			observer.observe(section);
		}

		return () => {
			observer.disconnect();
			window.removeEventListener("hashchange", syncFromHash);
		};
	}, [categories]);

	return (
		<div className="sticky top-14 z-40 border-y border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
			<div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
				<nav
					aria-label={ariaLabel}
					className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
				>
					{categories.map((category) => {
						const isActive = activeCategory === category.id;
						return (
							<a
								key={category.id}
								href={`#${category.id}`}
								onClick={(event) => {
									event.preventDefault();
									setActiveCategory(category.id);
									window.history.replaceState(null, "", `#${category.id}`);
									document.getElementById(category.id)?.scrollIntoView({
										behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
											? "instant"
											: "smooth",
										block: "start",
									});
								}}
								aria-current={isActive ? "location" : undefined}
								className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
									isActive
										? "bg-muted text-foreground shadow-2xs"
										: "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
								}`}
							>
								<span className={`h-2 w-2 rounded-full ${category.color}`} aria-hidden="true" />
								<span>{category.label}</span>
								{category.count !== undefined && (
									<span className="font-mono text-[11px] tabular-nums text-muted-foreground/75">
										{category.count}
									</span>
								)}
							</a>
						);
					})}
				</nav>

				{ctaLabel && (
					<Link
						href="/app"
						prefetch={false}
						className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-border/80 bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted md:inline-flex"
					>
						{ctaLabel}
						<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
					</Link>
				)}
			</div>
		</div>
	);
}
