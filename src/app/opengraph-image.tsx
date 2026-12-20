import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "maarifmodeli.org - Türkiye Yüzyılı Maarif Modeli Rehber ve Uygulama Merkezi";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #102A49 0%, #193A62 60%, #7D2517 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#DD3209",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            M
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, opacity: 0.95 }}>maarifmodeli.org</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 940 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#F18826", letterSpacing: 2 }}>
            TÜRKİYE YÜZYILI MAARİF MODELİ
          </div>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.12 }}>
            Müfredat Rehberi, Ders Planı ve Rubrik Merkezi
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, fontSize: 22, opacity: 0.88 }}>
          <div>18 Öğretim Programı</div>
          <div>•</div>
          <div>6 Ücretsiz Araç</div>
          <div>•</div>
          <div>2026-2027 Güncel</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
