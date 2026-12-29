import { ImageResponse } from "next/og";

export const alt = "KAKERUN PICKLE — COMING SOON.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0a", color: "#f4f4f2", padding: "58px 70px" }}>
      <div style={{ display: "flex", fontFamily: "Arial", fontSize: 28, fontWeight: 700, letterSpacing: "-0.04em" }}>KAKERUN PICKLE</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontFamily: "Arial", fontSize: 108, fontWeight: 700, letterSpacing: "-0.075em" }}>COMING SOON.</div>
        <div style={{ display: "flex", fontFamily: "Arial", fontSize: 23, letterSpacing: "0.1em" }}>OFFICIAL SITE</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #444444", paddingTop: 20, fontFamily: "Arial", fontSize: 15, letterSpacing: "0.15em" }}>
        <span>© KAKERUN PICKLE</span><span>OFFICIAL SITE</span>
      </div>
    </div>,
    size,
  );
}
