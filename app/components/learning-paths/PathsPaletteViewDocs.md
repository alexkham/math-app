# PathsPaletteView

The body of the search dialog's **Learning paths** tab. Rendered by `SearchPalette` when `mode === 'paths'`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `filter` | string | `''` | text typed in the dialog header; matches a path's title, subject and intent |
| `isMobile` | boolean | `false` | below 768px |

## Layout

- **Left (430px)**
  - "Continue your learning path" card, only when the visitor has progress: ring with the percentage, title, "Your place: step N · title", **Continue**. It is hidden while a filter is typed.
  - "All learning paths": one button per path with title, Free / Pro badge and "Probability · 9 steps · about 1h 29m · Beginner".
- **Right**: preview of the selected path – title, meta, intent, numbered step titles (done steps ticked), the main button and "See full overview" (`/learning-paths/<id>`).
- **Phone**: the list first; tapping a path shows its preview full width with **Back**.

Main button: **Continue at step N** with progress, **Start this learning path** without, **Try the first 2 steps free** for a Pro path without progress. All three start the path the same way (no gating yet): the dialog closes and `startPath(id)` opens the visitor's place.

## Data

`/learning-paths/index.json`, fetched the first time the tab is opened and kept in memory. This view is part of every page bundle, so it must never import the registry. While loading it shows "Loading learning paths…"; on a 404 (local development before `/learning-paths` was opened once) it shows one quiet line.

## Exports reused by the hub and the overview

`formatMinutes(minutes)` → "about 1h 29m", `pathMeta(entry)`, `TierBadge`.
