# Darkphoton IT — contributor and agent guide

Inspect the current files and Git status before editing, preserve existing work,
and do not assume Git can recover uncommitted changes. Keep changes focused; do
not modify generated `dist/`, `node_modules/` or `test-results/` as source.

## What this project is

A static React 18 + TypeScript + Vite company site, with React Router client-side
routing. `src/main.tsx` mounts the app; `src/App.tsx` owns routes, pages and
navigation; `src/config/site.ts` holds service data and the public email;
`src/styles.css` and `src/components/Icon.tsx` provide local styling and icons.
There is no application API, database, runtime configuration, analytics or
contact form. Email links open the visitor's mail client. Read
`README.md` and `docs/architecture.md` at the project root for
the current behavior and deployment boundaries.

## Safety and privacy

- Never print, commit, hardcode or publish credentials or private configuration;
  `.envrc` is local and may contain secrets. Do not copy it into images or docs.
- Treat browser-delivered assets and Vite client environment variables as
  public. Ignore rules are not secret scanners and do not protect Git history.
- Do not push images, deploy, upgrade, delete or otherwise mutate AWS,
  Kubernetes, Helm or other remote resources without explicit approval for the
  specific operation. Examples in the README are not authorization.
- Preserve the static, self-contained privacy model unless a change is
  explicitly requested. External requests, APIs, trackers, fonts or contact
  collection would change both the privacy model and Nginx's CSP.
- Changes to the chart, ingress, security context or Nginx policy can affect
  live service availability or exposure; review their effects and report any
  deployment or migration implications. Never claim a local test validates
  remote infrastructure.

## Working conventions

- Use Node >=22.12; the documented development and container baseline is Node
  24. Install from the lockfile with `npm ci` when dependencies are needed.
  Keep `package.json` and `package-lock.json` consistent when changing packages.
- Preserve existing routes, legacy redirects, `mailto:` behavior, responsive
  layouts and accessibility unless the task explicitly changes them. Consider
  page titles, focus, keyboard navigation, semantic headings and mobile layout
  when changing navigation or pages.
- Keep the existing near-black/cyan visual language and local assets coherent;
  avoid unsolicited redesigns or new external services. CSS draws the orbital
  art. Content changes to service data affect cards, details and footer links.
- The Nginx SPA fallback supports direct client-route refreshes; missing static
  assets must still return 404. `/healthz` is used by pod and ALB probes.
- Helm defaults and the EKS overlay differ: ingress is disabled by default,
  while the overlay enables an internet-facing ALB. The cluster, controller,
  certificate, DNS and registry are external to this chart.
- Update relevant documentation when behavior, configuration or operations
  change. Follow the more specific files in `.github/instructions/` for source
  or deployment changes.

## Validation

Choose checks appropriate to the change, and report any that cannot be run:

```sh
npm run typecheck
npm run lint
npm run build
npm test
helm lint ./chart --strict
helm lint ./chart -f chart/values-eks.yaml --strict
```

`npm test` uses Playwright desktop and mobile Chromium and, without
`PLAYWRIGHT_BASE_URL`, starts Vite preview against the already-built `dist/`;
run `npm run build` first. The browser may need
`npx playwright install chromium`. With `PLAYWRIGHT_BASE_URL`, tests target the
specified running server instead. Helm lint and browser tests do not deploy or
verify an ALB, certificate, DNS, registry or cluster. See the README for
container checks and deployment prerequisites.
