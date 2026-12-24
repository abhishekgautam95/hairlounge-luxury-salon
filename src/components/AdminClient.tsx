"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Download,
  Gift,
  Heart,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import {
  BOOKING_STATUSES,
  BRIDAL_STATUSES,
  GIFT_CARD_STATUSES,
  type BookingStatus,
  type BridalStatus,
  type GiftCardStatus,
} from "@/lib/booking-constants";
import type {
  BookingRecord,
  BridalInquiryRecord,
  GiftCardRecord,
} from "@/lib/db";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { SectionHeader } from "./SectionHeader";

type TabKey = "bookings" | "bridal" | "gift-cards";

interface OverviewStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  projectedRevenue: number;
  totalBridalInquiries: number;
  newBridalInquiries: number;
  totalGiftCards: number;
  giftCardVolume: number;
}

interface OverviewResponse {
  stats: OverviewStats;
  bookings: BookingRecord[];
  bridalInquiries: BridalInquiryRecord[];
  giftCards: GiftCardRecord[];
}

interface AdminClientProps {
  initialConfigured: boolean;
  initialAuthenticated: boolean;
}

const STATUS_BADGE_CLASSES: Record<string, string> = {
  pending: "border-[#E6C48A]/45 bg-[#E6C48A]/12 text-[#F3DFBA]",
  new: "border-[#E6C48A]/45 bg-[#E6C48A]/12 text-[#F3DFBA]",
  confirmed: "border-[#7CE3B5]/45 bg-[#7CE3B5]/12 text-[#C8F7E2]",
  contacted: "border-[#7DB7F5]/45 bg-[#7DB7F5]/12 text-[#C8E2FC]",
  booked: "border-[#7CE3B5]/45 bg-[#7CE3B5]/12 text-[#C8F7E2]",
  paid: "border-[#7DB7F5]/45 bg-[#7DB7F5]/12 text-[#C8E2FC]",
  sent: "border-[#7CE3B5]/45 bg-[#7CE3B5]/12 text-[#C8F7E2]",
  completed: "border-white/25 bg-white/10 text-[#F8F5EF]",
  redeemed: "border-white/25 bg-white/10 text-[#F8F5EF]",
  archived: "border-white/15 bg-white/5 text-[#9AA6BC]",
  cancelled: "border-[#F3A8A8]/40 bg-[#F3A8A8]/12 text-[#F3A8A8]",
};

