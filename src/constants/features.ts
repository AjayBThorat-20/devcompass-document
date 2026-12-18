import {
  FaShieldAlt,
  FaRobot,
  FaChartLine,
  FaProjectDiagram,
  FaTools,
  FaFileExport,
} from "react-icons/fa";
import { IconType } from "react-icons";

export interface FeatureGroup {
  id: string;
  icon: IconType;
  title: string;
  points: string[];
}

export const featureGroups: FeatureGroup[] = [
  {
    id: "security",
    icon: FaShieldAlt,
    title: "Security, Pre-install & Supply-Chain",
    points: [
      "Whole-tree vulnerability scanning via OSV across package-lock.json, pnpm-lock.yaml, yarn.lock, bun.lock, and monorepo workspaces — plus Python, Go, Rust & Java lockfiles, container OS packages (Alpine APK, Debian/Ubuntu/Distroless DPKG), and npm audit HIGH/CRITICAL checks",
      "Multi-language ecosystem security (`devcompass polyglot` / `analyze --polyglot`, extensible `registerEcosystemAdapter` API) parses Python (`poetry.lock`, `uv.lock`, `Pipfile.lock`, recursive `requirements*.txt`, `pyproject.toml`, `.venv` licenses), Go (`go.mod` `replace` & `// indirect`, `go.sum`, `go.work`), Rust (`Cargo.lock`, `Cargo.toml` workspaces), and Java (`pom.xml` multi-module/properties, `gradle.lockfile`, `build.gradle`, `libs.versions.toml`) into OSV `PyPI`/`Go`/`crates.io`/`Maven` + KEV/EPSS checks, `devcompass why --lang`, and CycloneDX/SPDX/SARIF exports (and `devcompass analyze` works natively in non-JS repos without `package.json`)",
      "Container & OS package security (`devcompass container` / `analyze --container`) audits multi-stage Dockerfiles, `.dockerignore`, Compose manifests, streaming `.tar`/`.tar.gz` Docker & OCI image archives (with `.wh.*` whiteouts), rootfs trees, and local `docker`/`podman` images with `<redacted>` secret masking and KEV/EPSS-enriched OS CVEs",
      "Pre-install screening (`devcompass check <pkg> [--inspect-source --install]`) resolves the full transitive tree (`npm install --package-lock-only --ignore-scripts`, honoring `.npmrc` and `npm_config_registry`) to block 404 slopsquatting, hidden streaming `.tgz` malware (supporting >16 MB packages like `next` and failing `incomplete` if downloads truncate) & install-hook JS helpers, cryptographic Sigstore TUF/Rekor/identity provenance mismatches & downgrades, KEV/critical/high CVEs, typosquats, compound 0-day droppers, http:// / git:// URLs, and license violations before `npm install` runs",
      "CISA KEV and FIRST EPSS enrichment prioritizes actively exploited CVEs above theoretical severity",
      "Optional NIST NVD API enrichment resolves CVSS severity scores across aliased CVE/GHSA advisories",
      "Static source & supply-chain inspection (`security-local` works offline including `node` install helpers, obfuscated eval, C2 webhooks & credential exfil; `security` adds registry signals) verifies Fulcio X.509/TUF/Rekor DSSE provenance with SAN/OIDC issuer identity checks, repo match, chronological provenance downgrades, workspace internal dependency confusion, typosquat/slopsquat patterns, maintainer handoffs, and tarball size spikes",
      "Incremental scanning (`--incremental`, `--cache-ttl`) & content-addressed `oxc-parser` AST cache (`~/.devcompass/cache/ast/`) with `--no-cache` bypass, `--offline` mode, batch SQLite CVE lookups, and SPDX AST memoization; prefers env vars (NVD_API_KEY, GITHUB_TOKEN) over local obfuscated storage",
    ],
  },
  {
    id: "compliance",
    icon: FaFileExport,
    title: "CI Policy Gates, Baselines & Compliance Exports",
    points: [
      "Deterministic severity, reachability & recursive SPDX license policy gates (--fail-on critical|high|medium|low|kev, --reachable-only, --fail-on-license, --fail-on-unknown-license, --fail-on-invalid-license, --only-direct, --fail-on-incomplete, --allow-incomplete) failing closed on incomplete gated CI scans with structured exit codes 0, 1, 2, 3",
      "Differential triage via devcompass baseline save (.devcompass-baseline.json) and project-level devcompass.config.json (failOn, strict license & reachableOnly policy flags, per-check toggles, and expiring ignores with required reason)",
      "Standards-compliant exports: OASIS SARIF v2.1.0 (`analyze` lockfile lines + source reachability `codeFlows` + `unused` file/line/col locations & suppressions), CycloneDX 1.5 SBOM with PURLs + VEX analysis (`exploitable` / `code_not_reachable`), SPDX 2.3 JSON, JSON (schemaVersion: 1), and single-scan Markdown PR summaries (--summary-file)",
      "Dedicated dead-code CI gating (`devcompass unused --fail-on-unused`, `--max-unused N`, `--production`, `--ignore-tests`) alongside opt-in `analyze --unused-code` / `checks[\"unused-code\"].enabled`",
      "Official GitHub Action (AjayBThorat-20/devcompass@v6.0.2) runs a single scan with `reachable-only`, `container`, and `polyglot` inputs, SARIF upload to Code Scanning, and sticky PR summary comments",
      "Zero writes to the scanned project directory during analyze — caches live strictly under ~/.devcompass/cache/ (or $DEVCOMPASS_HOME)",
    ],
  },
  {
    id: "visualization",
    icon: FaProjectDiagram,
    title: "Reachability, Dead Code & Graph Visualization",
    points: [
      "Vulnerability & function reachability (`devcompass reachability` / `reach`, `devcompass why --reach`) maps `oxc-parser` AST source import & call graphs across entrypoints (including Next.js App/Pages Router, `'use server'` actions, and `tsconfig.json`/`jsconfig.json` `@/*` path aliases), workspaces, and bounded `node_modules` hops (`function-reachable`, `package-reachable`, `function-not-reached`, `not-imported`, `unknown`) using OSV `ecosystem_specific` + `data/vulnerable-symbols.json`",
      "Complete unused code & dead-symbol analysis (`devcompass unused` / `deadcode`, `analyze --unused-code`) pairs `knip` (with Next.js & `--production` `!` entry markers) and `oxc-parser` AST (`knip+oxc` & `oxc-fallback`, supporting `tsconfig`/`jsconfig` `@/*` aliases) across JS, TS, JSX, TSX, ESM, CommonJS, and workspaces — finding unused files, exports, unexported dead functions/classes, TS types/interfaces/enums, duplicate exports, unused deps, unlisted imports, and unresolved relative paths",
      "`devcompass why <package> [--lang ...]` traces every installed copy and parent dependency chain across npm, pnpm, yarn, bun, and Python/Go/Rust/Java lockfiles",
      "5 interactive layouts: Tree, Force, Radial, Conflict, and Analytics — built around a vendored offline D3 v7 bundle",
      "Real-time dashboard filtering — vulnerable, outdated, deprecated, unused, conflict — plus depth control, search, zoom, and pan",
      "Export interactive self-contained HTML or JSON from the CLI, or export PNG / JSON / full reports directly in the browser",
    ],
  },
  {
    id: "fixing",
    icon: FaTools,
    title: "Verified Auto-Fix & Rollback",
    points: [
      "Executes updates natively via npm, pnpm, yarn, or bun with risk classification (safe, moderate, risky)",
      "\"Safe\" means patch-level updates and high-confidence non-breaking security fixes of direct dependencies only — never removes packages unless you pass --remove-unused",
      "Pre-install screens every upgrade/override target before applying edits (and respects `allowExternalAi` in interactive/CI fixes), while pinning patched versions for vulnerable transitive dependencies via exact `overrides` by default or `^` ranges with --caret-overrides",
      "Post-fix verification (--verify / --test-cmd) runs your test suite, rescans targeted CVEs using merged advisoryIds, distinguishes security_verification_incomplete (exit 2), and rolls back package.json, lockfiles (`npm ci` when lockfile changed), and codemod edits on failure",
      "Built-in --migrate-syntax codemods (uuid, rimraf, glob, mkdirp, chalk, node-fetch, express) with oxc-parser TS/JSX AST verification, secret checks, --allow-external-ai upload consent guard, and `devcompass fix undo`",
    ],
  },
  {
    id: "history",
    icon: FaChartLine,
    title: "Historical Tracking & Health Trends",
    points: [
      "Snapshot project health automatically (unless --no-history or --silent) and compare snapshots with `devcompass compare`",
      "Asymptotic category-cap health score (0–10) with CRITICAL/KEV (3.9) and HIGH (5.9) safety ceilings",
      "Monthly summaries, statistics, and self-contained offline HTML timeline visualizations",
      "WAL-mode SQLite local history under ~/.devcompass/history.db — nothing leaves your machine",
    ],
  },
  {
    id: "ai",
    icon: FaRobot,
    title: "MCP Server & Optional AI Insights",
    points: [
      "Zero-dependency stdio MCP server (`devcompass mcp` / `--print-config`) gives AI coding agents 9 tools (`devcompass_check_package`, `devcompass_analyze`, `devcompass_container`, `devcompass_polyglot`, `devcompass_unused_code`, `devcompass_reachability`, `devcompass_why`, `devcompass_fix_plan`, `devcompass_check_config`) and 2 schema resources",
      "4 optional LLM providers — OpenAI, Anthropic, Google Gemini, or local Ollama (plus OPENAI_API_KEY / ANTHROPIC_API_KEY / GEMINI_API_KEY env vars)",
      "Interactive `devcompass ai chat`, one-off `ai ask`, `ai recommend`, and `ai alternatives`",
      "Sends only summarized dependency metadata — never source code, file paths, or credentials",
      "Free local option via Ollama keeps AI analysis 100% offline on your machine",
    ],
  },
];

