import { siteConfig } from "@/data/site";

export function PressMarquee() {
  const items = [...siteConfig.pressPartners, ...siteConfig.pressPartners];

  return (
    <section
      aria-label="Featured press and luxury partner houses"
      className="marquee-wrapper relative overflow-hidden border-y border-[#E6C48A]/18 bg-[#070A10]/55 py-5 backdrop-blur-md"
    >
      {/* Side vignette fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0B0F17] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0B0F17] to-transparent sm:w-32"
      />

      <div className="animate-marquee items-center">
        {items.map((partner, idx) => (
          <div
            key={`${partner.name}-${idx}`}
            className="flex shrink-0 items-center gap-8 px-4 sm:gap-12 sm:px-6"
            aria-hidden={idx >= siteConfig.pressPartners.length}
          >
            <span
              className={`whitespace-nowrap transition-colors hover:text-[#F3DFBA] ${
                partner.type === "editorial"
                  ? "font-editorial text-lg font-medium tracking-[0.26em] text-[#E6C48A]/85 sm:text-xl"
                  : "text-xs font-semibold tracking-[0.32em] text-[#D7DCE5]/75 sm:text-[13px]"
              }`}
            >
              {partner.name}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 border border-[#E6C48A]/55 bg-[#E6C48A]/20" />
          </div>
        ))}
      </div>
    </section>
  );
}
