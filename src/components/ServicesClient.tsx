"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpDown, Check, Clock, Eye, Search, Sparkles, X } from "lucide-react";
import {
  serviceCategories,
  services,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/services";
import { GlassCard } from "./GlassCard";
import { GlassModal } from "./GlassModal";
import { LiquidButton } from "./LiquidButton";
import { useQuickBook } from "./QuickBookDrawer";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

type SortMode = "featured" | "price-asc" | "price-desc" | "duration-asc";

function parseMinutes(duration: string) {
  const match = duration.match(/\d+/);
  return match ? Number(match[0]) : 999;
}

export function ServicesClient() {
  const { openQuickBook } = useQuickBook();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [detailService, setDetailService] = useState<ServiceItem | null>(null);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = services.filter((service) => {
      const matchCat =
        selectedCategory === "All" || service.category === selectedCategory;
      const matchQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q) ||
        service.highlights.some((h) => h.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceValue - b.priceValue);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceValue - a.priceValue);
    }
    if (sortBy === "duration-asc") {
      return [...list].sort(
        (a, b) => parseMinutes(a.duration) - parseMinutes(b.duration)
      );
    }
    return [...list].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    );
  }, [selectedCategory, query, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="02 • Services & Pricing"
          title="Curated Menu of Rituals"
          description="Transparent starting investments tailored during your private consultation. Select any treatment to deep-link directly into our booking atelier."
        />

        {/* Search Input */}
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E6C48A]" />
          <label htmlFor="service-search" className="sr-only">
            Search salon services
          </label>
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search balayage, keratin, facial, bridal..."
            className="hl-input pl-11 pr-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#B6C0D2] hover:text-[#F8F5EF]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Service categories"
        className="mt-10 flex flex-wrap gap-2.5"
      >
        {serviceCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] ${
                active
                  ? "border border-[#E6C48A] bg-gradient-to-r from-[#F3DFBA] via-[#E6C48A] to-[#C99E5F] text-[#0B0F17] shadow-[0_0_24px_rgba(230,196,138,0.28)]"
                  : "border border-[#E6C48A]/24 bg-[#111827]/65 text-[#D7DCE5] backdrop-blur-md hover:border-[#E6C48A]/55 hover:text-[#F8F5EF]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Result Count & Sort */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#9AA6BC]">
        <div className="flex items-center gap-4">
          <span>
            Showing {filteredServices.length}{" "}
            {filteredServices.length === 1 ? "ritual" : "rituals"}
          </span>
          {(selectedCategory !== "All" || query) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="text-[#E6C48A] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        <label className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/24 bg-[#111827]/70 px-4 py-2 text-[11px] text-[#D7DCE5] backdrop-blur-md">
          <ArrowUpDown className="h-3.5 w-3.5 text-[#E6C48A]" />
          <span className="sr-only">Sort services</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="cursor-pointer bg-transparent text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F3DFBA] focus:outline-none"
          >
            <option value="featured" className="bg-[#0B0F17]">
              Featured First
            </option>
            <option value="price-asc" className="bg-[#0B0F17]">
              Price: Low to High
            </option>
            <option value="price-desc" className="bg-[#0B0F17]">
              Price: High to Low
            </option>
            <option value="duration-asc" className="bg-[#0B0F17]">
              Duration: Shortest
            </option>
          </select>
        </label>
      </div>

      {/* Service Grid */}
      {filteredServices.length === 0 ? (
        <div className="glass-panel mt-10 rounded-3xl p-12 text-center">
          <p className="font-editorial text-3xl text-[#F8F5EF]">
            No matching treatments found.
          </p>
          <p className="mt-2 text-sm text-[#B6C0D2]">
            Try clearing your search or exploring all categories.
          </p>
          <LiquidButton
            variant="gold"
            size="sm"
            className="mt-6"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
          >
            Show All Services
          </LiquidButton>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <RevealOnScroll key={service.id} delay={(idx % 3) * 65}>
            <GlassCard className="group flex h-full flex-col p-3">
              <button
                type="button"
                onClick={() => setDetailService(service)}
                aria-label={`Inspect ${service.name} details`}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-[1.1rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
              >
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/85 via-transparent to-transparent" />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/15 bg-[#0B0F17]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E5E9F0] backdrop-blur-md">
                    {service.category}
                  </span>
                  {service.badge && (
                    <span className="rounded-full border border-[#E6C48A]/50 bg-[#E6C48A]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F3DFBA] backdrop-blur-md">
                      {service.badge}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0F17]/72 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F3DFBA] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                  <Eye className="h-3 w-3 text-[#E6C48A]" />
                  <span>Details</span>
                </div>
                <div className="absolute bottom-3 right-3 rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/80 px-3.5 py-1 text-xs font-semibold text-[#F3DFBA] backdrop-blur-md">
                  {service.price}
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#E6C48A]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{service.duration}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-medium leading-snug text-[#F8F5EF]">
                    <button
                      type="button"
                      onClick={() => setDetailService(service)}
                      className="text-left transition-colors hover:text-[#F3DFBA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
                    >
                      {service.name}
                    </button>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6C0D2] sm:text-sm">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-[#D7DCE5]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#E6C48A]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-2.5 border-t border-[#E6C48A]/14 pt-4">
                  <LiquidButton
                    onClick={() => openQuickBook({ serviceId: service.id })}
                    variant="glass"
                    size="sm"
                    className="flex-1"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
                    <span>Quick Book</span>
                  </LiquidButton>
                  <LiquidButton
                    href={`/booking?service=${service.id}`}
                    variant="gold"
                    size="sm"
                    className="flex-1"
                  >
                    <span>Full Flow</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </LiquidButton>
                </div>
              </div>
            </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      )}

      {/* Consultation Note */}
      <div className="glass-panel mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E6C48A]">
            Bespoke Pricing Notice
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B6C0D2]">
            All pricing reflects starting investments and may be adjusted in your complimentary consultation based on hair density, length, and color history. Replace values anytime inside{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#F3DFBA]">
              src/data/services.ts
            </code>
            .
          </p>
        </div>
        <LiquidButton href="/booking" variant="glass" size="sm">
          Book Consultation
        </LiquidButton>
      </div>

      {/* Service Detail Quick-View Modal (shared GlassModal) */}
      <GlassModal
        open={Boolean(detailService)}
        onClose={() => setDetailService(null)}
        ariaLabel={detailService?.name ?? "Service details"}
        className="grid lg:grid-cols-12"
      >
        {detailService && (
          <>
            <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[440px]">
              <Image
                src={detailService.image}
                alt={detailService.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F3DFBA] backdrop-blur-md">
                  {detailService.category}
                </span>
                <span className="rounded-full border border-[#E6C48A]/50 bg-[#0B0F17]/85 px-4 py-1 text-sm font-semibold text-[#F3DFBA] backdrop-blur-md">
                  {detailService.price}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E6C48A]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{detailService.duration}</span>
                  {detailService.badge && (
                    <>
                      <span className="text-[#E6C48A]/40">•</span>
                      <span className="uppercase tracking-[0.14em]">
                        {detailService.badge}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="mt-3 font-editorial text-3xl font-medium leading-tight text-[#F8F5EF] sm:text-4xl">
                  {detailService.name}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D7DCE5]">
                  {detailService.description}
                </p>

                <div className="mt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
                    Ritual Inclusions
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {detailService.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2.5 rounded-xl border border-[#E6C48A]/18 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#F3DFBA]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#E6C48A]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E6C48A]/18 pt-6">
                <LiquidButton
                  onClick={() => {
                    const id = detailService.id;
                    setDetailService(null);
                    openQuickBook({ serviceId: id });
                  }}
                  variant="glass"
                  size="sm"
                  className="flex-1"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
                  <span>Quick Book</span>
                </LiquidButton>
                <LiquidButton
                  href={`/booking?service=${detailService.id}`}
                  variant="gold"
                  size="sm"
                  className="flex-1"
                >
                  <span>Book This Ritual</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </LiquidButton>
              </div>
            </div>
          </>
        )}
      </GlassModal>
    </div>
  );
}
