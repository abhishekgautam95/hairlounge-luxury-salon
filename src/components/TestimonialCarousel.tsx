"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, ShieldCheck, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { GlassCard } from "./GlassCard";
import { SectionHeader } from "./SectionHeader";

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = testimonials[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Client Voices"
          title="Reflected by Our Guests"
          description="Verified impressions from returning clients, brides, and editorial regulars inside our sanctuary."
        />

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C48A]/30 bg-[#111827]/70 text-[#F3DFBA] backdrop-blur-md transition-all hover:border-[#E6C48A] hover:bg-[#E6C48A]/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C48A]/30 bg-[#111827]/70 text-[#F3DFBA] backdrop-blur-md transition-all hover:border-[#E6C48A] hover:bg-[#E6C48A]/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Featured Active Glass Card */}
        <div className="lg:col-span-8">
          <GlassCard
            active
            tilt={false}
            className="relative flex min-h-[300px] flex-col justify-between p-7 sm:p-10"
          >
            <Quote
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-7 h-16 w-16 text-[#E6C48A]/12"
            />

            <div key={current.id} className="animate-page-enter relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-[#E6C48A]">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#E6C48A]" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C48A]/32 bg-[#E6C48A]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F3DFBA]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E6C48A]" />
                  Verified Review
                </span>
              </div>

              <blockquote className="mt-6 font-editorial text-2xl font-normal italic leading-[1.4] text-[#F8F5EF] sm:text-3xl">
                “{current.quote}”
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#E6C48A]/16 pt-6">
              <div>
                <p className="font-editorial text-2xl font-medium text-[#F3DFBA]">
                  {current.clientName}
                </p>
                <p className="mt-0.5 text-xs text-[#B6C0D2]">
                  {current.clientMeta} • {current.date}
                </p>
              </div>
              <span className="rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/65 px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#F3DFBA]">
                {current.treatment}
              </span>
            </div>
          </GlassCard>
        </div>

        {/* Review Selector Rail */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-4">
          {testimonials.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`rounded-2xl border p-4 text-left backdrop-blur-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] ${
                  isActive
                    ? "border-[#E6C48A]/65 bg-[#E6C48A]/12 shadow-[0_0_24px_rgba(230,196,138,0.16)]"
                    : "border-white/10 bg-[#111827]/55 hover:border-[#E6C48A]/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-lg font-medium text-[#F8F5EF]">
                    {item.clientName}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E6C48A]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-[#B6C0D2]">
                  {item.treatment}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {testimonials.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View review ${idx + 1} by ${item.clientName}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isActive
                  ? "w-8 bg-[#E6C48A]"
                  : "w-2 bg-[#E6C48A]/30 hover:bg-[#E6C48A]/60"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
