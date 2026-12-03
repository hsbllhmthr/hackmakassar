import type { ReactNode } from "react";
import { FloatingQrCode } from "./FloatingQrCode";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-amber focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-button"
      >
        Lewati ke konten utama
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <FloatingQrCode />
    </div>
  );
}
