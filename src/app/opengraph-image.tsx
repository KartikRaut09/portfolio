import { ImageResponse } from "next/og";
import { getProfileData } from "@/lib/content";

export const alt = "Kartik Raut — AI Engineer Portfolio (8-Bit Worlds Edition)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const profile = getProfileData();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0e0c22",
          padding: "64px",
          border: "12px solid #48528d",
          color: "#f6f2df",
          fontFamily: "monospace",
        }}
      >
        {/* Top HUD Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              backgroundColor: "#1b173d",
              border: "4px solid #ffb347",
              color: "#ffb347",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            PLAYER 1 READY // WORLD 2026
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              backgroundColor: "#52d681",
              color: "#06180d",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            OPEN TO WORK
          </div>
        </div>

        {/* Center Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 80,
              fontWeight: 900,
              color: "#f6f2df",
              letterSpacing: "-0.02em",
            }}
          >
            {profile.name.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#4deeea",
              fontWeight: 700,
            }}
          >
            {profile.headline}
          </div>
        </div>

        {/* Bottom Modules */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {["GENAI", "LLM AGENTS", "RAG", "GRPO RL", "FASTAPI"].map((mod) => (
            <div
              key={mod}
              style={{
                display: "flex",
                padding: "10px 18px",
                backgroundColor: "#1b173d",
                border: "3px solid #48528d",
                color: "#ffb347",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              {mod}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
