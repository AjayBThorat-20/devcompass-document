import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { healthTiers } from "@/constants/config";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "checks", label: "Checks & Data Sources" },
  { id: "health-score", label: "Health Score Formula" },
  { id: "risk-levels", label: "Fix Risk Levels" },
  { id: "data", label: "What Data Goes Where" },
];

export const metadata = pageMetadata({
  title: "How It Works",
  description:
    "How DevCompass scans Python/Go/Rust/Java ecosystems, containers/OS packages, screens packages pre-install, serves 9 MCP tools, checks multi-PM lockfiles across OSV/KEV/EPSS, .tgz malware & DSSE provenance, SPDX AST licenses, AST function reachability, and knip + oxc-parser unused code; the asymptotic health score; fix risk levels; and privacy guarantees.",
  path: "/how-it-works",
});

const checks = [
  {
    name: "Zero-Config Discovery, ScanPlan & Doctor / Setup",
    source: "devcompass · devcompass scan · devcompass discover · devcompass doctor · devcompass setup",
    detail:
      "Runs a bounded read-only discovery pass (`core/discovery/index.js`) guarding against scanning `/` or `$HOME`, tracking escaped symlinks, identifying lockfile conflicts, frameworks, workspaces, Dockerfiles/Compose, and non-JS manifests into a deterministic `ScanPlan`. `devcompass doctor` checks Node/PM tools, `oxc-parser`, advisory snapshots, and `0700`/`0600` local permissions (read-only unless `--fix`), and `devcompass setup` previews/applies pinned MCP & CI integrations.",
  },
  {
    name: "Pre-Install Protection, Install Guard & Hardened MCP Server",
    source: "devcompass check <pkg> · devcompass protect run · devcompass mcp",
    detail:
      "Before package managers execute lifecycle scripts, `devcompass check` and `devcompass protect run` verify full transitive trees across `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, and `bun.lock` with SRI integrity hashes & duplicate occurrences (fail-closed if lockfiles are missing), block 404 slopsquatting, `.tgz` malware, Sigstore TUF/Rekor DSSE mismatches, KEV/critical/high CVEs, and license violations, log audit events to `install-audit.jsonl`, and roll back cleanly on mid-install or lockfile mismatch. `devcompass mcp` enforces `allowedRoots`, `8 KiB` header / `2 MiB` frame caps, concurrency queues, per-tool timeouts, and `-32602` schema validation across 9 stdio tools.",
  },
  {
    name: "Direct GitHub Advisory Database & Whole-Tree CVEs",
    source: "devcompass cve sync (CC BY 4.0) + OSV + CISA KEV + FIRST EPSS + NVD (optional)",
    detail:
      "Syncs GitHub Advisory Database snapshots atomically in SQLite (`github-advisory.provider.js`, `snapshot-store.js`, `range-matcher.js` for semver, PEP 440 PyPI, and Go intervals), allowing offline CVE lookups without legacy `npm audit` noise alongside whole-tree OSV, CISA KEV active-exploitation alerts, FIRST EPSS scores, and optional NIST NVD CVSS vectors.",
  },
  {
    name: "Multi-Language Ecosystems (Python, Go, Rust, Java + Custom)",
    source: "devcompass polyglot · analyze --polyglot (or automatic fallback without package.json) · registerEcosystemAdapter()",
    detail:
      "Parses Python (`poetry.lock`, `uv.lock`, `Pipfile.lock`, recursive `requirements*.txt`, `pyproject.toml`, `.venv` licenses), Go (`go.mod` `replace` + `// indirect`, `go.sum`, `go.work`), Rust (`Cargo.lock` v1–v4 + `Cargo.toml` workspaces), and Java (multi-module `pom.xml` `${...}` + `<dependencyManagement>`, `gradle.lockfile`, `build.gradle`, `libs.versions.toml`) alongside custom runtime adapters into OSV (`PyPI`, `Go`, `crates.io`, `Maven`) + KEV/EPSS queries, `devcompass why --lang`, and CycloneDX/SPDX/SARIF exports — guarded from JS auto-upgrades and JS reachability drops.",
  },
  {
    name: "Container & OS Package Security (APK, DPKG & RPM SQLite)",
    source: "devcompass container · analyze --container (Dockerfile + Compose + streaming tar/OCI + OSV APK/DPKG/RPM)",
    detail:
      "Audits multi-stage Dockerfiles, `.dockerignore`, and Compose manifests offline; streams `.tar`/`.tar.gz` Docker `save` & OCI image layers in O(1) memory with `.wh.*` whiteouts, bundled `node_modules` discovery, and safe `docker`/`podman save` integration; and parses Alpine APK, Debian/Ubuntu/Distroless DPKG, and RPM SQLite (`rpmdb.sqlite`) / binary RPM header & manifest databases into multi-ecosystem OSV + CISA KEV/EPSS queries (with `<redacted>` secret masking; legacy BerkeleyDB `Packages` flags `incomplete`).",
  },
  {
    name: "JS/TS & Cross-Language (Python/Go) Reachability",
    source: "devcompass reachability [--lang python|go] · devcompass why --reach · analyze --reachable-only",
    detail:
      "Builds an inter-procedural AST import and call-graph with `oxc-parser` across JS/TS/JSX/TSX (`tsconfig` `@/*` aliases, Next.js App/Pages Router, `'use server'`), OSV `ecosystem_specific`, and `data/vulnerable-symbols.json`, plus native Python & Go source reachability (`cross-lang.analyzer.js`) where dynamic reflection (`importlib`, `exec`, `getattr`) falls back strictly to `unknown`. Conservative verdicts (`function-reachable`, `package-reachable`, `function-not-reached`, `not-imported`, `unknown`) gate `--reachable-only` (only when `coverageComplete` is true) and emit SARIF `codeFlows` + CycloneDX 1.5 VEX.",
  },
  {
    name: "Monitoring, Hierarchical Policy, Team Server & Evidence Replay",
    source: "devcompass monitor · devcompass policy · devcompass team · devcompass release",
    detail:
      "`monitor` tracks inventory drift & KEV escalations in `monitor.db` with validated HTTPS webhooks; `policy` enforces non-overridable org → team → project security floors (`minFailOn`, `requiresStrict`, `bannedLicenses`, waiver expiry & `approvedBy`); `team` aggregates multi-repo posture in `team.db` behind a localhost XSS-escaped Bearer dashboard; and `release` seals canonical SHA-256 + optional HMAC-SHA256 bundles over scan + SBOM/SARIF/advisory artifacts for deterministic offline replay.",
  },
  {
    name: "Supply-Chain, Provenance & Source Malware",
    source: "Offline security-local + tar-stream source-scanner.js + @sigstore/verify provenance.verifier.js + slopsquatting.detector.js",
    detail:
      "Inspects install hooks (`preinstall`/`install`/`postinstall`/`prepare`) and referenced JS files offline for shell pipes, credential exfiltration, C2 webhooks, and obfuscated eval; verifies Sigstore DSSE/Fulcio X.509 certificate chains, Rekor inclusion SET/Merkle proofs, TUF trusted roots, workflow SAN + OIDC issuer identity policies, SHA-512 tarball digests, attested repository URLs, and chronological provenance downgrades (`provenanceDowngrade`); and flags download-verified typosquats, AI slopsquatting, workspace/internal dependency confusion, maintainer transfers, and tarball size jumps.",
  },
  {
    name: "License Compliance",
    source: "Local lockfiles/node_modules + npm registry SPDX metadata",
    detail:
      "Uses a recursive SPDX AST parser (`AND`, `OR`, `WITH`, and parentheses) across installed dependencies against restricted/copyleft license sets and enforces strict gates via `--fail-on-license`, `--fail-on-unknown-license`, and `--fail-on-invalid-license`.",
  },
  {
    name: "Complete Unused Code & Dependencies",
    source: "Local — knip + oxc-parser AST (`knip+oxc` & zero-subprocess `oxc-fallback`)",
    detail:
      "Runs via `devcompass unused` (`deadcode`) or opt-in `analyze --unused-code` across JS, TS, JSX, TSX, ESM, CJS, and workspaces to report unused files, exports, unexported dead functions/classes, TypeScript types/interfaces/enums, duplicate exports, unused dependencies, unlisted imports, and unresolved paths — mapping symbols to file/line/col SARIF locations without auto-uninstalling unless `--remove-unused` is passed.",
  },
  {
    name: "Outdated Packages",
    source: "npm registry + semver range resolution",
    detail:
      "Computes both latest published versions and `wanted` versions allowed by your declared semver ranges (treating `0.x` minor bumps as major-breaking).",
  },
  {
    name: "Optional AI & Ecosystem Alerts",
    source: "Configured LLM provider / Ollama; opt-in GitHub API (--ecosystem)",
    detail:
      "Disabled by default. Opt into GitHub ecosystem/predictive warnings with `--ecosystem` (pair with `GITHUB_TOKEN`), and use `devcompass ai` only when explicitly invoked.",
  },
];

