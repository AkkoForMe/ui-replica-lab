---
name: ui-replica
description: Recreate UI screenshots through staged AI implementation, browser comparison, JSON layer tuning, and final HTML export.
---

# ui-replica

Use this skill when the user wants to recreate a screenshot, app screen, mockup, or image as a static UI with high visual fidelity.

## Principles

- Work stage by stage.
- Do not build the whole screen in one unreviewed pass.
- Preserve accepted stage values.
- Prefer editable layers over flattened images.
- Use CSS/SVG/HTML for geometry, icons, cards, text, and effects.
- Use transparent PNG assets for characters, photos, product images, or visual details that are expensive to recreate.
- Keep the workbench local and practical. Prefer Vite at `http://127.0.0.1:5173/`.
- Treat the workbench as a project-specific review surface, not a fixed product contract.
- Always define the final output explicitly.

## Required Flow

1. Inspect the screenshot and project.
2. Identify canvas size, layout regions, typography, colors, effects, assets, and layer order.
3. Propose stages.
4. Implement the next stage only.
5. Let the user review and tune through the workbench or plain-language notes.
6. Persist accepted JSON values into defaults.
7. Repeat until complete.
8. Export the final accepted version to `exports/final.html`.
9. Update `exports/manifest.json` and `FINAL.md`.

## Project Conventions

Expected files:

```text
src/data/elements.js
src/App.vue
src/styles.css
css/base.css
stages/
exports/final.html
exports/manifest.json
FINAL.md
compare.html
```

`stages/*.html` are checkpoints. `exports/final.html` is the handoff artifact.

## User Review

When the user pastes exported JSON, treat it as accepted tuning data unless they say otherwise. Apply those values to the default layer data and any static stage CSS/HTML that mirrors it.

The workbench is the source of accepted layer tuning. Keep `src/data/elements.js`
aligned with the exported workbench JSON before freezing a stage.

Each project may customize the workbench controls for its own screenshot. The
important contract is the editable layer data, not a universal control panel UI.

If the user describes an adjustment in words instead of exporting JSON, apply it
to the same layer data and record it like any other accepted tuning change.

## Asset Requests

If a required asset is missing, ask for a transparent PNG and specify:

- filename
- target folder
- approximate position
- approximate rendered size
- whether the full image or a cropped cutout is needed

When the user provides the asset, place it under the project image folder, add it
as a `kind: "image"` layer, keep nearby text editable when practical, and record
the asset in the process notes and manifest.

## Final Response

Always tell the user:

- which stage was updated
- which files changed
- whether build/check passed
- where the final output is, if finalized
