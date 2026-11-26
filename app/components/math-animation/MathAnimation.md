# MathAnimation

Animated math on a canvas, written as data. Two components:

- `MathAnimation`: the player alone, with a Play button and a slider.
- `MathAnimationFrame`: a card around the animation with step explanations that follow it, step buttons and a progress bar with one segment per step.

Last updated 2026-11-25.

## Files in this folder

| File | Role |
|---|---|
| `MathAnimation.jsx` | Engine and plain player (default export), plus `renderFrame` and `evalParams` |
| `MathAnimationFrame.jsx` | The card with explanations (default export) |
| `mathAnimationThemes.js` | `themes`, `DEFAULT_THEME`, `resolveTheme`, `mergeTheme` |
| `mathAnimationScenes.js` | Scene factories with explanation steps, layout helpers, ready-made `scenes` |
| `mathAnimationScenesCombinatorics.js` | `permutationsScene`, `combinationsScene`, ready-made `combinatoricsScenes` |
| `mathAnimationFormula.js` | The `formula` object type: LaTeX drawn as real math. Also `formulaSize`, `loadFormulas`, `whenFormulasIdle` |
| `mathAnimationScenesFormula.js` | `derivationScene` and ready-made `formulaScenes` |
| `mathAnimationVideoFrame.js` | `createVideo`: draws the frames of a vertical video (YouTube Short) from a scene |

React, plus `mathjax-full` 3.2.2 for formulas, loaded only on pages where a formula is drawn. Styles are inline, drawing is one `<canvas>`.

## Quick start

```jsx
import MathAnimationFrame from '@/app/components/math-animation/MathAnimationFrame'
import { matrixMultiplyScene } from '@/app/components/math-animation/mathAnimationScenes'

// Build the scene once, outside the component.
const productScene = matrixMultiplyScene({ a: [[2, 0], [1, 3]], b: [[1, 4], [5, 2]] })

export default function Example() {
  return <MathAnimationFrame scene={productScene} title="Matrix product" explanationPosition="bottom" />
}
```

The player alone:

```jsx
import MathAnimation from '@/app/components/math-animation/MathAnimation'
import { scenes } from '@/app/components/math-animation/mathAnimationScenes'

<MathAnimation scene={scenes.derivative} theme="azure" ariaLabel="Secant line turning into the tangent" />
```

## Rules for using it on a page

- Build each scene once, at module level or with `useMemo` keyed on its options. A new scene object restarts the animation, so never call a scene factory inside JSX.
- Never return a scene from `getStaticProps` or `getServerSideProps`: scenes contain functions. Pass plain options (matrices, numbers) and build the scene in the component. A `steps` array of plain `{ at, title, text }` objects may come from `getStaticProps`.
- Keep the explanation in the page or in the steps, not drawn in the canvas. Canvas text is not read by search engines or screen readers. Give every animation an `ariaLabel` (the frame uses `title` if none is given).
- Do not set `height` on matrix and combinatorics scenes; they bring their own.
- Matrix products: keep to matrix × vector or 2×2 · 2×2. See the size guide below. With the step list at the side the canvas is narrower still, so put the explanation at the bottom for a 2×2 · 2×2 product.

## MathAnimationFrame props

| Prop | Default | Meaning |
|---|---|---|
| `scene` | built-in demo | Scene object. Its `steps` are used unless the `steps` prop is given |
| `steps` | `scene.steps` | Explanation steps; replaces the scene's own |
| `title` | none | Heading at the top of the card |
| `explanationPosition` | `'right'` | `'right'`, `'left'`, `'bottom'` or `'top'` |
| `explanationStyle` | `'list'` | `'list'`: all step titles, the current one with its text. `'caption'`: only the current step |
| `explanationWidth` | `240` | Width in px of a side panel |
| `stackBelow` | `640` | Below this card width a side panel moves under the animation and the progress bar gets a row of its own |
| `playback` | `'auto'` | `'auto'` plays through. `'step'` pauses at the end of every step |
| `autoPlay` | `true` | Start playing on mount and when the scene changes |
| `loop` | `false` | Restart at the end |
| `pauseOffscreen` | `true` | Stop advancing while scrolled out of view |
| `theme` | `scene.theme`, then `'sky'` | Canvas theme name or partial theme object |
| `themeOverrides` | none | Partial theme merged last |
| `height` | automatic | Canvas height |
| `renderText` | `(text) => text` | Turns a step's text into what is rendered, for example the site's own text renderer |
| `ui` | see "On this site" | Colours and shape of the card |
| `labels` | English | Text of the controls: `play`, `pause`, `replay`, `previous`, `next`, `timeline`, `step(index, total)` |
| `ariaLabel` | `title` | Accessible label for the canvas |
| `style` | none | Style object merged onto the card |

