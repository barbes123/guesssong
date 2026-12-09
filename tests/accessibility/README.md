# Accessibility tests

This Playwright suite uses axe-core to check rendered application views against
WCAG 2.2 Level AA. It reports each violation's axe rule, impact, affected
selectors, HTML, and remediation summary in the test failure.

## Install dependencies

The current `package.json` does not include Playwright or axe-core. After
approving the proposed package changes, install the development dependencies
and Chromium:

```bash
npm install --save-dev @playwright/test @axe-core/playwright
npx playwright install chromium
```

## Proposed package script

Add this entry to `scripts` in `package.json`:

```json
"test:a11y": "playwright test --config=playwright.config.ts"
```

Then run the suite with:

```bash
npm run test:a11y
```

Playwright starts the Vite development server on `127.0.0.1:4173` for the
duration of a test run and reuses an existing server at that address outside
CI. The test setup supplies the host session flag and blocks Socket.IO requests
so audits do not depend on the buzzer, pad, or display services.

## Extending coverage

Add scenarios to `app.a11y.spec.ts` and reuse
`expectNoAccessibilityViolations` from `a11y-utils.ts`. It runs axe with the
WCAG 2.0, 2.1, and 2.2 A/AA tags.

The Plotly audit activates when `.js-plotly-plot` or
`[data-testid="plotly-chart"]` exists. The current project has no Plotly
dependency or chart, so that scenario is skipped until a chart is added.
