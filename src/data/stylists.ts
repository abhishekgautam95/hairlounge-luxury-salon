export interface Stylist {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  bio: string;
  quote: string;
  portrait: string;
  instagramHandle?: string;
  featuredServiceId: string;
  nextAvailable: string;
}

export const stylists: Stylist[] = [
  {
    id: "elena-r",
    name: "Elena R.",
    role: "Master Colorist",
    experience: "14 Years Experience",
    specialties: ["Dimensional Balayage", "Lived-In Blondes", "Color Correction"],
    bio: "Trained in Milan and New York, Elena approaches hair color like fine oil painting—crafting luminous, seamless blends engineered to evolve gracefully between visits.",
    quote: "True luxury color looks effortless in daylight and radiant under candlelight.",
    portrait: "/images/stylist-elena.jpg",
    instagramHandle: "@hairloungesalon",
    featuredServiceId: "signature-balayage",
    nextAvailable: "Tomorrow • 11:15 AM",
  },
  {
    id: "marcus-k",
    name: "Marcus K.",
    role: "Creative Director",
    experience: "16 Years Experience",
    specialties: ["Editorial Styling", "Architectural Cuts", "Runway Direction"],
    bio: "Former backstage lead for international fashion weeks, Marcus curates Hairlounge's signature aesthetic—clean lines, weightless movement, and tailored confidence.",
    quote: "Great hair should never announce the salon; it should frame the person wearing it.",
    portrait: "/images/stylist-marcus.jpg",
    instagramHandle: "@hairloungesalon",
    featuredServiceId: "architectural-precision-cut",
    nextAvailable: "Thu • 2:00 PM",
  },
  {
    id: "priya-n",
    name: "Priya N.",
    role: "Bridal & Texture Specialist",
    experience: "12 Years Experience",
    specialties: ["Bridal Couture", "Silk Keratin", "Sculpted Waves"],
    bio: "Renowned for intricate heirloom-ready updos and ultra-glossy Hollywood waves, Priya leads the private Bridal Lounge with calm precision and obsessive detail.",
    quote: "Your wedding hair should feel weightless at midnight and timeless in every photograph.",
    portrait: "/images/stylist-priya.jpg",
    instagramHandle: "@hairloungesalon",
    featuredServiceId: "bridal-couture-styling",
    nextAvailable: "Fri • 12:30 PM",
  },
  {
    id: "julian-v",
    name: "Julian V.",
    role: "Precision Cut Specialist",
    experience: "11 Years Experience",
    specialties: ["The Glass Bob", "Dry Texture Carving", "Bespoke Men's Tailoring"],
    bio: "A geometric purist educated in London, Julian creates razor-sharp bobs, sculpted layers, and effortlessly structured silhouettes that hold shape effortlessly.",
    quote: "When the geometry of a cut is exact, styling takes five minutes instead of fifty.",
    portrait: "/images/stylist-julian.jpg",
    instagramHandle: "@hairloungesalon",
    featuredServiceId: "glass-bob-restyling",
    nextAvailable: "Tomorrow • 3:30 PM",
  },
];
