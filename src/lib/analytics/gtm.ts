import { env } from "@/config/env";

let loaded = false;

export function initGtm(): void {
  const gtmId = env.analytics.gtmId;
  if (loaded || !gtmId || typeof document === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  script.setAttribute("fetchpriority", "low");
  document.head.appendChild(script);

  loaded = true;
}

export function pushToDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}
