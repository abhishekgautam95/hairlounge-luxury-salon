import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingClient } from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Online Booking | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Reserve your bespoke hair, balayage, keratin, bridal, or skin appointment online with instant reference confirmation.",
};

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 text-sm text-[#B6C0D2]">
          Loading booking atelier...
        </div>
      }
    >
      <BookingClient />
    </Suspense>
  );
}
