Documentation site for [DevCompass](https://www.npmjs.com/package/devcompass) (`v7.0.0`) — an open-source 30-command CLI, hardened stdio MCP server, GitHub Action, and Node.js API for zero-config repository scanning, local GitHub Advisory DB sync, multi-language dependency security, container (`APK`/`DPKG`/`RPM`) auditing, pre-install vetting & guarded installs, JS/TS + Python/Go reachability, dead-code analysis, drift monitoring, org policy floors, self-hosted team posture, and tamper-evident evidence replay.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Structure

- `src/app/` — routes: `/`, `/getting-started`, `/features`, `/cli-reference`, `/how-it-works`, `/ci-guide`, `/configuration`, `/architecture`, `/vs-npm-audit`, `/vs-dependabot`, `/vs-osv-scanner`, `/vs-socket`, `/vs-snyk`, `/vs-knip`, `/troubleshooting`, `/changelog`, `/faq`
- `src/Components/` — route section components (`Home`, `GettingStarted`, `Features`, `CliReference`, `Configuration`, `Architecture`, `Faq`), plus shared `UI/`, `Layout/`, `Header/`, `Footer/`, `Buttons/`
- `src/constants/` — v7.0.0 doc content as data (`nav.ts`, `docsNav.ts`, `features.ts`, `commands.ts`, `architecture.ts`, `faq.ts`, `config.ts`), barrel-exported from `page.ts`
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
