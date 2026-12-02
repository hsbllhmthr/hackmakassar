import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";

const GUIDE_ITEMS = [
  {
    id: "sections",
    title: "Di mana saya membangun section landing page?",
    content:
      "Tambahkan atau ganti file di dalam folder src/sections/, lalu susun urutannya di src/routes/index.tsx. Token warna dan tipografi dikelola melalui @theme di src/styles/globals.css.",
  },
  {
    id: "analytics",
    title: "Bagaimana cara mengaktifkan GA4, GTM, Cloudflare RUM, dan Sentry?",
    content:
      "Salin file .env.example menjadi .env lalu isi variabel VITE_GA4_MEASUREMENT_ID, VITE_GTM_ID, VITE_CF_BEACON_TOKEN, dan VITE_SENTRY_DSN. Inisialisasi berjalan otomatis dari src/main.tsx.",
  },
  {
    id: "cloudflare",
    title: "Bagaimana konfigurasi Cloudflare CDN dan HTTP/3 bekerja?",
    content:
      "Deploy hasil build dist/ ke Cloudflare Pages menggunakan npm run cf:deploy. File public/_headers mengatur caching aset immutable, Early Hints preload, dan header Alt-Svc h3, sementara public/_redirects menangani SPA fallback.",
  },
  {
    id: "pwa-og",
    title: "Aset apa yang perlu diganti sebelum rilis?",
    content:
      "Ganti file placeholder di public/favicon.svg, public/icons/, public/og-image.svg (1200x630), dan public/hero-placeholder.svg. Perbarui juga URL domain pada index.html, public/robots.txt, dan public/sitemap.xml.",
  },
] as const;

export function FileGuideSection() {
  return (
    <section id="panduan" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-16">
      <div className="mb-6 space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          Panduan Struktur Folder
        </h2>
        <p className="text-sm text-ink-muted">
          Contoh komponen Radix Accordion dan alur kerja pengembangan kerangka ini.
        </p>
      </div>

      <Accordion type="single" collapsible className="border-t border-border">
        {GUIDE_ITEMS.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
