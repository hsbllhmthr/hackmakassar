import { useRef } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface TrackItem {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  challenges: readonly string[];
  solutions: readonly string[];
}

const TRACKS: readonly TrackItem[] = [
  {
    id: "public-services",
    badge: "Track 1",
    title: "Layanan Publik",
    tagline: "Buat layanan kota lebih mudah diakses.",
    challenges: [
      "Pengaduan warga masih sulit dilacak.",
      "Informasi transportasi, kesehatan, dan tanggap darurat belum mudah diakses.",
      "Pengelolaan sampah, drainase, dan peringatan dini banjir masih menjadi tantangan.",
    ],
    solutions: [
      "Asisten warga berbasis AI untuk melaporkan masalah infrastruktur secara real-time.",
      "Pemetaan dan triase layanan publik berbasis partisipasi warga dan cloud.",
    ],
  },
  {
    id: "e-governance",
    badge: "Track 2",
    title: "E-Governance",
    tagline: "Rancang tata kelola yang lebih efektif.",
    challenges: [
      "Administrasi dan verifikasi dokumen masih berbelit.",
      "Data antarinstansi belum terhubung.",
      "Pemantauan pembangunan perlu lebih transparan.",
    ],
    solutions: [
      "Ekstraksi dan verifikasi dokumen dengan AI, tetap diawasi manusia (human-in-the-loop).",
      "Dashboard analitik prediktif dan asisten pencarian kebijakan berbasis data terbuka Kota Makassar.",
    ],
  },
  {
    id: "creative-economy",
    badge: "Track 3",
    title: "Ekonomi Kreatif",
    tagline: "Buka peluang baru bagi UMKM dan kreator lokal.",
    challenges: [
      "Pemasaran digital UMKM masih terbatas.",
      "Operasional dan pencatatan keuangan perlu lebih praktis.",
      "Promosi wisata, budaya, dan kegiatan komunitas perlu dikembangkan.",
    ],
    solutions: [
      "Asisten cerdas untuk UMKM: konten promosi otomatis, kurasi katalog, dan pencatatan kas lewat suara atau teks.",
      "Platform gamifikasi untuk menjelajah wisata kuliner dan sejarah Makassar, serta direktori kolaborasi kreator lokal.",
    ],
  },
];

export function TracksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.07 });

  return (
    <section
      id="tema"
      ref={sectionRef}
      className="border-t border-border/70 bg-surface py-16 lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-[236px_minmax(0,1fr)] xl:gap-8">
          {/* Kolom kiri sticky mengikuti gaya panel agenda editorial */}
          <div className="xl:sticky xl:top-28 xl:self-start">
            <SectionEyebrow data-reveal>Tema</SectionEyebrow>

            <h2
              data-reveal
              className="mt-4 text-[26px] font-bold leading-[1.16] tracking-[-0.02em] text-ink-charcoal sm:text-[32px]"
            >
              Choose your track.
            </h2>

            <p
              data-reveal
              className="mt-3 max-w-[360px] text-[13.5px] leading-[1.65] text-ink-muted text-pretty sm:text-[14px]"
            >
              Makassar Hackathon 2026: Powered by Lontara+ x DevFest. It&apos;s
              your turn!
            </p>
          </div>

          {/* 3 kolom kartu track berdampingan bergaya papan ruang/agenda */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {TRACKS.map((track) => (
              <article
                key={track.id}
                data-reveal
                className="flex flex-col rounded-[18px] border border-border/70 bg-surface-card p-5"
              >
                {/* Header kartu */}
                <header className="flex items-baseline justify-between gap-3 border-b border-border pb-4">
                  <h3 className="text-[16px] font-bold leading-snug tracking-[-0.01em] text-ink-charcoal">
                    {track.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[12px] text-ink-muted">
                    {track.badge}
                  </span>
                </header>

                {/* Isi baris dipisahkan garis tipis */}
                <div className="flex-1 divide-y divide-border">
                  {/* Baris 01: Tagline & label track */}
                  <div className="flex items-start gap-3.5 py-5">
                    <div className="w-[42px] shrink-0">
                      <span className="block font-mono text-[13px] font-semibold leading-snug tabular-nums text-brand-blue">
                        01
                      </span>
                      <span className="block font-mono text-[11px] leading-snug text-ink-muted">
                        Fokus
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] font-semibold leading-[1.45] text-ink-charcoal text-pretty">
                        {track.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Baris 02: Contoh Challenges */}
                  <div className="flex items-start gap-3.5 py-5">
                    <div className="w-[42px] shrink-0">
                      <span className="block font-mono text-[13px] font-semibold leading-snug tabular-nums text-brand-blue">
                        02
                      </span>
                      <span className="block font-mono text-[11px] leading-snug text-ink-muted">
                        Issue
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-[14.5px] font-bold leading-snug text-ink-charcoal">
                        Contoh Challenges
                      </h4>

                      <ul className="mt-2.5 space-y-2">
                        {track.challenges.map((challenge) => (
                          <li
                            key={challenge}
                            className="flex items-start gap-2 text-[13px] leading-[1.55] text-ink-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-ink-charcoal/45"
                            />
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Baris 03: Contoh Solusi */}
                  <div className="flex items-start gap-3.5 pb-1 pt-5">
                    <div className="w-[42px] shrink-0">
                      <span className="block font-mono text-[13px] font-semibold leading-snug tabular-nums text-brand-blue">
                        03
                      </span>
                      <span className="block font-mono text-[11px] leading-snug text-ink-muted">
                        Idea
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-[14.5px] font-bold leading-snug text-ink-charcoal">
                        Contoh Solusi
                      </h4>

                      <ul className="mt-2.5 space-y-2">
                        {track.solutions.map((solution) => (
                          <li
                            key={solution}
                            className="flex items-start gap-2 text-[13px] leading-[1.55] text-ink-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-brand-blue/70"
                            />
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
