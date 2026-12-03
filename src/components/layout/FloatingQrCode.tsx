import { useState } from "react";
import { QrCode, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Dialog";
import { trackEvent } from "@/lib/analytics";

const QR_IMAGE_SRC = "/images/qr-code.jpg";

export function FloatingQrCode() {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    trackEvent("open_floating_qr_modal");
    setIsModalOpen(true);
  };

  return (
    <>
      <aside
        aria-label="QR Code Pendaftaran Makassar Hackathon 2026"
        className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
      >
        {isMinimized ? (
          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            aria-label="Tampilkan QR Code Pendaftaran"
            className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-border/90 bg-white/95 px-4 text-[13px] font-semibold text-ink-charcoal shadow-[0_12px_30px_-8px_rgba(15,23,42,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-[0_16px_36px_-8px_rgba(0,90,217,0.28)] active:scale-[0.98]"
          >
            <QrCode className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
            <span>Daftar via QR</span>
          </button>
        ) : (
          <div className="relative rounded-2xl border border-border/90 bg-white/95 p-2 shadow-[0_14px_36px_-10px_rgba(15,23,42,0.28)] backdrop-blur-md transition-shadow duration-200 hover:shadow-[0_18px_42px_-10px_rgba(0,90,217,0.28)] sm:p-2.5">
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              aria-label="Sembunyikan QR Code"
              className="absolute -right-2 -top-2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-ink-muted shadow-sm transition-colors hover:bg-surface-subtle hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleOpenModal}
              aria-label="Perbesar QR Code untuk dipindai"
              className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-xl"
            >
              <div className="overflow-hidden rounded-xl bg-white p-1 ring-1 ring-border/70 transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src={QR_IMAGE_SRC}
                  alt="QR Code Pendaftaran Makassar Hackathon 2026"
                  width={164}
                  height={164}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="block h-[84px] w-[84px] object-contain sm:h-[104px] sm:w-[104px]"
                />
              </div>

              <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[-0.01em] text-ink-charcoal transition-colors group-hover:text-brand-blue">
                <QrCode className="h-3 w-3 shrink-0 text-brand-blue" aria-hidden="true" />
                <span>Daftar via QR</span>
              </span>
            </button>
          </div>
        )}
      </aside>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-xs rounded-2xl p-6 text-center sm:max-w-sm">
          <DialogHeader className="mb-4 pr-0 text-center">
            <DialogTitle className="text-center text-base font-bold text-ink-charcoal sm:text-lg">
              Daftar via QR Code
            </DialogTitle>
            <DialogDescription className="text-center text-xs text-ink-muted sm:text-sm">
              Pindai QR Code berikut dengan kamera ponsel Anda untuk membuka formulir pendaftaran.
            </DialogDescription>
          </DialogHeader>

          <div className="mx-auto inline-flex items-center justify-center rounded-2xl border border-border bg-white p-3">
            <img
              src={QR_IMAGE_SRC}
              alt="QR Code Pendaftaran Makassar Hackathon 2026 ukuran penuh"
              width={164}
              height={164}
              decoding="async"
              draggable={false}
              className="block h-[220px] w-[220px] object-contain sm:h-[260px] sm:w-[260px]"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
