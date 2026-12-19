import fs from "node:fs";
import path from "node:path";
import { commandGroups } from "@/constants/commands";
import { featureGroups } from "@/constants/features";
import { globalFiles, projectFiles, dataFiles, healthTiers, sampleProjectConfigLines } from "@/constants/config";
import { docsNav } from "@/constants/docsNav";

describe("v7.0.0 documentation constants alignment", () => {
  it("documents all 30 DevCompass CLI commands including zero-config scan/discover/doctor/setup and platform monitor/protect/policy/team/release", () => {
    const names = commandGroups.map((cmd) => cmd.name);
    for (const expected of [
      "analyze",
      "scan",
      "discover",
      "container",
      "polyglot",
      "check",
      "reachability",
      "unused",
      "mcp",
      "why",
      "baseline",
      "cve",
      "monitor",
      "protect",
      "policy",
      "team",
      "release",
      "fix",
      "graph",
      "snapshot",
      "compare",
      "history",
      "timeline",
      "backup",
      "doctor",
      "setup",
      "ai",
      "llm",
      "config",
      "clean",
    ]) {
      expect(names).toContain(expected);
    }
    expect(names).toHaveLength(30);
  });

  it("documents 6 feature groups including reachability, policy gates, SARIF/SBOM exports, and multi-PM support", () => {
    expect(featureGroups).toHaveLength(6);
    const allText = featureGroups.flatMap((g) => g.points).join("\n");
    expect(allText).toMatch(/CISA KEV/i);
    expect(allText).toMatch(/EPSS/i);
    expect(allText).toMatch(/SARIF/i);
    expect(allText).toMatch(/CycloneDX/i);
    expect(allText).toMatch(/VEX/i);
    expect(allText).toMatch(/reachability/i);
    expect(allText).toMatch(/SPDX/i);
    expect(allText).toMatch(/pnpm-lock\.yaml/);
    expect(allText).toMatch(/bun\.lock/);
  });

  it("describes active project config, baselines, global cache, and current data/*.json files accurately", () => {
    const projectDesc = projectFiles.map((f) => `${f.path} ${f.description}`).join("\n");
    expect(projectDesc).toContain("devcompass.config.json");
    expect(projectDesc).toContain(".devcompass-baseline.json");
    expect(projectDesc).not.toMatch(/not yet implemented/i);

    const globalPaths = globalFiles.map((f) => f.path);
    expect(globalPaths).toContain("~/.devcompass/cache/");

    const dataPaths = dataFiles.map((f) => f.path);
    expect(dataPaths).toContain("data/license-risks.json");
    expect(dataPaths).toContain("data/knip-config.json");
    expect(dataPaths).toContain("data/vulnerable-symbols.json");
    expect(dataPaths).not.toContain("data/batch-categories.json");
    expect(dataPaths).not.toContain("data/priorities.json");
  });

  it("aligns healthTiers labels and bounds with HealthCalculator", () => {
    expect(healthTiers.map((t) => t.label)).toEqual([
      "Excellent",
      "Good",
      "Fair",
      "Poor",
      "Critical",
    ]);
    expect(healthTiers[1].range).toBe("7.0 – 8.9");
  });

  it("keeps public/llms.txt, config sample, and CLI commands synced to v7.0.0", () => {
    const llms = fs.readFileSync(path.join(process.cwd(), "public/llms.txt"), "utf8");
    expect(llms).toContain("v7.0.0");
    expect(llms).toContain("cve sync");
    expect(llms).toContain("`scan`");
    expect(llms).toContain("`discover`");
    expect(llms).toContain("`doctor`");
    expect(llms).toContain("`setup`");
    expect(llms).toContain("`monitor`");
    expect(llms).toContain("`protect`");
    expect(llms).toContain("`policy`");
    expect(llms).toContain("`team`");
    expect(llms).toContain("`release`");
    expect(llms).toContain("`check`");
    expect(llms).toContain("`container`");
    expect(llms).toContain("`polyglot`");
    expect(llms).toContain("`reachability`");
    expect(llms).toContain("`unused`");
    expect(llms).toContain("`mcp`");
    expect(llms).toContain("`baseline`");
    expect(llms).toContain("`why`");
    expect(llms).toContain("493");
    expect(llms).toContain("88.13%");
    expect(llms).toContain("9 tools");
    expect(docsNav.some((s) => s.href === "/ci-guide")).toBe(true);
    expect(docsNav.some((s) => s.href === "/configuration")).toBe(true);

    const analyzeCmd = commandGroups.find((c) => c.name === "analyze");
    const containerCmd = commandGroups.find((c) => c.name === "container");
    const polyglotCmd = commandGroups.find((c) => c.name === "polyglot");
    const reachCmd = commandGroups.find((c) => c.name === "reachability");
    const whyCmd = commandGroups.find((c) => c.name === "why");
    const unusedCmd = commandGroups.find((c) => c.name === "unused");
    const checkCmd = commandGroups.find((c) => c.name === "check");
    const mcpCmd = commandGroups.find((c) => c.name === "mcp");
    const fixCmd = commandGroups.find((c) => c.name === "fix");
    expect(analyzeCmd?.examples.join("\n")).toContain("--fail-on-unknown-license");
    expect(analyzeCmd?.examples.join("\n")).toContain("--fail-on-invalid-license");
    expect(analyzeCmd?.examples.join("\n")).toContain("--summary-file");
    expect(analyzeCmd?.examples.join("\n")).toContain("--unused-code");
    expect(analyzeCmd?.examples.join("\n")).toContain("--container");
    expect(analyzeCmd?.examples.join("\n")).toContain("--polyglot");
    expect(analyzeCmd?.examples.join("\n")).toContain("--reachable-only");
    expect(analyzeCmd?.examples.join("\n")).toContain("--allow-incomplete");
    expect(analyzeCmd?.examples.join("\n")).toContain("--incremental");
    expect(analyzeCmd?.examples.join("\n")).toContain("--cache-ttl");
    expect(containerCmd?.examples.join("\n")).toContain("--tarball");
    expect(containerCmd?.examples.join("\n")).toContain("--image");
    expect(polyglotCmd?.examples.join("\n")).toContain("--lang");
    expect(polyglotCmd?.examples.join("\n")).toContain("--format cyclonedx");
    expect(reachCmd?.examples.join("\n")).toContain("--fail-on-reachable");
    expect(whyCmd?.examples.join("\n")).toContain("--reach");
    expect(whyCmd?.examples.join("\n")).toContain("--lang");
    expect(unusedCmd?.examples.join("\n")).toContain("--format sarif");
    expect(unusedCmd?.examples.join("\n")).toContain("--no-cache");
    expect(unusedCmd?.examples.join("\n")).toContain("--fail-on-unused");
    expect(checkCmd?.examples.join("\n")).toContain("--install");
    expect(checkCmd?.examples.join("\n")).toContain("--inspect-source");
    expect(mcpCmd?.examples.join("\n")).toContain("--print-config");
    expect(fixCmd?.examples.join("\n")).toContain("--caret-overrides");
    expect(fixCmd?.examples.join("\n")).toContain("--allow-external-ai");

    const parsedSample = JSON.parse(sampleProjectConfigLines.join("\n"));
    expect(parsedSample.failOn.severity).toBe("high");
    expect(parsedSample.checks?.container?.enabled).toBe(true);
    expect(parsedSample.checks?.polyglot?.enabled).toBe(true);
    expect(parsedSample.checks?.["unused-code"]?.enabled).toBe(true);
    expect(parsedSample.policy).toEqual({
      failOnUnknownLicense: true,
      failOnInvalidLicense: true,
      reachableOnly: true,
      allowIncomplete: false,
    });
    expect(parsedSample.cache).toEqual({
      incremental: true,
      ttlSeconds: 3600,
    });
  });

  it("keeps architecture, how-it-works, troubleshooting, and comparison pages free of stale pre-v5.4 claims", () => {
    const cliFlow = fs.readFileSync(
      path.join(process.cwd(), "src/Components/Architecture/cliCommandFlow.tsx"),
      "utf8"
    );
    const overview = fs.readFileSync(
      path.join(process.cwd(), "src/Components/Architecture/overview.tsx"),
      "utf8"
    );
    const limitations = fs.readFileSync(
      path.join(process.cwd(), "src/Components/Features/limitations.tsx"),
      "utf8"
    );
    const howItWorks = fs.readFileSync(
      path.join(process.cwd(), "src/app/how-it-works/page.tsx"),
      "utf8"
    );
    const changelogPage = fs.readFileSync(
      path.join(process.cwd(), "src/app/changelog/page.tsx"),
      "utf8"
    );
    const vsSocket = fs.readFileSync(
      path.join(process.cwd(), "src/app/vs-socket/page.tsx"),
      "utf8"
    );

    expect(changelogPage).toContain("7.0.0");
    expect(changelogPage).toContain("6.0.2");
    expect(changelogPage).toContain("6.0.1");

    expect(cliFlow).toContain("All 30 registered commands");
    expect(overview).toContain("Registers all 30 commands");
    expect(overview).toContain("container");
    expect(overview).toContain("ecosystems");
    expect(overview).toContain("reachability");
    expect(overview).toContain("unused");
    expect(overview).toContain("monitor");
    expect(overview).toContain("release");
    expect(limitations).not.toContain("knip + JS fallback");
    expect(howItWorks).toContain("oxc-parser");
    expect(howItWorks).toContain("rpmdb.sqlite");
    expect(howItWorks).toContain("vulnerable-symbols.json");
    expect(howItWorks).toContain("function-reachable");
    expect(howItWorks).toContain("function-not-reached");
    expect(howItWorks).not.toContain("imported-not-called");
    expect(vsSocket).toContain("source-scanner.js");
  });

  it("uses offline SVG assets instead of remote Twemoji fetches in OG and icon routes", () => {
    for (const rel of [
      "src/app/apple-icon.tsx",
      "src/app/icon.tsx",
      "src/app/opengraph-image.tsx",
    ]) {
      const content = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
      expect(content).toContain("CompassMark");
      expect(content).not.toContain("🧭");
    }
  });
});
