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
    "How DevCompass compares to knip: DevCompass's unused-dependency check is a lighter heuristic built for a quick health snapshot; knip is a dedicated, far more thorough unused-code and dependency finder.",
  path: "/vs-knip",
});

export default function Page() {
  return (
    <DocsShell
      path="/vs-knip"
      title="DevCompass vs knip"
      description="DevCompass's unused-dependency check is a heuristic, not a replacement for a dedicated tool."
      toc={toc}
    >
      <section id="overview" className="scroll-mt-20">
        <div className="panel p-6 border-l-4 border-l-primary">
          <p className="text-foreground leading-relaxed">
            <a href="https://knip.dev" className="link-underline text-primary" target="_blank" rel="noopener noreferrer">knip</a>{" "}
            is a dedicated tool for finding unused files, exports, and dependencies in JS/TS
            projects, and it&apos;s thorough about it. DevCompass&apos;s unused-dependency check
            is one signal among several (alongside vulnerabilities, licenses, and outdated
            packages) and is intentionally lighter-weight — it flags dependencies that look
            unused based on a static-import scan, not a full analysis of your module graph.
          </p>
        </div>
      </section>

      <section id="what-it-does-better" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">What knip does better</h2>
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Far more thorough analysis</strong> — unused files, unused exports, unused types, and unused dependencies, with awareness of monorepos, plugins, and framework-specific conventions.</li>
          <li><strong className="text-foreground">Fewer false positives</strong> — purpose-built to handle dynamic imports, config-referenced files, and other edge cases a simple import scan misses.</li>
          <li><strong className="text-foreground">Configurable</strong> — plugins and rules for specific frameworks/tools, and fine-grained control over what counts as &ldquo;used.&rdquo;</li>
        </ul>
      </section>

      <section id="when-devcompass" className="scroll-mt-20 mt-10">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">When to use DevCompass</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          If unused-dependency cleanup is the actual goal, run knip directly — it will do a
          better, more configurable job of it. Use DevCompass&apos;s unused-dependency flag as
          one input into a broader health check (alongside vulnerabilities, licenses, and
          outdated packages) rather than as your primary tool for that specific job, and always
          verify what it flags before removing anything — see{" "}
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
