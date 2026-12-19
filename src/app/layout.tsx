import type { Metadata } from "next";
import localFont from "next/font/local";
import { Sora } from "next/font/google";
import "./globals.css";
import DefaultLayout from "../Components/Layout/defaultLayout";
import ReduxProvider from "@/providers/ReduxProvider";
import Script from "next/script";

// Single typeface for headings and body text - documentation reads as
// technical reference material, so one clean sans (rather than a
// serif/sans editorial pairing) is used throughout instead of a
// separate display face for headings.
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600"],
  display: "swap",
});
// Utility face for eyebrows, stat figures, and CLI command examples.
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://devcompass.ajaythorat.com";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

const title = "DevCompass Docs | Zero-Config, Pre-install, MCP, Governance & Dependency Security CLI";
const description =
  "Documentation for DevCompass — an open-source 30-command CLI, hardened stdio MCP server (9 tools), GitHub Action, and Node.js API for zero-config repository scanning (`devcompass scan` / `discover`), offline GitHub Advisory DB sync (`cve sync`), JS/TS (`npm`, `pnpm`, `yarn`, `bun`), Python/Go/Rust/Java ecosystems (`polyglot`), Dockerfiles & RPM/APK/DPKG containers (`container`), pre-install vetting (`check` / `protect`), JS/TS + Python/Go reachability (`reachability`), dead code (`unused`), drift monitoring (`monitor`), org policy floors (`policy`), self-hosted posture dashboards (`team`), tamper-evident evidence replay (`release`), and test-verified auto-fix (`fix`).";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "DevCompass",
    "devcompass scan",
    "dependency health checker",
    "polyglot security Python Go Rust Java",
    "GitHub Advisory Database offline",
    "pre-install package security",
    "container security Dockerfile OCI RPM",
    "MCP server dependency security",
    "vulnerability reachability",
    "CVE reachability Python Go oxc-parser",
    "CycloneDX VEX",
    "npm audit alternative",
    "pnpm yarn bun security",
    "OSV CISA KEV EPSS",
    "Sigstore DSSE provenance",
    "release evidence bundle replay",
    "organization policy hierarchy",
    "unused code oxc-parser knip",
    "SARIF CycloneDX SPDX SBOM",
    "verified auto-fix",
    "Node.js security",
  ],
  authors: [{ name: "Ajay Thorat", url: "https://ajaythorat.com" }],
  creator: "Ajay Thorat",
  publisher: "Ajay Thorat",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: googleVerification,
    other: bingVerification
      ? {
          "msvalidate.01": bingVerification,
        }
      : {},
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "DevCompass Docs",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const softwareStructuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "DevCompass",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform (Node.js)",
    softwareVersion: "7.0.0",
    description,
    url: siteUrl,
    downloadUrl: "https://www.npmjs.com/package/devcompass",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    // Same @id as the Person on ajaythorat.com, so search engines treat the
    // author here and the person there as one entity.
    author: {
      "@type": "Person",
      "@id": "https://ajaythorat.com/#person",
      name: "Ajay Thorat",
      url: "https://ajaythorat.com",
    },
    sameAs: [
      "https://github.com/AjayBThorat-20/devcompass",
      "https://www.npmjs.com/package/devcompass",
    ],
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DevCompass Docs",
    url: siteUrl,
  };

  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Applies the persisted theme before first paint to avoid a
            wrong-theme flash and keep the DOM class in sync with the
            Redux store's initial state (see themeSlice.getInitialMode).
            Dark is the default for first-time visitors (no stored
            preference yet) rather than following system preference. */}
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(!t){t="dark";localStorage.setItem("theme",t);}document.documentElement.classList.toggle("dark",t==="dark");}catch(e){}})();`,
          }}
        />

        {/* Google Analytics */}
        {gaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}

        {/* Structured Data - plain <script> tags, not next/script: Next.js
            defers next/script content to client-side injection regardless
            of strategy, so it never appears in the static/SSR HTML that
            crawlers and social unfurlers read. A plain script tag renders
            as real static markup. */}
        <script
          id="software-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareStructuredData),
          }}
        />
        <script
          id="website-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData),
          }}
        />
      </head>
      <body
        className={`${sora.variable} ${geistMono.variable} antialiased transition-colors duration-200`}
      >
        <ReduxProvider>
          <DefaultLayout>{children}</DefaultLayout>
        </ReduxProvider>
      </body>
    </html>
  );
}
