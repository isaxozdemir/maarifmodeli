"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { GlossaryTerm } from "@/types/content";

export function GlossaryFilter({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Tümü");

  const categories = ["Tümü", "Temel Kavramlar", "Beceriler", "Değerler", "Planlama", "Ölçme"];

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return terms.filter((t) => {
      if (category !== "Tümü" && t.category !== category) return false;
      if (!q) return true;
      return `${t.term} ${t.code ?? ""} ${t.shortDefinition} ${t.detail}`
        .toLocaleLowerCase("tr")
        .includes(q);
    });
  }, [terms, query, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A94A6]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Terim veya kod ara (örn. rubrik, köprü kurma, SDB)..."
            className="w-full rounded-lg border border-[#D6DEE1] bg-white py-2 pl-9 pr-3 text-sm text-[#102A49] focus:border-[#DD3209] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-[#102A49] text-white"
                  : "border border-[#D6DEE1] bg-white text-[#102A49] hover:border-[#DD3209]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#555E6B]">{filtered.length} kavram listeleniyor.</p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="rounded-2xl border border-[#D6DEE1] bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#FCF8F4] px-2.5 py-0.5 text-[11px] font-bold text-[#AE191B]">
                {item.category}
              </span>
              {item.code && (
                <span className="font-mono text-xs font-bold text-[#102A49]">{item.code}</span>
              )}
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-[#102A49]">{item.term}</h2>
            <p className="mt-1.5 text-sm font-medium text-[#273444]">{item.shortDefinition}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#555E6B]">{item.detail}</p>
            {item.example && (
              <p className="mt-2 rounded-lg bg-[#F6F8FC] px-3 py-2 font-mono text-[11px] text-[#102A49]">
                Örnek: {item.example}
              </p>
            )}
            {item.relatedHref && (
              <Link
                href={item.relatedHref}
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#DD3209] hover:underline"
              >
                İlgili Bölüme Git
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
