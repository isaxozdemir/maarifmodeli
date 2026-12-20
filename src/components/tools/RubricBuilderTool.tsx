"use client";

import { useState } from "react";
import { Check, Copy, Download, Plus, Printer, Trash2 } from "lucide-react";

interface Criterion {
  id: string;
  name: string;
  weight: number;
  levels: [string, string, string, string];
  selectedLevel: 1 | 2 | 3 | 4;
}

const TEMPLATES: Record<string, { title: string; criteria: Criterion[] }> = {
  arastirma: {
    title: "Araştırma Raporu Rubriği",
    criteria: [
      {
        id: "c1",
        name: "Kaynak Güvenilirliği ve Atıf (OB1)",
        weight: 25,
        levels: [
          "Kaynak belirtilmemiş",
          "Tek ve doğrulanmamış kaynak",
          "Birden fazla güvenilir kaynak",
          "Birincil kaynaklar ve eksiksiz atıf",
        ],
        selectedLevel: 3,
      },
      {
        id: "c2",
        name: "Veri ve Kanıt Çözümleme (KB2.4)",
        weight: 30,
        levels: [
          "İddialar kanıtsız",
          "Sınırlı veri kullanılmış",
          "Veriler doğru yorumlanmış",
          "Çoklu veriyle derin çıkarım yapılmış",
        ],
        selectedLevel: 4,
      },
      {
        id: "c3",
        name: "Düzen, Dil ve Estetik (D7)",
        weight: 20,
        levels: [
          "Yapı dağınık, yazım hataları sık",
          "Kısmen düzenli anlatım",
          "Açık, tutarlı ve okunaklı",
          "Örnek niteliğinde görsel ve dil özeni",
        ],
        selectedLevel: 3,
      },
      {
        id: "c4",
        name: "Sorumluluk ve Öz Yansıtma (D16)",
        weight: 25,
        levels: [
          "Teslim ve yansıtma eksik",
          "Gecikmeli teslim, yüzeysel not",
          "Zamanında teslim ve temel yansıtma",
          "Planlı süreç ve gelişim odaklı yansıtma",
        ],
        selectedLevel: 3,
      },
    ],
  },
  sunum: {
    title: "Sınıf İçi Sunum Rubriği",
    criteria: [
      {
        id: "s1",
        name: "İçerik Hakimiyeti",
        weight: 35,
        levels: ["Metne bağımlı", "Eksik açıklama", "Doğru ve anlaşılır", "Örneklerle zengin ve akıcı"],
        selectedLevel: 3,
      },
      {
        id: "s2",
        name: "Görsel Okuryazarlık (OB4)",
        weight: 25,
        levels: ["Görsel yok", "Karmaşık slayt", "Dengeli ve net", "Veriyi güçlendiren özgün tasarım"],
        selectedLevel: 3,
      },
      {
        id: "s3",
        name: "İletişim ve Zaman Yönetimi (SDB2.1)",
        weight: 25,
        levels: ["Süre aşımı/iletişim zayıf", "Kısmen etkili", "Göz teması ve süre dengeli", "Etkileşimli ve ikna edici"],
        selectedLevel: 4,
      },
      {
        id: "s4",
        name: "Soru-Cevap ve Saygı (D14)",
        weight: 15,
        levels: ["Soruları yanıtsız bırakır", "Kısa yanıtlar", "Gerekçeli yanıtlar", "Yapıcı ve kapsayıcı tartışma"],
        selectedLevel: 3,
      },
    ],
  },
  deney: {
    title: "Deney ve Gözlem Raporu Rubriği",
    criteria: [
      {
        id: "d1",
        name: "Hipotez ve Değişkenler",
        weight: 25,
        levels: ["Hipotez belirsiz", "Değişkenler karışık", "Açık hipotez ve değişken", "Gerekçeli hipotez ve kontrol"],
        selectedLevel: 3,
      },
      {
        id: "d2",
        name: "Gözlem ve Ölçüm Doğruluğu",
        weight: 30,
        levels: ["Eksik kayıt", "Ölçümlerde tutarsızlık", "Düzenli tablo kaydı", "Hassas ölçüm ve hata notu"],
        selectedLevel: 3,
      },
      {
        id: "d3",
        name: "Sonuç ve Bilimsel Çıkarım",
        weight: 25,
        levels: ["Veriden kopuk yorum", "Kısmi sonuç", "Kanıta dayalı sonuç", "Günlük yaşamla bağ kuran sentez"],
        selectedLevel: 4,
      },
      {
        id: "d4",
        name: "Güvenlik ve Temizlik (D18)",
        weight: 20,
        levels: ["Kurallara dikkat etmez", "Uyarı ile uyar", "Düzenli ve güvenli", "Akranlarına örnek tutum"],
        selectedLevel: 4,
      },
    ],
  },
};

