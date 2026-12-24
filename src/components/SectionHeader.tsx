interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  indexLabel?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  indexLabel,
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`.trim()}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#E6C48A]/30 bg-[#E6C48A]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F3DFBA] ${
          centered ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#E6C48A]" />
        {indexLabel && (
          <>
            <span className="text-[#E6C48A]">{indexLabel}</span>
            <span className="text-[#E6C48A]/45">/</span>
          </>
        )}
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-[#F8F5EF] sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#B6C0D2] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
