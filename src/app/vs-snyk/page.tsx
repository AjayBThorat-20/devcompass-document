import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "what-it-does-better", label: "What Snyk does better" },
  { id: "when-devcompass", label: "When to use DevCompass" },
];

export const metadata = pageMetadata({
  title: "DevCompass vs Snyk",
  description:
    "How DevCompass compares to Snyk: Snyk is a commercial multi-language SaaS platform; DevCompass is a free open-source 30-command CLI, hardened MCP server, self-hosted `team` posture dashboard & Action covering zero-config scans, local GitHub Advisory DB sync, JS/TS + Python/Go/Rust/Java + RPM/APK/DPKG containers, JS/TS + Python/Go reachability, org `policy` floors, `release` evidence replay, licenses, dead code, and verified auto-fix.",
  path: "/vs-snyk",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-snyk"
      title="DevCompass vs Snyk"
      description="Commercial enterprise security platform vs. a free, local open-source polyglot, container & JS/TS CLI & Action."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            <a href="https://snyk.io" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">Snyk</a>{" "}
            is a mature commercial platform spanning open-source dependencies, SAST, containers,
            infrastructure-as-code, and enterprise governance. DevCompass is a free, MIT-licensed
            local CLI and GitHub Action focused deeply on{" "}
            <code>npm</code>, <code>pnpm</code>, <code>yarn</code>, and <code>bun</code> projects —
            with zero account sign-up required.
          </p>
        </div>
      </section>

      <section id="what-it-does-better" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What Snyk does better</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Proprietary curated vulnerability DB &amp; reachability</strong> — Snyk&apos;s security research team maintains proprietary advisories and cross-language call-graph reachability analysis.</li>
          <li><strong className="text-foreground">SAST, Cloud IaC &amp; Long-Tail Languages</strong> — scans first-party application SAST patterns, Terraform/Kubernetes manifests beyond Compose, and additional ecosystems (.NET, Ruby, PHP, Swift) alongside Python, Go, Rust, Java, and JS.</li>
          <li><strong className="text-foreground">Enterprise SaaS dashboard &amp; org governance</strong> — centralized multi-repo dashboards, Jira integration, and continuous monitoring alerts.</li>
        </ul>
      </section>

      <section id="when-devcompass" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">When to use DevCompass</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          If you want a free, zero-account tool for JS/TS, Python, Go, Rust, Java, and container repositories that gives you
          pre-install screening (<code>devcompass check</code>), multi-language scanning (<code>devcompass polyglot</code>), container &amp; Linux OS CVE
          auditing (<code>devcompass container</code>), a 9-tool stdio MCP server (
          <code>devcompass mcp</code>), AST CVE reachability &amp; CycloneDX VEX (
          <code>devcompass reachability</code>, <code>--reachable-only</code>), CISA KEV + EPSS prioritization, streaming <code>.tgz</code> malware
          &amp; full Sigstore TUF/Rekor DSSE provenance inspection, customizable SPDX license policy gates (
          <code>--fail-on-license</code> and <code>devcompass.config.json</code>), baseline triage,
          SARIF/CycloneDX/SPDX exports, complete dead-code &amp; unused-dependency checks (
          <code>devcompass unused</code> via <code>knip</code> + <code>oxc-parser</code>),
          historical health trends, and <code>devcompass fix --overrides --verify</code> rollback
          — DevCompass covers all of it without subscriptions or sending code off-machine.
        </p>
        <p className="mt-4 text-muted-foreground">
          See the full{" "}
          <Link href="/features" className="link-underline font-semibold text-primary">Features</Link>{" "}
          breakdown, or{" "}
          <Link href="/getting-started" className="link-underline font-semibold text-primary">get started</Link>{" "}
          with <code>npx devcompass analyze</code>.
        </p>
      </section>
    </DocsShell>
  );
}
