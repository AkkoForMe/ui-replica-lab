# Process

This public demo keeps the staged reconstruction trail visible.

## Source

```text
public/images/original.png
```

Canvas:

```text
864 x 1821
```

## Stages

| Stage | File | Scope | Status |
| --- | --- | --- | --- |
| 01 | `stages/01-canvas-bg.html` | Canvas, warm background, status bar | checkpoint |
| 02 | `stages/02-header.html` | App title, greeting, subtitle, top actions | checkpoint |
| 03 | `stages/03-hero-card.html` | Main hero card, extracted image asset, hero copy | checkpoint |
| 04 | `stages/04-mood-card.html` | Mood card and five emotion options | checkpoint |
| 05 | `stages/05-feature-cards.html` | Three feature cards and small illustrations | checkpoint |
| 06 | `stages/06-bottom-nav.html` | Bottom navigation and center action | accepted final stage |

## Workbench Tuning

The editable workbench runs at:

```text
http://127.0.0.1:5173/
```

Review loop:

1. Select the current stage.
2. Click a layer on the canvas or choose it from the layer dropdown.
3. Tune position, size, opacity, radius, typography, color, spacing, or line height.
4. Copy the exported JSON.
5. Send that JSON back to the AI.
6. Persist accepted values into `src/data/elements.js`.
7. Update the matching static checkpoint under `stages/`.

The workbench controls are a demo of one review surface. A user can also describe
changes in plain language and have the AI apply those values directly.

## Asset Handoff

Stage 03 uses an extracted/generated image asset for the complex main visual:

```text
public/images/hero-card-art.png
```

The asset contains the illustration area without the editable text. The text
layers remain separate in `src/data/elements.js`, so they can still be tuned in
the workbench or by asking the AI for natural-language adjustments.

Stage 04 uses extracted transparent PNG assets for the five mood icons:

```text
public/images/mood-happy.png
public/images/mood-calm.png
public/images/mood-tired.png
public/images/mood-down.png
public/images/mood-anxious.png
```

The mood labels remain editable/generated text in the workbench and static
checkpoints.

## Final

The current final handoff is:

```text
exports/final.html
```

Use `compare.html` to overlay any stage on top of the source image. Use the
workbench to edit values.
