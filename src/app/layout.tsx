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

const title = "DevCompass Docs | Pre-install, MCP, Reachability & Dependency Security CLI";
const description =
  "Documentation for DevCompass — an open-source CLI, zero-dependency stdio MCP server (9 tools), GitHub Action, and Node.js API for multi-language dependency security (Python, Go, Rust, Java + custom adapters), container & OS package security (`devcompass container`), pre-install package vetting (`devcompass check`), AST CVE reachability (`devcompass reachability`), complete unused-code analysis (`devcompass unused`), and multi-PM audits across OSV CVEs, CISA KEV & EPSS, streaming `.tgz` malware, Sigstore DSSE provenance, SPDX licenses, SARIF/CycloneDX VEX/SPDX SBOMs, and verified auto-fix.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "DevCompass",
    "dependency health checker",
    "polyglot security Python Go Rust Java",
    "devcompass polyglot",
    "pre-install package security",
    "container security Dockerfile OCI",
    "MCP server dependency security",
    "vulnerability reachability",
    "CVE reachability oxc-parser",
    "CycloneDX VEX",
    "npm audit alternative",
    "pnpm yarn bun security",
    "OSV CISA KEV EPSS",
    "Sigstore DSSE provenance",
    "slopsquatting detection",
    "unused code oxc-parser knip",
    "SARIF CycloneDX SPDX SBOM",
    "supply chain security",
    "license compliance",
    "dependency graph",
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
    softwareVersion: "6.0.2",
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
