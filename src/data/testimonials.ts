export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientMeta: string;
  treatment: string;
  stylistName: string;
  rating: number;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "rev-01",
    quote:
      "I have visited salons across Milan and New York, yet nothing compares to the calm precision here. My honey-champagne balayage still looks candlelit and dimensional four months later—zero harsh grow-out lines.",
    clientName: "Ananya M.",
    clientMeta: "Verified Client • Returning Guest",
    treatment: "Couture Balayage by Elena R.",
    stylistName: "Elena R.",
    rating: 5,
    date: "November 2026",
  },
  {
    id: "rev-02",
    quote:
      "Booking the private Bridal Lounge felt like stepping into an editorial sanctuary. Priya anchored my chignon and pearl pins with such lightness that I danced past midnight without a single strand out of place.",
    clientName: "Sophia L.",
    clientMeta: "Verified Bride • Full Suite",
    treatment: "Bridal Couture Styling by Priya N.",
    stylistName: "Priya N.",
    rating: 5,
    date: "October 2026",
  },
  {
    id: "rev-03",
    quote:
      "Julian gave me the sharpest Glass Bob of my life. It genuinely dries sleek in five minutes flat—and the obsidian-and-gold lounge with chilled sparkling tea made the whole afternoon feel restorative.",
    clientName: "Camille D.",
    clientMeta: "Verified Client • Upper East Side",
    treatment: "The Glass Bob Restyling by Julian V.",
    stylistName: "Julian V.",
    rating: 5,
    date: "December 2026",
  },
  {
    id: "rev-04",
    quote:
      "After years of heat damage, the Silk Keratin Smoothing Ritual and Molecular Bond Gloss brought mirror shine back on day one. No harsh fumes, zero heaviness—just effortless liquid silk.",
    clientName: "Meera K.",
    clientMeta: "Verified Client • Membership Guest",
    treatment: "Silk Keratin Ritual by Marcus K.",
    stylistName: "Marcus K.",
    rating: 5,
    date: "November 2026",
  },
];
