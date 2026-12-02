import { env } from "./env";

export const siteConfig = {
  name: env.site.name,
  shortName: env.site.shortName,
  url: env.site.url.replace(/\/$/, ""),
  description: env.site.description,
  locale: "id_ID",
  ogImage: "/og-image.svg",
  ogImageAlt: `Pratinjau ${env.site.name}`,
} as const;

export type SiteConfig = typeof siteConfig;
