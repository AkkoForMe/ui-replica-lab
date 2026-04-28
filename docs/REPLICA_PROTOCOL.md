# UI Replica Protocol

Use this protocol to recreate a UI screenshot with AI plus human visual tuning.

## 0. Project Setup

Create a replica project with:

```text
public/images/original.png
src/data/elements.js
src/App.vue
src/styles.css
css/base.css
stages/
exports/
compare.html
FINAL.md
```

Run a local workbench, usually:

```bash
npm run dev
```

The workbench is the editing surface. The user should be able to select layers,
tune their values, export JSON, and send that JSON back to the AI.

The workbench can be customized per project. It is a practical review surface,
not a required fixed product UI. If the user describes changes in natural
language instead of exporting JSON, apply those changes to the same editable
layer data.

## 1. First Analysis

Before coding, inspect the screenshot and identify:

- canvas width and height
- major regions
- visible layer order
- typography families, sizes, weights, and spacing
- theme colors and gradients
- glass, blur, reflection, border, and shadow treatment
- icons that can be drawn with CSS/SVG
- images that need extraction or AI cutout
- likely stage breakdown

Do not try to finish everything in one pass.

## 2. Stage Breakdown

Build from low risk to high detail:

1. canvas, background, status bar
2. header text and top actions
3. primary card and core text
4. secondary content cards
5. feature cards
6. extracted image assets
7. bottom navigation
8. final polish

The exact stages can change per screenshot, but each stage must have a reviewable output.

## 3. Layer Model

Represent editable visual parts as data:

```js
{
  id: "heroTitle",
  name: "Hero title",
  stage: 3,
  kind: "text",
  x: 120,
  y: 420,
  w: 360,
  h: 70,
  opacity: 100,
  fontFamily: "...",
  fontSize: 60,
  fontWeight: 700,
  letterSpacing: 0,
  lineHeight: 1,
  scaleX: 100,
  color: "#fff"
}
```

The workbench should export the currently visible JSON so the user can tune and paste back values.

## 4. Workbench Tuning Loop

The workbench is the main review tool:

1. select a stage
2. click or choose a layer
3. tune position, size, opacity, radius, typography, color, spacing, and line height
4. copy the exported JSON
5. paste the JSON back to the AI
6. persist accepted values into `src/data/elements.js`
7. update any static checkpoint files that mirror those values

`compare.html` is only the overlay proof page. It does not replace the workbench.

## 5. Human Review Loop

For each stage:

1. AI implements a first approximation.
2. User compares it against the original.
3. User tunes or describes mismatches.
4. AI persists accepted defaults.
5. AI moves to the next stage only after acceptance.

Accepted values are locked unless the user explicitly changes them.

## 6. Missing Assets

If a visual cannot be recreated faithfully with CSS/SVG/HTML:

- tell the user exactly what asset is needed
- specify expected transparent PNG dimensions or placement
- place it under `public/images/`
- add it as an editable `kind: "image"` layer
- keep nearby text and UI controls editable when practical
- record the asset in `PROCESS.md` and `exports/manifest.json`

## 7. Finalization

When the final stage is accepted:

1. copy the latest accepted stage to `exports/final.html`
2. update `exports/manifest.json`
3. update `FINAL.md`
4. run the project build/check command
5. tell the user the final file path

Do not leave the final answer ambiguous.
