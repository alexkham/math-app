# Videos

One file per site section: `<section>.videos.json`. A video is written once here and
used by key from facts, rules and video articles.

```json
{
  "section": "functions",
  "videos": {
    "at-most-one-y-intercept-short": {
      "youtube": "XXXXXXXXXXX",
      "kind": "short",
      "title": "Why a graph has at most one y-intercept",
      "duration": "0:48"
    },
    "intercepts-lesson": {
      "youtube": "YYYYYYYYYYY",
      "kind": "video",
      "title": "Intercepts of a graph",
      "duration": "6:12",
      "chapters": [{ "time": "0:00", "title": "x-intercepts" }, { "time": "2:05", "title": "y-intercept" }]
    }
  }
}
```

| Field | Meaning |
| --- | --- |
| key | the name other data uses for the video |
| `youtube` | the 11-character YouTube id |
| `kind` | `short` (tall, 9:16) or `video` (wide, 16:9) |
| `title`, `duration` | written by hand; the site never asks YouTube for them |
| `chapters` | optional, for MediaWidget |

## Using a video

- **A fact:** add `video: '<key>'` to the fact in `app/api/db/facts/<section>.facts.js`.
  The facts page shows it on the card. `videoDisplay: 'thumbnail' | 'button'` on the fact
  overrides the page setting (`videoOnCards` on `<FactsHub>`, default `'button'`).
- **A lesson page:** in `getStaticProps`
  `const { getVideos } = await import('@/app/utils/getVideos.mjs')`
  `const pageVideos = getVideos('functions', ['at-most-one-y-intercept-short'])`
  and pass `pageVideos['<key>']` as the `media` prop of `<FactWidget>` or `<MediaWidget>`.

## Speed rules

- These files are read with `fs` on the server only (`app/utils/getVideos.mjs`).
  Never import them from a component: they must not enter the browser code.
- A page gets only the videos it shows.
- Thumbnails are static files: `public/video-thumbnails/<youtube id>.webp`
  (640×360 for a video, 360×640 for a Short). Run `npm run video-thumbs` after adding
  videos; it downloads each missing thumbnail once. Without the file the widget falls
  back to YouTube's own thumbnail.
- Nothing loads from YouTube before the reader clicks play.
