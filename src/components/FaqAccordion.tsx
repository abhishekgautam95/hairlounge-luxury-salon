"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { faqCategories, faqItems, type FaqCategory } from "@/data/faq";
import { SectionHeader } from "./SectionHeader";

interface FaqAccordionProps {
  compact?: boolean;
  initialCategory?: FaqCategory;
}

export function FaqAccordion({
  compact = false,
  initialCategory = "All",
}: FaqAccordionProps) {
  const [category, setCategory] = useState<FaqCategory>(initialCategory);
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const visibleItems = useMemo(() => {
    const list =
      category === "All"
        ? faqItems
        : faqItems.filter((item) => item.category === category);
    return compact ? list.slice(0, 5) : list;
  }, [category, compact]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Client Guide"
          title="Frequently Asked Questions"
          description="Preparation tips, booking policies, and private suite details before you arrive."
        />

        {!compact && (
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap gap-2"
          >
            {faqCategories.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat);
                    setOpenId(null);
                  }}
                  className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C48A] ${
                    active
                      ? "border border-[#E6C48A] bg-gradient-to-r from-[#F3DFBA] via-[#E6C48A] to-[#C99E5F] text-[#0B0F17]"
                      : "border border-[#E6C48A]/24 bg-[#111827]/65 text-[#D7DCE5] hover:border-[#E6C48A]/55"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-10 space-y-3.5">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`glass-panel overflow-hidden rounded-2xl transition-colors ${
                isOpen ? "border-[#E6C48A]/48 bg-[#111827]/78" : ""
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E6C48A]"
              >
                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-[#F8F5EF] sm:text-2xl">
                    {item.question}
                  </h3>
                </div>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-[#E6C48A] bg-[#E6C48A] text-[#0B0F17]"
                      : "border-[#E6C48A]/30 bg-white/[0.04] text-[#E6C48A]"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <div
                id={`faq-panel-${item.id}`}
                role="region"
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-[#E6C48A]/12 px-6 pb-6 pt-4 text-sm leading-relaxed text-[#B6C0D2]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
