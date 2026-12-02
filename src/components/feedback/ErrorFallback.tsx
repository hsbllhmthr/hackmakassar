import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorFallbackProps {
  error: unknown;
  resetError: () => void;
}

export function ErrorFallback({ error, resetError }: ErrorFallbackProps) {
  const message =
    error instanceof Error ? error.message : "Terjadi kesalahan yang tidak terduga.";

  return (
    <div
      role="alert"
      className="flex min-h-screen items-center justify-center bg-surface p-6"
    >
      <div className="w-full max-w-md rounded-lg border border-border bg-surface-muted p-6">
        <div className="mb-3 flex items-center gap-2 text-danger">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          <h1 className="text-base font-semibold">Gagal memuat halaman</h1>
        </div>
        <p className="mb-5 text-sm text-ink-muted">{message}</p>
        <Button onClick={resetError}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Muat ulang komponen
        </Button>
      </div>
    </div>
  );
}
