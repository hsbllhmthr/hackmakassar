import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "@tanstack/react-router";
import { ErrorFallback } from "@/components/feedback/ErrorFallback";
import { env } from "@/config/env";
import { queryClient } from "@/lib/query-client";
import { Sentry } from "@/lib/sentry";
import { router } from "@/router";

export function App() {
  return (
    <Sentry.ErrorBoundary
      fallback={({ error, resetError }) => (
        <ErrorFallback error={error} resetError={resetError} />
      )}
    >
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        {env.isDev && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </Sentry.ErrorBoundary>
  );
}
