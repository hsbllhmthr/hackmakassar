import { initCloudflareRum } from "./cloudflare-rum";
import { initGa4, trackGa4Event, trackGa4PageView } from "./ga4";
import { initGtm, pushToDataLayer } from "./gtm";

export function initAnalytics(): void {
  initGtm();
  initGa4();
  initCloudflareRum();
}

export function trackPageView(path: string, title?: string): void {
  trackGa4PageView(path, title);
  pushToDataLayer({
    event: "page_view",
    page_path: path,
    page_title: title || (typeof document !== "undefined" ? document.title : ""),
  });
}

export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>,
): void {
  trackGa4Event(eventName, params);
  pushToDataLayer({
    event: eventName,
    ...params,
  });
}
