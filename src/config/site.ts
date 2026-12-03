import { env } from "./env";

export const siteConfig = {
  name: env.site.name,
  shortName: env.site.shortName,
  url: env.site.url.replace(/\/$/, ""),
  description: env.site.description,
  locale: "id_ID",
  ogImage: "/og-image.png",
  ogImageAlt:
    "Makassar Hackathon 2026 — Powered by Lontara+ x DevFest, 1–20 Desember 2026 di Makassar Government Center",
  registrationUrl:
    "https://forms.makassarkota.go.id/forms/makassar-hackathon-2026",
  guidebookUrl:
    "https://drive.google.com/drive/folders/1uV-8Tnxo1XAdMvsyEua079AabSdOVTmw",
} as const;

export type SiteConfig = typeof siteConfig;
