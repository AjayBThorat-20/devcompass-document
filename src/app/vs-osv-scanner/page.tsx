import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "what-it-does-better", label: "What osv-scanner does better" },
  { id: "when-devcompass", label: "When to use DevCompass" },
];

export const metadata = pageMetadata({
  title: "DevCompass vs osv-scanner",
  description:
    "How DevCompass compares to Google's osv-scanner: osv-scanner is a fast compiled Go binary covering broad ecosystems and pre-built SBOM inputs; DevCompass adds zero-config scanning, offline GitHub Advisory DB sync, Python/Go/Rust/Java + JS/TS + APK/DPKG/RPM containers, JS/TS + Python/Go reachability & VEX, pre-install check/protect, 9-tool MCP, KEV/EPSS, org policy floors, drift monitoring, evidence replay, dead code, and verified auto-fix.",
  path: "/vs-osv-scanner",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-osv-scanner"
      title="DevCompass vs osv-scanner"
      description="Shared OSV vulnerability foundation, different ecosystem scope and workflow extras."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            <a href="https://github.com/google/osv-scanner" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">osv-scanner</a>{" "}
            is Google&apos;s official Go binary for the OSV database across many programming
            languages. DevCompass also queries OSV across{" "}
            <code>package-lock.json</code>, <code>pnpm-lock.yaml</code>, <code>yarn.lock</code>,
            and text <code>bun.lock</code>, Python, Go, Rust, and Java lockfiles, and Linux APK/DPKG
            containers (with CycloneDX 1.5 / SPDX 2.3 / SARIF v2.1.0 export),
            while layering JS-specific reachability, exploit-risk, compliance, and auto-fix workflows
            on top.
          </p>
        </div>
      </section>

      <section id="what-it-does-better" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What osv-scanner does better</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Broader long-tail ecosystem coverage</strong> — scans RubyGems, NuGet, Packagist, Pub, Hex, and more out of the box alongside Python, Go, Rust, Java, and npm.</li>
          <li><strong className="text-foreground">Compiled Go throughput &amp; SBOM ingestion</strong> — optimized native binary built by the OSV maintainers that can also scan arbitrary pre-generated SBOM inputs directly.</li>
          <li><strong className="text-foreground">Guided container / OS advisory databases</strong> — native binary OS layer and image scanning without custom adapters.</li>
        </ul>
      </section>

      <section id="when-devcompass" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">When to use DevCompass</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          If you want unified JS/TS, Python/Go/Rust/Java (<code>devcompass polyglot</code>), and container &amp; OS
          CVE auditing (<code>devcompass container</code>) plus more than CVE matching in one tool —
          full-tree pre-install vetting (<code>devcompass check</code>), a 9-tool stdio MCP server (
          <code>devcompass mcp</code>), CISA KEV &amp; FIRST EPSS exploit prioritization,
          AST function-level CVE reachability &amp; VEX (<code>devcompass reachability</code>,
          <code>analyze --reachable-only</code>, plus <code>direct</code>/<code>devOnly</code>/
          <code>buildOnly</code>/<code>unused</code> tags) + <code>devcompass why --reach</code>, install-script / streaming <code>.tgz</code>{" "}
          malware / Sigstore TUF/Rekor DSSE provenance inspection, complete dead-code scanning (
          <code>devcompass unused</code>), SPDX license gates (<code>--fail-on-license</code>),
          baseline triage, and test-verified auto-fix with rollback (
          <code>devcompass fix --overrides --verify</code>) — DevCompass handles the whole Node
          workflow.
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
