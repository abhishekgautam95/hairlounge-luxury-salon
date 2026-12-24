"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, CheckCircle2, Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { LiquidButton } from "./LiquidButton";
import { SalonStatusBadge } from "./SalonStatusBadge";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative mt-24 border-t border-[#E6C48A]/20 bg-[#070A10]/85 pb-24 backdrop-blur-xl md:pb-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C48A]/65 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <div className="mt-4">
              <SalonStatusBadge />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B6C0D2]">
              {siteConfig.brand.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/30 bg-[#E6C48A]/8 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#F3DFBA] transition-colors hover:border-[#E6C48A]/65 hover:bg-[#E6C48A]/16"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{siteConfig.links.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#E5E9F0] transition-colors hover:border-[#E6C48A]/45 hover:text-[#F3DFBA]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#E6C48A]" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E6C48A]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B6C0D2]">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#F3DFBA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gift-cards"
                  className="transition-colors hover:text-[#F3DFBA]"
                >
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="text-[#F3DFBA] transition-colors hover:text-[#E6C48A]"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Branch & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E6C48A]">
              {siteConfig.branch.label}
            </h3>
            <div className="mt-5 space-y-4 text-sm text-[#B6C0D2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C48A]" />
                <p>
                  {siteConfig.branch.addressLine1}
                  <br />
                  {siteConfig.branch.addressLine2}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C48A]" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-[#F3DFBA]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C48A]" />
                <ul className="space-y-1 text-xs leading-relaxed">
                  {siteConfig.branch.hours.map((h) => (
                    <li key={h.days}>
                      <span className="text-[#E5E9F0]">{h.days}:</span> {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Private List Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E6C48A]">
              The Private List
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-[#B6C0D2]">
              Seasonal color lookbooks, bridal booking windows, and quiet priority invitations.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#E6C48A]/40 bg-[#E6C48A]/10 px-4 py-3 text-xs text-[#F3DFBA]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C48A]" />
                <span>Welcome to the Hairlounge Private List.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="hl-input py-2.5 text-sm"
                />
                <LiquidButton type="submit" variant="glass" size="sm" className="w-full">
                  Join the List
                </LiquidButton>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E6C48A]/14 pt-8 text-xs text-[#9AA6BC] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name} — {siteConfig.brand.tagline}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="tracking-[0.06em] text-[#7D8AA0] transition-colors hover:text-[#F3DFBA]"
            >
              Staff Portal
            </Link>
            <p className="hidden tracking-[0.06em] md:block">
              Crafted for dimensional beauty &amp; quiet luxury.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll back to top"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6C48A]/32 bg-white/[0.04] text-[#E6C48A] transition-all hover:-translate-y-0.5 hover:border-[#E6C48A] hover:bg-[#E6C48A]/14 hover:text-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
