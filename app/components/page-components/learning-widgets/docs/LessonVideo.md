# LessonVideo

Part of the learning-widgets pack (added in this project). One video for a whole lesson page,
placed near the end of the page, before the FAQ: "Watch this lesson on YouTube".
It uses the pack's shared media layer, links and styles. See [README.md](README.md).

Not in use yet: it waits until lesson videos exist.

## Import

```jsx
import LessonVideo from '@/app/components/page-components/learning-widgets/lesson-video/LessonVideo';
```

## Data

The video comes from the section's videos file (`app/api/db/videos/<section>.videos.json`),
read on the server:

```js
// getStaticProps
const { getVideo } = await import('@/app/utils/getVideos.mjs')
const lessonVideo = getVideo('functions', 'graphs-lesson')   // null when the key is missing
return { props: { lessonVideo, ... } }
```

```jsx
{lessonVideo && <LessonVideo media={lessonVideo} points={[...]} />}
```

Chapters written in the videos file come with the media; the `chapters` prop overrides them.

## Layouts

| `layout` | Shape | Best for |
|---|---|---|
| `box` (default) | Thumbnail on the left, text on the right. When playing, the video takes the full width. | Most lesson pages |
| `card` | Video on top, text under it | Pages where the video is a main part |
| `compact` | One bar: title, Watch and More; opens into a drawer with the player and the text | Dense pages |

On phones (below 640px) `box` stacks: thumbnail first, text under it.

## Props

Only `media` is required. Every other part shows only when its prop has content.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `media` | object, link or element | **required** | From `getVideos.mjs`, or anything the pack's `media` prop takes. Nothing renders without it. |
| `layout` | `'box' \| 'card' \| 'compact'` | `'box'` | |
| `id` | string | `'lesson-video'` | Anchor id. |
| `kicker` | string | `'Watch this lesson'` | `''` hides it. |
| `title` | string or element | the video title | |
| `meta` | string[] or `false` | `[]` | Added after the duration ("6:12 video"). `false` hides the line. |
| `description` | string or element | none | A paragraph about the video. |
| `points` | string[] | `[]` | "In this video" list. |
| `chapters` | `[{ time, title }]` | `media.chapters` | Click a chapter to play from that moment. |
| `note` | string or element | none | Short line in a grey box, e.g. what to know first. |
| `sections` | `[{ title, content }]` | `[]` | More text blocks; `title` is optional. |
| `links` | `{ watch, deeper, compute, related }` | Watch on YouTube | As in the pack. |
| `ctaLabel` | string | `'Watch · 6:12'` | `compact` only: the play button. |
| `defaultOpen` | boolean | `false` | `compact` only: start open. |

Text props take a string (math, links and bold through `processContent`) or a React element.

## Speed

- Nothing loads from YouTube before the play click. The thumbnail is the static file from
  `public/video-thumbnails` when it exists (`npm run video-thumbs`), otherwise YouTube's.
- The styles are printed once per page.
