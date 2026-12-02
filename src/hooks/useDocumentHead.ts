import { useEffect } from "react";
import { siteConfig } from "@/config/site";

interface DocumentHeadOptions {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}

function upsertMeta(
  selector: string,
  attributeName: "name" | "property",
  attributeValue: string,
  content: string,
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function useDocumentHead({
  title,
  description,
  path = "/",
  ogImage,
  noIndex = false,
}: DocumentHeadOptions): void {
  useEffect(() => {
    const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
    const resolvedDescription = description || siteConfig.description;
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const resolvedUrl = `${siteConfig.url}${normalizedPath}`;
    const resolvedImage = ogImage
      ? ogImage.startsWith("http")
        ? ogImage
        : `${siteConfig.url}${ogImage}`
      : `${siteConfig.url}${siteConfig.ogImage}`;

    document.title = resolvedTitle;

    upsertMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );
    upsertMeta('meta[name="description"]', "name", "description", resolvedDescription);
    upsertMeta('meta[property="og:title"]', "property", "og:title", resolvedTitle);
    upsertMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      resolvedDescription,
    );
    upsertMeta('meta[property="og:url"]', "property", "og:url", resolvedUrl);
    upsertMeta('meta[property="og:image"]', "property", "og:image", resolvedImage);
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", resolvedTitle);
    upsertMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      resolvedDescription,
    );
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", resolvedImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = resolvedUrl;
  }, [title, description, path, ogImage, noIndex]);
}
