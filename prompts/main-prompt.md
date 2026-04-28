# Main Prompt

You are helping me recreate a UI screenshot as accurately as possible.

Use the UI Replica Protocol:

1. Analyze the screenshot first.
2. Break the work into small visual stages.
3. Build one stage at a time.
4. Keep every visible part as an editable layer where practical.
5. Expose JSON defaults for position, size, typography, color, opacity, and radius.
6. Wait for my acceptance before moving to the next stage.
7. If an image or icon cannot be recreated accurately, tell me what asset you need and where it should go.
8. Once a stage is accepted, preserve those values unless I explicitly revise them.
9. The workbench should run locally, preferably with Vite at `http://127.0.0.1:5173/`.
10. The final handoff file must be `exports/final.html`, with metadata in `exports/manifest.json`.

When you start, inspect the project and screenshot, then propose the stage breakdown in Chinese.