Controls: clicking a step jumps to it and plays; the arrow buttons move one step (back first returns to the start of the current step); the progress bar can be clicked or dragged; with focus on the bar the left and right arrow keys move by step.

The card keeps one height while playing: the panel reserves room for the longest step text.

## MathAnimation props

| Prop | Default | Meaning |
|---|---|---|
| `scene` | built-in demo | Scene object |
| `theme`, `themeOverrides` | `scene.theme`, then `'sky'` | As above |
| `height` | `scene.height`, then `380` | Canvas height. Width is always 100% of the parent |
| `autoPlay`, `loop`, `pauseOffscreen` | `true`, `false`, `true` | As above |
| `controls` | `true` | Show the Play button and the slider |
| `ariaLabel` | `'Math animation'` | Accessible label for the canvas |
| `style` | none | Style object for the wrapper `div` |

## Steps

```js
steps: [
  { at: 0,    title: 'Set up',        text: 'The matrix acts on the vector.' },
  { at: 0.14, title: 'Row 1, pair 1', text: 'Take 1 from row 1 and 5 from the vector.' },
]
```

- `at` is the position on the clock, 0 to 1, where the step begins. A step lasts until the next one starts.
- The first step starts at 0; steps are in increasing order.
- `title` is plain text. `text` goes through `renderText`.
- Math in a step's text is written between `$` signs, as in the site's content: `'Start with $f(x) = x^2$.'`. On a page it shows as math when `renderText={processContent}` is passed; without it the `$` signs show as typed. In an exported video it is always drawn as math.
- The frame draws the picture and picks the step from the same clock, so they cannot drift apart. What can go wrong is the data: use the same numbers for `at` as the `start` of the tracks the step describes. Nothing checks this for you.
- The plain player ignores `steps`.

To reword only some steps, map over `scene.steps` and pass the result as the `steps` prop.

## Included scenes

All factories take an options object and return a scene with `steps` built from those options.

| Factory | File | Options (default) |
|---|---|---|
| `matrixMultiplyScene` | scenes | `a` ([[1, -3], [2, 4]]), `b` ([5, 7]), `collapse` (true), `stepMs` (2200), `stepDetail`, `size` (28), `rowGap` (70), `arc` (26) |
| `linearTransformScene` | scenes | `matrix` ([2, 1, -1, 1]), `duration` (7000), `ghost` (true) |
| `derivativeScene` | scenes | `fn`, `a` (1.2), `h0` (2), `domain`, `view`, `duration` (9000) |
| `riemannScene` | scenes | `fn`, `from` (0.5), `to` (3.9), `steps` ([4, 8, 16, 32, 64], the rectangle counts), `domain`, `view`, `duration` (9000) |
| `permutationsScene` | combinatorics | `items` (['A', 'B', 'C']), `stepMs` (1500), `size` (28), `arc` (22) |
| `combinationsScene` | combinatorics | `items` (['A', 'B', 'C', 'D']), `k` (2), `stepMs` (1500), `size` (28), `arc` (22) |
| `morphScene` | formula scenes | `steps` (required: `[{ tex, title, text }]`, at least two), `size` (34), `width` (640), `height` (170), `leadMs` (1400), `stepMs` (2800), `holdMs` (1400), `morphPart` (0.45) |
| `derivationScene` | formula scenes | `lines` (required: `[{ tex, title, text, gap }]`), `size` (28), `lineGap` (76), `width` (640), `stepMs` (2600), `holdMs` (1600), `rise` (16), `carry` (true: named parts travel between lines), `enter` (`'fade'` or `'write'`) |

Ready-made with defaults: `scenes.matrixMultiply`, `scenes.linearTransform`, `scenes.derivative`, `scenes.riemann`, `combinatoricsScenes.permutations`, `combinatoricsScenes.combinations`, `formulaScenes.derivativeFromDefinition`, `formulaScenes.definiteIntegral`.

Notes:

