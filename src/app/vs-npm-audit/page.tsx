import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { comparisonRows } from "@/constants/features";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "what-npm-audit-does", label: "What npm audit does" },
  { id: "what-devcompass-adds", label: "What DevCompass adds" },
];

export const metadata = pageMetadata({
  title: "DevCompass vs npm audit",
  description:
    "How DevCompass compares to npm audit: DevCompass syncs local GitHub Advisory DB snapshots (cve sync) and OSV/KEV/EPSS alongside zero-config scanning, Python/Go/Rust/Java & RPM/APK/DPKG container security, pre-install vetting (check/protect), hardened 9-tool MCP, JS/TS + Python/Go AST reachability, Sigstore provenance, license & org policy floors, evidence replay, dead-code detection, and verified rollback auto-fix.",
  path: "/vs-npm-audit",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-npm-audit"
      title="DevCompass vs npm audit"
      description="Where the two overlap, and what DevCompass adds on top."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            DevCompass does <strong>not</strong> replace <code>npm audit</code> — both
            check your dependencies against known-vulnerability data, and you should
            keep running <code>npm audit</code> as part of your normal workflow.
            DevCompass is a complement that runs the same kind of CVE check plus
            several things <code>npm audit</code> structurally doesn&apos;t do at all.
          </p>
        </div>
      </section>

      <section id="what-npm-audit-does" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What npm audit does</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          <code>npm audit</code> checks your full installed dependency tree against the{" "}
          <a href="https://github.com/advisories" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">GitHub Advisory Database</a>{" "}
          and reports known vulnerabilities, with <code>npm audit fix</code> able to bump
          affected packages automatically. It ships with npm itself, requires no setup, and
          is the right first line of defense for every Node.js project.
        </p>
      </section>

      <section id="what-devcompass-adds" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What DevCompass adds</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          DevCompass checks your whole dependency tree across <code>package-lock.json</code>,{" "}
          <code>pnpm-lock.yaml</code>, <code>yarn.lock</code>, text <code>bun.lock</code>, and
          monorepo workspaces against{" "}
          <a href="https://osv.dev" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">OSV</a>{" "}
          (plus <code>npm audit</code> HIGH/CRITICAL findings on npm projects), prioritizes real
          threats with CISA KEV and FIRST EPSS, and enriches CVE aliases via optional NVD. On top of
          that it adds:
        </p>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Pre-install gating, polyglot ecosystems, containers &amp; stdio MCP server</strong> — resolve &amp; screen full transitive trees with <code>devcompass check</code> (blocking 404 slopsquatting, malicious install hooks, or unverified Sigstore TUF/Rekor provenance before <code>npm install</code>), scan Python/Go/Rust/Java with <code>devcompass polyglot</code>, audit Dockerfiles/images &amp; Alpine/Debian OS CVEs with <code>devcompass container</code>, or expose 9 tools over <code>devcompass mcp</code>.</li>
          <li><strong className="text-foreground">AST vulnerability reachability &amp; path tracing</strong> — prove whether your source code imports and calls vulnerable functions with <code>devcompass reachability</code> (via <code>oxc-parser</code> + OSV/curated symbol maps), gate CI on reachable CVEs (<code>--reachable-only</code>), and trace chains with <code>devcompass why --reach</code>.</li>
          <li><strong className="text-foreground">Supply-chain, provenance &amp; source malware inspection</strong> — catches suspicious lifecycle hooks and streaming <code>.tgz</code> JS helpers, unpinned <code>http://</code>/<code>git://</code> deps, download-verified typosquats/slopsquats, full Sigstore TUF/Rekor SAN+OIDC provenance mismatches &amp; chronological downgrades, maintainer transfers, and size jumps.</li>
          <li><strong className="text-foreground">License gates, baselines &amp; SARIF/SBOM</strong> — enforce SPDX license rules (<code>--fail-on-license</code>, <code>--fail-on-unknown-license</code>, <code>--fail-on-invalid-license</code>), baseline existing issues (<code>--baseline</code>), and export SARIF v2.1.0, CycloneDX 1.5 (+ VEX), or SPDX 2.3.</li>
          <li><strong className="text-foreground">Complete dead-code detection &amp; path tracing</strong> — scans unused files, exports, unexported functions, TS types, and packages (<code>devcompass unused</code> via <code>knip</code> + <code>oxc-parser</code> AST) and traces transitive chains with <code>devcompass why &lt;pkg&gt;</code>.</li>
          <li><strong className="text-foreground">Historical health trends &amp; D3 graphs</strong> — tracks asymptotic health scores locally and exports self-contained offline graphs.</li>
          <li><strong className="text-foreground">Test-verified auto-fix &amp; rollback</strong> — <code>devcompass fix</code> pre-install screens targets, backs up <code>package.json</code> and active lockfiles, supports exact <code>--overrides</code> (or <code>--caret-overrides</code>), rolls back automatically (via <code>npm ci</code> when lockfiles changed) when <code>--verify</code> tests fail, and applies <code>--migrate-syntax</code> codemods.</li>
        </ul>

        <div className="mt-8 panel overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-5 py-3 font-semibold text-foreground">Capability</th>
                <th className="px-5 py-3 font-semibold text-muted-foreground">npm audit</th>
                <th className="px-5 py-3 font-semibold text-primary">DevCompass</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.capability} className="border-b border-border last:border-none">
                  <td className="px-5 py-3 text-foreground font-medium">{row.capability}</td>
                  <td className="px-5 py-3 text-muted-foreground">{row.npmAudit}</td>
                  <td className="px-5 py-3 text-primary font-semibold">{row.devcompass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-muted-foreground">
          See the full{" "}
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
