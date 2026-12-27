import { ImageResponse } from "next/og";

export const alt = "MATRYA — Desarrollo web y automatizaciones";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#101e30", color: "#ffffff", padding: "72px 90px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 36, fontWeight: 700 }}>
        <span style={{ color: "#ff793f", fontSize: 48 }}>{"</>"}</span><span>MATRYA</span>
      </div>
      <div style={{ width: 72, height: 7, background: "#FF6B00", marginTop: 44, marginBottom: 28, borderRadius: 4 }} />
      <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>Diseñamos tu próxima gran etapa.</div>
      <div style={{ fontSize: 28, color: "#b9c5d2", marginTop: 28 }}>Diseño web, automatización y sistemas a medida.</div>
      <div style={{ fontSize: 22, color: "#ff9769", marginTop: 48 }}>matrya.cl</div>
    </div>,
    size,
  );
}
