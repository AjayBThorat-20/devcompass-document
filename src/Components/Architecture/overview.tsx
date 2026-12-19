import React from "react";
import Link from "next/link";
import { FlowChain, FlowSplit } from "@/Components/UI/FlowDiagram";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">System Overview</h2>
      <p className="mt-2 text-muted-foreground">
        How a run of the CLI moves through the codebase, from the executable to the shared engine.
      </p>

      <div className="mt-6 space-y-0">
        <FlowChain
          nodes={[
            {
              label: "bin/devcompass.js",
              meta: "entry point",
              description: "Registers all 30 commands across 29 CLI modules (bare execution runs zero-config ScanPlan; `require('devcompass')` exposes programmatic APIs via src/index.js + types/index.d.ts).",
            },
            {
              label: "CLI commands",
              meta: "src/cli/commands/*.cmd.js",
              description: "Thin commander.js wiring — lazily requires the matching feature inside .action() with async error, `--*-stdin` secret resolution, and exitCode handling.",
            },
            {
              label: "Feature modules",
              meta: "src/features/<name>/",
              description: "One directory per feature: analyze, container, doctor, ecosystems, monitor, preinstall, protect, reachability, release, setup, team, unused, mcp, fix, cve (incl. github-advisory.provider), history, graph, ai, config, backup, clean, security, quality, alerts.",
            },
          ]}
        />
        <FlowSplit
          nodes={[
            {
              label: "core/",
              meta: "the engine",
              description: "Zero-config discovery & ScanPlan, multi-lockfile & workspace graphs, why path tracer, project-config + org-policy hierarchy, tri-state scan-options, baseline diffing, policy-gate evaluator, Issue normalization, and HealthCalculator.",
            },
            {
              label: "shared/",
              meta: "the infrastructure",
              description: "Built-in fetch http-client, content-addressed oxc-parser AST cache (ast-cache.js), LRU/disk registry cache, backup/rollback allowlists, `0700`/`0600` home & read-secret stdin helpers, cross-spawn run-npm, and WAL + batch transaction SQLite helpers.",
            },
          ]}
        />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        A <code className="font-mono text-foreground">.cmd.js</code> file only ever imports its own feature&apos;s entrypoint —
        never another feature&apos;s internals directly. Where state actually lives on disk (four global SQLite databases plus
        per-project cache/backup files) is covered on the{" "}
        <Link href="/configuration#file-locations" className="text-foreground underline underline-offset-2 hover:text-primary">
          Configuration
        </Link>{" "}
        page.
      </p>
    </section>
  );
}
