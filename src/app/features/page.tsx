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
    "Vulnerability, license, unused and outdated checks for npm projects, and how each one actually works — including current limitations.",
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
