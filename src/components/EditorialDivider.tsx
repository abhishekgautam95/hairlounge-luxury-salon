interface EditorialDividerProps {
  indexLabel?: string;
  className?: string;
}

export function EditorialDivider({
  indexLabel,
  className = "",
}: EditorialDividerProps) {
  return (
    <div
      className={`mx-auto flex max-w-7xl items-center gap-4 px-5 sm:gap-6 sm:px-8 ${className}`.trim()}
      aria-hidden={!indexLabel}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E6C48A]/28 to-[#E6C48A]/55" />
      <div className="flex items-center gap-3">
        <span className="hl-diamond shrink-0" />
        {indexLabel ? (
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E6C48A]/90">
            <span className="font-editorial text-xs italic text-[#F3DFBA]">HL</span>
            <span className="text-[#E6C48A]/40">•</span>
            <span>{indexLabel}</span>
          </span>
        ) : (
          <span className="font-editorial text-xs font-semibold tracking-[0.26em] text-[#F3DFBA]/85">
            HL
          </span>
        )}
        <span className="hl-diamond shrink-0" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E6C48A]/28 to-[#E6C48A]/55" />
    </div>
  );
}
