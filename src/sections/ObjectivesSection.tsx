import { useRef } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useDragScroll } from "@/hooks/useDragScroll";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/cn";

interface ObjectiveIllustration {
  src: string;
  frameClass: string;
  imgClass: string;
}

interface ObjectiveItem {
  id: string;
  badge: string;
  title: string;
  titleSizeClass: string;
  description: string;
  descriptionWidthClass: string;
  illustration: ObjectiveIllustration;
}

const OBJECTIVES: readonly ObjectiveItem[] = [
  {
    id: "public-service",
    badge: "Fokus 01",
    title: "Public Service",
    titleSizeClass: "text-[22px] lg:text-[25px]",
    description:
      "Menghasilkan prototipe yang membuat layanan publik di Kota Makassar lebih mudah diakses warga.",
    descriptionWidthClass: "max-w-[310px]",
    illustration: {
      src: "/images/objective-public-service.webp",
      frameClass: "left-[9.25%] top-[57.93%] h-[42.07%] w-[82.6%]",
      imgClass: "left-[-15.24%] top-[-41.48%] h-[185.12%] w-[126.47%]",
    },
  },
  {
    id: "e-governance",
    badge: "Fokus 02",
    title: "E-Governance",
    titleSizeClass: "text-[22px]",
    description:
      "Menghasilkan prototipe yang meningkatkan efisiensi birokrasi, transparansi data, dan ketepatan pengambilan keputusan.",
    descriptionWidthClass: "max-w-[345px]",
    illustration: {
      src: "/images/objective-e-governance.webp",
      frameClass: "left-[10.57%] top-[55.73%] h-[44.27%] w-[77.97%]",
      imgClass: "left-[-10.49%] top-[-20.4%] h-[151.74%] w-[154.31%]",
    },
  },
  {
    id: "creative-economy",
    badge: "Fokus 03",
    title: "Creative Economy",
    titleSizeClass: "text-[22px]",
    description:
      "Mendorong platform dan solusi digital yang membantu UMKM, subsektor kreatif, dan pariwisata lokal naik kelas melalui teknologi tepat guna.",
    descriptionWidthClass: "max-w-[380px]",
    illustration: {
      src: "/images/objective-creative-economy.webp",
      frameClass: "left-0 top-[47.8%] h-[52.2%] w-full",
      imgClass: "left-[-43.4%] top-0 h-[193.67%] w-[181.08%]",
    },
  },
];

export function ObjectivesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragScroll = useDragScroll();

  useScrollReveal(sectionRef);

  return (
    <section
      id="objectives"
      ref={sectionRef}
      className="bg-surface pb-10 pt-12 lg:pb-[48px] lg:pt-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <SectionEyebrow data-reveal>Three Objectives</SectionEyebrow>
        <h2
          data-reveal
          className="mt-4 text-[28px] font-bold leading-[1.18] text-ink-charcoal sm:text-[36px] lg:mt-[20px]"
        >
          3 Dampak nyata untuk
          <br />
          Kota Makassar
        </h2>

        <div
          ref={dragScroll.ref}
          onPointerDown={dragScroll.onPointerDown}
          onPointerMove={dragScroll.onPointerMove}
          onPointerUp={dragScroll.onPointerUp}
          onPointerCancel={dragScroll.onPointerCancel}
          tabIndex={0}
          aria-label="Daftar tiga dampak utama Makassar Hackathon 2026 (dapat digeser ke samping)"
          className={cn(
            "objectives-scroller mt-8 flex w-full gap-4 overflow-x-auto pb-2 select-none sm:gap-5 lg:mt-[48px] lg:gap-6",
            dragScroll.isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-mandatory",
          )}
        >
          {OBJECTIVES.map((item) => (
            <article
              key={item.id}
              data-reveal
              className="relative h-[350px] w-[280px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-brand-card px-6 pt-6 text-white sm:h-[385px] sm:w-[390px] sm:px-8 sm:pt-[26px] lg:h-[405px] lg:w-[440px] lg:px-[34px] xl:w-[450px]"
            >
              <div className="relative z-10">
                <span className="inline-flex h-[26px] w-[78px] items-center justify-center rounded-[37px] bg-brand-amber text-[12px] font-medium text-black">
                  {item.badge}
                </span>

                <h3
                  className={cn(
                    "mt-[20px] min-h-[30px] font-bold leading-tight text-white",
                    item.titleSizeClass,
                  )}
                >
                  {item.title}
                </h3>

                <p
                  className={cn(
                    "mt-[10px] text-[14px] font-normal leading-[22px] text-white sm:text-[15px] sm:leading-[23px]",
                    item.descriptionWidthClass,
                  )}
                >
                  {item.description}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  maskImage: 'url("/images/mask-objective-card.svg")',
                  WebkitMaskImage: 'url("/images/mask-objective-card.svg")',
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              >
                <div className="absolute inset-x-0 bottom-0 aspect-square">
                  <div
                    className={cn(
                      "absolute overflow-hidden",
                      item.illustration.frameClass,
                    )}
                  >
                    <img
                      src={item.illustration.src}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className={cn(
                        "pointer-events-none absolute max-w-none",
                        item.illustration.imgClass,
                      )}
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
