import path from "node:path";
import { defineConfig, loadEnv, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { sentryVitePlugin } from "@sentry/vite-plugin";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const rawSiteUrl =
    env.VITE_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://hackathon.makassarkota.go.id");
  const siteUrl = rawSiteUrl.replace(/\/$/, "");

  const plugins: PluginOption[] = [
    {
      name: "inject-site-url",
      transformIndexHtml(html) {
        return html.replace(/%SITE_URL%/g, siteUrl);
      },
    },
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.svg",
        "robots.txt",
        "icons/icon-192.svg",
        "icons/icon-512.svg",
        "icons/apple-touch-icon.svg",
        "og-image.png",
      ],
      manifest: {
        name: env.VITE_SITE_NAME || "Makassar Hackathon 2026",
        short_name: env.VITE_SITE_SHORT_NAME || "Makassar Hack",
        description:
          env.VITE_SITE_DESCRIPTION ||
          "Build innovative solutions for a smarter, more resilient Makassar. Powered by Lontara x DevFest.",
        theme_color: "#005ad9",
        background_color: "#ffffff",
        display: "standalone",
        orientation: "portrait-primary",
        scope: "/",
        start_url: "/",
        icons: [
          {
            src: "/icons/icon-192.svg",
            sizes: "192x192",
            type: "image/svg+xml",
            purpose: "any",
          },
          {
            src: "/icons/icon-512.svg",
            sizes: "512x512",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,avif,woff2}"],
        globIgnores: ["images/**"],
        navigateFallback: "/index.html",
        runtimeCaching: [
          {
            urlPattern: /\/images\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "site-images",
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "google-fonts-stylesheets",
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ];

  // Upload sourcemaps to Sentry automatically when credentials exist (CI / production)
  if (env.SENTRY_AUTH_TOKEN && env.SENTRY_ORG && env.SENTRY_PROJECT) {
    plugins.push(
      sentryVitePlugin({
        org: env.SENTRY_ORG,
        project: env.SENTRY_PROJECT,
        authToken: env.SENTRY_AUTH_TOKEN,
      }),
    );
  }

  return {
    plugins,
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      sourcemap: true,
      target: "es2022",
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return undefined;
            if (
              id.includes("/react/") ||
              id.includes("\\react\\") ||
              id.includes("/react-dom/") ||
              id.includes("\\react-dom\\") ||
              id.includes("/scheduler/") ||
              id.includes("\\scheduler\\")
            ) {
              return "vendor-react";
            }
            if (id.includes("@tanstack")) return "vendor-tanstack";
            if (id.includes("gsap")) return "vendor-gsap";
            if (id.includes("@radix-ui")) return "vendor-radix";
            if (id.includes("@sentry")) return "vendor-sentry";
            return undefined;
          },
        },
      },
    },
  };
});
