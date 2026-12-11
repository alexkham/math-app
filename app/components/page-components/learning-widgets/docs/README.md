# Learning widgets

Two components for learnmathclass.com and the ecosystem around it (YouTube, linearalgebranotes.com, calculatematrix.com), built on one shared media layer.

| Component | What it is | Docs |
|---|---|---|
| **FactWidget** | One fact: the text that leads to it, the claim, why it is true, media and links. Five layouts. | [FactWidget.md](FactWidget.md) |
| **MediaWidget** | A video (or any media) with the material around it: chapters, explanation, timestamped notes, formulas, transcript, free sections and links. Timestamps jump the video. Five layouts. | [MediaWidget.md](MediaWidget.md) |

This file covers what both share: the folder, integration, the `media` prop, expand / full screen / embed, the ecosystem links, styling and behaviour.

---

## Contents

1. [Folder](#1-folder)
2. [Integration](#2-integration)
3. [Quick start](#3-quick-start)
4. [Which widget](#4-which-widget)
5. [The `media` prop](#5-the-media-prop)
6. [Expand, full screen and embed](#6-expand-full-screen-and-embed)
7. [Ecosystem links](#7-ecosystem-links)
8. [Text and math](#8-text-and-math)
9. [Styling and colours](#9-styling-and-colours)
10. [The shared layer, for extending](#10-the-shared-layer-for-extending)
11. [Behaviour notes](#11-behaviour-notes)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. Folder

Put the whole folder at `app/components/page-components/learning-widgets/`.

```
learning-widgets/
├── shared/                     used by both widgets
│   ├── Media.jsx               inline media, expand modal, embed panel, icons
│   ├── mediaUtils.js           media detection, YouTube helpers, embed code, time helpers
│   ├── mediaController.js      timestamps ↔ video: seek, current time, following
│   ├── parts.jsx               has, rich, ecosystem links
│   └── widgetStyles.js         styles for media, modal, embed, links; SITE_COLORS
├── fact-widget/
│   ├── FactWidget.jsx
│   └── factWidgetStyles.js
├── media-widget/
│   ├── MediaWidget.jsx
│   └── mediaWidgetStyles.js
└── docs/
    ├── README.md               this file
    ├── FactWidget.md
    └── MediaWidget.md
```

If an earlier copy of FactWidget is in `app/components/page-components/facts/fact-widget/`, delete it and change its imports to the path below. This pack replaces it, with the same props.

---

## 2. Integration

### 2.1 Imports

```jsx
import FactWidget from '@/app/components/page-components/learning-widgets/fact-widget/FactWidget';
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget';
```

### 2.2 Dependencies

Nothing to install. Everything used already exists in the repo:

| Dependency | Used for |
|---|---|
| `react`, `react-dom` | the components; `createPortal` for the modal |
| `@/app/utils/contentProcessor` → `processContent` | math, links and bold in every text prop |
| `@/app/utils/factBlocks.mjs` → `FACT_COLORS`, `factSlug`, `FACTS_SECTION_ID`, `FACT_LIST_LINK_ATTR` | palette, anchor ids, the facts-list link |

The `@/` alias comes from `jsconfig.json`.

From outside the site, the widgets load only YouTube: thumbnails from `i.ytimg.com`, the player from `youtube-nocookie.com`, and, in MediaWidget, YouTube's player API script from `youtube.com/iframe_api`. Nothing from YouTube loads before play is clicked except the thumbnail. If your site sets a Content-Security-Policy, allow those hosts.

### 2.3 Pages router (`pages/`)

Nothing extra. The widgets render on the server; the modal, full screen and the YouTube player API run in the browser only.

### 2.4 App router (`app/`)

The widgets use state, so in the app router they must be client components. Add `'use client';` as the first line of `FactWidget.jsx`, `MediaWidget.jsx` and `shared/Media.jsx`. It does no harm in the pages router.

### 2.5 Styles

There is no CSS file to import. Each widget renders a `<style>` tag with the shared styles plus its own, the same approach `FactsList` uses. Classes start with `fw-` (shared and FactWidget) and `mw-` (MediaWidget), so they do not clash with the site.

---

## 3. Quick start

```jsx
<FactWidget
  title="$A^TA$ and $AA^T$ are always symmetric"
  why="$(A^TA)^T = A^T(A^T)^T = A^TA$."
  media="https://www.youtube.com/shorts/XXXXXXXXXXX"
/>

<MediaWidget
  layout="split"
  title="The transpose: everything you need in six minutes"
  media={{ url: 'https://youtu.be/XXXXXXXXXXX', duration: '6:12' }}
  chapters={[
    { time: '0:00', title: 'What the transpose does' },
    { time: '2:05', title: 'Transpose of a product' },
  ]}
  notes={[{ time: '2:30', content: 'The order flips: $(AB)^T = B^TA^T$.' }]}
  explanation="The transpose turns rows into columns. The product rule is at [[2:05]]."
/>
```

Only `title` is required in either widget. Every other part shows only when its prop has content.

---

## 4. Which widget

| You have | Use |
|---|---|
| A short, sharp observation, possibly with a Short about it | **FactWidget** |
| A lesson video with chapters, notes or a transcript | **MediaWidget** |
| An interactive tool or a diagram with explanations around it | **MediaWidget** (`media={<Tool />}`, `sections`) |
| A fact whose video is long, with chapters | **FactWidget** for the fact, linking to a **MediaWidget** with `links.related` |

They share the `media` prop, the modal, the embed panel, the links and the look, so either can hold any media.

---

## 5. The `media` prop

### 5.1 Forms the `media` prop takes

```jsx
// 1. A link: the type is detected
media="https://www.youtube.com/shorts/XXXXXXXXXXX"   // YouTube Short
media="https://youtu.be/XXXXXXXXXXX"                 // YouTube video
media="/videos/ata-symmetric.mp4"                   // video file
media="/images/ata-symmetric.svg"                   // image
media="https://www.desmos.com/calculator/abcd1234"  // any other URL → iframe

// 2. A React element: any component, such as a visual tool
media={<MatrixTransposeVisualizer size={3} />}

// 3. An object: the link or element plus options
media={{ url: 'https://youtu.be/XXXXXXXXXXX', title: 'Gram matrices', duration: '6:12', start: 30 }}
```

### 5.2 Type detection

| Source | Type |
|---|---|
| `youtube.com/shorts/…` | `youtube`, tall |
| `youtu.be/…`, `youtube.com/watch?v=…`, `youtube.com/embed/…`, a bare 11-character id | `youtube`, wide |
| ends in `.mp4 .webm .ogg .ogv .mov .m4v` | `video` |
| ends in `.png .jpg .jpeg .gif .webp .avif .svg` | `image` |
| a React element, or `content` in the object | `component` |
| any other URL | `iframe` |

Set `type` yourself when the URL does not show it, for example an image served from an API route: `{ type: 'image', src: '/api/diagram?id=7' }`.

### 5.3 Object fields

| Field | Applies to | Meaning |
|---|---|---|
| `type` | all | `'youtube' \| 'video' \| 'image' \| 'iframe' \| 'component'` (detected if omitted) |
| `url` or `src` | all but component | the source |
| `id` | youtube | a YouTube id instead of a link |
| `content` | component | the React element |
| `shape` | all | `'wide'` 16:9 · `'tall'` 9:16 · `'square'` 1:1 · `'auto'` natural height |
| `ratio` | all | any ratio, such as `'4/3'` or `'21/9'`; overrides `shape` and sets it (taller than wide → `tall`) |
| `title` | all | text over the poster, the modal label, the embed title. Plain text. |
| `caption` | all | line under the media; also shown in the modal |
| `duration` | youtube, video | shown on the poster and the buttons, e.g. `'0:48'` |
| `start` | youtube, video | start time in seconds |
| `poster` | youtube, video, iframe | your own poster image. For an iframe it also delays loading until it is clicked. |
| `alt` | image | alt text (defaults to `title`) |
| `label` | all | corner tag; default `SHORT` / `VIDEO` for videos, none for the rest. `''` hides it. |
| `fit` | image | `'contain'` (default) or `'cover'` when the image has a fixed shape |
| `allow` | iframe | the iframe `allow` attribute (default `'fullscreen'`) |

### 5.4 Default shapes

| Type | Default shape |
|---|---|
| YouTube Short | `tall` |
| YouTube video | `wide` |
| video file | `wide` |
| iframe | `wide` |
| image | `auto` (its own proportions) |
| component | `auto` (its own height) |

In both widgets, `shape: 'tall'` is what moves media beside the text. Everything else goes full width.

### 5.5 How each type behaves

| Type | Inline | Loads |
|---|---|---|
| `youtube` | thumbnail, play button, title, duration; play swaps in the YouTube player | on click; nothing from YouTube loads before |
| `video` | native player with controls | metadata only, until played |
| `image` | the image | lazily, when near the screen |
| `iframe` | the page | lazily; with `poster`, only on click |
| `component` | your component, live | with the page |

YouTube thumbnails come from `i.ytimg.com`. Shorts try the vertical thumbnail first; regular videos try the largest one. If none loads, a blue gradient stays as the poster. Pass `poster` to use your own image.

### 5.6 Media label

FactWidget uses this label on its `rail` and `compact` buttons and its `expanded` heading (`mediaLabel` overrides it). Defaults:

| Type | Label |
|---|---|
| youtube, video | Watch |
| image | Look |
| iframe | Try it |
| component | Explore |


---

## 6. Expand, full screen and embed

### 6.1 Expand (⤢)

Every media has ⤢ in its corner, unless `expandable={false}`. It opens a dialog over a dimmed page:

- The media plays or shows at a large size. A YouTube video starts at once.
- Beside it or under it: in FactWidget, the claim and the links; in MediaWidget, the title, the chapters (click to jump) and the links.
- MediaWidget keeps the time: the modal starts where the inline video was, and when it closes, the inline video is at the same moment, paused.
- It closes with Esc, a click outside, or ×. Focus goes back to where it was.
- The page does not scroll while it is open.
- On phones it fills the screen.

### 6.2 Full screen (⛶)

On the inline media and in the modal bar. It uses the browser's full-screen API, with the Safari prefix included. YouTube's and the video player's own full-screen buttons also work.

### 6.3 Embed (`</>`)

In the modal bar, when `embed` is on and the media can be loaded by another site (everything except `component`). The panel has:

| Option | Values |
|---|---|
| Width | Responsive (up to Large), Large, Small. Pixel sizes depend on the shape: wide 640/400, tall 360/270, square 480/320. |
| Start at | Beginning or a custom time (`1:30`, `90`). Only for regular YouTube videos and video files. |

Then the embed code with **Copy code**, a **Copy link** button, and a preview.

| Type | Embed code | Copy link |
|---|---|---|
| youtube | `<iframe>` with YouTube's own player (`youtube-nocookie.com`) | `youtu.be/<id>` (with `?t=` for a start time), or `youtube.com/shorts/<id>` |
| video | `<video controls>` with your file's absolute URL | the file URL |
| image | `<img>` | the image URL |
| iframe | `<iframe>` of the page | the page URL |

Relative sources (`/videos/x.mp4`) are turned into absolute URLs from the current page, so the code works on other sites. A YouTube embed counts views on your channel.

To hide the embed button for one widget: `embed={false}`. In MediaWidget, the start time is filled in with the moment the video is at.

---

## 7. Ecosystem links

```jsx
links={{
  watch:   { url: 'https://youtu.be/XXXXXXXXXXX', label: 'Watch the full lesson' },
  deeper:  { url: 'https://linearalgebranotes.com/gram-matrices', label: 'Gram matrices, from every angle' },
  compute: { url: 'https://calculatematrix.com/matrix-multiplication', label: 'Compute $A^TA$ step by step' },
  related: [{ url: '/linear-algebra/matrix/types#ata-and-aat-are-always-symmetric', label: 'Fact: $A^TA$ is always symmetric' }],
}}
```

- `related` is a list of more links in the site blue (a fact, another lesson): `related: [{ url, label, sub, icon, kicker }]`.
- Each key is optional. A key can also be just a URL: `deeper: 'https://linearalgebranotes.com/…'`.
- `watch` defaults to the media's YouTube page when the media is a YouTube video. Set `watch` to link a different video, for example a long lesson while the media is a Short.
- `label` defaults: "Watch the 0:48 Short" or "Watch the 6:12 video", "Go deeper", "Compute".
- `sub`, the small grey line, defaults to the site's host name ("linearalgebranotes.com"), or "YouTube · LearnMathClass".
- Labels go through `processContent`, so `$A^TA$` works.
- External links open in a new tab.

Site colours: Watch is YouTube red; Go deeper is navy `#1E3A8A`; Compute is blue-teal `#0E7C86`.

---

## 8. Text and math

Every text prop in both widgets takes a **string** or a **React element**.

- A string goes through `processContent`, like the other blocks: `$inline$`, `$$display$$`, `[link](url)`, `**bold**`.
- An element is rendered as it is: a table, a diagram, a component.

Backslashes: inside a JSX attribute string (`why="..."`), write `\begin` and `\\` once. Inside a JavaScript string (`why={'...'}` or an object field), write them twice: `'\\begin'`, `'\\\\'`.

MediaWidget adds one thing: `[[2:05]]` anywhere in its text becomes a timestamp that jumps the video. See [MediaWidget.md](MediaWidget.md#6-timestamps).

---

## 9. Styling and colours

- **Palette:** `FACT_COLORS` in `app/utils/factBlocks.mjs` (`main`, `bg`, `title`, `soft`, `link`, `muted`). Every fact block and both widgets follow it.
- **Site colours:** `SITE_COLORS` in `shared/widgetStyles.js`. Watch is YouTube red `#e62117`, Go deeper is navy `#1E3A8A`, Compute is blue-teal `#0E7C86`.
- **Where each style lives:**

  | File | Styles |
  |---|---|
  | `shared/widgetStyles.js` → `SHARED_WIDGET_CSS` | media, modal, embed panel, links |
  | `fact-widget/factWidgetStyles.js` → `FACT_WIDGET_CSS` | the fact block and its layouts |
  | `media-widget/mediaWidgetStyles.js` → `MEDIA_WIDGET_CSS` | chapters, notes, formulas, transcript, sections, layouts |

- **One widget only:** target its id, for example `#the-transpose .mw-title { font-size: 1.6rem; }`.

---

## 10. The shared layer, for extending

To build a third widget on the same layer:

```jsx
import { MediaView, MediaModal } from '../shared/Media';
import { resolveMedia } from '../shared/mediaUtils';
import { useMediaController, useMediaTime } from '../shared/mediaController';
import { resolveLinks, Links, rich } from '../shared/parts';
import { SHARED_WIDGET_CSS } from '../shared/widgetStyles';

const m = resolveMedia(media);
const controller = useMediaController();              // only if timestamps should drive the video
const { time, playing, started } = useMediaTime(controller);

<MediaView media={m} controller={controller} onExpand={() => setOpen(true)} />
<MediaModal open={open} onClose={() => setOpen(false)} media={m} controller={controller} side={<MySidePanel />} />
controller.seek(125);                                 // from any button
```

| Export | File | What it does |
|---|---|---|
| `MediaView` | Media.jsx | Inline media of any type with ⤢ and ⛶. With `controller`, it can be sought and reports its time. |
| `MediaModal` | Media.jsx | The expanded view. `side` replaces the default side panel; `controller` keeps the time. |
| `MediaEmbedPanel` | Media.jsx | The embed panel on its own. |
| `resolveMedia` | mediaUtils.js | Turns the `media` prop into one object (type, shape, ratio, …). |
| `embedCode`, `shareUrl`, `formatTime`, `toSeconds` | mediaUtils.js | Embed HTML, share link, `125 ↔ '2:05'`. |
| `useMediaController`, `useMediaTime`, `currentIndex` | mediaController.js | Seek, follow the time, find the current item in a list. |
| `resolveLinks`, `Links` | parts.jsx | Ecosystem links. |

---

## 11. Behaviour notes

- **Server rendering:** everything renders on the server except the modal, which mounts in the browser into `document.body`.
- **YouTube in FactWidget** is a plain embed that loads on click.
- **YouTube in MediaWidget** goes through YouTube's player API, so timestamps can seek it and the widget can follow its time. If that script cannot load (blocked by an extension or a policy), the video still plays as a plain embed; the timestamps then restart it at the right moment instead of seeking smoothly, and highlighting does not follow.
- **Video files** seek and report natively in both widgets. Serve them with range requests (any normal web server or CDN does), or seeking jumps back to the start.
- **Several widgets on a page:** each has its own state, modal and video. Each carries a copy of its styles (about 25–35 KB before compression). On a page with very many widgets, you can render the CSS strings once in a global `<style>` instead.
- **Accessibility:**
  - Tabs use `role="tab"` and `aria-selected`.
  - Buttons have labels, and the modal is a `role="dialog"` with `aria-modal`.
  - Focus moves to Close and comes back afterwards; Esc closes.
- **Autoplay:** media in the modal starts at once. Browsers may start a video file muted, or not at all, until the user interacts with the page.

---

## 12. Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Math shows as raw `$…$` | The prop was an element, not a string; only strings go through `processContent`. |
| `\begin{pmatrix}` breaks | Backslashes; see [8](#8-text-and-math). |
| A link was treated as an iframe | The URL has no file extension. Set `type: 'image'` or `type: 'video'`. |
| A Short shows as wide | Use the `/shorts/` link, or set `shape: 'tall'`. |
| No YouTube thumbnail | The video has no large thumbnail yet, or is private. Set `poster`. |
| Timestamps restart the YouTube video instead of seeking | YouTube's player API script is blocked; see [11](#11-behaviour-notes). |
| Seeking a video file jumps to 0:00 | The server does not answer range requests. |
| Error about hooks in the app router | Add `'use client';`; see [2.4](#24-app-router-app). |
| No embed button in the modal | The media is a React component, or `embed={false}`. |
