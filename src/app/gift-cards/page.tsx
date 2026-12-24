import type { Metadata } from "next";
import { GiftCardsClient } from "@/components/GiftCardsClient";

export const metadata: Metadata = {
  title: "Digital Gift Cards | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Send an obsidian-and-champagne digital voucher redeemable for bespoke hair color, restorative rituals, skin spa, and private bridal services.",
};

export default function GiftCardsPage() {
  return <GiftCardsClient />;
}
