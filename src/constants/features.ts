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
    title: "Zero-Config Security, Local Advisory DB & Pre-install",
    points: [
      "Zero-config comprehensive discovery (`devcompass`, `devcompass scan`, `devcompass discover`) auto-detects JS/TS lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`), workspaces, Dockerfiles/Compose, Python/Go/Rust/Java ecosystems, frameworks, and lockfile conflicts while guarding against `/` or `$HOME` scans and escaped symlinks",
      "Direct GitHub Advisory Database snapshots (`devcompass cve sync` / `cve status`, CC BY 4.0) ingest reviewed advisories into atomic SQLite generations with semver, PEP 440 PyPI, and Go range matching — enabling fast offline CVE checks alongside whole-tree OSV, CISA KEV, FIRST EPSS, and optional NVD CVSS without legacy `npm audit` noise",
      "Multi-language ecosystem security (`devcompass polyglot` / `analyze --polyglot`, extensible `registerEcosystemAdapter` API) parses Python (`poetry.lock`, `uv.lock`, `Pipfile.lock`, recursive `requirements*.txt`, `pyproject.toml`, `.venv` licenses), Go (`go.mod` `replace` & `// indirect`, `go.sum`, `go.work`), Rust (`Cargo.lock`, `Cargo.toml` workspaces), and Java (`pom.xml` multi-module/properties, `gradle.lockfile`, `build.gradle`, `libs.versions.toml`)",
      "Container & OS package security (`devcompass container` / `analyze --container`) audits multi-stage Dockerfiles, `.dockerignore`, Compose manifests, streaming `.tar`/`.tar.gz` Docker & OCI image archives (with `.wh.*` whiteouts), rootfs trees, and local `docker`/`podman` images across Alpine APK, Debian/Ubuntu/Distroless DPKG, and Linux RPM SQLite (`rpmdb.sqlite`) / binary RPM headers",
      "Pre-install vetting & runtime install guard (`devcompass check <pkg>`, `devcompass protect run npm install ...`) verify full transitive trees (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`) with integrity hash & duplicate-occurrence verification, fail-closed missing-lockfile checks, mid-install rollback, 404 slopsquatting, `.tgz` malware, Sigstore TUF/Rekor DSSE provenance, typosquats, and `install-audit.jsonl` logging",
      "Static source & supply-chain inspection (`security-local` works offline; `security` adds registry signals) verifies Fulcio X.509/TUF/Rekor DSSE provenance, repo match, chronological downgrades, workspace internal dependency confusion, maintainer handoffs, and tarball size spikes",
      "Incremental scanning (`--incremental`, `--cache-ttl`) & content-addressed `oxc-parser` AST cache (`~/.devcompass/cache/ast/`) with `--no-cache` bypass, `--offline` mode, batch SQLite CVE lookups, and SPDX AST memoization",
    ],
  },
  {
    id: "compliance",
    icon: FaFileExport,
    title: "Policy Hierarchy, Evidence Bundles & CI Exports",
    points: [
      "Deterministic severity, reachability & recursive SPDX license policy gates (`--fail-on`, `--reachable-only` when `coverageComplete` is true, `--fail-on-license`, `--fail-on-unknown-license`, `--fail-on-invalid-license`, `--only-direct`, `--fail-on-incomplete`, `--allow-incomplete`) with shared tri-state CLI/API/MCP parity and exit codes `0`, `1`, `2`, `3`",
      "Hierarchical organization governance (`devcompass policy check|explain`) enforces non-overridable org → team → project security floors (`minFailOn`, `requiresStrict`, `bannedLicenses`, `maxWaiverDays`, `requireWaiverApprover` + `approvedBy` waivers) alongside differential baselines (`devcompass baseline save`) and `devcompass config --explain`",
      "Tamper-evident Release Evidence Bundles (`devcompass release bundle|verify|replay`) package canonical SHA-256 + optional HMAC-SHA256 digests over scan results, CycloneDX 1.5 (+ VEX), SARIF 2.1.0, SPDX 2.3, and advisory index metadata for deterministic offline policy replay",
      "Standards-compliant exports: OASIS SARIF v2.1.0 (`codeFlows` + dead-symbol locations & suppressions), CycloneDX 1.5 SBOM with PURLs + VEX analysis statements, SPDX 2.3 JSON, JSON (`schemaVersion: 1`), and single-scan Markdown PR summaries (`--summary-file`)",
      "Dedicated dead-code CI gating (`devcompass unused --fail-on-unused`, `--max-unused N`, `--production`, `--ignore-tests`) and official GitHub Action (`AjayBThorat-20/devcompass@v7.0.0`)",
      "Zero writes to the scanned project directory during `scan` / `analyze` — caches live strictly under `~/.devcompass/cache/` (`0700`/`0600`, overridable with `$DEVCOMPASS_HOME`)",
    ],
  },
  {
    id: "visualization",
    icon: FaProjectDiagram,
    title: "Cross-Lang Reachability, Dead Code & D3 Graphs",
    points: [
      "Vulnerability & function reachability (`devcompass reachability` / `reach`, `devcompass why --reach`) maps `oxc-parser` AST import & call graphs across JS/TS/JSX/TSX (`tsconfig` `@/*` aliases, Next.js App/Pages Router, `'use server'` actions), workspaces, and `node_modules` hops — plus Python & Go cross-language source reachability (`--lang python|go`, falling back to `unknown` on dynamic reflection)",
      "Complete unused code & dead-symbol analysis (`devcompass unused` / `deadcode`, `analyze --unused-code`) pairs `knip` and `oxc-parser` AST (`knip+oxc` & `oxc-fallback`) across JS, TS, JSX, TSX, ESM, CommonJS, and workspaces — finding unused files, exports, unexported dead functions/classes, TS types/interfaces/enums, duplicate exports, unused deps, unlisted imports, and unresolved paths",
      "`devcompass why <package> [--lang ...]` traces every installed copy and parent dependency chain across npm, pnpm, yarn, bun, and Python/Go/Rust/Java lockfiles",
      "5 interactive layouts: Tree, Force, Radial, Conflict, and Analytics — built around a vendored offline D3 v7 bundle with filtering, depth control, search, zoom, PNG/JSON export, and full report download",
    ],
  },
  {
    id: "fixing",
    icon: FaTools,
    title: "Verified Auto-Fix & Rollback",
    points: [
      "Executes updates natively via npm, pnpm, yarn, or bun with risk classification (`safe`, `moderate`, `risky`) and never removes packages unless `--remove-unused` is explicitly passed",
      "Pre-install screens every upgrade/override target before applying edits, while pinning patched versions for vulnerable transitive dependencies via exact `overrides` by default or `^` ranges with `--caret-overrides`",
      "Post-fix verification (`--verify` / `--test-cmd`) runs your test suite, rescans targeted CVEs with separated `resolved` / `remaining` / `unverified` buckets and merged `advisoryIds` (distinguishing `security_verification_incomplete` exit `2`), and rolls back `package.json`, lockfiles (`npm ci`), and codemods on failure",
      "Built-in `--migrate-syntax` codemods (`uuid`, `rimraf`, `glob`, `mkdirp`, `chalk`, `node-fetch`, `express`) with `oxc-parser` TS/JSX validation, `--allow-external-ai` consent guard, and `devcompass fix undo` (plus restore allowlist & safety-backup verification)",
    ],
  },
  {
    id: "history",
    icon: FaChartLine,
    title: "Continuous Monitoring, Team Posture & History",
    points: [
      "Continuous monitoring & drift detection (`devcompass monitor watch|check|list|unwatch`) stores baselines in `~/.devcompass/monitor.db`, flags new advisories or CISA KEV promotions (`--fail-on-drift`), and posts validated HTTPS-only webhooks",
      "Self-hosted Team Posture Server (`devcompass team publish|list|summary|serve`) tracks multi-project health across branches in `~/.devcompass/team.db` (`0600`) with a localhost HTTP API + XSS-escaped HTML dashboard protected by timing-safe Bearer authentication",
      "Asymptotic category-cap health score (`0–10`) with CRITICAL/KEV (`3.9`) and HIGH (`5.9`) safety ceilings, local `snapshot` / `compare` / `history` diffs, and self-contained offline HTML timeline visualizations",
    ],
  },
  {
    id: "ai",
    icon: FaRobot,
    title: "Hardened MCP, Guided Setup, Doctor & AI",
    points: [
      "Hardened zero-dependency stdio MCP server (`devcompass mcp` with `--allowed-root`, `--timeout`, `--max-concurrent`) exposes 9 tools + 2 schema resources with canonical symlink root containment, 8 KiB header / 2 MiB frame bounds, bounded concurrency queue, per-tool timeouts, and `-32602` schema validation",
      "Guided reversible setup & diagnostics: `devcompass setup <cursor|claude|codex|vscode|ci>` previews and merges configs cleanly with `--yes`, verifies live MCP handshakes (`--status`), and uninstalls cleanly; `devcompass doctor` audits Node/PMs/native parsers/storage permissions (`0700`/`0600`) read-only by default (`--fix` opt-in)",
      "4 optional LLM providers — OpenAI, Anthropic, Google Gemini, or local Ollama — with secure `--*-stdin` secret flags, masked TTY prompts, honest uncached AI context (`healthScore: null`), and automatic legacy encryption upgrade on read",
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
