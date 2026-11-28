"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { registerServiceWorker } from "@/lib/service-worker-registration";

const UPDATE_TOAST_COPY = {
	en: {
		title: "A new version is available",
		description: "Refresh to get the latest updates.",
		action: "Refresh",
	},
	zh: {
		title: "发现新版本",
		description: "刷新页面即可体验最新更新。",
		action: "立即刷新",
	},
	ja: {
		title: "新しいバージョンが利用可能です",
		description: "再読み込みして最新の更新を反映してください。",
		action: "再読み込み",
	},
	ko: {
		title: "새 버전이 있습니다",
		description: "새로고침하여 최신 업데이트를 적용하세요.",
		action: "새로고침",
	},
	es: {
		title: "Hay una nueva versión disponible",
		description: "Actualiza la página para obtener las últimas mejoras.",
		action: "Actualizar",
	},
	fr: {
		title: "Une nouvelle version est disponible",
		description: "Actualisez la page pour profiter des dernières améliorations.",
		action: "Actualiser",
	},
	de: {
		title: "Eine neue Version ist verfügbar",
		description: "Lade die Seite neu, um die neuesten Updates zu erhalten.",
		action: "Neu laden",
	},
} as const;

export function RegisterServiceWorker({ locale = "en" }: { locale?: string }) {
	useEffect(() => {
		// Development chunk URLs are not immutable; cache-first would serve stale code after edits.
		if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

		const copy =
			UPDATE_TOAST_COPY[locale as keyof typeof UPDATE_TOAST_COPY] ?? UPDATE_TOAST_COPY.en;

		let dispose: (() => void) | undefined;
		const start = () => {
			dispose = registerServiceWorker(
				navigator.serviceWorker,
				(activate) => showUpdateToast(activate, copy),
				() => window.location.reload(),
				(error) => console.error("[SW] Registration or update failed:", error),
			);
		};
		// Precaching offline assets should not compete with the initial page load.
		if (document.readyState === "complete") start();
		else window.addEventListener("load", start, { once: true });
		return () => {
			window.removeEventListener("load", start);
			dispose?.();
		};
	}, [locale]);

	return null;
}

function showUpdateToast(
	activate: () => void,
	copy: { title: string; description: string; action: string },
) {
	toast.info(copy.title, {
		description: copy.description,
		duration: Number.POSITIVE_INFINITY,
		action: {
			label: copy.action,
			onClick: activate,
		},
	});
}
