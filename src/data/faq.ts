export type FaqCategory = "All" | "Appointments" | "Color & Care" | "Bridal";

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "All">;
  question: string;
  answer: string;
}

export const faqCategories: FaqCategory[] = [
  "All",
  "Appointments",
  "Color & Care",
  "Bridal",
];

export const faqItems: FaqItem[] = [
  {
    id: "faq-01",
    category: "Appointments",
    question: "How far in advance should I reserve my chair?",
    answer:
      "For weekday precision cuts and glosses, 1–2 weeks is ideal. For weekend dimensional balayage or master colorists, we recommend reserving 3–4 weeks ahead. Last-minute openings are shared via our WhatsApp concierge.",
  },
  {
    id: "faq-02",
    category: "Appointments",
    question: "What is your rescheduling & cancellation policy?",
    answer:
      "We kindly ask for 24 hours' notice to reschedule or cancel standard appointments so we may offer the chair to our waitlist. Private bridal suite buyouts require 14 days' notice.",
  },
  {
    id: "faq-03",
    category: "Appointments",
    question: "Is valet parking or private entry available?",
    answer:
      "Yes—complimentary curbside valet is available at our Madison Avenue entrance Tuesday through Sunday. Brides and VIP guests may request our quiet private arrival corridor.",
  },
  {
    id: "faq-04",
    category: "Color & Care",
    question: "How should I prepare my hair before a balayage session?",
    answer:
      "Arrive with clean, dry hair styled down (free of heavy oils or dry shampoo) so our colorist can evaluate your natural undertone and fall pattern. Avoid root touch-up sprays on the morning of your visit.",
  },
  {
    id: "faq-05",
    category: "Color & Care",
    question: "Are your keratin & color formulations ammonia-free and cruelty-free?",
    answer:
      "All glosses, toning veils, and our Silk Keratin Smoothing Ritual are formaldehyde-free, cruelty-free, and paired with peptide bond-protection to preserve strength and mirror reflectivity.",
  },
  {
    id: "faq-06",
    category: "Color & Care",
    question: "How long does dimensional balayage typically last?",
    answer:
      "Because we melt the root softly and paint fine interior ribbons, most guests visit for a full balayage refresh every 16–20 weeks, with a quick 60–90 minute Dimensional Gloss Melt in between to keep tones luminous.",
  },
  {
    id: "faq-07",
    category: "Bridal",
    question: "When should I book my Bridal Suite trial session?",
    answer:
      "We recommend scheduling your private couture trial 4–6 weeks before your ceremony. Bring photos of your dress neckline, jewelry, and veil so we can test pinning architecture and lighting balance together.",
  },
  {
    id: "faq-08",
    category: "Bridal",
    question: "Can my bridal party get ready together inside the sanctuary?",
    answer:
      "Absolutely. Our private Bridal Suite comfortably seats up to 10 guests with synchronized multi-stylist timing, robe service, single-origin espresso, and chilled vintage champagne.",
  },
];
