import { useEffect } from "react";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { MainLayout } from "@/components/layout/MainLayout";
import { PwaUpdatePrompt } from "@/components/pwa/PwaUpdatePrompt";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { trackPageView } from "@/lib/analytics";

export function RootLayout() {
  useSmoothScroll();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <MainLayout>
      <Outlet />
      <PwaUpdatePrompt />
    </MainLayout>
  );
}
