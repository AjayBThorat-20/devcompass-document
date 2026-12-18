import React from "react";
import CodeBlock from "@/Components/UI/CodeBlock";
import { globalFiles, projectFiles, sampleProjectConfigLines, FileLocation } from "@/constants/config";

function FileTable({ files }: { files: FileLocation[] }) {
  return (
    <div className="panel divide-y divide-border">
      {files.map((file) => (
        <div key={file.path} className="list-row px-4 md:px-6">
          <code className="font-mono text-sm text-primary break-all">{file.path}</code>
          <span className="text-sm text-muted-foreground ml-auto text-right">{file.description}</span>
        </div>
      ))}
    </div>
  );
}

export default function Configuration() {
  return (
    <>
      <section id="project-config" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Project Config (devcompass.config.json)</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Save project-level CI defaults, strict license policy &amp; reachability / completeness flags (<code>reachableOnly</code>, <code>allowIncomplete</code>),
          per-check toggles (like opt-in <code>checks.container</code>, <code>checks.polyglot</code>, <code>checks[&quot;unused-code&quot;]</code>, or <code>ecosystem</code>),
          <code>cache</code> incremental/TTL defaults (<code>incremental</code>, <code>ttlSeconds</code>),
          and documented <code>ignore</code> suppressions (with required <code>reason</code> and optional
          ISO <code>expires</code> date) inside <code>devcompass.config.json</code>. Pair it with{" "}
          <code>devcompass baseline save</code> (<code>.devcompass-baseline.json</code>) to gate
          only on newly introduced findings.
        </p>
        <div className="mt-6">
          <CodeBlock lines={sampleProjectConfigLines} />
        </div>
      </section>

      <section id="file-locations" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">File Locations</h2>
        <p className="mt-2 text-muted-foreground">Everything lives locally — override `~/.devcompass/` with <code>DEVCOMPASS_HOME</code>.</p>

        <div className="mt-6 space-y-8">
          <div>
            <p className="text-sm font-semibold text-foreground mb-3">Global — ~/.devcompass/</p>
            <FileTable files={globalFiles} />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground mb-3">Per-project</p>
            <FileTable files={projectFiles} />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              <code>devcompass analyze</code> never writes files into your scanned project directory —
              cache entries go to <code>~/.devcompass/cache/</code>. Generating dashboards with{" "}
              <code>graph</code> creates <code className="font-mono text-foreground">.devcompass/</code>{" "}
              (add it and <code className="font-mono text-foreground">.devcompass-backups/</code> to{" "}
              <code>.gitignore</code>). Commit{" "}
              <code className="font-mono text-foreground">devcompass.config.json</code> and{" "}
              <code className="font-mono text-foreground">.devcompass-baseline.json</code> with your
              repository.
            </p>
          </div>
        </div>
      </section>

      <section id="cli" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">The config Command &amp; Env Vars</h2>
        <p className="mt-2 text-muted-foreground">
          Environment variables (<code>GITHUB_TOKEN</code>, <code>GH_TOKEN</code>,{" "}
          <code>NVD_API_KEY</code>, <code>OPENAI_API_KEY</code>, <code>ANTHROPIC_API_KEY</code>,{" "}
          <code>GEMINI_API_KEY</code>) always take precedence over local SQLite storage in CI. For AI
          coding agents, generate MCP setup JSON with <code>devcompass mcp --print-config</code>.
        </p>
        <div className="mt-6">
          <CodeBlock
            lines={[
              "# Set GitHub token (for opt-in --ecosystem checks)",
              "devcompass config --github-token YOUR_TOKEN",
              "",
              "# Show current configuration",
              "devcompass config --show",
              "",
              "# Remove stored GitHub token",
              "devcompass config --remove-github-token",
            ]}
          />
        </div>
      </section>
    </>
  );
}
