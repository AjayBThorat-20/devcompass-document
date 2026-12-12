import { Overview, AnalyzePipeline, CliCommandFlow, DashboardFlow, TestingCoverage, InternalDataFiles } from "@/Components/Architecture/page";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "overview", label: "System Overview" },
  { id: "analyze-pipeline", label: "The analyze Pipeline" },
  { id: "cli-commands", label: "CLI Command Pattern" },
  { id: "dashboard", label: "Dashboard Generation" },
  { id: "testing", label: "Testing & Coverage" },
  { id: "internal-data-files", label: "Internal Data Files" },
];

export const metadata = pageMetadata({
  title: "Architecture",
  description:
    "How DevCompass is put together: the analyze pipeline, the CLI command dispatch pattern, how the dependency-graph dashboard is generated, and the internal data/ files — for contributors extending the CLI.",
  path: "/architecture",
});

export default function Page() {
  return (
    <DocsShell
      path="/architecture"
      title="Architecture"
      description="Flow charts for contributors: how a command moves through the codebase, from bin/devcompass.js down to the shared engine."
      toc={toc}
    >
      <Overview />
      <AnalyzePipeline />
      <CliCommandFlow />
      <DashboardFlow />
      <TestingCoverage />
      <InternalDataFiles />
    </DocsShell>
  );
}
