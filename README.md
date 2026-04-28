# ui-replica-lab

AI-assisted workflow for turning a UI screenshot into a staged, reviewable,
editable replica.

Chinese version: [README.zh-CN.md](README.zh-CN.md)

```text
reference screenshot -> staged reconstruction -> overlay comparison -> workbench tuning -> asset handoff -> final export
```

`ui-replica-lab` is not a one-shot screenshot-to-code generator. It is for cases
where the reference screenshot already matters: AI builds the first pass, a
human checks it against the original, complex visuals can stay as image assets,
and the surrounding UI remains editable through staged reconstruction.

## Preview

| Workbench | Overlay comparison | Final handoff |
| --- | --- | --- |
| ![Workbench with stage controls, layer controls, and JSON export](docs/images/workbench.png) | ![Overlay comparison page with stage selector and opacity sliders](docs/images/compare.png) | ![Final exported replica page](docs/images/final.png) |

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Quick Start: Recreate Your Screenshot

From the repository root, copy the clean starter template:

PowerShell:

```powershell
Copy-Item -Recurse templates/replica-starter projects/my-replica
cd projects/my-replica
npm install
```

macOS/Linux:

```bash
cp -R templates/replica-starter projects/my-replica
cd projects/my-replica
npm install
```

Replace the starter placeholder screenshot with your own screenshot:

```text
projects/my-replica/public/images/original.png
```

Keep that filename stable. The starter includes a placeholder image at that
path so the project builds cleanly before you replace it. The workbench,
comparison page, docs, and AI handoff all assume the source screenshot lives at
`public/images/original.png` inside the replica project.

Run the local workbench:

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:5173/
```

Then ask your AI coding assistant to start the replica:

```text
Use docs/REPLICA_PROTOCOL.md and prompts/main-prompt.md from this repo.
Recreate projects/my-replica/public/images/original.png in stages.
Keep editable layer defaults in src/data/elements.js.
Let me review each stage in the workbench.
Use compare.html for overlay checks.
Export the accepted result to exports/final.html and update FINAL.md and exports/manifest.json.
```

You can paste or attach the screenshot in chat too, but saving it to the stable
path first gives the browser, workbench, comparison page, and future AI sessions
the same reference point.

Do not use `examples/qingxi-replica` as the starting template for your own work.
It is a completed demo and intentionally contains qingxi-specific stages, final
output, metadata, and assets.

## Review And Tune

The workbench is the human-in-the-loop surface. Use it to:

- switch reconstruction stages
- overlay the replica on top of the source image
- click or choose an editable layer
- tune position, size, opacity, radius, typography, color, spacing, and line height
- copy the exported JSON and send it back to the AI

The AI should persist accepted values into `src/data/elements.js`, update the
matching static checkpoint under `stages/`, and only then move to the next
stage.

Plain-language review is also supported. You can say things like "move the hero
title 8px down" or "make the card warmer"; the AI should apply those changes to
the same editable layer data.

## Try The Public Demo

To inspect the included qingxi demo:

```bash
cd examples/qingxi-replica
npm install
npm run dev
```

Open the workbench:

```text
http://127.0.0.1:5173/
```

Useful demo files:

```text
examples/qingxi-replica/public/images/original.png
examples/qingxi-replica/PROCESS.md
examples/qingxi-replica/compare.html
examples/qingxi-replica/exports/final.html
examples/qingxi-replica/exports/manifest.json
```

The qingxi demo uses generated, fictional assets and is intended to be safe for
public distribution.

To publish the demo on a static server:

```bash
npm run build:demo
```

Upload `deploy/qingxi-demo/` as the web root. See
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## What The Demo Shows

`examples/qingxi-replica` is not just a final page. It keeps the proof trail:

- `public/images/original.png` is the source screenshot
- `stages/` contains accepted stage checkpoints
- `compare.html` overlays any stage on top of the source image
- `src/data/elements.js` stores editable layer defaults
- `public/images/hero-card-art.png` demonstrates image asset handoff
- `exports/final.html` is the final handoff file
- `FINAL.md` and `exports/manifest.json` tell another session how to resume

## Core Ideas

The project keeps a replica project reviewable instead of treating the final
HTML as the only artifact.

1. Put a reference screenshot into a project.
2. Ask the AI to analyze canvas, layers, colors, typography, and missing assets.
3. Rebuild the screenshot in small accepted stages.
4. Tune layers through the workbench or plain-language notes.
5. Preserve accepted stages as static checkpoints.
6. Export the accepted result as `exports/final.html`.

Complex visuals can be handed back as image assets under `public/images/` and
then inserted as editable `kind: "image"` layers. Keep surrounding text,
geometry, and UI chrome editable where practical.

## Final Output Contract

Each replica project should end with:

```text
FINAL.md
exports/final.html
exports/manifest.json
```

`exports/final.html` is the canonical deliverable. Stage files under `stages/`
are checkpoints, not the final output.

## Repository Layout

```text
ui-replica-lab/
  README.md
  README.zh-CN.md
  CONTRIBUTING.md
  LICENSE
  docs/
    DEPLOYMENT.md
    REPLICA_PROTOCOL.md
    FINAL_OUTPUT.md
    WORKBENCH.md
    images/
  prompts/
    main-prompt.md
  scripts/
    build-demo.mjs
  templates/
    replica-starter/
  skills/
    ui-replica/
      SKILL.md
  examples/
    qingxi-replica/
  projects/
    .gitkeep
```

`examples/qingxi-replica` is the publishable demo. Local or private screenshot
projects should live under `projects/`, which is ignored by git.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). The short version: do not submit private
or copyrighted screenshots, keep examples reproducible, and run the example
build before opening a PR.

## License

MIT. See [LICENSE](LICENSE).

The included `examples/qingxi-replica` assets are generated, fictional demo
assets intended for public use with this repository. Keep private or
copyrighted reference screenshots in `projects/` or another local-only path.
