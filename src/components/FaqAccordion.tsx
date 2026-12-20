"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/content";

export function FaqAccordion({
  items,
  title = "Sıkça Sorulan Sorular",
}: {
  items: FaqItem[];
  title?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <section className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-6 md:p-8">
      <span className="home-eyebrow">Merak Edilenler</span>
      <h2 className="mt-1 mb-5 text-xl font-bold text-[#102A49] md:text-2xl">{title}</h2>
      <div className="divide-y divide-[#D6DEE1] overflow-hidden rounded-xl border border-[#D6DEE1] bg-white">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#102A49] transition-colors hover:bg-[#FCF8F4] md:text-base"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#DD3209] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#F0EFEB] bg-[#FCF8F4]/60 px-5 py-4 text-sm leading-relaxed text-[#273444] md:text-[0.95rem]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
