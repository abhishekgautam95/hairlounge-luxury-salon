import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  TIME_SLOTS,
  TOTAL_CHAIR_CAPACITY,
  type BookingStatus,
  type BridalStatus,
  type GiftCardStatus,
} from "./booking-constants";

export interface BookingRecord {
  id: number;
  reference: string;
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
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BridalInquiryRecord {
  id: number;
  reference: string;
  packageName: string;
  packagePrice: string;
  guestName: string;
  guestPhone: string;
  eventDate: string;
  partySize: string;
  message: string;
  status: BridalStatus;
  createdAt: string;
  updatedAt: string;
}

export interface GiftCardRecord {
  id: number;
  reference: string;
  amount: number;
  recipientName: string;
  senderName: string;
  deliveryDate: string;
  message: string;
  status: GiftCardStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SlotAvailability {
  timeSlot: string;
  available: boolean;
  remainingCapacity: number;
  totalCapacity: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __hairloungeDb: DatabaseSync | undefined;
}

function getDbPath(): string {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) return path.resolve(configured);
  return path.join(process.cwd(), "data", "hairlounge.sqlite");
}

function initSchema(db: DatabaseSync): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      source TEXT NOT NULL DEFAULT 'full',
      service_id TEXT NOT NULL,
      service_name TEXT NOT NULL,
      stylist_id TEXT NOT NULL,
      stylist_name TEXT NOT NULL,
      add_on_ids TEXT NOT NULL DEFAULT '[]',
      add_on_names TEXT NOT NULL DEFAULT '[]',
      appointment_date TEXT NOT NULL,
      time_slot TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      estimated_total INTEGER NOT NULL,
      guest_name TEXT NOT NULL,
      guest_phone TEXT NOT NULL,
      guest_email TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_bookings_date_slot
      ON bookings (appointment_date, time_slot, status);

    CREATE INDEX IF NOT EXISTS idx_bookings_created_at
      ON bookings (created_at DESC);

    CREATE TABLE IF NOT EXISTS bridal_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      package_name TEXT NOT NULL,
      package_price TEXT NOT NULL,
      guest_name TEXT NOT NULL,
      guest_phone TEXT NOT NULL,
      event_date TEXT NOT NULL,
      party_size TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_bridal_created_at
      ON bridal_inquiries (created_at DESC);

