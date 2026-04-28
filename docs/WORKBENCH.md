# Workbench

The workbench is the main human-in-the-loop surface of `ui-replica-lab`.

It is not just a preview page. It lets a user:

- switch reconstruction stages
- overlay the replica on top of the source image
- click or choose an editable layer
- tune position, size, opacity, radius, typography, color, spacing, and line height
- export the currently visible layer JSON
- paste that JSON back to the AI so accepted values can be persisted

The exact controls are project-specific. A replica project can add, remove, or
rename controls based on what its screenshot needs. The workbench demonstrates a
capability, not a mandatory UI contract.

Some users may skip the workbench tuning controls entirely and describe changes
in words, such as "move the title 8px down" or "make this card warmer." The AI
can still apply those adjustments to the same editable layer data.

## Default URL

Inside each replica project:

```bash
npm run dev
```

Then open:

```text
http://127.0.0.1:5173/
```

## Review Loop

1. AI implements one stage in the workbench.
2. User selects layers and tunes values.
3. User copies the exported JSON from the workbench.
4. User sends that JSON back to the AI.
5. AI applies the accepted values to `src/data/elements.js`.
6. AI updates matching static checkpoint files under `stages/`.
7. The next stage starts only after acceptance.

## Related Files

```text
src/App.vue
src/data/elements.js
src/styles.css
compare.html
stages/
exports/final.html
```

`compare.html` is for stage proof and visual overlay. The workbench is for editing.

## Asset Handoff

If an image is too expensive or inaccurate to recreate with CSS/SVG, extract or
generate it as an asset and add it back as an editable image layer.

Typical flow:

1. identify the visual that should become an asset
2. save it under `public/images/`
3. add a `kind: "image"` layer in `src/data/elements.js`
4. keep surrounding text, geometry, and UI chrome editable
5. document the asset in `PROCESS.md` and `exports/manifest.json`
