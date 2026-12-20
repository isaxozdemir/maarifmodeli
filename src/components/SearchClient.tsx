"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export interface SearchDocument {
  title: string;
  description: string;
  href: string;
  kind: "Rehber" | "Blog" | "Haber" | "Program" | "Araç" | "Sözlük" | "Kaynak";
  keywords?: string;
}

export function SearchClient({
  docs,
  initialQuery = "",
}: {
  docs: SearchDocument[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [kindFilter, setKindFilter] = useState<string>("Tümü");

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return docs.filter((doc) => {
      if (kindFilter !== "Tümü" && doc.kind !== kindFilter) return false;
      if (!q) return true;
      return `${doc.title} ${doc.description} ${doc.kind} ${doc.keywords ?? ""}`
        .toLocaleLowerCase("tr")
        .includes(q);
    });
  }, [docs, query, kindFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8A94A6]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="TYMM kavramı, ders adı, araç veya rehber arayın..."
            className="w-full rounded-xl border border-[#D6DEE1] bg-white py-3.5 pl-12 pr-4 text-base text-[#102A49] focus:border-[#DD3209] focus:outline-none"
            autoFocus
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Tümü", "Rehber", "Blog", "Haber", "Program", "Araç", "Sözlük", "Kaynak"].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                kindFilter === k
                  ? "bg-[#DD3209] text-white"
                  : "border border-[#D6DEE1] bg-white text-[#102A49] hover:border-[#DD3209]"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#555E6B]">{results.length} sonuç bulundu.</p>

      <div className="divide-y divide-[#D6DEE1] rounded-2xl border border-[#D6DEE1] bg-white">
        {results.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#555E6B]">
            Aramanızla eşleşen içerik bulunamadı. Daha kısa bir anahtar kelime deneyin.
          </p>
        ) : (
          results.slice(0, 60).map((doc) => {
            const isExternal = /^https?:\/\//.test(doc.href);
            const content = (
              <>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#FCF8F4] px-2.5 py-0.5 text-[11px] font-bold text-[#AE191B]">
                    {doc.kind}
                  </span>
                </div>
                <h2 className="mt-1.5 font-display text-base font-bold text-[#102A49]">
                  {doc.title}
                </h2>
                <p className="mt-1 text-sm text-[#555E6B]">{doc.description}</p>
              </>
            );
            return isExternal ? (
              <a
                key={`${doc.kind}-${doc.href}`}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 transition-colors hover:bg-[#FCF8F4]"
              >
                {content}
              </a>
            ) : (
              <Link
                key={`${doc.kind}-${doc.href}`}
                href={doc.href}
                className="block p-5 transition-colors hover:bg-[#FCF8F4]"
              >
                {content}
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
