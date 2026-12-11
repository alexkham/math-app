# MediaWidget

Part of the learning-widgets pack. Integration, the `media` prop, expand / full screen / embed, the ecosystem links and styling are shared with FactWidget and described in [README.md](README.md).

A video, or any other media, with the material around it:

- an introduction
- chapters
- an explanation
- timestamped notes
- formulas
- a transcript
- free sections (plain or callouts)
- links to the rest of the ecosystem

Chapters, notes, transcript lines and timestamps written anywhere in the text jump the video to that moment. While it plays, the current chapter, note and transcript line are highlighted.

One component, five layouts, chosen with `layout`. Only `title` is required. Every other part shows only when its prop has content.

---

## Contents

1. [Files](#1-files)
2. [Integration](#2-integration)
3. [Quick start](#3-quick-start)
4. [Layouts](#4-layouts)
5. [Props reference](#5-props-reference)
6. [Timestamps](#6-timestamps)
7. [The content parts](#7-the-content-parts)
8. [Media, expand and embed](#8-media-expand-and-embed)
9. [Links](#9-links)
10. [Optional parts: what shows when](#10-optional-parts-what-shows-when)
11. [Recipes](#11-recipes)
12. [Styling](#12-styling)
13. [Troubleshooting](#13-troubleshooting)

---

## 1. Files

```
learning-widgets/media-widget/
├── MediaWidget.jsx         the component, its parts and its five layouts
└── mediaWidgetStyles.js    its styles (classes start with mw-)
```

It uses `learning-widgets/shared/` for the media, the modal, the embed panel, the links and the timestamp controller. See [README.md → Folder](README.md#1-folder).

---

## 2. Integration

```jsx
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget';
```

Dependencies, the pages and app router notes, how styles load, and the hosts YouTube needs: [README.md → Integration](README.md#2-integration).

---

## 3. Quick start

The smallest widget:

```jsx
<MediaWidget title="The transpose in six minutes" media="https://youtu.be/XXXXXXXXXXX" />
```

A full one:

```jsx
<MediaWidget
  layout="split"
  title="The transpose: everything you need in six minutes"
  intro="Six minutes on the one operation you will use in every chapter after this one. The product rule is at [[2:05]]."
  meta={['Level: first course']}
  media={{ url: 'https://youtu.be/XXXXXXXXXXX', duration: '6:12' }}
  chapters={[
    { time: '0:00', title: 'What the transpose does', description: 'Rows become columns.' },
    { time: '0:48', title: 'Transpose of a sum and a scalar' },
    { time: '2:05', title: 'Transpose of a product', description: 'Why the order flips.' },
    { time: '3:30', title: 'Why $A^TA$ is always symmetric' },
  ]}
  notes={[
    { time: '0:20', content: 'Picture the transpose as a reflection across the main diagonal.' },
    { time: '2:30', content: 'The order flips: $(AB)^T = B^TA^T$, not $A^TB^T$.' },
    { content: 'A note without a time.' },
  ]}
  explanation="The transpose $A^T$ turns the rows of $A$ into columns. The one surprise is the product: $(AB)^T = B^TA^T$ (see [[2:05]])."
  formulas={[
    { formula: '$(A^T)^T = A$', label: 'Twice gives back the matrix' },
    { formula: '$(AB)^T = B^TA^T$', label: 'Products: the order flips' },
  ]}
  transcript={[
    { time: '0:00', text: 'Take any matrix, and swap its rows and columns.' },
    { time: '2:05', text: 'Products are different. Watch the order.' },
  ]}
  sections={[
    { style: 'prereq', content: 'You need matrix multiplication. Nothing else.' },
    { title: 'Transpose of a product', time: '2:05', content: 'The sizes only fit this way.' },
    { style: 'idea', content: '$(A^TA)^T = A^TA$.' },
    { style: 'mistake', content: 'Writing $(AB)^T = A^TB^T$.' },
    { style: 'try', content: 'Is $AA^T$ symmetric too?', answer: 'Yes: $(AA^T)^T = AA^T$.' },
  ]}
  links={{
    deeper: { url: 'https://linearalgebranotes.com/transpose', label: 'The transpose, in depth' },
    compute: { url: 'https://calculatematrix.com/transpose', label: 'Transpose calculator' },
    related: [{ url: '/linear-algebra/matrix/types#ata-and-aat-are-always-symmetric', label: 'Fact: $A^TA$ is always symmetric' }],
  }}
/>
```

---

## 4. Layouts

| `layout` | Demo | Shape | Best for |
|---|---|---|---|
| `lesson` (default) | 1 | Card: media on top, title, chapter chips, then tabs | A lesson video in the flow of a page |
| `split` | 2 | Media and title on the left; chapters / notes / transcript in a side panel; explanation and formulas below | Long videos people navigate; following along with the transcript |
| `sections` | 3 | Media and its chapters in a column beside the text (a wide media goes on top) | A Short, or a tool, with sections around it |
| `article` | 4 | Title, intro, media, then the text with sections tied to the video; chapters in a sticky aside | Reading and watching together |
| `compact` | 5 | One bar in the text; opens into everything | Optional videos on dense pages |

### Where each part goes

| Part | `lesson` | `split` | `sections` | `article` | `compact` |
|---|---|---|---|---|---|
| media | top, full bleed | left column | beside the text if tall; on top otherwise | under the intro | drawer, left |
| `intro` | under the title | under the title | under the title | under the title | drawer, top |
| `chapters` | chips under the title | side panel tab | list under the media (chips if the media is on top) | sticky aside | drawer, beside the media |
| `explanation` + `sections` | tab "Explanation" | below, left | main column | main column | drawer |
| `notes` | tab "Notes" (with count) | side panel tab | main column | main column | drawer |
| `formulas` | tab "Formulas" | below, right | main column | main column | drawer |
| `transcript` | tab "Transcript" (scrolls itself) | side panel tab (scrolls itself) | folded at the end | folded at the end | folded at the end |
| `tabs` (extra) | more tabs | below, left | blocks | blocks | blocks |
| `links` | footer | footer | after the text | after the text | drawer, end |

Every layout has ⤢ expand and ⛶ full screen on the media.

---

## 5. Props reference

| Prop | Type | Default | Notes |
|---|---|---|---|
| `layout` | `'lesson' \| 'split' \| 'sections' \| 'article' \| 'compact'` | `'lesson'` | Unknown values fall back to `lesson`. |
| `title` | string or element | **required** | |
| `id` | string | slug of the title | Anchor id. |
| `kicker` | string | `'Short'` for a YouTube Short, otherwise `'Lesson'` | The small label above the title. `''` hides it. |
| `intro` | string or element | none | A paragraph under the title. |
| `meta` | string[] or `false` | auto | The grey line under the title. Auto: duration ("6:12 video" / "0:48 Short") and the number of chapters. An array adds items after those; `false` hides the line. |
| `media` | string, element or object | none | See [README.md → The `media` prop](README.md#5-the-media-prop). |
| `chapters` | `[{ time, title, description }]` | `[]` | `time` is required; items without one are dropped. Sorted by time. |
| `notes` | `[{ time, content }]` | `[]` | `time` is optional. |
| `explanation` | string or element | none | |
| `formulas` | `[{ formula, label }]` | `[]` | `formula` is required. |
| `transcript` | `[{ time, text }]` | `[]` | `time` is optional; a line without one cannot be clicked. |
| `sections` | `[{ title, content, style, time, answer, answerLabel, id }]` | `[]` | `content` is required. See [7.6](#76-sections). |
| `tabs` | `[{ label, content }]` | `[]` | More panels of your own. |
| `links` | `{ watch, deeper, compute, related }` | none | See [9](#9-links). |
| `labels` | object | | Rename the parts: `{ explanation, notes, formulas, transcript, chapters, links }`. |
| `autoScroll` | boolean | `true` | The transcript scrolls itself to the current line (`lesson`, `split`). |
| `expandable` | boolean | `true` | ⤢ and the modal. |
| `embed` | boolean | `true` | The embed button in the modal. |
| `defaultOpen` | boolean | `false` | `compact`: start open. |

**Times** can be written `'2:05'`, `'1:02:05'` or as a number of seconds (`125`).

---

## 6. Timestamps

### 6.1 What jumps the video

| Where | How |
|---|---|
| A chapter | click it |
| A note with `time` | its ▶ timestamp |
| A transcript line with `time` | click the line |
| A section with `time` | the ▶ timestamp in its heading |
| Anywhere in text | write `[[2:05]]` |

`[[m:ss]]` and `[[h:mm:ss]]` work in every text prop: `intro`, `explanation`, note `content`, section `content` and `answer`, transcript `text`, `tabs` content.

```jsx
explanation="The order flips, as you can see at [[2:05]] and again in the recap at [[5:40]]."
```

A token becomes a red ▶ 2:05 pill.

### 6.2 What happens on a jump

1. In `compact`, the drawer opens.
2. The video jumps to the moment and plays. If it had not started yet, it starts there.
3. If the video is scrolled out of view, the page scrolls it back into view.
4. When the modal is open, the jump happens in the modal's video.

### 6.3 What follows the video

While the video plays, these are highlighted:
- the current chapter (list or chip)
- the current note: the last one whose time has passed
- the current transcript line

In `lesson` and `split`, the transcript also scrolls inside its own box to keep the current line in view, without moving the page. `autoScroll={false}` stops that.

### 6.4 Which media can do this

| Media | Seek | Follow |
|---|---|---|
| YouTube | yes, through YouTube's player API | yes |
| Video file | yes, natively | yes |
| Image, iframe, component | no; timestamps do nothing | no |

If YouTube's API script cannot load, the video still plays. Timestamps then restart it at the right moment instead of seeking, and nothing is highlighted. See [README.md → Behaviour notes](README.md#11-behaviour-notes).

---

## 7. The content parts

### 7.1 Chapters

```jsx
chapters={[
  { time: '0:00', title: 'What the transpose does', description: 'Rows become columns.' },
  { time: '2:05', title: 'Transpose of a product' },
]}
```

`description` shows in the `split` panel's list; the compact lists, the chips and the modal show titles only.

### 7.2 Notes

```jsx
notes={[
  { time: '2:30', content: 'The order flips: $(AB)^T = B^TA^T$.' },
  { content: 'A note with no time is shown plain.' },
]}
```

### 7.3 Explanation

One block of text or an element. In `lesson` it opens the first tab; elsewhere it starts the main text. Sections follow it.

### 7.4 Formulas

```jsx
formulas={[
  { formula: '$(AB)^T = B^TA^T$', label: 'Products: the order flips' },
  { formula: '$$\\sum_{k} a_{ik} b_{kj}$$' },
]}
```

A grid of cards. `label` is the small grey line.

### 7.5 Transcript

```jsx
transcript={[
  { time: '0:00', text: 'Take any matrix, and swap its rows and columns.' },
  { time: '0:14', text: 'The first row becomes the first column.' },
]}
```

### 7.6 Sections

Free blocks, each with a heading and any content. `style` turns a section into a callout:

| `style` | Looks like | Default heading |
|---|---|---|
| none / `'plain'` | heading + text | `title` |
| `'idea'` | blue box, thick left edge | Key idea |
| `'mistake'` | dashed outline | Common mistake |
| `'try'` | teal box | Try it yourself |
| `'prereq'` | light outline | Before you watch |
| `'note'` | grey box | Note |

| Field | Meaning |
|---|---|
| `title` | heading. For callouts it replaces the default heading. |
| `content` | the text (required) |
| `time` | a ▶ timestamp in the heading |
| `answer` | a folded "Show the answer" under the content (useful with `try`) |
| `answerLabel` | the fold's label (default "Show the answer") |
| `id` | an anchor id for linking to the section |

```jsx
sections={[
  { style: 'prereq', content: 'You need matrix multiplication. Nothing else.' },
  { title: 'Transpose of a product', time: '2:05', content: 'The sizes only fit this way.' },
  { style: 'try', content: 'Is $AA^T$ symmetric too?', answer: 'Yes: $(AA^T)^T = AA^T$.' },
]}
```

### 7.7 Extra tabs

```jsx
tabs={[{ label: 'Exercises', content: <ExerciseList topic="transpose" /> }]}
```

In `lesson` these are more tabs; in other layouts, labelled blocks after the main text.

### 7.8 Renaming the parts

```jsx
labels={{ explanation: 'The idea', notes: 'Key points', transcript: 'Read along' }}
```

In `compact`, the toggle button uses the `notes` label.

---

## 8. Media, expand and embed

- **Media types:** any type works. See [README.md → The `media` prop](README.md#5-the-media-prop).
  - YouTube and video files get timestamps ([6.4](#64-which-media-can-do-this)).
  - A React element shows your tool with the sections around it.
- **Expand (⤢):** opens the modal.
  - Beside the media: the title, the chapters (clickable, highlighted) and the links.
  - The modal continues from the moment the inline video was at.
  - When it closes, the inline video is at the same moment, paused.
- **Full screen (⛶):** on the media and in the modal.
- **Embed (`</>`):** in the modal. For a video, the start time is filled in with the current moment.

See [README.md → Expand, full screen and embed](README.md#6-expand-full-screen-and-embed).

---

## 9. Links

```jsx
links={{
  deeper: { url: 'https://linearalgebranotes.com/transpose', label: 'The transpose, in depth' },
  compute: { url: 'https://calculatematrix.com/transpose', label: 'Transpose calculator' },
  related: [{ url: '/linear-algebra/matrix/types#…', label: 'Fact: $A^TA$ is always symmetric' }],
}}
```

- For a YouTube video, an "Open on YouTube" link is added automatically. Set `watch` to change it, for example to point to a playlist.
- `related` takes any number of links, in the site blue. This is how a lesson links to its facts.

Full description: [README.md → Ecosystem links](README.md#7-ecosystem-links).

---

## 10. Optional parts: what shows when

The rule: **a part renders only when its prop has content.** An empty string, `null`, `[]` or a missing prop counts as not given. A container that would be empty is left out.

| Given | Result |
|---|---|
| `title` only | the title in a card (`compact`: the bar alone, with no button) |
| no `media` | no player; timestamps do nothing; `compact` has no thumbnail |
| no `chapters` | no chips, no chapter tab, no aside; `article` and `sections` use the full width |
| one tab's worth of content | no tab bar; the content shows under its label |
| no side-panel content (`split`) | the media takes the full width |
| no `formulas` (`split`) | the explanation takes the full width below |
| no `links` | no footer |
| `meta={false}` | no grey line under the title |

---

## 11. Recipes

### A lesson in the flow of a page

```jsx
<MediaWidget
  title="Eigenvalues, geometrically"
  media={{ url: 'https://youtu.be/XXXXXXXXXXX', duration: '8:40' }}
  chapters={[{ time: 0, title: 'Directions that stay put' }, { time: 155, title: 'Stretching factors' }]}
  explanation="An eigenvector keeps its direction; the eigenvalue says by how much it stretches."
/>
```

### Follow along with the transcript

```jsx
<MediaWidget layout="split" title="…" media="https://youtu.be/…" chapters={…} transcript={…} notes={…} />
```

### A Short with a lesson around it

```jsx
<MediaWidget
  layout="sections"
  title="Why $A^TA$ is always symmetric"
  media="https://www.youtube.com/shorts/XXXXXXXXXXX"
  chapters={[{ time: 0, title: 'The claim' }, { time: 12, title: 'One example' }, { time: 28, title: 'The algebra' }]}
  sections={[
    { title: 'The idea', content: 'Any shape of $A$. The example is at [[0:12]], the proof at [[0:28]].' },
    { style: 'idea', content: '$(A^TA)^T = A^TA$.' },
    { style: 'try', content: 'What size is $AA^T$ when $A$ is $3 \\times 2$?', answer: '$3 \\times 3$.' },
  ]}
/>
```

### One of your tools with explanations

```jsx
<MediaWidget
  layout="sections"
  kicker="Interactive"
  title="Drag a vector through a matrix"
  media={{ content: <MatrixTransformVisualizer />, shape: 'tall' }}
  sections={[
    { title: 'What to try', content: 'Set the matrix to a rotation and drag the vector around the circle.' },
    { style: 'note', content: 'Eigenvectors are the directions that do not turn.' },
  ]}
/>
```

Use `shape: 'tall'` to keep a tool beside the text; leave it out to put it on top.

### Reading and watching together

```jsx
<MediaWidget layout="article" title="…" intro="…" media="https://youtu.be/…" chapters={…}
  sections={[{ title: 'What the transpose does', time: '0:00', content: '…' }, { title: 'Transpose of a product', time: '2:05', content: '…' }]}
  transcript={…}
/>
```

### An optional video on a dense page

```jsx
<p>If the transpose is new to you, the six-minute lesson covers all of it:</p>
<MediaWidget layout="compact" title="The transpose in six minutes" media="https://youtu.be/…" chapters={…} notes={…} />
```

### A fact and its lesson, linked both ways

```jsx
<FactWidget
  title="$A^TA$ is always symmetric"
  media="https://www.youtube.com/shorts/…"
  links={{ related: [{ url: '#the-transpose', label: 'The full lesson on the transpose' }] }}
/>

<MediaWidget
  id="the-transpose"
  title="The transpose: everything you need"
  media="https://youtu.be/…"
  links={{ related: [{ url: '#ata-is-always-symmetric', label: 'Fact: $A^TA$ is always symmetric' }] }}
/>
```

### Data-driven

```jsx
const LESSONS = [{ title: '…', media: '…', chapters: […], notes: […] }, /* … */];
{LESSONS.map((l) => <MediaWidget key={l.title} layout="lesson" {...l} />)}
```

---

## 12. Styling

- **Its own styles:** `media-widget/mediaWidgetStyles.js` (`MEDIA_WIDGET_CSS`). Classes start with `mw-`; each widget is a `<section class="mw-root">`.
- **Palette and site colours:** shared. See [README.md → Styling](README.md#9-styling-and-colours).
- **One widget only:** target its id:

  ```css
  #the-transpose .mw-title { font-size: 1.6rem; }
  #the-transpose .mw-split-panel { max-height: 600px; }
  ```

- **Breakpoints:**
  - 820px: `split` and `article` drop to one column.
  - 700px: `sections` and `compact` stack.

---

## 13. Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Chapters do not show | A chapter needs `time` and `title`. |
| `[[2:05]]` shows as text | It needs two square brackets each side and `m:ss`. Times without a colon (`[[125]]`) are not read. |
| Timestamps do nothing | The media is an image, iframe or component; only videos can be sought. |
| Timestamps restart the YouTube video instead of seeking, and nothing is highlighted | YouTube's player API script is blocked. See [README.md → Behaviour notes](README.md#11-behaviour-notes). |
| A video file always jumps back to 0:00 | The server does not answer range requests. |
| The transcript moves the whole page | It should not: it scrolls only inside its box. If its box has no height limit, set one: `.mw-scrollbox { max-height: 300px; }`. |
| Other issues (math, backslashes, app router) | See [README.md → Troubleshooting](README.md#12-troubleshooting). |
