import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Changelog",
  description:
    "DevCompass v7.0.0, v6.0.2, v6.0.1, v6.0.0, v5.6.0, v5.5.0, v5.4.1, v5.4.0, v5.3.0, v5.2.0, v5.1.0, v5.0.2, v5.0.1, and v5.0.0 release summary and highlights. The canonical version-by-version history lives in CHANGELOG.md in the CLI repository.",
  path: "/changelog",
});

// Hand-maintained summary aligned with CHANGELOG.md in AjayBThorat-20/devcompass.
const recentHighlights = [
  {
    version: "7.0.0",
    changes: [
      "Zero-Config Discovery, `scan`, `discover`, `doctor` & Guided `setup` (`src/core/discovery/`, `src/features/doctor/`, `src/features/setup/`): added bare `devcompass` / `devcompass scan [path]` unified `ScanPlan`, read-only `devcompass discover`, root/`$HOME` & symlink-escape guards, `devcompass config --explain`, read-only-by-default `devcompass doctor [--fix --check-network]`, and reversible `devcompass setup <cursor|claude|codex|vscode|ci>` (`--yes` confirmation, MCP handshake verification, `--uninstall`)",
      "Direct GitHub Advisory Database Provider & RPM Container Inventory (`devcompass cve sync|status`, `snapshot-store.js`, `range-matcher.js`, `os-packages.parser.js`): added local CC BY 4.0 GitHub Advisory JSON/`.tar.gz` atomic SQLite ingestion (with semver, PEP 440 PyPI & Go interval matching, enabling offline CVE matching without legacy `npm audit` noise), plus native Linux RPM SQLite (`rpmdb.sqlite`), binary RPM header blobs, and RPM manifest parsing in container tarball scans (legacy BerkeleyDB `Packages` marked `incomplete`)",
      "Volume II Platform Commands (`monitor`, `protect`, `reachability --lang`, `policy`, `team`, `release`): added continuous drift/KEV monitoring (`monitor.db`, HTTPS webhooks), guarded install wrapper & shell shims (`protect`, `install-audit.jsonl`), Python & Go cross-language source reachability (`cross-lang.analyzer.js` with reflection fallback to `unknown`), non-overridable org/team/project policy floors + `approvedBy` waivers (`policy`, `org-policy.js`), localhost XSS-escaped Bearer posture server (`team.db`), and canonical SHA-256 + HMAC Release Evidence Bundles (`release bundle|verify|replay`) with deterministic offline replay",
      "Security, Pre-Install, MCP & Test Hardening (`REV-01`–`REV-12`, `P2-01`, `P2-07`–`P2-09`, `P3-01`–`P3-07`): unified tri-state policy resolution (`scan-options.js`), separated `fix --verify` resolved/remaining/unverified buckets, multi-PM (`yarn`/`pnpm`/`bun`) lockfile integrity & duplicate-occurrence verification + mid-install rollback in `check`, bounded MCP frame/header/concurrency/timeout/`--allowed-root` guards, restore allowlists, `0700`/`0600` home/DB permissions & `--*-stdin` secret flags (`read-secret.js`), removed `async-executor.js`, added `npm run docs:sync|check`, and verified `493` unit tests across `32` suites (`88.13%` line coverage), `288` JS / `10` JSON lint checks, and `26` aggressive checks (incl. 20x parallel SQLite stress)",
    ],
  },
  {
    version: "6.0.2",
    changes: [
      "Full Sigstore TUF/Rekor + Signer Identity Verification (`provenance.verifier.js`, `preinstall.checker.js`): integrated `@sigstore/verify@^3.1.1`, `@sigstore/tuf@^4.0.2`, and `@sigstore/bundle@^4.0.0` (compatible with Node `^20.19.0 || >=22.12.0`), caching TUF `TrustedRoot` under `$DEVCOMPASS_HOME/cache/sigstore-tuf`, enforcing Fulcio X.509 chains, CT SCTs, Rekor inclusion SET/Merkle proofs, and workflow SAN + OIDC issuer policies while returning separate `signatureValid`, `chainTrusted`, `identityMatched`, `digestMatched`, and `complete` booleans",
      "Full-Tree Pre-Install Resolution, `.npmrc` Config & Integrity Rollback (`tree-resolver.js`, `registry-client.js`, `package-spec.js`, `preinstall/index.js`): resolves configured default and `@scope:registry` mirrors + `npm_config_registry`, aligns range picking with npm (`dist-tags.latest` preference), resolves transitive dependency trees in isolated temp directories via `npm install --package-lock-only --ignore-scripts`, screens every transitive node pre-install, and verifies post-install `package-lock.json` integrity with automatic manifest/lockfile rollback on mismatch",
      "`devcompass fix` Screening, Tarball Truncation Safety & Supply-Chain Accuracy (`fix.executor.js`, `npm.executor.js`, `source-scanner.js`, `supply-chain.analyzer.js`, `workspaces.js`): screens `fix` target specs with `checkPackageBeforeInstall` and writes exact pinned overrides (or opt-in `--caret-overrides`) instead of `>=`; replaces async custom tar reading with `tar-stream@^3.3.0` + base-256 sizes, retains install hooks/`main`, flags truncated scans `incomplete: true`, aborts oversized tarball streams cleanly, restricts `provenanceDowngrade`/`maintainerTransfer` to strictly prior versions, passes monorepo workspace names to `detectDependencyConfusionRisk`, and passes `477` unit tests across `27` suites (`89.59%` line coverage), `26` aggressive checks, and `261` JS / `10` JSON lint checks",
    ],
  },
  {
    version: "6.0.1",
    changes: [
      "Fail-Closed Policy Gates, Honest Provenance Stop-Gap & `--install` Pinning (`policy-gate.js`, `action.yml`, `preinstall/index.js`, `reachability`): gated scans (`--fail-on`, `--fail-on-license`, `--ci`) default to exit code `2` when security collectors or lockfiles are incomplete unless `--allow-incomplete` (`policy.allowIncomplete`) is passed; `action.yml` defaults `fail-on-incomplete` to `'true'`; `check --install` pins exact resolved `name@version` with `--ignore-scripts` and gates remote URLs behind `--allow-remote`; reachability flags parse errors and unresolved local imports as `unknown` and suppresses CycloneDX VEX `not_affected` unless complete",
      "Fix Verification, Cache Isolation, Container/Python Gaps & CI Hygiene (`fix/index.js`, `incremental-cache.js`, `python.adapter.js`, `image.tar.js`, `ast-code.scanner.js`, `release.yml`): verifies pre/post `collectorStatus.cve` + `security`, exits `2` on incomplete plain-`fix` while keeping `fix undo` sessions, cleans rollback lockfiles via `npm ci`, excludes `container`/`polyglot` from incremental caching without extending TTLs on reuse, lazy-loads `oxc-parser` safely, reports `-c` / missing/circular Python includes and unsupported/RPM images lacking APK/DPKG DBs as `incomplete`, standardizes exit code `3`, and gates npm OIDC publishing behind passing CI check-runs",
    ],
  },
  {
    version: "6.0.0",
    changes: [
      "Extensible Multi-Language Ecosystem Platform (`devcompass polyglot [target]` / aliases `lang`, `ecosystems`, `src/features/ecosystems/`): standardizes `detect`/`parse` via custom adapter registry (`registerEcosystemAdapter` / `listEcosystemAdapters`), parsing Python (`poetry.lock`, `uv.lock`, `Pipfile.lock`, recursive `requirements*.txt` with `-r` includes, `pyproject.toml`, `.venv` licenses), Go (`go.mod` `replace` + `// indirect`, `go.sum`, `go.work`), Rust (`Cargo.lock` v1–v4 + `Cargo.toml` workspaces), and Java (multi-module `pom.xml` `${...}` + `<dependencyManagement>` + `<scope>test</scope>`, `gradle.lockfile`, `build.gradle`/`.kts`, `libs.versions.toml`)",
      "Unified polyglot orchestration, `analyze` integration & real-world Next.js/TS hardening: batch-queries OSV (`PyPI`, `Go`, `crates.io`, `Maven`) + KEV/EPSS, adds opt-in `polyglot` collector (`analyze --polyglot`, `--langs`, automatic non-JS repo fallback when `package.json` is absent), traces paths with `why --lang`, guards `metadata.kind === 'ecosystem'` as manual `'review'` in `FixPlanner` + `reachability`, adds 9th MCP tool `devcompass_polyglot`, bumps `action.yml` to `@v6.0.0` (`polyglot`, `langs`), plus adds `tsconfig`/`jsconfig` `@/*` alias & Next.js App/Pages Router/`'use server'` reachability, Knip `--production` `!` entry markers, streaming >16 MB `.tgz` source inspection, and preserved OSV+NpmAudit summaries",
      "Verification & benchmarks: `analyzeEcosystems`/`whyEcosystem`/`registerEcosystemAdapter` public exports, `detect+parseEcosystems(400 Py/Rs/Go): 5.47 ms` (`3.75 ms` container configs, `8.85 ms` 200-pkg container tar, `21.16 ms` 2,000-node JS graph, `492.06 -> 15.79 ms` incremental scan on Node `v24.23.0`), `462` unit tests across `25` suites (`90.03%` line coverage), `26` aggressive checks, and `258` JS / `10` JSON lint checks",
    ],
  },
  {
    version: "5.6.0",
    changes: [
      "Container Security engine (`devcompass container [target]` / alias `docker`, `src/features/container/`): audits multi-stage Dockerfiles/Containerfiles (`# escape=` + line continuations, final/inherited non-root `USER`, redacted `<redacted>` secrets, digest pinning, TLS/HTTP/pipe-shell/cache/port/healthcheck rules, `.dockerignore` coverage) and Compose YAML (`privileged: true`, `docker.sock`, host namespaces, `cap_add`, inline secrets) without external binaries",
      "Zero-dependency streaming tar/OCI/rootfs & Linux OS CVE scanning (`image.tar.js`, `os-packages.parser.js`, `osv.client.js`): streams Docker `save` & OCI archives (`.tar`/`.tar.gz`) with `.wh.*` whiteouts, bundled `node_modules` discovery, safe local `docker`/`podman save`, Alpine APK & Debian/Ubuntu/Distroless DPKG PURLs (`pkg:apk/...`, `pkg:deb/...`), Debian source-package OSV deduplication + KEV/EPSS enrichment, and SARIF 2.1.0 / CycloneDX 1.5 (`operating-system` components) / SPDX 2.3 / Markdown export",
      "Unified integration & verification: opt-in `container` collector (`analyze --container`, `--image`, `--container-tarball`, `checks.container`), IssueCollector OS/npm isolation, `FixPlanner` manual-review guard, 8th MCP tool `devcompass_container`, `action.yml` container inputs, `analyzeContainer` public export, container benchmarks (`15.41 ms` config / `38.26 ms` streaming tarball), 453 unit tests across 23 suites (91.15% line coverage), 24 aggressive checks, and 248 JS / 10 JSON lint checks",
    ],
  },
  {
    version: "5.5.0",
    changes: [
      "Incremental scanning engine (`--incremental`, `--no-incremental`, `--cache-ttl <seconds>`, `src/core/services/incremental-cache.js`): hashes `package.json` and lockfiles + source trees to reuse unchanged dependency graphs (`dehydrateGraph`/`hydrateCachedGraph`) and TTL-bounded collector outputs, and diffs installed packages (`diffPackageMaps`) so only added/changed versions trigger OSV CVE queries (`targetPackages`)",
      "Content-addressed per-file `oxc-parser` AST cache (`src/shared/utils/ast-cache.js`): caches single-pass AST exports, call sites, and module specifiers in `~/.devcompass/cache/ast/<projectHash>.json` (atomic writes, 5,000-entry LRU bound, shared across `source-graph.builder.js`, `reachability.analyzer.js`, `ast-code.scanner.js`, and `unused.analyzer.js`)",
      "Batch SQLite CVE cache & SPDX memoization (`cacheManager.getMany`/`setMany`, `src/core/utils/spdx.js`, `policy-gate.js`): single-transaction batch OSV cache lookups/writes, bounded SPDX AST parse LRU cache, per-run license verdict memoization, `cache.incremental`/`cache.ttlSeconds` in `devcompass.config.json` (`schema/config-v1.json`), MCP & Action support, and expanded cold-vs-warm `npm run benchmark` suite",
    ],
  },
  {
    version: "5.4.1",
    changes: [
      "CI `version-guard` release tag race fix & Node 24 action upgrades (`.github/workflows/*.yml`, `action.yml`): verifies matching `HEAD` commit & npm `gitHead` when `main` and a release tag are pushed together, moves workflow context into `env:`, and upgrades pinned actions to `checkout@v7.0.1`, `setup-node@v7.2.0`, `upload-artifact@v7.0.2`, `github-script@v9.0.0`, `codeql-action@v4.39.6`, and `scorecard-action@v2.6.0`",
      "Package & docs alignment (`llms.txt`, `README.md`, `step11-nocache-sbom-action-lint.test.js`): aligned `llms.txt` to list all 7 MCP tools (`devcompass_reachability`), added `version-guard` regression checks, and verified 441 unit tests across 21 suites (91.31% line coverage), 22 aggressive checks, and 238 JS / 10 JSON lint checks",
    ],
  },
  {
    version: "5.4.0",
    changes: [
      "Vulnerability & function-level reachability analysis (`devcompass reachability` / alias `reach`, `src/features/reachability/`): builds an inter-procedural AST import and call-graph using `oxc-parser`, resolves vulnerable symbols from `data/vulnerable-symbols.json` and OSV `ecosystem_specific.imports`/`functions`, and classifies CVEs conservatively as `function-reachable`, `package-reachable`, `function-not-reached`, `not-imported`, or `unknown` across workspaces",
      "Reachability-aware CLI, policy gate, SBOM/SARIF & MCP integration: added `--reachable-only` / `--no-reachability` on `analyze`, `--reach` on `why`, `policy.reachableOnly` in `devcompass.config.json` & `schema/config-v1.json`, `reachable-only` in `action.yml`, SARIF `codeFlows` caller traces, CycloneDX 1.5 VEX (`exploitable` / `code_not_reachable`), 7th MCP tool `devcompass_reachability`, and `analyzeReachability` + `buildSourceImportGraph` API exports",
      "Verification: passed 440 unit tests across 21 suites (91.31% line coverage), 22 aggressive contract checks, and 238 JS / 10 JSON lint checks",
    ],
  },
  {
    version: "5.3.0",
    changes: [
      "Complete unused code & dead-symbol analysis (`devcompass unused` / alias `deadcode`, `src/features/unused/`): pairs `knip` cross-module reachability with `oxc-parser` AST scanning (`knip+oxc` + zero-subprocess `oxc-fallback`) across JS, TS, JSX, TSX, ESM, CJS, and monorepo workspaces to flag unused files (`unused-file`), exports (`unused-export`), dead unexported functions/classes (`unused-function`), TypeScript types/interfaces/enums (`unused-type`, `unused-enum-member`), duplicate exports (`duplicate-export`), unused packages (`unused`), unlisted third-party imports (`unlisted-dependency`), and broken relative paths (`unresolved-import`)",
      "Opt-in `analyze --unused-code` & schema wiring: registered `unused-code` in `collectors/index.js` + `schema/config-v1.json`, extended `sarif.renderer.js` with file/line/col `physicalLocation` regions, added 6th MCP tool `devcompass_unused_code`, exported `analyzeUnusedCode` in `src/index.js` + `types/index.d.ts`, and guarded `FixPlanner` so dead code never triggers `npm uninstall`",
      "Verification & dead-code cleanup: removed dead `normalizeLicense` helper caught by `oxc-parser`, unified Knip helpers across `knip.runner.js` and `unused-deps.collector.js`, and passed 436 unit tests across 20 suites (91.51% line coverage), 22 aggressive checks, and 231 linted JS files",
    ],
  },
  {
    version: "5.2.0",
    changes: [
      "Package source & in-memory `.tgz` malware analysis (`source-scanner.js`): resolves JS install hooks (`node ./scripts/setup.js`), entry files, and POSIX `ustar` tarballs with SRI SHA-512 verification (`--inspect-source` on `devcompass check` / `devcompass_check_package` MCP tool), catching credential theft, C2/webhook exfil, dropper backdoors, and obfuscated eval offline and pre-install",
      "Cryptographic Sigstore DSSE provenance & registry signature verifier (`provenance.verifier.js`): verifies DSSE PAE signatures against Fulcio X.509 & Ed25519 keys, validates Rekor `integratedTime` windows, checks in-toto subject tarball digests (`digest-mismatch`) and attested SLSA repos against declared `package.json` `repository` (`repo-mismatch`), and flags provenance downgrades (`provenance-downgrade`)",
      "AI slopsquatting, dependency confusion & compound risk (`slopsquatting.detector.js`, expanded `data/popular-packages.json`, `registryClient.wasNotFound`): flags LLM hallucination affixes, delimiter/token swaps, scope confusion, internal naming collisions, declared 404 packages (`hallucinated-package`), and compound 0-day droppers (`compound-risk`)",
      "Wiring & verification: registered new ruleIds across `IssueCollector`, SARIF v2.1.0, and CycloneDX 1.5; verified with 430 unit tests across 19 suites (91.53% line coverage), 22 aggressive contract checks, and 223 linted JS files",
    ],
  },
  {
    version: "5.1.0",
    changes: [
      "Pre-install package protection (`devcompass check <packages...>` / alias `preinstall`): screens candidate npm packages before installation for 404 slopsquatting hints, malicious install scripts, unpinned `http://`/`git://` URLs, OSV CVEs + CISA KEV/EPSS, download-verified typosquats, maintainer transfers, tarball size spikes, missing npm provenance, and `devcompass.config.json` license rules — gating `--install` across `npm`, `pnpm`, `yarn`, and `bun`",
      "Zero-dependency stdio MCP server (`devcompass mcp` & `--print-config`): implements JSON-RPC 2.0 (`2025-03-26` & `2024-11-05`) exposing 5 tools (`devcompass_check_package`, `devcompass_analyze`, `devcompass_why`, `devcompass_fix_plan`, `devcompass_check_config`) and 2 schema resources (`analysis-result-v1`, `config-v1`) with strict stdout framing",
      "Programmatic API & TypeScript declarations (`src/index.js`, `types/index.d.ts`): exported `checkPackage`, `checkPackages`, and `createMcpServer` alongside strict pre-install & MCP types",
      "Verification suite expanded to 425 unit tests across 18 suites (91.86% line coverage) plus 22 aggressive checks",
    ],
  },
  {
    version: "5.0.2",
    changes: [
      "Incomplete post-fix CVE verification now sets `status: 'security_verification_incomplete'`, `verified: false`, `applicationVerified: true`, `securityVerified: false`, and `exitCode: 2` instead of reporting `verified: true`",
      "`FixPlanner` preserves and merges `advisoryIds` and `sourceIssueIds` in `collapseUpdates()` so post-fix security verification checks all consolidated advisories",
      "Added `--fail-on-unknown-license` and `--fail-on-invalid-license` flags on `devcompass analyze` plus `policy` settings in `devcompass.config.json` / `schema/config-v1.json`, alongside strict SPDX id validation in `spdx.js`",
      "Separated `--allow-external-ai` opt-in on `devcompass fix` from `-y/--yes` consent, declared `oxc-parser` directly in `package.json`, isolated `DEVCOMPASS_HOME` across integration bash suites, and enabled blocking `integration-smoke` CI",
      "Test & benchmark verification: 419 unit tests across 17 suites (92.13% line coverage), 22 aggressive contract checks, and reproducible `npm run benchmark` suite",
    ],
  },
  {
    version: "5.0.1",
    changes: [
      "Normalized `CollectorResult` status contract so failed collectors propagate incomplete scan state rather than appearing silently clean, and parsed nested SPDX `AND`/`OR`/`WITH` expressions recursively",
      "Added offline `security-local` collector, single-scan `--summary-file` flag for `action.yml`, prerelease-preserving CVE fix selection, reverse-BFS `why` indexing, and blocking Windows Node 22/24 CI",
    ],
  },
  {
    version: "5.0.0",
    changes: [
      "Whole-tree dependency graphs & monorepo workspaces across package-lock.json (v2/v3), pnpm-lock.yaml (v5–v9 + pnpm-workspace.yaml), yarn.lock (Classic & Berry), and text bun.lock — plus `devcompass why <package>` path tracing",
      "Exploit-risk & supply-chain intelligence: CISA KEV + FIRST EPSS prioritization, static lifecycle install-script inspection, http:// / git:// source detection, download-verified typosquatting, and npm dist.attestations provenance / maintainer-transfer / tarball-size signals",
      "CI policy gates & baselines: `--fail-on <critical|high|medium|low|kev>`, `--fail-on-license`, `--only-direct`, `--fail-on-incomplete` (exit 2), `devcompass baseline save|show` (`.devcompass-baseline.json`), and `devcompass.config.json` (`failOn`, per-check toggles, expiring `ignore` rules with required `reason`)",
      "Compliance exports & Action: `--format sarif` (OASIS v2.1.0), `cyclonedx` / `sbom` (v1.5 + VEX), `spdx` (v2.3), `markdown`, `json` (`schemaVersion: 1`), plus official GitHub Action (`AjayBThorat-20/devcompass@v5`)",
      "Verified multi-PM auto-fix: `fix --overrides`, `--verify` test-backed auto-rollback across npm/pnpm/yarn/bun lockfiles, `--migrate-syntax` codemods (`uuid`, `rimraf`, `glob`, `mkdirp`, `chalk`, `node-fetch`, `express`) with `devcompass fix undo`, and explicit `--remove-unused` gate",
      "Public programmatic API (`require('devcompass')`) with strict TypeScript declarations (`types/index.d.ts`), offline vendored D3 v7 dashboards, asymptotic category-cap health score (3.9 CRITICAL/KEV and 5.9 HIGH caps), read-only `analyze` (`--no-cache`, `--offline`), zero `axios`/`uuid`/`npm-check-updates`, `scripts/lint.js`, 395 unit tests (90.98% line coverage), and 22 aggressive contract checks",
      "Breaking (see MIGRATION.md): removed no-op `analyze --ai` / `--ai-provider` and `fix --batch*` / `--only` / `--skip` flags; moved cache from `<project>/.devcompass/` to `~/.devcompass/cache/`; made GitHub `--ecosystem` checks opt-in; made `fix` never remove unused packages without `--remove-unused`",
    ],
  },
  {
    version: "4.1.8",
    changes: [
      "security: hardened shell execution paths (`cross-spawn` / `execFile` argv arrays) and validated http(s) AI provider `baseURL` settings",
      "ci: added CI version-guard, OIDC Trusted Publishing (`release.yml`), CodeQL, and OpenSSF Scorecard workflows",
    ],
  },
];

