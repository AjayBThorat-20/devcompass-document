import React from "react";
import CodeBlock from "@/Components/UI/CodeBlock";
import { healthTiers } from "@/constants/config";

export default function FirstAnalysis() {
  return (
    <section id="first-analysis" className="scroll-mt-20">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">First Analysis</h2>
      <p className="mt-2 text-muted-foreground">
        Run inside any npm, pnpm, yarn, or bun workspace — <code>analyze</code> writes nothing to
        your project directory.
      </p>

      <div className="mt-6">
        <CodeBlock
          lines={[
            "# Screen candidate packages BEFORE installing",
            "devcompass check express lodash --inspect-source --install",
            "",
            "# Top critical issues and health score",
            "devcompass analyze",
            "",
            "# Fast warm repeat scans (reuses AST/collector cache + lockfile diffing)",
            "devcompass analyze --incremental --cache-ttl 3600",
            "",
            "# Full report with direct/transitive reachability context & dead-code scan",
            "devcompass analyze --deep --unused-code",
            "",
            "# Audit Dockerfiles, Compose files & container images + OS package CVEs",
            "devcompass container",
            "devcompass analyze --container --fail-on high",
            "",
            "# Scan Python, Go, Rust & Java lockfiles (+ non-JS repos natively)",
            "devcompass polyglot",
            "devcompass analyze --polyglot --langs python,rust --fail-on high",
            "",
            "# Trace whether CVEs or vulnerable exports are actually called in source",
            "devcompass reachability",
            "devcompass analyze --fail-on high --reachable-only",
            "",
            "# Standalone dead-code scan (files, exports, functions, TS types, deps)",
            "devcompass unused",
            "",
            "# Trace why a transitive package is in your lockfile tree",
            "devcompass why qs",
            "",
            "# Gate CI on severity/KEV or save an accepted baseline first",
            "devcompass baseline save && devcompass analyze --baseline --fail-on high",
            "",
            "# Print MCP server config for Claude Code / Cursor / VS Code Copilot",
            "devcompass mcp --print-config",
            "",
            "# Generate offline D3 dependency graph",
            "devcompass graph --open",
          ]}
        />
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-foreground mb-4">
          Health score bands (asymptotic model)
        </p>
        <div className="panel p-2 md:p-4">
          {healthTiers.map((tier) => (
            <div key={tier.label} className="list-row px-2">
              <span className="text-xl flex-shrink-0" aria-hidden>{tier.icon}</span>
              <span className="font-mono text-sm text-foreground w-28 flex-shrink-0">{tier.range}</span>
              <span className="font-semibold text-foreground">{tier.label}</span>
              <span className="text-muted-foreground text-sm">— {tier.description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
