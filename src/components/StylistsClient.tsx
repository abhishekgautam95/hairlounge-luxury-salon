"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  Clock,
  Eye,
  Instagram,
  Sparkles,
  X,
} from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { siteConfig } from "@/data/site";
import { stylists, type Stylist } from "@/data/stylists";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { useQuickBook } from "./QuickBookDrawer";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

export function StylistsClient() {
  const { openQuickBook } = useQuickBook();
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);

  useEffect(() => {
    if (!selectedStylist) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStylist(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedStylist]);

  const portfolioItems = useMemo(() => {
    if (!selectedStylist) return [];
    const exact = galleryItems.filter(
      (item) => item.stylistName.toLowerCase() === selectedStylist.name.toLowerCase()
    );
    return exact.length > 0 ? exact : galleryItems.slice(0, 3);
  }, [selectedStylist]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          indexLabel="03"
          eyebrow="Our Stylists"
          title="The Artists Behind the Sanctuary"
          description="Select any artist card to preview their signature portfolio transformations, specialty notes, and next available appointment slot."
        />
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/30 bg-[#E6C48A]/8 px-4 py-2 text-xs text-[#F3DFBA]">
          <Award className="h-4 w-4 text-[#E6C48A]" />
          <span>Certified Master Stylists • 12+ Yrs Avg. Experience</span>
        </div>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {stylists.map((stylist, idx) => (
          <RevealOnScroll key={stylist.id} delay={idx * 80}>
            <GlassCard className="group h-full overflow-hidden p-4 sm:p-5">
              <div className="grid h-full gap-6 sm:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setSelectedStylist(stylist)}
                  aria-label={`Preview ${stylist.name}'s portfolio`}
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] sm:col-span-5"
                >
                  <Image
                    src={stylist.portrait}
                    alt={`${stylist.name} — ${stylist.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 24vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/82 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/78 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F3DFBA] backdrop-blur-md">
                    <Clock className="h-2.5 w-2.5 text-[#E6C48A]" />
                    {stylist.nextAvailable}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F3DFBA] backdrop-blur-md">
                    <Eye className="h-3 w-3 text-[#E6C48A]" />
                    Mini-Portfolio
                  </span>
                </button>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                        {stylist.role}
                      </p>
                      <span className="text-[10px] text-[#9AA6BC]">
                        {stylist.experience}
                      </span>
                    </div>
                    <h2 className="mt-2 font-editorial text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                      {stylist.name}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#B6C0D2]">
                      {stylist.bio}
                    </p>

                    <blockquote className="mt-4 border-l-2 border-[#E6C48A]/60 pl-3.5 font-editorial text-lg italic leading-snug text-[#F3DFBA]/95">
                      “{stylist.quote}”
                    </blockquote>

                    <div className="mt-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9AA6BC]">
                        Specialties
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {stylist.specialties.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full border border-[#E6C48A]/24 bg-[#E6C48A]/8 px-3 py-1 text-[11px] font-medium text-[#F3DFBA]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E6C48A]/14 pt-5">
                    <LiquidButton
                      onClick={() => setSelectedStylist(stylist)}
                      variant="glass"
                      size="sm"
                      className="flex-1"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#E6C48A]" />
                      <span>Portfolio</span>
                    </LiquidButton>
                    <LiquidButton
                      onClick={() =>
                        openQuickBook({
                          stylistId: stylist.id,
                          serviceId: stylist.featuredServiceId,
                        })
                      }
                      variant="gold"
                      size="sm"
                      className="flex-1"
                    >
                      <span>Book Slot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </LiquidButton>
                    <a
                      href={siteConfig.links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${stylist.name}'s work on Instagram`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C48A]/30 bg-white/5 text-[#E6C48A] transition-colors hover:border-[#E6C48A] hover:text-[#F8F5EF]"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>

      {/* Team Philosophy CTA */}
      <RevealOnScroll className="mt-16">
        <GlassCard active tilt={false} className="p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
                <Sparkles className="h-4 w-4" />
                <span>Not Sure Who to Choose?</span>
              </div>
              <h3 className="mt-3 font-editorial text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                Let Our Concierge Pair You With the Ideal Master Stylist.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B6C0D2]">
                Select “Any Available Master Stylist” during online booking and we will match you based on your texture, tone goals, and schedule.
              </p>
            </div>
            <LiquidButton href="/booking" variant="gold" size="lg">
              <span>Book Any Master Stylist</span>
              <ArrowRight className="h-4 w-4" />
            </LiquidButton>
          </div>
        </GlassCard>
      </RevealOnScroll>

      {/* Frosted Stylist Mini-Portfolio Modal */}
      {selectedStylist && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedStylist.name} Portfolio`}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070A10]/86 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setSelectedStylist(null)}
        >
          <div
            className="glass-panel animate-page-enter relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border-[#E6C48A]/38 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStylist(null)}
              aria-label="Close stylist portfolio modal"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/80 text-[#F8F5EF] transition-colors hover:border-[#E6C48A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col gap-6 border-b border-[#E6C48A]/18 pb-6 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E6C48A]/40">
                <Image
                  src={selectedStylist.portrait}
                  alt={selectedStylist.name}
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div className="pr-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                  {selectedStylist.role} • {selectedStylist.experience}
                </p>
                <h2 className="mt-1 font-editorial text-4xl font-medium text-[#F8F5EF]">
                  {selectedStylist.name}
                </h2>
                <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/40 bg-[#E6C48A]/12 px-3.5 py-1 text-xs font-medium text-[#F3DFBA]">
                  <Calendar className="h-3.5 w-3.5 text-[#E6C48A]" />
                  <span>Next Available: {selectedStylist.nextAvailable}</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
                  Signature Transformations ({portfolioItems.length})
                </h3>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1 text-xs text-[#F3DFBA] hover:text-[#E6C48A]"
                >
                  <span>Full Lookbook</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {portfolioItems.map((work) => (
                  <div
                    key={work.id}
                    className="overflow-hidden rounded-2xl border border-[#E6C48A]/20 bg-[#0B0F17]/65"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={work.image}
                        alt={work.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 280px"
                        className="object-cover object-top"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/75 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F3DFBA] backdrop-blur-md">
                        {work.category}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <p className="font-editorial text-lg font-medium text-[#F8F5EF]">
                        {work.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#B6C0D2]">
                        {work.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6C48A]/18 pt-6">
              <p className="font-editorial text-lg italic text-[#F3DFBA]/90">
                “{selectedStylist.quote}”
              </p>
              <div className="flex flex-wrap gap-3">
                <LiquidButton
                  href={`/booking?stylist=${selectedStylist.id}&service=${selectedStylist.featuredServiceId}`}
                  variant="glass"
                  size="sm"
                >
                  Full Booking
                </LiquidButton>
                <LiquidButton
                  onClick={() => {
                    const id = selectedStylist.id;
                    const svc = selectedStylist.featuredServiceId;
                    setSelectedStylist(null);
                    openQuickBook({ stylistId: id, serviceId: svc });
                  }}
                  variant="gold"
                  size="sm"
                >
                  <span>Reserve With {selectedStylist.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </LiquidButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
