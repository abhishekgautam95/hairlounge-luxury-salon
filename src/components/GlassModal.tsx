"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface GlassModalProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  maxWidthClass?: string;
  className?: string;
  children: React.ReactNode;
}

export function GlassModal({
  open,
  onClose,
  ariaLabel,
  maxWidthClass = "max-w-4xl",
  className = "",
  children,
}: GlassModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070A10]/86 p-4 backdrop-blur-xl sm:p-8"
      onClick={onClose}
    >
      <div
        className={`glass-panel animate-page-enter relative max-h-[90vh] w-full overflow-y-auto rounded-[2rem] border-[#E6C48A]/38 ${maxWidthClass} ${className}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C48A]/35 bg-[#0B0F17]/82 text-[#F8F5EF] transition-colors hover:border-[#E6C48A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A]"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}
