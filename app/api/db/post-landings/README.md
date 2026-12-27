# Post landings

One file per site section: `<section>.landings.json`. A landing is the place on a page
where a social post (Facebook, Pinterest, YouTube) sends its reader.

Not every landing has a video, and not every landing is a fact. This registry says,
for each one, what is there and what is still missing.

```json
{
  "section": "algebra",
  "landings": {
    "fibonacci-golden-ratio": {
      "page": "/algebra/sequences/fibonacci",
      "anchor": "2",
      "posts": [{ "network": "facebook", "kind": "photo", "date": "2026-12-26" }],
      "widget": null,
      "layout": null,
      "fact": null,
      "video": null
    }
  }
}
```

| Field | Meaning |
| --- | --- |
| key | the name of the landing |
| `page` | the page route |
| `anchor` | the id on the page that posts link to: `<page>#<anchor>` |
| `posts` | the posts that link here: `network`, `kind` (`photo`, `video`, `pin`), `date` |
| `widget` | `FactWidget`, `MediaWidget`, `LessonVideo`, or `null` when the landing has no widget yet |
| `layout` | the widget's layout, or `null` |
| `fact` | the fact id in `app/api/db/facts/<section>.facts.js` when the landing is a fact, otherwise `null` |
| `video` | the key in `app/api/db/videos/<section>.videos.json`, or `null` when there is no video |
| `note` | optional: one line on what is still open, e.g. a video that is made but not uploaded |

## Reading it

- `"video": null` : no video exists for this landing. These entries are the list of videos to make.
  When one is made: add it to the videos file, put its key here, and put the same key on the
  fact (`video: '<key>'`) or on the widget.
- `"fact": "<id>"` : the text lives in the facts file only. This entry points to it.
- `"widget": null` : posts link here, and the section has no landing widget yet.

## Rules

- This registry is a record. No page or component reads it.
- Videos stay in `app/api/db/videos/`, facts in `app/api/db/facts/`. Do not copy their content here.
