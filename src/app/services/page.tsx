import type { Metadata } from "next";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services & Pricing | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Explore bespoke hair design, hand-painted balayage, silk keratin smoothing, bridal couture, and sculpting skin aesthetics.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
