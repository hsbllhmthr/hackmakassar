import { useRef } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useDragScroll } from "@/hooks/useDragScroll";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/cn";

interface CoCreationStage {
  id: string;
  stepNumber: string;
  badge: string;
  title: string;
  description: string;
  descriptionWidthClass: string;
}

const CO_CREATION_STAGES: readonly CoCreationStage[] = [
  {
    id: "propose",
    stepNumber: "01",
    badge: "Tahap 01",
    title: "Propose",
    description: "Susun proposal ide dan rancangan sistem.",
    descriptionWidthClass: "max-w-[180px]",
  },
  {
    id: "build",
    stepNumber: "02",
    badge: "Tahap 02",
    title: "Build",
    description: "Kembangkan solusi menjadi prototipe bersama mentor.",
    descriptionWidthClass: "max-w-[210px]",
  },
  {
    id: "demo",
    stepNumber: "03",
    badge: "Tahap 03",
    title: "Demo",
    description: "Demokan prototipe yang berjalan di hadapan dewan juri.",
    descriptionWidthClass: "max-w-[235px]",
  },
];

export function CoCreationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragScroll = useDragScroll();

  useScrollReveal(sectionRef);

  return (
    <section
      id="alur"
      ref={sectionRef}
      className="bg-surface pb-12 pt-10 lg:pb-[64px] lg:pt-[36px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <SectionEyebrow data-reveal>Alur Ko-Kreasi</SectionEyebrow>

        <div className="mt-4 grid gap-6 lg:mt-[20px] lg:grid-cols-12 lg:items-center">
          <h2
            data-reveal
            className="text-[28px] font-bold leading-[1.18] text-ink-charcoal sm:text-[36px] lg:col-span-6"
          >
            Turn Ideas into
            <br />
            Prototypes.
          </h2>

          <p
            data-reveal
            className="max-w-[430px] text-[14px] font-medium leading-[24px] text-ink-charcoal text-pretty sm:text-[15px] sm:leading-[25px] lg:col-span-6 lg:justify-self-end lg:text-right"
          >
            Peserta menyusun proposal dan rancangan sistem, kemudian peserta
            mengembangkan solusi menjadi prototipe yang dapat didemokan.
          </p>
        </div>

        <div
          ref={dragScroll.ref}
          onPointerDown={dragScroll.onPointerDown}
          onPointerMove={dragScroll.onPointerMove}
          onPointerUp={dragScroll.onPointerUp}
          onPointerCancel={dragScroll.onPointerCancel}
          tabIndex={0}
          aria-label="Daftar tahapan alur ko-kreasi Makassar Hackathon 2026 (dapat digeser ke samping)"
          className={cn(
            "objectives-scroller mt-8 flex w-full gap-4 overflow-x-auto pb-2 select-none sm:gap-5 lg:mt-[48px] lg:gap-6",
            dragScroll.isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-mandatory",
          )}
        >
          {CO_CREATION_STAGES.map((stage) => (
            <article
              key={stage.id}
              data-reveal
              className="flex h-[204px] w-[280px] shrink-0 snap-start flex-col rounded-[22px] border border-white bg-surface-card px-6 pb-6 pt-6 sm:w-[390px] sm:px-9 sm:pt-[26px] lg:w-[440px] lg:px-[40px] xl:w-[450px]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[25px] font-semibold leading-[32px] text-brand-card">
                  {stage.stepNumber}
                </span>
                <span className="inline-flex h-[26px] w-[78px] items-center justify-center rounded-[37px] border border-brand-card text-[12px] font-medium text-brand-card">
                  {stage.badge}
                </span>
              </div>

              <h3 className="mt-[20px] text-[22px] font-bold leading-[28px] text-ink-charcoal lg:text-[25px]">
                {stage.title}
              </h3>

              <p
                className={cn(
                  "mt-[8px] text-[14px] font-medium leading-[22px] text-ink-charcoal sm:text-[15px] sm:leading-[23px]",
                  stage.descriptionWidthClass,
                )}
              >
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
