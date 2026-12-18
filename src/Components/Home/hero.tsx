import Link from "next/link";
import Badge from "@/Components/UI/Badge";
import CopyCommand from "@/Components/UI/CopyCommand";

// Fetched at build time from the npm registry so this badge can't drift out
// of sync with what `npm install -g devcompass` actually installs — the
// hardcoded fallback only matters if the registry is unreachable at build
// time, and is intentionally not kept manually up to date.
const FALLBACK_VERSION = "6.0.2";

async function getLatestVersion(): Promise<string> {
  try {
    const res = await fetch("https://registry.npmjs.org/devcompass/latest");
    if (!res.ok) return FALLBACK_VERSION;
    const data = await res.json();
    return typeof data.version === "string" ? data.version : FALLBACK_VERSION;
  } catch {
    return FALLBACK_VERSION;
  }
}

// Illustrative example of `devcompass analyze` output, built to match the
// tool's real output format (health score + top issues) rather than any
// one real scan — labeled clearly as an example below, since we don't yet
// have a published benchmark to show instead. Rendered as plain
// preformatted text (not CodeBlock, which prefixes every line with "$ "
// for shell commands — this is a command followed by its output, not a
// list of commands).
const exampleOutputLines = [
  { text: "$ devcompass analyze", dim: false },
  { text: "", dim: false },
  { text: "  Health Score: 5.9 / 10  (Fair)", dim: false },
  { text: "", dim: false },
  { text: "  Top Issues", dim: true },
  { text: "  1. [HIGH]   axios@0.21.1 — known vulnerability [prod | direct], fix available", dim: false },
  { text: "  2. [MEDIUM] lodash@4.17.15 — outdated, newer version available", dim: false },
  { text: "  3. [LOW]    moment — looks unused (heuristic, verify before removing)", dim: false },
  { text: "", dim: false },
  { text: "  14 dependencies checked · 3 issues found", dim: true },
  { text: "  Run `devcompass analyze --deep` for the full report", dim: true },
];

export default async function Hero() {
  const version = await getLatestVersion();

  return (
    <div className="container-custom pt-8 md:pt-12 pb-16 md:pb-20">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <Badge dot className="mx-auto w-fit">
          v{version} · Open Source
        </Badge>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
          <span aria-hidden className="mr-2">🧭</span>
          Know what&apos;s risky in your code &amp; dependencies
        </h1>

        <p className="text-lg md:text-xl text-foreground/90 leading-relaxed">
          Screen candidate packages before install, audit Dockerfiles &amp; container images, scan
          Python, Go, Rust &amp; Java ecosystems, prove which CVEs your source code actually calls,
          serve 9 tools over MCP to AI coding agents, or audit npm, pnpm, yarn, and bun trees for
          OSV CVEs, CISA KEV &amp; EPSS exploit risk, supply-chain hooks, licenses, and dead code
          — with SARIF/CycloneDX VEX exports and test-verified rollback fixes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <CopyCommand command="npx devcompass analyze" />
          <Link href="/getting-started" className="btn-secondary px-6 py-3">
            Get started
          </Link>
        </div>
      </div>

      {/* Demo GIF, directly below the hero copy. */}
      <div className="mt-12 max-w-4xl mx-auto overflow-hidden rounded-2xl border border-border bg-muted/40">
        {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF, next/image would strip the animation */}
        <img
          src="/gifs/demo-overview.gif"
          alt="DevCompass CLI walking through an analyze, fix, and graph run"
          className="w-full"
        />
      </div>

      {/* Proof, not feature-count stats: a labeled example of the actual
          output format, since we don't have real measured numbers yet. */}
      <div className="mt-10 max-w-2xl mx-auto space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground text-center">
          Example output — illustrative, not a real scan
        </p>
        <pre className="overflow-x-auto rounded-2xl border border-border bg-muted/40 px-5 py-4 font-mono text-sm leading-relaxed text-left">
          <code>
            {exampleOutputLines.map((line, i) => (
              <div key={i} className={line.dim ? "text-muted-foreground" : "text-foreground"}>
                {line.text === "" ? <>&nbsp;</> : line.text}
              </div>
            ))}
          </code>
        </pre>
        <p className="text-xs text-muted-foreground text-center">
          Real numbers (project, dependency count, scan time) will be published here once
          they&apos;re measured against real projects.
        </p>
      </div>
    </div>
  );
}
