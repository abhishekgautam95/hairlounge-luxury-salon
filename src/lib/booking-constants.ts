import { bookingAddOns, services } from "@/data/services";
import { stylists } from "@/data/stylists";

export const TIME_SLOTS = [
  "10:00 AM",
  "11:15 AM",
  "12:30 PM",
  "2:00 PM",
  "3:30 PM",
  "4:45 PM",
  "6:00 PM",
] as const;

export const QUICK_SLOTS = [
  "10:00 AM",
  "11:15 AM",
  "2:00 PM",
  "3:30 PM",
  "4:45 PM",
] as const;

export const BOOKING_STATUSES = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const BRIDAL_STATUSES = [
  "new",
  "contacted",
  "booked",
  "archived",
] as const;
export type BridalStatus = (typeof BRIDAL_STATUSES)[number];

export const GIFT_CARD_STATUSES = [
  "pending",
  "paid",
  "sent",
  "redeemed",
  "cancelled",
] as const;
export type GiftCardStatus = (typeof GIFT_CARD_STATUSES)[number];

export const TOTAL_CHAIR_CAPACITY = stylists.length;

export function parseDurationMinutes(
  serviceDuration: string,
  addOnDurations: (string | undefined)[] = []
): number {
  const baseMatch = serviceDuration.match(/\d+/);
  const base = baseMatch ? Number(baseMatch[0]) : 60;
  const extra = addOnDurations.reduce((sum, label) => {
    const m = label?.match(/\d+/);
    return sum + (m ? Number(m[0]) : 0);
  }, 0);
  return base + extra;
}

export function resolveBookingSelection(
  serviceId: string,
  stylistId: string,
  addOnIds: string[]
) {
  const service = services.find((s) => s.id === serviceId);
  if (!service) return null;

  const stylist =
    stylistId === "any" ? null : stylists.find((s) => s.id === stylistId);
  if (stylistId !== "any" && !stylist) return null;

  const uniqueAddOnIds = Array.from(new Set(addOnIds));
  const resolvedAddOns = bookingAddOns.filter((a) =>
    uniqueAddOnIds.includes(a.id)
  );
  if (resolvedAddOns.length !== uniqueAddOnIds.length) return null;

  const addOnTotal = resolvedAddOns.reduce((sum, a) => sum + a.priceValue, 0);
  const estimatedTotal = service.priceValue + addOnTotal;
  const durationMinutes = parseDurationMinutes(
    service.duration,
    resolvedAddOns.map((a) => a.durationLabel)
  );

  return {
    service,
    stylist,
    stylistId: stylist ? stylist.id : "any",
    stylistName: stylist ? stylist.name : "Any Master Stylist",
    addOns: resolvedAddOns,
    estimatedTotal,
    durationMinutes,
  };
}
