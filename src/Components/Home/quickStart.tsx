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
          <p className="text-sm font-semibold text-foreground">1. Zero-config scan — no install</p>
          <CodeBlock
            lines={[
              "npx devcompass discover",
              "npx devcompass scan",
              "npx devcompass analyze --incremental",
              "npx devcompass check express --inspect-source",
              "npx devcompass reachability",
              "npx devcompass unused",
              "npx devcompass doctor",
            ]}
          />
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">2. Pin it, sync advisories &amp; configure agents/CI</p>
          <CodeBlock
            lines={[
              "npm install --save-dev devcompass",
              "npx devcompass cve sync",
              "npx devcompass setup cursor --yes",
              "npx devcompass setup ci --yes",
              "npx devcompass release bundle -o devcompass-evidence.json",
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
