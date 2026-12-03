import { useRef } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 pb-10 pt-14 text-white sm:pt-16 lg:pb-[56px] lg:pt-[84px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <SectionEyebrow data-reveal tone="on-blue">
          About Makassar Hackathon 2026
        </SectionEyebrow>

        <div className="mt-8 grid gap-8 lg:mt-[42px] lg:grid-cols-12 lg:items-center lg:gap-10">
          <div
            data-reveal
            className="flex items-center gap-3.5 sm:gap-5 lg:col-span-6"
          >
            <img
              src="/images/brace-left.png"
              alt=""
              width={76}
              height={186}
              loading="lazy"
              aria-hidden="true"
              className="h-[104px] w-auto shrink-0 sm:h-[144px]"
            />

            <h2 className="text-[22px] font-bold leading-[1.22] text-white sm:text-[28px]">
              Collaboration to
              <br />
              answer the city&apos;s
              <br />
              challenges.
            </h2>

            <img
              src="/images/brace-left.png"
              alt=""
              width={76}
              height={186}
              loading="lazy"
              aria-hidden="true"
              className="h-[104px] w-auto shrink-0 rotate-180 sm:h-[144px]"
            />
          </div>

          <p
            data-reveal
            className="text-[14px] font-normal leading-[25px] text-white sm:text-[15px] sm:leading-[26px] lg:col-span-6 lg:pl-2"
          >
            Makassar Hackathon mengajak talenta teknologi, desain, dan bisnis
            merancang solusi digital bagi kebutuhan Makassar. Lebih dari sekadar
            lomba coding, program ini menjadi ruang ko-kreasi untuk melahirkan
            prototipe yang berjalan dengan memanfaatkan AI, Cloud Computing, dan
            Open Data, demi persoalan nyata warga, pelaku usaha, dan pemerintah
            kota.
          </p>
        </div>
      </div>
    </section>
  );
}
