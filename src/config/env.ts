function parseNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const env = {
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,

  site: {
    name:
      import.meta.env.VITE_SITE_NAME ||
      "Makassar Hackathon 2026 — Lontara+ x DevFest Makassar",
    shortName: import.meta.env.VITE_SITE_SHORT_NAME || "Makassar Hack",
    url: import.meta.env.VITE_SITE_URL?.trim() || __SITE_URL__,
    description:
      import.meta.env.VITE_SITE_DESCRIPTION ||
      "Ikuti Makassar Hackathon 2026 (Lontara+ x DevFest): bangun prototipe AI, Cloud & Open Data untuk Makassar. Pendaftaran 1–15 Des, Final 20 Des di MGC.",
  },

  analytics: {
    gtmId: import.meta.env.VITE_GTM_ID?.trim() || "",
    ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() || "",
    cfBeaconToken: import.meta.env.VITE_CF_BEACON_TOKEN?.trim() || "",
  },

  sentry: {
    dsn: import.meta.env.VITE_SENTRY_DSN?.trim() || "",
    environment:
      import.meta.env.VITE_SENTRY_ENVIRONMENT?.trim() || import.meta.env.MODE,
    tracesSampleRate: parseNumber(
      import.meta.env.VITE_SENTRY_TRACES_SAMPLE_RATE,
      0.2,
    ),
    replaysSessionSampleRate: parseNumber(
      import.meta.env.VITE_SENTRY_REPLAYS_SESSION_SAMPLE_RATE,
      0.05,
    ),
    replaysOnErrorSampleRate: parseNumber(
      import.meta.env.VITE_SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE,
      1.0,
    ),
  },
} as const;
