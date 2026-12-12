import type { Metadata } from "next";

// Shared per-page metadata builder. Every page under src/app should build
// its `export const metadata` with this instead of hand-writing openGraph/
// twitter blocks, so every route gets its own og:title / og:description /
// canonical URL instead of silently inheriting the homepage's (the root
// layout's `metadata` only supplies sitewide defaults + metadataBase — a
// page that skips this helper falls back to those defaults for anything it
// doesn't set itself).
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | DevCompass Docs`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "DevCompass Docs",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
