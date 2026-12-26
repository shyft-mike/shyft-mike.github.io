# Michael Ferguson — personal portfolio

A responsive, static React 19, TypeScript, and Vite website built with `@bruceblay/materia-ui` (Window, Card, Button and Badge). Uses the library’s native window bevels, gradient theme presets, buttons, badges, and pixel typography, with an original portfolio layout and monogram.

## Development

Use Node.js 22.18 or later in the Node 22 release line, or Node.js 24 and later. GitHub Actions uses Node.js 22.

```sh
npm ci
npm run dev
npm run lint
npm run format:check
npm run typecheck
npm run build
```

Run `npm run format` to apply Prettier formatting.

The entry point is `src/main.tsx`, and `src/App.tsx` composes the page. Page sections live in `src/sections/`, shared UI lives in `src/components/`, and structured portfolio content lives in `src/data.ts`. The build runs TypeScript checks before bundling. SCSS modules live in `src/styles/` by page section or component. `_theme.scss` holds the runtime theme tokens, `_breakpoints.scss` defines responsive widths, and `_print.scss` holds the career-summary print rules. The production build is in `dist/`. External links open GitHub and LinkedIn. Side-project concepts are labeled as such; no live repository statistics are fabricated. No analytics or server-side data collection is used.

## Browser tests

```sh
npx playwright install chromium --only-shell
npm run test:e2e
```

Playwright tests the production build in headless Chromium. The suite covers mobile keyboard navigation, theme persistence, and case-study filtering and expansion.

Pull requests targeting `main` run lint, format checks, type checking, the production build, and browser tests. GitHub Actions retains Playwright traces for failed tests. After **Validate portfolio** first runs on GitHub, add it to the required status checks in the `main` branch ruleset.

## GitHub Pages

The site is hosted at [shyft-mike.github.io](https://shyft-mike.github.io/). The Vite build uses its default root base path, which is appropriate for a GitHub user site.

1. In repository Settings → Pages, choose **GitHub Actions** as the source.
2. Push to `main` or run **Build and deploy portfolio** manually from the Actions tab.
3. The workflow installs locked dependencies, checks lint and formatting, builds the Vite app, uploads `dist/`, and deploys it to Pages. No secrets or credentials need to be configured.

Changes to the portfolio source on `main` are published by the workflow after Pages is enabled.
