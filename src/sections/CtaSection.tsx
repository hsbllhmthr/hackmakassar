import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * TODO: Isi dengan tautan formulir pendaftaran resmi Makassar Hackathon 2026
 * saat URL pendaftaran sudah final.
 */
const REGISTRATION_URL: string | null = null;

const REGISTRATION_OPEN_MS = Date.parse("2026-12-01T00:00:00+08:00");
const REGISTRATION_LAST_CALL_MS = Date.parse("2026-12-11T00:00:00+08:00");
const REGISTRATION_DEADLINE_MS = Date.parse("2026-12-14T23:59:59+08:00");

const ROTATING_WORDS = ["BUILD", "SCALE", "SELL"] as const;
const WORD_ROTATE_INTERVAL_MS = 2600;

interface CtaState {
  phase: "soon" | "open" | "last-call" | "closed";
  buttonText: string;
  helperText: string;
}

function getCtaState(nowMs: number): CtaState {
  if (nowMs < REGISTRATION_OPEN_MS) {
    return {
      phase: "soon",
      buttonText: "Beri Tahu Saya",
      helperText:
        "Pendaftaran Makassar Hackathon 2026 dibuka mulai 1 Desember 2026.",
    };
  }

  if (nowMs < REGISTRATION_LAST_CALL_MS) {
    return {
      phase: "open",
      buttonText: "Daftar Sekarang",
      helperText:
        "Bentuk tim 2–3 orang dan kirim proposal ide serta rancangan sistem.",
    };
  }

  if (nowMs <= REGISTRATION_DEADLINE_MS) {
    return {
      phase: "last-call",
      buttonText: "Daftar Sebelum Ditutup",
      helperText:
        "LAST CALL TO APPLY! Pendaftaran ditutup 14 Desember 2026 pukul 23.59 WITA. Hanya 10 tim melaju ke babak offline.",
    };
  }

  return {
    phase: "closed",
    buttonText: "Lihat Timeline",
    helperText:
      "Pendaftaran telah ditutup. Pengumuman 10 tim finalis pada 17 Desember 2026.",
  };
}

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [wordState, setWordState] = useState({ active: 0, prev: -1 });
  const [slotWidth, setSlotWidth] = useState<number | null>(null);

  useScrollReveal(sectionRef, { y: 20, duration: 0.65, stagger: 0.1 });

  const measureActiveWord = useCallback((index: number) => {
    const el = wordRefs.current[index];
    if (!el) return;
    const width = Math.ceil(el.getBoundingClientRect().width);
    if (width > 0) {
      setSlotWidth(width);
    }
  }, []);

  useLayoutEffect(() => {
    measureActiveWord(wordState.active);
  }, [measureActiveWord, wordState.active]);

  useEffect(() => {
    const syncWidth = () => measureActiveWord(wordState.active);
    const headingEl = headingRef.current;

    let observer: ResizeObserver | null = null;
    if (headingEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(syncWidth);
      observer.observe(headingEl);
    }

    let cancelled = false;
    if ("fonts" in document) {
      void document.fonts.ready.then(() => {
        if (!cancelled) syncWidth();
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [measureActiveWord, wordState.active]);

  useEffect(() => {
    const syncTime = () => setNowMs(Date.now());
    const intervalId = window.setInterval(syncTime, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const intervalId = window.setInterval(() => {
      setWordState((current) => ({
        prev: current.active,
        active: (current.active + 1) % ROTATING_WORDS.length,
      }));
    }, WORD_ROTATE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  const cta = getCtaState(nowMs);

  const pillButtonClass =
    "inline-flex h-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white px-7 text-[14px] font-semibold text-[#020817] transition-all duration-200 hover:bg-white/92 hover:shadow-[0_0_28px_rgba(96,165,250,0.45)] active:scale-[0.98]";

  const renderActionButton = () => {
    if (cta.phase === "closed") {
      return (
        <a
          href="#timeline"
          onClick={() => trackEvent("click_cta_view_timeline")}
          className={pillButtonClass}
        >
          {cta.buttonText}
        </a>
      );
    }

    if (REGISTRATION_URL && cta.phase !== "soon") {
      return (
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_cta_register", { phase: cta.phase })}
          className={pillButtonClass}
        >
          {cta.buttonText}
        </a>
      );
    }

    return (
      <a
        href="#ketentuan-peserta"
        onClick={() => trackEvent("click_cta_register_pending", { phase: cta.phase })}
        className={pillButtonClass}
      >
        {cta.buttonText}
      </a>
    );
  };

  return (
    <section
      id="daftar"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#020817] py-24 text-white sm:py-28 lg:py-36"
    >
      {/* Cahaya radial lembut di tengah mengikuti atmosfer biru Makassar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 62% at 50% 44%, rgba(0, 90, 217, 0.44) 0%, rgba(19, 116, 252, 0.16) 44%, transparent 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[43%] h-[220px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-card/25 blur-[90px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-0">
        {/* Headline utama dengan kurung kurawal bold {} mengapit kata dinamis */}
        <h2
          ref={headingRef}
          data-reveal
          aria-label="Ready to build, scale, and sell for Makassar?"
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-center text-[32px] leading-[1.15] tracking-[-0.02em] text-white sm:gap-x-4 sm:text-[46px] lg:gap-x-5 lg:text-[56px]"
        >
          <span aria-hidden="true" className="font-light text-white/90">
            Ready to
          </span>

          <span aria-hidden="true" className="inline-flex items-center">
            <img
              src="/images/brace-left.png"
              alt=""
              width={76}
              height={186}
              loading="lazy"
              aria-hidden="true"
              className="h-[1.35em] w-auto shrink-0 select-none drop-shadow-[0_0_18px_rgba(66,133,244,0.85)]"
            />
            <span
              className="relative box-content inline-flex items-center justify-center overflow-hidden px-3 py-2 -my-2 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-4"
              style={{
                width: slotWidth !== null ? `${slotWidth}px` : undefined,
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
              }}
            >
              {/* Penjaga tinggi baris tanpa menahan lebar dinamis */}
              <span className="invisible inline-block w-0 overflow-hidden font-bold">
                I
              </span>

              {ROTATING_WORDS.map((word, index) => {
                const isActive = index === wordState.active;
                const isPrev = index === wordState.prev;

                return (
                  <span
                    key={word}
                    ref={(el) => {
                      wordRefs.current[index] = el;
                    }}
                    className={cn(
                      "absolute whitespace-nowrap font-bold tracking-[0.04em] text-white will-change-[translate,opacity,filter] [text-shadow:0_0_24px_rgba(96,165,250,0.7),0_0_8px_rgba(255,255,255,0.45)]",
                      isActive &&
                        "translate-y-0 opacity-100 blur-0 transition-[translate,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isPrev &&
                        "-translate-y-[85%] opacity-0 blur-[4px] transition-[translate,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      !isActive &&
                        !isPrev &&
                        "translate-y-[85%] opacity-0 blur-[4px] transition-none",
                    )}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
            <img
              src="/images/brace-left.png"
              alt=""
              width={76}
              height={186}
              loading="lazy"
              aria-hidden="true"
              className="h-[1.35em] w-auto shrink-0 rotate-180 select-none drop-shadow-[0_0_18px_rgba(66,133,244,0.85)]"
            />
          </span>

          <span aria-hidden="true" className="font-light text-white/90">
            for Makassar?
          </span>
        </h2>

        {/* Baris CTA tombol putih pill + teks keterangan di sisi kanan */}
        <div
          data-reveal
          className="mt-16 flex flex-col items-center justify-center gap-4 sm:mt-20 sm:flex-row sm:gap-5 lg:mt-24"
        >
          {renderActionButton()}

          <p className="text-center text-[13.5px] leading-[1.6] text-white/75 sm:text-left sm:text-[14px] lg:whitespace-nowrap">
            {cta.helperText}
          </p>
        </div>
      </div>
    </section>
  );
}
