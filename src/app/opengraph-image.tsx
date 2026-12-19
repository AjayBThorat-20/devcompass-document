import { ImageResponse } from "next/og";
import CompassMark from "@/Components/UI/CompassMark";

export const alt = "DevCompass Docs";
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
          justifyContent: "center",
          padding: "96px",
          background: "#121212",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <CompassMark size={88} />
          <div style={{ fontSize: 64, fontWeight: 700, color: "#f5f5f5", display: "flex" }}>
            DevCompass
          </div>
        </div>
        <div style={{ fontSize: 40, color: "#a3a3a3", marginTop: 32, display: "flex" }}>
          Documentation (v7.0.0)
        </div>
        <div style={{ fontSize: 28, color: "#7a7a7a", marginTop: 28, maxWidth: 960, display: "flex" }}>
          Zero-config scanning, GitHub Advisory DB sync, JS/TS + polyglot &amp; container security, pre-install `check`/`protect`, reachability, `policy` floors, `team` posture &amp; evidence replay.
        </div>
      </div>
    ),
    { ...size }
  );
}
