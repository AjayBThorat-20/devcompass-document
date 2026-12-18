import React from "react";
import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

const limitations = [
  "Whole-tree lockfile parsing covers npm (package-lock.json v2/v3 + workspaces), pnpm (pnpm-lock.yaml v5–v9 + pnpm-workspace.yaml), yarn (Classic v1 & Berry), and text bun.lock. Binary bun.lockb and npm lockfileVersion 1 fall back to direct dependencies and mark the scan incomplete.",
  "`npm audit` (filtered to HIGH and CRITICAL) runs on npm projects; non-npm managers rely on whole-tree OSV, KEV, EPSS, NVD, and supply-chain checks.",
  "Unused-code (`devcompass unused` via `knip` + `oxc-parser` AST or `--no-knip` fallback), typosquat/slopsquat, and lifecycle-script checks are heuristics — confirm nothing loads a file or package dynamically before removing it.",
  "AST vulnerability reachability (`devcompass reachability` and `analyze --reachable-only`) relies on curated `data/vulnerable-symbols.json` entries plus OSV `ecosystem_specific.imports`/`functions`; missing symbol specs on imported packages (`package-reachable`) and dynamic `require()`/`import()`/`eval` or incomplete graphs (`unknown`) fail open in policy gates by design so uncertain CVEs are never silently suppressed.",
  "Vulnerability, provenance, and metadata lookups require network access (OSV, NVD, CISA KEV, FIRST EPSS, npm registry, streaming `.tgz` tarball fetch, and Sigstore TUF/Rekor trust-root sync). Use `--offline` for local-only `security-local`, AST `reachability` (with lockfile/OSV data), lockfile `--fail-on-license`, `unused`, and opt-in `unused-code` checks; `--no-cache` bypasses `~/.devcompass/cache` (note `--fail-on` / `--ci` scans exit `2` fail-closed if incomplete unless `--allow-incomplete` is passed).",
  "Opt-in `--ecosystem` / predictive checks query GitHub's API and are capped at 60 requests/hour without `GITHUB_TOKEN` — set it via environment variable or `devcompass config`. Stored keys on disk are locally obfuscated, so prefer CI env vars.",
];

export default function Limitations() {
  return (
    <section id="limitations" className="scroll-mt-20">
      <div className="flex items-start gap-4">
        <div className="inline-flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-2xl border border-destructive/30 bg-destructive/10">
          <FaExclamationTriangle className="w-5 h-5 text-destructive" />
        </div>
        <h2 className="text-xl font-bold text-foreground md:text-2xl pt-1.5">Limitations</h2>
      </div>

      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
        DevCompass is useful, but it isn&apos;t complete or infallible. Know these before you
        rely on it:
      </p>

      <ul className="mt-6 space-y-3">
        {limitations.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
            <span className="text-muted-foreground select-none mt-0.5">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-muted-foreground">
        See{" "}
        <Link href="/troubleshooting" className="link-underline font-semibold text-primary">
          Troubleshooting
        </Link>{" "}
        for GitHub rate limits, offline use, and proxy setups.
      </p>
    </section>
  );
}
