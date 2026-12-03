import { useRef, useState } from "react";
import { PriorityImage } from "@/components/ui/PriorityImage";
import { siteConfig } from "@/config/site";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { trackEvent } from "@/lib/analytics";

// TODO: Isi dengan URL dokumen panduan setelah ToR final tersedia.
const GUIDEBOOK_URL: string | null = null;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showGuideNotice, setShowGuideNotice] = useState(false);
  useScrollReveal(sectionRef, { y: 18, duration: 0.6, stagger: 0.08 });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[540px] overflow-hidden bg-brand-blue sm:min-h-[580px] lg:aspect-video lg:min-h-0"
    >
      <picture className="pointer-events-none absolute inset-0 block h-full w-full">
        <source
          srcSet="/images/hero-waterfront.webp"
          media="(prefers-reduced-motion: reduce)"
          type="image/webp"
          width={1672}
          height={941}
        />
        <PriorityImage
          src="/images/hero-bg.webp"
          alt="Ilustrasi pixel art pesisir Kota Makassar menampilkan Masjid 99 Kubah, Fort Rotterdam, dan laut dengan jet ski"
          width={640}
          height={360}
          priority="high"
          decoding="async"
          className="h-full w-full object-cover object-[76%_bottom] lg:object-bottom"
        />
      </picture>

      {/* Scrim halus khusus mobile & tablet agar kontras teks dan tombol tetap optimal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-blue/70 via-brand-blue/45 to-brand-blue/25 lg:hidden"
      />

      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1200px] flex-col justify-center px-5 pb-14 pt-[100px] sm:min-h-[580px] sm:px-8 sm:pb-16 sm:pt-[112px] lg:block lg:min-h-0 lg:pb-14 lg:pt-[14%] xl:px-0">
        <div className="mx-auto max-w-[540px] text-center lg:mx-0 lg:text-left">
          <h1
            data-reveal
            className="text-[34px] font-bold leading-[1.18] text-white sm:text-[40px] sm:leading-[48px] lg:text-[42px] lg:leading-[52px]"
          >
            Makassar
            <br />
            Hackathon 2026
          </h1>

          <div
            data-reveal
            className="mt-4 flex flex-col items-center gap-2 text-white sm:mt-5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-center sm:gap-3 lg:justify-start"
          >
            <span className="text-[15px] font-normal leading-none text-white/90 sm:text-[17px] lg:text-[18px]">
              Powered by
            </span>

            <span className="inline-flex items-baseline gap-2.5 sm:gap-3">
              <img
                src="/images/logo-lontara.webp"
                alt="Lontara+"
                width={384}
                height={106}
                decoding="async"
                className="h-[25px] w-auto shrink-0 object-contain sm:h-[28px] lg:h-[30px]"
              />
              <span
                aria-hidden="true"
                className="-translate-y-[1px] select-none text-[16px] font-light leading-none text-white/85 sm:text-[18px] lg:text-[20px]"
              >
                ×
              </span>
              <img
                src="/images/logo-devfest.webp"
                alt="DevFest Makassar 2026"
                width={512}
                height={60}
                decoding="async"
                className="h-[17px] w-auto shrink-0 object-contain sm:h-[19px] lg:h-[20px]"
              />
            </span>
          </div>

          <p
            data-reveal
            className="mt-4 text-[16px] font-normal leading-[26px] text-white sm:text-[19px] sm:leading-[29px]"
          >
            Build innovative solutions for a smarter,
            <br className="hidden sm:inline" /> more resilient Makassar.
          </p>

          <div
            data-reveal
            className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:mt-8 sm:flex-row sm:items-center sm:justify-center sm:gap-4 lg:justify-start"
          >
            <a
              href={siteConfig.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_hero_register")}
              className="inline-flex h-[52px] w-full max-w-[300px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-brand-cta px-6 text-[16px] font-normal text-white transition-all hover:brightness-105 active:scale-[0.98] sm:w-[220px] sm:max-w-none sm:text-[18px]"
            >
              <span>Daftar Sekarang</span>
              <img
                src="/images/icon-arrow-right.svg"
                alt=""
                width={24}
                height={24}
                aria-hidden="true"
                className="h-[20px] w-[20px] shrink-0"
              />
            </a>

            {GUIDEBOOK_URL ? (
              <a
                href={GUIDEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_hero_download_guidebook")}
                className="inline-flex h-[52px] w-full max-w-[300px] items-center justify-center whitespace-nowrap rounded-full border border-black bg-brand-amber px-7 text-[16px] font-semibold text-ink-button transition-all hover:brightness-95 active:scale-[0.98] sm:w-auto sm:min-w-[184px] sm:max-w-none sm:text-[18px] lg:border-[1.5px] lg:border-white lg:bg-transparent lg:px-6 lg:font-normal lg:text-white lg:hover:bg-white/15 lg:hover:brightness-100"
              >
                Unduh Panduan
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  trackEvent("click_hero_download_guidebook_pending");
                  setShowGuideNotice(true);
                }}
                className="inline-flex h-[52px] w-full max-w-[300px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-black bg-brand-amber px-7 text-[16px] font-semibold text-ink-button transition-all hover:brightness-95 active:scale-[0.98] sm:w-auto sm:min-w-[184px] sm:max-w-none sm:text-[18px] lg:border-[1.5px] lg:border-white lg:bg-transparent lg:px-6 lg:font-normal lg:text-white lg:hover:bg-white/15 lg:hover:brightness-100"
              >
                Unduh Panduan
              </button>
            )}
          </div>

          {showGuideNotice && !GUIDEBOOK_URL && (
            <p
              role="status"
              className="mt-3 text-[13px] leading-snug text-white/85"
            >
              Tautan panduan acara akan tersedia segera setelah ToR final
              dirilis.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
