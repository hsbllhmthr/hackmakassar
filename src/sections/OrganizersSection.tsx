import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEventHandler } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/cn";

interface OrganizerLogo {
  id: string;
  src: string;
  alt: string;
  roleLabel: string;
  badgeBgClass: string;
  badgeTextClass: string;
  pointerFill: string;
  wrapperClass: string;
  imgClass: string;
  width?: number;
  height?: number;
}

const ORGANIZERS: readonly OrganizerLogo[] = [
  {
    id: "pemkot",
    src: "/images/organizer-pemkot.webp",
    alt: "Pemerintah Kota Makassar",
    roleLabel: "Government & Policy Partner",
    badgeBgClass: "bg-[#005ad9]",
    badgeTextClass: "text-white",
    pointerFill: "#005ad9",
    width: 158,
    height: 198,
    wrapperClass:
      "flex h-[112px] w-[90px] shrink-0 items-center justify-center sm:h-[138px] sm:w-[110px]",
    imgClass: "h-full w-full object-contain",
  },
  {
    id: "gdg",
    src: "/images/organizer-gdg.webp",
    alt: "Google Developer Group Makassar",
    roleLabel: "Tech & Community Partner",
    badgeBgClass: "bg-[#1e8e3e]",
    badgeTextClass: "text-white",
    pointerFill: "#1e8e3e",
    wrapperClass:
      "relative h-[112px] w-[74px] shrink-0 overflow-hidden sm:h-[138px] sm:w-[92px]",
    imgClass:
      "pointer-events-none absolute left-[-16.24%] top-[-5.12%] h-[122.76%] w-[133.26%] max-w-none",
  },
  {
    id: "mch",
    src: "/images/organizer-mch.webp",
    alt: "Makassar Creative Hub",
    roleLabel: "Creative & Venue Partner",
    badgeBgClass: "bg-[#f9ab00]",
    badgeTextClass: "text-[#1e1e1e]",
    pointerFill: "#f9ab00",
    width: 309,
    height: 125,
    wrapperClass:
      "flex h-[72px] w-[178px] shrink-0 items-center justify-center sm:h-[88px] sm:w-[218px]",
    imgClass: "h-full w-full object-contain",
  },
  {
    id: "garuda-spark",
    src: "/images/organizer-garuda-spark.webp",
    alt: "Garuda Spark",
    roleLabel: "Innovation & Incubation Partner",
    badgeBgClass: "bg-[#ea4335]",
    badgeTextClass: "text-white",
    pointerFill: "#ea4335",
    width: 231,
    height: 126,
    wrapperClass:
      "flex h-[74px] w-[136px] shrink-0 items-center justify-center sm:h-[88px] sm:w-[162px]",
    imgClass: "h-full w-full object-contain",
  },
  {
    id: "forum-duta-pemuda",
    src: "/images/organizer-forum-duta-pemuda.png",
    alt: "Forum Duta Pemuda",
    roleLabel: "Youth & Community Partner",
    badgeBgClass: "bg-[#d9480f]",
    badgeTextClass: "text-white",
    pointerFill: "#d9480f",
    width: 280,
    height: 139,
    wrapperClass:
      "flex h-[82px] w-[166px] shrink-0 items-center justify-center sm:h-[100px] sm:w-[202px]",
    imgClass: "h-full w-full object-contain",
  },
];

const ORGANIZER_BY_ID = new Map(ORGANIZERS.map((item) => [item.id, item]));

function LogoSet({
  prefix,
  decorative = false,
}: {
  prefix: string;
  decorative?: boolean;
}) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24"
    >
      {ORGANIZERS.map((org) => (
        <div
          key={`${prefix}-${org.id}`}
          data-partner-id={org.id}
          className={cn(
            org.wrapperClass,
            "[@media(hover:hover)_and_(pointer:fine)]:cursor-none",
          )}
        >
          <img
            src={org.src}
            alt={decorative ? "" : org.alt}
            width={org.width}
            height={org.height}
            draggable={false}
            className={cn(org.imgClass, "pointer-events-none select-none")}
          />
        </div>
      ))}
    </div>
  );
}

