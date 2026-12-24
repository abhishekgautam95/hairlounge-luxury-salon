"use client";

import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] bg-transparent"
    >
      <div
        className="relative h-full w-full origin-left bg-gradient-to-r from-[#C99E5F]/40 via-[#E6C48A] to-[#F8E9CB] shadow-[0_0_12px_rgba(230,196,138,0.75)] transition-transform duration-75 ease-out motion-reduce:transition-none"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      >
        <span
          className={`absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#FFF7E6] shadow-[0_0_12px_#E6C48A,0_0_24px_rgba(230,196,138,0.9)] transition-opacity duration-200 ${
            progress > 0.01 ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
