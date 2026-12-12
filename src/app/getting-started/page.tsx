import { Installation, FirstAnalysis, Security } from "@/Components/GettingStarted/page";
import DocsShell from "@/Components/Layout/DocsShell";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "installation", label: "Installation" },
  { id: "first-analysis", label: "First Analysis" },
  { id: "security", label: "Security" },
];

export const metadata = pageMetadata({
  title: "Getting Started",
  description:
    "Try DevCompass with npx, pin it as a devDependency for your team and CI, or install it globally — then run your first analysis in under a minute.",
  path: "/getting-started",
});

export default function Page() {
  return (
    <DocsShell
      path="/getting-started"
      title="Getting Started"
      description="Install DevCompass globally, run it against any Node.js project, and optionally wire up CVE severity scoring — all in a few commands."
      toc={toc}
    >
      <Installation />
      <FirstAnalysis />
      <Security />
    </DocsShell>
  );
}
