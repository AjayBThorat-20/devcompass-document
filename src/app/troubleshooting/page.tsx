import Link from "next/link";
import DocsShell from "@/Components/Layout/DocsShell";
import CodeBlock from "@/Components/UI/CodeBlock";
import { pageMetadata } from "@/lib/page-metadata";

const toc = [
  { id: "github-rate-limit", label: "GitHub Rate Limit" },
  { id: "offline", label: "Offline Use" },
  { id: "windows", label: "Windows" },
  { id: "proxies", label: "Proxies" },
  { id: "debug", label: "Debug Output" },
];

export const metadata = pageMetadata({
  title: "Troubleshooting",
  description:
    "Fixes for the most common DevCompass issues: GitHub's unauthenticated rate limit, running fully offline, Windows-specific quirks, corporate proxies, and reading DEBUG=1 output.",
  path: "/troubleshooting",
});

export default function Page() {
  return (
    <DocsShell
      path="/troubleshooting"
      title="Troubleshooting"
      description="The issues people actually hit, and how to get past them."
      toc={toc}
    >
      <section id="github-rate-limit" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">GitHub Rate Limit</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Ecosystem checks that query GitHub are capped at 60 requests/hour when unauthenticated —
          that&apos;s a GitHub-wide limit on anonymous API access, not something DevCompass
          controls. On a busy repo or in CI, you can burn through that quickly. Fix it with a
          token:
        </p>
        <div className="mt-4">
          <CodeBlock
            lines={[
              "# In CI (GitHub Actions already provides this)",
              "export GITHUB_TOKEN=ghp_xxx",
              "",
              "# Or store via stdin for local use (recommended over argv flags)",
              "printf '%s' \"$GITHUB_TOKEN\" | devcompass config --github-token-stdin",
              "devcompass config --show",
              "",
              "# Diagnose Node, lockfiles, parsers, advisory index, and 0700/0600 storage",
              "devcompass doctor --check-network",
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          A token with public-repo read access is enough — see the{" "}
          <Link href="/ci-guide#github-actions" className="link-underline text-primary font-semibold">
            CI Guide
          </Link>{" "}
          for wiring <code>GITHUB_TOKEN</code> into a pipeline.
        </p>
      </section>

      <section id="offline" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Offline Use &amp; Caching</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          OSV, NVD, CISA KEV, FIRST EPSS, `.tgz` tarball inspection (`check --inspect-source`),
          and npm registry checks require network access unless you sync local CC BY 4.0 GitHub
          Advisory DB snapshots beforehand (<code>devcompass cve sync</code>). Pass{" "}
          <code>--offline</code> to skip every remote network call cleanly and run local static
          checks (<code>security-local</code>), synced local advisories, lockfile/installed SPDX
          license gating (<code>--fail-on-license</code>), and unused-code checks — note that{" "}
          <code>--fail-on-incomplete</code> exits <code>2</code> under <code>--offline</code>{" "}
          so CI never mistakes skipped network scans for clean passes. Pass <code>--no-cache</code>{" "}
          to bypass reading and writing <code>~/.devcompass/cache/</code>, set{" "}
          <code>DEVCOMPASS_HOME=/custom/dir</code> to relocate storage, pass{" "}
          <code>--allow-root-scan</code> only if intentionally scanning <code>/</code> or{" "}
          <code>$HOME</code>, and run <code>devcompass doctor [--fix]</code> to audit local{" "}
          <code>0700</code>/<code>0600</code> permissions and native parsers.
        </p>
      </section>

      <section id="windows" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Windows</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          DevCompass requires Node.js <code>20.19+</code> or <code>22.12+</code> (<code>24</code>{" "}
          supported) and executes package-manager commands via <code>cross-spawn</code> (<code>7.1.2+</code>)
          and scans unused imports purely in JS without requiring <code>grep</code>. If{" "}
          <code>devcompass</code> isn&apos;t found after a global install, add npm&apos;s global
          prefix bin directory (<code>npm config get prefix</code>) to <code>PATH</code>. To force
          plain uncolored text in CI or logs, set <code>FORCE_COLOR=0</code> (note{" "}
          <code>chalk@4</code> ignores <code>NO_COLOR=1</code> alone when <code>COLORTERM</code> is set).
        </p>
      </section>

      <section id="proxies" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Proxies</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Behind a corporate proxy, set the standard environment variables before running any
          command that needs network access (OSV/NVD lookups, npm audit, npm registry calls):
        </p>
        <div className="mt-4">
          <CodeBlock
            lines={[
              "export HTTPS_PROXY=http://proxy.example.com:8080",
              "export HTTP_PROXY=http://proxy.example.com:8080",
              "devcompass analyze",
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          If your proxy does TLS interception, you may also need to point Node at your
          organization&apos;s CA bundle (<code>NODE_EXTRA_CA_CERTS</code>) — this is standard
          Node.js proxy/TLS configuration, not a DevCompass-specific setting.
        </p>
      </section>

      <section id="debug" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">Debug Output</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Set <code>DEBUG=1</code> before any command to get verbose diagnostic output — which
          checks ran, which network calls were made, and where a command failed. Worth doing
          before filing an issue:
        </p>
        <div className="mt-4">
          <CodeBlock lines={["DEBUG=1 devcompass analyze"]} />
        </div>
      </section>
    </DocsShell>
  );
}
