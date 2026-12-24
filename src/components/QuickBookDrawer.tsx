"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { bookingAddOns, services } from "@/data/services";
import { stylists } from "@/data/stylists";
import { siteConfig } from "@/data/site";
import { QUICK_SLOTS } from "@/lib/booking-constants";
import { getLocalDateOffset } from "@/lib/date";
import { LiquidButton } from "./LiquidButton";

interface OpenDrawerOptions {
  serviceId?: string;
  stylistId?: string;
}

interface QuickBookContextValue {
  isOpen: boolean;
  openQuickBook: (options?: OpenDrawerOptions) => void;
  closeQuickBook: () => void;
}

const QuickBookContext = createContext<QuickBookContextValue>({
  isOpen: false,
  openQuickBook: () => {},
  closeQuickBook: () => {},
});

export function useQuickBook() {
  return useContext(QuickBookContext);
}

export function QuickBookProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceId, setServiceId] = useState(services[0].id);
  const [stylistId, setStylistId] = useState("any");
  const [addOnIds, setAddOnIds] = useState<string[]>(["vintage-champagne"]);
  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState<string>(QUICK_SLOTS[1]);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMinDate(getLocalDateOffset(0));
    setDate(getLocalDateOffset(2));
  }, []);

  useEffect(() => {
    if (!isOpen || !date) return;
    let cancelled = false;
    fetch(
      `/api/availability?date=${encodeURIComponent(date)}&stylistId=${encodeURIComponent(stylistId)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { slots?: { timeSlot: string; available: boolean }[] } | null) => {
        if (cancelled || !data?.slots) return;
        const map: Record<string, boolean> = {};
        for (const s of data.slots) {
          map[s.timeSlot] = !s.available;
        }
        setBookedSlots(map);
        setTimeSlot((current) => {
          if (!map[current]) return current;
          const openSlot = QUICK_SLOTS.find((slot) => !map[slot]);
          return openSlot ?? current;
        });
      })
      .catch(() => {
        // Keep drawer responsive if offline
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, date, stylistId]);

  const openQuickBook = useCallback((options?: OpenDrawerOptions) => {
    if (options?.serviceId && services.some((s) => s.id === options.serviceId)) {
      setServiceId(options.serviceId);
    }
    if (
      options?.stylistId &&
      (options.stylistId === "any" || stylists.some((s) => s.id === options.stylistId))
    ) {
      setStylistId(options.stylistId);
    }
    setConfirmedRef(null);
    setError(null);
    setIsOpen(true);
  }, []);

  const closeQuickBook = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const selectedService = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[0],
    [serviceId]
  );

  const selectedStylist = useMemo(
    () => stylists.find((s) => s.id === stylistId) ?? null,
    [stylistId]
  );

  const selectedAddOns = useMemo(
    () => bookingAddOns.filter((a) => addOnIds.includes(a.id)),
    [addOnIds]
  );

  const addOnTotal = useMemo(
    () => selectedAddOns.reduce((sum, item) => sum + item.priceValue, 0),
    [selectedAddOns]
  );

  const estimatedTotal = selectedService.priceValue + addOnTotal;
  const isFromPrice = selectedService.price.toLowerCase().startsWith("from");

  const toggleAddOn = (id: string) => {
    setAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError("Please select a preferred date.");
      return;
    }
    if (bookedSlots[timeSlot]) {
      setError("That slot is already booked. Please choose another time.");
      return;
    }
    if (guestName.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (guestPhone.trim().length < 7) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "quick",
          serviceId,
          stylistId,
          addOnIds,
          date,
          timeSlot,
          guestName,
          guestPhone,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { reference?: string; error?: string }
        | null;
      if (!res.ok || !data?.reference) {
        setError(data?.error ?? "Unable to reserve slot right now.");
        if (res.status === 409) {
          setBookedSlots((prev) => ({ ...prev, [timeSlot]: true }));
        }
        return;
      }
      setConfirmedRef(data.reference);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const fullBookingHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("service", serviceId);
    if (stylistId !== "any") params.set("stylist", stylistId);
    if (addOnIds.length > 0) params.set("addons", addOnIds.join(","));
    return `/booking?${params.toString()}`;
  }, [serviceId, stylistId, addOnIds]);

  const whatsappUrl = useMemo(() => {
    const addOnText =
      selectedAddOns.length > 0
        ? ` | Rituals: ${selectedAddOns.map((a) => a.name).join(", ")}`
        : "";
    const text = `Hi HAIRLOUNGE! Quick-Book Request ${confirmedRef ?? ""} — ${selectedService.name} with ${selectedStylist?.name ?? "Any Master Stylist"} on ${date} at ${timeSlot}${addOnText}. Est: $${estimatedTotal}. Name: ${guestName}`;
    return `${siteConfig.links.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [confirmedRef, selectedService.name, selectedStylist, date, timeSlot, selectedAddOns, estimatedTotal, guestName]);

  return (
    <QuickBookContext.Provider value={{ isOpen, openQuickBook, closeQuickBook }}>
      {children}

      {/* Floating Desktop Concierge Trigger */}
      <button
        type="button"
        onClick={() => openQuickBook()}
        aria-label="Open Quick-Book Concierge Drawer"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-[#E6C48A]/45 bg-[#0B0F17]/82 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3DFBA] shadow-[0_18px_46px_rgba(0,0,0,0.58),0_0_24px_rgba(230,196,138,0.16)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#E6C48A] hover:bg-[#111827]/92 md:inline-flex"
      >
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E6C48A] opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F3DFBA]" />
        </span>
        <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
        <span>Concierge Book</span>
      </button>

      {/* Slide-Over Glass Drawer */}
      <div
        className={`fixed inset-0 z-[85] transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div
          className="absolute inset-0 bg-[#070A10]/72 backdrop-blur-sm"
          onClick={closeQuickBook}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Quick-Book Concierge"
          className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-[#E6C48A]/28 bg-[#0B0F17]/94 shadow-[-20px_0_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-start justify-between border-b border-[#E6C48A]/18 px-6 py-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                <Sparkles className="h-3 w-3" />
                <span>Express Concierge</span>
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-medium text-[#F8F5EF]">
                Quick-Book Session
              </h2>
            </div>
            <button
              type="button"
              onClick={closeQuickBook}
              aria-label="Close Quick-Book drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C48A]/30 bg-white/5 text-[#F8F5EF] transition-colors hover:border-[#E6C48A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {confirmedRef ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E6C48A]/55 bg-[#E6C48A]/14 text-[#E6C48A]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C48A]">
                  Request Reserved
                </p>
                <h3 className="mt-2 font-editorial text-3xl text-[#F8F5EF]">
                  See You Soon, {guestName}.
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B6C0D2]">
                  Reference <span className="font-mono text-[#F3DFBA]">{confirmedRef}</span> has been held. Confirm instantly via WhatsApp or open the full booking page to download a calendar invite.
                </p>

                <div className="mt-6 w-full rounded-2xl border border-[#E6C48A]/25 bg-white/[0.03] p-4 text-left text-xs">
                  <p className="font-medium text-[#F8F5EF]">{selectedService.name}</p>
                  <p className="mt-1 text-[#B6C0D2]">
                    {selectedStylist?.name ?? "Any Master Stylist"} • {date} • {timeSlot}
                  </p>
                  {selectedAddOns.length > 0 && (
                    <p className="mt-2 text-[11px] text-[#F3DFBA]">
                      Add-ons: {selectedAddOns.map((a) => a.name).join(", ")}
                    </p>
                  )}
                  <div className="mt-3 flex items-center justify-between border-t border-[#E6C48A]/14 pt-3">
                    <span className="uppercase tracking-[0.16em] text-[#9AA6BC]">
                      Est. Total
                    </span>
                    <span className="font-editorial text-2xl text-champagne-gradient">
                      {isFromPrice ? `From $${estimatedTotal}` : `$${estimatedTotal}`}
                    </span>
                  </div>
                </div>

                <div className="mt-6 w-full space-y-2.5">
                  <LiquidButton
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="gold"
                    size="sm"
                    className="w-full"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Confirm via WhatsApp</span>
                  </LiquidButton>
                  <LiquidButton
                    variant="glass"
                    size="sm"
                    className="w-full"
                    onClick={() => setConfirmedRef(null)}
                  >
                    Edit Request
                  </LiquidButton>
                </div>
              </div>
            ) : (
              <form id="quick-book-form" onSubmit={handleConfirm} className="space-y-5" noValidate>
                {/* Service Select */}
                <div>
                  <label
                    htmlFor="qb-service"
                    className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7DCE5]"
                  >
                    Signature Ritual
                  </label>
                  <select
                    id="qb-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="hl-input py-2.5 text-sm"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.id} className="bg-[#0B0F17]">
                        {s.name} ({s.price})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Stylist Select */}
                <div>
                  <label
                    htmlFor="qb-stylist"
                    className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7DCE5]"
                  >
                    Master Stylist
                  </label>
                  <select
                    id="qb-stylist"
                    value={stylistId}
                    onChange={(e) => setStylistId(e.target.value)}
                    className="hl-input py-2.5 text-sm"
                  >
                    <option value="any" className="bg-[#0B0F17]">
                      Any Available Master Stylist
                    </option>
                    {stylists.map((sty) => (
                      <option key={sty.id} value={sty.id} className="bg-[#0B0F17]">
                        {sty.name} — {sty.role}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Add-Ons (Compact) */}
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7DCE5]">
                    Luxury Add-Ons
                  </p>
                  <div className="space-y-2">
                    {bookingAddOns.slice(0, 3).map((addon) => {
                      const active = addOnIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddOn(addon.id)}
                          aria-pressed={active}
                          className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                            active
                              ? "border-[#E6C48A]/70 bg-[#E6C48A]/12 text-[#F8F5EF]"
                              : "border-white/10 bg-white/[0.03] text-[#B6C0D2] hover:border-[#E6C48A]/35"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border ${
                                active
                                  ? "border-[#E6C48A] bg-[#E6C48A] text-[#0B0F17]"
                                  : "border-white/25"
                              }`}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                            <span>{addon.name}</span>
                          </span>
                          <span className="font-semibold text-[#F3DFBA]">
                            {addon.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="qb-date"
                      className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7DCE5]"
                    >
                      <Calendar className="h-3 w-3 text-[#E6C48A]" />
                      Date
                    </label>
                    <input
                      id="qb-date"
                      type="date"
                      value={date}
                      min={minDate || undefined}
                      onChange={(e) => setDate(e.target.value)}
                      className="hl-input py-2 text-xs [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="qb-time"
                      className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7DCE5]"
                    >
                      <Clock className="h-3 w-3 text-[#E6C48A]" />
                      Time
                    </label>
                    <select
                      id="qb-time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="hl-input py-2 text-xs"
                    >
                      {QUICK_SLOTS.map((slot) => (
                        <option
                          key={slot}
                          value={slot}
                          disabled={Boolean(bookedSlots[slot])}
                          className="bg-[#0B0F17]"
                        >
                          {bookedSlots[slot] ? `${slot} (Booked)` : slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid gap-3">
                  <input
                    type="text"
                    aria-label="Your full name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Full name *"
                    className="hl-input py-2.5 text-sm"
                  />
                  <input
                    type="tel"
                    aria-label="Phone or WhatsApp number"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="Phone / WhatsApp *"
                    className="hl-input py-2.5 text-sm"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-[#F3A8A8]/40 bg-[#F3A8A8]/10 px-3.5 py-2 text-xs text-[#F3A8A8]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Drawer Footer */}
          {!confirmedRef && (
            <div className="border-t border-[#E6C48A]/18 bg-[#070A10]/85 px-6 py-4">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9AA6BC]">
                  Estimated Total
                </span>
                <span className="font-editorial text-3xl font-medium text-champagne-gradient">
                  {isFromPrice ? `From $${estimatedTotal}` : `$${estimatedTotal}`}
                </span>
              </div>
              <LiquidButton
                type="submit"
                form="quick-book-form"
                variant="gold"
                size="md"
                disabled={submitting}
                className={`w-full ${submitting ? "opacity-70" : ""}`}
              >
                <span>{submitting ? "Reserving..." : "Reserve Quick Slot"}</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>
              <Link
                href={fullBookingHref}
                onClick={closeQuickBook}
                className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-[#B6C0D2] transition-colors hover:text-[#F3DFBA]"
              >
                <span>Open Full Booking Experience</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E6C48A]" />
              </Link>
            </div>
          )}
        </aside>
      </div>
    </QuickBookContext.Provider>
  );
}
