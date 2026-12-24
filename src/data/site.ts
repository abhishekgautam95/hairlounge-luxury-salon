export const siteConfig = {
  brand: {
    name: "HAIRLOUNGE",
    tagline: "THE LUXURY SALON",
    monogram: "HL",
    heroEyebrow: "Atelier of Hair, Color & Aesthetics",
    heroTitle: "Where Artistry Meets Your Dimension.",
    heroSubtitle:
      "Bespoke dimensional balayage, architectural precision cuts, restorative hair rituals, and private bridal couture crafted inside a serene obsidian-and-gold sanctuary.",
    ratingBadge: {
      score: "4.9",
      reviews: "3,400+ Client Reviews",
      award: "Rated Best Luxury Salon 2026",
    },
    description:
      "An editorial hair and beauty sanctuary where master artistry, clean luxury formulations, and quiet architectural elegance come together.",
  },
  links: {
    instagram: "https://www.instagram.com/hairloungesalon",
    instagramHandle: "@hairloungesalon",
    whatsapp: "https://wa.me/15550192834", // Swap with real WhatsApp number
    booking: "/booking",
    mapsEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-73.9920%2C40.7520%2C-73.9720%2C40.7660&layer=mapnik", // Replace with real Google Maps embed URL
  },
  contact: {
    phoneDisplay: "+1 (555) 019-2834", // Replace with real phone number
    phoneHref: "tel:+15550192834",
    whatsappDisplay: "+1 (555) 019-2834",
    email: "concierge@hairloungesalon.com", // Replace with real email
  },
  branch: {
    label: "Flagship Atelier",
    addressLine1: "Suite 402, 718 Madison Avenue", // Replace with real branch address
    addressLine2: "Upper East Side, New York, NY 10065",
    parkingNote: "Complimentary valet & private bridal entrance available on request.",
    hours: [
      { days: "Tuesday – Friday", time: "10:00 AM – 8:00 PM" },
      { days: "Saturday – Sunday", time: "9:30 AM – 7:30 PM" },
      { days: "Monday", time: "By Private Appointment" },
    ],
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Stylists", href: "/stylists" },
    { label: "Bridal Suite", href: "/bridal" },
    { label: "Gallery", href: "/gallery" },
    { label: "About Us", href: "/about" },
  ],
  trustPillars: [
    {
      label: "Cruelty-Free Products",
      detail: "Ammonia-conscious, vegan-forward luxury color & bond care.",
    },
    {
      label: "Certified Master Stylists",
      detail: "12+ years average international editorial & color education.",
    },
    {
      label: "Private Sanctuary Suites",
      detail: "Quiet champagne-lit stations and an exclusive bridal lounge.",
    },
    {
      label: "Bespoke Consultation",
      detail: "Tailored undertone, face-frame, and hair-health mapping.",
    },
  ],
  metrics: [
    { value: "4.9", label: "Client Rating" },
    { value: "3,400+", label: "Verified Reviews" },
    { value: "14+", label: "Years of Mastery" },
    { value: "680+", label: "Bridal Suites Hosted" },
  ],
  pressPartners: [
    { name: "VOGUE", type: "editorial" },
    { name: "HARPER’S BAZAAR", type: "editorial" },
    { name: "ORIBE", type: "house" },
    { name: "KÉRASTASE", type: "house" },
    { name: "OLAPLEX", type: "house" },
    { name: "BALMAIN HAIR", type: "house" },
    { name: "ELLE", type: "editorial" },
    { name: "ALLURE", type: "editorial" },
  ],
  sanctuaryHighlights: [
    {
      title: "The Color Alchemy Bar",
      description:
        "Custom-formulated dimensional glosses, low-damage lighteners, and bond-building elixirs blended live to match your exact undertone.",
      image: "/images/balayage-process.jpg",
    },
    {
      title: "Quiet Architectural Lounge",
      description:
        "Arched champagne-lit mirrors, ergonomic leather chairs, single-origin espresso, and curated acoustics designed to dissolve the city outside.",
      image: "/images/salon-interior.jpg",
    },
    {
      title: "Botanical Ritual Sanctuary",
      description:
        "Reclining hydro-spa basins, warm charcoal linens, and restorative scalp-to-tip treatments that bring mirror shine back to stressed hair.",
      image: "/images/hair-ritual.jpg",
    },
  ],
} as const;
