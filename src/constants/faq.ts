export interface FaqItem {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

export const faqItems: FaqItem[] = [
  {
    question: "What is DevCompass?",
    answer:
      "DevCompass is a free, open-source (MIT) 30-command CLI, hardened stdio MCP server (`devcompass mcp`), GitHub Action, and Node.js API for JS/TS (`npm`, `pnpm`, `yarn`, `bun`), Python/Go/Rust/Java ecosystems (`devcompass polyglot` + `registerEcosystemAdapter` plugins), and containers (`devcompass container`). Running bare `devcompass` or `devcompass scan` uses a zero-config `ScanPlan` (`devcompass discover` inspects it read-only) covering local GitHub Advisory DB snapshots (`devcompass cve sync`), OSV/KEV/EPSS, pre-install vetting (`devcompass check` / `protect`), JS/TS + Python/Go reachability (`devcompass reachability`), dead code (`devcompass unused`), continuous drift monitoring (`devcompass monitor`), hierarchical policy floors (`devcompass policy`), self-hosted posture dashboards (`devcompass team`), tamper-evident evidence bundles (`devcompass release`), and test-verified auto-fix (`devcompass fix --verify`).",
  },
  {
    question: "Does DevCompass support pnpm, yarn, bun, and monorepos?",
    answer:
      "Yes. DevCompass natively parses `package-lock.json` (v2/v3), `pnpm-lock.yaml` (v5–v9), `yarn.lock` (Classic v1 & Berry), and text `bun.lock` JSONC — plus npm/yarn `workspaces` and `pnpm-workspace.yaml` — without requiring package-manager CLIs on PATH during scanning (`scan`, `analyze`, `unused`, `why`, `graph`). Pre-install `check` (including multi-PM lockfile integrity & duplicate-occurrence checks), `protect`, `fix`, `fix undo`, and `backup` also operate cleanly across `npm`, `pnpm`, `yarn`, and `bun`. Binary `bun.lockb` and npm v1 lockfiles report an incomplete graph and fall back cleanly to direct dependencies.",
  },
  {
    question: "What's a good alternative or complement to `npm audit` and Dependabot?",
    answer:
      "DevCompass complements Dependabot and replaces ad-hoc `npm audit` reliance when you sync local GitHub Advisory DB snapshots (`devcompass cve sync`): it scans JS/TS, Python/Go/Rust/Java (`devcompass polyglot`), and Docker/OCI + Alpine/DPKG/RPM SQLite containers (`devcompass container`), vets packages pre-install (`devcompass check` / `devcompass protect`), proves JS/TS and Python/Go reachability (`devcompass reachability`), exposes 9 hardened MCP tools (`devcompass mcp` + `devcompass setup`), enforces org → team → project policy floors (`devcompass policy`), monitors baseline/KEV drift (`devcompass monitor`), exports SARIF (`codeFlows`) / CycloneDX 1.5 (+ VEX) / SPDX 2.3 / Replayable Evidence Bundles (`devcompass release`), and runs test-verified auto-fix with rollback.",
  },
  {
    question: "Is DevCompass free?",
    answer:
      "Yes — 100% free and MIT-licensed. Zero-config `scan`, `doctor`, `setup`, `monitor`, `protect`, `team`, `policy`, `release`, pre-install vetting, the stdio MCP server, OSV/KEV/EPSS/GitHub Advisory DB scanning, license/outdated/unused-code checks, SARIF/SBOM exports, graphs, history, and auto-fix all run locally with zero account or SaaS subscription. Optional NVD rate-limit boost uses a free NVD key, and optional AI features stay free with local Ollama or use your own OpenAI/Anthropic/Google key.",
  },
  {
    question: "What vulnerability and supply-chain data sources does DevCompass use?",
    answer:
      "DevCompass supports direct local CC BY 4.0 GitHub Advisory Database snapshots (`devcompass cve sync`, enabling offline semver / PEP 440 / Go range lookups without `npm audit`), whole-tree OSV queries, optional NIST NVD CVSS enrichment, CISA Known Exploited Vulnerabilities (KEV), and FIRST EPSS probabilities. Supply-chain & malware checks inspect lifecycle scripts and referenced JS files offline (`security-local`) or in streaming `.tgz` archives via `tar-stream` (`check --inspect-source`), verify full Sigstore TUF/Rekor DSSE provenance bundles (Fulcio X.509 chain, CT SCT, Rekor inclusion proofs, SAN/OIDC issuer identity, SHA-512 digests, repo URL verification, and chronological downgrades), and detect AI slopsquatting, workspace confusion, download-verified typosquats, maintainer handoffs, and tarball size jumps.",
  },
  {
    question: "Does DevCompass upload my source code or write into my repo on `scan` / `analyze`?",
    answer:
      "No. Your source code is never uploaded anywhere, and `devcompass discover`, `devcompass scan`, and `devcompass analyze` write nothing into the scanned project directory (all caches and SQLite stores live under `~/.devcompass/` with `0700`/`0600` permissions or `$DEVCOMPASS_HOME`, bypassable with `--no-cache`). External AI providers in `devcompass ai` / `--migrate-syntax` only run when invoked (`--allow-external-ai` required for automated code migration) and `setup`/`doctor` require `--yes`/`--fix` before modifying config or permissions.",
  },
  {
    question: "How does DevCompass auto-fix transitive vulnerabilities and avoid broken upgrades?",
    answer:
      "Pass `devcompass fix --overrides` to pin patched versions for vulnerable transitive dependencies inside `overrides`, `pnpm.overrides`, or `resolutions` (pre-screened via `checkPackageBeforeInstall`). Pair any fix run with `--verify` (and optional `--test-cmd`) to execute your test suite, rescan targeted advisories (`resolved`, `remaining`, `unverified` buckets), and roll back `package.json`, lockfiles (`npm ci`), and `--migrate-syntax` codemod edits on failure. Unused dependencies are never uninstalled unless `--remove-unused` is explicitly passed.",
  },
  {
    question: "How do CI policy gates, org policy floors, evidence bundles, and `devcompass.config.json` work?",
    answer:
      "Gate CI deterministically with `--fail-on`, `--reachable-only`, `--fail-on-license`, `--fail-on-unknown-license`, `--fail-on-invalid-license`, `--only-direct`, `--baseline` (`.devcompass-baseline.json`), and default fail-closed exit code `2` on incomplete gated scans (opt out with `--allow-incomplete`). Inspect resolved policies with `devcompass config --explain`, enforce non-overridable org/team floors (`minFailOn`, `requiresStrict`, `bannedLicenses`, `approvedBy` waivers) with `devcompass policy check`, or package/replay canonical SHA-256 + HMAC artifacts (`analysis`, CycloneDX 1.5, SARIF 2.1.0, SPDX 2.3) with `devcompass release bundle|verify|replay`.",
    links: [{ label: "CI Guide", href: "/ci-guide" }],
  },
  {
    question: "How do I configure AI coding agents (MCP) and validate my local environment cleanly?",
    answer:
      "Run `devcompass doctor` (read-only by default; opt-in `--fix` repairs local `0700`/`0600` permissions) to check Node/PM binaries, `oxc-parser`, SQLite DBs, and advisory snapshots. Run `devcompass setup cursor` (or `claude`, `codex`, `vscode`, `ci`) to preview non-destructive JSON/TOML/YAML merges cleanly (`--yes` applies with workspace `--allowed-root` and pinned version; `--status` verifies live MCP handshake; `--uninstall` cleanly removes only DevCompass entries).",
    links: [
      { label: "setup Command", href: "/cli-reference#setup" },
      { label: "mcp Command", href: "/cli-reference#mcp" },
    ],
  },
  {
    question: "What are DevCompass's current limitations?",
    answer:
      "Binary `bun.lockb` and legacy npm `lockfileVersion: 1` files cannot be expanded into full trees and fall back to direct dependencies (`incomplete: true`). Container RPM scanning supports native `rpmdb.sqlite` SQLite databases, binary RPM headers, and structured manifests cleanly; legacy BerkeleyDB `Packages` images mark scans `incomplete`. Bare root `/` and `$HOME` scans are blocked unless `--allow-root-scan` is passed, and unused-code / typosquat / script checks remain heuristics — verify before removing files or packages.",
    links: [
      { label: "Full limitations list", href: "/features#limitations" },
      { label: "Troubleshooting", href: "/troubleshooting" },
    ],
  },
];
