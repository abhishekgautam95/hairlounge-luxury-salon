"use client";

import React, { useRef } from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean;
  tilt?: boolean;
  maxTilt?: number;
  className?: string;
  children: React.ReactNode;
}

export function GlassCard({
  active = false,
  tilt = true,
  maxTilt = 5.5,
  className = "",
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);

      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (tilt && !reducedMotion) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        el.style.setProperty("--ry", `${(px * maxTilt * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-py * maxTilt * 2).toFixed(2)}deg`);
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card-3d ${active ? "is-active" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
