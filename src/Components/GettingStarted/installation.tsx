import React from "react";
import CodeBlock from "@/Components/UI/CodeBlock";

export default function Installation() {
  return (
    <section id="installation" className="scroll-mt-20">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">Installation</h2>
      <p className="mt-2 text-muted-foreground">
        Requires Node.js <code>20.19+</code> or <code>22.12+</code> (<code>24</code> supported)
        for built-in <code>require(esm)</code>. Three ways to run DevCompass across{" "}
        <code>npm</code>, <code>pnpm</code>, <code>yarn</code>, and <code>bun</code> projects:
      </p>

      <div className="mt-6">
        <CodeBlock
          lines={[
            "# Try it — no install",
            "npx devcompass analyze",
            "",
            "# Pin it for your team and CI",
            "npm install --save-dev devcompass",
            "",
            "# Global installation (optional)",
            "npm install -g devcompass",
          ]}
        />
      </div>
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
        For CI in particular, a pinned <code>devDependency</code> or the official GitHub Action (
        <code>uses: AjayBThorat-20/devcompass@v6.0.0</code>) ensures every run uses a predictable
        version.
      </p>
    </section>
  );
}
