import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import "@/styles/globals.css";
import { initSentry } from "@/lib/sentry";
import { initAnalytics } from "@/lib/analytics";
import { App } from "./App";

initSentry();
initAnalytics();
registerSW({ immediate: true });

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Element #root tidak ditemukan di index.html");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
