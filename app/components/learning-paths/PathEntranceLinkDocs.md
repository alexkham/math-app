# PathEntranceLink

The entrance to a subject's learning paths on its landing page (`/probability`, `/algebra`, …).

## Rule

A subject landing page shows a link to **every learning path of that subject**, and nothing when the subject has none. Adding a path file with `subject: 'algebra'` puts its entrance on `/algebra` at the next build; no page is edited.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `paths` | array | `[]` | `[{ id, title, intent, totalMinutes, stepIds }]` – core steps only. Empty or missing: renders nothing |

## Where the list comes from

`buildSectionData(sectionRoute)` (build time, server only) reads the registry in `app/api/db/learning-paths`, keeps the paths whose `subject` equals the section's slug, and puts them in `sectionData.learningPaths`. `SectionFrontPage` renders `<PathEntranceLink paths={sectionData.learningPaths} />` as the first thing on the page, above the hero (under the hero and the topic strip it sat almost 1,900px down). The registry never reaches a page bundle: only these few fields travel in the page's props.

## What it shows

One link per path to `/learning-paths/<id>`: the kicker "Learning path", the path's `intent` as the headline, then "title · 9 steps · about 1h 29m", and **See the path**. After the browser has read the visitor's progress, a started path reads **Continue at step N**. The link is part of the static HTML.

## Not covered

Landing pages that do not use `SectionFrontPage` (`/arithmetic`, `/geometry` at the time of writing) do not get the entrance.
