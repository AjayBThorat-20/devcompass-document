import { ImageResponse } from "next/og";
import CompassMark from "@/Components/UI/CompassMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
        }}
      >
        <CompassMark size={112} />
      </div>
    ),
    { ...size }
  );
}
