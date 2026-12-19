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
    "Complete 30-command CLI reference for DevCompass: scan, discover, analyze, check (pre-install), container (docker), polyglot (lang), reachability (reach), unused (deadcode), why, baseline, cve, monitor, protect, policy, team, release, doctor, setup, mcp, fix, backup, graph, snapshot, compare, history, timeline, ai, llm, config, and clean.",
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
