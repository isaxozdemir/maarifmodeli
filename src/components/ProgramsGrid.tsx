"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { Kademe, ProgramItem } from "@/types/content";

const TABS: Array<{ id: "all" | Kademe; label: string }> = [
  { id: "all", label: "Tümü" },
  { id: "okul-oncesi", label: "Okul Öncesi" },
  { id: "ilkokul", label: "İlkokul" },
  { id: "ortaokul", label: "Ortaokul" },
  { id: "lise", label: "Lise" },
];

export function ProgramsGrid({ programs }: { programs: ProgramItem[] }) {
  const [selected, setSelected] = useState<"all" | Kademe>("all");

  const filtered =
    selected === "all"
      ? programs
      : programs.filter((p) => {
          if (p.kademe === selected) return true;
          if (selected === "ortaokul" && p.kademeLabel.includes("Ortaokul")) return true;
          if (selected === "lise" && p.kademeLabel.includes("Lise")) return true;
          if (selected === "ilkokul" && p.kademeLabel.includes("İlkokul")) return true;
          return false;
        });

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Kademe filtresi">
        {TABS.map((tab) => {
          const isActive = tab.id === selected;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(tab.id)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? "border-[#DD3209] bg-[#DD3209] text-white"
                  : "border-[#D6DEE1] bg-white text-[#102A49] hover:border-[#DD3209]/60 hover:text-[#DD3209]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((program) => (
          <Link
            key={program.slug}
            href={`/programlar/${program.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#DD3209]/60 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F6F8FC] px-2.5 py-1 font-mono text-xs font-bold text-[#102A49]">
                  <BookOpen className="h-3.5 w-3.5 text-[#DD3209]" aria-hidden="true" />
                  {program.code}
                </span>
                <span className="rounded-full bg-[#FCF8F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#AE191B]">
                  {program.kademeLabel}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-[#102A49] group-hover:text-[#DD3209]">
                {program.shortName}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#555E6B]">
                {program.summary}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#F0EFEB] pt-3 text-xs">
              <span className="font-medium text-[#273444]">
                Aktif: <strong className="text-[#102A49]">{program.activeGrades2026}</strong>
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-[#DD3209]">
                İncele
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
