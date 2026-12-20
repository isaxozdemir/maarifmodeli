"use client";

import { useState } from "react";
import { ExternalLink, FileText } from "lucide-react";
import type { ResourceItem } from "@/types/content";

export function ResourcesFilter({ resources }: { resources: ResourceItem[] }) {
  const [audience, setAudience] = useState<string>("Tümü");
  const [category, setCategory] = useState<string>("Tümü");

  const categories = ["Tümü", ...Array.from(new Set(resources.map((r) => r.category)))];
  const filtered = resources.filter((r) => {
    if (audience !== "Tümü" && !r.audience.includes(audience as ResourceItem["audience"][number])) {
      return false;
    }
    if (category !== "Tümü" && r.category !== category) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {["Tümü", "Öğretmen", "Veli", "Öğrenci", "Yönetici"].map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => setAudience(aud)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                audience === aud
                  ? "bg-[#DD3209] text-white"
                  : "border border-[#D6DEE1] bg-white text-[#102A49] hover:border-[#DD3209]"
              }`}
            >
              {aud}
            </button>
          ))}
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Kategori filtresi"
          className="rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-semibold text-[#102A49]"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((res) => (
          <a
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-5 transition-all hover:border-[#DD3209]/60 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded bg-[#FCF8F4] px-2 py-0.5 text-[11px] font-bold text-[#AE191B]">
                  <FileText className="h-3 w-3" aria-hidden="true" />
                  {res.format}
                </span>
                <span className="font-mono text-[11px] text-[#555E6B]">{res.source}</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-[#102A49] group-hover:text-[#DD3209]">
                {res.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#555E6B]">
                {res.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#F0EFEB] pt-3 text-xs">
              <span className="text-[#555E6B]">{res.audience.join(", ")}</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#445890] group-hover:text-[#DD3209]">
                Aç
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