- `matrixMultiplyScene`: `a` is m × n; `b` is n × p or a flat array for a column vector; a size mismatch throws. Entries are numbers or strings. `collapse` replaces each sum by its value at the end and is skipped when any entry is not a number. `stepDetail` is `'pair'` (one step per product) or `'entry'` (one step per result entry); the default is `'pair'` up to 6 products, otherwise `'entry'`.
- `linearTransformScene`: `matrix` is `[a, b, c, d]`, where i lands on `(a, b)` and j lands on `(c, d)`.
- `permutationsScene`: 2 to 4 items, otherwise it throws. One column per first item.
- `combinationsScene`: throws when there are more than 20 choices to list.
- `formulaScenes` holds five ready scenes: `derivativeFromDefinition`, `definiteIntegral`, `definiteIntegralWritten` (lines written out), `expandSquare` (a morph chain) and `powerRule` (the exponent comes down and grows).
- `derivationScene`: a derivation shown line by line. Each line slides in under the previous one in the accent colour and settles to the main colour when the next arrives; the last line keeps the accent. Every line is also an explanation step.

Size guide for matrix products, on a 680px wide canvas:

| Product | Text size shown |
|---|---|
| 2×2 · vector | full, 28px |
| 2×3 · vector, 3×3 · vector | about 25px |
| 2×2 · 2×2 | about 21px |
| 3×3 · 3×3 | about 10px, too small |

## Formulas

The `formula` object type draws a LaTeX string as real math: fractions, roots, exponents, integrals, sums, limits. It works in every kind of scene (formula layouts and plots) and in exported videos.

```js
import './mathAnimationFormula'   // once, in any scenes file that uses formulas

{ type: 'formula', tex: '\frac{f(x+h)-f(x)}{h}', at: [300, 80], color: 'accent' }
```

| Property | Default | Meaning |
|---|---|---|
| `tex` | required | LaTeX source without `$` signs. In a JavaScript string every backslash is doubled |
| `at` | [0, 0] | Position; the formula is centred on it |
| `size` | theme `font.token`, 28 | Height of one em in design pixels |
| `color` | `primary` | Theme colour key or CSS colour |
| `colorTo`, `blend` | none, 0 | Second colour and how far to blend to it, 0 to 1 |
| `align` | `'center'` | `'left'` or `'right'`: which side of the formula sits on `at[0]` |
| `baseline` | false | true puts the text baseline on `at[1]` instead of centring the box |
| `inline` | false | true uses text style (small fractions) instead of display style |
| `opacity` | 1 | As on every object |
| `rotate` | 0 | Angle in degrees, around the middle of the formula |
| `write` | none | 0 to 1: the formula is written symbol by symbol, each traced along its outline and then filled. Leave it out for a finished formula |

`tex`, `at`, `size`, `blend`, `opacity`, `rotate` and `write` take a value or a function of the parameters.

- A formula moves, fades and changes colour as a whole. To animate a piece of it on its own, mark the piece as a named part (next section).
- `drawFormulaAt(ctx, tex, x, y, size, color)` draws one formula straight on a canvas, outside a scene; the video captions use it.
- `formulaSize(tex, size, inline)` gives the real width and height for layouts. It returns null until MathJax has loaded, so call it inside a function property.
- MathJax loads when the first formula is drawn, so a formula can appear a moment after the rest on a page's first load. The video export waits for every formula before saving a frame.
- A formula that MathJax cannot read is skipped without an error.
- Parts are measured in a hidden element added to the page, so they need a browser; nothing is drawn on the server either way.
- The engine got two small additions for this, `registerObjectType` and `onRedrawRequest`; the formula code itself lives in its own file.

### Named parts

Wrap a piece of the LaTeX in `\part{name}{...}` and that piece can be animated on its own, while the formula is still typeset as one.

```js
{
  type: 'formula',
  tex: '\\part{a}{a^2} + \\part{b}{b^2} = \\part{c}{c^2}',
  at: [320, 75],
  parts: {
    b: { color: 'primary', colorTo: 'accent', blend: (p) => p.k, scale: (p) => 1 + 0.35 * p.k, shift: (p) => [0, -8 * p.k] },
  },
}
```

| Part setting | Default | Meaning |
|---|---|---|
| `shift` | [0, 0] | How far the part is moved from its normal place, in design pixels |
| `scale` | 1 | Size factor, around the middle of the part |
| `rotate` | 0 | Angle in degrees, around the middle of the part |
| `opacity` | 1 | Multiplied with the formula's opacity |
| `color`, `colorTo`, `blend` | the formula's | The part's own colour. Without `color` the part follows the formula |

