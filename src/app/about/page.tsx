import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { CopyAddressButton } from "@/components/CopyAddressButton";
import { EditorialDivider } from "@/components/EditorialDivider";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GlassCard } from "@/components/GlassCard";
import { LiquidButton } from "@/components/LiquidButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SalonStatusBadge } from "@/components/SalonStatusBadge";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About Us & Contact | HAIRLOUNGE — THE LUXURY SALON",
  description:
    "Discover the philosophy, sanctuary spaces, hours, and concierge contact details for HAIRLOUNGE — THE LUXURY SALON.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      {/* Story Split */}
      <section className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow="07 • About Us & Contact"
            title="Quiet Luxury, Built Around Your Hair Health"
            description="Founded as an antidote to rushed, noisy salon floors, HAIRLOUNGE merges architectural calm with internationally trained editorial artistry."
          />
          <p className="mt-5 text-sm leading-relaxed text-[#B6C0D2] sm:text-base">
            Every detail—from our low-ammonia vegan color bar and arched champagne-backlit mirrors to reclining hydro-spa basins—was designed to slow time down. We believe dimensional color, precision cutting, and skin radiance should look effortless long after you leave our chair.
          </p>

          <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3DFBA]">
            <ShieldCheck className="h-4 w-4 text-[#E6C48A]" />
            <span>Cruelty-Free Products • Certified Master Stylists</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <LiquidButton href="/booking" variant="gold" size="md">
              <span>Book Your Visit</span>
              <ArrowRight className="h-4 w-4" />
            </LiquidButton>
            <LiquidButton
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              size="md"
            >
              <Instagram className="h-4 w-4 text-[#E6C48A]" />
              <span>{siteConfig.links.instagramHandle}</span>
            </LiquidButton>
          </div>
        </div>

        <div className="lg:col-span-6">
          <GlassCard className="p-3">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.15rem]">
              <Image
                src="/images/salon-interior.jpg"
                alt="HAIRLOUNGE Flagship Sanctuary Interior"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </GlassCard>
        </div>
      </section>

      <EditorialDivider indexLabel="07.1 / ATELIER" className="pt-20 px-0 sm:px-0" />

      {/* Sanctuary Highlights */}
      <section className="pt-14">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Inside the Atelier"
            title="Sanctuary Highlights"
          />
        </RevealOnScroll>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.sanctuaryHighlights.map((item, idx) => (
            <RevealOnScroll key={item.title} delay={idx * 75}>
              <GlassCard className="group flex h-full flex-col p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.1rem]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 pt-5">
                  <h3 className="font-editorial text-2xl font-medium text-[#F8F5EF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6C0D2] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <EditorialDivider indexLabel="07.2 / VISIT" className="pt-20 px-0 sm:px-0" />

      {/* Branch Address, Hours & Map Slot */}
      <section className="pt-14">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Visit & Connect"
            title="Flagship Sanctuary Details"
            description="Find our flagship sanctuary address, concierge hours, and private valet details below."
          />
        </RevealOnScroll>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <GlassCard className="p-6">
              <MapPin className="h-5 w-5 text-[#E6C48A]" />
              <h3 className="mt-4 font-editorial text-2xl text-[#F8F5EF]">
                Address
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B6C0D2]">
                {siteConfig.branch.addressLine1}
                <br />
                {siteConfig.branch.addressLine2}
              </p>
              <p className="mt-3 text-xs text-[#9AA6BC]">
                {siteConfig.branch.parkingNote}
              </p>
              <CopyAddressButton
                text={`${siteConfig.branch.addressLine1}, ${siteConfig.branch.addressLine2}`}
              />
            </GlassCard>

            <GlassCard className="p-6">
              <Clock className="h-5 w-5 text-[#E6C48A]" />
              <h3 className="mt-4 font-editorial text-2xl text-[#F8F5EF]">
                Salon Hours
              </h3>
              <SalonStatusBadge className="mt-2.5" />
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#B6C0D2]">
                {siteConfig.branch.hours.map((h) => (
                  <li key={h.days}>
                    <span className="block font-semibold text-[#F3DFBA]">
                      {h.days}
                    </span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-6">
              <Phone className="h-5 w-5 text-[#E6C48A]" />
              <h3 className="mt-4 font-editorial text-2xl text-[#F8F5EF]">
                Direct Concierge
              </h3>
              <div className="mt-2 space-y-2 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="block text-[#F3DFBA] hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-[#B6C0D2] hover:text-[#F3DFBA]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E6C48A]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <MessageCircle className="h-5 w-5 text-[#E6C48A]" />
              <h3 className="mt-4 font-editorial text-2xl text-[#F8F5EF]">
                WhatsApp &amp; Social
              </h3>
              <div className="mt-3 flex flex-col gap-2.5">
                <LiquidButton
                  href={siteConfig.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="glass"
                  size="sm"
                >
                  Chat on WhatsApp
                </LiquidButton>
                <LiquidButton
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="glass"
                  size="sm"
                >
                  {siteConfig.links.instagramHandle}
                </LiquidButton>
              </div>
            </GlassCard>
          </div>

          {/* Map Embed Slot */}
          <div className="lg:col-span-6">
            <GlassCard className="h-full min-h-[360px] overflow-hidden p-3">
              <div className="relative h-full min-h-[336px] w-full overflow-hidden rounded-[1.15rem] border border-[#E6C48A]/20">
                <iframe
                  title="HAIRLOUNGE Flagship Location Map"
                  src={siteConfig.links.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[336px] w-full grayscale contrast-125 invert opacity-85"
                />
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-[#E6C48A]/40 bg-[#0B0F17]/88 px-4 py-2.5 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6C48A]">
                    {siteConfig.branch.label}
                  </p>
                  <p className="text-xs font-medium text-[#F8F5EF]">
                    {siteConfig.branch.addressLine1}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <EditorialDivider indexLabel="07.3 / FAQ" className="pt-20 px-0 sm:px-0" />

      {/* Interactive FAQ Accordion */}
      <section className="pt-14">
        <RevealOnScroll>
          <FaqAccordion />
        </RevealOnScroll>
      </section>
    </div>
  );
}
