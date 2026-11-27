# Breltz / Returns Intelligence

Interactive front-end prototype of a **Returns Intelligence** console for **Breltz Bags** (fictional Bengaluru D2C backpack brand), prepared by Akshay for the Hawky.ai PM/FDE assignment.

Static, front-end-only React + TypeScript application using hash routing (`HashRouter`), self-hosted `@fontsource` typography (`Newsreader`, `DM Sans`, `JetBrains Mono`), custom Tailwind v4 design tokens, Zustand state, Framer Motion transitions, and custom SVG / `d3-scale` / `d3-shape` visualizations.

---

## Screens

- `00` **Brief** (`/#/00-brief`): Stated problem vs working hypothesis, overlapping confounders, and an animated Today vs With Returns Intelligence data-flow diagram.
- `01` **Control Room** (`/#/01-control-room`): Monday-meeting KPI strip, channel return chart with toggleable RTO hatch + "Reconcile the ~30%" derivation, two-quarter trajectory simulator, and hatched data-gap panels.
- `02` **Why They Return** (`/#/02-why-they-return`): Interactive SVG alluvial flow reclassifying vague Shopify dropdowns into structured Freshdesk ticket reasons, plus a SKU × reason heatmap with clickable anonymised ticket snippets.
- `03` **Ads After Returns** (`/#/03-ads-after-returns`): Reported ROAS vs Net ROAS table and dumbbell chart, editable assumptions & return-lag window (7 / 14 / 21 days), and a "reallocate, do not cut" budget simulator.
- `04` **One Order, One Story** (`/#/04-one-order`): Order search across 3 sample orders comparing Today's 4 disconnected browser tabs against a joined order timeline.
- `05` **Stop It Before It Ships Back** (`/#/05-stop-it`): Phone-frame smart return flow with laptop fit check and live save counter, paired with a desktop PDP frame featuring a 150–190 cm height-scale SVG, inline fit check, and studio-vs-reel colour toggles.
- `06` **Actions & Claims Check** (`/#/06-actions`): Owner/effort-filterable action queue and a deterministic rule-based claims-vs-spec linter for ad copy and marketplace listings.
- `07` **Method** (`/#/07-method`): Print-friendly assignment write-up with clickable discovery-call timestamps, rejected options, metric hierarchy, confounders, minimum pilot data, and blunt recommendations.

---

## Prerequisites

- **Node.js** `>= 20` (tested on `v22.20.0`)
- **pnpm** `>= 9` (tested on `v12.23.0`)

---

## Local Development

```bash
# Install dependencies
pnpm install

# Start dev server (default http://localhost:5173)
pnpm dev
```

---

## Production Build & Preview

```bash
# Type-check and build static bundle into dist/
pnpm build

# Run linter
pnpm lint

# Preview the production build locally
pnpm preview
```

---

## Static Deployment

Because the app uses `HashRouter` (`/#/00-brief`, etc.) and `base: './'` in `vite.config.ts`, the `dist/` output works out of the box on any static host without server-side rewrite rules.

### Netlify
1. Build command: `pnpm build`
2. Publish directory: `dist`
3. Or drag-and-drop `dist/` in Netlify Drop, or run `npx netlify-cli deploy --prod --dir=dist`.

### Vercel
1. Framework preset: **Vite**
2. Build command: `pnpm build`
3. Output directory: `dist`
4. Or run `npx vercel --prod`.

### GitHub Pages
1. Run `pnpm build`
2. Publish the contents of `dist/` to the `gh-pages` branch (or use `actions/deploy-pages` in GitHub Actions targeting `./dist`).

---

## Data Provenance & Assumptions

- `CALL HH:MM`: Figures stated on the discovery call (click any badge to open the paraphrased evidence drawer).
- `DERIVED`: Arithmetic computed from discovery-call figures (hover for formula).
- `ILLUSTRATIVE`: Sample datasets constructed to demonstrate the workflow (never presented as real client numbers).
- `ASSUMPTION`: Values not stated on the call (e.g., average order value `₹2,800`, forward shipping `₹80`) exposed as editable sliders.
- Product spec dimensions (`46 × 31 × 19 cm`) in `src/data/mockData.ts` are flagged **replace with real spec** before production use.
