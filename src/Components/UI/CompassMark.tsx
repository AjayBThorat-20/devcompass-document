import React from "react";

// Pure inline SVG compass mark for next/og (Satori) ImageResponse routes so
// /apple-icon, /icon, and /opengraph-image never fetch external Twemoji PNGs
// from cdn.jsdelivr.net during offline or restricted Vercel builds.
export default function CompassMark({ size = 88 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" fill="#111827" stroke="#38bdf8" strokeWidth="3.5" />
      <circle cx="32" cy="32" r="21" stroke="#334155" strokeWidth="1.5" />
      <polygon points="32,11 39,32 32,28 25,32" fill="#ef4444" />
      <polygon points="32,53 39,32 32,36 25,32" fill="#e2e8f0" />
      <circle cx="32" cy="32" r="3" fill="#0f172a" stroke="#f8fafc" strokeWidth="1.5" />
    </svg>
  );
}
