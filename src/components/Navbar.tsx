"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { LiquidButton } from "./LiquidButton";
import { useQuickBook } from "./QuickBookDrawer";

export function Navbar() {
  const pathname = usePathname();
  const { openQuickBook } = useQuickBook();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navGroupRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const isLinkActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)),
    [pathname]
  );

  const measureActivePill = useCallback(() => {
    const container = navGroupRef.current;
    if (!container) return;
    const activeLink = siteConfig.navLinks.find((l) => isLinkActive(l.href));
    if (!activeLink) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const el = linkRefs.current[activeLink.href];
    if (!el) return;
    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setPillStyle({
      left: elRect.left - containerRect.left,
      width: elRect.width,
      opacity: 1,
    });
  }, [isLinkActive]);

  useLayoutEffect(() => {
    measureActivePill();
  }, [measureActivePill, pathname]);

  useEffect(() => {
    window.addEventListener("resize", measureActivePill);
    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureActivePill();
      });
    }
    const ro =
      typeof ResizeObserver !== "undefined" && navGroupRef.current
        ? new ResizeObserver(() => measureActivePill())
        : null;
    if (ro && navGroupRef.current) ro.observe(navGroupRef.current);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", measureActivePill);
      ro?.disconnect();
    };
  }, [measureActivePill]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary Navigation"
          className={`nav-glass mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:rounded-full sm:px-6 sm:py-3 ${
            scrolled
              ? "border-[#E6C48A]/32 bg-[#0B0F17]/90 shadow-[0_20px_54px_rgba(0,0,0,0.62)]"
              : ""
          }`}
        >
          <BrandLogo />

          <div ref={navGroupRef} className="relative hidden items-center gap-1 lg:flex">
            {/* Sliding Active Pill (smooth layoutId-style glide) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 rounded-full border border-[#E6C48A]/36 bg-gradient-to-b from-[#E6C48A]/18 to-[#E6C48A]/7 shadow-[0_0_20px_rgba(230,196,138,0.16),inset_0_1px_0_rgba(255,248,232,0.28)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.opacity,
              }}
            />

            {siteConfig.navLinks.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  ref={(el) => {
                    linkRefs.current[link.href] = el;
                  }}
                  className={`nav-link-neon relative z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] ${
                    isActive
                      ? "is-active text-[#F3DFBA]"
                      : "text-[#D7DCE5]/85 hover:text-[#F8F5EF]"
                  }`}
                >
                  {isActive && (
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E6C48A] opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F3DFBA] shadow-[0_0_8px_rgba(230,196,138,0.9)]" />
                    </span>
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={siteConfig.contact.phoneHref}
              className="hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.05em] text-[#D7DCE5]/85 transition-colors hover:text-[#F3DFBA] xl:inline-flex"
              aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#E6C48A]" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow HAIRLOUNGE on Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C48A]/25 bg-white/5 text-[#E6C48A] transition-all hover:border-[#E6C48A]/65 hover:bg-[#E6C48A]/10 hover:text-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <LiquidButton
              onClick={() => openQuickBook()}
              variant="gold"
              size="sm"
            >
              Book Appointment
            </LiquidButton>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow HAIRLOUNGE on Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C48A]/25 bg-white/5 text-[#E6C48A]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C48A]/30 bg-white/5 text-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Frosted Glass Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-[70] transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          className="absolute inset-0 bg-[#070A10]/75 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute inset-y-0 right-0 flex w-[84%] max-w-sm flex-col border-l border-[#E6C48A]/25 bg-[#0B0F17]/92 p-6 shadow-2xl backdrop-blur-2xl transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E6C48A]/18 pb-5">
            <BrandLogo compact />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C48A]/28 bg-white/5 text-[#F8F5EF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 flex flex-1 flex-col gap-2">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium tracking-[0.06em] transition-colors ${
                    isActive
                      ? "border border-[#E6C48A]/38 bg-[#E6C48A]/12 text-[#F3DFBA]"
                      : "text-[#D7DCE5] hover:bg-white/5 hover:text-[#F8F5EF]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E6C48A]/50" />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 space-y-4 border-t border-[#E6C48A]/18 pt-6">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-3 text-sm text-[#D7DCE5]"
            >
              <Phone className="h-4 w-4 text-[#E6C48A]" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#D7DCE5]"
            >
              <Instagram className="h-4 w-4 text-[#E6C48A]" />
              <span>{siteConfig.links.instagramHandle}</span>
            </a>
            <LiquidButton
              onClick={() => {
                setDrawerOpen(false);
                openQuickBook();
              }}
              variant="gold"
              size="md"
              className="w-full"
            >
              Book Appointment
            </LiquidButton>
          </div>
        </aside>
      </div>
    </>
  );
}
