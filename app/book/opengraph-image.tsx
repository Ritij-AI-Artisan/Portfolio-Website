import { ImageResponse } from "next/og";

export const alt = "Ritij Srivastava — Let's talk GTM. Book a call.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#E85D04",
          padding: "64px 72px",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 4, opacity: 0.85 }}>
          <span>RITIJ SRIVASTAVA</span>
          <span>RITIJ.IN/BOOK</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>Let&apos;s talk GTM</div>
          <div style={{ fontSize: 34, marginTop: 28, maxWidth: 940, lineHeight: 1.35, opacity: 0.92 }}>
            I build GTM engines from zero: CRM, outbound, and AI automations that do the grunt work.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              background: "#0C0B09",
              color: "#FFFFFF",
              fontSize: 28,
              padding: "14px 30px",
              borderRadius: 999,
            }}
          >
            Book a 30-min call →
          </div>
          <span style={{ fontSize: 26, opacity: 0.85 }}>GTM Engineer · Founder&apos;s Office</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
