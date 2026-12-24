"use client";

import { useEffect, useState } from "react";

interface SalonStatus {
  isOpen: boolean;
  label: string;
}

function computeStatus(now: Date): SalonStatus {
  const day = now.getDay(); // 0 = Sun, 1 = Mon, 2..5 = Tue..Fri, 6 = Sat
  const minutes = now.getHours() * 60 + now.getMinutes();

  if (day >= 2 && day <= 5) {
    if (minutes >= 600 && minutes < 1200) {
      return { isOpen: true, label: "Open Today • Until 8:00 PM" };
    }
    if (minutes < 600) {
      return { isOpen: false, label: "Opens Today • 10:00 AM" };
    }
    return {
      isOpen: false,
      label: day === 5 ? "Opens Saturday • 9:30 AM" : "Opens Tomorrow • 10:00 AM",
    };
  }

  if (day === 6 || day === 0) {
    if (minutes >= 570 && minutes < 1170) {
      return { isOpen: true, label: "Open Today • Until 7:30 PM" };
    }
    if (minutes < 570) {
      return { isOpen: false, label: "Opens Today • 9:30 AM" };
    }
    return {
      isOpen: false,
      label: day === 6 ? "Opens Sunday • 9:30 AM" : "Monday • By Private Appt",
    };
  }

  // Monday
  return { isOpen: false, label: "Monday • Private Appointments Only" };
}

export function SalonStatusBadge({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<SalonStatus | null>(null);

  useEffect(() => {
    setStatus(computeStatus(new Date()));
    const timer = window.setInterval(() => setStatus(computeStatus(new Date())), 60000);
    return () => window.clearInterval(timer);
  }, []);

  if (!status) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/24 bg-[#111827]/70 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6C0D2] ${className}`.trim()}
      >
        <span className="h-2 w-2 rounded-full bg-[#E6C48A]/50" />
        <span>Flagship Atelier</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md ${
        status.isOpen
          ? "border-[#7CE3B5]/35 bg-[#7CE3B5]/10 text-[#C8F7E2]"
          : "border-[#E6C48A]/32 bg-[#E6C48A]/10 text-[#F3DFBA]"
      } ${className}`.trim()}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7CE3B5] opacity-75 motion-reduce:animate-none" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen ? "bg-[#7CE3B5]" : "bg-[#E6C48A]"
          }`}
        />
      </span>
      <span>{status.label}</span>
    </span>
  );
}