export default function Page() {
  return (
    <DocsShell
      path="/changelog"
      title="Changelog"
      description="Highlights from DevCompass v7.0.0, v6.0.2, v6.0.1, v6.0.0, v5.6.0, v5.5.0, v5.4.1, v5.4.0, v5.3.0, v5.2.0, v5.1.0, v5.0.2, v5.0.1, and v5.0.0. For the full, authoritative version-by-version history and breaking-change migration notes, see CHANGELOG.md and MIGRATION.md."
    >
      <section className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            This page summarizes recent milestones — for the complete release history and breaking
            change upgrade notes, read{" "}
            <a
              href="https://github.com/AjayBThorat-20/devcompass/blob/main/CHANGELOG.md"
              className="link-underline text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              CHANGELOG.md
            </a>{" "}
            and{" "}
            <a
              href="https://github.com/AjayBThorat-20/devcompass/blob/main/MIGRATION.md"
              className="link-underline text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              MIGRATION.md
            </a>{" "}
            in the CLI repository.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {recentHighlights.map((release) => (
            <div key={release.version}>
              <h2 className="text-lg font-bold text-foreground font-mono">v{release.version}</h2>
              <ul className="mt-3 space-y-2 text-sm text-foreground/90">
                {release.changes.map((change) => (
                  <li key={change} className="flex items-start gap-2">
                    <span className="text-muted-foreground select-none">—</span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </DocsShell>
  );
}
