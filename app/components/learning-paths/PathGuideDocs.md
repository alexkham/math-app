# PathGuide

The docked learning path guide. Rendered once in `pages/_app.js` and once in `app/layout.js`, inside `LearningPathProvider`. It takes no props; everything comes from `useLearningPath()`. It shows only while a path is active and stays mounted across page changes.

## Layouts

| Window | Mini | Open |
|---|---|---|
| 1440px and wider | 72px column, page pushed by 72px | 360px column, page pushed by 360px |
| 768–1439px | 72px column, page pushed by 72px | 360px panel lying over the page (shadow, no backdrop); page still pushed by 72px; Esc folds it |
| below 768px | 64px bar along the bottom edge | bottom sheet, 78% of the height, with a backdrop; backdrop, chevron or Esc fold it |

The 1440 value is `PATHS_SETTINGS.pushFromWidth`. Desktop open/mini is stored (`guideMode`); the phone sheet is not (`sheetOpen`).

The column starts under the navbar: the navbar's bottom edge is measured, not hard-coded.

## How room is reserved

The guide sets CSS variables on `<html>` and removes them when it goes away:

| Variable | Used by |
|---|---|
| `--lmc-path-dock` | the page wrapper in `pages/_app.js` / `app/layout.js` (`padding-right`) |
| `--lmc-path-float` | `FloatingLauncher`, the scroll-up button and the lesson pages' tool sidebar (`OperaSidebar`), which all move left of the guide |
| (phone, path active) | the centred scroll-to-bottom button is hidden, so it does not crowd the launcher; it comes back when the path is paused |
| `--lmc-path-bottom` | the page wrapper (`padding-bottom`), `FloatingLauncher`, the scroll-up and scroll-to-bottom buttons, which lift above the phone bar |

The scroll buttons and `OperaSidebar` are moved from this component's own `<style>` (by `aria-label` and by CSS-module class prefix); those components are not edited. A page laid out with absolute positioning ignores the wrapper's padding, so there the guide lies over the page's right edge.

## Content of the open guide

1. **Header**: "Learning path", the path title, the fold button, a progress bar with "3 of 9 steps done" and an **Overview** link to `/learning-paths/<id>#step-N`.
2. **State banner** (`role="status"`), only when the page is not the current step: grey for an earlier or later step and for the short review page, amber for a page outside the path. Its **Back to step N** is then the guide's only filled button.
3. **`PathGuideHere`**: the "You are here" card (or the checkpoint while it runs).
4. **All steps** with a **Your journey** link, then `PathGuideSteps`. The link swaps items 2–5 for `PathGuideJourney` (time, streak, reviews, route so far, log by day) with a **Back** link; a new page shows the normal guide again.
5. **Pause this learning path**: no active path afterwards; progress is kept and the path can be continued from the Learning paths tab.
6. **Footer**: Previous step / Next step (the label becomes **Look ahead** beyond the current step). Hidden on a page outside the path.

## Mini column and phone bar

Progress ring with "4/9", a **Back to step N** button when the page is not the current step's lesson, and the title of the step being viewed ("Off the path" in amber outside the path). The phone bar's first line reads "Learning path · Step 4 of 9", "· Reviewing 2", "· Looking ahead 5" or "· Off the path".

## Overview prompt

With no active path, a visitor who opened a lesson from an overview page sees a slim prompt instead of the guide: "Part of Probability foundations · step 5" with **Start the path**, **Back to overview** and a close button. Desktop: a small card above the launcher. Phone: a bar along the bottom edge. No section markers are shown.

## Accessibility

`<aside aria-label="Learning path">`; banners use `role="status"`; every control is a button or link with a visible focus ring; animations are switched off under `prefers-reduced-motion`.
