import React from "react";
import { FaCheck } from "react-icons/fa";
import IconTile from "@/Components/UI/IconTile";
import { getAccent } from "@/Components/UI/accentColor";
import { featureGroups } from "@/constants/features";

export default function FeatureGroups() {
  return (
    <>
      {featureGroups.map((group, index) => (
        <FeatureGroupSection key={group.id} group={group} index={index} />
      ))}
    </>
  );
}

function FeatureGroupSection({
  group,
  index,
}: {
  group: (typeof featureGroups)[number];
  index: number;
}) {
  const accent = getAccent(index);

  return (
    <section id={group.id} className="scroll-mt-20">
      <div className="flex items-start gap-4">
        <IconTile icon={group.icon} accent={accent} size="md" />
        <h2 className="text-xl font-bold text-foreground md:text-2xl pt-1.5">{group.title}</h2>
      </div>

      <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3">
        {group.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm text-foreground/90">
            <FaCheck className={`w-3.5 h-3.5 mt-1 flex-shrink-0 ${accent.text}`} />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {group.id === "security" && <SecurityDeepDive />}
    </section>
  );
}

// Extra detail specific to the security group: how the whole-tree multi-PM
// OSV check, npm audit pass, KEV/EPSS exploit risk, supply-chain inspection,
// and optional NVD enrichment fit together.
function SecurityDeepDive() {
  return (
    <div className="mt-8 space-y-8">
      <div className="panel p-6 space-y-4">
        <p className="text-sm font-semibold text-foreground">Detection process</p>
        <ol className="space-y-2 text-sm text-foreground/90 list-decimal list-inside">
          <li>Builds a whole-tree dependency graph from <code>package-lock.json</code>, <code>pnpm-lock.yaml</code>, <code>yarn.lock</code>, or text <code>bun.lock</code> (plus monorepo workspaces)</li>
          <li>Queries every installed package version in batched requests against the OSV database</li>
          <li>Runs <code>npm audit</code> on npm projects (HIGH/CRITICAL), scans local &amp; streaming <code>tar-stream</code> <code>.tgz</code> install-hook JS source, verifies full Sigstore TUF/Rekor DSSE provenance (SAN/OIDC issuer identity, repo match, chronological downgrades), and checks workspace dependency confusion &amp; AI slopsquatting / typosquats</li>
          <li>Enriches CVEs with CISA KEV exploited status, FIRST EPSS probabilities, and optional NIST NVD CVSS vectors</li>
          <li>Caches results locally under <code>~/.devcompass/cache/</code> for 24 hours (skip with <code>--no-cache</code>)</li>
        </ol>
      </div>

      <div className="panel p-6 border-l-4 border-l-primary">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">On performance:</strong> we don&apos;t have measured
          scan-time numbers we&apos;re confident in yet. Real timings (dependency count, cold vs.
          cached scan, against real open-source projects) will be published here once we have
          them — we&apos;d rather leave this blank than publish numbers that aren&apos;t tied to an
          actual benchmark.
        </p>
      </div>
    </div>
  );
}
