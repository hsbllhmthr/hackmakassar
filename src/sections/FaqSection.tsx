import { useRef, type ReactNode } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface FaqItem {
  id: string;
  question: string;
  answer: ReactNode;
}

interface FaqGroup {
  id: string;
  title: string;
  items: readonly FaqItem[];
}

const FAQ_GROUPS: readonly FaqGroup[] = [
  {
    id: "peserta-tim",
    title: "Peserta & Tim",
    items: [
      {
        id: "faq-1",
        question: "Siapa yang boleh mengikuti Makassar Hackathon?",
        answer:
          "Mahasiswa aktif, fresh graduate, developer dan praktisi IT, desainer UI/UX, peneliti data, ASN, serta pegiat startup yang berdomisili di Kota Makassar atau Sulawesi Selatan.",
      },
      {
        id: "faq-2",
        question: "Apakah harus berdomisili di Kota Makassar?",
        answer:
          "Tidak harus. Domisili Sulawesi Selatan juga diterima, dibuktikan dengan KTP, Kartu Tanda Mahasiswa, atau surat keterangan domisili atau kerja.",
      },
      {
        id: "faq-3",
        question:
          "Apakah boleh mendaftar sendiri, atau satu tim lintas kampus?",
        answer:
          "Peserta mendaftar dalam tim 2–3 orang. Anggota tim boleh berasal dari universitas atau instansi yang berbeda.",
      },
      {
        id: "faq-4",
        question: "Apakah harus berlatar belakang IT?",
        answer:
          "Tidak. Tim disarankan memiliki tiga peran: Hacker (engineer), Hipster (desainer), dan Hustler (analis bisnis dan presenter).",
      },
    ],
  },
  {
    id: "pendaftaran-teknis",
    title: "Pendaftaran & Teknis",
    items: [
      {
        id: "faq-5",
        question: "Apa yang dikirim saat pendaftaran?",
        answer:
          "Proposal ide dan rancangan arsitektur sistem, dengan satu track terpilih. Siapkan juga bukti domisili.",
      },
      {
        id: "faq-6",
        question: "Apakah satu tim boleh mengirim lebih dari satu ide?",
        answer:
          "Boleh, sepanjang ide gagasannya sejalan dengan tema Makassar Hackathon.",
      },
      {
        id: "faq-7",
        question: "Apakah boleh memakai kode atau komponen yang sudah ada?",
        answer:
          "Ide dan kode inti harus dikembangkan selama rangkaian Makassar Hackathon. Boilerplate, komponen open-source, dan API pihak ketiga boleh dipakai selama dideklarasikan secara terbuka.",
      },
      {
        id: "faq-8",
        question: "Apakah desain di Figma sudah cukup?",
        answer:
          "Belum. Tim finalis wajib menunjukkan prototipe yang berjalan dan dapat diuji langsung saat penjurian.",
      },
      {
        id: "faq-9",
        question: "Teknologi apa yang harus dipakai?",
        answer:
          "Minimal satu: AI atau LLM (misalnya Gemini API), agen cerdas dengan Agent Development Kit, cloud dan realtime database, atau Open Data dan API layanan publik.",
      },
    ],
  },
  {
    id: "final-lainnya",
    title: "Final, Penilaian & Informasi Lainnya",
    items: [
      {
        id: "faq-10",
        question:
          "Berapa tim yang lolos ke babak offline, dan apa agendanya?",
        answer:
          "10 tim, diumumkan 17 Desember 2026. Finalis mengikuti workshop dan mentoring pada 19 Desember, lalu sprint, pitching, dan malam penganugerahan di MGC pada 20 Desember.",
      },
      {
        id: "faq-11",
        question: "Bagaimana cara penilaiannya?",
        answer:
          "Lima kriteria: eksekusi teknis 30%, problem-solution fit dan dampak lokal 25%, desain UI/UX 20%, kelayakan implementasi 15%, dan presentasi 10%.",
      },
      {
        id: "faq-12",
        question: "Apa yang diperoleh pemenang?",
        answer:
          "Apresiasi sesuai ketentuan acara, mencakup uang pembinaan, trofi, sertifikat resmi.",
      },
      {
        id: "faq-14",
        question: "Apakah ada biaya pendaftaran?",
        answer: "Gratis. Tidak ada biaya pendaftaran.",
      },
      {
        id: "faq-15",
        question: "Ke mana bertanya jika ada kendala?",
        answer: (
          <div className="space-y-3">
            <p>Hubungi panitia melalui:</p>

            <div>
              <p className="font-medium text-ink-charcoal">Email:</p>
              <a
                href="mailto:diskominfo@makassarkota.go.id"
                className="text-brand-blue underline-offset-2 hover:underline"
              >
                diskominfo@makassarkota.go.id
              </a>
            </div>

            <div>
              <p className="font-medium text-ink-charcoal">WhatsApp:</p>
              <ul className="space-y-0.5">
                <li>
                  <a
                    href="https://wa.me/6285299339002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline-offset-2 hover:underline"
                  >
                    Sukmawati (+62 852-9933-9002)
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6281341560466"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline-offset-2 hover:underline"
                  >
                    Fordhyto (+62 813-4156-0466)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-ink-charcoal">Instagram:</p>
              <ul className="space-y-0.5">
                <li>
                  <a
                    href="https://www.instagram.com/lontara.plus/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-brand-blue underline-offset-2 hover:underline"
                  >
                    https://www.instagram.com/lontara.plus/
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/gdgmakassar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-brand-blue underline-offset-2 hover:underline"
                  >
                    https://www.instagram.com/gdgmakassar/
                  </a>
                </li>
              </ul>
            </div>
          </div>
        ),
      },
    ],
  },
];

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.05 });

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="border-t border-border/70 bg-surface py-16 lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom kiri sticky mengikuti gaya referensi FAQ */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionEyebrow data-reveal className="text-brand-blue">
              FAQ
            </SectionEyebrow>

            <h2
              data-reveal
              className="mt-4 text-[30px] font-bold leading-[1.14] tracking-[-0.02em] text-ink-charcoal sm:text-[38px]"
            >
              Good to know
            </h2>

            <p
              data-reveal
              className="mt-4 max-w-[320px] text-[14.5px] leading-[1.65] text-ink-muted text-pretty sm:text-[15px]"
            >
              Jawaban singkat atas pertanyaan yang paling sering ditanyakan.
              Belum menemukan jawaban Anda? Hubungi panitia langsung.
            </p>
          </div>

          {/* Kolom kanan: daftar grup accordion kartu lembut */}
          <div className="lg:col-span-8">
            <AccordionPrimitive.Root
              type="single"
              collapsible
              defaultValue="faq-1"
              className="space-y-9"
            >
              {FAQ_GROUPS.map((group) => (
                <div key={group.id} data-reveal>
                  <p className="mb-3 text-[13px] font-medium text-ink-muted">
                    {group.title}
                  </p>

                  <div className="space-y-2.5">
                    {group.items.map((item) => (
                      <AccordionPrimitive.Item
                        key={item.id}
                        value={item.id}
                        className="group overflow-hidden rounded-[14px] border border-transparent bg-[#f1f2f4] transition-all duration-200 hover:bg-[#e9ebef] data-[state=open]:border-border/90 data-[state=open]:bg-white data-[state=open]:shadow-[0_8px_24px_-16px_rgba(15,23,42,0.16)]"
                      >
                        <AccordionPrimitive.Header className="flex">
                          <AccordionPrimitive.Trigger className="flex flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5">
                            <span className="text-[15px] font-semibold leading-snug text-ink-charcoal sm:text-[16px]">
                              {item.question}
                            </span>

                            <span
                              aria-hidden="true"
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-charcoal/20 text-brand-blue transition-all duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-brand-blue/35 group-data-[state=open]:bg-brand-blue/5"
                            >
                              <Plus className="h-4 w-4" />
                            </span>
                          </AccordionPrimitive.Trigger>
                        </AccordionPrimitive.Header>

                        <AccordionPrimitive.Content className="faq-accordion-content overflow-hidden">
                          <div className="max-w-[640px] px-5 pb-5 pt-0 text-[14px] leading-[1.65] text-ink-muted sm:px-6 sm:pb-6 sm:text-[14.5px]">
                            {typeof item.answer === "string" ? (
                              <p>{item.answer}</p>
                            ) : (
                              item.answer
                            )}
                          </div>
                        </AccordionPrimitive.Content>
                      </AccordionPrimitive.Item>
                    ))}
                  </div>
                </div>
              ))}
            </AccordionPrimitive.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
