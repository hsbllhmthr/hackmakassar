import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ScrollRevealOptions {
  selector?: string;
  y?: number;
  duration?: number;
  stagger?: number;
}

/**
 * Hook GSAP untuk transisi masuk elemen saat terlihat di viewport.
 * Menghormati preferensi aksesibilitas prefers-reduced-motion.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  options: ScrollRevealOptions = {},
): void {
  const {
    selector = "[data-reveal]",
    y = 20,
    duration = 0.55,
    stagger = 0.08,
  } = options;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = gsap.utils.toArray<HTMLElement>(selector);
        if (targets.length === 0) return;

        gsap.from(targets, {
          opacity: 0,
          y,
          duration,
          stagger,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scope.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
