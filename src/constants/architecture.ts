import {
  FaFileAlt,
  FaProjectDiagram,
  FaTasks,
  FaCompressArrowsAlt,
  FaHeartbeat,
  FaSave,
  FaHistory,
  FaFlagCheckered,
} from "react-icons/fa";
import { IconType } from "react-icons";

export interface PipelineStep {
  icon: IconType;
  title: string;
  meta: string;
  description: string;
  collectors?: string[];
}

export const analyzePipelineSteps: PipelineStep[] = [
  {
    icon: FaFileAlt,
    title: "Load project config & package.json",
    meta: "core/config/project-config.js + shared/utils/file-cache.js",
    description:
      "Reads package.json via mtime-cached reads and validates optional devcompass.config.json (failOn, strict policy license settings, check toggles, expiring ignore rules).",
  },
  {
    icon: FaProjectDiagram,
    title: "Build multi-lockfile & workspace dependency graph",
    meta: "core/graph/index.js + core/services/incremental-cache.js",
    description:
      "Parses package-lock.json (v2/v3), pnpm-lock.yaml (v5–v9), yarn.lock (Classic & Berry), and bun.lock alongside workspace manifests without external CLIs, reusing dehydrated graph caches on matching --incremental lockfile signatures.",
  },
  {
    icon: FaTasks,
    title: "Run enabled collectors concurrently",
    meta: "core/services/incremental-cache.js + features/analyze/collectors/index.js",
    description:
      "Dispatches 12 registered collectors returning normalized CollectorResult status objects, obeying --offline (`security-local`, `unused`, opt-in `unused-code`, local `container` configs/tarballs, plus offline lockfile license gates), --incremental / --cache-ttl collector reuse & OSV lockfile package diffing (`targetPackages`, excluding non-reusable `container`/`polyglot` and preserving original expiry timestamps), and config check toggles. Failed collectors mark results incomplete rather than silently clean; Polyglot (--polyglot), Container (--container), Ecosystem/Predictive (--ecosystem), and Unused Code (--unused-code) remain opt-in (with pure non-JS repos auto-falling back to `analyzeEcosystems()`).",
    collectors: ["CVE (OSV+Audit+KEV+EPSS)", "License", "Quality", "Security Local", "Security Registry", "Outdated", "Unused", "Container**", "Polyglot**", "Unused Code**", "Ecosystem*", "Predictive*"],
  },
  {
    icon: FaCompressArrowsAlt,
    title: "Merge, enrich graph/reachability & apply ignores",
    meta: "core/services/issue-collector.js + issue-context.js + features/reachability/",
    description:
      "Deduplicates multi-source findings into Issue[] with stable ruleId/confidence/advisoryIds, applies ignore rules, tags direct/devOnly/buildOnly/optional/unused scope + via chains + overrides (preserving metadata.kind for container & ecosystem isolation), and enriches CVEs via oxc-parser AST source import & vulnerable-function reachability across tsconfig/jsconfig `@/*` aliases and Next.js App/Pages Router entries.",
  },
  {
    icon: FaHeartbeat,
    title: "Score with asymptotic category caps",
    meta: "core/services/health-calculator.js — HealthCalculator.calculate()",
    description:
      "Starts at 10.0, applies severity-only weights (CRITICAL 3.0, HIGH 2.0, MEDIUM 1.2, LOW 0.3) against per-category exponential caps (security 5, license 1.5, quality 1.5, outdated 1.5, unused 0.5), and caps HIGH at 5.9 and CRITICAL/KEV at 3.9.",
  },
  {
    icon: FaSave,
    title: "Cache & render output format",
    meta: "shared/utils/ast-cache.js + analysis-cache.js + renderers/",
    description:
      "Writes analysis, incremental state, and per-file oxc-parser AST caches strictly under ~/.devcompass/cache/ (skipped on --no-cache). Renders console, json (schemaVersion: 1), sarif, markdown, cyclonedx/sbom, or spdx.",
  },
  {
    icon: FaHistory,
    title: "Persist local snapshot",
    meta: "core/services/snapshot-manager.js → features/history/",
    description:
      "Unless --no-history or silent — saves to ~/.devcompass/history.db for history, compare, and timeline tracking.",
  },
  {
    icon: FaFlagCheckered,
    title: "Evaluate policy gate & exit code",
    meta: "core/services/policy-gate.js — --fail-on / --fail-on-license / --baseline / --ci",
    description:
      "Evaluates severity/KEV thresholds and recursive SPDX AND/OR/WITH license policies (including --fail-on-unknown-license / --fail-on-invalid-license), filters optional .devcompass-baseline.json entries, and sets process.exitCode: 0, 1, 2, or 3.",
  },
];
