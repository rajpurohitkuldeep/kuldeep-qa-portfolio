import { ImageResponse } from "next/og";

export const alt = "Kuldeep Singh — Senior QA Engineer & SDET";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "64px",
          background: "#0E1015",
          color: "#F8FAFC",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "2px solid rgba(52, 211, 153, 0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#171A22",
              border: "2px solid #34D399",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#34D399",
            }}
          >
            KS
          </div>
          <span style={{ fontSize: "22px", color: "#94A3B8" }}>
            Role Compatibility Evaluator · Resume &amp; Evidence
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, letterSpacing: "-0.03em" }}>
            Kuldeep Singh
          </div>
          <div style={{ fontSize: "30px", color: "#34D399", fontWeight: 600 }}>
            Senior QA Engineer &amp; SDET
          </div>
          <div style={{ fontSize: "22px", color: "#CBD5E1" }}>
            Android &amp; iOS CX QA · Selenium (Java) · POM · BDD · REST Assured
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#94A3B8" }}>
          <span>rajpurohitkuldeep009@gmail.com</span>
          <span>9549805669</span>
        </div>
      </div>
    ),
    { ...size }
  );
}