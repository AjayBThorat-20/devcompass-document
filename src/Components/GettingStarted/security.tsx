import React from "react";
import Link from "next/link";
import CodeBlock from "@/Components/UI/CodeBlock";

export default function Security() {
  return (
    <section id="security" className="scroll-mt-20">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">Configure Security Scanning</h2>
      <p className="mt-2 text-muted-foreground">
        OSV, CISA KEV, and FIRST EPSS work out of the box. NIST NVD is optional for extra CVSS vectors.
      </p>

      <div className="mt-6">
        <CodeBlock
          lines={[
            "# Sync local CC BY 4.0 GitHub Advisory DB snapshot (zero API key required)",
            "devcompass cve sync",
            "devcompass cve status",
            "",
            "# In CI or shell profiles, prefer an environment variable for optional NVD enrichment",
            "export NVD_API_KEY=your-nvd-key",
            "",
            "# Or store locally via stdin (avoids exposing secrets in shell history / argv)",
            "printf '%s' \"$NVD_API_KEY\" | devcompass cve key --set --api-key-stdin",
            "devcompass cve test",
            "",
            "# Run zero-config comprehensive security scan",
            "devcompass scan",
          ]}
        />
      </div>

      <div className="mt-6 panel p-6 border-l-4 border-l-primary">
        <p className="text-foreground leading-relaxed">
          DevCompass never needs an API key to start scanning — whole-tree OSV, CISA KEV, and FIRST
          EPSS are free with zero sign-up. See the{" "}
          <Link href="/features#security" className="link-underline font-semibold text-primary">
            Security, Supply-Chain &amp; Exploit Detection
          </Link>{" "}
          section for how these sources combine.
        </p>
      </div>
    </section>
  );
}
