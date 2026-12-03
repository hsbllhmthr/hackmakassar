import { useRef, useState } from "react";
import { ArrowRight, Award, Download, Ticket } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { siteConfig } from "@/config/site";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { trackEvent } from "@/lib/analytics";

const INFO_COIN_IMAGE_SRC = "/images/info-coin.gif";

// TODO: Isi dengan URL dokumen panduan setelah ToR final tersedia.
const GUIDEBOOK_URL: string | null = null;

const BENEFITS = [
  {
    id: "devfest-access",
    icon: Ticket,
    text: "10 tim finalis berkesempatan menghadiri DevFest Makassar 2026 sebagai pembekalan teknis sebelum final sprint.",
  },
  {
    id: "winner-appreciation",
    icon: Award,
    text: "Pemenang memperoleh apresiasi sesuai ketentuan acara.",
  },
] as const;

export function WhatYouGetSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showGuideNotice, setShowGuideNotice] = useState(false);

  useScrollReveal(sectionRef);

  const handleGuidePlaceholderClick = () => {
    trackEvent("click_download_guidebook_pending");
    setShowGuideNotice(true);
  };

  return (
    <section
      id="what-you-get"
      ref={sectionRef}
      className="bg-surface pb-12 pt-10 lg:pb-[64px] lg:pt-[48px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-0">
        <div
          data-reveal
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          {/* Kiri: Visual Animasi Koin Pixel Art */}
          <div className="flex items-center justify-center lg:col-span-5">
            <img
              src={INFO_COIN_IMAGE_SRC}
              alt="Animasi koin informasi pixel art Makassar Hackathon 2026"
              width={150}
              height={114}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-auto w-[240px] max-w-full select-none object-contain [image-rendering:pixelated] sm:w-[300px] lg:w-[360px] xl:w-[400px]"
            />
          </div>

          {/* Kanan: Seluruh teks, manfaat, dan tombol CTA */}
          <div className="lg:col-span-7">
            <SectionEyebrow>What You Get</SectionEyebrow>

            <h2 className="mt-3 text-[26px] font-bold leading-[1.2] text-ink-charcoal sm:text-[34px]">
              Pembekalan &amp; Apresiasi untuk Tim Finalis.
            </h2>

            <ul
              aria-label="Manfaat yang diperoleh peserta Makassar Hackathon 2026"
              className="mt-6 divide-y divide-border border-y border-border"
            >
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <li
                    key={benefit.id}
                    className="flex items-center gap-4 py-4 sm:gap-5 sm:py-5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-card text-brand-blue">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <p className="text-[15px] font-medium leading-[25px] text-ink-charcoal sm:text-[16px] sm:leading-[26px]">
                      {benefit.text}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={siteConfig.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_what_you_get_register")}
                className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-card active:scale-[0.98] sm:w-auto"
              >
                <span>Daftar Sekarang</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              {GUIDEBOOK_URL ? (
                <a
                  href={GUIDEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("click_download_guidebook")}
                  className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-5 text-[14px] font-semibold text-ink-charcoal transition-colors hover:border-ink-charcoal/30 hover:bg-surface-muted sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Unduh Panduan</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleGuidePlaceholderClick}
                  className="inline-flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-white px-5 text-[14px] font-semibold text-ink-charcoal transition-colors hover:border-ink-charcoal/30 hover:bg-surface-muted sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Unduh Panduan</span>
                </button>
              )}
            </div>

            {showGuideNotice && !GUIDEBOOK_URL && (
              <p
                role="status"
                className="mt-3 text-[13px] leading-snug text-ink-muted"
              >
                Tautan panduan acara akan tersedia segera setelah ToR final
                dirilis.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