Each setting takes a value or a function of the parameters.

- A part that has no entry in `parts` is drawn as usual.
- The same name on several pieces makes them one part. A part may sit inside another part.
- `formulaPart(tex, name, size)` gives where a part sits: the middle of the part measured from the middle of the formula, plus its width and height, in design pixels. It returns null until MathJax has loaded. Use it to move a part from its place in one formula to its place in another.
- `formulaPartNames(tex)` lists the names marked in a LaTeX string.
- `\part` exists only in this engine. Do not use it in page content or in step text.

**In a derivation** (`derivationScene`) this is automatic: a part that has the same name in two neighbouring lines travels from the upper line down to its place in the lower line. If the content is the same (for example the limit sign) a copy slides down; if it changed, the new content appears on the way. Where the names differ, pair them on the lower line with `from: { lowerName: 'upperName' }`. A copy that is smaller or larger in the upper line (an exponent that comes down, for example) changes size on the way. `carry: false` in the options turns the travelling off.

While a formula is being written (`write` below 1) its part settings are not applied; they take over when it is finished.

### Writing a formula

`write` from 0 to 1 draws the formula symbol by symbol, left to right as MathJax lists them: each symbol is traced along its outline and then filled.

```js
{ type: 'formula', tex: '\\int_0^2 x^2 \\, dx', at: [320, 80], write: (p) => p.w }
```

In a derivation, `enter: 'write'` in the options of `derivationScene` writes every line instead of sliding it in. Lines that are written do not carry parts from the line above.

### Morphing one formula into another

The object type `formulaMorph` turns one formula into another in place.

```js
{ type: 'formulaMorph', from: '(x+h)^2', to: 'x^2 + 2xh + h^2', progress: (p) => p.k, at: [320, 80] }
```

| Property | Default | Meaning |
|---|---|---|
| `from`, `to` | required | The two LaTeX strings |
| `progress` | 0 | 0 shows `from`, 1 shows `to` |
| `at`, `size`, `color`, `colorTo`, `blend`, `align`, `baseline`, `inline`, `rotate`, `opacity` | as on `formula` | Same meaning |

`from`, `to`, `progress`, `at`, `size`, `blend`, `rotate` and `opacity` take a value or a function of the parameters.

- A symbol that both formulas have slides from its old place to its new one, changing size if needed. The first `x` is paired with the first `x`, the second with the second, and so on.
- Symbols only in `from` fade out in the first half; symbols only in `to` fade in during the second half.
- Outlines are not bent from one symbol into a different one: a 3 does not reshape into an 8, one fades and the other appears.
- Named parts are ignored by this object.
- `morphScene({ steps: [{ tex, title, text }] })` is the ready-made form: a chain of expressions, each turning into the next, every expression an explanation step.

## Themes

Canvas themes: `sky` (default), `ice`, `azure`, `paper`, `blueprint` (dark), `slate`.

Each layer overrides the one before: `sky` → the named theme → `scene.themeOverrides` → the `themeOverrides` prop. A single object can still set its own `color`, `width`, `opacity`, `head`, `fillOpacity` or `size`.

A theme holds `colors` (bg, baseGrid, grid, dots, axis, primary, accent, ghost, text, frame), `stroke`, `arrow`, `grid`, `fill`, `point`, `dash`, `font`, `bracket`, `chip` and `motion`. To add a theme, add one entry to `themes` in the themes file, listing only what differs from `sky`:

```js
mint: mergeTheme(sky, { colors: { bg: '#ECFDF5', accent: '#0F766E' } }),
```

## Writing a new scene

A scene is a plain object:

```js
{
  duration: 7000,                        // ms for the whole clock
  height: 380,                           // optional canvas height
  view: { x: [-7, 7], y: [-4, 4], equal: true, pad: [0, 0, 0, 0] },   // plots and geometry, y up
  // or: view: { px: [600, 310], maxScale: 1, shift: (p) => [0, 0] }  // formulas, design pixels, y down
  params: { k: 0 },                      // named values and where they start
  tracks: [{ param: 'k', to: 1, start: 0.5, end: 0.9, ease: 'smooth' }],
  derive: (p) => ({ doubled: p.k * 2 }), // optional computed values
  steps: [{ at: 0, title: 'Start', text: '...' }],
  objects: [{ type: 'vector', to: (p) => [p.k, 0], color: 'accent' }],
}
```

