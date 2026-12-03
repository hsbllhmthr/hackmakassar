import { useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/cn";

type CategoryId = "ketentuan" | "deliverables" | "judging";

interface CategoryItemDetail {
  label: string;
  text: string;
}

interface CategoryItem {
  id: string;
  number: string;
  meta: string;
  title: string;
  description: string;
  details?: readonly CategoryItemDetail[];
  tags?: readonly string[];
}

interface ParticipantCategory {
  id: CategoryId;
  label: string;
  headline: string;
  description: string;
  items: readonly CategoryItem[];
}

const PARTICIPANT_CATEGORIES: readonly ParticipantCategory[] = [
  {
    id: "ketentuan",
    label: "Participant Guidelines",
    headline: "Participant Guidelines",
    description:
      "Siapkan tim terbaik Anda, pilih satu track yang sesuai, lalu kirim proposal ide untuk membangun solusi bagi Kota Makassar.",
    items: [
      {
        id: "domisili",
        number: "01",
        meta: "Wajib",
        title: "Domisili",
        description:
          "Setiap tim wajib memiliki minimal 1 anggota dengan KTP Kota Makassar. Anggota tim lainnya bebas berasal dari domisili mana pun.",
        tags: ["Min. 1 KTP Makassar", "Anggota Lain Bebas"],
      },
      {
        id: "profil",
        number: "02",
        meta: "Umum",
        title: "Profil",
        description:
          "Terbuka untuk mahasiswa aktif, fresh graduate, developer dan praktisi IT, desainer UI/UX, peneliti, ASN, pegiat startup, ekonomi kreatif, dll.",
      },
      {
        id: "tim",
        number: "03",
        meta: "2–3 Org",
        title: "Tim",
        description:
          "Satu tim terdiri dari 2–3 orang. Boleh lintas universitas atau instansi.",
        tags: ["2–3 Orang", "Lintas Instansi"],
      },
      {
        id: "komposisi",
        number: "04",
        meta: "Saran",
        title: "Komposisi",
        description:
          "Disarankan memiliki tiga peran: Hacker, Hipster, dan Hustler.",
        details: [
          {
            label: "Hacker",
            text: "engineer mobile, web, cloud, atau AI.",
          },
          {
            label: "Hipster",
            text: "desainer UI/UX dan produk.",
          },
          {
            label: "Hustler",
            text: "analis bisnis atau domain, sekaligus presenter.",
          },
        ],
        tags: ["Hacker", "Hipster", "Hustler"],
      },
      {
        id: "orisinalitas",
        number: "05",
        meta: "Wajib",
        title: "Orisinalitas",
        description:
          "Ide dan kode inti dikembangkan selama rangkaian Makassar Hackathon. Komponen open-source, boilerplate, dan API pihak ketiga boleh dipakai dengan dideklarasikan.",
        tags: ["Karya Orisinal"],
      },
      {
        id: "pendaftaran",
        number: "06",
        meta: "1 Track",
        title: "Pendaftaran",
        description:
          "Pilih satu track, lalu kirim proposal ide beserta rancangan arsitektur sistem.",
        tags: ["Proposal Ide", "Arsitektur Sistem"],
      },
    ],
  },
  {
    id: "deliverables",
    label: "What Finalists Deliver",
    headline: "What Finalists Deliver",
    description:
      "Finalis menyerahkan prototipe berjalan, integrasi teknologi, repositori kode beserta README, serta pitch deck maksimal 10 slide.",
    items: [
      {
        id: "working-prototype",
        number: "01",
        meta: "MVP",
        title: "Working Prototype / MVP",
        description:
          "Produk yang berjalan dan dapat diuji langsung saat penjurian, bukan sekadar wireframe atau prototipe statis di Figma.",
        tags: ["Uji Langsung", "Non-Statis"],
      },
      {
        id: "integrasi-teknologi",
        number: "02",
        meta: "Tech",
        title: "Integrasi Teknologi",
        description:
          "Mengintegrasikan/menggunakan minimal satu teknologi Google dalam solusi yang dikembangkan (Gemini API, Google Cloud, Google ADK, JAX, TensorFlow, Firebase, dll.), Antigravity sebagai agentic platform development, serta pemanfaatan Open Data / API Layanan Publik yang relevan dengan konteks Kota Makassar.",
        tags: ["Google Tech", "Antigravity", "Open Data"],
      },
      {
        id: "kode-dokumentasi",
        number: "03",
        meta: "Repo",
        title: "Kode dan Dokumentasi",
        description:
          "Tautan repositori GitHub atau GitLab berisi kode sumber, histori commit selama hackathon, arsitektur singkat, dan panduan menjalankan di README.",
        tags: ["GitHub / GitLab", "README"],
      },
      {
        id: "pitch-deck",
        number: "04",
        meta: "10 Slide",
        title: "Pitch Deck",
        description:
          "Maksimal 10 slide: validasi masalah lokal, solusi dan keunggulan, arsitektur teknis, skema implementasi atau keberlanjutan, serta profil tim.",
        tags: ["Maks. 10 Slide", "Pitching"],
      },
    ],
  },
  {
    id: "judging",
    label: "How Teams Are Judged",
    headline: "How Teams Are Judged",
    description:
      "Dewan juri menilai setiap karya dari 5 bobot utama: eksekusi teknis, dampak lokal, UI/UX, kelayakan implementasi, dan presentasi.",
    items: [
      {
        id: "eksekusi-teknis",
        number: "30%",
        meta: "Kriteria 01",
        title: "Eksekusi Teknis dan Kompleksitas MVP",
        description:
          "Kematangan prototipe, keandalan saat demo langsung, kualitas arsitektur kode, dan ketepatan integrasi teknologi.",
        tags: ["Prototipe", "Integrasi Teknologi"],
      },
      {
        id: "problem-solution-fit",
        number: "25%",
        meta: "Kriteria 02",
        title: "Problem-Solution Fit dan Dampak Lokal",
        description:
          "Ketajaman analisis masalah nyata di Makassar, kesesuaian dengan track, dan besarnya manfaat.",
        tags: ["Dampak Makassar", "Track Fit"],
      },
      {
        id: "desain-ux-aksesibilitas",
        number: "20%",
        meta: "Kriteria 03",
        title: "Desain UI/UX dan Aksesibilitas",
        description:
          "Kemudahan pakai, kejelasan alur, dan tampilan antarmuka.",
        tags: ["UI/UX", "Aksesibilitas"],
      },
      {
        id: "kelayakan-keberlanjutan",
        number: "15%",
        meta: "Kriteria 04",
        title: "Kelayakan Implementasi dan Keberlanjutan",
        description:
          "Kesiapan diuji coba bersama Dinas Kominfo atau mitra, serta model operasional jangka panjang.",
        tags: ["Uji Coba Mitra", "Keberlanjutan"],
      },
      {
        id: "presentasi-tanya-jawab",
        number: "10%",
        meta: "Kriteria 05",
        title: "Kualitas Presentasi dan Tanya-Jawab",
        description:
          "Struktur pitching, manajemen waktu, demo yang meyakinkan, dan ketepatan menjawab juri.",
        tags: ["Pitching", "Tanya-Jawab"],
      },
    ],
  },
];

export function ParticipantRequirementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategoryId, setActiveCategoryId] =
    useState<CategoryId>("ketentuan");

  useScrollReveal(sectionRef, { stagger: 0.05 });

  const activeCategory =
    PARTICIPANT_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    PARTICIPANT_CATEGORIES[0];

  return (
    <section
      id="ketentuan-peserta"
      ref={sectionRef}
      className="border-t border-border/70 bg-surface-card py-16 lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom kiri (sticky di desktop, mengikuti gaya daftar agenda editorial) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="max-w-[388px]">
              <div data-reveal className="sm:min-h-[124px]">
                <div key={activeCategory.id} className="tab-panel-enter">
                  <h2 className="text-[26px] font-bold leading-[1.16] tracking-[-0.02em] text-ink-charcoal sm:text-[32px]">
                    {activeCategory.headline}
                  </h2>

                  <p className="mt-3.5 text-[14px] leading-[1.65] text-ink-muted text-pretty sm:text-[15px]">
                    {activeCategory.description}
                  </p>
                </div>
              </div>

              {/* Menu kategori pill */}
              <div
                data-reveal
                role="tablist"
                aria-label="Kategori informasi peserta Makassar Hackathon 2026"
                className="mt-6 flex flex-wrap gap-2.5 min-[400px]:grid min-[400px]:grid-cols-2"
              >
                {PARTICIPANT_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      id={`tab-${category.id}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${category.id}`}
                      onClick={() => setActiveCategoryId(category.id)}
                      className={cn(
                        "inline-flex h-10 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-4 text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 min-[400px]:w-full min-[400px]:px-3.5",
                        isActive
                          ? "border-ink-button bg-ink-button text-white shadow-xs"
                          : "border-ink-charcoal/15 bg-white/75 text-ink-charcoal hover:border-ink-charcoal/35 hover:bg-white",
                      )}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom kanan: daftar konten kategori aktif dengan garis pemisah tipis */}
          <div
            key={activeCategory.id}
            id={`panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory.id}`}
            className="tab-panel-enter lg:col-span-7"
          >
            <ol
              aria-label={`Daftar ${activeCategory.label} Makassar Hackathon 2026`}
              className="divide-y divide-border"
            >
              {activeCategory.items.map((item, index) => (
                <li
                  key={item.id}
                  data-reveal
                  className={
                    index === 0
                      ? "flex flex-col gap-3 pb-7 pt-0 sm:flex-row sm:items-start sm:gap-8 sm:pb-8"
                      : "flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8 sm:py-8"
                  }
                >
                  {/* Penanda nomor monospaced & keterangan singkat */}
                  <div className="flex shrink-0 items-baseline gap-3 sm:w-[88px] sm:flex-col sm:gap-1">
                    <span className="font-mono text-[15px] font-semibold leading-snug tabular-nums text-brand-blue">
                      {item.number}
                    </span>
                    <span className="font-mono text-[12px] leading-snug text-ink-muted">
                      {item.meta}
                    </span>
                  </div>

                  {/* Judul, deskripsi, dan pill tag */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[18px] font-bold leading-snug text-ink-charcoal sm:text-[19px]">
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-[600px] text-[14px] font-normal leading-[24px] text-ink-muted sm:text-[15px] sm:leading-[25px]">
                      {item.description}
                    </p>

                    {item.details && item.details.length > 0 && (
                      <ul className="mt-3 max-w-[600px] space-y-1.5 rounded-xl border border-border/80 bg-white/75 px-4 py-3 text-[13.5px] leading-[1.6] text-ink-muted sm:text-[14px]">
                        {item.details.map((detail) => (
                          <li key={detail.label} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brand-blue"
                            />
                            <span>
                              <strong className="font-semibold text-ink-charcoal">
                                {detail.label}:
                              </strong>{" "}
                              {detail.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.tags && item.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-brand-blue/35 bg-white/70 px-3 py-0.5 text-[12px] font-medium text-brand-blue"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
