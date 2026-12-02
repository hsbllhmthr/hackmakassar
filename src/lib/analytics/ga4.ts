import { env } from "@/config/env";

let loaded = false;

export function initGa4(): void {
  const measurementId = env.analytics.ga4MeasurementId;
  if (loaded || !measurementId || typeof document === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    send_page_view: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.setAttribute("fetchpriority", "low");
  document.head.appendChild(script);

  loaded = true;
}

export function trackGa4PageView(path: string, title?: string): void {
  const measurementId = env.analytics.ga4MeasurementId;
  if (!measurementId || typeof window === "undefined" || !window.gtag) {
    return;
  }

  window.gtag("event", "page_view", {
    page_path: path,
    page_title: title || document.title,
    send_to: measurementId,
  });
}

export function trackGa4Event(
  eventName: string,
  params?: Record<string, unknown>,
): void {
  if (!env.analytics.ga4MeasurementId || typeof window === "undefined" || !window.gtag) {
    return;
  }

  window.gtag("event", eventName, params);
}
