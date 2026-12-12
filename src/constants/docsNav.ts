// Sidebar navigation tree for the documentation shell (DocsShell +
// DocsSidebar). Sub-items for Features and CLI Reference are derived
// straight from their content constants so the sidebar can never drift
// out of sync with the sections that actually exist on each page.
import { commandGroups } from "./commands";
import { featureGroups } from "./features";

export interface DocsNavLink {
  label: string;
  href: string;
}

export interface DocsNavSection {
  label: string;
  href: string;
  items?: DocsNavLink[];
}

const cliCategories = Array.from(new Set(commandGroups.map((c) => c.category)));

export const docsNav: DocsNavSection[] = [
  {
    label: "Getting Started",
    href: "/getting-started",
    items: [
      { label: "Installation", href: "/getting-started#installation" },
      { label: "First Analysis", href: "/getting-started#first-analysis" },
      { label: "Security", href: "/getting-started#security" },
    ],
  },
  {
    label: "Features",
    href: "/features",
    items: [
      ...featureGroups.map((group) => ({
        label: group.title,
        href: `/features#${group.id}`,
      })),
      { label: "Limitations", href: "/features#limitations" },
    ],
  },
  {
    label: "CLI Reference",
    href: "/cli-reference",
    items: cliCategories.map((category) => ({
      label: category,
      href: `/cli-reference#${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    })),
  },
  {
    label: "How It Works",
    href: "/how-it-works",
    items: [
      { label: "Checks & Data Sources", href: "/how-it-works#checks" },
      { label: "Health Score Formula", href: "/how-it-works#health-score" },
      { label: "Fix Risk Levels", href: "/how-it-works#risk-levels" },
      { label: "What Data Goes Where", href: "/how-it-works#data" },
    ],
  },
  {
    label: "CI Guide",
    href: "/ci-guide",
    items: [
      { label: "GitHub Action", href: "/ci-guide#github-action" },
      { label: "GitHub Actions CLI", href: "/ci-guide#github-actions" },
      { label: "GitLab CI", href: "/ci-guide#gitlab-ci" },
      { label: "Exit Codes", href: "/ci-guide#exit-codes" },
      { label: "Storing Results", href: "/ci-guide#storing-results" },
    ],
  },
  {
    label: "Configuration",
    href: "/configuration",
    items: [
      { label: "Project Config", href: "/configuration#project-config" },
      { label: "File Locations", href: "/configuration#file-locations" },
      { label: "The config Command", href: "/configuration#cli" },
    ],
  },
  {
    label: "Architecture",
    href: "/architecture",
    items: [
      { label: "System Overview", href: "/architecture#overview" },
      { label: "The analyze Pipeline", href: "/architecture#analyze-pipeline" },
      { label: "CLI Command Pattern", href: "/architecture#cli-commands" },
      { label: "Dashboard Generation", href: "/architecture#dashboard" },
      { label: "Testing & Coverage", href: "/architecture#testing" },
      { label: "Internal Data Files", href: "/architecture#internal-data-files" },
    ],
  },
  {
    label: "vs npm audit",
    href: "/vs-npm-audit",
    items: [
      { label: "What npm audit does", href: "/vs-npm-audit#what-npm-audit-does" },
      { label: "What DevCompass adds", href: "/vs-npm-audit#what-devcompass-adds" },
    ],
  },
  {
    label: "vs Dependabot",
    href: "/vs-dependabot",
    items: [
      { label: "What Dependabot does", href: "/vs-dependabot#what-dependabot-does" },
      { label: "What DevCompass adds", href: "/vs-dependabot#what-devcompass-adds" },
    ],
  },
  {
    label: "vs osv-scanner",
    href: "/vs-osv-scanner",
    items: [
      { label: "What osv-scanner does better", href: "/vs-osv-scanner#what-it-does-better" },
      { label: "When to use DevCompass", href: "/vs-osv-scanner#when-devcompass" },
    ],
  },
  {
    label: "vs Socket",
    href: "/vs-socket",
    items: [
      { label: "What Socket does better", href: "/vs-socket#what-it-does-better" },
      { label: "When to use DevCompass", href: "/vs-socket#when-devcompass" },
    ],
  },
  {
    label: "vs Snyk",
    href: "/vs-snyk",
    items: [
      { label: "What Snyk does better", href: "/vs-snyk#what-it-does-better" },
      { label: "When to use DevCompass", href: "/vs-snyk#when-devcompass" },
    ],
  },
  {
    label: "vs knip",
    href: "/vs-knip",
    items: [
      { label: "What knip does better", href: "/vs-knip#what-it-does-better" },
      { label: "When to use DevCompass", href: "/vs-knip#when-devcompass" },
    ],
  },
  {
    label: "Troubleshooting",
    href: "/troubleshooting",
    items: [
      { label: "GitHub Rate Limit", href: "/troubleshooting#github-rate-limit" },
      { label: "Offline Use", href: "/troubleshooting#offline" },
      { label: "Windows", href: "/troubleshooting#windows" },
      { label: "Proxies", href: "/troubleshooting#proxies" },
      { label: "Debug Output", href: "/troubleshooting#debug" },
    ],
  },
  {
    label: "Changelog",
    href: "/changelog",
  },
  {
    label: "FAQ",
    href: "/faq",
  },
];
