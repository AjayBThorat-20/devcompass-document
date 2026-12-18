import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "what-it-does-better", label: "What Socket does better" },
  { id: "when-devcompass", label: "When to use DevCompass" },
];

export const metadata = pageMetadata({
  title: "DevCompass vs Socket",
  description:
    "How DevCompass compares to Socket: Socket provides hosted multi-ecosystem behavioral monitoring and a dedicated malware response team; DevCompass is a free local CLI, 9-tool MCP server, and Action combining Python/Go/Rust/Java ecosystems, container security, AST CVE reachability, streaming tar-stream .tgz & JS source inspection, full Sigstore TUF/Rekor DSSE provenance, slopsquatting & full-tree pre-install checks, OSV/KEV/EPSS CVEs, licenses, dead code, and verified auto-fix.",
  path: "/vs-socket",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-socket"
      title="DevCompass vs Socket"
      description="Hosted commercial threat-research platform vs. a free local CLI, MCP server, and Action for JS/TS, polyglot & container dependencies."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            <a href="https://socket.dev" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">Socket</a>{" "}
            specializes in hosted behavioral supply-chain intelligence and human-curated malware
            alerts across languages. DevCompass adds local &amp; pre-install supply-chain inspection
            — including <code>preinstall</code>/<code>install</code>/<code>postinstall</code>/
            <code>prepare</code> hooks, streaming POSIX/base-256 <code>tar-stream</code> <code>.tgz</code> + JS helper source
            inspection (<code>source-scanner.js</code> &amp; <code>check --inspect-source</code>),
            full cryptographic Sigstore TUF/Rekor/SAN+OIDC provenance &amp; chronological downgrade verification,
            full-tree pre-install resolution (<code>npm install --package-lock-only --ignore-scripts</code>),
            AI slopsquatting / workspace dependency-confusion detection, unpinned{" "}
            <code>http://</code>/<code>git://</code> sources, download-verified typosquats, and
            tarball size spikes — alongside whole-tree OSV/KEV/EPSS CVEs, licenses, dead code,
            and test-verified auto-fix.
          </p>
        </div>
      </section>

      <section id="what-it-does-better" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What Socket does better</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Broad capability scoring across full transitive source trees &amp; non-JS ecosystems</strong> — scores capabilities across PyPI, Go, Rust, Ruby, and npm via continuous cloud analysis without pulling archives locally.</li>
          <li><strong className="text-foreground">Hosted PR diff &amp; org-wide dashboards</strong> — managed GitHub App alerts, policy workflows, and historical telemetry across repositories.</li>
          <li><strong className="text-foreground">Dedicated threat research &amp; malware response team</strong> — actively curates zero-day registry campaigns and publishes advisories in real time.</li>
        </ul>
      </section>

      <section id="when-devcompass" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">When to use DevCompass</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          DevCompass is a strong fit when you want a zero-account, MIT-licensed CLI, stdio MCP server
          (<code>devcompass mcp</code>), pre-install gate (<code>devcompass check</code>), and
          GitHub Action that run completely locally or in CI with known CVEs (OSV + CISA KEV + EPSS),
          <code>.tgz</code> &amp; install-hook malware checks, full Sigstore TUF/Rekor DSSE provenance
          verification, AST vulnerability reachability (<code>devcompass reachability</code> &amp;
          CycloneDX VEX), SPDX license policies, complete dead-code intelligence (
          <code>devcompass unused</code>), SARIF/CycloneDX/SPDX export, interactive D3 graphs, and
          test-verified auto-fix in one tool. Pairing Socket with DevCompass gives managed cloud
          monitoring plus local pre-install, MCP, compliance, and remediation workflows.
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
