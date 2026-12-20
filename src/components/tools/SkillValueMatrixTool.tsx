"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import {
  CONCEPTUAL_SKILL_GROUPS,
  DISPOSITION_GROUPS,
  LITERACIES_9,
  SDB_GROUPS,
  VALUES_20,
} from "@/data/framework";

interface MatrixEntry {
  code: string;
  name: string;
  group: "Değer" | "Kavramsal Beceri" | "SDB" | "Okuryazarlık" | "Eğilim";
  sub: string;
  detail: string;
}

const ALL_ENTRIES: MatrixEntry[] = [
  ...VALUES_20.map((v) => ({
    code: v.code,
    name: v.name,
    group: "Değer" as const,
    sub: v.isUmbrella ? "Çatı Değer" : `Çatı: ${v.umbrella}`,
    detail: v.description,
  })),
  ...CONCEPTUAL_SKILL_GROUPS.flatMap((g) =>
    g.items.map((i) => ({
      code: i.code,
      name: i.name,
      group: "Kavramsal Beceri" as const,
      sub: g.name,
      detail: i.detail,
    }))
  ),
  ...SDB_GROUPS.flatMap((g) =>
    g.items.map((i) => ({
      code: i.code,
      name: i.name,
      group: "SDB" as const,
      sub: g.name,
      detail: i.detail,
    }))
  ),
  ...LITERACIES_9.map((l) => ({
    code: l.code,
    name: l.name,
    group: "Okuryazarlık" as const,
    sub: "Programlar Arası",
    detail: l.description,
  })),
  ...DISPOSITION_GROUPS.flatMap((g) =>
    g.items.map((i) => ({
      code: i.code,
      name: i.name,
      group: "Eğilim" as const,
      sub: g.name,
      detail: i.detail,
    }))
  ),
];

export function SkillValueMatrixTool() {
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<"Tümü" | MatrixEntry["group"]>("Tümü");
  const [pickedValue, setPickedValue] = useState(VALUES_20[15].code);
  const [pickedLit, setPickedLit] = useState(LITERACIES_9[6].code);
  const [pickedKb, setPickedKb] = useState("KB2.4");

  const kbItems = useMemo(
    () => CONCEPTUAL_SKILL_GROUPS.flatMap((g) => g.items),
    []
  );

  const selectedVal = VALUES_20.find((v) => v.code === pickedValue) ?? VALUES_20[0];
  const selectedLit = LITERACIES_9.find((l) => l.code === pickedLit) ?? LITERACIES_9[0];
  const selectedKb = kbItems.find((k) => k.code === pickedKb) ?? kbItems[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return ALL_ENTRIES.filter((entry) => {
      if (groupFilter !== "Tümü" && entry.group !== groupFilter) return false;
      if (!q) return true;
      return `${entry.code} ${entry.name} ${entry.sub} ${entry.detail}`
        .toLocaleLowerCase("tr")
        .includes(q);
    });
  }, [query, groupFilter]);

  return (
    <div className="space-y-8">
      {/* Combination generator */}
      <section className="rounded-2xl border border-[#DD3209]/30 bg-[#FCF8F4] p-6">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#DD3209] uppercase">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Eşleştirme Sihirbazı: Ders İçi Etkinlik Taslağı
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="text-xs font-semibold text-[#102A49]">
            Değer Seç (Erdem-Değer-Eylem)
            <select
              value={pickedValue}
              onChange={(e) => setPickedValue(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-medium text-[#102A49]"
            >
              {VALUES_20.map((v) => (
                <option key={v.code} value={v.code}>
                  {v.code} - {v.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#102A49]">
            Okuryazarlık Seç (OB1-OB9)
            <select
              value={pickedLit}
              onChange={(e) => setPickedLit(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-medium text-[#102A49]"
            >
              {LITERACIES_9.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.code} - {l.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#102A49]">
            Kavramsal Beceri Seç (KB)
            <select
              value={pickedKb}
              onChange={(e) => setPickedKb(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-medium text-[#102A49]"
            >
              {kbItems.map((k) => (
                <option key={k.code} value={k.code}>
                  {k.code} - {k.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 rounded-xl border border-[#D6DEE1] bg-white p-5 text-sm leading-relaxed text-[#273444]">
          <p className="font-bold text-[#102A49]">
            Önerilen Köprü Kurma ve Görev Kurgusu ({selectedVal.code} + {selectedLit.code} +{" "}
            {selectedKb.code})
          </p>
          <p className="mt-2">
            Öğrencilerden günlük yaşamdan bir örnek üzerinde{" "}
            <strong>{selectedKb.name.toLocaleLowerCase("tr")}</strong> ({selectedKb.detail.toLocaleLowerCase("tr")})
            sürecini yürütmelerini isteyin. Görev sırasında{" "}
            <strong>{selectedLit.name}</strong> becerisini ({selectedLit.activityIdea.replace(/\.$/, "").toLocaleLowerCase("tr")})
            işe koşarken, değerlendirme rubriğine{" "}
            <strong>{selectedVal.name}</strong> değerinin gözlemlenebilir göstergesini ekleyin:{" "}
            <em>&ldquo;{selectedVal.actions[0]}&rdquo;.</em>
          </p>
        </div>
      </section>

      {/* Search & filter table */}
      <section className="rounded-2xl border border-[#D6DEE1] bg-white p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A94A6]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kod veya kavram ara (örn. D14, OB7, KB2.4, empati)..."
              className="w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] py-2 pl-9 pr-3 text-sm text-[#102A49] focus:border-[#DD3209] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["Tümü", "Değer", "Kavramsal Beceri", "SDB", "Okuryazarlık", "Eğilim"] as const).map(
              (g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroupFilter(g)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    groupFilter === g
                      ? "bg-[#102A49] text-white"
                      : "border border-[#D6DEE1] bg-[#F6F8FC] text-[#102A49] hover:border-[#DD3209]"
                  }`}
                >
                  {g}
                </button>
              )
            )}
          </div>
        </div>

        <p className="mt-3 text-xs text-[#555E6B]">{filtered.length} bileşen gösteriliyor.</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry) => (
            <div
              key={`${entry.group}-${entry.code}`}
              className="rounded-xl border border-[#D6DEE1] bg-[#F6F8FC]/60 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#102A49] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  {entry.code}
                </span>
                <span className="text-[11px] font-semibold text-[#AE191B]">{entry.group}</span>
              </div>
              <h3 className="mt-2 font-display text-sm font-bold text-[#102A49]">
                {entry.name}
              </h3>
              <p className="mt-0.5 text-[11px] font-medium text-[#555E6B]">{entry.sub}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#273444]">{entry.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
