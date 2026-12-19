import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import CodeBlock from "@/Components/UI/CodeBlock";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "github-action", label: "Official GitHub Action" },
  { id: "github-actions", label: "GitHub Actions CLI" },
  { id: "gitlab-ci", label: "GitLab CI" },
  { id: "exit-codes", label: "Exit Codes" },
  { id: "storing-results", label: "Storing Results & Baselines" },
];

export const metadata = pageMetadata({
  title: "CI Guide",
  description:
    "Run DevCompass in GitHub Actions or GitLab CI using the official Action (AjayBThorat-20/devcompass@v7.0.0), analyze/polyglot/container/reachability/check/unused policy gates, SARIF & SBOM exports, and fail-closed structured exit codes 0, 1, 2, 3.",
  path: "/ci-guide",
});

const officialActionYaml = [
  "# .github/workflows/devcompass.yml",
  "name: Dependency Audit",
  "on: [push, pull_request]",
  "",
  "permissions:",
  "  contents: read",
  "  security-events: write  # upload SARIF to GitHub Code Scanning",
  "  pull-requests: write    # sticky PR summary comment",
  "",
  "jobs:",
  "  audit:",
  "    runs-on: ubuntu-latest",
  "    steps:",
  "      - uses: actions/checkout@v7",
  "      - uses: AjayBThorat-20/devcompass@v7.0.0",
  "        with:",
  "          fail-on: high              # critical | high | medium | low | kev",
  "          fail-on-license: GPL-3.0,AGPL-3.0",
  "          reachable-only: 'true'     # fail-on considers reachable CVEs when AST evidence is clear",
  "          baseline: 'true'           # ignore already-accepted .devcompass-baseline.json",
  "          fail-on-incomplete: 'true' # exit 2 if a scan couldn't complete",
  "          incremental: 'true'        # reuse cached graph/AST/collector state across runs",
  "          container: 'false'         # set 'true' to also audit Dockerfiles, Compose, & images",
  "          polyglot: 'false'          # set 'true' to also audit Python, Go, Rust & Java ecosystems",
  "          langs: ''                  # optional comma-separated language filter (e.g. python,rust)",
  "          sarif: 'true'",
  "          pr-comment: 'true'",
];

const githubActionsYaml = [
  "# .github/workflows/devcompass-cli.yml",
  "name: DevCompass CLI",
  "on: [push, pull_request]",
  "",
  "jobs:",
  "  devcompass:",
  "    runs-on: ubuntu-latest",
  "    steps:",
  "      - uses: actions/checkout@v7",
  "      - uses: actions/setup-node@v7",
  "        with:",
  "          node-version: 22",
  "      - run: npm ci",
  "      - name: Policy Gate + SARIF + Reachability + Dead Code + CycloneDX VEX",
  "        env:",
  "          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}",
  "        run: |",
  "          npx devcompass analyze --fail-on high --reachable-only --baseline --fail-on-incomplete --format sarif > devcompass.sarif",
  "          npx devcompass policy check --org-policy org-policy.json",
  "          npx devcompass reachability --fail-on-reachable --format json > reachability.json",
  "          npx devcompass unused --fail-on-unused --ignore-tests --format sarif > unused.sarif",
  "          npx devcompass release bundle . --fail-on high -o devcompass-evidence.json",
  "      - name: Upload SARIF to Code Scanning",
  "        if: always()",
  "        uses: github/codeql-action/upload-sarif@v4",
  "        with:",
  "          sarif_file: devcompass.sarif",
];

const gitlabCiYaml = [
  "# .gitlab-ci.yml",
  "devcompass:",
  "  image: node:22",
  "  script:",
  "    - npm ci",
  "    - npx devcompass analyze --fail-on high --baseline --format cyclonedx > bom.cdx.json",
  "    - npx devcompass analyze --fail-on high --baseline --json --no-history > devcompass-report.json",
  "  variables:",
  "    GITHUB_TOKEN: $GITHUB_TOKEN",
  "  artifacts:",
  "    when: always",
  "    paths:",
  "      - bom.cdx.json",
  "      - devcompass-report.json",
];

