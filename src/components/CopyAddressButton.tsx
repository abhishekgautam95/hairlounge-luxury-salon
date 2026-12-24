"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyAddressButtonProps {
  text: string;
  label?: string;
}

export function CopyAddressButton({
  text,
  label = "Copy Address",
}: CopyAddressButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] ${
        copied
          ? "border-[#E6C48A]/70 bg-[#E6C48A]/18 text-[#F3DFBA]"
          : "border-[#E6C48A]/28 bg-white/[0.04] text-[#D7DCE5] hover:border-[#E6C48A]/60 hover:text-[#F3DFBA]"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-[#E6C48A]" />
          <span>Copied to Clipboard</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3 text-[#E6C48A]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
