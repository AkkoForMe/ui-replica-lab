# qingxi-replica

Public demo for `ui-replica-lab`.

The reference screenshot is:

```text
public/images/original.png
```

Run the workbench:

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:5173/
```

This example uses a generated, fictional Chinese app screenshot and keeps the
source image path stable so the protocol can stay simple.

Workbench flow:

```text
select a stage -> select/click a layer -> tune values -> copy exported JSON -> send JSON back to AI
```

The workbench is customizable for each project. Users can also describe
adjustments in plain language instead of using the controls.

This demo also includes an asset handoff example:

```text
public/images/hero-card-art.png
```

Stage 03 uses that image as the main visual layer while keeping the card title
and copy as editable text layers. This is the intended pattern when an AI/CSS
rebuild is less reliable than extracting or generating a precise visual asset.

Useful files:

```text
PROCESS.md
compare.html
src/data/elements.js
public/images/hero-card-art.png
exports/final.html
exports/manifest.json
```
