"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Clock,
  Instagram,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { signatureShowcaseItems } from "@/data/services";
import { stylists } from "@/data/stylists";
import { galleryItems } from "@/data/gallery";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { EditorialDivider } from "./EditorialDivider";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { PressMarquee } from "./PressMarquee";
import { RevealOnScroll } from "./RevealOnScroll";
import { RitualQuiz } from "./RitualQuiz";
import { SectionHeader } from "./SectionHeader";
import { TestimonialCarousel } from "./TestimonialCarousel";

export function HomeClient() {
  const [activeSigId, setActiveSigId] = useState(signatureShowcaseItems[0].id);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const activeShowcase =
    signatureShowcaseItems.find((item) => item.id === activeSigId) ??
    signatureShowcaseItems[0];

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handleHeroMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const teaserGallery = galleryItems.slice(0, 6);
  const featuredBeforeAfter =
    galleryItems.find((item) => item.category === "Before & After") ??
    galleryItems[4];

  return (
    <div className="overflow-x-clip">
      {/* 01 | Asymmetric 2-Column 3D Parallax Hero */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:pb-28 lg:pt-40"
      >
        {/* Ambient radial champagne glow behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-0 h-[560px] w-[560px] rounded-full bg-[#E6C48A]/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-10%] top-40 h-[420px] w-[420px] rounded-full bg-[#C99E5F]/8 blur-[110px]"
        />

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6C48A]/32 bg-[#E6C48A]/8 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F3DFBA]">
                {siteConfig.brand.heroEyebrow}
              </span>
            </div>

            <h1 className="mt-7 font-editorial text-5xl font-medium leading-[1.03] tracking-tight text-[#F8F5EF] sm:text-6xl xl:text-[4.65rem]">
              Where Artistry Meets{" "}
              <span className="text-champagne-gradient italic">
                Your Dimension.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B6C0D2] sm:text-lg">
              {siteConfig.brand.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <LiquidButton href="/booking" variant="gold" size="lg">
                <span>Book Your Session</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>
              <LiquidButton href="/services" variant="glass" size="lg">
                Explore Services &amp; Pricing
              </LiquidButton>
            </div>

            {/* Rating Pill */}
            <div className="mt-10 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[#E6C48A]/25 bg-[#111827]/70 px-4 py-3 backdrop-blur-xl sm:rounded-full sm:px-5">
              <div className="flex items-center gap-1 text-[#E6C48A]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#E6C48A]" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#F8F5EF]">
                {siteConfig.brand.ratingBadge.score}
              </span>
              <span className="text-xs text-[#B6C0D2]">
                ({siteConfig.brand.ratingBadge.reviews})
              </span>
              <span className="hidden h-3 w-px bg-[#E6C48A]/30 sm:inline-block" />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3DFBA]">
                <Award className="h-3.5 w-3.5 text-[#E6C48A]" />
                {siteConfig.brand.ratingBadge.award}
              </span>
            </div>
          </div>

          {/* Right Column: Layered Glass Showcase Frame */}
          <div className="relative lg:col-span-6">
            <div
              className="relative mx-auto max-w-lg lg:max-w-none"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `perspective(1200px) rotateY(${(parallax.x * 5).toFixed(2)}deg) rotateX(${(-parallax.y * 4).toFixed(2)}deg)`,
                      transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }
              }
            >
              {/* Decorative floating champagne hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 hidden rounded-[2.25rem] border border-[#E6C48A]/22 sm:block"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(${(parallax.x * -14).toFixed(1)}px, ${(parallax.y * -10).toFixed(1)}px, 0)`,
                        transition: "transform 340ms ease-out",
                      }
                }
              />

              {/* Main Portrait Glass Frame */}
              <div className="glass-card-3d relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] p-2.5 sm:aspect-[4/4.6]">
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/hero-portrait.jpg"
                    alt="Dimensional honey-champagne balayage waves styled at HAIRLOUNGE"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-transparent to-[#0B0F17]/15" />

                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                        Editorial Look 01
                      </p>
                      <p className="mt-1 font-editorial text-2xl font-medium text-[#F8F5EF]">
                        Honey Champagne Balayage
                      </p>
                    </div>
                    <Link
                      href="/booking?service=signature-balayage"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/65 text-[#F3DFBA] backdrop-blur-md transition-transform hover:scale-105 hover:border-[#E6C48A]"
                      aria-label="Book Honey Champagne Balayage"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Inset Card 1: Salon Interior */}
              <div
                className="animate-float-slow glass-panel absolute -left-3 top-8 z-20 hidden w-48 overflow-hidden rounded-2xl p-1.5 sm:block lg:-left-10"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(${(parallax.x * 20).toFixed(1)}px, ${(parallax.y * 16).toFixed(1)}px, 0)`,
                      }
                }
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/salon-interior.jpg"
                    alt="HAIRLOUNGE obsidian and champagne-gold sanctuary interior"
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-2 py-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F3DFBA]">
                    The Sanctuary
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E6C48A]" />
                </div>
              </div>

              {/* Floating Inset Card 2: Foil Coloring Craft */}
              <div
                className="animate-float-alt glass-panel absolute -bottom-6 right-2 z-20 w-52 overflow-hidden rounded-2xl p-1.5 sm:-right-6 sm:w-56"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(${(parallax.x * -18).toFixed(1)}px, ${(parallax.y * -14).toFixed(1)}px, 0)`,
                      }
                }
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/balayage-process.jpg"
                    alt="Master colorist hand-painting champagne balayage foils"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-2 py-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F3DFBA]">
                      Color Alchemy
                    </p>
                    <p className="text-[10px] text-[#B6C0D2]">
                      Hand-painted dimension
                    </p>
                  </div>
                  <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
                </div>
              </div>

              {/* Subtle Gold Corner Accent Dot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 top-14 hidden h-3 w-3 rounded-full bg-[#E6C48A] shadow-[0_0_24px_rgba(230,196,138,0.9)] sm:block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Press & Partner Houses Marquee */}
      <PressMarquee />

      {/* Metrics Strip */}
      <section className="border-b border-[#E6C48A]/16 bg-[#070A10]/45 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:px-8 lg:grid-cols-4">
          {siteConfig.metrics.map((m, idx) => (
            <RevealOnScroll key={m.label} delay={idx * 70}>
              <div className="text-center lg:text-left">
                <p className="font-editorial text-4xl font-medium text-champagne-gradient sm:text-5xl">
                  {m.value}
                </p>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B6C0D2]">
                  {m.label}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <EditorialDivider indexLabel="01 / RITUALS" className="pt-20" />

      {/* 02 | 4-Card Interactive Signature Services Switcher */}
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              indexLabel="01"
              eyebrow="Signature Menu"
              title="Four Pillars of Modern Luxury"
              description="Select a discipline below to preview our editorial ritual, inclusions, and direct pre-filled appointment link."
            />
            <LiquidButton href="/services" variant="glass" size="sm">
              <span>View Full Menu</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </LiquidButton>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* 4 Switcher Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {signatureShowcaseItems.map((item) => {
              const isActive = item.id === activeShowcase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSigId(item.id)}
                  aria-pressed={isActive}
                  className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C48A] rounded-3xl"
                >
                  <GlassCard
                    active={isActive}
                    tilt={true}
                    maxTilt={3.5}
                    className="p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E6C48A]">
                          {item.eyebrow}
                        </p>
                        <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F8F5EF]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#B6C0D2]">
                          {item.duration} •{" "}
                          <span className="text-[#F3DFBA]">{item.priceHint}</span>
                        </p>
                      </div>
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isActive
                            ? "border-[#E6C48A] bg-[#E6C48A] text-[#0B0F17]"
                            : "border-[#E6C48A]/25 bg-white/5 text-[#E6C48A]"
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </GlassCard>
                </button>
              );
            })}
          </div>

          {/* Active Preview Panel */}
          <div className="lg:col-span-7">
            <GlassCard active tilt={false} className="flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={activeShowcase.image}
                  alt={activeShowcase.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/25 to-transparent" />
                <div className="absolute left-6 top-6 rounded-full border border-[#E6C48A]/40 bg-[#0B0F17]/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3DFBA] backdrop-blur-md">
                  {activeShowcase.eyebrow}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-editorial text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                      {activeShowcase.title}
                    </h3>
                    <span className="rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-4 py-1.5 text-xs font-semibold text-[#F3DFBA]">
                      {activeShowcase.priceHint}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#B6C0D2] sm:text-base">
                    {activeShowcase.summary}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                    {activeShowcase.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 rounded-xl border border-[#E6C48A]/18 bg-white/[0.03] px-3 py-2.5 text-xs text-[#E5E9F0]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#E6C48A]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6C48A]/16 pt-6">
                  <div className="inline-flex items-center gap-2 text-xs text-[#B6C0D2]">
                    <Clock className="h-4 w-4 text-[#E6C48A]" />
                    <span>{activeShowcase.duration}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <LiquidButton
                      href={`/booking?service=${activeShowcase.serviceId}`}
                      variant="gold"
                      size="sm"
                    >
                      Book This Ritual
                    </LiquidButton>
                    <LiquidButton href="/services" variant="glass" size="sm">
                      All Pricing
                    </LiquidButton>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <EditorialDivider indexLabel="02 / ARTISTRY" className="pt-4" />

      {/* 03 | Master Stylists & Trust Strip */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              indexLabel="02"
              eyebrow="Master Artists"
              title="Curated by Editorial Specialists"
              description="Every chair is led by certified master stylists dedicated to precision geometry, hair health, and calm hospitality."
            />
            <LiquidButton href="/stylists" variant="glass" size="sm">
              Meet Full Team
            </LiquidButton>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stylists.map((stylist, idx) => (
            <RevealOnScroll key={stylist.id} delay={idx * 75}>
              <GlassCard className="group flex h-full flex-col p-3">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.15rem]">
                  <Image
                    src={stylist.portrait}
                    alt={`${stylist.name} — ${stylist.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-editorial text-2xl font-medium text-[#F8F5EF]">
                      {stylist.name}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6C48A]">
                      {stylist.role}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-4">
                  <p className="text-xs text-[#B6C0D2]">{stylist.experience}</p>
                  <Link
                    href={`/booking?stylist=${stylist.id}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3DFBA] transition-colors hover:text-[#E6C48A]"
                  >
                    <span>Book Stylist</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>

        {/* Trust Strip */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.trustPillars.map((pillar, idx) => (
            <RevealOnScroll key={pillar.label} delay={idx * 65}>
              <div className="glass-panel h-full rounded-2xl p-5">
                <div className="flex items-center gap-2.5 text-[#E6C48A]">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3DFBA]">
                    {pillar.label}
                  </p>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#B6C0D2]">
                  {pillar.detail}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <EditorialDivider indexLabel="03 / TRANSFORMATIONS" className="pt-4" />

      {/* Interactive Before & After Transformation Showpiece */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8">
        <RevealOnScroll>
          <GlassCard active tilt={false} className="overflow-hidden p-5 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeader
                  indexLabel="03"
                  eyebrow="Transformation Studio"
                  title="Scrub Through the Dimension."
                  description="Drag the champagne-gold glass handle to compare an untoned flat base with our finished luminous balayage and bond-gloss seal."
                />
                {featuredBeforeAfter.beforeAfterNote && (
                  <div className="mt-6 rounded-2xl border border-[#E6C48A]/28 bg-[#E6C48A]/8 px-4 py-3 text-xs font-medium text-[#F3DFBA]">
                    {featuredBeforeAfter.beforeAfterNote}
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <LiquidButton
                    href={`/booking?service=${featuredBeforeAfter.serviceId ?? "signature-balayage"}`}
                    variant="gold"
                    size="sm"
                  >
                    <span>Book This Transformation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </LiquidButton>
                  <LiquidButton href="/gallery" variant="glass" size="sm">
                    More Transformations
                  </LiquidButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  afterImage={featuredBeforeAfter.image}
                  beforeImage={featuredBeforeAfter.beforeImage}
                  beforeFilter={featuredBeforeAfter.beforeFilter}
                  alt={featuredBeforeAfter.title}
                  beforeLabel={featuredBeforeAfter.beforeLabel ?? "Before • Untoned Base"}
                  afterLabel={featuredBeforeAfter.afterLabel ?? "After • Champagne Gloss"}
                  aspectClassName="aspect-[16/10]"
                />
              </div>
            </div>
          </GlassCard>
        </RevealOnScroll>
      </section>

      <EditorialDivider indexLabel="04 / DIAGNOSTIC" className="pt-2" />

      {/* Interactive "Find Your Ritual" Consultation Quiz */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8">
        <RevealOnScroll>
          <RitualQuiz />
        </RevealOnScroll>
      </section>

      <EditorialDivider indexLabel="05 / VOICES" className="pt-8" />

      {/* Frosted Client Testimonial Carousel */}
      <RevealOnScroll>
        <TestimonialCarousel />
      </RevealOnScroll>

      <EditorialDivider indexLabel="06 / LOOKBOOK" className="pt-4" />

      {/* 06 | Mini @hairloungesalon Lookbook Teaser */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              indexLabel="06"
              eyebrow={siteConfig.links.instagramHandle}
              title="Fresh From the Lookbook"
              description="Signature transformations, quiet salon corners, and real bridal mornings captured inside our flagship studio."
            />
            <div className="flex flex-wrap gap-3">
              <LiquidButton href="/gallery" variant="glass" size="sm">
                Explore Gallery
              </LiquidButton>
              <LiquidButton
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                variant="gold"
                size="sm"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Follow Us</span>
              </LiquidButton>
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teaserGallery.map((item, idx) => (
            <RevealOnScroll key={item.id} delay={idx * 65}>
              <Link
                href="/gallery"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C48A] rounded-3xl"
              >
                <GlassCard className="p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.15rem]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/85 via-transparent to-transparent" />
                    <div className="absolute left-3.5 top-3.5 rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F3DFBA] backdrop-blur-md">
                      {item.category}
                    </div>
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="font-editorial text-xl font-medium text-[#F8F5EF]">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#B6C0D2]">
                          By {item.stylistName}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#E6C48A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Bottom Luxury Callout Banner */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-10 sm:px-8">
        <GlassCard active tilt={false} className="overflow-hidden p-8 sm:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                Private Appointments Open
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.08] text-[#F8F5EF] sm:text-5xl">
                Reserve Your Quiet Hour of Transformation.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B6C0D2] sm:text-base">
                Select your ritual, preferred master stylist, and time slot online in under a minute—with instant reference confirmation and concierge WhatsApp support.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <LiquidButton href="/booking" variant="gold" size="lg">
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>
              <LiquidButton href="/bridal" variant="glass" size="lg">
                Bridal Lounge
              </LiquidButton>
              <LiquidButton href="/gift-cards" variant="glass" size="lg">
                Gift Cards
              </LiquidButton>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
