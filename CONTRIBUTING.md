# Contributing

Thanks for helping improve `ui-replica-lab`.

This project is small on purpose. Contributions should make the screenshot
replica workflow clearer, safer to share, or easier to run.

## Good Contributions

- improve the docs, protocol, prompt, or skill instructions
- fix the public qingxi demo when the workbench or final export drifts
- improve `templates/replica-starter` when the new-project flow can be clearer
- add small workflow improvements that keep the project easy to understand
- add a new public example only when every source image and generated asset is
  safe to publish

## Public Examples

Public examples must be reviewable end to end. Each example should include:

```text
public/images/original.png
src/data/elements.js
compare.html
stages/
PROCESS.md
FINAL.md
exports/final.html
exports/manifest.json
```

Do not submit private screenshots, product screenshots without permission,
client work, copyrighted assets, logs, `node_modules/`, or `dist/`.

For private experiments, use `projects/` or another local-only path.

## Before Opening A PR

From the example you changed, run:

```bash
npm install
npm run build
```

If you changed screenshots or the workbench UI, update the README preview images
under `docs/images/` when needed.

Keep PRs focused. Documentation-only changes are welcome.
