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
    "Zero-config repository scanning (`scan` / `discover`), direct GitHub Advisory DB sync (`cve sync`), multi-language ecosystem & RPM/APK/DPKG container security, pre-install vetting (`check` / `protect`), hardened 9-tool stdio MCP server & guided `setup`, JS/TS + Python/Go AST reachability & CycloneDX VEX, `monitor` drift alerts, org `policy` floors, `team` posture dashboard, and `release` evidence replay.",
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
