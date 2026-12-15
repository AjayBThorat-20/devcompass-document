import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import CodeBlock from "@/Components/UI/CodeBlock";

export default function QuickStart() {
  return (
    <div id="quickstart" className="container-custom section scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground max-w-2xl">
        Try it, then pin it, done.
      </h2>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">1. Try it — no install</p>
          <CodeBlock
            lines={[
              "npx devcompass analyze",
              "npx devcompass analyze --incremental",
              "npx devcompass polyglot",
              "npx devcompass container",
              "npx devcompass check express --inspect-source",
              "npx devcompass reachability",
              "npx devcompass unused",
            ]}
          />
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">2. Pin it for your team, CI &amp; AI agents</p>
          <CodeBlock
            lines={[
              "npm install --save-dev devcompass",
              "npx devcompass mcp --print-config",
            ]}
          />
        </div>
      </div>

      <div className="mt-8">
        <Link
          href="/getting-started"
          className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Full installation & setup guide
          <FaArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
