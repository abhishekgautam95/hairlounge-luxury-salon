import type { Metadata } from "next";
import { BridalClient } from "@/components/BridalClient";

export const metadata: Metadata = {
  title: "Bridal Lounge | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Discover the private Bridal Suite at HAIRLOUNGE. Luxury bridal packages, preview trial sessions, and dedicated concierge consultation.",
};

export default function BridalPage() {
  return <BridalClient />;
}
