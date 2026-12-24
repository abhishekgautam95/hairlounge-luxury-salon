"use client";

import React, { useRef } from "react";
import Link from "next/link";

interface MagneticPlasmaBaseProps {
  variant?: "gold" | "glass";
  size?: "sm" | "md" | "lg";
  shimmer?: boolean;
  magneticStrength?: number; // max px pull
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = MagneticPlasmaBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = MagneticPlasmaBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
};

const sizeMap = {
  sm: "px-4 py-2 text-[11px]",
  md: "px-6 py-3 text-xs",
  lg: "px-8 py-4 text-xs sm:text-[13px]",
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function updateMagneticPlasma(
  el: HTMLElement | null,
  e: React.MouseEvent<HTMLElement>,
  strength: number
) {
  if (!el || prefersReducedMotion()) return;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Track cursor coordinates for the screen-blended plasma flare
  el.style.setProperty("--px", `${x}px`);
  el.style.setProperty("--py", `${y}px`);

  // Elastic magnetic pull proportional to cursor distance from center
  const nx = x / rect.width - 0.5;
  const ny = y / rect.height - 0.5;
  el.style.setProperty("--mag-x", `${(nx * strength * 2).toFixed(2)}px`);
  el.style.setProperty("--mag-y", `${(ny * strength * 2).toFixed(2)}px`);
}

function resetMagneticPlasma(el: HTMLElement | null) {
  if (!el) return;
  el.style.setProperty("--mag-x", "0px");
  el.style.setProperty("--mag-y", "0px");
}

function spawnShockwaveRipple(e: React.MouseEvent<HTMLElement>) {
  if (prefersReducedMotion()) return;
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.1;
  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

  target.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 660);
}

export function MagneticPlasmaButton(props: ButtonProps | LinkProps) {
  const {
    variant = "gold",
    size = "md",
    shimmer = true,
    magneticStrength = 7,
    className = "",
    children,
  } = props;

  const elRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const variantClass = variant === "gold" ? "btn-liquid-gold" : "btn-liquid-glass";
  const shimmerClass = shimmer ? "has-shimmer" : "";
  const classes = `plasma-btn ${variantClass} ${shimmerClass} ${sizeMap[size]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, target, rel, onClick, "aria-label": ariaLabel } = props;
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={classes}
        onMouseMove={(e) => updateMagneticPlasma(elRef.current, e, magneticStrength)}
        onMouseLeave={() => resetMagneticPlasma(elRef.current)}
        onClick={(e) => {
          spawnShockwaveRipple(e);
          onClick?.(e);
        }}
      >
        <span aria-hidden="true" className="plasma-flare" />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    shimmer: _sh,
    magneticStrength: _ms,
    className: _c,
    children: _ch,
    onClick,
    onMouseMove,
    onMouseLeave,
    type = "button",
    ...rest
  } = props as ButtonProps;

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      className={classes}
      onMouseMove={(e) => {
        updateMagneticPlasma(elRef.current, e, magneticStrength);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        resetMagneticPlasma(elRef.current);
        onMouseLeave?.(e);
      }}
      onClick={(e) => {
        spawnShockwaveRipple(e);
        onClick?.(e);
      }}
      {...rest}
    >
      <span aria-hidden="true" className="plasma-flare" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