const riskLevels = [
  {
    label: "Safe",
    description:
      "Patch-level updates and high-confidence non-breaking security fixes of direct dependencies only. Never uninstalls unused packages and never installs transitive packages at top level.",
  },
  {
    label: "Moderate",
    description:
      "Minor-version updates and lower-confidence findings — previewed before any manifest change.",
  },
  {
    label: "Risky",
    description:
      "Major-version upgrades, package replacements, or heuristic removals (`--remove-unused` only). Pair with `--overrides` for transitive CVEs, `--verify` for test rollback, or `--migrate-syntax` for major codemods.",
  },
];

export default function Page() {
  return (
    <DocsShell
      path="/how-it-works"
      title="How It Works"
      description="How DevCompass collects multi-ecosystem signals, computes its asymptotic health score, classifies auto-fixes, and protects your source privacy."
      toc={toc}
    >
      <section id="checks" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Checks &amp; Data Sources</h2>
        <p className="mt-2 text-muted-foreground">Whole-tree coverage across lockfiles, vulnerability feeds, and local static checks.</p>

        <div className="mt-6 space-y-6">
          {checks.map((check) => (
            <div key={check.name} className="panel p-5">
              <h3 className="font-bold text-foreground">{check.name}</h3>
              <p className="mt-1 text-xs font-mono text-primary">{check.source}</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{check.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="health-score" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Health Score Formula (v5+ / v6)</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Traced from <code>core/services/health-calculator.js</code>: scores start at{" "}
          <code>10.0</code> using an asymptotic category-cap model so large projects with many
          outdated packages cannot score worse than a project with a critical vulnerability. Each
          issue adds its severity weight (<code>CRITICAL 3.0</code>, <code>HIGH 2.0</code>,{" "}
          <code>MEDIUM 1.2</code>, <code>LOW 0.3</code>) to its category sum, and each category
          deducts at most its cap via <code>cap * (1 - Math.exp(-sum / cap))</code> (
          <code>security: 5</code>, <code>license: 1.5</code>, <code>quality: 1.5</code>,{" "}
          <code>outdated: 1.5</code>, <code>unused: 0.5</code>). Any <code>CRITICAL</code> or CISA
          KEV vulnerability caps the final score at <strong>3.9</strong>; any <code>HIGH</code>{" "}
          vulnerability caps it at <strong>5.9</strong>.
        </p>

        <div className="mt-6 panel p-2 md:p-4">
          {healthTiers.map((tier) => (
            <div key={tier.label} className="list-row px-2">
              <span className="text-xl flex-shrink-0" aria-hidden>{tier.icon}</span>
              <span className="font-mono text-sm text-foreground w-28 flex-shrink-0">{tier.range}</span>
              <span className="font-semibold text-foreground">{tier.label}</span>
              <span className="text-muted-foreground text-sm">— {tier.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="risk-levels" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Fix Risk Levels</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          <code>devcompass fix</code> classifies every action before modifying files:
        </p>
        <div className="mt-6 space-y-4">
          {riskLevels.map((level) => (
            <div key={level.label} className="panel p-5">
              <h3 className="font-bold text-foreground">{level.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{level.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Every <code>fix</code> run backs up <code>package.json</code> and your active lockfile (
          <code>package-lock.json</code>, <code>pnpm-lock.yaml</code>, <code>yarn.lock</code>,{" "}
          <code>bun.lock</code> / <code>bun.lockb</code>) before making changes — see{" "}
          <Link href="/configuration#file-locations" className="link-underline text-primary font-semibold">
            Configuration
          </Link>{" "}
          for rollback and <code>fix undo</code> details.
        </p>
      </section>

      <section id="data" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What Data Goes Where</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Only package names and versions go to OSV, the npm registry, and optional NVD / GitHub;
          CISA KEV downloads the public KEV catalog; FIRST EPSS receives CVE IDs only. Your source
          code, local paths, and secrets are never uploaded — and <code>analyze</code> writes
          zero files into the scanned project. Pass <code>--offline</code> to skip all network calls
          or <code>--no-cache</code> to bypass local caching.
        </p>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Optional AI commands send summarized dependency metadata (never source code, paths, or
          credentials) to your configured provider, or stay 100% local via Ollama (
          <code>devcompass llm add --provider local</code>). During{" "}
          <code>devcompass fix --migrate-syntax</code>, external AI uploads require explicit
          interactive approval or <code>--allow-external-ai</code> (never implied by{" "}
          <code>--yes</code>), skip files matching credential patterns, and validate rewrites with{" "}
          <code>oxc-parser</code>.
        </p>
      </section>
    </DocsShell>
  );
}
