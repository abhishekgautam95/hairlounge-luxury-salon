import { ArrowLeft, Sparkles } from "lucide-react";
import { EditorialDivider } from "@/components/EditorialDivider";
import { GlassCard } from "@/components/GlassCard";
import { LiquidButton } from "@/components/LiquidButton";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[78vh] max-w-3xl items-center justify-center px-5 pt-28">
      <GlassCard active tilt={false} className="w-full p-10 text-center sm:p-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/35 bg-[#E6C48A]/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F3DFBA]">
          <Sparkles className="h-3.5 w-3.5 text-[#E6C48A]" />
          <span>404 • Sanctuary Not Found</span>
        </div>

        <p className="mt-6 font-editorial text-7xl font-medium leading-none text-champagne-gradient sm:text-8xl">
          404
        </p>

        <EditorialDivider className="my-6" />

        <h1 className="font-editorial text-4xl font-medium text-[#F8F5EF] sm:text-5xl">
          This Room Is Quiet Right Now.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#B6C0D2]">
          The page you are looking for has moved or does not exist. Return to the main lounge to explore our rituals, meet our stylists, or reserve online.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LiquidButton href="/" variant="gold" size="md">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </LiquidButton>
          <LiquidButton href="/services" variant="glass" size="md">
            Explore Services
          </LiquidButton>
          <LiquidButton href="/booking" variant="glass" size="md">
            Book Appointment
          </LiquidButton>
        </div>
      </GlassCard>
    </div>
  );
}
