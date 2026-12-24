export function AmbientAurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict]"
    >
      {/* Primary drifting champagne-gold orb */}
      <div className="aurora-orb-1 absolute -left-24 top-[6%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(230,196,138,0.16)_0%,rgba(201,158,95,0.06)_45%,transparent_72%)] blur-[90px]" />
      {/* Secondary drifting warm amber orb */}
      <div className="aurora-orb-2 absolute -right-28 top-[28%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(201,158,95,0.14)_0%,rgba(230,196,138,0.05)_48%,transparent_74%)] blur-[110px]" />
      {/* Deep lower champagne shimmer orb */}
      <div className="aurora-orb-3 absolute bottom-[-10%] left-[28%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(243,223,186,0.11)_0%,rgba(201,158,95,0.04)_50%,transparent_74%)] blur-[100px]" />
    </div>
  );
}
