import { bridalPackages } from "@/data/bridal";
import {
  BOOKING_STATUSES,
  BRIDAL_STATUSES,
  GIFT_CARD_STATUSES,
  TIME_SLOTS,
  resolveBookingSelection,
  type BookingStatus,
  type BridalStatus,
  type GiftCardStatus,
} from "./booking-constants";
import { getLocalDateOffset } from "./date";

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function isValidIsoDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const parsed = new Date(y, m - 1, d);
  return (
    parsed.getFullYear() === y &&
    parsed.getMonth() === m - 1 &&
    parsed.getDate() === d
  );
}

export interface ValidatedBookingInput {
  source: "full" | "quick";
  serviceId: string;
  serviceName: string;
  stylistId: string;
  stylistName: string;
  addOnIds: string[];
  addOnNames: string[];
  date: string;
  timeSlot: string;
  durationMinutes: number;
  estimatedTotal: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes: string;
}

export function validateBookingInput(
  body: unknown
): ValidationResult<ValidatedBookingInput> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }
  const raw = body as Record<string, unknown>;
  const source = raw.source === "quick" ? "quick" : "full";
  const serviceId = cleanString(raw.serviceId, 80);
  const stylistId = cleanString(raw.stylistId, 80) || "any";
  const addOnIds = Array.isArray(raw.addOnIds)
    ? raw.addOnIds.map((id) => cleanString(id, 80)).filter(Boolean)
    : [];
  const date = cleanString(raw.date, 10);
  const timeSlot = cleanString(raw.timeSlot, 20);
  const guestName = cleanString(raw.guestName, 120);
  const guestPhone = cleanString(raw.guestPhone, 40);
  const guestEmail = cleanString(raw.guestEmail, 160);
  const notes = cleanString(raw.notes, 800);

  const selection = resolveBookingSelection(serviceId, stylistId, addOnIds);
  if (!selection) {
    return {
      ok: false,
      error: "Selected service, stylist, or add-on is not valid.",
    };
  }

  if (!isValidIsoDate(date)) {
    return { ok: false, error: "Please select a valid appointment date." };
  }
  const today = getLocalDateOffset(0);
  // Allow same-day in client timezone with a 1-day buffer for server UTC offset
  const earliestAllowed = getLocalDateOffset(-1);
  if (date < earliestAllowed) {
    return {
      ok: false,
      error: `Appointment date cannot be earlier than ${today}.`,
    };
  }

  if (!(TIME_SLOTS as readonly string[]).includes(timeSlot)) {
    return { ok: false, error: "Please select a valid time slot." };
  }

  if (guestName.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }

  const digits = guestPhone.replace(/\D/g, "");
  if (digits.length < 7) {
    return { ok: false, error: "Please provide a valid phone number." };
  }

  if (source === "full") {
    if (!EMAIL_RE.test(guestEmail)) {
      return {
        ok: false,
        error: "Please enter a valid email address for your confirmation.",
      };
    }
  } else if (guestEmail && !EMAIL_RE.test(guestEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  return {
    ok: true,
    data: {
      source,
      serviceId: selection.service.id,
      serviceName: selection.service.name,
      stylistId: selection.stylistId,
      stylistName: selection.stylistName,
      addOnIds: selection.addOns.map((a) => a.id),
      addOnNames: selection.addOns.map((a) => a.name),
      date,
      timeSlot,
      durationMinutes: selection.durationMinutes,
      estimatedTotal: selection.estimatedTotal,
      guestName,
      guestPhone,
      guestEmail,
      notes,
    },
  };
}

export interface ValidatedBridalInput {
  packageName: string;
  packagePrice: string;
  guestName: string;
  guestPhone: string;
  eventDate: string;
  partySize: string;
  message: string;
}

export function validateBridalInput(
  body: unknown
): ValidationResult<ValidatedBridalInput> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }
  const raw = body as Record<string, unknown>;
  const packageName = cleanString(raw.packageName, 120);
  const guestName = cleanString(raw.guestName, 120);
  const guestPhone = cleanString(raw.guestPhone, 40);
  const eventDate = cleanString(raw.eventDate, 10);
  const partySize = cleanString(raw.partySize, 40) || "1 – 2";
  const message = cleanString(raw.message, 1200);

  const pkg = bridalPackages.find((p) => p.name === packageName);
  if (!pkg) {
    return { ok: false, error: "Please select a valid bridal package." };
  }
  if (guestName.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  const digits = guestPhone.replace(/\D/g, "");
  if (digits.length < 7) {
    return {
      ok: false,
      error: "Please provide a valid phone or WhatsApp number.",
    };
  }
  if (!isValidIsoDate(eventDate)) {
    return { ok: false, error: "Please choose a valid wedding or event date." };
  }
  if (eventDate < getLocalDateOffset(-1)) {
    return { ok: false, error: "Event date cannot be in the past." };
  }

  return {
    ok: true,
    data: {
      packageName: pkg.name,
      packagePrice: pkg.price,
      guestName,
      guestPhone,
      eventDate,
      partySize,
      message,
    },
  };
}

export interface ValidatedGiftCardInput {
  amount: number;
  recipientName: string;
  senderName: string;
  deliveryDate: string;
  message: string;
}

export function validateGiftCardInput(
  body: unknown
): ValidationResult<ValidatedGiftCardInput> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }
  const raw = body as Record<string, unknown>;
  const amountNum = Number(raw.amount);
  const recipientName = cleanString(raw.recipientName, 120) || "Valued Guest";
  const senderName = cleanString(raw.senderName, 120) || "A Friend";
  const deliveryDate = cleanString(raw.deliveryDate, 10);
  const message = cleanString(raw.message, 600);

  if (
    !Number.isFinite(amountNum) ||
    Math.round(amountNum) < 25 ||
    Math.round(amountNum) > 5000
  ) {
    return {
      ok: false,
      error: "Gift card value must be between $25 and $5,000.",
    };
  }
  if (!isValidIsoDate(deliveryDate)) {
    return { ok: false, error: "Please select a valid delivery date." };
  }
  if (deliveryDate < getLocalDateOffset(-1)) {
    return { ok: false, error: "Delivery date cannot be in the past." };
  }

  return {
    ok: true,
    data: {
      amount: Math.round(amountNum),
      recipientName,
      senderName,
      deliveryDate,
      message,
    },
  };
}

export function parsePositiveIntId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export function isValidBookingStatus(v: unknown): v is BookingStatus {
  return typeof v === "string" && (BOOKING_STATUSES as readonly string[]).includes(v);
}

export function isValidBridalStatus(v: unknown): v is BridalStatus {
  return typeof v === "string" && (BRIDAL_STATUSES as readonly string[]).includes(v);
}

export function isValidGiftCardStatus(v: unknown): v is GiftCardStatus {
  return typeof v === "string" && (GIFT_CARD_STATUSES as readonly string[]).includes(v);
}
