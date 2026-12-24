"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient champagne glass cursor halo for desktop fine pointers.
 * Idle-aware: pauses requestAnimationFrame completely once the halo settles.
 * Disables automatically on touch devices or when prefers-reduced-motion is enabled.
 */
export function LuxuryCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovered = false;
    let running = false;
    let rafId = 0;

    const interactiveSelector =
      'a, button, [role="button"], [role="tab"], [role="slider"], input, select, textarea';

    const renderFrame = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.18;
      ringY += dy * 0.18;

      const scale = hovered ? 1.55 : 1;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.borderColor = hovered
        ? "rgba(243, 223, 186, 0.72)"
        : "rgba(230, 196, 138, 0.34)";
      ring.style.backgroundColor = hovered
        ? "rgba(230, 196, 138, 0.08)"
        : "transparent";

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        running = false;
      }
    };

    const scheduleFrame = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        ring.style.opacity = "1";
      }
      const target = e.target as HTMLElement | null;
      hovered = Boolean(target?.closest(interactiveSelector));
      scheduleFrame();
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-9 w-9 rounded-full border border-[#E6C48A]/35 opacity-0 shadow-[0_0_24px_rgba(230,196,138,0.16)] transition-[opacity,border-color,background-color] duration-200 md:block"
    />
  );
}
