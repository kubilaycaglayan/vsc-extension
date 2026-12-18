# Copy Relative Path Button

Adds a small button in the editor title area (top-right of the tab bar).
One click copies the active file's path relative to the workspace root
to the clipboard, e.g. `src/app/main.ts`.

- Button appears only when a real file is focused (`resourcePath != ''`).
- Also available from the Command Palette as "Copy: Copy Relative Path of Active File".
- Files outside the workspace fall back to the absolute path.
