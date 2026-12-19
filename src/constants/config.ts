export interface FileLocation {
  path: string;
  description: string;
}

export const globalFiles: FileLocation[] = [
  { path: "~/.devcompass/history.db", description: "Snapshot & trend history SQLite database (WAL mode, 0600 permissions)" },
  { path: "~/.devcompass/cve.db", description: "CVE lookup & GitHub Advisory DB snapshot SQLite database (0600 permissions)" },
  { path: "~/.devcompass/ai.db", description: "AI conversation history, spend tracking & provider settings (0600 permissions)" },
  { path: "~/.devcompass/config.db", description: "Global CLI token/config SQLite database (0600 permissions)" },
  { path: "~/.devcompass/monitor.db", description: "Continuous monitoring watches & drift event log SQLite database (`devcompass monitor`)" },
  { path: "~/.devcompass/team.db", description: "Self-hosted team posture snapshots SQLite database (`devcompass team`)" },
  { path: "~/.devcompass/install-audit.jsonl", description: "Append-only JSONL guarded package install ledger (`devcompass protect`, 0600 permissions)" },
  { path: "~/.devcompass/cache/", description: "Incremental scan state, per-file oxc-parser AST cache (ast/), atomic GitHub Advisory DB snapshots, SQLite CVE cache, npm registry packuments, and CISA KEV catalog (override root with $DEVCOMPASS_HOME; tune with --cache-ttl or bypass with --no-cache)" },
  { path: "~/.devcompass/.encryption-salt", description: "Per-install salt for local token obfuscation (0700 home / 0600 file; legacy keys upgrade on read; prefer CI env vars or --*-stdin flags)" },
];

export const projectFiles: FileLocation[] = [
  { path: "<project>/devcompass.config.json", description: "Project-level policy config (`failOn`, strict `policy` flags, per-check `checks.<id>.enabled`, `cache.incremental`/`ttlSeconds`, and expiring `ignore` rules with required `reason` and optional `approvedBy` — validated against schema/config-v1.json and inspectable via `devcompass config --explain`)" },
  { path: "<project>/.devcompass-baseline.json", description: "Accepted baseline findings created by `devcompass baseline save` for `--baseline` differential CI gating" },
  { path: "<project>/.devcompass-backups/", description: "Automatic backups of package.json + lockfile before every `fix`, plus `fix-sessions/` undo trails for `--migrate-syntax`" },
  { path: "<project>/.devcompass/", description: "Optional graph/report output directory (created only by `graph` or explicit file exports; `scan` / `analyze` / `discover` are read-only on your project)" },
];

export const sampleProjectConfigLines: string[] = [
  "{",
  '  "$schema": "https://raw.githubusercontent.com/AjayBThorat-20/devcompass/main/schema/config-v1.json",',
  '  "failOn": {',
  '    "severity": "high",',
  '    "licenses": ["AGPL-3.0-only"]',
  "  },",
  '  "policy": {',
  '    "failOnUnknownLicense": true,',
  '    "failOnInvalidLicense": true,',
  '    "reachableOnly": true,',
  '    "allowIncomplete": false',
  "  },",
  '  "checks": {',
  '    "container": { "enabled": true },',
  '    "polyglot": { "enabled": true },',
  '    "unused-code": { "enabled": true },',
  '    "ecosystem": { "enabled": true }',
  "  },",
  '  "cache": {',
  '    "incremental": true,',
  '    "ttlSeconds": 3600',
  "  },",
  '  "ignore": [',
  "    {",
  '      "id": "vuln:qs@6.11.0:GHSA-6rw7-vpxm-498p",',
  '      "reason": "Internal CLI only — untrusted query parsing path unreachable",',
  '      "expires": "2027-06-01",',
  '      "approvedBy": "security-team"',
  "    }",
  "  ]",
  "}",
];

// Internal data/*.json files that drive fix classification and heuristics —
// contributor reference shown on /architecture.
export const dataFiles: FileLocation[] = [
  { path: "data/license-risks.json", description: "SPDX copyleft & restricted license classification tables" },
  { path: "data/knip-config.json", description: "Unused-code and unused-dependency scan rules and ignore patterns" },
  { path: "data/tracked-repos.json", description: "GitHub repositories monitored by ecosystem/predictive checks" },
  { path: "data/popular-packages.json", description: "Popular package registry dataset for typosquatting and slopsquatting checks" },
  { path: "data/vulnerable-symbols.json", description: "Curated GHSA/CVE exported function & subpath rules for reachability tracing" },
  { path: "data/quality-alternatives.json", description: "Deprecated package replacement recommendations" },
  { path: "data/gpl-alternatives.json", description: "Permissive alternatives for copyleft packages" },
];

export interface HealthTier {
  icon: string;
  range: string;
  label: string;
  description: string;
}

// Matches HealthCalculator.getHealthLabel() and asymptotic caps (since v5.0.0):
// CRITICAL / CISA KEV findings cap the score at 3.9; HIGH caps at 5.9.
export const healthTiers: HealthTier[] = [
  { icon: "🟢", range: "9.0 – 10.0", label: "Excellent", description: "Outstanding health — clean or negligible minor issues" },
  { icon: "✅", range: "7.0 – 8.9", label: "Good", description: "Healthy overall — no HIGH, CRITICAL, or KEV vulnerabilities" },
  { icon: "⚠️", range: "5.0 – 6.9", label: "Fair", description: "Moderate issues or capped at 5.9 due to a HIGH vulnerability" },
  { icon: "🟠", range: "3.0 – 4.9", label: "Poor", description: "Significant risk — CRITICAL or KEV vulnerabilities cap scores at 3.9" },
  { icon: "🔴", range: "0.0 – 2.9", label: "Critical", description: "Severe multi-category or widespread critical issues" },
];