function csvEscape(value: string | number): string {
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function AdminClient({
  initialConfigured,
  initialAuthenticated,
}: AdminClientProps) {
  const [configured] = useState(initialConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("bookings");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pendingDeleteKey, setPendingDeleteKey] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setActionError(null);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        setData(null);
        return;
      }
      const json = (await res.json().catch(() => null)) as
        | (OverviewResponse & { error?: string })
        | null;
      if (!res.ok || !json?.stats) {
        setActionError(json?.error ?? "Unable to load admin records.");
        return;
      }
      setData(json);
    } catch {
      setActionError("Network error while loading records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadOverview();
    }
  }, [authenticated, loadOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json().catch(() => null)) as
        | { authenticated?: boolean; error?: string }
        | null;
      if (!res.ok || !json?.authenticated) {
        setAuthError(json?.error ?? "Invalid password.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  };

  const handleStatusChange = async (
    kind: TabKey,
    id: number,
    status: BookingStatus | BridalStatus | GiftCardStatus
  ) => {
    setActionError(null);
    const segment = kind === "bridal" ? "bridal" : kind;
    try {
      const res = await fetch(`/api/admin/${segment}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setActionError(json?.error ?? "Failed to update status.");
        return;
      }
      await loadOverview();
    } catch {
      setActionError("Network error while updating status.");
    }
  };

  const handleDelete = async (kind: TabKey, id: number) => {
    setActionError(null);
    const segment = kind === "bridal" ? "bridal" : kind;
    try {
      const res = await fetch(`/api/admin/${segment}/${id}`, {
        method: "DELETE",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        setActionError("Failed to delete record.");
        return;
      }
      setPendingDeleteKey(null);
      await loadOverview();
    } catch {
      setActionError("Network error while deleting record.");
    }
  };

  const availableStatuses = useMemo(() => {
    if (activeTab === "bookings") return BOOKING_STATUSES;
    if (activeTab === "bridal") return BRIDAL_STATUSES;
    return GIFT_CARD_STATUSES;
  }, [activeTab]);

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data?.bookings ?? []).filter((b) => {
      const matchStatus = statusFilter === "all" || b.status === statusFilter;
      const matchQuery =
        !q ||
        b.reference.toLowerCase().includes(q) ||
        b.guestName.toLowerCase().includes(q) ||
        b.guestPhone.toLowerCase().includes(q) ||
        b.guestEmail.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q) ||
        b.stylistName.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [data?.bookings, query, statusFilter]);

  const filteredBridal = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data?.bridalInquiries ?? []).filter((item) => {
      const matchStatus = statusFilter === "all" || item.status === statusFilter;
      const matchQuery =
        !q ||
        item.reference.toLowerCase().includes(q) ||
        item.guestName.toLowerCase().includes(q) ||
        item.guestPhone.toLowerCase().includes(q) ||
        item.packageName.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [data?.bridalInquiries, query, statusFilter]);

  const filteredGiftCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data?.giftCards ?? []).filter((item) => {
      const matchStatus = statusFilter === "all" || item.status === statusFilter;
      const matchQuery =
        !q ||
        item.reference.toLowerCase().includes(q) ||
        item.recipientName.toLowerCase().includes(q) ||
        item.senderName.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [data?.giftCards, query, statusFilter]);

  const exportCsv = () => {
    let rows: (string | number)[][] = [];
    if (activeTab === "bookings") {
      rows = [
        [
          "Reference",
          "Source",
          "Status",
          "Date",
          "Time",
          "Service",
          "Stylist",
          "Add-Ons",
          "Total ($)",
          "Guest",
          "Phone",
          "Email",
          "Notes",
          "Created At",
        ],
        ...filteredBookings.map((b) => [
          b.reference,
          b.source,
          b.status,
          b.date,
          b.timeSlot,
          b.serviceName,
          b.stylistName,
          b.addOnNames.join("; "),
          b.estimatedTotal,
          b.guestName,
          b.guestPhone,
          b.guestEmail,
          b.notes,
          b.createdAt,
        ]),
      ];
    } else if (activeTab === "bridal") {
      rows = [
        [
          "Reference",
          "Status",
          "Package",
          "Price",
          "Guest",
          "Phone",
          "Event Date",
          "Party Size",
          "Message",
          "Created At",
        ],
        ...filteredBridal.map((b) => [
          b.reference,
          b.status,
          b.packageName,
          b.packagePrice,
          b.guestName,
          b.guestPhone,
          b.eventDate,
          b.partySize,
          b.message,
          b.createdAt,
        ]),
      ];
    } else {
      rows = [
        [
          "Reference",
          "Status",
          "Amount ($)",
          "Recipient",
          "Sender",
          "Delivery Date",
          "Message",
          "Created At",
        ],
        ...filteredGiftCards.map((g) => [
          g.reference,
          g.status,
          g.amount,
          g.recipientName,
          g.senderName,
          g.deliveryDate,
          g.message,
          g.createdAt,
        ]),
      ];
    }

    const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hairlounge-${activeTab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[82vh] max-w-lg items-center px-5 pb-16 pt-32 sm:px-8">
        <GlassCard active tilt={false} className="w-full p-8 sm:p-10">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E6C48A]/45 bg-[#E6C48A]/12 text-[#E6C48A]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-editorial text-4xl font-medium text-[#F8F5EF]">
            Atelier Admin Portal
          </h1>
          <p className="mt-2 text-sm text-[#B6C0D2]">
            Sign in to manage live appointments, bridal consultations, and digital gift cards.
          </p>

          {!configured ? (
            <div className="mt-6 rounded-2xl border border-[#E6C48A]/35 bg-[#E6C48A]/10 p-4 text-xs leading-relaxed text-[#F3DFBA]">
              Admin authentication is not configured yet. Set{" "}
              <code className="font-mono">ADMIN_PASSWORD</code> and{" "}
              <code className="font-mono">SESSION_SECRET</code> (16+ characters) in{" "}
              <code className="font-mono">.env.local</code>, then restart the server.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D7DCE5]"
                >
                  Admin Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="hl-input"
                  required
                />
              </div>

              {authError && (
                <p className="rounded-xl border border-[#F3A8A8]/40 bg-[#F3A8A8]/10 px-4 py-2.5 text-xs text-[#F3A8A8]">
                  {authError}
                </p>
              )}

              <LiquidButton
                type="submit"
                variant="gold"
                size="lg"
                disabled={loggingIn}
                className={`w-full ${loggingIn ? "opacity-70" : ""}`}
              >
                {loggingIn ? "Verifying..." : "Enter Dashboard"}
              </LiquidButton>
            </form>
          )}
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Staff Operations"
          title="Atelier Management"
          description="Real-time SQLite records across Online Bookings, Quick-Book Drawer, Bridal Suite, and Digital Gift Cards."
        />
        <div className="flex flex-wrap gap-2.5">
          <LiquidButton
            variant="glass"
            size="sm"
            onClick={loadOverview}
            disabled={loading}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </LiquidButton>
          <LiquidButton variant="glass" size="sm" onClick={exportCsv}>
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </LiquidButton>
          <LiquidButton variant="glass" size="sm" onClick={handleLogout}>
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </LiquidButton>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Bookings",
            value: data?.stats.totalBookings ?? 0,
            sub: `${data?.stats.pendingBookings ?? 0} pending • ${data?.stats.confirmedBookings ?? 0} confirmed`,
          },
          {
            label: "Booking Value",
            value: `$${(data?.stats.projectedRevenue ?? 0).toLocaleString()}`,
            sub: "Excludes cancelled slots",
          },
          {
            label: "Bridal Inquiries",
            value: data?.stats.totalBridalInquiries ?? 0,
            sub: `${data?.stats.newBridalInquiries ?? 0} awaiting response`,
          },
          {
            label: "Gift Card Volume",
            value: `$${(data?.stats.giftCardVolume ?? 0).toLocaleString()}`,
            sub: `${data?.stats.totalGiftCards ?? 0} vouchers created`,
          },
        ].map((card) => (
          <GlassCard key={card.label} tilt={false} className="p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6C48A]">
              {card.label}
            </p>
            <p className="mt-2 font-editorial text-4xl font-medium text-[#F8F5EF]">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-[#9AA6BC]">{card.sub}</p>
          </GlassCard>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Admin sections" className="flex flex-wrap gap-2">
          {[
            {
              key: "bookings" as TabKey,
              label: `Bookings (${data?.bookings.length ?? 0})`,
              icon: Calendar,
            },
            {
              key: "bridal" as TabKey,
              label: `Bridal (${data?.bridalInquiries.length ?? 0})`,
              icon: Heart,
            },
            {
              key: "gift-cards" as TabKey,
              label: `Gift Cards (${data?.giftCards.length ?? 0})`,
              icon: Gift,
            },
          ].map(({ key, label, icon: Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(key);
                  setStatusFilter("all");
                  setPendingDeleteKey(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "border border-[#E6C48A] bg-gradient-to-r from-[#F3DFBA] via-[#E6C48A] to-[#C99E5F] text-[#0B0F17]"
                    : "border border-[#E6C48A]/24 bg-[#111827]/65 text-[#D7DCE5] hover:border-[#E6C48A]/55"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E6C48A]" />
            <input
              type="search"
              aria-label="Search records"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, ref, service..."
              className="hl-input w-64 py-2 pl-10 text-xs"
            />
          </div>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="hl-input w-40 py-2 text-xs"
          >
            <option value="all" className="bg-[#0B0F17]">
              All statuses
            </option>
            {availableStatuses.map((s) => (
              <option key={s} value={s} className="bg-[#0B0F17]">
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {actionError && (
        <p className="mt-4 rounded-xl border border-[#F3A8A8]/40 bg-[#F3A8A8]/10 px-4 py-2.5 text-xs text-[#F3A8A8]">
          {actionError}
        </p>
      )}

      {/* Records List */}
      <div className="mt-6 space-y-4">
        {activeTab === "bookings" && (
          <>
            {filteredBookings.length === 0 ? (
              <GlassCard tilt={false} className="p-10 text-center text-sm text-[#9AA6BC]">
                No booking records match the current filter.
              </GlassCard>
            ) : (
              filteredBookings.map((b) => {
                const delKey = `bookings-${b.id}`;
                return (
                  <GlassCard key={b.id} tilt={false} className="p-5 sm:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#F3DFBA]">
                            {b.reference}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                              STATUS_BADGE_CLASSES[b.status] ?? STATUS_BADGE_CLASSES.pending
                            }`}
                          >
                            {b.status}
                          </span>
                          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#B6C0D2]">
                            {b.source}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl text-[#F8F5EF]">
                          {b.serviceName} —{" "}
                          <span className="text-champagne-gradient">
                            ${b.estimatedTotal}
                          </span>
                        </h3>
                        <p className="text-xs text-[#D7DCE5]">
                          {b.date} at {b.timeSlot} • {b.stylistName} ({b.durationMinutes} min)
                        </p>
                        <p className="text-xs text-[#B6C0D2]">
                          Guest: <span className="text-[#F8F5EF]">{b.guestName}</span> •{" "}
                          {b.guestPhone}
                          {b.guestEmail ? ` • ${b.guestEmail}` : ""}
                        </p>
                        {b.addOnNames.length > 0 && (
                          <p className="text-[11px] text-[#E6C48A]">
                            Add-Ons: {b.addOnNames.join(", ")}
                          </p>
                        )}
                        {b.notes && (
                          <p className="text-xs italic text-[#9AA6BC]">“{b.notes}”</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <select
                          aria-label={`Update status for ${b.reference}`}
                          value={b.status}
                          onChange={(e) =>
                            handleStatusChange(
                              "bookings",
                              b.id,
                              e.target.value as BookingStatus
                            )
                          }
                          className="hl-input w-36 py-2 text-xs"
                        >
                          {BOOKING_STATUSES.map((s) => (
                            <option key={s} value={s} className="bg-[#0B0F17]">
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                        {pendingDeleteKey === delKey ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleDelete("bookings", b.id)}
                              className="rounded-lg border border-[#F3A8A8]/50 bg-[#F3A8A8]/18 px-3 py-2 text-[11px] font-semibold text-[#F3A8A8]"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteKey(null)}
                              className="rounded-lg border border-white/15 px-2.5 py-2 text-[11px] text-[#B6C0D2]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Delete ${b.reference}`}
                            onClick={() => setPendingDeleteKey(delKey)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#B6C0D2] transition-colors hover:border-[#F3A8A8]/50 hover:text-[#F3A8A8]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                );
              })
            )}
          </>
        )}

        {activeTab === "bridal" && (
          <>
            {filteredBridal.length === 0 ? (
              <GlassCard tilt={false} className="p-10 text-center text-sm text-[#9AA6BC]">
                No bridal inquiries match the current filter.
              </GlassCard>
            ) : (
              filteredBridal.map((item) => {
                const delKey = `bridal-${item.id}`;
                return (
                  <GlassCard key={item.id} tilt={false} className="p-5 sm:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#F3DFBA]">
                            {item.reference}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                              STATUS_BADGE_CLASSES[item.status] ?? STATUS_BADGE_CLASSES.new
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl text-[#F8F5EF]">
                          {item.packageName} —{" "}
                          <span className="text-champagne-gradient">
                            {item.packagePrice}
                          </span>
                        </h3>
                        <p className="text-xs text-[#D7DCE5]">
                          Event Date: {item.eventDate} • Party Size: {item.partySize}
                        </p>
                        <p className="text-xs text-[#B6C0D2]">
                          Guest: <span className="text-[#F8F5EF]">{item.guestName}</span> •{" "}
                          {item.guestPhone}
                        </p>
                        {item.message && (
                          <p className="text-xs italic text-[#9AA6BC]">“{item.message}”</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <select
                          aria-label={`Update status for ${item.reference}`}
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(
                              "bridal",
                              item.id,
                              e.target.value as BridalStatus
                            )
                          }
                          className="hl-input w-36 py-2 text-xs"
                        >
                          {BRIDAL_STATUSES.map((s) => (
                            <option key={s} value={s} className="bg-[#0B0F17]">
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                        {pendingDeleteKey === delKey ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleDelete("bridal", item.id)}
                              className="rounded-lg border border-[#F3A8A8]/50 bg-[#F3A8A8]/18 px-3 py-2 text-[11px] font-semibold text-[#F3A8A8]"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteKey(null)}
                              className="rounded-lg border border-white/15 px-2.5 py-2 text-[11px] text-[#B6C0D2]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Delete ${item.reference}`}
                            onClick={() => setPendingDeleteKey(delKey)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#B6C0D2] transition-colors hover:border-[#F3A8A8]/50 hover:text-[#F3A8A8]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                );
              })
            )}
          </>
        )}

        {activeTab === "gift-cards" && (
          <>
            {filteredGiftCards.length === 0 ? (
              <GlassCard tilt={false} className="p-10 text-center text-sm text-[#9AA6BC]">
                No gift card orders match the current filter.
              </GlassCard>
            ) : (
              filteredGiftCards.map((g) => {
                const delKey = `gift-cards-${g.id}`;
                return (
                  <GlassCard key={g.id} tilt={false} className="p-5 sm:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#F3DFBA]">
                            {g.reference}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                              STATUS_BADGE_CLASSES[g.status] ?? STATUS_BADGE_CLASSES.pending
                            }`}
                          >
                            {g.status}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl text-[#F8F5EF]">
                          ${g.amount} Digital Voucher —{" "}
                          <span className="italic text-[#F3DFBA]">
                            {g.recipientName}
                          </span>
                        </h3>
                        <p className="text-xs text-[#D7DCE5]">
                          From: {g.senderName} • Scheduled Delivery: {g.deliveryDate}
                        </p>
                        {g.message && (
                          <p className="text-xs italic text-[#9AA6BC]">“{g.message}”</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <select
                          aria-label={`Update status for ${g.reference}`}
                          value={g.status}
                          onChange={(e) =>
                            handleStatusChange(
                              "gift-cards",
                              g.id,
                              e.target.value as GiftCardStatus
                            )
                          }
                          className="hl-input w-36 py-2 text-xs"
                        >
                          {GIFT_CARD_STATUSES.map((s) => (
                            <option key={s} value={s} className="bg-[#0B0F17]">
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                        {pendingDeleteKey === delKey ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleDelete("gift-cards", g.id)}
                              className="rounded-lg border border-[#F3A8A8]/50 bg-[#F3A8A8]/18 px-3 py-2 text-[11px] font-semibold text-[#F3A8A8]"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteKey(null)}
                              className="rounded-lg border border-white/15 px-2.5 py-2 text-[11px] text-[#B6C0D2]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Delete ${g.reference}`}
                            onClick={() => setPendingDeleteKey(delKey)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#B6C0D2] transition-colors hover:border-[#F3A8A8]/50 hover:text-[#F3A8A8]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                );
              })
            )}
          </>
        )}
      </div>
    </div>
  );
}
