# PathSectionMarkers

Marks the sections of the current step on its lesson page. No props; reads `useLearningPath()`. Rendered once in `pages/_app.js` and `app/layout.js`. It renders only a `<style>` element; the markers themselves are put into the page by DOM.

## What a marked section gets

- the class `lmc-path-marked`: a 3px brand line on its left edge;
- a small label above its heading: "Step 4, task 1: Read the definition", or "✓ Done · Step 4, task 1: …" once the task is ticked.

## Rules

- Only on the page of the visitor's **current** step. Not when reviewing, looking ahead, on a tool page or outside the path.
- One marker per task that has an `anchor`; the section is found with `document.getElementById(anchor)`. A missing anchor is skipped silently (`npm run check-paths` reports it).
- Lesson page components are not edited. Because a page may render its sections late or again, a `MutationObserver` on the page wrapper puts a missing marker back.
- Everything is removed when the visitor leaves the page or the step changes.

Section ids differ by page type (short data keys on the probability lessons, title slugs on pages built with `ContentBlocks.jsx`), so anchors must be read from the rendered page.
