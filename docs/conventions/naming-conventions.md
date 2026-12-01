# Naming Conventions

This document defines the naming conventions used for HTML classes and IDs throughout the project.

## 1. Sections / Divs

Elements representing a specific area of the application interface should follow the pattern:

`<area-name>-section`

Examples:
- `title-bar-section`
- `action-buttons-section`
- `playlist-section`
- `settings-section`

## 2. Buttons and Action Elements

All elements that perform an action, including buttons and images acting as buttons, should follow the pattern:

`<element-name>-button`

Examples:
- `play-button`
- `stop-button`
- `next-track-button`
- `volume-up-button`
- `repeat-button`

## 3. General Naming Rules

- Use lowercase letters.
- Separate words using hyphens (kebab-case).
- Use descriptive names that represent the element's purpose.
- Avoid generic names such as `div-main`, `div-second`, or `button-1`.
- Keep names consistent across HTML, CSS, and JavaScript.

## 4. IDs and Classes

- Use **IDs** for unique elements that need individual identification.
- Use **classes** for styling or identifying groups of elements that share characteristics.
- Avoid assigning multiple IDs with the same name to different elements.