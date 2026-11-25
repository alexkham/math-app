# PathOverview

The body of `/learning-paths/[path]`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `path` | object | built in `getStaticProps` of `pages/learning-paths/[path].jsx`: `id, title, subject, level, tier, intent, audience, description, totalMinutes, coreMinutes, hasExtended, differsFrom[{ id, title, note }], steps[{ id, track, title, route, minutes, optional, essence, keyIdea, outcome }]` (every step, core and extended). No tasks and no checkpoint questions |

SEO data and JSON-LD stay in `getStaticProps`; this component has none.

## Content

1. Kicker, H1 (the path title with its Free / Pro badge), `description`.
2. Facts: For (audience), Level, Steps, Time.
3. **Core / Extended** switch, only when the path has extended steps: each side shows its number of steps and its time. Core hides the extended steps; Extended shows all of them, each extended one with an "Extended" tag. The Steps and Time facts follow the choice.
4. Main button.
5. **How this path differs** – one line per sibling path, only when `differsFrom` is not empty.
6. **The steps** – one card per step with `id="step-N"`: number, title, `essence`, `keyIdea`, "You'll be able to: `outcome`", **Open the lesson** and the minutes.
7. The main button again and a link to all learning paths.

## Static and hydrated state

The static HTML always shows **Start this learning path** and no ticks. After the browser has read the visitor's progress, the button reads **Continue at step N**, finished steps get a tick and "Done", and the visitor's place gets a brand line.

## Core / Extended

The choice is kept in the path's stored progress (`track`). If this path is the active one, the docked guide follows at once (`setTrack`). Otherwise the main button starts or continues the path on the chosen version (`startPath(id, { track })`). A visitor who chose before sees that version when the page has read their progress; the static HTML always shows Core. Step numbers (`id="step-N"`) count the steps of the version on screen, the same way the guide counts them.

## Open the lesson

The link writes `{ pathId, pathTitle, stepId, stepNumber, route }` to sessionStorage (`lmc-paths-came-from`). A visitor without an active path then sees the overview prompt on the lesson page (see `PathGuideDocs.md`). No `?path=` query parameter is used, so lesson URLs stay unique.

## Text

Every step text comes from the path data and is written for the path. Nothing is copied from lesson pages.
