import React from "react";

export default function TestingCoverage() {
  return (
    <section id="testing" className="scroll-mt-20">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">Testing, Lint &amp; Coverage</h2>
      <p className="mt-2 text-muted-foreground leading-relaxed">
        <code className="font-mono text-foreground">npm test</code> runs all <code>493</code> unit
        tests across <code>32</code> suites via Node&apos;s built-in test runner.{" "}
        <code className="font-mono text-foreground">npm run test:coverage</code> runs the same suite
        under{" "}
        <a href="https://github.com/bcoe/c8" target="_blank" rel="noopener noreferrer" className="link-underline text-primary">
          c8
        </a>{" "}
        with an <strong>85%</strong> line-coverage gate enforced in CI (currently{" "}
        <strong>88.13%</strong> line coverage).{" "}
        <code className="font-mono text-foreground">npm run lint</code> runs zero-dependency syntax,
        JSON, LF, and safety checks via <code className="font-mono text-foreground">scripts/lint.js</code> (288 JS, 10 JSON),{" "}
        <code className="font-mono text-foreground">npm run docs:check</code> verifies synced README metrics &amp; exit codes,{" "}
        <code className="font-mono text-foreground">npm run test:aggressive</code> executes{" "}
        <code>26</code> fuzzing, policy-gate, container, polyglot, SARIF/SBOM, traversal, and 20x parallel SQLite stress checks,{" "}
        <code className="font-mono text-foreground">npm run benchmark</code> runs reproducible
        2,000-node offline lockfile (21.39 ms), 400-package Python/Rust/Go parser (5.81 ms), policy, SBOM, batch SQLite, AST cache, incremental scan (548.09 → 21.06 ms), and streaming container tarball (9.84 ms) benchmarks, and{" "}
        <code className="font-mono text-foreground">npm run test:integration</code> drives full CLI
        fixture scenarios with isolated temporary <code className="font-mono text-foreground">DEVCOMPASS_HOME</code> storage.
      </p>
    </section>
  );
}
