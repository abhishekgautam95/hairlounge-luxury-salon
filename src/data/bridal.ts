export interface BridalPackage {
  id: string;
  name: string;
  tier: string;
  price: string;
  duration: string;
  subtitle: string;
  highlighted?: boolean;
  trialDetail: string;
  inclusions: string[];
  image: string;
}

export const bridalPackages: BridalPackage[] = [
  {
    id: "classic-bride",
    name: "The Classic Bride",
    tier: "Tier 01",
    price: "$650",
    duration: "Trial + Wedding Morning",
    subtitle: "Refined editorial elegance for the bride seeking serene, timeless beauty.",
    trialDetail: "Includes a 90-minute private preview session 4–6 weeks prior.",
    inclusions: [
      "Private Bridal Suite seating with refreshments",
      "Bespoke couture updo or sculpted Hollywood waves",
      "Veil, dupatta, or heirloom headpiece anchoring",
      "Humidity-shielding gloss & hold architecture",
      "Curated touch-up kit for ceremony & reception",
    ],
    image: "/images/bridal-classic.jpg",
  },
  {
    id: "royal-couture",
    name: "The Royal Couture Package",
    tier: "Tier 02 • Signature",
    price: "$1,450",
    duration: "Full Multi-Event Experience",
    subtitle: "Our most comprehensive private suite curation covering prep, ceremony, and evening look change.",
    highlighted: true,
    trialDetail: "Includes two full styling & gloss preview sessions plus custom pre-wedding calendar.",
    inclusions: [
      "Dedicated Creative Director & Bridal Specialist duo",
      "Pre-wedding Dimensional Gloss & 24K Hair Spa Ritual",
      "Champagne Glow Sculpting Facial 7 days prior",
      "Ceremony hairstyle + reception second-look restyle",
      "Custom hair extension blending & luxury pinning",
      "Exclusive suite buyout with artisanal brunch & champagne",
    ],
    image: "/images/bridal-hero.jpg",
  },
  {
    id: "bridal-party",
    name: "Bridal Party Styling",
    tier: "Tier 03 • Group Suite",
    price: "From $210 / guest",
    duration: "Minimum 3 Guests",
    subtitle: "Coordinated, effortless editorial hair & glow finishes for mothers, sisters, and bridesmaids.",
    trialDetail: "Optional group moodboard consultation with your assigned Bridal Lead.",
    inclusions: [
      "Synchronized multi-stylist booking for seamless timing",
      "Choice of editorial blowout, soft waves, or sleek updo",
      "Complimentary botanical shine mist & prep",
      "Private lounge robe service & champagne toast",
      "Dedicated wedding morning timeline concierge",
    ],
    image: "/images/salon-interior.jpg",
  },
];

export const bridalTimeline = [
  {
    phase: "3 – 6 Months Prior",
    title: "Color & Health Blueprint",
    detail: "Private consultation to map dimensional color toning, hair growth trim cadence, and extension shade matching.",
  },
  {
    phase: "4 – 6 Weeks Prior",
    title: "The Couture Trial",
    detail: "Bring your dress neckline photos, veil, and jewelry to test your exact silhouette under warm and daylight lighting.",
  },
  {
    phase: "7 – 10 Days Prior",
    title: "Gloss & Radiance Prep",
    detail: "Lock in mirror shine with a dimensional gloss melt, restorative botanical spa ritual, and Champagne Glow facial.",
  },
  {
    phase: "Wedding Morning",
    title: "The Private Suite",
    detail: "Arrive to a calm, candlelit sanctuary with curated playlists, refreshments, and unhurried master artistry.",
  },
];