export interface ComparisonRow {
  capability: string;
  npmAudit: string;
  dependabot: string;
  devcompass: string;
}

export const comparisonRows: ComparisonRow[] = [
  { capability: "Vulnerability scanning", npmAudit: "Yes (GitHub Advisory DB, full tree)", dependabot: "Yes", devcompass: "Yes (OSV across JS/TS, Python/Go/Rust/Java & APK/DPKG + npm audit + NVD CVSS)" },
  { capability: "Vulnerability reachability & VEX", npmAudit: "No", dependabot: "No", devcompass: "Yes (AST call-site graph + function tracing, SARIF codeFlows & VEX)" },
  { capability: "Pre-install check & MCP server", npmAudit: "No", dependabot: "No", devcompass: "Yes (devcompass check + 9-tool devcompass mcp)" },
  { capability: "Container & Linux OS CVE scanning", npmAudit: "No", dependabot: "Dockerfile base bumps", devcompass: "Yes (Dockerfiles, Compose, OCI/Docker .tar.gz, APK/DPKG OSV + KEV/EPSS)" },
  { capability: "Exploit-risk prioritization (KEV / EPSS)", npmAudit: "No", dependabot: "No", devcompass: "Yes (CISA KEV + FIRST EPSS)" },
  { capability: "Supply-chain & install-script checks", npmAudit: "No", dependabot: "No", devcompass: "Yes (lifecycle scripts, typosquat, provenance, size jumps)" },
  { capability: "License compliance & CI policy gates", npmAudit: "Audit levels only", dependabot: "No", devcompass: "Yes (--fail-on, --fail-on-license, --baseline, devcompass.config.json)" },
  { capability: "SARIF, CycloneDX & SPDX exports", npmAudit: "No", dependabot: "GitHub Alerts only", devcompass: "Yes (SARIF v2.1.0, CycloneDX 1.5 + VEX, SPDX 2.3)" },
  { capability: "Complete unused code & dead symbols", npmAudit: "No", dependabot: "No", devcompass: "Yes (`knip` + `oxc-parser` AST: files, exports, functions, TS types, unlisted/unresolved)" },
  { capability: "Verified auto-fix w/ rollback", npmAudit: "Partial (audit fix)", dependabot: "PR-based", devcompass: "Yes (--overrides, --verify test rollback, --migrate-syntax, backups)" },
];

export const relatedTools = [
  { name: "osv-scanner", area: "Multi-ecosystem vulnerability scanning", href: "/vs-osv-scanner" },
  { name: "Socket", area: "Deep AST & behavioral supply-chain analysis", href: "/vs-socket" },
  { name: "Snyk", area: "Commercial org-wide security & container/IaC scanning", href: "/vs-snyk" },
  { name: "knip", area: "Thorough unused files, exports & dependency detection", href: "/vs-knip" },
];
