import React from "react";
import { dataFiles } from "@/constants/config";

// Internal data/*.json files that drive fix classification and heuristics.
// These aren't user-facing settings (nothing here is meant to be hand-
// edited by someone just running the CLI), so they live here on the
// contributor-facing Architecture page rather than on Configuration.
export default function InternalDataFiles() {
  return (
    <section id="internal-data-files" className="scroll-mt-20">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">Internal Data Files</h2>
      <p className="mt-2 text-muted-foreground">
        Static <code>data/*.json</code> files bundled with the CLI itself — not user
        configuration, and not something <code>devcompass</code> writes to your project. They
        drive fix categorization, priority ranking, and a few built-in heuristics.
      </p>

      <div className="mt-6 panel divide-y divide-border">
        {dataFiles.map((file) => (
          <div key={file.path} className="list-row px-4 md:px-6">
            <code className="font-mono text-sm text-primary break-all">{file.path}</code>
            <span className="text-sm text-muted-foreground ml-auto text-right">{file.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
