# Michael Ferguson — personal portfolio

A responsive, static React 19 and Vite website built with `@bruceblay/materia-ui` (Window, Card, Button and Badge). Uses the library’s native window bevels, gradient theme presets, buttons, badges, and pixel typography, with an original portfolio layout and monogram.

## Development
```sh
npm ci
npm run dev
npm run build
```

Portfolio content is in `src/data.js` and `src/main.jsx`. Themes and responsive styles are in `src/styles.css` and `src/retro.css`. The production build is in `dist/`. External links open GitHub and LinkedIn. Side-project concepts are labeled as such; no live repository statistics are fabricated. No analytics or server-side data collection is used.

## GitHub Pages

The site is hosted at [shyft-mike.github.io](https://shyft-mike.github.io/). The Vite build uses its default root base path, which is appropriate for a GitHub user site.

1. In repository Settings → Pages, choose **GitHub Actions** as the source.
2. Push to `main` or run **Build and deploy portfolio** manually from the Actions tab.
3. The workflow installs locked dependencies, builds the Vite app, uploads `dist/`, and deploys it to Pages. No secrets or credentials need to be configured.

Changes to the portfolio source on `main` are published by the workflow after Pages is enabled.
