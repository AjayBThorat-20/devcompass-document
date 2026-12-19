import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { comparisonRows } from "@/constants/features";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "what-dependabot-does", label: "What Dependabot does" },
  { id: "what-devcompass-adds", label: "What DevCompass adds" },
];

export const metadata = pageMetadata({
  title: "DevCompass vs Dependabot",
  description:
    "How DevCompass compares to Dependabot: Dependabot opens PRs inside GitHub for outdated/vulnerable dependencies; DevCompass is a 30-command local CLI, hardened stdio MCP server & Action with zero-config scanning, local GitHub Advisory DB sync, drift monitoring (monitor), org policy floors, Python/Go/Rust/Java & container security, full-tree pre-install vetting, JS/TS + Python/Go reachability, Sigstore provenance, licenses, dead code, and evidence replay.",
  path: "/vs-dependabot",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-dependabot"
      title="DevCompass vs Dependabot"
      description="Different delivery model, overlapping goal — and what DevCompass adds."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            DevCompass does <strong>not</strong> replace Dependabot, and isn&apos;t trying
            to. Dependabot is a GitHub-native automation that opens pull requests for
            outdated or vulnerable dependencies. DevCompass is a local CLI you run
            anytime — in a terminal, a pre-commit hook, or any CI system — with no
            GitHub App, no repository permissions, and no PR automation involved.
          </p>
        </div>
      </section>

      <section id="what-dependabot-does" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What Dependabot does</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Dependabot watches your GitHub repository, checks dependency manifests against
          vulnerability advisories and upstream releases, and opens a pull request when it
          finds something to update. It's built into GitHub, requires no separate install,
          and is a solid default for keeping a repo's dependencies from going stale.
        </p>
      </section>

      <section id="what-devcompass-adds" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What DevCompass adds</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Works anywhere across npm, pnpm, yarn, bun, and polyglot repos</strong> — run locally offline/on-demand, in any CI system (including GitHub Action <code>AjayBThorat-20/devcompass@v7.0.0</code> with SARIF &amp; PR summaries), across Python, Go, Rust, and Java without requiring PR automation.</li>
          <li><strong className="text-foreground">Pre-install gating, containers &amp; stdio MCP server</strong> — screen packages before install with <code>devcompass check</code>, audit Dockerfiles/images/OS CVEs with <code>devcompass container</code>, scan Python/Go/Rust/Java with <code>devcompass polyglot</code>, or connect AI coding agents via 9 tools on <code>devcompass mcp</code>.</li>
          <li><strong className="text-foreground">Exploit-risk ranking, AST reachability &amp; supply-chain inspection</strong> — prioritizes actively exploited CVEs via CISA KEV + FIRST EPSS, proves function-level reachability with <code>devcompass reachability</code> (<code>oxc-parser</code> + SARIF <code>codeFlows</code> + CycloneDX VEX), and inspects install scripts, streaming <code>.tgz</code> source, full Sigstore TUF/Rekor DSSE provenance + chronological downgrades, AI slopsquatting, workspace dependency confusion, maintainer transfers, and typosquats.</li>
          <li><strong className="text-foreground">SPDX license gates, baselines &amp; SBOM exports</strong> — enforce <code>--fail-on-license</code>, adopt gates via <code>.devcompass-baseline.json</code> / <code>devcompass.config.json</code>, and emit SARIF v2.1.0, CycloneDX 1.5 (+ VEX), or SPDX 2.3.</li>
          <li><strong className="text-foreground">Complete dead-code detection, path tracing &amp; offline D3 graphs</strong> — find dead files, exports, functions, TS types, and unused deps (<code>devcompass unused</code> via <code>knip</code> + <code>oxc-parser</code>), run <code>devcompass why</code> on transitive paths, and explore interactive visualizations locally.</li>
          <li><strong className="text-foreground">Local test-verified remediation</strong> — run <code>devcompass fix --overrides --verify</code> to patch transitive CVEs and roll back automatically if tests fail.</li>
        </ul>

        <div className="mt-8 panel overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-5 py-3 font-semibold text-foreground">Capability</th>
                <th className="px-5 py-3 font-semibold text-muted-foreground">Dependabot</th>
                <th className="px-5 py-3 font-semibold text-primary">DevCompass</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.capability} className="border-b border-border last:border-none">
                  <td className="px-5 py-3 text-foreground font-medium">{row.capability}</td>
                  <td className="px-5 py-3 text-muted-foreground">{row.dependabot}</td>
                  <td className="px-5 py-3 text-primary font-semibold">{row.devcompass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-muted-foreground">
          Many teams run both: Dependabot for its GitHub-native PR automation, and DevCompass for
          pre-install vetting, MCP tooling, license/dead-code checks, health trends, and ad hoc
          local scans. See the full{" "}
          <Link href="/features" className="link-underline font-semibold text-primary">
            Features
          </Link>{" "}
          breakdown, or{" "}
          <Link href="/getting-started" className="link-underline font-semibold text-primary">
            get started
          </Link>{" "}
          with <code>npx devcompass analyze</code> — no install required.
        </p>
      </section>
    </DocsShell>
  );
}