- One clock runs from 0 to 1. Each track moves one parameter between `start` and `end` on that clock; tracks on the same parameter chain in order. `ease` is `linear`, `smooth`, `in`, `out` or `inOut`.
- Objects are redrawn every frame from the parameters. Most properties take a value or a function `(p) => value`; `p.t` is the clock. Objects draw in order; an object with `opacity` 0 is skipped.
- `equal: true` keeps one unit the same length on both axes (geometry); `equal: false` stretches the ranges to fill the canvas inside `pad` (function plots).
- A pixel view is centred and scaled down to fit, never up beyond `maxScale`.
- For a sequence, animate one counter linearly from 0 to the number of steps and let step `k` read its own progress as `clamp(p.q - k, 0, 1)`. The matrix, Riemann and combinatorics scenes all work this way.
- Use theme colour keys (`primary`, `accent`, `ghost`, `axis`, `text`), not fixed colours, so every theme works.
- Put new scenes in a scenes file as a factory function that returns the object, with `steps` whose `at` values match the track `start` values.

Object types (all accept `color` and `opacity`):

| Type | Main properties |
|---|---|
| `baseGrid` | static unit grid |
| `grid` | `matrix`, `extent`, `progress`, `dots` |
| `axes` | `progress`, `ticks` |
| `vector` | `from`, `to`, `matrix`, `label`, `labelOffset`, `head`, `width` |
| `curve` | `fn`, `domain`, `progress`, `samples`, `dashed`, `width` |
| `line` | `from` and `to`, or `through` and `slope`; `extend`, `dashed`, `width` |
| `polygon` | `points`, `matrix`, `closed`, `fill`, `stroke`, `dashed`, `fillOpacity` |
| `point` | `at`, `matrix`, `r`, `scale` |
| `rects` | `fn`, `from`, `to`, `n`, `grow`, `sample` (Riemann rectangles) |
| `area` | `fn`, `from`, `to`, `fillOpacity` |
| `label` | `at`, `text`, `offset`, `font`, `size`, `align` |
| `readout` | `lines` (strings or `{ text, color }`), `corner` |
| `token` | `at`, `text`, `size`, `symbol`, `colorTo`, `blend` (one movable symbol) |
| `chip` | `at`, `text`, `w`, `h` (rounded highlight behind a token) |
| `bracket` | `x`, `y0`, `y1`, `side` |

`head` is `chevron`, `triangle`, `dot` or `none`. `matrix` is `[a, b, c, d]`.

Layout helpers for formula scenes, exported from the scenes file: `textWidth(text, size)`, `formatEntry(value)`, `layoutMatrix({ widths, rows, x, cy, rowGap, colGap, pad })`, `layoutProductSum(aWidths, bWidths, size)`.

Lower-level exports of the engine: `renderFrame(ctx, scene, theme, t, width, height)` draws one frame on any 2D canvas context (`theme` must come from `resolveTheme`), and `evalParams(scene, t, defaultEase)` returns the parameter values at clock `t`.

A new kind of object that the existing types cannot draw means a change to the engine file itself.

## Limits

- Only the scenes above exist. Any other animation needs a new scene written.
- `token` and `label` objects are single-line text: numbers, letters, signs, parentheses. Real math notation needs the `formula` object.
- Formula layouts use estimated text widths, not measured ones.
- Wide matrix products shrink to fit instead of wrapping; beyond 2×2 · 2×2 they are too small to read at page width.
- No dragging of points or other interaction inside the canvas.
- Scenes contain functions, so they cannot be stored as JSON.
- The frame has its own copy of the player logic. A fix to the player in the engine file does not reach the frame, and the other way round.
- Step titles are plain text; only the step text goes through `renderText`.
- With the step list at the side, the step text sits inside the step's button, so a link in that text would also jump the animation. With the list above or below, or with the caption style, it does not.

## Video export

A scene can be turned into a vertical video for YouTube Shorts: 1080 x 1920, with the site name, a title, the animation, and the current step as a caption. The picture and the captions come from the same scene and steps as on the site.

Three parts:

| Part | Where | What it does |
|---|---|---|
| `createVideo` | `mathAnimationVideoFrame.js` in this folder | Draws any single frame of the video on a canvas |
| Preview page | `pages/test73/index.jsx` (gitignored) | Holds the list of Shorts, plays a preview, and hands frames to the export script |
| Export script | `export-short.cjs` in OneDrive, `my sites/learnmathclass/manim engine/video/` | Asks the page for every frame and joins them into a `.webm` file |