export function RubricBuilderTool() {
  const [templateKey, setTemplateKey] = useState("arastirma");
  const [title, setTitle] = useState(TEMPLATES.arastirma.title);
  const [criteria, setCriteria] = useState<Criterion[]>(TEMPLATES.arastirma.criteria);
  const [copied, setCopied] = useState(false);

  const loadTemplate = (key: string) => {
    setTemplateKey(key);
    setTitle(TEMPLATES[key].title);
    setCriteria(TEMPLATES[key].criteria.map((c) => ({ ...c, levels: [...c.levels] as [string, string, string, string] })));
  };

  const totalWeight = criteria.reduce((sum, c) => sum + Number(c.weight || 0), 0);
  const scoreOutOf100 =
    totalWeight > 0
      ? Math.round(
          criteria.reduce((sum, c) => sum + (c.selectedLevel / 4) * c.weight, 0) *
            (100 / totalWeight)
        )
      : 0;

  const updateCriterion = (id: string, patch: Partial<Criterion>) => {
    setCriteria((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const addCriterion = () => {
    setCriteria((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: "Yeni Ölçüt",
        weight: 10,
        levels: ["Başlangıç düzeyi", "Gelişmekte", "Yetkin", "İleri düzey"],
        selectedLevel: 3,
      },
    ]);
  };

  const removeCriterion = (id: string) => {
    if (criteria.length <= 1) return;
    setCriteria((prev) => prev.filter((c) => c.id !== id));
  };

  const exportCsv = () => {
    const header = "Ölçüt,Ağırlık (%),Başlangıç (1),Gelişmekte (2),Yetkin (3),İleri (4),Seçilen Düzey\n";
    const rows = criteria
      .map(
        (c) =>
          `"${c.name}",${c.weight},"${c.levels[0]}","${c.levels[1]}","${c.levels[2]}","${c.levels[3]}",${c.selectedLevel}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tymm-rubrik.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyMarkdown = async () => {
    const md = [
      `# ${title}`,
      "",
      "| Ölçüt | Ağırlık | Başlangıç (1) | Gelişmekte (2) | Yetkin (3) | İleri (4) |",
      "| --- | --- | --- | --- | --- | --- |",
      ...criteria.map(
        (c) =>
          `| ${c.name} | %${c.weight} | ${c.levels[0]} | ${c.levels[1]} | ${c.levels[2]} | ${c.levels[3]} |`
      ),
      "",
      `Canlı Puan: **${scoreOutOf100} / 100**`,
    ].join("\n");
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D6DEE1] bg-white p-5 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-[#555E6B]">Şablon:</span>
          {[
            { key: "arastirma", label: "Araştırma Raporu" },
            { key: "sunum", label: "Sunum" },
            { key: "deney", label: "Deney Raporu" },
          ].map((tpl) => (
            <button
              key={tpl.key}
              type="button"
              onClick={() => loadTemplate(tpl.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                templateKey === tpl.key
                  ? "bg-[#DD3209] text-white"
                  : "border border-[#D6DEE1] bg-[#F6F8FC] text-[#102A49] hover:border-[#DD3209]"
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-bold text-[#102A49] hover:border-[#DD3209]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Kopyalandı" : "Markdown"}
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-bold text-[#102A49] hover:border-[#DD3209]"
          >
            <Download className="h-3.5 w-3.5" />
            CSV İndir
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#DD3209] px-3 py-2 text-xs font-bold text-white hover:bg-[#AE191B]"
          >
            <Printer className="h-3.5 w-3.5" />
            Yazdır / PDF
          </button>
        </div>
      </div>

      {/* Live score banner */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#D6DEE1] bg-[#102A49] p-4 text-white">
          <p className="text-xs text-white/75">Canlı Toplam Puan</p>
          <p className="mt-1 font-mono text-3xl font-bold">{scoreOutOf100} / 100</p>
        </div>
        <div className="rounded-xl border border-[#D6DEE1] bg-[#FCF8F4] p-4">
          <p className="text-xs text-[#555E6B]">Toplam Ölçüt Ağırlığı</p>
          <p
            className={`mt-1 font-mono text-2xl font-bold ${
              totalWeight === 100 ? "text-emerald-700" : "text-[#AE191B]"
            }`}
          >
            %{totalWeight}
          </p>
        </div>
        <div className="rounded-xl border border-[#D6DEE1] bg-white p-4">
          <p className="text-xs text-[#555E6B]">Rubrik Başlığı</p>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#D6DEE1] px-2.5 py-1.5 text-sm font-bold text-[#102A49]"
          />
        </div>
      </div>

      {/* Editable Rubric Table */}
      <div className="print-area overflow-x-auto rounded-2xl border border-[#D6DEE1] bg-white shadow-xs">
        <table className="w-full min-w-[780px] border-collapse text-xs">
          <thead>
            <tr className="bg-[#102A49] text-white">
              <th className="w-48 px-3 py-3 text-left font-semibold">Ölçüt</th>
              <th className="w-20 px-2 py-3 text-center font-semibold">%</th>
              <th className="px-3 py-3 text-left font-semibold">Başlangıç (1)</th>
              <th className="px-3 py-3 text-left font-semibold">Gelişmekte (2)</th>
              <th className="px-3 py-3 text-left font-semibold">Yetkin (3)</th>
              <th className="px-3 py-3 text-left font-semibold">İleri (4)</th>
              <th className="w-12 px-2 py-3 no-print" aria-label="Sil" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D6DEE1]">
            {criteria.map((c) => (
              <tr key={c.id} className="align-top">
                <td className="p-2.5">
                  <input
                    type="text"
                    value={c.name}
                    onChange={(e) => updateCriterion(c.id, { name: e.target.value })}
                    className="w-full rounded border border-[#D6DEE1] bg-[#F6F8FC] px-2 py-1.5 text-xs font-bold text-[#102A49]"
                  />
                </td>
                <td className="p-2.5">
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={c.weight}
                    onChange={(e) =>
                      updateCriterion(c.id, { weight: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded border border-[#D6DEE1] bg-[#F6F8FC] px-1.5 py-1.5 text-center font-mono text-xs font-bold text-[#102A49]"
                  />
                </td>
                {c.levels.map((lvlText, idx) => {
                  const lvlNum = (idx + 1) as 1 | 2 | 3 | 4;
                  const isPicked = c.selectedLevel === lvlNum;
                  return (
                    <td key={lvlNum} className="p-2">
                      <button
                        type="button"
                        onClick={() => updateCriterion(c.id, { selectedLevel: lvlNum })}
                        className={`w-full rounded-lg border p-2 text-left transition-colors ${
                          isPicked
                            ? "border-[#DD3209] bg-[#FCF8F4] font-semibold text-[#102A49] ring-1 ring-[#DD3209]/30"
                            : "border-[#D6DEE1] bg-white text-[#555E6B] hover:border-[#102A49]/40"
                        }`}
                      >
                        {lvlText}
                      </button>
                    </td>
                  );
                })}
                <td className="p-2.5 text-center no-print">
                  <button
                    type="button"
                    onClick={() => removeCriterion(c.id)}
                    aria-label="Ölçütü sil"
                    className="rounded p-1.5 text-[#8A94A6] hover:bg-red-50 hover:text-[#AE191B]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={addCriterion}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#102A49]/40 bg-[#F6F8FC] px-4 py-2.5 text-xs font-bold text-[#102A49] hover:border-[#DD3209] hover:text-[#DD3209] no-print"
      >
        <Plus className="h-4 w-4" />
        Yeni Ölçüt Ekle
      </button>
    </div>
  );
}
