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
    "How DevCompass checks multi-PM lockfiles across OSV, CISA KEV, FIRST EPSS, supply-chain hooks, licenses, and knip; the asymptotic v5.0.0 health score; fix risk levels; and privacy guarantees.",
  path: "/how-it-works",
});

const checks = [
  {
    name: "Vulnerabilities & Exploit Risk",
    source: "Whole-tree OSV + CISA KEV + FIRST EPSS + npm audit (npm) + NVD (optional)",
    detail:
      "Parses package-lock.json (v2/v3 + workspaces), pnpm-lock.yaml, yarn.lock, or text bun.lock locally and batch-queries every installed version against OSV. Runs `npm audit` on npm projects (HIGH/CRITICAL), enriches CVEs with CISA KEV active-exploitation status and FIRST EPSS scores, and optionally fetches NIST NVD CVSS vectors.",
  },
  {
    name: "Supply-Chain & Lifecycle Scripts",
    source: "Local lockfiles + source scan + npm registry telemetry",
    detail:
      "Inspects install hooks (preinstall/install/postinstall/prepare) for shell pipes, eval/network calls, and credential reads; flags http:// or git:// dependency URLs, download-verified typosquatting look-alikes, missing npm dist.attestations provenance, recent publisher transfers, and unpacked tarball size jumps.",
  },
  {
    name: "License Compliance",
    source: "Local node_modules metadata + npm registry SPDX metadata",
    detail:
      "Uses a recursive SPDX AST parser (`AND`, `OR`, `WITH`, and parentheses) across installed dependencies against restricted/copyleft license sets and enforces strict gates via `--fail-on-license`, `--fail-on-unknown-license`, and `--fail-on-invalid-license`.",
  },
  {
    name: "Unused Dependencies",
    source: "Local — knip library + pure-JS fallback scan",
    detail:
      "Heuristic static-import and config-file analysis. Dynamic imports, CLI-only tools, and framework plugins can produce false positives — never uninstalled automatically without explicit `--remove-unused`.",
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
      description="How DevCompass collects multi-ecosystem signals, computes its v5.0.0 asymptotic health score, classifies auto-fixes, and protects your source privacy."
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
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Health Score Formula (v5.0.0)</h2>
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
