import { ArrowDown, Instagram, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
      <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
    </svg>
  );
}

const FOOTER_CONFIG = {
  contact: {
    email: "diskominfo@makassarkota.go.id",
    whatsappContacts: [
      {
        id: "wa-fordhyto",
        label: "0813-4156-0466 (Fordhyto)",
        url: "https://wa.me/6281341560466",
      },
      {
        id: "wa-sukmawati",
        label: "0852-9933-9002 (Sukmawati)",
        url: "https://wa.me/6285299339002",
      },
    ],
    address:
      "Pemerintah Kota Makassar, Dinas Komunikasi Dan Informatika, Gedung MGC Lt. 7 Jl Sultan Hasanuddin Kota Makassar 90171",
  },
} as const;

const FOOTER_LINKS = [
  { label: "Tentang", href: "#about" },
  { label: "Ketentuan Peserta", href: "#ketentuan-peserta" },
  { label: "Tema", href: "#tema" },
  { label: "Timeline", href: "#timeline" },
  { label: "Daftar", href: "#daftar" },
  // { label: "FAQ", href: "#faq" },
] as const;

const SOCIAL_ACCOUNTS = [
  {
    id: "ig-diskominfo",
    label: "Instagram Diskominfo",
    href: "https://www.instagram.com/diskominfomks/?hl=id",
  },
  {
    id: "ig-gdg",
    label: "Instagram GDG Makassar",
    href: "https://www.instagram.com/gdgmakassar/",
  },
  {
    id: "ig-mch",
    label: "Instagram MCH",
    href: "https://www.instagram.com/makassar.creativehub/",
  },
  {
    id: "ig-garuda-spark",
    label: "Instagram Garuda Spark",
    href: "https://www.instagram.com/garudaspark/",
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#020817] text-white">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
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
              <a
                href={siteConfig.guidebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_footer_download_guidebook")}
                className="group inline-flex items-center gap-2 text-[13px] text-white/75 transition-colors hover:text-white"
              >
                <span>Unduh Panduan</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-card text-white transition-transform duration-200 group-hover:translate-y-0.5">
                  <ArrowDown className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              </a>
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
                <a
                  href={`mailto:${FOOTER_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{FOOTER_CONFIG.contact.email}</span>
                </a>
              </li>
              {FOOTER_CONFIG.contact.whatsappContacts.map((wa) => (
                <li key={wa.id}>
                  <a
                    href={wa.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{wa.label}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2 leading-[1.65]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{FOOTER_CONFIG.contact.address}</span>
              </li>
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
                    href={account.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{account.label}</span>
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
