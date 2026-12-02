import { useState } from "react";
import { ArrowDown } from "lucide-react";

/**
 * TODO: Isi tautan resmi dan kontak panitia berikut saat data final tersedia.
 */
const FOOTER_CONFIG = {
  guidebookUrl: null as string | null,
  contact: {
    email: null as string | null,
    whatsappLabel: null as string | null,
    whatsappUrl: null as string | null,
    address: "Dinas Kominfo Kota Makassar",
  },
} as const;

const FOOTER_LINKS = [
  { label: "Tentang", href: "#about" },
  { label: "Ketentuan Peserta", href: "#ketentuan-peserta" },
  { label: "Tema", href: "#tema" },
  { label: "Timeline", href: "#timeline" },
  { label: "Daftar", href: "#daftar" },
  { label: "FAQ", href: "#faq" },
] as const;

const SOCIAL_ACCOUNTS = [
  {
    id: "ig-diskominfo",
    label: "Instagram Diskominfo",
    href: null as string | null,
  },
  {
    id: "ig-gdg",
    label: "Instagram GDG Makassar",
    href: null as string | null,
  },
  {
    id: "ig-mch",
    label: "Instagram MCH",
    href: null as string | null,
  },
  {
    id: "ig-garuda-spark",
    label: "Instagram Garuda Spark",
    href: null as string | null,
  },
] as const;

export function SiteFooter() {
  const [showGuideNotice, setShowGuideNotice] = useState(false);

  return (
    <footer className="border-t border-white/10 bg-[#020817] text-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-0">
        {/* Band 1: 4 kolom direktori minimalis */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">
          {/* Kolom 1: Identitas & Unduh Panduan */}
          <div>
            <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
              Makassar Hackathon 2026
            </h3>
            <p className="mt-4 max-w-[240px] text-[13px] leading-[1.7] text-white/55 text-pretty">
              Building Solutions for a Smarter, More Resilient Makassar.
            </p>

            <div className="mt-5">
              {FOOTER_CONFIG.guidebookUrl ? (
                <a
                  href={FOOTER_CONFIG.guidebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[13px] text-white/75 transition-colors hover:text-white"
                >
                  <span>Unduh Panduan</span>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-card text-white transition-transform duration-200 group-hover:translate-y-0.5">
                    <ArrowDown className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowGuideNotice(true)}
                  className="group inline-flex cursor-pointer items-center gap-2 text-[13px] text-white/75 transition-colors hover:text-white"
                >
                  <span>Unduh Panduan</span>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-card text-white transition-transform duration-200 group-hover:translate-y-0.5">
                    <ArrowDown className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                </button>
              )}

              {showGuideNotice && !FOOTER_CONFIG.guidebookUrl && (
                <p
                  role="status"
                  className="mt-2.5 max-w-[240px] text-[12px] leading-snug text-white/45"
                >
                  Tautan panduan akan tersedia setelah ToR final dirilis.
                </p>
              )}
            </div>
          </div>

          {/* Kolom 2: Tautan */}
          <div>
            <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
              Tautan
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-white/55">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Hubungi Panitia */}
          <div>
            <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
              Hubungi Panitia
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-white/55">
              <li>
                {FOOTER_CONFIG.contact.email ? (
                  <a
                    href={`mailto:${FOOTER_CONFIG.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {FOOTER_CONFIG.contact.email}
                  </a>
                ) : (
                  <span>Email panitia (segera tersedia)</span>
                )}
              </li>
              <li>
                {FOOTER_CONFIG.contact.whatsappUrl &&
                FOOTER_CONFIG.contact.whatsappLabel ? (
                  <a
                    href={FOOTER_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {FOOTER_CONFIG.contact.whatsappLabel}
                  </a>
                ) : (
                  <span>WhatsApp panitia (segera tersedia)</span>
                )}
              </li>
              <li>{FOOTER_CONFIG.contact.address}</li>
            </ul>
          </div>

          {/* Kolom 4: Media Sosial */}
          <div>
            <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
              Media Sosial
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-white/55">
              {SOCIAL_ACCOUNTS.map((account) => (
                <li key={account.id}>
                  <a
                    href={account.href ?? "#penyelenggara"}
                    target={account.href ? "_blank" : undefined}
                    rel={account.href ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-white"
                  >
                    {account.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Baris bawah minimalis */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-center text-[12px] text-white/50 lg:flex-row lg:text-left">
          <p>
            Data pendaftar dipakai hanya untuk seleksi dan penyelenggaraan
            acara.
          </p>

          <p className="font-medium text-white/75">
            © 2026 Pemerintah Kota Makassar. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
