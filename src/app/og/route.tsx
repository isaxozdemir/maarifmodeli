import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = (searchParams.get("title") || "Türkiye Yüzyılı Maarif Modeli").slice(0, 110);
  const sub = (searchParams.get("sub") || "Rehber, Öğretim Programları ve Uygulama Araçları").slice(0, 130);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 68,
          background: "linear-gradient(135deg, #102A49 0%, #16375E 58%, #AE191B 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#F18826", letterSpacing: 1.5 }}>
            MAARİF MODELİ · TYMM
          </div>
          <div style={{ fontSize: 22, opacity: 0.85 }}>maarifmodeli.org</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1020 }}>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.14 }}>{title}</div>
          <div style={{ fontSize: 25, opacity: 0.86, lineHeight: 1.35 }}>{sub}</div>
        </div>

        <div
          style={{
            display: "flex",
            width: 120,
            height: 6,
            borderRadius: 4,
            background: "#DD3209",
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
