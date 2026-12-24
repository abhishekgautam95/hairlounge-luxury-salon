import type { Metadata } from "next";
import { StylistsClient } from "@/components/StylistsClient";

export const metadata: Metadata = {
  title: "Our Stylists | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Meet the certified master colorists, creative directors, bridal leads, and precision cut specialists at HAIRLOUNGE.",
};

export default function StylistsPage() {
  return <StylistsClient />;
}
