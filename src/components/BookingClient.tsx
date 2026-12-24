"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";
import { bookingAddOns, services } from "@/data/services";
import { stylists } from "@/data/stylists";
import { siteConfig } from "@/data/site";
import { TIME_SLOTS } from "@/lib/booking-constants";
import {
  buildCalendarRange,
  escapeIcsText,
  getLocalDateOffset,
} from "@/lib/date";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { SectionHeader } from "./SectionHeader";

interface AvailabilitySlot {
  timeSlot: string;
  available: boolean;
  remainingCapacity: number;
  totalCapacity: number;
}

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Stylist" },
  { id: 3, label: "Date & Time" },
  { id: 4, label: "Confirm" },
];

export function BookingClient() {
  const searchParams = useSearchParams();
  const hasHydratedDraftRef = useRef(false);
  const [step, setStep] = useState(1);

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    services[0].id
  );
  const [selectedStylistId, setSelectedStylistId] = useState<string>("any");
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([
    "vintage-champagne",
  ]);
  const [minDate, setMinDate] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[2]);
  const [contact, setContact] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [availability, setAvailability] = useState<Record<string, AvailabilitySlot>>({});
  const [loadingAvailability, setLoadingAvailability] = useState(false);

  // Hydrate booking state once from query params or sessionStorage, and initialize local dates
  useEffect(() => {
    const today = getLocalDateOffset(0);
    const defaultDate = getLocalDateOffset(2);
    setMinDate(today);

    const svc = searchParams.get("service");
    const sty = searchParams.get("stylist");
    const addonsParam = searchParams.get("addons");
    const hasQueryOverrides = Boolean(svc || sty || addonsParam);

    if (hasQueryOverrides) {
      if (svc && services.some((s) => s.id === svc)) {
        setSelectedServiceId(svc);
      }
      if (sty && stylists.some((s) => s.id === sty)) {
        setSelectedStylistId(sty);
      }
      if (addonsParam) {
        const validIds = addonsParam
          .split(",")
          .filter((id) => bookingAddOns.some((a) => a.id === id));
        if (validIds.length > 0) {
          setSelectedAddOnIds(validIds);
        }
      }
      setDate((prev) => prev || defaultDate);
      hasHydratedDraftRef.current = true;
      return;
    }

    let restoredDate = "";
    if (!hasHydratedDraftRef.current) {
      try {
        const saved = window.sessionStorage.getItem("hl-booking-draft");
        if (saved) {
          const parsed = JSON.parse(saved) as {
            serviceId?: string;
            stylistId?: string;
            addOnIds?: string[];
            date?: string;
            timeSlot?: string;
          };
          if (parsed.serviceId && services.some((s) => s.id === parsed.serviceId)) {
            setSelectedServiceId(parsed.serviceId);
          }
          if (
            parsed.stylistId &&
            (parsed.stylistId === "any" ||
              stylists.some((s) => s.id === parsed.stylistId))
          ) {
            setSelectedStylistId(parsed.stylistId);
          }
          if (Array.isArray(parsed.addOnIds)) {
            setSelectedAddOnIds(
              parsed.addOnIds.filter((id) =>
                bookingAddOns.some((a) => a.id === id)
              )
            );
          }
          if (parsed.date && parsed.date >= today) {
            restoredDate = parsed.date;
          }
          if (parsed.timeSlot && (TIME_SLOTS as readonly string[]).includes(parsed.timeSlot)) {
            setTimeSlot(parsed.timeSlot);
          }
        }
      } catch {
        // Ignore malformed storage data
      }
      setDate(restoredDate || defaultDate);
      hasHydratedDraftRef.current = true;
    }
  }, [searchParams]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? services[0],
    [selectedServiceId]
  );

  const selectedStylist = useMemo(
    () => stylists.find((s) => s.id === selectedStylistId) ?? null,
    [selectedStylistId]
  );

  const selectedAddOns = useMemo(
    () => bookingAddOns.filter((a) => selectedAddOnIds.includes(a.id)),
    [selectedAddOnIds]
  );

  const addOnTotal = useMemo(
    () => selectedAddOns.reduce((sum, a) => sum + a.priceValue, 0),
    [selectedAddOns]
  );

  const estimatedTotal = selectedService.priceValue + addOnTotal;
  const isFromPrice = selectedService.price.toLowerCase().startsWith("from");
  const estimatedTotalLabel = isFromPrice
    ? `From $${estimatedTotal}`
    : `$${estimatedTotal}`;

  const totalDurationMinutes = useMemo(() => {
    const baseMatch = selectedService.duration.match(/\d+/);
    const base = baseMatch ? Number(baseMatch[0]) : 0;
    const extra = selectedAddOns.reduce((sum, a) => {
      const m = a.durationLabel?.match(/\d+/);
      return sum + (m ? Number(m[0]) : 0);
    }, 0);
    return base + extra;
  }, [selectedService.duration, selectedAddOns]);

  const totalDurationLabel = useMemo(() => {
    if (totalDurationMinutes <= 0) return selectedService.duration;
    const hrs = Math.floor(totalDurationMinutes / 60);
    const mins = totalDurationMinutes % 60;
    if (hrs === 0) return `${totalDurationMinutes} min`;
    if (mins === 0) return `${totalDurationMinutes} min (${hrs}h)`;
    return `${totalDurationMinutes} min (${hrs}h ${mins}m)`;
  }, [totalDurationMinutes, selectedService.duration]);

  const goToStep = (nextStep: number) => {
    const clamped = Math.max(1, Math.min(4, nextStep));
    setStep(clamped);
    if (typeof window !== "undefined") {
      const card = document.getElementById("booking-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Fetch live slot availability whenever date or stylist changes
  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    setLoadingAvailability(true);
    fetch(
      `/api/availability?date=${encodeURIComponent(date)}&stylistId=${encodeURIComponent(selectedStylistId)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { slots?: AvailabilitySlot[] } | null) => {
        if (cancelled || !data?.slots) return;
        const map: Record<string, AvailabilitySlot> = {};
        for (const slot of data.slots) {
          map[slot.timeSlot] = slot;
        }
        setAvailability(map);
        setTimeSlot((current) => {
          if (map[current]?.available !== false) return current;
          const firstOpen = data.slots?.find((s) => s.available);
          return firstOpen ? firstOpen.timeSlot : current;
        });
      })
      .catch(() => {
        // Keep UI usable if transient network error occurs
      })
      .finally(() => {
        if (!cancelled) setLoadingAvailability(false);
      });
    return () => {
      cancelled = true;
    };
  }, [date, selectedStylistId]);

  // Persist booking selections in sessionStorage after initial hydration completes
  useEffect(() => {
    if (!hasHydratedDraftRef.current) return;
    try {
      window.sessionStorage.setItem(
        "hl-booking-draft",
        JSON.stringify({
          serviceId: selectedServiceId,
          stylistId: selectedStylistId,
          addOnIds: selectedAddOnIds,
          date,
          timeSlot,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedServiceId, selectedStylistId, selectedAddOnIds, date, timeSlot]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setFormError("Please select a preferred appointment date.");
      return;
    }
    if (availability[timeSlot]?.available === false) {
      setFormError("That time slot is already booked. Please select another slot.");
      return;
    }
    if (contact.name.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (contact.phone.trim().length < 7) {
      setFormError("Please provide a valid phone number.");
      return;
    }
    if (!contact.email.includes("@")) {
      setFormError("Please enter a valid email address for your confirmation.");
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "full",
          serviceId: selectedServiceId,
          stylistId: selectedStylistId,
          addOnIds: selectedAddOnIds,
          date,
          timeSlot,
          guestName: contact.name,
          guestPhone: contact.phone,
          guestEmail: contact.email,
          notes: contact.notes,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { reference?: string; error?: string }
        | null;
      if (!res.ok || !data?.reference) {
        setFormError(
          data?.error ?? "Unable to confirm booking right now. Please try again."
        );
        if (res.status === 409) {
          // Refresh live slot availability immediately
          setAvailability((prev) => ({
            ...prev,
            [timeSlot]: {
              timeSlot,
              available: false,
              remainingCapacity: 0,
              totalCapacity: prev[timeSlot]?.totalCapacity ?? 1,
            },
          }));
        }
        return;
      }
      setConfirmedRef(data.reference);
      try {
        window.sessionStorage.removeItem("hl-booking-draft");
      } catch {
        // Ignore storage errors
      }
    } catch {
      setFormError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const downloadCalendarInvite = () => {
    if (!confirmedRef) return;
    const range = buildCalendarRange(date, timeSlot, totalDurationMinutes);
    if (!range) return;
    const addOnText =
      selectedAddOns.length > 0
        ? ` | Ritual Add-Ons: ${selectedAddOns.map((a) => a.name).join(", ")}`
        : "";
    const summary = escapeIcsText(`HAIRLOUNGE — ${selectedService.name}`);
    const description = escapeIcsText(
      `Ref ${confirmedRef} | Stylist: ${
        selectedStylist?.name ?? "Any Available Master Stylist"
      } | Time: ${timeSlot}${addOnText} | Est: ${estimatedTotalLabel}`
    );
    const location = escapeIcsText(
      `${siteConfig.branch.addressLine1}, ${siteConfig.branch.addressLine2}`
    );
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//HAIRLOUNGE//Luxury Salon Booking//EN",
      "BEGIN:VEVENT",
      `UID:${confirmedRef}@hairloungesalon.com`,
      `DTSTART:${range.dtStart}`,
      `DTEND:${range.dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hairlounge-${confirmedRef}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const whatsappSummaryUrl = useMemo(() => {
    const addOnText =
      selectedAddOns.length > 0
        ? ` Add-ons: ${selectedAddOns.map((a) => a.name).join(", ")}.`
        : "";
    const text = `Hi HAIRLOUNGE! I just reserved ${selectedService.name} (${confirmedRef ?? "Pending"}) with ${selectedStylist?.name ?? "Any Available Master Stylist"} on ${date} at ${timeSlot}.${addOnText} Est: ${estimatedTotalLabel}. Name: ${contact.name}`;
    return `${siteConfig.links.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [selectedService.name, confirmedRef, selectedStylist, date, timeSlot, selectedAddOns, estimatedTotalLabel, contact.name]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <SectionHeader
        eyebrow="06 • Online Booking"
        title="Reserve Your Appointment"
        description="Complete four effortless steps to lock in your ritual, preferred master stylist, and quiet sanctuary time slot."
      />

      {/* Stepper */}
      {!confirmedRef && (
        <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((s) => {
            const done = step > s.id;
            const current = step === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => goToStep(s.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                    current
                      ? "border-[#E6C48A] bg-[#E6C48A]/14 text-[#F8F5EF] shadow-[0_0_24px_rgba(230,196,138,0.18)]"
                      : done
                      ? "border-[#E6C48A]/40 bg-[#111827]/70 text-[#F3DFBA]"
                      : "border-white/10 bg-[#111827]/45 text-[#9AA6BC]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      current || done
                        ? "bg-[#E6C48A] text-[#0B0F17]"
                        : "bg-white/10 text-[#D7DCE5]"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : s.id}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {confirmedRef ? (
        <div className="mt-12">
          <GlassCard active tilt={false} className="mx-auto max-w-3xl p-8 sm:p-12">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E6C48A]/60 bg-[#E6C48A]/16 text-[#E6C48A] shadow-[0_0_32px_rgba(230,196,138,0.3)]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                Booking Confirmed
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-medium text-[#F8F5EF] sm:text-5xl">
                We Look Forward to Welcoming You.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#B6C0D2]">
                A confirmation summary has been queued for{" "}
                <span className="text-[#F3DFBA]">{contact.email}</span>. Arrive 10 minutes early for complimentary espresso or botanical tea.
              </p>

              <div className="mt-8 w-full rounded-2xl border border-[#E6C48A]/35 bg-[#0B0F17]/75 p-6 text-left">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6C48A]/16 pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9AA6BC]">
                    Reference ID
                  </span>
                  <span className="font-mono text-base font-semibold text-[#F3DFBA]">
                    {confirmedRef}
                  </span>
                </div>
                <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-[#9AA6BC]">
                      Service
                    </dt>
                    <dd className="mt-1 font-medium text-[#F8F5EF]">
                      {selectedService.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-[#9AA6BC]">
                      Stylist
                    </dt>
                    <dd className="mt-1 font-medium text-[#F8F5EF]">
                      {selectedStylist?.name ?? "Any Available Master Stylist"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-[#9AA6BC]">
                      Date &amp; Time
                    </dt>
                    <dd className="mt-1 font-medium text-[#F8F5EF]">
                      {date} at {timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-[#9AA6BC]">
                      Estimated Investment
                    </dt>
                    <dd className="mt-1 font-medium text-[#F3DFBA]">
                      {estimatedTotalLabel}
                    </dd>
                  </div>
                  {selectedAddOns.length > 0 && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-[#9AA6BC]">
                        Selected Ritual Add-Ons
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-2">
                        {selectedAddOns.map((a) => (
                          <span
                            key={a.id}
                            className="rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-3 py-1 text-[11px] text-[#F3DFBA]"
                          >
                            {a.name} ({a.priceLabel})
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <LiquidButton
                  variant="gold"
                  size="md"
                  onClick={downloadCalendarInvite}
                >
                  <Download className="h-4 w-4" />
                  <span>Add to Calendar (.ics)</span>
                </LiquidButton>
                <LiquidButton
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="glass"
                  size="md"
                >
                  <MessageCircle className="h-4 w-4 text-[#E6C48A]" />
                  <span>Send via WhatsApp</span>
                </LiquidButton>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedRef(null);
                  setStep(1);
                }}
                className="mt-6 text-xs uppercase tracking-[0.18em] text-[#B6C0D2] underline-offset-4 hover:text-[#F3DFBA] hover:underline"
              >
                Book another appointment
              </button>
            </div>
          </GlassCard>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Step Content */}
          <div id="booking-card" className="scroll-mt-28 lg:col-span-8">
            <GlassCard tilt={false} className="p-6 sm:p-8">
              {/* Step 1: Select Service */}
              {step === 1 && (
                <div>
                  <h2 className="font-editorial text-3xl font-medium text-[#F8F5EF]">
                    Step 1 — Select Your Ritual
                  </h2>
                  <p className="mt-1 text-sm text-[#B6C0D2]">
                    Choose the treatment you would like to reserve today.
                  </p>
                  <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                    {services.map((svc) => {
                      const active = svc.id === selectedServiceId;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setSelectedServiceId(svc.id)}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-[#E6C48A] bg-[#E6C48A]/12 shadow-[0_0_24px_rgba(230,196,138,0.2)]"
                              : "border-white/10 bg-[#0B0F17]/55 hover:border-[#E6C48A]/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6C48A]">
                              {svc.category}
                            </span>
                            <span className="text-xs font-semibold text-[#F3DFBA]">
                              {svc.price}
                            </span>
                          </div>
                          <p className="mt-1.5 font-editorial text-xl text-[#F8F5EF]">
                            {svc.name}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#B6C0D2]">
                            <Clock className="h-3 w-3 text-[#E6C48A]" />
                            {svc.duration}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Luxury Ritual Add-Ons */}
                  <div className="mt-8 border-t border-[#E6C48A]/18 pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E6C48A]">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Elevate Your Visit</span>
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl font-medium text-[#F8F5EF]">
                          Luxury Ritual Add-Ons
                        </h3>
                      </div>
                      <span className="text-[11px] text-[#9AA6BC]">
                        Optional • Updates total live
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {bookingAddOns.map((addon) => {
                        const active = selectedAddOnIds.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => toggleAddOn(addon.id)}
                            aria-pressed={active}
                            className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                              active
                                ? "border-[#E6C48A] bg-[#E6C48A]/12 shadow-[0_0_20px_rgba(230,196,138,0.16)]"
                                : "border-white/10 bg-[#0B0F17]/50 hover:border-[#E6C48A]/40"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                  active
                                    ? "border-[#E6C48A] bg-[#E6C48A] text-[#0B0F17]"
                                    : "border-white/25 bg-white/5"
                                }`}
                              >
                                {active && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-medium text-[#F8F5EF]">
                                    {addon.name}
                                  </span>
                                  {addon.badge && (
                                    <span className="rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/12 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F3DFBA]">
                                      {addon.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-[#B6C0D2]">
                                  {addon.description}
                                </p>
                              </div>
                            </div>
                            <div className="shrink-0 text-right">
                              <span className="text-xs font-semibold text-[#F3DFBA]">
                                {addon.priceLabel}
                              </span>
                              {addon.durationLabel && (
                                <span className="mt-0.5 block text-[10px] text-[#9AA6BC]">
                                  {addon.durationLabel}
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Choose Stylist */}
              {step === 2 && (
                <div>
                  <h2 className="font-editorial text-3xl font-medium text-[#F8F5EF]">
                    Step 2 — Choose Your Master Stylist
                  </h2>
                  <p className="mt-1 text-sm text-[#B6C0D2]">
                    Select a preferred artist or let our concierge pair you with the first available specialist.
                  </p>
                  <div className="mt-6 space-y-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedStylistId("any")}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selectedStylistId === "any"
                          ? "border-[#E6C48A] bg-[#E6C48A]/12 shadow-[0_0_24px_rgba(230,196,138,0.2)]"
                          : "border-white/10 bg-[#0B0F17]/55 hover:border-[#E6C48A]/40"
                      }`}
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E6C48A]/40 bg-[#E6C48A]/12 text-[#E6C48A]">
                        <Sparkles className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <p className="font-editorial text-2xl text-[#F8F5EF]">
                          Any Available Master Stylist
                        </p>
                        <p className="text-xs text-[#B6C0D2]">
                          Fastest availability — matched to your selected service.
                        </p>
                      </div>
                      {selectedStylistId === "any" && (
                        <Check className="h-5 w-5 text-[#E6C48A]" />
                      )}
                    </button>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      {stylists.map((sty) => {
                        const active = selectedStylistId === sty.id;
                        return (
                          <button
                            key={sty.id}
                            type="button"
                            onClick={() => setSelectedStylistId(sty.id)}
                            className={`flex items-center gap-4 rounded-2xl border p-3.5 text-left transition-all ${
                              active
                                ? "border-[#E6C48A] bg-[#E6C48A]/12 shadow-[0_0_24px_rgba(230,196,138,0.2)]"
                                : "border-white/10 bg-[#0B0F17]/55 hover:border-[#E6C48A]/40"
                            }`}
                          >
                            <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl">
                              <Image
                                src={sty.portrait}
                                alt={sty.name}
                                fill
                                sizes="64px"
                                className="object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-editorial text-xl text-[#F8F5EF]">
                                {sty.name}
                              </p>
                              <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-[#E6C48A]">
                                {sty.role}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#B6C0D2]">
                                {sty.experience}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Date & Time */}
              {step === 3 && (
                <div>
                  <h2 className="font-editorial text-3xl font-medium text-[#F8F5EF]">
                    Step 3 — Select Date &amp; Time
                  </h2>
                  <p className="mt-1 text-sm text-[#B6C0D2]">
                    Open Tuesday through Sunday. Private Monday bookings are available via concierge.
                  </p>
                  <div className="mt-6 space-y-6">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D7DCE5]"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={minDate || undefined}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="hl-input max-w-xs [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D7DCE5]">
                          Available Time Slots
                        </p>
                        {loadingAvailability && (
                          <span className="text-[11px] text-[#E6C48A]">
                            Checking live availability...
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {TIME_SLOTS.map((slot) => {
                          const slotInfo = availability[slot];
                          const isBooked = slotInfo?.available === false;
                          const active = slot === timeSlot && !isBooked;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isBooked}
                              onClick={() => setTimeSlot(slot)}
                              className={`rounded-xl border px-3 py-3 text-xs font-semibold tracking-[0.06em] transition-all ${
                                isBooked
                                  ? "cursor-not-allowed border-white/8 bg-[#0B0F17]/35 text-[#647087] line-through"
                                  : active
                                  ? "border-[#E6C48A] bg-gradient-to-r from-[#F3DFBA] via-[#E6C48A] to-[#C99E5F] text-[#0B0F17] shadow-[0_0_20px_rgba(230,196,138,0.28)]"
                                  : "border-white/12 bg-[#0B0F17]/60 text-[#D7DCE5] hover:border-[#E6C48A]/50"
                              }`}
                            >
                              <span className="block">{slot}</span>
                              {isBooked && (
                                <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.14em] no-underline">
                                  Booked
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Info */}
              {step === 4 && (
                <form id="booking-confirm-form" onSubmit={handleConfirm} noValidate>
                  <h2 className="font-editorial text-3xl font-medium text-[#F8F5EF]">
                    Step 4 — Guest Details
                  </h2>
                  <p className="mt-1 text-sm text-[#B6C0D2]">
                    No card charged today. Receive instant reference confirmation.
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="guest-name"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="guest-name"
                          type="text"
                          value={contact.name}
                          onChange={(e) =>
                            setContact({ ...contact, name: e.target.value })
                          }
                          placeholder="Your full name"
                          className="hl-input"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guest-phone"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="guest-phone"
                          type="tel"
                          value={contact.phone}
                          onChange={(e) =>
                            setContact({ ...contact, phone: e.target.value })
                          }
                          placeholder="+1 (555) 000-0000"
                          className="hl-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="guest-email"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        value={contact.email}
                        onChange={(e) =>
                          setContact({ ...contact, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="hl-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guest-notes"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D7DCE5]"
                      >
                        Hair History or Notes (Optional)
                      </label>
                      <textarea
                        id="guest-notes"
                        rows={3}
                        value={contact.notes}
                        onChange={(e) =>
                          setContact({ ...contact, notes: e.target.value })
                        }
                        placeholder="Recent color, extensions, sensitivities, or drink preference..."
                        className="hl-input resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="rounded-xl border border-[#F3A8A8]/40 bg-[#F3A8A8]/10 px-4 py-2.5 text-xs text-[#F3A8A8]">
                        {formError}
                      </p>
                    )}
                  </div>
                </form>
              )}

              {/* Step Navigation */}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E6C48A]/16 pt-6">
                <LiquidButton
                  variant="glass"
                  size="sm"
                  disabled={step === 1}
                  onClick={() => goToStep(step - 1)}
                  className={step === 1 ? "pointer-events-none opacity-40" : ""}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </LiquidButton>

                {step < 4 ? (
                  <LiquidButton
                    variant="gold"
                    size="md"
                    onClick={() => goToStep(step + 1)}
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </LiquidButton>
                ) : (
                  <LiquidButton
                    type="submit"
                    form="booking-confirm-form"
                    variant="gold"
                    size="md"
                    disabled={submitting}
                    className={submitting ? "opacity-70" : ""}
                  >
                    <span>{submitting ? "Saving Booking..." : "Confirm Booking"}</span>
                    <Check className="h-4 w-4" />
                  </LiquidButton>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Right: Sticky Booking Summary */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <GlassCard active tilt={false} className="p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                  Booking Summary
                </p>
                <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl">
                  <Image
                    src={selectedService.image}
                    alt={selectedService.name}
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 to-transparent" />
                </div>

                <h3 className="mt-4 font-editorial text-2xl font-medium text-[#F8F5EF]">
                  {selectedService.name}
                </h3>
                <p className="mt-1 text-xs text-[#B6C0D2]">
                  {selectedService.category}
                </p>

                <dl className="mt-5 space-y-3 border-y border-[#E6C48A]/16 py-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="inline-flex items-center gap-2 text-[#B6C0D2]">
                      <User className="h-3.5 w-3.5 text-[#E6C48A]" />
                      Stylist
                    </dt>
                    <dd className="font-medium text-[#F8F5EF]">
                      {selectedStylist?.name ?? "Any Master Stylist"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="inline-flex items-center gap-2 text-[#B6C0D2]">
                      <Calendar className="h-3.5 w-3.5 text-[#E6C48A]" />
                      Date
                    </dt>
                    <dd className="font-medium text-[#F8F5EF]">{date || "—"}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="inline-flex items-center gap-2 text-[#B6C0D2]">
                      <Clock className="h-3.5 w-3.5 text-[#E6C48A]" />
                      Time
                    </dt>
                    <dd className="font-medium text-[#F8F5EF]">{timeSlot}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#B6C0D2]">Est. Duration</dt>
                    <dd className="font-medium text-[#F8F5EF]">
                      {totalDurationLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <dt className="text-[#B6C0D2]">Base Ritual</dt>
                    <dd className="font-medium text-[#F8F5EF]">
                      {selectedService.price}
                    </dd>
                  </div>
                  {selectedAddOns.length > 0 && (
                    <div className="space-y-1.5 border-t border-[#E6C48A]/12 pt-3">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6C48A]">
                        Selected Add-Ons
                      </dt>
                      {selectedAddOns.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-center justify-between gap-2 text-[11px]"
                        >
                          <span className="truncate text-[#D7DCE5]">
                            {addon.name}
                          </span>
                          <span className="shrink-0 font-medium text-[#F3DFBA]">
                            {addon.priceLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </dl>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#B6C0D2]">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-3xl font-medium text-champagne-gradient">
                    {estimatedTotalLabel}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#9AA6BC]">
                  Final quote confirmed in-chair based on length &amp; custom formulation.
                </p>
              </GlassCard>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
