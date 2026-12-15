import { FeatureGroups, Limitations } from "@/Components/Features/page";
import DocsShell from "@/Components/Layout/DocsShell";
import { featureGroups } from "@/constants/features";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  ...featureGroups.map((group) => ({ id: group.id, label: group.title })),
  { id: "limitations", label: "Limitations" },
];

export const metadata = pageMetadata({
  title: "Features",
  description:
    "Multi-language ecosystem security (Python, Go, Rust, Java + custom adapters), container & OS package security (`devcompass container`), pre-install package screening, 9-tool stdio MCP server, OSV/KEV/EPSS CVE scanning, AST vulnerability reachability & CycloneDX VEX, incremental scanning & per-file AST caching, DSSE provenance & source malware detection, SPDX license gates, complete unused-code analysis (knip + oxc-parser AST), SARIF/SBOM exports, and verified auto-fix across npm, pnpm, yarn, and bun.",
  path: "/features",
});

export default function Page() {
  return (
    <DocsShell
      path="/features"
      title="Features"
      description="Everything DevCompass checks, generates, and fixes — organized by area."
      toc={toc}
    >
      <FeatureGroups />
      <Limitations />
    </DocsShell>
  );
}
