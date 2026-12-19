import React from "react";
import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

const limitations = [
  "Whole-tree lockfile parsing covers npm (package-lock.json v2/v3 + workspaces), pnpm (pnpm-lock.yaml v5–v9 + pnpm-workspace.yaml), yarn (Classic v1 & Berry), and text bun.lock. Binary bun.lockb and npm lockfileVersion 1 fall back to direct dependencies and mark the scan incomplete.",
  "Container OS package scanning covers Alpine APK, Debian/Ubuntu/Distroless DPKG, and RPM SQLite databases (`rpmdb.sqlite`, binary RPM headers, and structured manifests); legacy RPM BerkeleyDB `Packages` images report `incomplete: true`. Root `/` and `$HOME` bare scans are guarded unless `--allow-root-scan` is passed.",
  "Direct GitHub Advisory DB sync (`devcompass cve sync`) covers offline npm/PyPI/Go/Cargo/Maven matching cleanly; when not synced, `npm audit` (HIGH/CRITICAL) runs on npm projects alongside whole-tree OSV, KEV, EPSS, NVD, and supply-chain checks.",
  "Unused-code (`devcompass unused` via `knip` + `oxc-parser` AST or `--no-knip` fallback), typosquat/slopsquat, and lifecycle-script checks are heuristics — confirm nothing loads a file or package dynamically before removing it.",
  "AST vulnerability reachability (`devcompass reachability`, including `--lang python|go` and `analyze --reachable-only`) forces dynamic reflection (`importlib`, `exec`, `getattr`, dynamic `require()`, missing symbol specs, or incomplete graphs) to conservative `unknown` / fail-open policy behavior so uncertain CVEs are never silently suppressed.",
  "Live OSV, NVD, CISA KEV, FIRST EPSS, npm registry, `.tgz` tarball fetch, and Sigstore TUF/Rekor syncs require network access unless using a local GitHub Advisory DB snapshot (`devcompass cve sync`). `--offline` runs `security-local`, local advisories, lockfile `--fail-on-license`, AST `reachability`, `unused`, and local `container` scans (`--fail-on` / `--ci` scans exit `2` fail-closed if incomplete unless `--allow-incomplete` is passed).",
  "Opt-in `--ecosystem` / predictive checks query GitHub's API (60 req/hr without `GITHUB_TOKEN`). Prefer CI env vars or `--*-stdin` flags over argv flags; `~/.devcompass/` uses `0700`/`0600` permissions (verify via `devcompass doctor`).",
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
