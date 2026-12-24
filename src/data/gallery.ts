export type GalleryCategory =
  | "All"
  | "Balayage"
  | "Precision Cuts"
  | "Before & After"
  | "Bridal"
  | "Salon Vibe";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  aspect: "portrait" | "landscape" | "square";
  stylistName: string;
  serviceId?: string;
  instagramUrl: string;
  beforeAfterNote?: string;
  beforeImage?: string; // Optional dedicated "before" photo URL; falls back to styled tone preview
  beforeFilter?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Balayage",
  "Precision Cuts",
  "Before & After",
  "Bridal",
  "Salon Vibe",
];

// Swap any `image`, `caption`, and `instagramUrl` here with live @hairloungesalon posts.
export const galleryItems: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Honey Champagne Balayage",
    category: "Balayage",
    caption:
      "Dimensional honey-champagne waves hand-painted for effortless movement and candlelit warmth. Finished with our Molecular Bond Gloss.",
    image: "/images/hero-portrait.jpg",
    aspect: "portrait",
    stylistName: "Elena R.",
    serviceId: "signature-balayage",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-02",
    title: "The Obsidian & Gold Sanctuary",
    category: "Salon Vibe",
    caption:
      "Step inside the flagship atelier—arched champagne-backlit mirrors, sculptural leather seating, and calm architectural acoustics.",
    image: "/images/salon-interior.jpg",
    aspect: "landscape",
    stylistName: "Hairlounge Atelier",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-03",
    title: "Architectural Glass Bob",
    category: "Precision Cuts",
    caption:
      "Razor-sharp jawline shaping on deep espresso hair, sealed with our anti-humidity liquid shine press.",
    image: "/images/cut-precision.jpg",
    aspect: "landscape",
    stylistName: "Julian V.",
    serviceId: "glass-bob-restyling",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-04",
    title: "Couture Silk Chignon",
    category: "Bridal",
    caption:
      "Timeless low sculptural chignon anchored for all-day weightless wear and accented with brushed champagne-gold pearl pins.",
    image: "/images/bridal-hero.jpg",
    aspect: "landscape",
    stylistName: "Priya N.",
    serviceId: "bridal-couture-styling",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-05",
    title: "Live Foil Craftsmanship",
    category: "Before & After",
    caption:
      "From flat single-tone brunette to luminous multi-dimensional champagne ribbons in one integrity-first 3-hour session.",
    image: "/images/balayage-process.jpg",
    aspect: "landscape",
    stylistName: "Elena R.",
    serviceId: "full-color-correction",
    beforeAfterNote: "Transformation: Brassiness Neutralized • +3 Dimension Levels",
    beforeFilter: "saturate(0.32) contrast(0.92) brightness(0.76) sepia(0.28)",
    beforeLabel: "Before • Brassy Base",
    afterLabel: "After • Champagne Ribbons",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-06",
    title: "Hollywood Reception Waves",
    category: "Bridal",
    caption:
      "Brushed-out sculptural brunette waves paired with a delicate botanical gold comb for black-tie reception radiance.",
    image: "/images/bridal-classic.jpg",
    aspect: "landscape",
    stylistName: "Priya N.",
    serviceId: "hollywood-bridal-waves",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-07",
    title: "Mirror-Gloss Keratin Transformation",
    category: "Before & After",
    caption:
      "Frizz-prone, heat-stressed lengths revived into liquid silk through our formaldehyde-free amino smoothing ritual.",
    image: "/images/hair-ritual.jpg",
    aspect: "landscape",
    stylistName: "Marcus K.",
    serviceId: "silk-keratin-ritual",
    beforeAfterNote: "Transformation: 16-Week Frizz Control • High-Reflectivity Finish",
    beforeFilter: "saturate(0.36) contrast(0.86) brightness(0.78) blur(0.6px)",
    beforeLabel: "Before • Dull & Frizz-Prone",
    afterLabel: "After • Mirror-Gloss Silk",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-08",
    title: "Champagne Glow Spa Tray",
    category: "Salon Vibe",
    caption:
      "Botanical amber elixirs, gold gua sha sculpting tools, and warm charcoal linens prepped before a private skin ritual.",
    image: "/images/skin-aesthetics.jpg",
    aspect: "landscape",
    stylistName: "Hairlounge Spa",
    serviceId: "champagne-glow-facial",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-09",
    title: "Studio Editorial — Soft Dimension",
    category: "Balayage",
    caption:
      "Warm chestnut base melted seamlessly into brushed gold face-framing lights designed to flatter evening warm tones.",
    image: "/images/stylist-elena.jpg",
    aspect: "portrait",
    stylistName: "Elena R.",
    serviceId: "dimensional-gloss-melt",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
  {
    id: "gal-10",
    title: "Creative Director Signature Finish",
    category: "Precision Cuts",
    caption:
      "Clean architectural texture and effortless tailored movement shaped for zero-fuss morning styling.",
    image: "/images/stylist-marcus.jpg",
    aspect: "portrait",
    stylistName: "Marcus K.",
    serviceId: "architectural-precision-cut",
    instagramUrl: "https://www.instagram.com/hairloungesalon",
  },
];
