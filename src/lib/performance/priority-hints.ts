export type FetchPriority = "high" | "low" | "auto";

interface PreloadOptions {
  href: string;
  as: "image" | "script" | "style" | "font" | "fetch";
  fetchPriority?: FetchPriority;
  crossOrigin?: "anonymous" | "use-credentials";
  type?: string;
}

/**
 * Menyisipkan <link rel="preload"> dengan Priority Hints secara aman (tanpa duplikasi).
 */
export function preloadAsset(options: PreloadOptions): void {
  if (typeof document === "undefined") return;

  const existing = document.head.querySelector(
    `link[rel="preload"][href="${options.href}"]`,
  );
  if (existing) return;

  const link = document.createElement("link");
  link.rel = "preload";
  link.href = options.href;
  link.as = options.as;

  if (options.fetchPriority) {
    link.setAttribute("fetchpriority", options.fetchPriority);
  }
  if (options.crossOrigin) {
    link.crossOrigin = options.crossOrigin;
  }
  if (options.type) {
    link.type = options.type;
  }

  document.head.appendChild(link);
}
