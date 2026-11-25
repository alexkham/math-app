# PathsHub

The body of `/learning-paths`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `paths` | array | `[]` | built in `getStaticProps` of `pages/learning-paths/index.jsx` with `listEntry()`: `id, title, subject, level, tier, intent, totalMinutes, steps[{ id, title }]` |

## Content

A short intro, then the paths grouped by subject (two cards per row, one below 768px). A card is a link to the path's overview page and shows the title with its Free / Pro badge, the intent, and "Beginner · 9 steps · about 1h 29m".

The static HTML shows **See the path** on every card. After the browser has read the visitor's progress, the card of a started path also shows a progress ring ("3/9") and **Continue at step N**.

SEO data and JSON-LD stay in `getStaticProps`. The hub carries `noindex, follow` until at least three paths have `indexed: true`.
