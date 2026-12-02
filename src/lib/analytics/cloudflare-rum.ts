import { env } from "@/config/env";

let loaded = false;

/**
 * Memuat Cloudflare Web Analytics / Browser Insights (RUM).
 * Catatan: jika proyek dideploy di Cloudflare Pages dengan fitur Web Analytics aktif,
 * Cloudflare dapat menyisipkan beacon secara otomatis tanpa perlu token manual.
 */
export function initCloudflareRum(): void {
  const token = env.analytics.cfBeaconToken;
  if (loaded || !token || typeof document === "undefined") {
    return;
  }

  const existing = document.querySelector(
    'script[src*="static.cloudflareinsights.com/beacon.min.js"]',
  );
  if (existing) {
    loaded = true;
    return;
  }

  const script = document.createElement("script");
  script.defer = true;
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.setAttribute("data-cf-beacon", JSON.stringify({ token }));
  script.setAttribute("fetchpriority", "low");
  document.body.appendChild(script);

  loaded = true;
}
