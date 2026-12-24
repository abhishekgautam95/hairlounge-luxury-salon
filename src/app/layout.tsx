import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AmbientAurora } from "@/components/AmbientAurora";
import { Footer } from "@/components/Footer";
import { LuxuryCursor } from "@/components/LuxuryCursor";
import { MobileConciergeBar } from "@/components/MobileConciergeBar";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { QuickBookProvider } from "@/components/QuickBookDrawer";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://hairloungesalon.com"),
  title: {
    default: "HAIRLOUNGE — THE LUXURY SALON",
    template: "%s | HAIRLOUNGE",
  },
  description:
    "Where Artistry Meets Your Dimension. Bespoke balayage, architectural precision cuts, restorative hair rituals, and private bridal couture.",
  openGraph: {
    title: "HAIRLOUNGE — THE LUXURY SALON",
    description:
      "Bespoke dimensional balayage, architectural precision cuts, restorative hair rituals, and private bridal couture.",
    siteName: "HAIRLOUNGE",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HAIRLOUNGE — THE LUXURY SALON",
    description:
      "Bespoke dimensional balayage, architectural precision cuts, restorative hair rituals, and private bridal couture.",
  },
};

const salonJsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
  description: siteConfig.brand.description,
  url: "https://hairloungesalon.com",
  telephone: siteConfig.contact.phoneDisplay,
  email: siteConfig.contact.email,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.branch.addressLine1,
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10065",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:30",
      closes: "19:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "3400",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="obsidian-grain font-sans text-[#F8F5EF] antialiased selection:bg-[#E6C48A]/30 selection:text-[#F8F5EF]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonJsonLd) }}
        />
        <ScrollProgressBar />
        <LuxuryCursor />
        <AmbientAurora />
        <QuickBookProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#E6C48A] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#0B0F17]"
          >
            Skip to main content
          </a>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <MobileConciergeBar />
          </div>
        </QuickBookProvider>
      </body>
    </html>
  );
}
