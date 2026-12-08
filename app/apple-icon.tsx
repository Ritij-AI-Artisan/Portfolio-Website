import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#E85D04" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path
            d="M11 25.5V8h6.4a5.1 5.1 0 0 1 0 10.2H11M16.6 18.2l5.9 7.3"
            fill="none"
            stroke="#fff"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="8.5" r="2.2" fill="#0C0B09" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
