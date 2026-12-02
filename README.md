# Landing Page Starter

Kerangka proyek landing page siap produksi yang mengintegrasikan seluruh stack berikut:

| Kategori | Teknologi | Lokasi Konfigurasi |
| --- | --- | --- |
| JavaScript Frameworks | React 19, GSAP (`@gsap/react`) | `src/lib/gsap.ts`, `src/hooks/useScrollReveal.ts` |
| JavaScript Libraries | TanStack Query, TanStack Router | `src/lib/query-client.ts`, `src/router.tsx` |
| UI Frameworks | Radix UI, Tailwind CSS v4 | `src/styles/globals.css`, `src/components/ui/` |
| Icons / Font Scripts | Lucide (`lucide-react`) | `src/components/` |
| Issue Trackers | Sentry (`@sentry/react`, `@sentry/vite-plugin`) | `src/lib/sentry.ts`, `vite.config.ts` |
| Analytics & RUM | Google Analytics (GA4), Cloudflare Browser Insights | `src/lib/analytics/ga4.ts`, `src/lib/analytics/cloudflare-rum.ts` |
| Tag Managers | Google Tag Manager (GTM) | `src/lib/analytics/gtm.ts` |
| Performance | Priority Hints (`fetchPriority`, preload) | `index.html`, `src/components/ui/PriorityImage.tsx`, `src/lib/performance/priority-hints.ts` |
| Miscellaneous | PWA, Open Graph, HTTP/3 | `vite.config.ts`, `index.html`, `public/_headers`, `src/components/pwa/PwaUpdatePrompt.tsx` |
| CDN | Cloudflare Pages (`wrangler`) | `wrangler.jsonc`, `public/_headers`, `public/_redirects` |

## Struktur Folder

```text
.
├── index.html                          # Entry HTML, Open Graph, Twitter Card, Priority Hints preload
├── package.json                        # Dependencies dan npm scripts
├── vite.config.ts                      # Vite, React, Tailwind v4, vite-plugin-pwa, Sentry sourcemaps
├── wrangler.jsonc                      # Konfigurasi deploy Cloudflare Pages (CDN + HTTP/3)
├── tsconfig.json                       # Konfigurasi TypeScript project references
├── tsconfig.app.json                   # TypeScript untuk kode aplikasi (path alias @/*)
├── tsconfig.node.json                  # TypeScript untuk konfigurasi Node/Vite
├── .env.example                        # Template variabel lingkungan
├── public/
│   ├── _headers                        # Header Cloudflare Pages (Alt-Svc HTTP/3, Early Hints, caching, security)
│   ├── _redirects                      # Fallback SPA untuk Cloudflare Pages
│   ├── robots.txt                      # Aturan crawler SEO
│   ├── sitemap.xml                     # Peta situs SEO
│   ├── favicon.svg                     # Placeholder favicon
│   ├── hero-placeholder.svg            # Placeholder gambar hero (preloaded fetchpriority=high)
│   ├── og-image.svg                    # Placeholder Open Graph image (1200x630)
│   └── icons/                          # Placeholder ikon PWA (192, 512, apple-touch-icon)
└── src/
    ├── main.tsx                        # Bootstrap Sentry, Analytics, dan mount React
    ├── App.tsx                         # Sentry ErrorBoundary + TanStack Query + Router providers
    ├── router.tsx                      # Definisi route TanStack Router
    ├── config/
    │   ├── env.ts                      # Pembacaan dan validasi env vars
    │   └── site.ts                     # Metadata situs dan default Open Graph
    ├── styles/
    │   └── globals.css                 # Tailwind CSS v4 (@import "tailwindcss" dan @theme tokens)
    ├── lib/
    │   ├── cn.ts                       # Utility penggabungan class Tailwind
    │   ├── gsap.ts                     # Registrasi GSAP + ScrollTrigger + useGSAP
    │   ├── query-client.ts             # Konfigurasi TanStack QueryClient + Sentry hook
    │   ├── sentry.ts                   # Inisialisasi Sentry Tracing & Session Replay
    │   ├── analytics/
    │   │   ├── index.ts                # Entry point initAnalytics, trackPageView, trackEvent
    │   │   ├── ga4.ts                  # Integrasi Google Analytics 4
    │   │   ├── gtm.ts                  # Integrasi Google Tag Manager & dataLayer
    │   │   └── cloudflare-rum.ts       # Integrasi Cloudflare Browser Insights (RUM)
    │   └── performance/
    │       └── priority-hints.ts       # Helper preload aset dengan fetchpriority
    ├── hooks/
    │   ├── useDocumentHead.ts          # Sinkronisasi title, canonical, dan Open Graph per route
    │   └── useScrollReveal.ts          # Hook animasi GSAP ramah prefers-reduced-motion
    ├── components/
    │   ├── ui/                         # Primitif Radix UI + PriorityImage
    │   ├── layout/                     # SiteHeader, SiteFooter, MainLayout
    │   ├── feedback/                   # ErrorFallback untuk Sentry ErrorBoundary
    │   └── pwa/                        # PwaUpdatePrompt (service worker prompt)
    ├── sections/                       # Bagian-bagian landing page
    ├── routes/                         # Halaman route TanStack Router
    └── types/
        └── global.d.ts                 # Deklarasi global window.dataLayer & window.gtag
```

## Cara Menjalankan

1. Salin file environment:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Install dependensi:
   ```powershell
   npm install
   ```
3. Jalankan server pengembangan:
   ```powershell
   npm run dev
   ```
4. Build produksi dan pratinjau lokal Cloudflare Pages:
   ```powershell
   npm run build
   npm run cf:preview
   ```
5. Deploy ke Cloudflare Pages (otomatis disajikan lewat CDN Cloudflare + HTTP/3):
   ```powershell
   npm run cf:deploy
   ```
