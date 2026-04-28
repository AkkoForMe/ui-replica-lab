# Final Output Convention

`ui-replica-lab` separates stage checkpoints from final handoff files.

## Required Files

Each replica project should contain:

```text
FINAL.md
exports/final.html
exports/manifest.json
```

The editable workbench files should also remain available:

```text
src/App.vue
src/data/elements.js
src/styles.css
```

## Stage Checkpoints

Stage files live under:

```text
stages/
```

Examples:

```text
stages/01-canvas-bg.html
stages/02-top-header.html
stages/06-bottom-nav.html
```

These are review checkpoints. They are not the canonical final output.

## Final Handoff

The canonical final output is always:

```text
exports/final.html
```

This file is usually copied from the latest accepted stage. It can still depend on project-local CSS and image assets.

## Manifest

`exports/manifest.json` should record:

- project name
- canvas size
- final stage number and label
- final file path
- latest stage file path
- workbench URL
- compare file path
- source image path
- asset directory
- explicit asset list when the replica uses extracted or generated image layers

This lets another AI session or teammate resume without guessing.

## Current Public Demo

For the current public demo:

```text
final: exports/final.html
latest stage: stages/06-bottom-nav.html
workbench: http://127.0.0.1:5173/
```

The workbench is where layer values are tuned and exported as JSON. Static stage
files are proof checkpoints, not the editing surface.
