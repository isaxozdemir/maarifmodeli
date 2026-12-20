"use client";

import { useState } from "react";
import { Check, Copy, Printer } from "lucide-react";
import {
  CONCEPTUAL_SKILL_GROUPS,
  LITERACIES_9,
  SDB_GROUPS,
  VALUES_20,
} from "@/data/framework";

const ALL_KB = CONCEPTUAL_SKILL_GROUPS.flatMap((g) => g.items);
const ALL_SDB = SDB_GROUPS.flatMap((g) => g.items);

export function LessonPlanBuilderTool() {
  const [course, setCourse] = useState("Matematik");
  const [grade, setGrade] = useState("9. Sınıf");
  const [theme, setTheme] = useState("Nicelikler ve Değişimler");
  const [duration, setDuration] = useState("2 Ders Saati (80 dk)");
  const [outcomeCode, setOutcomeCode] = useState("MAT.9.2.1");
  const [outcomeText, setOutcomeText] = useState(
    "Doğrusal fonksiyonların nitel özelliklerini gerçek yaşam bağlamında çözümleyebilme."
  );
  const [kb, setKb] = useState("KB2.4 Çözümleme");
  const [sdb, setSdb] = useState("SDB2.2 İş Birliği");
  const [literacy, setLiteracy] = useState("OB7 Veri Okuryazarlığı");
  const [value, setValue] = useState("D16 Sorumluluk");
  const [preCheck, setPreCheck] = useState(
    "Kısa çıkış sorusu ve tahtada iki değişkenli basit tablo okuma etkinliği ile hazırbulunuşluk yoklanır."
  );
  const [bridge, setBridge] = useState(
    "Elektrik veya su faturasındaki sabit ücret ve birim tüketim örneği üzerinden doğrusal ilişkiyle bağ kurulur."
  );
  const [activities, setActivities] = useState(
    "Öğrenciler 3 kişilik gruplara ayrılarak gerçek yaşam senaryolarından tablo, grafik ve cebirsel kural üretir; ardından bulgularını sınıfça tartışır."
  );
  const [evidence, setEvidence] = useState(
    "Grup çalışma yaprağı, dereceli puanlama anahtarı (rubrik) ve ders sonu 2 cümlelik öz yansıtma kartı."
  );
  const [enrichment, setEnrichment] = useState(
    "İleri düzey öğrenciler iki farklı tarifeyi grafiksel olarak karşılaştırıp en ekonomik kırılma noktasını modeller."
  );
  const [support, setSupport] = useState(
    "Ek desteğe ihtiyaç duyan öğrenciler için eksenleri çizilmiş kılavuz grafik şablonu ve adım adım işlem kartı sağlanır."
  );
  const [copiedMode, setCopiedMode] = useState<"md" | "txt" | null>(null);

  const buildMarkdown = () => {
    return `# TYMM Ders Planı: ${course} (${grade})

| Alan | Bilgi |
| --- | --- |
| Ders / Sınıf | ${course} - ${grade} |
| Tema / Ünite | ${theme} |
| Süre | ${duration} |
| Öğrenme Çıktısı | ${outcomeCode}: ${outcomeText} |
| Kavramsal Beceri | ${kb} |
| SDB | ${sdb} |
| Okuryazarlık | ${literacy} |
| Erdem-Değer-Eylem | ${value} |

## Ön Değerlendirme
${preCheck}

## Köprü Kurma
${bridge}

## Öğrenme-Öğretme Uygulamaları
${activities}

## Öğrenme Kanıtları (Ölçme ve Değerlendirme)
${evidence}

## Farklılaştırma
- **Zenginleştirme:** ${enrichment}
- **Destekleme:** ${support}
`;
  };

  const handleCopy = async (mode: "md" | "txt") => {
    const content = buildMarkdown();
    const finalText = mode === "txt" ? content.replace(/[#*|]/g, "") : content;
    await navigator.clipboard.writeText(finalText);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Form */}
      <div className="space-y-4 rounded-2xl border border-[#D6DEE1] bg-white p-6 no-print lg:col-span-6">
        <h2 className="font-display text-lg font-bold text-[#102A49]">
          Plan Bilgilerini Düzenle
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-[#102A49]">
            Ders
            <input
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444] focus:border-[#DD3209] focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            Sınıf Düzeyi
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
            >
              {[
                "Okul Öncesi",
                "1. Sınıf",
                "2. Sınıf",
                "3. Sınıf",
                "5. Sınıf",
                "6. Sınıf",
                "7. Sınıf",
                "9. Sınıf",
                "10. Sınıf",
                "11. Sınıf",
                "12. Sınıf",
              ].map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            Tema / Ünite
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
            />
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            Süre
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="block text-xs font-semibold text-[#102A49]">
            Çıktı Kodu
            <input
              type="text"
              value={outcomeCode}
              onChange={(e) => setOutcomeCode(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 font-mono text-xs font-semibold text-[#102A49]"
            />
          </label>
          <label className="block text-xs font-semibold text-[#102A49] sm:col-span-2">
            Öğrenme Çıktısı İfadesi
            <input
              type="text"
              value={outcomeText}
              onChange={(e) => setOutcomeText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-[#102A49]">
            Kavramsal Beceri
            <select
              value={kb}
              onChange={(e) => setKb(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-xs font-normal text-[#273444]"
            >
              {ALL_KB.map((item) => (
                <option key={item.code} value={`${item.code} ${item.name}`}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            SDB Bileşeni
            <select
              value={sdb}
              onChange={(e) => setSdb(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-xs font-normal text-[#273444]"
            >
              {ALL_SDB.map((item) => (
                <option key={item.code} value={`${item.code} ${item.name}`}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            Okuryazarlık Becerisi
            <select
              value={literacy}
              onChange={(e) => setLiteracy(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-xs font-normal text-[#273444]"
            >
              {LITERACIES_9.map((item) => (
                <option key={item.code} value={`${item.code} ${item.name}`}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            Erdem-Değer-Eylem
            <select
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-xs font-normal text-[#273444]"
            >
              {VALUES_20.map((item) => (
                <option key={item.code} value={`${item.code} ${item.name}`}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-xs font-semibold text-[#102A49]">
          Ön Değerlendirme
          <textarea
            rows={2}
            value={preCheck}
            onChange={(e) => setPreCheck(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
          />
        </label>
        <label className="block text-xs font-semibold text-[#102A49]">
          Köprü Kurma
          <textarea
            rows={2}
            value={bridge}
            onChange={(e) => setBridge(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
          />
        </label>
        <label className="block text-xs font-semibold text-[#102A49]">
          Öğrenme-Öğretme Uygulamaları
          <textarea
            rows={3}
            value={activities}
            onChange={(e) => setActivities(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
          />
        </label>
        <label className="block text-xs font-semibold text-[#102A49]">
          Öğrenme Kanıtları (Ölçme)
          <textarea
            rows={2}
            value={evidence}
            onChange={(e) => setEvidence(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
          />
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-[#102A49]">
            Zenginleştirme
            <textarea
              rows={2}
              value={enrichment}
              onChange={(e) => setEnrichment(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
            />
          </label>
          <label className="block text-xs font-semibold text-[#102A49]">
            Destekleme
            <textarea
              rows={2}
              value={support}
              onChange={(e) => setSupport(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm font-normal text-[#273444]"
            />
          </label>
        </div>
      </div>

      {/* Live Preview */}
      <div className="space-y-4 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2 no-print">
          <h2 className="font-display text-lg font-bold text-[#102A49]">Canlı Ön İzleme</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCopy("md")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-bold text-[#102A49] hover:border-[#DD3209]"
            >
              {copiedMode === "md" ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedMode === "md" ? "Kopyalandı" : "Markdown"}
            </button>
            <button
              type="button"
              onClick={() => handleCopy("txt")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] bg-white px-3 py-2 text-xs font-bold text-[#102A49] hover:border-[#DD3209]"
            >
              {copiedMode === "txt" ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Metin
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

        <div className="print-area rounded-2xl border border-[#D6DEE1] bg-white p-6 shadow-xs">
          <div className="border-b-2 border-[#DD3209] pb-3">
            <p className="text-[11px] font-bold tracking-wider text-[#DD3209] uppercase">
              Türkiye Yüzyılı Maarif Modeli - Ders Planı Şablonu
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#102A49]">
              {course} - {grade}
            </h3>
            <p className="text-xs text-[#555E6B]">
              Tema: {theme} · Süre: {duration}
            </p>
          </div>

          <table className="mt-4 w-full border-collapse text-xs">
            <tbody>
              <tr className="border border-[#D6DEE1]">
                <th className="w-36 bg-[#102A49] px-3 py-2 text-left text-white">
                  Öğrenme Çıktısı
                </th>
                <td className="px-3 py-2 text-[#273444]">
                  <span className="font-mono font-bold text-[#AE191B]">{outcomeCode}:</span>{" "}
                  {outcomeText}
                </td>
              </tr>
              <tr className="border border-[#D6DEE1] bg-[#F6F8FC]">
                <th className="px-3 py-2 text-left text-[#102A49]">Kavramsal Beceri</th>
                <td className="px-3 py-2 text-[#273444]">{kb}</td>
              </tr>
              <tr className="border border-[#D6DEE1]">
                <th className="px-3 py-2 text-left text-[#102A49]">Programlar Arası</th>
                <td className="px-3 py-2 text-[#273444]">
                  {sdb} · {literacy} · {value}
                </td>
              </tr>
              <tr className="border border-[#D6DEE1] bg-[#F6F8FC]">
                <th className="px-3 py-2 text-left text-[#102A49]">Ön Değerlendirme</th>
                <td className="px-3 py-2 text-[#273444]">{preCheck}</td>
              </tr>
              <tr className="border border-[#D6DEE1]">
                <th className="px-3 py-2 text-left text-[#102A49]">Köprü Kurma</th>
                <td className="px-3 py-2 text-[#273444]">{bridge}</td>
              </tr>
              <tr className="border border-[#D6DEE1] bg-[#F6F8FC]">
                <th className="px-3 py-2 text-left text-[#102A49]">Uygulamalar</th>
                <td className="px-3 py-2 text-[#273444]">{activities}</td>
              </tr>
              <tr className="border border-[#D6DEE1]">
                <th className="px-3 py-2 text-left text-[#102A49]">Öğrenme Kanıtları</th>
                <td className="px-3 py-2 text-[#273444]">{evidence}</td>
              </tr>
              <tr className="border border-[#D6DEE1] bg-[#FCF8F4]">
                <th className="px-3 py-2 text-left text-[#AE191B]">Zenginleştirme</th>
                <td className="px-3 py-2 text-[#273444]">{enrichment}</td>
              </tr>
              <tr className="border border-[#D6DEE1] bg-[#FCF8F4]">
                <th className="px-3 py-2 text-left text-[#AE191B]">Destekleme</th>
                <td className="px-3 py-2 text-[#273444]">{support}</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-4 text-[11px] text-[#8A94A6]">
            maarifmodeli.org/araclar/ders-plani-olusturucu ile oluşturulmuştur.
          </p>
        </div>
      </div>
    </div>
  );
}
