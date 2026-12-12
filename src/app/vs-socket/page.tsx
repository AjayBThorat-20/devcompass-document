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
    "How DevCompass compares to Socket: Socket provides deep AST/runtime behavioral threat scoring across ecosystems; DevCompass combines lightweight install-script & provenance checks with OSV/KEV/EPSS CVEs, licenses, SBOM/SARIF, and verified auto-fix.",
  path: "/vs-socket",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-socket"
      title="DevCompass vs Socket"
      description="Deep commercial behavioral threat intelligence vs. a free local CLI combining CVEs, supply-chain checks, licenses, and auto-fix."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            <a href="https://socket.dev" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">Socket</a>{" "}
            specializes in deep AST &amp; behavioral supply-chain threat intelligence. DevCompass v5
            includes lightweight static supply-chain checks (inspecting{" "}
            <code>preinstall</code>/<code>install</code>/<code>postinstall</code>/<code>prepare</code>{" "}
            hooks, unpinned <code>http://</code> or <code>git://</code> sources, download-verified
            typosquats, npm provenance attestations, maintainer transfers, and tarball size spikes)
            alongside whole-tree OSV/KEV/EPSS CVEs, licenses, unused checks, and auto-fix.
          </p>
        </div>
      </section>

      <section id="what-it-does-better" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What Socket does better</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Deep AST &amp; capability analysis across all package files</strong> — detects obfuscated payloads, dynamic network/filesystem/shell APIs across transitive package source trees before advisories exist.</li>
          <li><strong className="text-foreground">Hosted PR diff &amp; maintainer alerting</strong> — continuous monitoring and inline PR review annotations hosted across multiple ecosystems (Python, Go, Rust, npm, etc.).</li>
          <li><strong className="text-foreground">Dedicated threat research &amp; malware response team</strong> — actively curates zero-day registry malware campaigns in real time.</li>
        </ul>
      </section>

      <section id="when-devcompass" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">When to use DevCompass</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          DevCompass is a great fit when you want a zero-account, MIT-licensed CLI and GitHub Action
          you run anywhere (locally or in CI) that covers known CVEs (with CISA KEV + EPSS ranking),
          suspicious install-hook/provenance flags, SPDX license policies, unused dependencies,
          SARIF/CycloneDX/SPDX export, interactive D3 graphs, and test-verified auto-fix in one
          place. Pairing Socket with DevCompass gives both deep AST behavioral telemetry and local
          remediation + compliance checks.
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