export function OrganizersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const pointerPosRef = useRef({ x: 0, y: 0 });
  const isInsideRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const activeIdRef = useRef<string | null>(null);

  const [activePartner, setActivePartner] = useState<OrganizerLogo | null>(
    null,
  );
  const [lastPartner, setLastPartner] = useState<OrganizerLogo>(ORGANIZERS[0]);

  useScrollReveal(sectionRef);

  const syncPartnerUnderCursor = useCallback(() => {
    const { x, y } = pointerPosRef.current;
    const hit = document.elementFromPoint(x, y);
    const partnerEl = hit?.closest<HTMLElement>("[data-partner-id]") ?? null;
    const nextId = partnerEl?.dataset.partnerId ?? null;

    if (nextId !== activeIdRef.current) {
      activeIdRef.current = nextId;
      if (nextId) {
        const found = ORGANIZER_BY_ID.get(nextId) ?? null;
        setActivePartner(found);
        if (found) setLastPartner(found);
      } else {
        setActivePartner(null);
      }
    }
  }, []);

  const stopTrackingLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const startTrackingLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;
    const loop = () => {
      if (!isInsideRef.current) {
        rafIdRef.current = null;
        return;
      }
      syncPartnerUnderCursor();
      rafIdRef.current = requestAnimationFrame(loop);
    };
    rafIdRef.current = requestAnimationFrame(loop);
  }, [syncPartnerUnderCursor]);

  const updateBadgePosition = useCallback((clientX: number, clientY: number) => {
    pointerPosRef.current = { x: clientX, y: clientY };
    if (badgeRef.current) {
      badgeRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
    }
  }, []);

  const handlePointerEnter: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      if (e.pointerType !== "mouse") return;
      isInsideRef.current = true;
      updateBadgePosition(e.clientX, e.clientY);
      syncPartnerUnderCursor();
      startTrackingLoop();
    },
    [startTrackingLoop, syncPartnerUnderCursor, updateBadgePosition],
  );

  const handlePointerMove: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      if (e.pointerType !== "mouse") return;
      if (!isInsideRef.current) {
        isInsideRef.current = true;
        startTrackingLoop();
      }
      updateBadgePosition(e.clientX, e.clientY);
      syncPartnerUnderCursor();
    },
    [startTrackingLoop, syncPartnerUnderCursor, updateBadgePosition],
  );

  const handlePointerLeave: PointerEventHandler<HTMLDivElement> = useCallback(
    () => {
      isInsideRef.current = false;
      activeIdRef.current = null;
      stopTrackingLoop();
      setActivePartner(null);
    },
    [stopTrackingLoop],
  );

  useEffect(() => {
    const onScroll = () => {
      if (isInsideRef.current) {
        syncPartnerUnderCursor();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      stopTrackingLoop();
    };
  }, [stopTrackingLoop, syncPartnerUnderCursor]);

  const displayedPartner = activePartner ?? lastPartner;

  return (
    <section
      id="penyelenggara"
      ref={sectionRef}
      className="bg-surface pb-10 pt-14 lg:pb-[36px] lg:pt-[64px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <SectionEyebrow data-reveal>
          Makassar Hackathon 2026 Diselenggarakan oleh
        </SectionEyebrow>

        <div
          data-reveal
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="logo-marquee-viewport mt-8 sm:mt-10 lg:mt-[44px]"
          aria-label="Logo penyelenggara Makassar Hackathon 2026"
        >
          <div className="logo-marquee-track">
            {/* Paruh pertama (2 set agar lebar > 1200px tanpa celah kosong) */}
            <div className="flex shrink-0 items-center">
              <LogoSet prefix="a1" />
              <LogoSet prefix="a2" decorative />
            </div>

            {/* Paruh kedua identik untuk seamless looping -50% */}
            <div aria-hidden="true" className="flex shrink-0 items-center">
              <LogoSet prefix="b1" decorative />
              <LogoSet prefix="b2" decorative />
            </div>
          </div>
        </div>
      </div>

      {/* Badge cursor ala Figma multiplayer tag */}
      <div
        ref={badgeRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-50 transition-opacity duration-150 will-change-transform",
          activePartner ? "opacity-100" : "opacity-0",
        )}
      >
        <div
          className={cn(
            "relative -translate-x-[1.5px] -translate-y-[1.5px] flex items-start transition-transform duration-150",
            activePartner ? "scale-100" : "scale-95",
          )}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 drop-shadow-sm"
          >
            <path
              d="M1.5 1.5L6.5 15.5L9.2 9.8L15 7.2L1.5 1.5Z"
              fill={displayedPartner.pointerFill}
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          <span
            className={cn(
              "-ml-1 mt-3.5 inline-flex items-center whitespace-nowrap rounded-tl-[4px] rounded-tr-full rounded-br-full rounded-bl-full px-3 py-1 text-[12px] font-semibold tracking-tight shadow-md ring-1 ring-black/10 transition-colors duration-150",
              displayedPartner.badgeBgClass,
              displayedPartner.badgeTextClass,
            )}
          >
            {displayedPartner.roleLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
