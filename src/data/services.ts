export type ServiceCategory =
  | "All"
  | "Hair"
  | "Color & Balayage"
  | "Keratin & Treatments"
  | "Bridal"
  | "Skin & Spa"
  | "Packages";

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "All">;
  duration: string;
  price: string; // Configurable display price slot (e.g., "$280" or "From $280")
  priceValue: number; // Numeric estimate for booking summary calculations
  description: string;
  highlights: string[];
  image: string;
  featured?: boolean;
  badge?: string;
}

export interface SignatureShowcase {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  duration: string;
  priceHint: string;
  image: string;
  serviceId: string;
  highlights: string[];
}

export interface RitualAddOn {
  id: string;
  name: string;
  description: string;
  priceValue: number;
  priceLabel: string;
  durationLabel?: string;
  badge?: string;
}

export const bookingAddOns: RitualAddOn[] = [
  {
    id: "bond-rebuilding-gloss",
    name: "Bond-Rebuilding Gloss",
    description: "Molecular peptide glaze that seals cuticles for mirror reflection and color longevity.",
    priceValue: 45,
    priceLabel: "+ $45",
    durationLabel: "+15 min",
    badge: "Most Popular",
  },
  {
    id: "aromatherapy-scalp-ritual",
    name: "Aromatherapy Scalp Ritual",
    description: "Warm botanical oil pressure-point massage with eucalyptus steam infusion.",
    priceValue: 35,
    priceLabel: "+ $35",
    durationLabel: "+15 min",
  },
  {
    id: "micro-mist-silk",
    name: "Micro-Mist Silk Infusion",
    description: "Ultrasonic hydration mist that locks amino proteins deep inside stressed strands.",
    priceValue: 55,
    priceLabel: "+ $55",
    durationLabel: "+20 min",
  },
  {
    id: "vintage-champagne",
    name: "Complimentary Vintage Champagne",
    description: "Chilled glass served in crystal beside your arched mirror station (or zero-proof sparkling tea).",
    priceValue: 0,
    priceLabel: "+ $0",
    badge: "Complimentary",
  },
  {
    id: "single-origin-espresso",
    name: "Artisanal Espresso Service",
    description: "Single-origin double espresso, oat cortado, or ceremonial matcha upon arrival.",
    priceValue: 0,
    priceLabel: "+ $0",
    badge: "Complimentary",
  },
];

export const serviceCategories: ServiceCategory[] = [
  "All",
  "Hair",
  "Color & Balayage",
  "Keratin & Treatments",
  "Bridal",
  "Skin & Spa",
  "Packages",
];

export const signatureShowcaseItems: SignatureShowcase[] = [
  {
    id: "sig-balayage",
    title: "Hair Design & Balayage",
    eyebrow: "01 • Signature Craft",
    summary:
      "Hand-painted lived-in ribbons, seamless root melts, and architectural precision cuts tailored to your bone structure and movement.",
    duration: "150 – 210 min",
    priceHint: "From $280",
    image: "/images/balayage-process.jpg",
    serviceId: "signature-balayage",
    highlights: ["Custom undertone gloss", "Bond-builder protection", "Editorial blowout finish"],
  },
  {
    id: "sig-rituals",
    title: "Advanced Hair Rituals",
    eyebrow: "02 • Restorative Care",
    summary:
      "Deep keratin smoothing, silk-gloss lamination, and microscopic scalp therapies designed to restore mirror reflectivity and strength.",
    duration: "90 – 150 min",
    priceHint: "From $180",
    image: "/images/hair-ritual.jpg",
    serviceId: "silk-keratin-ritual",
    highlights: ["Formaldehyde-free silk smoothing", "Thermal botanical seal", "Zero-frizz longevity"],
  },
  {
    id: "sig-bridal",
    title: "The Bridal Lounge",
    eyebrow: "03 • Private Couture",
    summary:
      "An exclusive champagne-lit bridal suite for timeless chignons, sculpted Hollywood waves, luminous makeup, and curated party styling.",
    duration: "Full Suite Experience",
    priceHint: "Packages from $650",
    image: "/images/bridal-hero.jpg",
    serviceId: "bridal-couture-styling",
    highlights: ["Dedicated trial session", "Veil & hairpin anchoring", "Private concierge team"],
  },
  {
    id: "sig-skin",
    title: "Skin & Aesthetics",
    eyebrow: "04 • Luminous Rituals",
    summary:
      "Sculpting gua sha facials, glass-skin hydration infusions, and serene aromatherapy treatments crafted for camera-ready radiance.",
    duration: "60 – 90 min",
    priceHint: "From $165",
    image: "/images/skin-aesthetics.jpg",
    serviceId: "champagne-glow-facial",
    highlights: ["Lymphatic contour massage", "Peptide & LED infusion", "Botanical calm mask"],
  },
];

