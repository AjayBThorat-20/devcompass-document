import { CliReference } from "@/Components/CliReference/page";
import DocsShell from "@/Components/Layout/DocsShell";
import { commandGroups } from "@/constants/commands";
import { pageMetadata } from "@/lib/page-metadata";

const categories = Array.from(new Set(commandGroups.map((c) => c.category)));
const toc = categories.map((category) => ({
  id: category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  label: category,
}));

export const metadata = pageMetadata({
  title: "CLI Reference",
  description:
    "Complete 21-command CLI reference for DevCompass: check (pre-install), container (docker), polyglot (lang), reachability (reach), unused (deadcode), mcp, analyze, why, baseline, cve, fix, graph, snapshot, compare, history, timeline, backup, ai, llm, config, and clean.",
  path: "/cli-reference",
});

export default function Page() {
  return (
    <DocsShell
      path="/cli-reference"
      title="CLI Reference"
      description="Every DevCompass command, grouped by what it's for."
      toc={toc}
    >
      <CliReference />
    </DocsShell>
  );
}
