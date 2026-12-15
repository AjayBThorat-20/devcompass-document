Documentation site for [DevCompass](https://www.npmjs.com/package/devcompass) (`v6.0.0`) — an open-source CLI, stdio MCP server, GitHub Action, and Node.js API for multi-language dependency security (Python, Go, Rust, Java + custom adapters), container & OS package security, pre-install vetting, AST vulnerability reachability, complete unused-code analysis, incremental scanning, and JS/TS dependency security — built with Next.js (App Router), Tailwind CSS, and Redux Toolkit.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Structure

- `src/app/` — routes: `/`, `/getting-started`, `/features`, `/cli-reference`, `/how-it-works`, `/ci-guide`, `/configuration`, `/architecture`, `/vs-npm-audit`, `/vs-dependabot`, `/vs-osv-scanner`, `/vs-socket`, `/vs-snyk`, `/vs-knip`, `/troubleshooting`, `/changelog`, `/faq`
- `src/Components/` — route section components (`Home`, `GettingStarted`, `Features`, `CliReference`, `Configuration`, `Architecture`, `Faq`), plus shared `UI/`, `Layout/`, `Header/`, `Footer/`, `Buttons/`
- `src/constants/` — v6.0.0 doc content as data (`nav.ts`, `docsNav.ts`, `features.ts`, `commands.ts`, `architecture.ts`, `faq.ts`, `config.ts`), barrel-exported from `page.ts`
- `src/store/` — Redux slice for theme + nav menu state
- `src/hooks/` — `useScrollReveal`, `useMagnetic`

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run test    # run jest unit tests
npm run lint    # eslint
```
# devcompass-document