export const services: ServiceItem[] = [
  {
    id: "signature-balayage",
    name: "Signature Hand-Painted Balayage",
    category: "Color & Balayage",
    duration: "180 min",
    price: "From $320",
    priceValue: 320,
    description:
      "Bespoke dimensional blonding or caramel-espresso ribbons painted freehand for soft, sun-lit grow-out and effortless luxury.",
    highlights: ["Custom gloss toner", "Bond-repair additive", "Luxury blow-dry & wave finish"],
    image: "/images/balayage-process.jpg",
    featured: true,
    badge: "Most Requested",
  },
  {
    id: "dimensional-gloss-melt",
    name: "Dimensional Gloss & Root Melt",
    category: "Color & Balayage",
    duration: "90 min",
    price: "From $165",
    priceValue: 165,
    description:
      "A velvety demi-permanent color refresh that neutralizes brassiness, deepens root dimension, and coats hair in liquid champagne shine.",
    highlights: ["Ammonia-free pigment veil", "Color-lock rinse", "Silk blowout"],
    image: "/images/hero-portrait.jpg",
  },
  {
    id: "full-color-correction",
    name: "Bespoke Color Transformation",
    category: "Color & Balayage",
    duration: "240 min",
    price: "From $450",
    priceValue: 450,
    description:
      "Multi-step corrective or dramatic tonal shift engineered carefully with integrity-first bond science and layered toning.",
    highlights: ["Extended diagnostic consult", "Dual bond-builder protocol", "Take-home care guide"],
    image: "/images/balayage-process.jpg",
    badge: "Master Level",
  },
  {
    id: "architectural-precision-cut",
    name: "Architectural Precision Cut",
    category: "Hair",
    duration: "75 min",
    price: "From $135",
    priceValue: 135,
    description:
      "Tailored dry-and-wet sculptural cutting calibrated to your natural texture, parting, and facial geometry for graceful movement.",
    highlights: ["Diagnostic consultation", "Aromatherapy scalp wash", "Editorial finish"],
    image: "/images/cut-precision.jpg",
    featured: true,
    badge: "Signature",
  },
  {
    id: "glass-bob-restyling",
    name: "The Glass Bob Restyling",
    category: "Hair",
    duration: "90 min",
    price: "From $155",
    priceValue: 155,
    description:
      "Razor-clean silhouette shaping finished with a humidity-shielding sleek press for reflective, editorial edge.",
    highlights: ["Neckline precision detailing", "Anti-humidity serum seal", "Styling lesson"],
    image: "/images/cut-precision.jpg",
  },
  {
    id: "editorial-blowout-waves",
    name: "Editorial Blowout & Sculpted Waves",
    category: "Hair",
    duration: "60 min",
    price: "From $95",
    priceValue: 95,
    description:
      "Red-carpet volume, smooth sleek glass hair, or brushed-out soft waves designed to hold beautifully through evening events.",
    highlights: ["Relaxing head massage", "Heat-protectant infusion", "Pin-set longevity finish"],
    image: "/images/hero-portrait.jpg",
  },
  {
    id: "silk-keratin-ritual",
    name: "Silk Keratin Smoothing Ritual",
    category: "Keratin & Treatments",
    duration: "150 min",
    price: "From $340",
    priceValue: 340,
    description:
      "Formaldehyde-free botanical amino complex that calms frizz, softens curl memory, and delivers mirror shine for up to 16 weeks.",
    highlights: ["Custom heat calibration", "Zero harsh fumes", "Same-day sleekness"],
    image: "/images/hair-ritual.jpg",
    featured: true,
    badge: "Best Seller",
  },
  {
    id: "obsidian-bond-repair",
    name: "Molecular Bond & Scalp Ritual",
    category: "Keratin & Treatments",
    duration: "75 min",
    price: "From $180",
    priceValue: 180,
    description:
      "Micro-mist hydration paired with peptide bond reconstruction and deep purifying scalp exfoliation inside our quiet hydro lounge.",
    highlights: ["Micro-camera scalp check", "Warm steam infusion", "Pressure-point massage"],
    image: "/images/hair-ritual.jpg",
  },
  {
    id: "gold-elixir-hair-spa",
    name: "24K Botanical Gloss Hair Spa",
    category: "Keratin & Treatments",
    duration: "60 min",
    price: "From $140",
    priceValue: 140,
    description:
      "Restorative camellia, argan, and silk-protein masque wrapped in warm charcoal linens for weightless softness and luminosity.",
    highlights: ["Hot towel wrap", "Neck & shoulder release", "Frizz-free finish"],
    image: "/images/hair-ritual.jpg",
  },
  {
    id: "bridal-couture-styling",
    name: "Bridal Couture Hair & Trial",
    category: "Bridal",
    duration: "180 min",
    price: "From $650",
    priceValue: 650,
    description:
      "Private suite experience featuring a full preview styling consultation and wedding-day couture hair architecture.",
    highlights: ["90-min preview trial", "Veil & heirloom pin placement", "Champagne welcome"],
    image: "/images/bridal-hero.jpg",
    featured: true,
    badge: "Private Suite",
  },
  {
    id: "hollywood-bridal-waves",
    name: "Sculpted Bridal Waves & Finish",
    category: "Bridal",
    duration: "120 min",
    price: "From $380",
    priceValue: 380,
    description:
      "Timeless luminous waves with hidden internal structure and humidity-resistant hold for receptions, sangeets, and black-tie galas.",
    highlights: ["Extension blending", "Custom comb placement", "Touch-up kit included"],
    image: "/images/bridal-classic.jpg",
  },
  {
    id: "champagne-glow-facial",
    name: "Champagne Glow Sculpting Facial",
    category: "Skin & Spa",
    duration: "75 min",
    price: "From $195",
    priceValue: 195,
    description:
      "Lymphatic gold gua sha sculpting, gentle enzymatic resurfacing, and peptide-infused hydration for instant glass-skin luminosity.",
    highlights: ["Double botanical cleanse", "Gold gua sha lift", "LED light recovery"],
    image: "/images/skin-aesthetics.jpg",
    featured: true,
  },
  {
    id: "hydro-radiance-infusion",
    name: "Hydro-Radiance Oxygen Infusion",
    category: "Skin & Spa",
    duration: "60 min",
    price: "From $165",
    priceValue: 165,
    description:
      "Event-prep calming mist facial using hyaluronic spheres and niacinamide serums to plump fine lines without redness or downtime.",
    highlights: ["Zero downtime glow", "Cooling cryo globes", "Lip & eye revival"],
    image: "/images/skin-aesthetics.jpg",
  },
  {
    id: "lounge-signature-day",
    name: "The Hairlounge Renewal Day",
    category: "Packages",
    duration: "270 min",
    price: "$540",
    priceValue: 540,
    description:
      "Our signature head-to-toe editorial reset combining a Precision Cut, Dimensional Gloss, Botanical Hair Spa, and Glow Facial.",
    highlights: ["4 curated luxury rituals", "Artisanal refreshments", "Save $135 vs. à la carte"],
    image: "/images/salon-interior.jpg",
    badge: "Curated Package",
  },
  {
    id: "bridal-prep-edit",
    name: "Pre-Wedding Luminosity Edit",
    category: "Packages",
    duration: "240 min",
    price: "$620",
    priceValue: 620,
    description:
      "Recommended 10 days before your ceremony: bespoke gloss refresh, silk hair spa, precision trim, and sculpting glow facial.",
    highlights: ["Color & shine lock", "Skin radiance prep", "Priority bridal stylist"],
    image: "/images/bridal-classic.jpg",
    badge: "Bride Favorite",
  },
];
