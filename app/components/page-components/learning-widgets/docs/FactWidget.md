# FactWidget

Part of the learning-widgets pack. Integration, the `media` prop, expand / full screen / embed, the ecosystem links and styling are shared with MediaWidget and described in [README.md](README.md).

A fact block for learnmathclass.com that carries everything around one fact: the text that leads to it, the claim, why it is true, media (a YouTube video, a video file, an image, an embedded page or any React component) and links to the rest of the ecosystem: YouTube, linearalgebranotes.com and calculatematrix.com.

One component, five layouts, chosen with the `layout` prop. Only `title` is required. Every other part shows only when its prop has content.

---

## Contents

1. [Files](#1-files)
2. [Integration](#2-integration)
3. [Quick start](#3-quick-start)
4. [Layouts](#4-layouts)
5. [Props reference](#5-props-reference)
6. [Content and math](#6-content-and-math)
7. [Media](#7-media)
8. [Modal, full screen and embed](#8-modal-full-screen-and-embed)
9. [Ecosystem links](#9-ecosystem-links)
10. [Optional parts: what shows when](#10-optional-parts-what-shows-when)
11. [Anchors and the facts list](#11-anchors-and-the-facts-list)
12. [Recipes](#12-recipes)
13. [Styling and colours](#13-styling-and-colours)
14. [Behaviour notes](#14-behaviour-notes)
15. [Troubleshooting](#15-troubleshooting)

---

## 1. Files

```
learning-widgets/fact-widget/
├── FactWidget.jsx        the component and its five layouts
└── factWidgetStyles.js   the fact block and layout styles
```

It uses `learning-widgets/shared/` for the media, the modal, the embed panel and the links. See [README.md → Folder](README.md#1-folder).

---

## 2. Integration

```jsx
import FactWidget from '@/app/components/page-components/learning-widgets/fact-widget/FactWidget';
```

Dependencies, the pages router and app router notes, and how styles load: [README.md → Integration](README.md#2-integration).

---

## 3. Quick start

The smallest widget:

```jsx
<FactWidget title="A symmetric matrix must be square" />
```

A full one:

```jsx
<FactWidget
  layout="side"
  title="$A^TA$ and $AA^T$ are always symmetric"
  surprise="$A$ can be any shape and have no symmetry at all. Both products still mirror across their diagonals."
  tags={['Transpose', 'Symmetric matrices']}
  lead="Multiplying a matrix by its own transpose is one of the most common moves in linear algebra: least squares builds $A^TA$, a covariance matrix is $XX^T$."
  example="Take $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \\ 3 & -1 \end{pmatrix}$. Then $A^TA = \begin{pmatrix} 10 & -1 \\ -1 & 6 \end{pmatrix}$."
  why="The transpose of a product reverses the order: $(A^TA)^T = A^T(A^T)^T = A^TA$."
  details={[
    { label: 'Entry by entry', content: 'Entry $(i, j)$ of $A^TA$ is the dot product of columns $i$ and $j$ of $A$.' },
  ]}
  media={{ url: 'https://www.youtube.com/shorts/XXXXXXXXXXX', title: 'Why AᵀA is always symmetric', duration: '0:48' }}
  links={{
    deeper: { url: 'https://linearalgebranotes.com/gram-matrices', label: 'Gram matrices, from every angle' },
    compute: { url: 'https://calculatematrix.com/matrix-multiplication', label: 'Compute $A^TA$ step by step' },
  }}
  builtOn={[{ label: 'Transpose', url: '/linear-algebra/definitions#transpose' }]}
  similar={[{ label: 'A symmetric matrix must be square', url: '/linear-algebra/matrix/types#a-symmetric-matrix-must-be-square' }]}
/>
```

Note: inside a JSX attribute string (`example="..."`), backslashes are taken literally, so write `\begin` and `\\` once. Inside a JavaScript string (`example={'...'}` or an object), write them twice: `'\\begin'`, `'\\\\'`.

---

## 4. Layouts

| `layout` | Demo | Shape | Best for |
|---|---|---|---|
| `tabs` (default) | A | Card: lead-in → bridge line → fact block → tabs → footer | A main fact of a section, with several things to say about it |
| `side` | B | Two columns: text on the left; a tall video and the links on the right | Facts with a Short; pages with room to the side |
| `rail` | C | Numbered steps: Context → Example → The fact → Why → Continue | Teaching flow, when the example should be noticed before the fact is named |
| `compact` | D | One bar in the text flow; opens into a drawer | Dense pages, many facts, readers who may already know it |
| `expanded` | E | D's look, always open; media in its own band under the fact | Facts where the media is the main event |

### Where media goes in each layout

| Layout | Tall media (`shape: 'tall'`, e.g. a Short) | Wide, square or auto media |
|---|---|---|
| `tabs` | beside the claim, inside the fact block | under the claim, inside the fact block, full width |
| `side` | top of the side column | under the fact block, full width |
| `rail` | opens in place when "Watch / Look / Try it / Explore" is clicked | the same |
| `compact` | in the drawer, beside the text | in the drawer, above the explanation |
| `expanded` | band under the fact, beside its title, note and links | band under the fact, full width |

### Where the rest goes

| Part | `tabs` | `side` | `rail` | `compact` | `expanded` |
|---|---|---|---|---|---|
| `lead` | top of the card | top of the main column | step "Context" | sentence above the bar | sentence above the bar |
| `example` | after the lead | after the lead | step "Look at an example" | not shown | not shown |
| `bridge` | line between the lead and the fact | not shown | not shown | not shown | not shown |
| `why` | first tab | under the fact | step "Why it is true" | drawer | body, left column |
| `details` | one tab each | collapsible sections under why | stacked under why | stacked in the drawer | body, next to why |
| `links` | tab "Go further" (cards) | side column (list) | step "Continue" (stripes) | drawer (pills) | under the media (pills) |
| `tags` | chips in the fact block | chips | chips | not shown | in the kicker line above the claim |

---

## 5. Props reference

| Prop | Type | Default | Notes |
|---|---|---|---|
| `layout` | `'tabs' \| 'side' \| 'rail' \| 'compact' \| 'expanded'` | `'tabs'` | Unknown values fall back to `tabs`. |
| `title` | string or element | **required** | The claim. Strings go through `processContent`. |
| `id` | string | `factSlug(title)` | Anchor id and `data-fact`. Set it when the title is an element. |
| `surprise` | string or element | none | The line under the claim. |
| `tags` | string[] | `[]` | Chips. |
| `badge` | boolean | `true` | The FACT badge. |
| `lead` | string or element | none | Text that leads to the fact. |
| `example` | string or element | none | A worked example. |
| `bridge` | string or element | none | Short line between the lead and the fact (`tabs` only; needs `lead` or `example`). |
| `why` | string or element | none | Why it is true. |
| `whyLabel` | string | `'Why it is true'` | Heading or tab name for `why`. |
| `details` | `[{ label, content }]` | `[]` | More sections. Entries without content are dropped. |
| `media` | string, element or object | none | See [README.md → The `media` prop](README.md#5-the-media-prop). |
| `video` | same as `media` | none | Another name for `media`, kept for compatibility. `media` wins if both are given. |
| `mediaLabel` | string | by media type | Button text in `rail` and `compact`, heading in `expanded`. |
| `mediaNote` | string or element | none | A line beside tall media in `expanded`. |
| `links` | `{ watch, deeper, compute, related }` | none | See [README.md → Ecosystem links](README.md#7-ecosystem-links). |
| `builtOn` | `[{ label, url }]` | `[]` | Footer: "Related definitions". |
| `similar` | `[{ label, url }]` | `[]` | Footer: "Similar". |
| `expandable` | boolean | `true` | The ⤢ button and the modal. |
| `embed` | boolean | `true` | The embed button inside the modal. |
| `defaultOpen` | boolean | `false` | `compact`: start with the drawer open. |
| `railTitle` | string | `'Something to notice'` | `rail`: heading. `''` hides it. |
| `summary`, `nolist` | | | Meant for the facts index scripts; the widget does not render them. See [11](#11-anchors-and-the-facts-list). |

---

## 6. Content and math

Every text prop accepts either a **string** or a **React element**.

- A string goes through `processContent`, exactly like the other blocks: `$inline$`, `$$display$$`, links and bold.
- An element is rendered as it is. Use one for anything `processContent` does not cover: a table, a small diagram, a component.

```jsx
why={
  <>
    <p>Transpose the product:</p>
    <MyStepByStep />
  </>
}
```

`details` entries take the same: `{ label: 'Entry by entry', content: <MyTable /> }`.

---

## 7. Media

The `media` prop works the same in both widgets: a YouTube link, a video file, an image, any page (iframe) or a React element, with optional `shape`, `ratio`, `title`, `caption`, `duration`, `start` and `poster`. Full reference: [README.md → The `media` prop](README.md#5-the-media-prop).

In FactWidget:

- In `tabs`, `side`, `compact` and `expanded`, tall media sits beside the text and everything else goes full width. In `rail` it opens in place. Section 4 shows where it goes in each layout.
- `mediaLabel` names the media button in `rail` and `compact` and the heading in `expanded`. The default is Watch, Look, Try it or Explore, by media type. In `compact`, a media `duration` replaces the label on the button.
- `mediaNote` is a line beside tall media in `expanded`.
- YouTube plays as a plain embed that loads on click. FactWidget has no timestamps, so it does not need YouTube's player API.

---

## 8. Modal, full screen and embed

Every media can be expanded (⤢) and shown full screen (⛶). From the modal it can be embedded on another site (`</>`).

- The modal shows the claim and the links beside or under the media.
- `expandable={false}` removes ⤢ and the modal.
- `embed={false}` removes the embed button.

Full description: [README.md → Expand, full screen and embed](README.md#6-expand-full-screen-and-embed).

---

## 9. Ecosystem links

`links={{ watch, deeper, compute, related }}`. `watch` defaults to the media's YouTube page.

| Layout | Links shown as |
|---|---|
| `tabs` | cards in a "Go further" tab |
| `side` | a list in the side column |
| `rail` | the "Continue" step |
| `compact`, `expanded` | pills |

Full description: [README.md → Ecosystem links](README.md#7-ecosystem-links).

---

## 10. Optional parts: what shows when

The rule: **a part renders only when its prop has content.** An empty string, `null`, `[]` or a missing prop all count as "not given". A container that would be empty is left out as well.

| Given | `tabs` | `side` | `rail` | `compact` | `expanded` |
|---|---|---|---|---|---|
| `title` only | fact block | fact block | heading + fact step | bar, no buttons | bar |
| no `lead`/`example` | no lead area, no bridge | no lead area | no Context / Example steps | no sentence above | no sentence above |
| no `why`, no `details` | no tab for them | no why area | no Why step | Why button reads "More", or no buttons at all if the drawer would be empty | no body |
| one tab only | no tab bar; the content shows with its heading | | | | |
| no `links` | no "Go further" tab | side column only if there is tall media | no Continue step | no pills | no pills |
| no `media` | no media | no media; no side column unless there are links | no Watch button | no media button | no media band |
| no `builtOn`, no `similar` | the footer takes no space | | | | |

The footer element is always in the markup, even when empty, so that `FactsList` can reveal its "All facts on this page" link (see 11).

---

## 11. Anchors and the facts list

- The widget renders `<section id="…" data-fact="…" data-fact-layout="…">`. `id` defaults to `factSlug(title)`, the same slug the other fact blocks use, so `#a-symmetric-matrix-must-be-square` links straight to it.
- The "All facts on this page ↓" link is hidden until `FactsList` is on the page, the same as with `Fact` and `FactCard`.

**Not done yet:** `build-facts-index.mjs` finds facts in page source with `extractJsxFacts` in `app/utils/factBlocks.mjs`. That function matches `<Fact …>` tags only (`/<Fact(?=[\s>])/`), so `<FactWidget …>` is not indexed: it does not appear in "Facts on this page" or in `facts.index.json`. Until that function is extended to read `<FactWidget` too, list such facts by hand or keep a `<Fact>` entry for them. Its string props (`id`, `title`, `summary`, `nolist`) are meant for that extension.

---

## 12. Recipes

### A fact with a Short, side layout

```jsx
<FactWidget
  layout="side"
  title="$A^TA$ and $AA^T$ are always symmetric"
  surprise="Any shape of $A$, no symmetry needed."
  why="$(A^TA)^T = A^T(A^T)^T = A^TA$."
  media="https://www.youtube.com/shorts/XXXXXXXXXXX"
  links={{ deeper: 'https://linearalgebranotes.com/gram-matrices' }}
/>
```

### A regular video starting at 1:30, rail layout

```jsx
<FactWidget
  layout="rail"
  title="Row rank equals column rank"
  lead="Rows and columns of a matrix live in different spaces, often of different dimension."
  example="A $3 \times 5$ matrix has rows in $\mathbb{R}^5$ and columns in $\mathbb{R}^3$."
  why="Row reduction keeps the row space and the number of independent columns at the same time."
  media={{ url: 'https://youtu.be/XXXXXXXXXXX', title: 'Why row rank = column rank', duration: '7:40', start: 90 }}
/>
```

### An image with a caption

```jsx
<FactWidget
  layout="tabs"
  title="Rotation matrices have determinant 1"
  media={{ src: '/images/rotation-area.svg', alt: 'Unit square rotated', caption: 'Area does not change under rotation' }}
  why="A rotation keeps every area, so it scales area by 1."
/>
```

### An interactive page (Desmos, GeoGebra, your own HTML)

```jsx
<FactWidget
  layout="expanded"
  title="The eigenvectors of a symmetric matrix are perpendicular"
  media={{ src: 'https://www.desmos.com/calculator/abcd1234', ratio: '4/3', title: 'Drag the matrix entries' }}
  mediaLabel="Try it"
/>
```

### One of your visual tools

```jsx
import TransposeVisualizer from '@/app/components/visualizations/linear-algebra/TransposeVisualizer';

<FactWidget
  layout="compact"
  title="Transposing twice gives back the matrix"
  why="Rows become columns, then columns become rows again."
  media={<TransposeVisualizer />}
/>
```

Give the component a fixed shape when it should keep one, in the inline view and the modal alike:

```jsx
media={{ content: <TransposeVisualizer />, ratio: '16/10', title: 'Transpose visualizer' }}
```

A component has no embed button, because another site cannot load it. Expand and full screen work.

### Many facts on a dense page

```jsx
<FactWidget layout="compact" title="…" why="…" />
<FactWidget layout="compact" title="…" why="…" media="https://www.youtube.com/shorts/…" />
<FactWidget layout="compact" title="…" />
```

### The full ecosystem cluster for one fact

```jsx
<FactWidget
  layout="tabs"
  title="$A^TA$ and $AA^T$ are always symmetric"
  lead="…"
  bridge="which is no accident"
  why="…"
  details={[{ label: 'Entry by entry', content: '…' }]}
  media="https://www.youtube.com/shorts/XXXXXXXXXXX"
  links={{
    watch: { url: 'https://youtu.be/YYYYYYYYYYY', label: 'The full 6-minute lesson' },
    deeper: { url: 'https://linearalgebranotes.com/gram-matrices', label: 'Gram matrices, from every angle' },
    compute: { url: 'https://calculatematrix.com/matrix-multiplication', label: 'Compute $A^TA$' },
  }}
/>
```

### Data-driven: one object per fact

```jsx
const FACTS = [
  { title: '…', why: '…', media: 'https://www.youtube.com/shorts/…', links: { deeper: '…' } },
  { title: '…', why: '…' },
];

{FACTS.map((fact) => <FactWidget key={fact.title} layout="side" {...fact} />)}
```

### Turning things off

```jsx
<FactWidget title="…" media="…" expandable={false} />   // no ⤢, no modal
<FactWidget title="…" media="…" embed={false} />        // modal without the embed button
<FactWidget title="…" badge={false} />                  // no FACT badge
<FactWidget layout="rail" title="…" railTitle="" />     // rail without its heading
<FactWidget title="…" media={{ src: '…', label: '' }} /> // no corner tag on the media
```

---

## 13. Styling and colours

- **FactWidget's own styles:** `fact-widget/factWidgetStyles.js` (`FACT_WIDGET_CSS`). Classes start with `fw-`; each widget is a `<section class="fw-root">`.
- **Palette and site colours:** shared, see [README.md → Styling](README.md#9-styling-and-colours).
- **One widget only:** target its id:

  ```css
  #a-symmetric-matrix-must-be-square .fw-claim { font-size: 1.3rem; }
  ```

- **Breakpoints:**
  - 760px: `side` drops to one column.
  - 640px: tall media moves under the text, and the `compact` buttons go to their own row.

---

## 14. Behaviour notes

- **Each widget's state:** it has its own state and modal.
- **Accessibility:** tabs use `role="tab"` and `aria-selected`.
- **Shared behaviour:** server rendering, YouTube loading, autoplay and accessibility of the modal are covered in [README.md → Behaviour notes](README.md#11-behaviour-notes).

---

## 15. Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Math shows as raw `$…$` | The prop was an element, not a string. Only strings go through `processContent`. |
| `\begin{pmatrix}` breaks | Backslashes: single in JSX attribute strings, doubled in JavaScript strings. See [Quick start](#3-quick-start). |
| A link was treated as an iframe | Its URL has no file extension. Set `type: 'image'` or `type: 'video'`. |
| A Short shows as wide | The link is `youtu.be/…` or `watch?v=…`, which does not say it is a Short. Use the `/shorts/` link or set `shape: 'tall'`. |
| No thumbnail on a YouTube video | The video has no large thumbnail yet, or it is private. Set `poster`. |
| No embed button in the modal | The media is a component, or `embed={false}`. |
| The fact is missing from "Facts on this page" | The index does not read `<FactWidget>` yet. See [11](#11-anchors-and-the-facts-list). |
| Error about hooks in the app router | Add `'use client';` to `FactWidget.jsx` and `shared/Media.jsx`. See [README.md → App router](README.md#24-app-router-app). |
| A component looks squashed in the modal | Give it a shape: `{ content: <X />, ratio: '16/10' }`, or let it size itself with `shape: 'auto'`. |