To make a video:

1. Start the dev server (`npm run dev`).
2. In the `video` folder run `node export-short.cjs --short=<id> --base=http://localhost:<port>`. Add `--stills` to also save five frames as pictures.
3. The file `<id>.webm` appears beside the script. YouTube accepts WebM.

To add a Short, add one entry to `SHORTS` in the preview page: `{ scene, title }`, and where needed `zoom` (how much the animation is enlarged, default 2) and `stageHeight` (default 400). The other `createVideo` options are `theme`, `brand`, `leadInMs`, `holdMs`, `fadeMs` and `colors`.

Notes:

- Frames are drawn one at a time at exact times, so the video is smooth however slow the machine is.
- The script uses the ffmpeg that comes with Playwright (already in this project), which can only write WebM (VP8). An MP4 needs a full ffmpeg installed.
- Captions: math between `$` signs in a step's title or text is drawn as real math, in text style (small fractions), and wraps with the words around it. Other markup (`**bold**`, links) is not handled in the video.
- No sound. Narration or music is added in a video editor or in YouTube.
- Text stays out of the bottom 300px and the right-hand strip, which YouTube covers with its own buttons and captions.
- Made so far: `matrix-times-vector` (16.5 s, 2.0 MB) and `derivative-definition` (20.7 s, 2.1 MB, formulas). The other entries in `SHORTS` have not been rendered to a file. Single frames of `definite-integral`, `expand-square`, `integral-written` and `power-rule` were looked at; `matrix-product`, `derivative`, `riemann-sum` and `permutations` were not.

## On this site (math-app)

- **Fonts:** the themes name DM Sans and JetBrains Mono. Both are loaded in `pages/_document.js`.
- **Card colours:** the card defaults are neutral with a blue accent:

  ```js
  { cardBg: '#ffffff', border: '#e2e8f0', borderStrong: '#cbd5e1', text: '#1e293b', textSecondary: '#475569',
    textMuted: '#94a3b8', accent: '#1d4ed8', accentBg: 'rgba(37,99,235,0.1)', radius: 12, controlRadius: 8,
    padding: '16px 20px', font: 'inherit' }
  ```

  Pass the site palette through `ui`, for example `ui={{ accent: '#2563EB', accentBg: 'rgba(37,99,235,0.1)', text: '#06357A' }}`.
- **Step text:** to allow math and links in step text, pass the site's `processContent` as `renderText`.
- **Demo pages:** `/test74` (formulas: two derivations with travelling parts, a plot with formula labels, parts animated on their own, a morph chain, lines written out, a part that grows while travelling, a part turning), `/test73` (video preview), `/test20` (player alone, 12 demos and a scene-swap check) and `/test21` (frame, 8 demos). Both are gitignored and exist only on the machine where they were made.
- **Not on any lesson or tool page yet.**

## Where the files came from and what was changed

Source: `MathAnimation.zip` and `MathAnimationLesson.zip` (2026-11-11), which also hold the original docs and install instructions. Changes made here since:

| File | Change |
|---|---|
| `MathAnimationFrame.jsx` | Renamed from `MathAnimationLesson`. With the list above or below, the step text sits in one fixed area under the titles. Side lists and captions reserve room for the longest text. On a narrow card the progress bar gets its own row |
| `MathAnimation.jsx` | The scene, theme and loop values are stored in an effect instead of during render, and the button label is reset during render when the scene changes. Behaviour is the same; this satisfies the newer React lint rules |
| `mathAnimationScenes.js` | One comment line carries the new name |
| `mathAnimationScenesCombinatorics.js` | Written here, not from the zips |
| `mathAnimationThemes.js` | Unchanged |
| all files | 2026-11-26: the version was dropped from every file name (the zips call them `_v1`, `_v2`, `_v3`). The older scenes file without steps was removed; `mathAnimationScenes.js` is the one with steps |

A newer zip dropped over these files would undo the changes in the first two rows.

The copy on linearalgebranotes (`components/math-animation/`) has the same engine and frame logic, with that site's fonts and theme colours as defaults.

## Checked and not checked

Checked on the demo pages (2026-11-14): every scene plays to the end; the highlighted step follows the animation; clicking a step and the arrow buttons; pause after each step; all four panel positions and both styles; swapping the scene on a running player; card height steady at 1024px and 375px wide; lint with 0 errors.

Not checked: a production build; dragging the progress bar; the keyboard arrows on the bar; use on a real lesson page.
