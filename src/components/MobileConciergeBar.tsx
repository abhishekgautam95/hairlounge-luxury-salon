"use client";

import { Calendar, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useQuickBook } from "./QuickBookDrawer";

export function MobileConciergeBar() {
  const { openQuickBook } = useQuickBook();

  return (
    <div
      aria-label="Mobile concierge actions"
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="nav-glass flex items-center gap-1.5 rounded-full p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.72),0_0_24px_rgba(230,196,138,0.12)]">
        <a
          href={siteConfig.contact.phoneHref}
          aria-label="Call HAIRLOUNGE"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F8F5EF] transition-colors active:bg-[#E6C48A]/18"
        >
          <Phone className="h-3.5 w-3.5 text-[#E6C48A]" />
          <span>Call</span>
        </a>
        <a
          href={siteConfig.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F8F5EF] transition-colors active:bg-[#E6C48A]/18"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#E6C48A]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openQuickBook()}
          className="btn-liquid-gold flex-[1.35] px-4 py-2.5 text-[11px]"
        >
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Now</span>
          </span>
        </button>
      </div>
    </div>
  );
}
