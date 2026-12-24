"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { bookingAddOns, services } from "@/data/services";
import { stylists } from "@/data/stylists";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { useQuickBook } from "./QuickBookDrawer";
import { SectionHeader } from "./SectionHeader";

type GoalKey = "dimension" | "sleek" | "cut" | "bridal" | "radiance";
type TextureKey = "fine" | "medium" | "thick";
type CadenceKey = "low" | "seasonal" | "event";

const GOALS: { id: GoalKey; title: string; subtitle: string }[] = [
  { id: "dimension", title: "Luminous Dimension", subtitle: "Sun-lit balayage & soft gloss" },
  { id: "sleek", title: "Mirror Silk & Repair", subtitle: "Smooth frizz & restore shine" },
  { id: "cut", title: "Architectural Shape", subtitle: "Clean bob or tailored layers" },
  { id: "bridal", title: "Bridal / Black-Tie", subtitle: "Updos, Hollywood waves & suite" },
  { id: "radiance", title: "Scalp & Skin Glow", subtitle: "Gua sha lift & hydration ritual" },
];

const TEXTURES: { id: TextureKey; title: string; subtitle: string }[] = [
  { id: "fine", title: "Fine / Delicate", subtitle: "Needs weightless volume & protection" },
  { id: "medium", title: "Medium / Wavy", subtitle: "Versatile texture, prone to humidity" },
  { id: "thick", title: "Thick / Coily", subtitle: "Craves deep hydration & smooth control" },
];

const CADENCES: { id: CadenceKey; title: string; subtitle: string }[] = [
  { id: "low", title: "Low Maintenance", subtitle: "Effortless grow-out (3–5 months)" },
  { id: "seasonal", title: "Seasonal Refresh", subtitle: "Gloss & shape every 8–10 weeks" },
  { id: "event", title: "Upcoming Event", subtitle: "Immediate camera-ready finish" },
];

