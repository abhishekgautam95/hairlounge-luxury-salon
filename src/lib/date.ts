/**
 * Formats a Date in the user's local timezone as YYYY-MM-DD
 * (avoids UTC drift from Date.prototype.toISOString()).
 */
export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getLocalDateOffset(daysAhead = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return formatLocalDate(d);
}

/**
 * Formats a local date ("YYYY-MM-DD") and 12-hour time slot (e.g. "2:00 PM")
 * into floating RFC 5545 calendar timestamps ("YYYYMMDDTHHMMSS").
 */
export function buildCalendarRange(
  dateStr: string,
  timeSlot: string,
  durationMinutes: number
): { dtStart: string; dtEnd: string } | null {
  const dateParts = dateStr.split("-").map(Number);
  if (dateParts.length !== 3 || dateParts.some((n) => Number.isNaN(n))) {
    return null;
  }

  const timeMatch = timeSlot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!timeMatch) return null;

  let hours = Number(timeMatch[1]);
  const minutes = Number(timeMatch[2]);
  const meridiem = timeMatch[3].toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  const [year, month, day] = dateParts;
  const start = new Date(year, month - 1, day, hours, minutes, 0);
  const safeDuration = durationMinutes > 0 ? durationMinutes : 60;
  const end = new Date(start.getTime() + safeDuration * 60 * 1000);

  const toStamp = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
      d.getDate()
    ).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}${String(
      d.getMinutes()
    ).padStart(2, "0")}00`;

  return { dtStart: toStamp(start), dtEnd: toStamp(end) };
}

export function escapeIcsText(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replace(/\r?\n/g, "\\n");
}
