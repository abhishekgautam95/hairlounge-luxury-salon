import Link from "next/link";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C48A]"
      aria-label="HAIRLOUNGE Home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6C48A]/45 bg-gradient-to-br from-[#E6C48A]/20 via-[#111827]/90 to-[#0B0F17] shadow-[0_0_24px_rgba(230,196,138,0.18)] transition-all duration-300 group-hover:border-[#E6C48A]/80 group-hover:shadow-[0_0_30px_rgba(230,196,138,0.34)]">
        <span className="font-editorial text-lg font-semibold tracking-tight text-[#F3DFBA]">
          {siteConfig.brand.monogram}
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-editorial text-lg font-semibold tracking-[0.22em] text-[#F8F5EF] sm:text-xl">
          {siteConfig.brand.name}
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-[#E6C48A]/85">
            {siteConfig.brand.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
