import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface PartnerContribution {
  id: string;
  partner: string;
  role: string;
  contribution: string;
}

const PARTNER_CONTRIBUTIONS: readonly PartnerContribution[] = [
  {
    id: "pemkot",
    partner: "Pemerintah Kota Makassar (Dinas Kominfo)",
    role: "Government & Policy Partner",
    contribution:
      "Menyediakan masalah prioritas kota, akses data terbuka, dewan juri kehormatan, dan jalur uji coba.",
  },
  {
    id: "gdg",
    partner: "GDG Makassar",
    role: "Tech & Community Partner",
    contribution:
      "Kurator teknis dan mentor AI/ML, mobile, web, dan cloud.",
  },
  {
    id: "mch",
    partner: "Makassar Creative Hub",
    role: "Creative & Venue Partner",
    contribution:
      "Ruang kolaborasi, jejaring subsektor kreatif, dan kurasi desain serta pengalaman pengguna.",
  },
  {
    id: "garuda-spark",
    partner: "Garuda Spark Innovation Hub",
    role: "Innovation & Incubation Partner",
    contribution:
      "Validasi model bisnis, mentoring pitching dan keberlanjutan, serta penghubung ke startup dan industri.",
  },
];

export function PartnerContributionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="kontribusi-partner"
      ref={sectionRef}
      className="bg-surface pb-10 pt-6 lg:pb-[56px] lg:pt-[20px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <ul
          aria-label="Daftar peran dan kontribusi partner Makassar Hackathon 2026"
          className="divide-y divide-border border-y border-border"
        >
          {PARTNER_CONTRIBUTIONS.map((item) => (
            <li
              key={item.id}
              data-reveal
              className="grid grid-cols-1 gap-2 py-5 sm:py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <h3 className="text-[16px] font-bold leading-snug text-ink-charcoal sm:text-[17px] lg:col-span-4">
                {item.partner}
              </h3>

              <p className="text-[14px] font-medium leading-snug text-ink-muted sm:text-[15px] lg:col-span-3">
                {item.role}
              </p>

              <p className="mt-1 text-[14px] font-normal leading-[24px] text-ink-charcoal/85 sm:text-[15px] lg:col-span-5 lg:mt-0">
                {item.contribution}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
