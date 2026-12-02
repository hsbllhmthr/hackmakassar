import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Ketentuan Peserta", href: "#ketentuan-peserta" },
  { label: "Tema", href: "#tema" },
  { label: "Timeline", href: "#timeline" },
  { label: "FAQ", href: "#faq" },
] as const;

const SHOW_AT_TOP_Y = 80;
const DIRECTION_THRESHOLD_PX = 8;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const lastAnchorYRef = useRef(0);
  const isHiddenRef = useRef(false);

  useEffect(() => {
    lastAnchorYRef.current = Math.max(0, window.scrollY);
    setIsScrolled(lastAnchorYRef.current > 36);

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setIsScrolled(currentY > 36);

      if (currentY <= SHOW_AT_TOP_Y) {
        lastAnchorYRef.current = currentY;
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          setIsHidden(false);
        }
        return;
      }

      const delta = currentY - lastAnchorYRef.current;

      if (delta > 0) {
        if (isHiddenRef.current) {
          lastAnchorYRef.current = currentY;
        } else if (delta >= DIRECTION_THRESHOLD_PX) {
          isHiddenRef.current = true;
          lastAnchorYRef.current = currentY;
          setIsHidden(true);
        }
      } else if (delta < 0) {
        if (!isHiddenRef.current) {
          lastAnchorYRef.current = currentY;
        } else if (delta <= -DIRECTION_THRESHOLD_PX) {
          isHiddenRef.current = false;
          lastAnchorYRef.current = currentY;
          setIsHidden(false);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLightHeader = isScrolled || mobileMenuOpen;
  const shouldHideHeader = isHidden && !mobileMenuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[translate,transform,opacity,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[translate,opacity] focus-within:pointer-events-auto focus-within:translate-y-0 focus-within:opacity-100 motion-reduce:transition-none",
        shouldHideHeader
          ? "pointer-events-none -translate-y-full opacity-0"
          : "pointer-events-auto translate-y-0 opacity-100",
        isLightHeader
          ? "border-border/80 bg-white/95 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-md"
          : "border-transparent bg-transparent shadow-none",
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:h-[76px] xl:px-0">
        <Link
          to="/"
          aria-label="Makassar Hackathon 2026 — Beranda"
          className="flex items-center gap-3.5 sm:gap-5"
        >
          <span className="relative block h-[14px] sm:h-[16px]">
            <img
              src="/images/logo-devfest.webp"
              alt="DevFest Makassar 2026"
              width={164}
              height={19}
              className={cn(
                "h-full w-auto object-contain transition-opacity duration-200",
                isLightHeader ? "opacity-0" : "opacity-100",
              )}
            />
            <img
              src="/images/logo-devfest-color.webp"
              alt=""
              aria-hidden="true"
              width={164}
              height={19}
              className={cn(
                "pointer-events-none absolute inset-0 h-full w-auto object-contain transition-opacity duration-200",
                isLightHeader ? "opacity-100" : "opacity-0",
              )}
            />
          </span>

          <span className="relative block h-[24px] -translate-y-0.5 sm:h-[28px]">
            <img
              src="/images/logo-lontara.webp"
              alt="Lontara"
              width={125}
              height={35}
              className={cn(
                "h-full w-auto object-contain transition-opacity duration-200",
                isLightHeader ? "opacity-0" : "opacity-100",
              )}
            />
            <img
              src="/images/logo-lontara-color.webp"
              alt=""
              aria-hidden="true"
              width={125}
              height={35}
              className={cn(
                "pointer-events-none absolute inset-0 h-full w-auto object-contain transition-opacity duration-200",
                isLightHeader ? "opacity-100" : "opacity-0",
              )}
            />
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "text-[13px] font-medium transition-colors duration-200",
                isLightHeader
                  ? "text-ink-charcoal hover:text-brand-blue"
                  : "text-white hover:opacity-80",
              )}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#daftar"
            className="inline-flex h-[32px] w-[84px] items-center justify-center rounded-full border border-black bg-brand-amber text-[13px] font-semibold text-ink-button transition-transform hover:brightness-95 active:scale-[0.98]"
          >
            Daftar
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={
            mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
          }
          className={cn(
            "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors lg:hidden",
            isLightHeader
              ? "text-ink-charcoal hover:bg-surface-subtle"
              : "text-white hover:bg-white/15",
          )}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="border-t border-border bg-white px-5 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-charcoal transition-colors hover:bg-surface-subtle"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 px-3">
            <a
              href="#daftar"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center rounded-full border border-black bg-brand-amber text-sm font-semibold text-ink-button transition-transform hover:brightness-95"
            >
              Daftar
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
