# maarifmodeli.org İçerik ve Yayın Rehberi

Bu rehber, **maarifmodeli.org** için Antigravity günlük blog ajanı ve editörler tarafından sıfır AI-slop, yüksek SEO/GEO kalitesinde içerik üretilmesi için hazırlanmıştır.

## Mimari
- **Önyüz:** Next.js 16 App Router + Tailwind CSS v4 (Git tabanlı statik/ISR)
- **İçerik Dizinleri:**
  - `content/rehber/*.md`: Kapsamlı başvuru rehberleri (`/rehber/<slug>`)
  - `content/blog/*.md`: Günlük blog yazıları (`/blog/<slug>`)
  - `content/haber/*.md`: MEB/TTKB duyuru ve geçiş haberleri (`/haber/<slug>`)
- **Otomatik Yayın:** `npm run agent:publish -- content/blog/<slug>.md` (doğrulama -> build -> `git push origin main` -> Vercel canlı HTTP 200 -> IndexNow + Search Console).

## 12 Tema Rotasyon Kodu (`topicCode`)
1. `GECIS_TAKVIMI`
2. `OGRETMEN_UYGULAMA`
3. `FARKLILASTIRMA`
4. `OLCME_DEGERLENDIRME`
5. `ERDEM_DEGER_EYLEM`
6. `BECERI_CERCEVESI`
7. `OKURYAZARLIK`
8. `VELI_REHBERI`
9. `LGS_YKS_ETKISI`
10. `OKUL_ONCESI_ILKOKUL`
11. `ORTAOKUL_LISE`
12. `SDB_EGILIMLER`

## Zorunlu Frontmatter Alanları
- `slug`: Küçük ASCII harf, rakam ve tire (`^[a-z0-9-]+$`)
- `type`: `"blog" | "rehber" | "haber"`
- `title`: 12-110 karakter özgün Türkçe başlık
- `summary`: 2-3 cümlelik doğrudan yanıt (60-400 karakter)
- `topicCode`: Yukarıdaki 12 koddan biri (bir önceki blogla aynı olamaz)
- `category`, `tags`, `publishedAt`, `updatedAt`, `authorName`, `sourceRef`, `relatedTools`
- `keyFacts`: En az 4 adet `{ label, value }`
- `faqs`: En az 3 adet `{ question, answer }`
- `officialLinks`: Yalnızca `.gov.tr` veya `.edu.tr` bağlantıları

## Yasaklar
- Em-dash (`—`) ve en-dash (`–`) kullanılmaz; yalnızca normal tire (`-`) kullanılır.
- AI-slop kalıpları ("Bu yazımızda", "Gelin birlikte inceleyelim", "Haydi göz atalım", "Unutmayın ki", "Sonuç olarak", "Devrim niteliğinde", "Büyüleyici") yasaktır.
- En az 1 adet GFM Markdown tablosu zorunludur.
- Doğrulanmamış sınav tarihi veya yönetmelik değişikliği tahmin edilmez.
