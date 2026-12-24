"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Sparkles,
  X,
} from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { siteConfig } from "@/data/site";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { EditorialDivider } from "./EditorialDivider";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

export function GalleryClient() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activePairIdx, setActivePairIdx] = useState(0);

  const beforeAfterItems = useMemo(
    () => galleryItems.filter((item) => item.category === "Before & After"),
    []
  );
  const currentPair = beforeAfterItems[activePairIdx] ?? beforeAfterItems[0];

  const filtered = useMemo(() => {
    if (category === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === category);
  }, [category]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered.length]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow={`05 • Lookbook • ${siteConfig.links.instagramHandle}`}
          title="The Editorial Gallery"
          description="Hand-painted color, architectural bobs, quiet salon corners, and private bridal mornings. Tap any frame to inspect details or jump straight to Instagram."
        />
        <LiquidButton
          href={siteConfig.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          variant="gold"
          size="sm"
        >
          <Instagram className="h-3.5 w-3.5" />
          <span>Follow {siteConfig.links.instagramHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </LiquidButton>
      </div>

      {/* Interactive Before & After Spotlight */}
      {currentPair && (
        <section className="mt-12">
          <GlassCard active tilt={false} className="overflow-hidden p-5 sm:p-7">
            <div className="grid items-center gap-7 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3DFBA]">
                  <Sparkles className="h-3 w-3 text-[#E6C48A]" />
                  <span>Interactive Comparison</span>
                </div>
                <h2 className="mt-4 font-editorial text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                  {currentPair.title}
                </h2>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#E6C48A]">
                  By {currentPair.stylistName}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#B6C0D2]">
                  {currentPair.caption}
                </p>
                {currentPair.beforeAfterNote && (
                  <p className="mt-4 rounded-xl border border-[#E6C48A]/28 bg-[#E6C48A]/8 px-3.5 py-2.5 text-xs text-[#F3DFBA]">
                    {currentPair.beforeAfterNote}
                  </p>
                )}

                {beforeAfterItems.length > 1 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {beforeAfterItems.map((pair, idx) => (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => setActivePairIdx(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
                          idx === activePairIdx
                            ? "border border-[#E6C48A] bg-[#E6C48A]/20 text-[#F3DFBA]"
                            : "border border-white/15 bg-white/5 text-[#B6C0D2] hover:border-[#E6C48A]/45"
                        }`}
                      >
                        Look 0{idx + 1}
                      </button>
                    ))}
                  </div>
                )}

                {currentPair.serviceId && (
                  <LiquidButton
                    href={`/booking?service=${currentPair.serviceId}`}
                    variant="gold"
                    size="sm"
                    className="mt-6"
                  >
                    <span>Book This Transformation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </LiquidButton>
                )}
              </div>

              <div className="lg:col-span-8">
                <BeforeAfterSlider
                  key={currentPair.id}
                  afterImage={currentPair.image}
                  beforeImage={currentPair.beforeImage}
                  beforeFilter={currentPair.beforeFilter}
                  alt={currentPair.title}
                  beforeLabel={currentPair.beforeLabel ?? "Before"}
                  afterLabel={currentPair.afterLabel ?? "After"}
                />
              </div>
            </div>
          </GlassCard>
        </section>
      )}

      <EditorialDivider indexLabel="LOOKBOOK" className="my-12 px-0 sm:px-0" />

      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="flex flex-wrap gap-2.5"
      >
        {galleryCategories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] ${
                active
                  ? "border border-[#E6C48A] bg-gradient-to-r from-[#F3DFBA] via-[#E6C48A] to-[#C99E5F] text-[#0B0F17] shadow-[0_0_24px_rgba(230,196,138,0.28)]"
                  : "border border-[#E6C48A]/24 bg-[#111827]/65 text-[#D7DCE5] backdrop-blur-md hover:border-[#E6C48A]/55 hover:text-[#F8F5EF]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Masonry-Style Responsive Grid */}
      <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {filtered.map((item, idx) => (
          <RevealOnScroll
            key={item.id}
            delay={(idx % 3) * 65}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group block w-full rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C48A]"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <GlassCard className="p-2.5">
                <div
                  className={`relative w-full overflow-hidden rounded-[1.15rem] ${
                    item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/90 via-[#0B0F17]/15 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#E6C48A]/40 bg-[#0B0F17]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F3DFBA] backdrop-blur-md">
                    {item.category}
                  </span>
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-editorial text-2xl font-medium text-[#F8F5EF]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-[#D7DCE5]">
                      {item.stylistName}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </button>
          </RevealOnScroll>
        ))}
      </div>

      {/* Config note */}
      <div className="glass-panel mt-14 rounded-2xl p-6 text-center text-xs text-[#B6C0D2]">
        Powered by{" "}
        <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3DFBA]">
          src/data/gallery.ts
        </code>{" "}
        — swap image URLs, captions, and Instagram post permalinks anytime without touching UI code.
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070A10]/88 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="glass-panel relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border-[#E6C48A]/35 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/80 text-[#F8F5EF] backdrop-blur-md hover:border-[#E6C48A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative min-h-[320px] bg-[#070A10] lg:col-span-7 lg:min-h-[520px]">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-top"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label="Previous look"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/75 text-[#F8F5EF] backdrop-blur-md hover:border-[#E6C48A]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filtered.length)
                    }
                    aria-label="Next look"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/75 text-[#F8F5EF] backdrop-blur-md hover:border-[#E6C48A]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3DFBA]">
                  <Sparkles className="h-3 w-3 text-[#E6C48A]" />
                  <span>{activeItem.category}</span>
                </div>
                <h2 className="mt-4 font-editorial text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                  {activeItem.title}
                </h2>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#E6C48A]">
                  Artist: {activeItem.stylistName}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-[#D7DCE5]">
                  {activeItem.caption}
                </p>
                {activeItem.beforeAfterNote && (
                  <div className="mt-5 rounded-xl border border-[#E6C48A]/30 bg-[#E6C48A]/8 p-3.5 text-xs text-[#F3DFBA]">
                    {activeItem.beforeAfterNote}
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-3 border-t border-[#E6C48A]/16 pt-6">
                {activeItem.serviceId && (
                  <LiquidButton
                    href={`/booking?service=${activeItem.serviceId}`}
                    variant="gold"
                    size="sm"
                    className="w-full"
                  >
                    <span>Book This Look</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </LiquidButton>
                )}
                <LiquidButton
                  href={activeItem.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="glass"
                  size="sm"
                  className="w-full"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>View on {siteConfig.links.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </LiquidButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
