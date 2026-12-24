"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, Check, CheckCircle2, Heart, Sparkles, Users } from "lucide-react";
import { bridalPackages, bridalTimeline } from "@/data/bridal";
import { getLocalDateOffset } from "@/lib/date";
import { EditorialDivider } from "./EditorialDivider";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

interface BridalForm {
  name: string;
  phone: string;
  eventDate: string;
  partySize: string;
  selectedPackage: string;
  message: string;
}

export function BridalClient() {
  const [form, setForm] = useState<BridalForm>({
    name: "",
    phone: "",
    eventDate: "",
    partySize: "1 – 2",
    selectedPackage: bridalPackages[1].name,
    message: "",
  });
  const [minDate, setMinDate] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof BridalForm, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setMinDate(getLocalDateOffset(0));
  }, []);

  const selectPackageAndScroll = (packageName: string) => {
    setForm((prev) => ({ ...prev, selectedPackage: packageName }));
    setSubmittedRef(null);
    const el = document.getElementById("bridal-consultation");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof BridalForm, string>> = {};
    if (form.name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (form.phone.trim().length < 7) nextErrors.phone = "Please provide a valid phone or WhatsApp number.";
    if (!form.eventDate) nextErrors.eventDate = "Please choose your wedding or event date.";
    setErrors(nextErrors);
    setServerError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/bridal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageName: form.selectedPackage,
          guestName: form.name,
          guestPhone: form.phone,
          eventDate: form.eventDate,
          partySize: form.partySize,
          message: form.message,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { reference?: string; error?: string }
        | null;
      if (!res.ok || !data?.reference) {
        setServerError(
          data?.error ?? "Unable to submit your inquiry right now. Please try again."
        );
        return;
      }
      setSubmittedRef(data.reference);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-16 pt-28 sm:pt-32">
      {/* Hero Banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass-card-3d relative overflow-hidden rounded-[2rem] p-3">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] sm:aspect-[21/9]">
            <Image
              src="/images/bridal-hero.jpg"
              alt="The Bridal Suite at HAIRLOUNGE"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/92 via-[#0B0F17]/65 to-[#0B0F17]/20" />
            <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-12 lg:p-16">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/70 px-4 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F3DFBA]">
                  04 • Private Suite Experience
                </span>
              </div>
              <h1 className="mt-5 max-w-2xl font-editorial text-4xl font-medium leading-[1.04] text-[#F8F5EF] sm:text-6xl">
                The Bridal Suite •{" "}
                <span className="text-champagne-gradient italic">
                  Your Perfect Day.
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D7DCE5] sm:text-base">
                An unhurried, candlelit sanctuary reserved exclusively for brides, mothers, and wedding parties—complete with couture trial sessions and dedicated master artists.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <LiquidButton href="#bridal-consultation" variant="gold" size="md">
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </LiquidButton>
                <LiquidButton href="#packages" variant="glass" size="md">
                  View Packages
                </LiquidButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EditorialDivider indexLabel="04 / PACKAGES" className="pt-20" />

      {/* Tiered Luxury Bridal Packages */}
      <section id="packages" className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <RevealOnScroll>
          <SectionHeader
            align="center"
            indexLabel="04"
            eyebrow="Bridal Couture Menu"
            title="Tailored Bridal Experiences"
            description="Every package includes a private consultation, custom undertone mapping, and dedicated suite hospitality."
          />
        </RevealOnScroll>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {bridalPackages.map((pkg, idx) => (
            <RevealOnScroll key={pkg.id} delay={idx * 80} className="flex">
              <GlassCard
                active={pkg.highlighted || form.selectedPackage === pkg.name}
                className="flex h-full flex-col overflow-hidden p-3"
              >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.15rem]">
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/90 via-[#0B0F17]/20 to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F3DFBA] backdrop-blur-md">
                  {pkg.tier}
                </span>
                <div className="absolute bottom-3.5 right-3.5 rounded-full border border-[#E6C48A]/50 bg-[#0B0F17]/80 px-4 py-1 text-sm font-semibold text-[#F3DFBA] backdrop-blur-md">
                  {pkg.price}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 pt-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6C48A]">
                    {pkg.duration}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-medium text-[#F8F5EF]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6C0D2] sm:text-sm">
                    {pkg.subtitle}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#E6C48A]/22 bg-[#E6C48A]/8 p-3.5 text-xs text-[#F3DFBA]">
                    <span className="font-semibold uppercase tracking-[0.14em] text-[#E6C48A]">
                      Trial Detail:{" "}
                    </span>
                    {pkg.trialDetail}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E5E9F0]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C48A]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#E6C48A]/16 pt-5">
                  <LiquidButton
                    onClick={() => selectPackageAndScroll(pkg.name)}
                    variant={pkg.highlighted ? "gold" : "glass"}
                    size="sm"
                    className="w-full"
                  >
                    <span>Inquire for {pkg.name.replace("The ", "")}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </LiquidButton>
                </div>
              </div>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <EditorialDivider indexLabel="04.1 / TIMELINE" className="pt-20" />

      {/* Bridal Journey Timeline */}
      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="The Bridal Calendar"
            title="From First Consultation to Wedding Morning"
          />
        </RevealOnScroll>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bridalTimeline.map((step, idx) => (
            <RevealOnScroll key={step.phase} delay={idx * 70}>
              <div className="glass-panel h-full rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
                    {step.phase}
                  </span>
                  <span className="font-editorial text-2xl text-[#E6C48A]/50">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-[#F8F5EF]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B6C0D2]">
                  {step.detail}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <EditorialDivider indexLabel="04.2 / CONCIERGE" className="pt-20" />

      {/* Inline Book Consultation Form */}
      <section id="bridal-consultation" className="mx-auto max-w-5xl scroll-mt-24 px-5 pt-14 sm:px-8">
        <GlassCard active tilt={false} className="p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F3DFBA]">
                <Heart className="h-3.5 w-3.5 text-[#E6C48A]" />
                <span>Bridal Concierge</span>
              </div>
              <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F8F5EF]">
                Book a Private Consultation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B6C0D2]">
                Share your wedding date, party size, and inspiration. Our Bridal Lead will respond within 24 hours with suite availability and a bespoke preparation calendar.
              </p>
              <div className="mt-8 space-y-4 text-xs text-[#D7DCE5]">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-[#E6C48A]" />
                  <span>2026 &amp; 2027 Bridal Calendars Open</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-[#E6C48A]" />
                  <span>Private Suite Seating for up to 10 Guests</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-[#E6C48A]" />
                  <span>Complimentary Champagne &amp; Espresso Service</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedRef ? (
                <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-[#E6C48A]/45 bg-[#E6C48A]/8 p-8">
                  <CheckCircle2 className="h-10 w-10 text-[#E6C48A]" />
                  <h3 className="mt-4 font-editorial text-3xl text-[#F8F5EF]">
                    Consultation Request Received
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D7DCE5]">
                    Thank you, <span className="text-[#F3DFBA]">{form.name}</span>. Our Bridal Concierge has reserved priority review for{" "}
                    <span className="text-[#F3DFBA]">{form.selectedPackage}</span> on{" "}
                    <span className="text-[#F3DFBA]">{form.eventDate}</span> ({form.partySize} guests).
                  </p>
                  <div className="mt-5 rounded-xl border border-[#E6C48A]/35 bg-[#0B0F17]/75 px-4 py-3 text-xs">
                    <span className="uppercase tracking-[0.2em] text-[#B6C0D2]">
                      Reference ID:{" "}
                    </span>
                    <span className="font-mono font-semibold text-[#F3DFBA]">
                      {submittedRef}
                    </span>
                  </div>
                  <LiquidButton
                    variant="glass"
                    size="sm"
                    className="mt-6"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        name: "",
                        phone: "",
                        eventDate: "",
                        partySize: "1 – 2",
                        selectedPackage: bridalPackages[1].name,
                        message: "",
                      });
                    }}
                  >
                    Submit Another Inquiry
                  </LiquidButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="bridal-package" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]">
                      Preferred Bridal Suite Package
                    </label>
                    <select
                      id="bridal-package"
                      value={form.selectedPackage}
                      onChange={(e) => setForm({ ...form, selectedPackage: e.target.value })}
                      className="hl-input"
                    >
                      {bridalPackages.map((pkg) => (
                        <option key={pkg.id} value={pkg.name} className="bg-[#0B0F17]">
                          {pkg.name} — {pkg.price}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bridal-name" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]">
                        Full Name *
                      </label>
                      <input
                        id="bridal-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aanya Sharma"
                        className="hl-input"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#F3A8A8]">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bridal-phone" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="bridal-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="hl-input"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#F3A8A8]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bridal-date" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]">
                        Event Date *
                      </label>
                      <input
                        id="bridal-date"
                        type="date"
                        min={minDate || undefined}
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        className="hl-input [color-scheme:dark]"
                      />
                      {errors.eventDate && (
                        <p className="mt-1 text-xs text-[#F3A8A8]">{errors.eventDate}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bridal-party" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]">
                        Party Size
                      </label>
                      <select
                        id="bridal-party"
                        value={form.partySize}
                        onChange={(e) => setForm({ ...form, partySize: e.target.value })}
                        className="hl-input"
                      >
                        <option value="1 (Bride Only)">1 (Bride Only)</option>
                        <option value="1 – 2">1 – 2 Guests</option>
                        <option value="3 – 5">3 – 5 Guests</option>
                        <option value="6 – 10">6 – 10 Guests (Full Suite)</option>
                        <option value="10+">10+ Guests (On-Location Team)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bridal-message" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]">
                      Vision &amp; Notes
                    </label>
                    <textarea
                      id="bridal-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your ceremony style, dress neckline, venue location, or desired trials..."
                      className="hl-input resize-none"
                    />
                  </div>

                  {serverError && (
                    <p className="rounded-xl border border-[#F3A8A8]/40 bg-[#F3A8A8]/10 px-4 py-2.5 text-xs text-[#F3A8A8]">
                      {serverError}
                    </p>
                  )}

                  <LiquidButton
                    type="submit"
                    variant="gold"
                    size="lg"
                    disabled={submitting}
                    className={`w-full ${submitting ? "opacity-70" : ""}`}
                  >
                    <span>
                      {submitting ? "Sending Inquiry..." : "Request Bridal Consultation"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </LiquidButton>
                </form>
              )}
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