export function RitualQuiz() {
  const { openQuickBook } = useQuickBook();
  const [step, setStep] = useState(0); // 0=goal, 1=texture, 2=cadence, 3=result
  const [goal, setGoal] = useState<GoalKey>("dimension");
  const [texture, setTexture] = useState<TextureKey>("medium");
  const [cadence, setCadence] = useState<CadenceKey>("low");

  const recommendation = useMemo(() => {
    let serviceId = "signature-balayage";
    let stylistId = "elena-r";
    let addOnId = "bond-rebuilding-gloss";
    let reason =
      "Tailored hand-painted ribbons engineered for seamless grow-out and candlelit depth.";

    if (goal === "sleek") {
      serviceId = texture === "fine" ? "obsidian-bond-repair" : "silk-keratin-ritual";
      stylistId = "marcus-k";
      addOnId = "micro-mist-silk";
      reason =
        "Calms humidity frizz while rebuilding peptide strength without flattening natural movement.";
    } else if (goal === "cut") {
      serviceId = cadence === "event" ? "editorial-blowout-waves" : "glass-bob-restyling";
      stylistId = "julian-v";
      addOnId = "aromatherapy-scalp-ritual";
      reason =
        "Precision dry-and-wet geometry calibrated to your neckline and morning styling routine.";
    } else if (goal === "bridal") {
      serviceId = cadence === "event" ? "hollywood-bridal-waves" : "bridal-couture-styling";
      stylistId = "priya-n";
      addOnId = "vintage-champagne";
      reason =
        "Weightless internal hold and heirloom pinning designed to stay radiant from aisle to midnight.";
    } else if (goal === "radiance") {
      serviceId = cadence === "event" ? "hydro-radiance-infusion" : "champagne-glow-facial";
      stylistId = "marcus-k";
      addOnId = "aromatherapy-scalp-ritual";
      reason =
        "Instant glass-skin luminosity with lymphatic gold gua sha lifting and zero downtime.";
    } else if (cadence === "seasonal") {
      serviceId = "dimensional-gloss-melt";
      stylistId = "elena-r";
      addOnId = "bond-rebuilding-gloss";
      reason =
        "Refreshes existing lightness, neutralizes brassiness, and restores mirror shine in 90 minutes.";
    }

    const service = services.find((s) => s.id === serviceId) ?? services[0];
    const stylist = stylists.find((s) => s.id === stylistId) ?? stylists[0];
    const addOn = bookingAddOns.find((a) => a.id === addOnId) ?? bookingAddOns[0];
    return { service, stylist, addOn, reason };
  }, [goal, texture, cadence]);

  const reset = () => setStep(0);

  return (
    <GlassCard active tilt={false} className="overflow-hidden p-6 sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6C48A]/16 pb-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Bespoke Diagnostic"
          title="Find Your Signature Ritual"
          description="Answer three quick questions and we will curate your ideal treatment, pairing add-on, and master stylist."
        />
        {step < 3 ? (
          <span className="shrink-0 rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3DFBA]">
            Question {step + 1} of 3
          </span>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#E6C48A] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Start Over</span>
          </button>
        )}
      </div>

      {/* Step Content */}
      <div className="mt-8">
        {step === 0 && (
          <div key="q1" className="animate-page-enter">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#D7DCE5]">
              01. What is your primary hair or glow goal?
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {GOALS.map((g) => {
                const active = goal === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setGoal(g.id);
                      setStep(1);
                    }}
                    className={`rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                      active
                        ? "border-[#E6C48A] bg-[#E6C48A]/14 shadow-[0_0_22px_rgba(230,196,138,0.18)]"
                        : "border-white/10 bg-[#0B0F17]/55 hover:border-[#E6C48A]/45"
                    }`}
                  >
                    <p className="font-editorial text-xl text-[#F8F5EF]">{g.title}</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#B6C0D2]">
                      {g.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div key="q2" className="animate-page-enter">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#D7DCE5]">
              02. How would you describe your natural texture?
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {TEXTURES.map((t) => {
                const active = texture === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTexture(t.id);
                      setStep(2);
                    }}
                    className={`rounded-2xl border p-5 text-left transition-all hover:-translate-y-0.5 ${
                      active
                        ? "border-[#E6C48A] bg-[#E6C48A]/14 shadow-[0_0_22px_rgba(230,196,138,0.18)]"
                        : "border-white/10 bg-[#0B0F17]/55 hover:border-[#E6C48A]/45"
                    }`}
                  >
                    <p className="font-editorial text-2xl text-[#F8F5EF]">{t.title}</p>
                    <p className="mt-1.5 text-xs text-[#B6C0D2]">{t.subtitle}</p>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#B6C0D2] hover:text-[#F3DFBA]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous question</span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div key="q3" className="animate-page-enter">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#D7DCE5]">
              03. What maintenance cadence fits your lifestyle?
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {CADENCES.map((c) => {
                const active = cadence === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCadence(c.id);
                      setStep(3);
                    }}
                    className={`rounded-2xl border p-5 text-left transition-all hover:-translate-y-0.5 ${
                      active
                        ? "border-[#E6C48A] bg-[#E6C48A]/14 shadow-[0_0_22px_rgba(230,196,138,0.18)]"
                        : "border-white/10 bg-[#0B0F17]/55 hover:border-[#E6C48A]/45"
                    }`}
                  >
                    <p className="font-editorial text-2xl text-[#F8F5EF]">{c.title}</p>
                    <p className="mt-1.5 text-xs text-[#B6C0D2]">{c.subtitle}</p>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#B6C0D2] hover:text-[#F3DFBA]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous question</span>
            </button>
          </div>
        )}

        {step === 3 && (
          <div key="result" className="animate-page-enter grid items-center gap-8 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E6C48A]/30 lg:col-span-5">
              <Image
                src={recommendation.service.image}
                alt={recommendation.service.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F3DFBA] backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-[#E6C48A]" />
                Curated Match
              </span>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
                Recommended For You • {recommendation.service.duration}
              </p>
              <h3 className="mt-2 font-editorial text-3xl font-medium text-[#F8F5EF] sm:text-4xl">
                {recommendation.service.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D7DCE5]">
                {recommendation.reason}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E6C48A]/22 bg-white/[0.03] px-4 py-3 text-xs">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#9AA6BC]">
                    Paired Master Stylist
                  </span>
                  <span className="mt-1 block font-medium text-[#F3DFBA]">
                    {recommendation.stylist.name} — {recommendation.stylist.role}
                  </span>
                </div>
                <div className="rounded-xl border border-[#E6C48A]/22 bg-white/[0.03] px-4 py-3 text-xs">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#9AA6BC]">
                    Suggested Add-On
                  </span>
                  <span className="mt-1 block font-medium text-[#F3DFBA]">
                    {recommendation.addOn.name} ({recommendation.addOn.priceLabel})
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <LiquidButton
                  onClick={() =>
                    openQuickBook({
                      serviceId: recommendation.service.id,
                      stylistId: recommendation.stylist.id,
                    })
                  }
                  variant="gold"
                  size="md"
                >
                  <span>Reserve Match</span>
                  <ArrowRight className="h-4 w-4" />
                </LiquidButton>
                <LiquidButton
                  href={`/booking?service=${recommendation.service.id}&stylist=${recommendation.stylist.id}&addons=${recommendation.addOn.id}`}
                  variant="glass"
                  size="md"
                >
                  Customize in Full Booking
                </LiquidButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
