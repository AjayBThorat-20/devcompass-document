export interface FaqItem {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

export const faqItems: FaqItem[] = [
  {
    question: "What is DevCompass?",
    answer:
      "DevCompass is a free, open-source (MIT) CLI, GitHub Action, and Node.js API for auditing npm, pnpm, yarn, and bun project dependencies (including monorepo workspaces). It combines whole-tree OSV CVEs, CISA KEV & FIRST EPSS exploit prioritization, install-script & registry supply-chain inspection, license compliance, unused-dependency detection, SARIF/CycloneDX/SPDX exports, historical health tracking, and test-verified auto-fix (`devcompass fix --verify`). Run `npx devcompass analyze` to try it.",
  },
  {
    question: "Does DevCompass support pnpm, yarn, bun, and monorepos?",
    answer:
      "Yes. v5.0.0 natively parses `package-lock.json` (v2/v3), `pnpm-lock.yaml` (v5–v9), `yarn.lock` (Classic v1 & Berry), and text `bun.lock` JSONC — plus npm/yarn `workspaces` and `pnpm-workspace.yaml` — without requiring package-manager CLIs on PATH during scanning. Automated `fix`, `fix undo`, and `backup` also execute natively through `npm`, `pnpm`, `yarn`, or `bun`. Binary `bun.lockb` and npm v1 lockfiles report an incomplete graph and fall back cleanly to direct dependencies.",
  },
  {
    question: "What's a good alternative or complement to `npm audit` and Dependabot?",
    answer:
      "DevCompass complements `npm audit` and Dependabot: it queries whole-tree OSV (alongside `npm audit` HIGH/CRITICAL and optional NVD CVSS enrichment), ranks known-exploited CVEs using CISA KEV and FIRST EPSS, inspects install scripts and npm provenance, checks SPDX license policies (`--fail-on-license`), exports SARIF / CycloneDX 1.5 / SPDX 2.3, supports `.devcompass-baseline.json` differential triage, traces dependency paths (`devcompass why`), and runs test-verified auto-fix with rollback (`devcompass fix --verify`).",
  },
  {
    question: "Is DevCompass free?",
    answer:
      "Yes — 100% free and MIT-licensed. Vulnerability scanning (OSV, CISA KEV, FIRST EPSS), license/outdated/unused checks, SARIF/SBOM exports, graphs, history, and auto-fix all run with zero account or subscription. Optional NVD rate-limit boost uses a free NVD key, and optional AI features stay free with local Ollama or use your own OpenAI/Anthropic/Google key.",
  },
  {
    question: "What vulnerability and supply-chain data sources does DevCompass use?",
    answer:
      "Whole-tree vulnerability matching uses OSV (Open Source Vulnerabilities, no API key required) plus `npm audit` (npm projects, HIGH/CRITICAL) and optional NIST NVD CVSS enrichment. Exploit-risk sorting uses the CISA Known Exploited Vulnerabilities (KEV) catalog and FIRST EPSS probabilities. Supply-chain & malware checks inspect lifecycle scripts and referenced JS files (offline via `security-local` or in memory inside `.tgz` archives with `check --inspect-source`), `http://`/`git://` dependencies, cryptographic Sigstore DSSE provenance bundles (Fulcio X.509/Rekor window, tarball digest, and repo URL verification), provenance downgrades, download-verified typosquatting/slopsquatting, maintainer handoffs, and tarball size spikes.",
  },
  {
    question: "Does DevCompass upload my source code or write into my repo on `analyze`?",
    answer:
      "No. Your source code is never uploaded anywhere, and `devcompass analyze` writes nothing into the scanned project directory (all caches live in `~/.devcompass/cache/` or `$DEVCOMPASS_HOME/cache/`, bypassable with `--no-cache`). OSV/registry checks send only dependency names and versions; EPSS sends CVE IDs; optional `devcompass ai` sends summarized dependency metadata (never source files or secrets). Using local Ollama (`devcompass llm add --provider local`) keeps AI queries 100% offline.",
  },
  {
    question: "How does DevCompass auto-fix transitive vulnerabilities and avoid broken upgrades?",
    answer:
      "Pass `devcompass fix --overrides` to pin patched versions for vulnerable transitive dependencies inside `overrides`, `pnpm.overrides`, or `resolutions`. Pair any fix run with `--verify` (and optional `--test-cmd`) to execute your test suite automatically and roll back `package.json`, lockfiles, and `--migrate-syntax` codemod edits on failure. Unused dependencies are never uninstalled unless you explicitly pass `--remove-unused`.",
  },
  {
    question: "How do CI policy gates, baselines, and `devcompass.config.json` work?",
    answer:
      "Gate CI deterministically with `--fail-on <critical|high|medium|low|kev>`, `--fail-on-license <SPDX-ids>`, `--only-direct`, `--baseline` (reads `.devcompass-baseline.json` created by `devcompass baseline save`), and `--fail-on-incomplete` (exit code 2). Or save rules in `devcompass.config.json`, including per-check toggles and expiring `ignore` entries with a required `reason`. For GitHub Actions, `uses: AjayBThorat-20/devcompass@v5` runs scans, uploads SARIF to GitHub Code Scanning, and can post sticky PR summary comments.",
    links: [{ label: "CI Guide", href: "/ci-guide" }],
  },
  {
    question: "How does DevCompass screen packages before install or inside AI agents (MCP)?",
    answer:
      "Run `devcompass check <packages...>` (or `devcompass check <pkg> --inspect-source --install`) to inspect registry metadata, 404 slopsquatting hints, lifecycle scripts & in-memory `.tgz` source code, cryptographic DSSE provenance, OSV + KEV/EPSS advisories, typosquats, compound 0-day risk, and license policies before any package manager installs or executes scripts. AI coding agents (Claude Code, Cursor, Copilot, Codex) can invoke the same engine directly through the zero-dependency stdio MCP server (`devcompass mcp`; generate setup JSON with `devcompass mcp --print-config`).",
    links: [
      { label: "check Command", href: "/cli-reference#check" },
      { label: "mcp Command", href: "/cli-reference#mcp" },
    ],
  },
  {
    question: "What are DevCompass's current limitations?",
    answer:
      "Binary `bun.lockb` and legacy npm `lockfileVersion: 1` files cannot be expanded into full trees and fall back to direct dependencies (marking the scan `incomplete`). Unused-code (`devcompass unused` / `knip` + `oxc-parser` AST across files, exports, unexported functions, TS types, and dependencies), typosquat, and lifecycle-script checks are heuristics — verify before removing files or packages. Network access is needed for OSV/NVD/KEV/EPSS/registry lookups (use `--offline` for local-only license, `security-local`, and unused-code checks), and opt-in `--ecosystem` checks use GitHub's API (60 req/hr without `GITHUB_TOKEN`).",
    links: [
      { label: "Full limitations list", href: "/features#limitations" },
      { label: "Troubleshooting", href: "/troubleshooting" },
    ],
  },
];
