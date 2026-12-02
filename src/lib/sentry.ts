import * as Sentry from "@sentry/react";
import { env } from "@/config/env";

let initialized = false;

export function initSentry(): void {
  if (initialized || !env.sentry.dsn) {
    return;
  }

  Sentry.init({
    dsn: env.sentry.dsn,
    environment: env.sentry.environment,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration(),
    ],
    tracesSampleRate: env.sentry.tracesSampleRate,
    replaysSessionSampleRate: env.sentry.replaysSessionSampleRate,
    replaysOnErrorSampleRate: env.sentry.replaysOnErrorSampleRate,
  });

  initialized = true;
}

export function captureError(
  error: unknown,
  context?: Record<string, unknown>,
): void {
  if (!env.sentry.dsn) {
    if (env.isDev) {
      console.error("[Sentry disabled]", error, context);
    }
    return;
  }

  Sentry.captureException(error, context ? { extra: context } : undefined);
}

export { Sentry };
