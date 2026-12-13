import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "what-it-does-better", label: "What knip does better" },
  { id: "when-devcompass", label: "When to use DevCompass" },
];

export const metadata = pageMetadata({
  title: "DevCompass vs knip",
  description:
    "How DevCompass works alongside knip: `devcompass unused` embeds knip + `oxc-parser` AST dead-function scanning (alongside `devcompass reachability` AST call-graph analysis), CVE, provenance, and license security.",
  path: "/vs-knip",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-knip"
      title="DevCompass vs knip"
      description="DevCompass embeds knip + oxc-parser AST dead-code scanning alongside security and license compliance."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            <a href="https://knip.dev" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">knip</a>{" "}
            is the dedicated industry-standard tool for finding unused files, exports, types, and dependencies in JS/TS projects. Since v5.3.0, DevCompass&apos;s{" "}
            <code>devcompass unused</code> command (and <code>analyze --unused-code</code>) embeds <code>knip</code> directly and pairs it with{" "}
            <code>oxc-parser</code> AST analysis for unexported dead functions, unified SARIF 2.1.0 output, MCP tooling, and security checks.
          </p>
        </div>
      </section>

      <section id="what-it-does-better" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Where standalone knip still shines</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">80+ deep framework plugins &amp; autofix</strong> — running standalone <code>knip --fix</code> leverages framework plugins and auto-editing directly.</li>
          <li><strong className="text-foreground">Fine-grained config</strong> — full native <code>knip.json</code> / <code>knip.ts</code> plugin rules and monorepo tags.</li>
          <li><strong className="text-foreground">Fast iteration</strong> — watch mode and codeowners/disclosure reporters focused purely on dead code.</li>
        </ul>
      </section>

      <section id="when-devcompass" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">When to use DevCompass</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Use <code>devcompass unused</code> (or <code>devcompass analyze --unused-code</code>) when you want{" "}
          <strong>both</strong> cross-module dead files/exports/types (via embedded knip), unexported private function detection (via <code>oxc-parser</code>), AST CVE call-graph reachability (<code>devcompass reachability</code>), and pre-install/CVE/provenance/license security in one CLI, MCP server, or SARIF CI gate. See{" "}
          <Link href="/features#limitations" className="link-underline font-semibold text-primary">Limitations</Link>.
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