    CREATE TABLE IF NOT EXISTS gift_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      amount INTEGER NOT NULL,
      recipient_name TEXT NOT NULL,
      sender_name TEXT NOT NULL,
      delivery_date TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_gift_cards_created_at
      ON gift_cards (created_at DESC);
  `);
}

export function getDb(): DatabaseSync {
  if (!globalThis.__hairloungeDb) {
    const dbPath = getDbPath();
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const db = new DatabaseSync(dbPath);
    initSchema(db);
    globalThis.__hairloungeDb = db;
  }
  return globalThis.__hairloungeDb;
}

function generateReference(prefix: string): string {
  return `${prefix}-${crypto.randomInt(100000, 1000000)}`;
}

function mapBookingRow(row: Record<string, unknown>): BookingRecord {
  const safeParseArray = (raw: unknown): string[] => {
    try {
      const parsed = JSON.parse(String(raw ?? "[]"));
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  };

  return {
    id: Number(row.id),
    reference: String(row.reference),
    source: row.source === "quick" ? "quick" : "full",
    serviceId: String(row.service_id),
    serviceName: String(row.service_name),
    stylistId: String(row.stylist_id),
    stylistName: String(row.stylist_name),
    addOnIds: safeParseArray(row.add_on_ids),
    addOnNames: safeParseArray(row.add_on_names),
    date: String(row.appointment_date),
    timeSlot: String(row.time_slot),
    durationMinutes: Number(row.duration_minutes),
    estimatedTotal: Number(row.estimated_total),
    guestName: String(row.guest_name),
    guestPhone: String(row.guest_phone),
    guestEmail: String(row.guest_email ?? ""),
    notes: String(row.notes ?? ""),
    status: String(row.status) as BookingStatus,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapBridalRow(row: Record<string, unknown>): BridalInquiryRecord {
  return {
    id: Number(row.id),
    reference: String(row.reference),
    packageName: String(row.package_name),
    packagePrice: String(row.package_price),
    guestName: String(row.guest_name),
    guestPhone: String(row.guest_phone),
    eventDate: String(row.event_date),
    partySize: String(row.party_size),
    message: String(row.message ?? ""),
    status: String(row.status) as BridalStatus,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapGiftCardRow(row: Record<string, unknown>): GiftCardRecord {
  return {
    id: Number(row.id),
    reference: String(row.reference),
    amount: Number(row.amount),
    recipientName: String(row.recipient_name),
    senderName: String(row.sender_name),
    deliveryDate: String(row.delivery_date),
    message: String(row.message ?? ""),
    status: String(row.status) as GiftCardStatus,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function isSlotAvailable(
  db: DatabaseSync,
  date: string,
  timeSlot: string,
  stylistId: string
): { available: boolean; remainingCapacity: number; totalCapacity: number } {
  const activeRows = db
    .prepare(
      `SELECT stylist_id FROM bookings
       WHERE appointment_date = ? AND time_slot = ? AND status IN ('pending', 'confirmed')`
    )
    .all(date, timeSlot) as { stylist_id: string }[];

  const totalBooked = activeRows.length;
  const chairRemaining = Math.max(0, TOTAL_CHAIR_CAPACITY - totalBooked);

  if (stylistId === "any") {
    return {
      available: chairRemaining > 0,
      remainingCapacity: chairRemaining,
      totalCapacity: TOTAL_CHAIR_CAPACITY,
    };
  }

  const stylistAlreadyBooked = activeRows.some(
    (r) => r.stylist_id === stylistId
  );
  const available = !stylistAlreadyBooked && chairRemaining > 0;
  return {
    available,
    remainingCapacity: available ? 1 : 0,
    totalCapacity: 1,
  };
}

export function getAvailabilityForDate(
  date: string,
  stylistId = "any"
): SlotAvailability[] {
  const db = getDb();
  return TIME_SLOTS.map((timeSlot) => ({
    timeSlot,
    ...isSlotAvailable(db, date, timeSlot, stylistId),
  }));
}

export class SlotConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SlotConflictError";
  }
}

export interface CreateBookingParams {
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

export function createBooking(params: CreateBookingParams): BookingRecord {
  const db = getDb();
  const now = new Date().toISOString();

  db.exec("BEGIN IMMEDIATE");
  try {
    const availability = isSlotAvailable(
      db,
      params.date,
      params.timeSlot,
      params.stylistId
    );
    if (!availability.available) {
      const target =
        params.stylistId === "any"
          ? "all master stylists"
          : params.stylistName;
      throw new SlotConflictError(
        `Sorry, ${params.timeSlot} on ${params.date} is no longer available for ${target}. Please choose another time slot.`
      );
    }

    const insertStmt = db.prepare(`
      INSERT INTO bookings (
        reference, source, service_id, service_name, stylist_id, stylist_name,
        add_on_ids, add_on_names, appointment_date, time_slot, duration_minutes,
        estimated_total, guest_name, guest_phone, guest_email, notes, status,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
    `);

    let insertedId: number | null = null;
    for (let attempt = 0; attempt < 5; attempt++) {
      const ref = generateReference("HL");
      try {
        const res = insertStmt.run(
          ref,
          params.source,
          params.serviceId,
          params.serviceName,
          params.stylistId,
          params.stylistName,
          JSON.stringify(params.addOnIds),
          JSON.stringify(params.addOnNames),
          params.date,
          params.timeSlot,
          params.durationMinutes,
          params.estimatedTotal,
          params.guestName,
          params.guestPhone,
          params.guestEmail,
          params.notes,
          now,
          now
        );
        insertedId = Number(res.lastInsertRowid);
        break;
      } catch (err) {
        if (
          err instanceof Error &&
          err.message.toLowerCase().includes("unique") &&
          attempt < 4
        ) {
          continue;
        }
        throw err;
      }
    }

    if (insertedId === null) {
      throw new Error("Could not generate a unique booking reference.");
    }

    const row = db
      .prepare("SELECT * FROM bookings WHERE id = ?")
      .get(insertedId) as Record<string, unknown>;
    db.exec("COMMIT");
    return mapBookingRow(row);
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

export interface CreateBridalParams {
  packageName: string;
  packagePrice: string;
  guestName: string;
  guestPhone: string;
  eventDate: string;
  partySize: string;
  message: string;
}

export function createBridalInquiry(
  params: CreateBridalParams
): BridalInquiryRecord {
  const db = getDb();
  const now = new Date().toISOString();
  const insertStmt = db.prepare(`
    INSERT INTO bridal_inquiries (
      reference, package_name, package_price, guest_name, guest_phone,
      event_date, party_size, message, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)
  `);

  for (let attempt = 0; attempt < 5; attempt++) {
    const ref = generateReference("HL-BR");
    try {
      const res = insertStmt.run(
        ref,
        params.packageName,
        params.packagePrice,
        params.guestName,
        params.guestPhone,
        params.eventDate,
        params.partySize,
        params.message,
        now,
        now
      );
      const row = db
        .prepare("SELECT * FROM bridal_inquiries WHERE id = ?")
        .get(Number(res.lastInsertRowid)) as Record<string, unknown>;
      return mapBridalRow(row);
    } catch (err) {
      if (
        err instanceof Error &&
        err.message.toLowerCase().includes("unique") &&
        attempt < 4
      ) {
        continue;
      }
      throw err;
    }
  }
  throw new Error("Could not generate a unique bridal inquiry reference.");
}

export interface CreateGiftCardParams {
  amount: number;
  recipientName: string;
  senderName: string;
  deliveryDate: string;
  message: string;
}

export function createGiftCard(params: CreateGiftCardParams): GiftCardRecord {
  const db = getDb();
  const now = new Date().toISOString();
  const insertStmt = db.prepare(`
    INSERT INTO gift_cards (
      reference, amount, recipient_name, sender_name,
      delivery_date, message, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?)
  `);

  for (let attempt = 0; attempt < 5; attempt++) {
    const ref = generateReference("HL-GC");
    try {
      const res = insertStmt.run(
        ref,
        params.amount,
        params.recipientName,
        params.senderName,
        params.deliveryDate,
        params.message,
        now,
        now
      );
      const row = db
        .prepare("SELECT * FROM gift_cards WHERE id = ?")
        .get(Number(res.lastInsertRowid)) as Record<string, unknown>;
      return mapGiftCardRow(row);
    } catch (err) {
      if (
        err instanceof Error &&
        err.message.toLowerCase().includes("unique") &&
        attempt < 4
      ) {
        continue;
      }
      throw err;
    }
  }
  throw new Error("Could not generate a unique gift card reference.");
}

export function listAllAdminRecords() {
  const db = getDb();
  const bookings = (
    db
      .prepare("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 500")
      .all() as Record<string, unknown>[]
  ).map(mapBookingRow);
  const bridalInquiries = (
    db
      .prepare(
        "SELECT * FROM bridal_inquiries ORDER BY created_at DESC LIMIT 500"
      )
      .all() as Record<string, unknown>[]
  ).map(mapBridalRow);
  const giftCards = (
    db
      .prepare("SELECT * FROM gift_cards ORDER BY created_at DESC LIMIT 500")
      .all() as Record<string, unknown>[]
  ).map(mapGiftCardRow);

  const stats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter((b) => b.status === "pending").length,
    confirmedBookings: bookings.filter((b) => b.status === "confirmed").length,
    projectedRevenue: bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + b.estimatedTotal, 0),
    totalBridalInquiries: bridalInquiries.length,
    newBridalInquiries: bridalInquiries.filter((b) => b.status === "new").length,
    totalGiftCards: giftCards.length,
    giftCardVolume: giftCards
      .filter((g) => g.status !== "cancelled")
      .reduce((sum, g) => sum + g.amount, 0),
  };

  return { stats, bookings, bridalInquiries, giftCards };
}

export function updateBookingStatus(
  id: number,
  status: BookingStatus
): BookingRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  const res = db
    .prepare("UPDATE bookings SET status = ?, updated_at = ? WHERE id = ?")
    .run(status, now, id);
  if (res.changes === 0) return null;
  const row = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return mapBookingRow(row);
}

export function deleteBooking(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM bookings WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function updateBridalStatus(
  id: number,
  status: BridalStatus
): BridalInquiryRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  const res = db
    .prepare(
      "UPDATE bridal_inquiries SET status = ?, updated_at = ? WHERE id = ?"
    )
    .run(status, now, id);
  if (res.changes === 0) return null;
  const row = db
    .prepare("SELECT * FROM bridal_inquiries WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return mapBridalRow(row);
}

export function deleteBridalInquiry(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM bridal_inquiries WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function updateGiftCardStatus(
  id: number,
  status: GiftCardStatus
): GiftCardRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  const res = db
    .prepare("UPDATE gift_cards SET status = ?, updated_at = ? WHERE id = ?")
    .run(status, now, id);
  if (res.changes === 0) return null;
  const row = db
    .prepare("SELECT * FROM gift_cards WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return mapGiftCardRow(row);
}

export function deleteGiftCard(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM gift_cards WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}
