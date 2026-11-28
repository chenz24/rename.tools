import screenshots from "./product-screenshots.json";

/** Prebuilt variants work on Cloudflare without an image transformation binding. */
export function ProductScreenshot({
	theme,
	className,
	alt = "Rename.Tools workspace showing file list, rule chain, and live rename preview",
}: {
	theme: "light" | "dark";
	className: string;
	alt?: string;
}) {
	const screenshot = screenshots[theme];
	return (
		// biome-ignore lint/performance/noImgElement: Prebuilt responsive WebP files bypass unavailable runtime image optimization.
		<img
			src={screenshot.variants[4]?.src ?? screenshot.variants[2].src}
			srcSet={screenshot.variants.map(({ src, width }) => `${src} ${width}w`).join(", ")}
			sizes="(max-width: 639px) calc(100vw - 44px), (max-width: 1023px) calc(100vw - 64px), 1008px"
			width={screenshot.width}
			height={screenshot.height}
			alt={alt}
			loading="lazy"
			decoding="async"
			className={className}
		/>
	);
}
