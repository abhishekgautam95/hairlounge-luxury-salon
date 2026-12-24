"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  afterImage: string;
  beforeImage?: string;
  beforeFilter?: string;
  alt: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectClassName?: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  afterImage,
  beforeImage,
  beforeFilter = "saturate(0.32) contrast(0.9) brightness(0.76) sepia(0.26)",
  alt,
  beforeLabel = "Before",
  afterLabel = "After",
  aspectClassName = "aspect-[16/10]",
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison: ${alt}. Use left and right arrow keys to compare.`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`group relative w-full cursor-ew-resize select-none overflow-hidden rounded-[1.25rem] bg-[#070A10] touch-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C48A] ${aspectClassName}`}
    >
      {/* After Image (Full Background) */}
      <Image
        src={afterImage}
        alt={`${alt} — After`}
        fill
        draggable={false}
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="pointer-events-none object-cover object-top"
      />

      {/* Before Image (Clipped Left Layer) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImage ?? afterImage}
          alt={`${alt} — Before`}
          fill
          draggable={false}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover object-top"
          style={beforeImage ? undefined : { filter: beforeFilter }}
        />
        {/* Subtle matte veil on before layer when using tone-simulation fallback */}
        {!beforeImage && (
          <div className="absolute inset-0 bg-[#1B1814]/18 mix-blend-multiply" />
        )}
      </div>

      {/* Subtle bottom vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17]/65 via-transparent to-[#0B0F17]/20" />

      {/* Labels */}
      <span
        className={`pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-[#0B0F17]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7DCE5] backdrop-blur-md transition-opacity duration-200 ${
          position < 18 ? "opacity-0" : "opacity-100"
        }`}
      >
        {beforeLabel}
      </span>
      <span
        className={`pointer-events-none absolute right-4 top-4 rounded-full border border-[#E6C48A]/50 bg-[#0B0F17]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F3DFBA] backdrop-blur-md transition-opacity duration-200 ${
          position > 82 ? "opacity-0" : "opacity-100"
        }`}
      >
        {afterLabel}
      </span>

      {/* Champagne-Gold Glass Divider Line & Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#F3DFBA]/30 via-[#E6C48A] to-[#F3DFBA]/30 shadow-[0_0_16px_rgba(230,196,138,0.65)]"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3DFBA]/75 bg-[#0B0F17]/72 text-[#F3DFBA] shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_24px_rgba(230,196,138,0.38)] backdrop-blur-xl transition-transform duration-200 ${
            dragging ? "scale-110 border-[#E6C48A]" : "group-hover:scale-105"
          }`}
        >
          <MoveHorizontal className="h-4 w-4 text-[#E6C48A]" />
        </div>
      </div>

      {/* Subtle Drag Hint */}
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#E6C48A]/25 bg-[#0B0F17]/65 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#F3DFBA]/90 backdrop-blur-md">
        Drag to Compare
      </span>
    </div>
  );
}
