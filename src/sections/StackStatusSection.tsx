import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, CircleDashed, Loader2, AlertCircle } from "lucide-react";
import { env } from "@/config/env";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface StackItem {
  category: string;
  name: string;
  status: "ready" | "needs-env";
  detail: string;
}

async function loadStackStatus(): Promise<StackItem[]> {
  return [
    {
      category: "JavaScript Frameworks",
      name: "React 19 + GSAP",
      status: "ready",
      detail: "Terpasang di src/lib/gsap.ts dan src/hooks/useScrollReveal.ts",
    },
    {
      category: "JavaScript Libraries",
      name: "TanStack Query + Router",
      status: "ready",
      detail: "Terpasang di src/lib/query-client.ts dan src/router.tsx",
    },
    {
      category: "UI & Icons",
      name: "Radix UI + Tailwind CSS v4 + Lucide",
      status: "ready",
      detail: "Token di src/styles/globals.css dan komponen di src/components/ui/",
    },
    {
      category: "Performance",
      name: "Priority Hints",
      status: "ready",
      detail: "Preload fetchpriority=high di index.html dan PriorityImage.tsx",
    },
    {
      category: "Miscellaneous",
      name: "PWA + Open Graph + HTTP/3",
      status: "ready",
      detail: "vite-plugin-pwa, meta OG di index.html, Alt-Svc h3 di public/_headers",
    },
    {
      category: "CDN",
      name: "Cloudflare Pages",
      status: "ready",
      detail: "Konfigurasi di wrangler.jsonc, public/_headers, dan public/_redirects",
    },
    {
      category: "Analytics & RUM",
      name: "Cloudflare Browser Insights",
      status: env.analytics.cfBeaconToken ? "ready" : "needs-env",
      detail: env.analytics.cfBeaconToken
        ? "Token beacon aktif"
        : "Isi VITE_CF_BEACON_TOKEN di .env (atau aktifkan otomatis di Cloudflare Pages)",
    },
    {
      category: "Analytics",
      name: "Google Analytics (GA4)",
      status: env.analytics.ga4MeasurementId ? "ready" : "needs-env",
      detail: env.analytics.ga4MeasurementId
        ? `Aktif (${env.analytics.ga4MeasurementId})`
        : "Isi VITE_GA4_MEASUREMENT_ID di .env",
    },
    {
      category: "Tag Managers",
      name: "Google Tag Manager",
      status: env.analytics.gtmId ? "ready" : "needs-env",
      detail: env.analytics.gtmId
        ? `Aktif (${env.analytics.gtmId})`
        : "Isi VITE_GTM_ID di .env",
    },
    {
      category: "Issue Trackers",
      name: "Sentry",
      status: env.sentry.dsn ? "ready" : "needs-env",
      detail: env.sentry.dsn
        ? "DSN aktif bersama ErrorBoundary dan Tracing"
        : "Isi VITE_SENTRY_DSN di .env",
    },
  ];
}

export function StackStatusSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["stack-status"],
    queryFn: loadStackStatus,
  });

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="border-t border-border bg-surface-muted py-14 md:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-8 space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Status Integrasi Stack
          </h2>
          <p className="text-sm text-ink-muted">
            Daftar modul yang sudah disiapkan dan dimuat melalui TanStack Query.
          </p>
        </div>

        {isLoading && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-md border border-border bg-surface p-4 text-sm text-ink-muted"
          >
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Memuat status stack...
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 rounded-md border border-border bg-surface p-4 text-sm text-danger"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              Gagal membaca status konfigurasi.
            </span>
            <button
              type="button"
              onClick={() => void refetch()}
              className="min-h-11 rounded-md border border-border px-3 text-ink hover:bg-surface-subtle cursor-pointer"
            >
              Coba lagi
            </button>
          </div>
        )}

        {!isLoading && !isError && data && data.length === 0 && (
          <p className="rounded-md border border-border bg-surface p-4 text-sm text-ink-muted">
            Belum ada modul stack yang terdaftar.
          </p>
        )}

        {!isLoading && !isError && data && data.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-border bg-surface-subtle text-ink-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="px-4 py-3 font-medium">Teknologi</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Lokasi / Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.map((item) => (
                  <tr key={`${item.category}-${item.name}`}>
                    <td className="px-4 py-3 text-ink-muted">{item.category}</td>
                    <td className="px-4 py-3 font-medium text-ink">{item.name}</td>
                    <td className="px-4 py-3">
                      {item.status === "ready" ? (
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Siap
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-ink-muted">
                          <CircleDashed className="h-4 w-4" aria-hidden="true" />
                          Perlu .env
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink-muted">{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
