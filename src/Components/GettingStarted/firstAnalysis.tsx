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
            "# Inspect detected ecosystems, containers, conflicts & ScanPlan read-only",
            "devcompass discover",
            "",
            "# Run zero-configuration comprehensive security, reachability, container & polyglot scan",
            "devcompass scan",
            "",
            "# Diagnose local Node/PM tooling, parsers, advisory index & 0700/0600 storage",
            "devcompass doctor",
            "",
            "# Screen candidate packages BEFORE installing",
            "devcompass check express lodash --inspect-source --install",
            "devcompass protect run npm install express",
            "",
            "# Sync local CC BY 4.0 GitHub Advisory DB snapshot & inspect status",
            "devcompass cve sync && devcompass cve status",
            "",
            "# Top critical issues, health score & incremental warm repeat scans",
            "devcompass analyze --incremental --cache-ttl 3600",
            "",
            "# Trace whether CVEs or vulnerable exports are reached (JS/TS, Python, Go)",
            "devcompass reachability",
            "devcompass reachability pyyaml --lang python --symbol load",
            "devcompass analyze --fail-on high --reachable-only",
            "",
            "# Gate CI, monitor drift, enforce org floors & replay evidence bundles",
            "devcompass baseline save && devcompass analyze --baseline --fail-on high",
            "devcompass monitor watch . && devcompass monitor check . --fail-on-drift",
            "devcompass release bundle . --fail-on high -o evidence.json && devcompass release replay evidence.json",
            "",
            "# Guided setup for Cursor, Claude Code, Codex, VS Code & GitHub Actions",
            "devcompass setup cursor --yes",
            "devcompass setup --status",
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
