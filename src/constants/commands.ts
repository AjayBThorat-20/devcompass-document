export interface CommandGroup {
  id: string;
  category: string;
  name: string;
  title: string;
  description: string;
  examples: string[];
  notes?: string[];
  gif?: string;
  gifAlt?: string;
}

export const commandGroups: CommandGroup[] = [
  {
    id: "analyze",
    category: "Core Analysis",
    name: "analyze",
    title: "Analyze Project Dependencies",
    description:
      "Multi-lockfile dependency analysis across npm, pnpm, yarn, bun, and monorepo workspaces — covering OSV CVEs, KEV/EPSS exploit risk, supply-chain signals, licenses, unused packages, and outdated updates.",
    examples: [
      "devcompass analyze",
      "devcompass analyze --deep",
      "devcompass analyze --fail-on high --baseline --fail-on-incomplete",
      "devcompass analyze --fail-on-license GPL-3.0,AGPL-3.0 --only-direct",
      "devcompass analyze --format sarif > devcompass.sarif",
      "devcompass analyze --format cyclonedx > bom.cdx.json",
      "devcompass analyze --format spdx > sbom.spdx.json",
      "devcompass analyze --format markdown",
      "devcompass analyze --offline --no-cache --no-history",
      "devcompass analyze --ci --threshold 8.0 --json",
    ],
    notes: [
      "Read-only on the scanned project — caches go to ~/.devcompass/cache/ (or $DEVCOMPASS_HOME/cache)",
      "--format accepts: console, json (schemaVersion: 1), sarif, markdown, cyclonedx, sbom, spdx",
      "--fail-on accepts: critical, high, medium, low, kev (CISA Known Exploited Vulnerabilities only)",
      "Exit codes: 0 pass, 1 policy/threshold failure, 2 incomplete scan (--fail-on-incomplete), 3 fatal/config error",
      "--ecosystem opts into GitHub-backed ecosystem and predictive alerts (disabled by default)",
    ],
    gif: "/gifs/demo-analyze.gif",
    gifAlt: "devcompass analyze finding real CVEs in a sample project",
  },
  {
    id: "why",
    category: "Core Analysis",
    name: "why",
    title: "Trace Dependency Paths",
    description:
      "Show every installed version of a package and every path from the project root that pulled it into your lockfile dependency tree.",
    examples: [
      "devcompass why qs",
      "devcompass why lodash --path ./apps/web",
    ],
    notes: [
      "Supports package-lock.json (v2/v3 + npm workspaces), pnpm-lock.yaml (v5-v9), yarn.lock (Classic & Berry), and text bun.lock",
      "Pairs directly with `devcompass fix --overrides` when a vulnerable package is pulled in transitively",
    ],
  },
  {
    id: "baseline",
    category: "Core Analysis",
    name: "baseline",
    title: "Differential Triage Baselines",
    description:
      "Snapshot currently known findings into `.devcompass-baseline.json` so `--baseline` policy gates fail only on new issues introduced after the baseline.",
    examples: [
      "devcompass baseline save",
      "devcompass baseline save --offline --allow-incomplete",
      "devcompass baseline show",
      "devcompass analyze --baseline --fail-on high",
    ],
    notes: [
      "Refuses to overwrite/save an incomplete scan unless `--allow-incomplete` is passed, preventing hidden gaps from failing later",
      "Commit `.devcompass-baseline.json` alongside your repo so CI checks only new regressions",
    ],
  },
  {
    id: "cve",
    category: "Security",
    name: "cve",
    title: "CVE Vulnerability Management",
    description: "Manage optional NIST NVD API settings and inspect or clear the local SQLite CVE cache.",
    examples: [
      "devcompass cve key --set --api-key YOUR_KEY",
      "devcompass cve key",
      "devcompass cve key --remove",
      "devcompass cve test",
      "devcompass cve cache --stats",
      "devcompass cve cache --clear",
    ],
    notes: [
      "OSV, CISA KEV, and FIRST EPSS require zero API keys — NVD is optional for CVSS vector/score enrichment",
      "Prefers NVD_API_KEY from the environment over locally stored config in CI",
    ],
    gif: "/gifs/demo-cve.gif",
    gifAlt: "devcompass cve key and cache --stats output",
  },
  {
    id: "fix",
    category: "Fixing & Automation",
    name: "fix",
    title: "Verified Automated Issue Resolution",
    description:
      "Fix dependency issues across npm, pnpm, yarn, and bun with risk classification, transitive overrides, test-verified rollback, and major-bump syntax migrations.",
    examples: [
      "devcompass fix --dry-run",
      "devcompass fix --yes",
      "devcompass fix --overrides",
      "devcompass fix --verify --test-cmd \"npm test\"",
      "devcompass fix --migrate-syntax --verify",
      "devcompass fix --all --remove-unused",
      "devcompass fix undo",
    ],
    notes: [
      "Backs up package.json and active lockfiles (package-lock.json, pnpm-lock.yaml, yarn.lock, bun.lock / bun.lockb) before any write",
      "--overrides writes patched versions into overrides / pnpm.overrides / resolutions for transitive CVEs",
      "--verify runs your tests after installing and restores manifest, lockfile, and codemod edits automatically on failure",
      "Never uninstalls unused packages without explicit --remove-unused — not even under --all",
      "--migrate-syntax applies built-in codemods (uuid, rimraf, glob, mkdirp, chalk, node-fetch, express) with optional AI fallback",
    ],
    gif: "/gifs/demo-fix.gif",
    gifAlt: "devcompass fix previewing, backing up, and applying safe fixes",
  },
  {
    id: "graph",
    category: "Visualization",
    name: "graph",
    title: "Dependency Graph Visualization",
    description:
      "Generate a single self-contained offline D3 v7 HTML dashboard (or JSON export) across npm, pnpm, yarn, and bun lockfiles.",
    examples: [
      "devcompass graph --open",
      "devcompass graph --dev --layout force",
      "devcompass graph --layout radial",
      "devcompass graph --layout conflict",
      "devcompass graph --filter vulnerable",
      "devcompass graph --filter deprecated --depth 3",
      "devcompass graph --format json --output reports/deps.json",
      "devcompass graph --output my-deps.html --width 1600 --height 900",
    ],
    notes: [
      "Supports layouts: tree, force, radial, conflict, analytics",
      "Supports filters: all, vulnerable, outdated, deprecated, unused, conflict",
      "Bare filenames write to .devcompass/graphs/; relative paths with directories resolve directly from project root",
    ],
    gif: "/gifs/demo-graph.gif",
    gifAlt: "devcompass graph generating a force-directed layout filtered to vulnerable packages",
  },
  {
    id: "snapshot",
    category: "History & Tracking",
    name: "snapshot",
    title: "Snapshot Management",
    description: "Save and inspect project state snapshots stored in ~/.devcompass/history.db.",
    examples: [
      "devcompass snapshot save",
      "devcompass snapshot list --limit 50",
      "devcompass snapshot view 123 --verbose",
      "devcompass snapshot delete 123 --yes",
    ],
    gif: "/gifs/demo-snapshot.gif",
    gifAlt: "devcompass snapshot list and snapshot view output",
  },
  {
    id: "compare",
    category: "History & Tracking",
    name: "compare",
    title: "Snapshot Comparison",
    description: "Compare two snapshots to inspect added, removed, or updated packages and health score delta.",
    examples: [
      "devcompass compare 51 52",
      "devcompass compare 51 52 --verbose",
      "devcompass compare 51 52 -o report.md",
    ],
    gif: "/gifs/demo-compare.gif",
    gifAlt: "devcompass compare showing packages removed and health score change between two snapshots",
  },
  {
    id: "history",
    category: "History & Tracking",
    name: "history",
    title: "Historical Analysis",
    description: "View, filter, and clean up snapshot history across projects.",
    examples: [
      "devcompass history list --limit 50",
      "devcompass history list --project myapp",
      "devcompass history list --month 08-2026",
      "devcompass history summary",
      "devcompass history stats",
      "devcompass history cleanup --keep 10",
    ],
    notes: [
      "Use `devcompass snapshot view <id>` for a single snapshot's breakdown or `devcompass compare <id1> <id2>` to diff two snapshots",
    ],
    gif: "/gifs/demo-history.gif",
    gifAlt: "devcompass history list and history stats output",
  },
  {
    id: "timeline",
    category: "History & Tracking",
    name: "timeline",
    title: "Timeline Visualization",
    description: "Print trend summaries or opt into an offline interactive HTML timeline chart.",
    examples: [
      "devcompass timeline --days 30",
      "devcompass timeline --days 90 --project myapp",
      "devcompass timeline --output devcompass-timeline.html --open",
    ],
    notes: [
      "HTML output is only written when `--output` or `--open` is supplied",
    ],
    gif: "/gifs/demo-timeline.gif",
    gifAlt: "devcompass timeline showing an improving health score trend",
  },
  {
    id: "backup",
    category: "Backup & Recovery",
    name: "backup",
    title: "Backup Management",
    description: "List, inspect, restore, or prune automatic pre-fix backups of package.json and lockfiles.",
    examples: [
      "devcompass backup list",
      "devcompass backup info --name backup-2026-12-12T10-00-00-000Z",
      "devcompass backup restore --name backup-xxx --force",
      "devcompass backup clean --keep 3",
    ],
    gif: "/gifs/demo-backup.gif",
    gifAlt: "devcompass backup list and backup restore output",
  },
  {
    id: "ai",
    category: "AI",
    name: "ai",
    title: "AI-Powered Insights",
    description: "Optional interactive Q&A, chat, upgrade recommendations, and package alternatives.",
    examples: [
      'devcompass ai ask "Why is axios flagged?"',
      "devcompass ai alternatives moment",
      "devcompass ai chat",
      "devcompass ai recommend",
    ],
    gif: "/gifs/demo-ai.gif",
    gifAlt: "devcompass ai ask giving a real answer from a local Ollama model",
  },
  {
    id: "llm",
    category: "AI",
    name: "llm",
    title: "AI Provider Management",
    description: "Configure OpenAI, Anthropic, Google Gemini, or local Ollama models and inspect token spend.",
    examples: [
      "devcompass llm add --provider openai --token sk-xxx --model gpt-4o-mini",
      "devcompass llm add --provider local --model llama3.2 --base-url http://localhost:11434",
      "devcompass llm list",
      "devcompass llm default openai",
      "devcompass llm test openai",
      "devcompass llm stats",
      "devcompass llm remove anthropic",
    ],
    notes: [
      "Supports env vars OPENAI_API_KEY, ANTHROPIC_API_KEY, and GEMINI_API_KEY without storing keys on disk",
    ],
    gif: "/gifs/demo-llm.gif",
    gifAlt: "devcompass llm list and llm test output",
  },
  {
    id: "config",
    category: "Configuration",
    name: "config",
    title: "DevCompass Configuration",
    description: "Manage GitHub API token settings for opt-in `--ecosystem` checks.",
    examples: [
      "devcompass config --github-token YOUR_TOKEN",
      "devcompass config --show",
      "devcompass config --remove-github-token",
    ],
    notes: [
      "Reads GITHUB_TOKEN or GH_TOKEN from the environment before stored config",
    ],
    gif: "/gifs/demo-config.gif",
    gifAlt: "devcompass config --show output",
  },
  {
    id: "clean",
    category: "Maintenance",
    name: "clean",
    title: "Clean Cache, Backups & Outputs",
    description:
      "Inspect and clean DevCompass caches (~/.devcompass/cache/ and CVE DB rows), project backups (.devcompass-backups/), and .devcompass/ outputs (graphs, reports, temp files).",
    examples: [
      "devcompass clean",
      "devcompass clean -p ./apps/api",
      "devcompass clean --cache --force",
      "devcompass clean --backups --force",
      "devcompass clean --graphs --force",
      "devcompass clean --all --force",
    ],
    notes: [
      "With no category flags, prints a dry summary — nothing is removed until you specify a target (--cache, --backups, --graphs, --reports, --temp, or --all)",
      "--cache clears ~/.devcompass/cache/ files (analysis, npm registry, KEV) as well as SQLite cve_cache rows",
      "--backups removes <project>/.devcompass-backups/ safely without following symlinks",
    ],
    gif: "/gifs/demo-clean.gif",
    gifAlt: "devcompass clean summary followed by devcompass clean --graphs --force",
  },
];
