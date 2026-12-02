import { useRegisterSW } from "virtual:pwa-register/react";
import { RefreshCw, Wifi, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PwaUpdatePrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!offlineReady && !needRefresh) {
    return null;
  }

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-40 flex max-w-sm items-start gap-3 rounded-lg border border-border bg-surface p-4 shadow-md"
    >
      <div className="mt-0.5 text-ink">
        {needRefresh ? (
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Wifi className="h-4 w-4" aria-hidden="true" />
        )}
      </div>

      <div className="flex-1 space-y-2">
        <p className="text-sm font-medium text-ink">
          {needRefresh
            ? "Pembaruan aplikasi tersedia."
            : "Aplikasi siap digunakan secara offline."}
        </p>
        {needRefresh && (
          <Button size="sm" onClick={() => void updateServiceWorker(true)}>
            Perbarui sekarang
          </Button>
        )}
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Tutup notifikasi PWA"
        className="inline-flex h-11 w-11 -mr-2 -mt-2 items-center justify-center rounded-md text-ink-muted hover:bg-surface-subtle hover:text-ink cursor-pointer"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
