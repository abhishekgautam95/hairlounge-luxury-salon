import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery & Lookbook | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Explore dimensional balayage, architectural precision cuts, bridal couture, and sanctuary interiors from @hairloungesalon.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
