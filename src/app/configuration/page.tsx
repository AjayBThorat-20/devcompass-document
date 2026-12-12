import { Configuration } from "@/Components/Configuration/page";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "project-config", label: "Project Config" },
  { id: "file-locations", label: "File Locations" },
  { id: "cli", label: "config Command & Env" },
];

export const metadata = pageMetadata({
  title: "Configuration",
  description:
    "Configure devcompass.config.json policy & ignores, .devcompass-baseline.json, CI environment variables, and global ~/.devcompass/ storage.",
  path: "/configuration",
});

export default function Page() {
  return (
    <DocsShell
      path="/configuration"
      title="Configuration"
      description="Zero cloud state — configure project policy via devcompass.config.json and .devcompass-baseline.json, or manage local caches and tokens under ~/.devcompass/."
      toc={toc}
    >
      <Configuration />
    </DocsShell>
  );
}