export default function Page() {
  return (
    <DocsShell
      path="/ci-guide"
      title="CI Guide"
      description="Gate builds cleanly in GitHub Actions or GitLab CI with severity, KEV, license, baseline, and incomplete-scan exit codes plus SARIF and SBOM artifacts."
      toc={toc}
    >
      <section id="github-action" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Official GitHub Action</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Use <code>AjayBThorat-20/devcompass@v7.0.0</code> (or scaffold it directly via{" "}
          <code>devcompass setup ci --yes</code>) for single-scan SARIF upload (
          <code>--summary-file</code>) to GitHub Code Scanning and sticky PR summary comments (
          <code>fail-on-incomplete</code> defaults to <code>true</code> so partial scans fail closed).
        </p>
        <div className="mt-4">
          <CodeBlock lines={officialActionYaml} />
        </div>
      </section>

      <section id="github-actions" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">GitHub Actions CLI</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          For custom workflows, invoke the CLI directly (Node <code>20.19+</code>,{" "}
          <code>22.12+</code>, or <code>24</code>). Prefer <code>--fail-on</code> (or{" "}
          <code>devcompass.config.json</code>) over <code>--ci --threshold</code> so you gate
          directly on finding severity or <code>kev</code> exploit status.
        </p>
        <div className="mt-4">
          <CodeBlock lines={githubActionsYaml} />
        </div>
      </section>

      <section id="gitlab-ci" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">GitLab CI</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Combine severity/license policy gates with <code>--format cyclonedx</code>,{" "}
          <code>--format spdx</code>, or <code>--json</code> (versioned{" "}
          <code>schema/analysis-result-v1.json</code>).
        </p>
        <div className="mt-4">
          <CodeBlock lines={gitlabCiYaml} />
        </div>
      </section>

      <section id="exit-codes" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Exit Codes</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          <code>devcompass analyze</code>, <code>devcompass reachability</code>,{" "}
          <code>devcompass check</code>, and <code>devcompass unused</code> share four deterministic
          exit codes so pipelines can separate policy, reachable-CVE, blocked-package, or dead-code
          failures from network gaps or config errors:
        </p>
        <div className="mt-4 panel divide-y divide-border">
          <div className="list-row px-4 md:px-6">
            <code className="font-mono text-sm text-primary">0</code>
            <span className="text-sm text-muted-foreground">Pass — clean / within threshold (<code>analyze</code>), no failing reachable CVEs (<code>reachability</code>), allow/warn (<code>check</code>), or within <code>--max-unused</code> (<code>unused</code>).</span>
          </div>
          <div className="list-row px-4 md:px-6">
            <code className="font-mono text-sm text-primary">1</code>
            <span className="text-sm text-muted-foreground">Policy or gate failure — matched <code>--fail-on</code>/license/threshold (<code>analyze</code>), reachable CVE under <code>--fail-on-reachable</code> (<code>reachability</code>), blocked package or <code>--strict</code> warning (<code>check</code>), or exceeded dead-code limit under <code>--fail-on-unused</code> / <code>--max-unused</code> (<code>unused</code>).</span>
          </div>
          <div className="list-row px-4 md:px-6">
            <code className="font-mono text-sm text-primary">2</code>
            <span className="text-sm text-muted-foreground">Incomplete scan — emitted automatically on gated runs (or anywhere with <code>--fail-on-incomplete</code>) when a check failed, was skipped via <code>--offline</code>, or hit an unsupported image/lockfile (opt out explicitly with <code>--allow-incomplete</code>).</span>
          </div>
          <div className="list-row px-4 md:px-6">
            <code className="font-mono text-sm text-primary">3</code>
            <span className="text-sm text-muted-foreground">Fatal error — invalid CLI flags, invalid <code>devcompass.config.json</code>, or unreadable project manifest.</span>
          </div>
        </div>
      </section>

      <section id="storing-results" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Storing Results &amp; Baselines</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Adopt strict CI gates incrementally with <code>devcompass baseline save</code> — commit{" "}
          <code>.devcompass-baseline.json</code> alongside <code>devcompass.config.json</code>{" "}
          (see{" "}
          <Link href="/configuration#project-config" className="link-underline text-primary font-semibold">
            Configuration
          </Link>
          ), then pass <code>--baseline</code> so existing accepted findings don&apos;t fail the build
          while any new finding fails immediately. Remember that <code>analyze</code> never writes
          into your project directory; pass <code>--no-history</code> on CI runners where{" "}
          <code>~/.devcompass/history.db</code> isn&apos;t persisted.
        </p>
      </section>
    </DocsShell>
  );
}
