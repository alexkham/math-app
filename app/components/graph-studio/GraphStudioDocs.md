# Graph Studio

The graphing product of learnmathclass.com: one engine, one graph component, and purpose-built hosts ("shells") around it. Everything a graph shows comes from one plain JSON object, the **scene document**.

Status, 2026-11-18: engine (with the analysis of one function), themes, the Graph component, the shared shell parts, the lab shell, the Calculator shell and the Explorer shell are built. 2026-11-19: the five lesson figures (picture, picture that wakes up, graph with sliders, try your own, step by step) are built. The other shells are not built yet (see "Not built yet").

## Folder layout

Each compartment knows only the ones above it in this list.

| Folder | What it holds | React? |
| --- | --- | --- |
| `engine/` | The math and the drawing. `language.js` (typed text → functions), `scene.js` (scene document, compile), `numerics.js` (curve sampler, implicit curves, regions, special points), `geometry.js` (scene + view → pixels), `render.js` (canvas and SVG renderers), `analysis.js` (everything known about one function of x), `texinput.js` (a math editor's LaTeX → plain row text), `scenelink.js` (a scene packed into a link), `index.js` (the only file outsiders import) | No, and no DOM |
| `engine/tests/` | `engine.test.mjs`, run with plain Node | — |
| `themes/` | `themes.js`: colours and sizes for the graph and for the chrome | No |
| `graph/` | `Graph.jsx`: the one interactive component | Yes |
| `shells/` | Hosts around `<Graph>`. Now: `CalculatorShell.jsx`, `ExplorerShell.jsx`, `LabShell.jsx`, `labCases.js`. `shells/parts/` holds the pieces shells share; `ConceptShell.jsx` with its data files in `shells/concepts/`; `shells/explorer/` holds the Explorer's own panels; `shells/embeds/` holds the lesson figures | Yes |
| `index.js` | Public entry for tool pages | — |
| `lesson.js` | Entry for lesson pages: the figures only, without the engine | — |
| `lesson-build.js` | For `getStaticProps` of a lesson page: scene → picture data | — |

Rules: a shell holds no math; the engine imports nothing from the other folders; the Graph component never imports a shell.

## The scene document

```js
{
  version: 1,
  expressions: [
    { id: 'e1', text: 'a = 2', slider: { min: -5, max: 5, step: 0 } },
    { id: 'e2', text: 'f(x) = a sin(x)', color: '#2563EB' },
    { id: 'e3', text: '(p, f(p))', label: 'P', showLabel: true },
    { id: 'e4', text: '(3cos(t), 2sin(t))', param: { min: 0, max: 6.2832 } },
    { id: 'e5', text: 'y > x^2 - 4', hidden: true, lock: 'readonly' }
  ],
  view: { cx: 0, cy: 0, ux: 0.035, uy: 0.035 },
  settings: { grid: true, axes: true, theme: 'default', lockViewport: false },
  authoring: { title: '', steps: [], explanations: {} }
}
```

- `view` is the centre of the picture and the world units per pixel on each axis. Resizing the canvas shows more or less of the plane; it never distorts.
- A row without `color` takes a colour from the theme by its position in the list, so changing the theme recolours it.
- `lock`: `'readonly'` (listed, not editable), `'hidden-row'` (drawn, not listed).
- `createScene(partial)` fills in everything left out; rows may be plain strings.

## What a row can be

| Row text | Read as |
| --- | --- |
| `a = 2` | Slider variable |
| `d = a + b` | Computed constant (value shown) |
| `f(x) = …` | User function; drawn when its letter is x |
| `y = …`, `… = y`, or a bare expression in x | Curve y = f(x) |
| `x = …` | Curve x = g(y) |
| `r = …` in θ | Polar curve |
| `(…, …)` | Point; draggable when a coordinate is a bare slider variable |
| `(…, …)` with t | Parametric curve |
| any other equation in x and y | Implicit curve |
| `<`, `>`, `<=`, `>=`, also chained | Region; dashed boundary when strict |
| bare expression with no letters | Calculation (value shown) |
| any row + `{x > 0}` | Restriction |

Reading rules: a name is one letter with an optional subscript (`a`, `a_1`), so `xy` is x times y and `2x` is 2 times x; `sin2x` is sin(2x); `sin x` is sin(x); `a(x+1)` multiplies when a is a variable; `|x|` is abs(x) (not nested); `ln` is natural, `log` is base 10; `(-8)^(1/3)` is −2. An error stays in its own row; the other rows still draw.

## Showing math to a reader

Math is never shown as keyboard text (`x^(1/3)`). Three parts in `shells/parts/MathText.jsx` do the typesetting with KaTeX:

- `<RowMath text="y = x^(1/3)" names={names} />` — a row as typed, typeset. The LaTeX comes from `rowToTex` in the engine, built from the same tree that is drawn.
- `<MathText text="Starts at $x = 0$." />` — prose with LaTeX between dollar signs (lab case names and notes use this).
- `<Tex tex="…" />` — one LaTeX formula.

In the expression list a row is shown typeset; clicking it (or tabbing to it) opens the math editor on that row, and leaving it typesets the row again. A fraction standing alone or next to + and − is shown without brackets of its own.

## Typing math: the math editor

`shells/parts/MathInput.jsx` is the box math is typed in: in the expression list (calculator, lab) and in the Explorer's expression box.

```jsx
import { MathInput } from '@/app/components/graph-studio';

<MathInput value={text} onChange={setText} names={names} onEnter={…} placeholder="type an expression" />
```

- Math is typed as it is written: `/` builds a fraction, `^` raises, `sqrt` becomes a root sign, `abs` becomes bars, `<=` becomes ≤, `pi` becomes π, `sin`, `ln`… become upright function names.
- The keyboard button inside the box opens an on-screen keyboard with two pages made for this product (numbers and signs; functions and letters) plus letters. On a phone or tablet it opens by itself. It offers only keys the grapher can read.
- `value` and `onChange` are the plain row syntax (`x^2`, `sqrt(x)`), never LaTeX: the scene document stays plain text. The editor (MathLive) works in LaTeX inside; the engine translates both ways — `rowToTex(text, names)` and `texToText(latex)`.
- Every row of the lab cases means exactly the same after text → editor → text (checked in the engine tests).
- MathLive is loaded after the page appears. Until then, and if it cannot load, an ordinary text box is shown and works the same.
- `<ExpressionList input="text" />` keeps the plain text box instead.
- Only the row being edited holds an editor; the others are typeset pictures.

## Controls around a graph (shared parts)

The Graph component has no buttons. Controls live in `shells/parts/` and are built once; a shell only chooses which to show.

| Part | What it gives | Use |
| --- | --- | --- |
| `GraphToolbar.jsx` | Zoom in / out, back to the starting view, same scale on both axes, grid and axes on/off, theme, and the buttons for export and full screen | `<GraphToolbar graphRef scene onSceneChange homeView fullscreen={fs} onExport controls={{ theme: false }}>extra buttons</GraphToolbar>` |
| `FullscreenFrame.jsx` | Full screen for a whole shell, without rebuilding what is inside. Real browser full screen; where the browser refuses, it covers the window instead. Esc leaves | `const fs = useFullscreen();` then `<FullscreenFrame fs={fs}>…</FullscreenFrame>`; read `fs.isFull` to let the graph take the free height |
| `ExportModal.jsx` | One window with three tabs: PNG (as on screen), SVG (choose size and theme, copy or download), Scene (the JSON document, copy or download) | `<ExportModal open onClose graphRef scene fileName />` |
| `MathInput.jsx` | The math editor with its on-screen keyboard | see "Typing math" |
| `SliderControl.jsx` | One slider with play button and limit boxes, for shells that show sliders outside the list (the Explorer's strip) | `<SliderControl value min max playing onChange onRange onPlay label />` |
| `ExpressionList.jsx` | The editable rows, with the look of the approved prototype (sizes and, in the default theme, its exact colours; other themes use their own). `reorder` adds drag-to-move (drag the row number); `colors` adds a colour choice per row (right-click the colour dot). Shells put a yellow hint box above it and give the panel 380 px | `<ExpressionList scene onSceneChange selectedId onSelect reorder colors />` |
| `ModalFrame.jsx` | The frame of every pop-up window: backdrop, title, close, body, buttons. Opens over a full-screen shell too | `<ModalFrame open onClose title footer>…</ModalFrame>` |
| `OpenSceneModal.jsx` | Takes a scene back in from a file or pasted text, and checks it first (`readSceneText`) | `<OpenSceneModal open onClose onOpen={scene => …} />` |
| `useSceneHistory.js` | Undo and redo for a shell's scene. Changes within half a second are one step; moving the view is never a step | `const h = useSceneHistory(scene)` → `h.scene`, `h.set`, `h.undo`, `h.redo`, `h.reset`, `h.canUndo`, `h.canRedo` |
| `MathText.jsx` | Typeset math | see above |

Every control is on by default; `controls={{ zoom: false, … }}` drops one. A lesson embed would show none or one; an illustration shows nothing.

## The Calculator shell

```jsx
import { CalculatorShell } from '@/app/components/graph-studio';

<CalculatorShell defaultScene={scene} height={680} storageKey="my-page" />
```

Expression list on the left (hide it with the button on the graph), graph on the right; on a phone the list goes under the graph. Toolbar: zoom, starting view, equal scale, grid, axes, theme, undo, redo, New, Open, Export, full screen. Ctrl+Z undoes; Ctrl+Y or Ctrl+Shift+Z redoes. The work is kept as a draft in the browser under `storageKey` and brought back after a reload; `storageKey={null}` switches that off. Test page: `pages/test44`.

## The Explorer shell

```jsx
import { ExplorerShell } from '@/app/components/graph-studio';

<ExplorerShell initialExpression="x^3 - 3x" height={820} />
```

One function of x looked at in depth. It replaces the earlier Function Explorer (`app/components/functions/function-explorer`, still in place and untouched) and keeps its layout and look: header with the formula, expression box with the family badge, left rail of switches, Graph / Table / Map views, four tabs of property panels with links, insight cards, status bar. Test page: `pages/test45`.

| Prop | Default | Meaning |
| --- | --- | --- |
| `initialExpression` | `'0.1x^2 - 2'` | `x^2 - 1`, `y = x^2 - 1` and `f(x) = x^2 - 1` are all accepted. Letters other than x are parameters: `a sin(bx) + c` |
| `initialParams` | — | Starting values of parameters: `{ a: 2 }` or `{ a: { value: 2, min: -5, max: 5 } }`. A letter not given starts at 1 on −10 … 10 |
| `analysisRange` | `[-10, 10]` | The stretch of x the properties are worked out on. It does not follow the screen |
| `width`, `height` | `'100%'`, `820` | Size of the shell |
| `theoryBase`, `toolsBase`, `calculusBase`, `calculatorBase` | site paths | Where the links in the panels start |
| `links` | — | Single links to replace, e.g. `{ tools: { domain: '/my/page' } }` |
| `onSearch`, `onSettings`, `onCompare`, `onAnimate` | — | A header or bar button appears for each one given |

**Parameters.** Any letter other than x (and other than e, y, t, r) is a parameter. Each gets a slider in a strip under the expression box, with a play button and editable limits. The graph, the markers, every panel and the insight cards follow the slider; formulas (the function and its derivatives) keep the letter. The strip is absent when the function has no parameters. Values are kept when the expression is edited and the letter stays.

What changed against the earlier explorer:

- The text is read by the Graph Studio language, so `2x`, `sin2x`, `ln`, `|x|` mean the same as in the calculator.
- Formulas are typeset (header, legend, panels), including the derivatives.
- The graph is `<Graph>`: sharp at any zoom, no false lines at asymptotes, wheel and pinch zoom, zoom buttons, the graph fills its area.
- The antiderivative starts at 0 and stops at the nearest break of the function; it no longer changes when the view moves.
- The inverse is the true mirror image in y = x (the curve x = f(y)).
- Horizontal asymptotes are drawn together with the vertical ones.
- Export opens the shared export window (PNG, SVG, scene); full screen is the shared part.
- While the text cannot be read, the panels keep the last readable function, dimmed, instead of failing.
- On a narrow screen the panels go under the graph.

Files: `shells/ExplorerShell.jsx` (state and wiring), `shells/explorer/ExplorerAtoms.jsx` and `ExplorerPanels.jsx` (the layout parts and panels, copied from the earlier explorer), `shells/explorer/explorerTokens.js` (colours, sizes, link addresses).

Added 2026-11-21:

- `input="text"` types f and g in plain text boxes instead of the math editor; recorded demos type into those (`input[aria-label="Function of x"]`, `input[aria-label="Second function of x, to compare with"]`). Use it with `linkParam={null}` so a demo never reads the page address.
- Every switch on the left and every tab on the right has a name a demo can press: `button[aria-label="Roots"]`, `"Highest and lowest points"`, `"Inflection points"`, `"Asymptotes"`, `"Tangent line"`, `"Shaded area"`, `"Derivative"`, `"Second derivative"`, `"Antiderivative"`, `"Inverse"`, `"Reset"`; tabs `"Properties tab"`, `"Transformations tab"`, `"Calculus tab"`, `"Theory tab"`, `"Compare tab"`. They also carry `aria-pressed`.
- Roots, highest and lowest points and the tangent line are on when the Explorer opens; Compare starts with g(x) = x and opens its tab; Animate starts the point moving at once.
- The panel links were written for planned addresses (theory pages such as `/functions/monotonicity`, a separate calculator site). `shells/explorer/siteLinks.js` sends each to the page that exists, or hides it when there is none; a family page such as `/functions/cubic` goes to `/functions/families`. When a new calculator or page is built, change its line there from `null` to its address.

### Compare

The Compare button of the first row opens a second box, g(x). While it is open:

- g is drawn on the graph in amber, with its own line in the legend, and the points where f and g meet are marked;
- a fifth tab, Compare, shows: where they meet (in the window on show), which is higher on each stretch, both values and their difference at the cursor, and a side-by-side table (formula, family, domain, range, roots, y-intercept, parity, continuity, vertical asymptotes);
- letters of g become sliders like those of f, shared when the letter is the same;
- "Open in Calculator" carries g as a second row;
- while g cannot be read, the last good comparison stays, dimmed.

The × of the g(x) row, or the button again, ends it. `compareWith="x + 2"` opens the Explorer with Compare on. The numbers come from `compareFunctions(f, g, xMin, xMax)` in `engine/analysis.js`: `{ same, crossings: [{ x, y }], intervals: [{ from, to, rel }] }`, `rel` being `above` (f is higher), `below`, `equal` or `undefined`. A pole is a boundary between stretches, not a meeting; a touching point is found as a meeting. The panel is `shells/explorer/ComparePanel.jsx`.

### Animate

The Animate button of the first row sends a point along the graph of f, from the left edge of the window to the right, again and again. The point is the cursor moved by the clock, so everything that follows the mouse follows it: the tangent, the values in the Calculus and Compare panels, the status bar. Its row has play / pause, a slider for where the point is (moving it pauses), a speed button (0.5×, 1×, 2×; one crossing takes 10 s at 1×), the values of x, f(x) and f′(x), and × to close. While the point travels by itself the mouse does not move it. Sliders of letters keep their own play buttons.

## The Concept tool shell

One concept taught with a few sliders and an explanation that follows them. The tool is described by a data file; adding a tool means writing data, not a component. Test page: `pages/test47`.

```jsx
import { ConceptShell } from '@/app/components/graph-studio';
import transformations from '@/app/components/graph-studio/shells/concepts/transformations.js';

<ConceptShell concept={transformations} height={660} />
```

Layout: name, the choice (a parent function, say) and the graph controls on top; the graph on the left with its legend and a strip of the values now applied; on the right the explanation above and the tabs, sliders, speed, Reset and switches below. On a narrow screen the controls come right under the graph and the explanation after them.

What the data file holds:

| Field | What it is |
| --- | --- |
| `title`, `id` | Name of the tool; `id` names exported files |
| `scene` | A scene document. Slider rows carry their limits; rows that only define things are marked `lock: 'hidden-row'`. A row may say how its line is drawn: `width`, `dashed` |
| `legend` | `[{ row, tex }]`: what the legend says for a drawn row (`tex: null` shows the row as typed) |
| `sliders` | `{ a: { label, default, seconds } }`: the sliders shown; `seconds` is one pass over the range at 1× |
| `sections` | The tabs: `[{ id, label, title, formula, hint, sliders: ['a'], general: [lines], notes: [{ when, text }] }]` |
| `choices`, `choiceLabel`, `startChoice` | Things to choose between: `[{ id, label, group, rows: { f: 'f(x) = x^2' }, notes: { a: [cases] }, marks: [...] }]` |
| `toggles` | `[{ id, label, rows: [ids], marks: true, on }]`: switches that show and hide rows or the marks |
| `marks` | Teaching marks placed by the sliders: `[{ type: 'point', x: 'h', y: 'k', label, when }]`, also `vline`, `hline`, `line`, `polygon`, and `axisX` / `axisY`: a thick stretch of an axis from `from` to `to` (either may be `-Infinity` / `Infinity`), its ends filled, or hollow with `openFrom` / `openTo` |
| `idleText`, `idleTextAll` | Said when a slider is where it started; `{choice}` is the chosen name |
| `derived` | Quantities worked out from the sliders, in order, each may use the ones before: `{ name, value: 'math' }`, `{ name, sum: 'math in j', index: 'j', count: 'n' }`, `{ name, integral: 'f', from: 'a', to: 'b' }` (of a function of the scene) |
| `readouts` | `[{ tex, value, decimals }]`: numbers shown on the graph beside the slider values |
| `about` | `{ label, lines }`: a second page of text beside the explanation |
| `appliedHeading` | The heading over the notes for the state shown (default "Applied to …") |

A choice may carry `says` (`[{ when, text }]`): lines for the state shown, said before the tab's own notes. A section may carry `constants` (`{ p: 0, q: 1 }`) for its rules to use, so tabs can differ by numbers alone. A choice may carry its own `view`. A mark with `repeat: { index: 'j', count: 'n' }` is made once per j, which is how the strips of a Riemann sum are drawn. The rules can call the functions of the scene (`f(a + j dx)`); a function with a hole at one point (sin(x)/x at 0) is given the value its neighbours agree on. `{{S | 4}}` writes a value with four decimals; a line starting with `### ` is a small heading.

Texts: `$…$` is math, `**…**` is bold, a line starting with `- ` is a list item, `{{…}}` is a value worked out from the sliders (`{{2 pi / abs(b)}}`). A rule (`when`) is a piece of math such as `a < 0` or `a != 0 and b != 0`; in a list of cases the first true one is used, and a case without text says nothing. A tab with one slider shows that slider's case; a tab with several lists the sliders that have been moved. Rules, values and marks are read by `engine/concept.js` (`conceptTest`, `conceptValue`, `conceptText`, `conceptCase`, `conceptMarks`), so the shell holds no math.

Sliders play by the clock (0.5×, 1×, 2×, 4×), back and forth over their range. Full screen and export are the shared parts.

Built with it so far:

- Function transformations (`shells/concepts/transformations.js`, test page `pages/test47`), with the ten parent functions and the sentences of the earlier Transformations tool.
- Riemann sums (`shells/concepts/riemann.js`, test page `pages/test48`): bounds a and b, n strips, the four rules as tabs (left, right, midpoint, trapezoid), the sum, the true integral and the error on the graph, eight functions, the earlier tool's explanation and its Concepts page. The true integral is worked out numerically (2000 strips, Simpson). The view does not fit itself to the interval as the earlier tool did; each function opens on its own view.
- Domain of a function (`shells/concepts/domain.js`, test page `pages/test49`): the domain as a thick stretch of the x-axis with filled or hollow ends, how b and h move it and why a and k do not (two tabs), a test point p that is dark inside the domain and red outside, eleven functions (three restricted: logarithm, square root, reciprocal), the earlier tool's explanation and its Concepts page. The test point is called p because the graph language keeps t for curves traced in time.

- Range of a function (`shells/concepts/range.js`, test page `pages/test55`, 2026-11-21): the range as a stretch of the y-axis with filled or hollow ends, two tabs (Output: a, k moves it; Input: b, h does not), a test level q drawn as a dashed line with a navy or red dot on the y-axis, eleven functions in four groups (unrestricted, bounded below, bounded between −1 and 1, one value left out), the cases a < 0 and a = 0. Not on its live page yet.
- Reflections of a function (`shells/concepts/reflections.js`, test page `pages/test56`, 2026-11-21): seven tabs (x-axis, y-axis, y = x, y = c, x = c, |f|, f(|x|)), each replacing the row of g through the new `section.rows`; the y = x tab draws `x = f(y)`, so every branch of a function that is not one-to-one appears; one slider c for the two line tabs; the amber mirror line as a mark per tab (`when: 'm == 3'` with the tab constant m); ten functions with per-tab sentences (odd, even, one-sided, one-to-one, never negative). Not on its live page yet.
- Symmetry of a function (`shells/concepts/symmetry.js`, test page `pages/test57`, 2026-11-21): f(x), the mirror f(−x) (amber) and the half turn −f(−x) (teal) on one graph; the verdict even / odd / both / neither is worked out on the transformed f at every change by two `derived` sums over 60 points (an input outside the domain makes the sum undefined, which reads as neither); tabs Shifts: h, k (break symmetry) and Scales: a, b (keep it); eleven base functions with their algebra. The four verdict lines exclude each other because every line of `notes` is tested on its own. Left out from the old tool: the purple crossing points of f and f(−x).
- Asymptotes of a function (`shells/concepts/asymptotes.js`, test page `pages/test58`, 2026-11-21): exact instead of searched for — each base function lists its own (vertical c, horizontal limits per side, slant m x + n, tan's repeating ones as a `repeat` mark) and the sliders move them by formula: x = h + c/b, y = aL + k with the sides swapped when b < 0, slant y = amb x + (an + k − amb h). Red vertical, green horizontal, amber slant; tabs Input: b, h and Output: a, k; eleven functions in four groups.
- Inverse of a function (`shells/concepts/inverse.js`, test page `pages/test59`, 2026-11-21): g and g⁻¹(x) = h + u((x − k)/a)/b drawn from formulas, u the principal inverse of the base, so the inverse lands on the right branch by itself; the branch of a function that is not one-to-one is the row g with a restriction on b(x − h) (a restriction on a named function is ignored, on a drawn row it works), the rest faded; mirror line y = x; tabs Input of g and Output of g, explaining that they swap roles in the inverse; self-inverse note for x and 1/x. The live formula line shows the slider numbers as they are (0 + 1/1 …) — tidy before placing.

- Composition of functions (`shells/concepts/composition.js`, test page `pages/test60`, 2026-11-21): two menus, outer f and inner g (the new `choices2` / `choice2Label` / `startChoice2` / `choiceJoin` of the shell); f(g(x)) blue and g(f(x)) amber, f and g alone behind a switch; tabs Trace f ∘ g and Trace g ∘ f follow an input x = p through both steps, saying when a step falls outside a domain; one-number rows r and s let the notes recognise notable pairs (same function, identity, √ with x², e^x with ln).
- Piecewise functions (`shells/concepts/piecewise.js`, test page `pages/test61`, 2026-11-21): two pieces L and R glued at a break k, R lifted by c; tab Glue the pieces (the right piece owns the break: continuous or a jump, with the change of c that closes it) and tab Value at the break (both ends open, f(k) = v on its own: continuous, removable or jump); six presets including a parabola and line that join smoothly at x = 1. The old tool was a free builder of up to many pieces; that freedom is not carried over.
- Tangent line (`shells/concepts/tangent.js`, test page `pages/test62`, 2026-11-21): each base brings its exact derivative row d, the slope is a·b·d(b(x₀ − h)); the point slider is named `x_0` (a subscripted name works as a slider); no tangent where the slope is not finite (corner of |x|, vertical tangent of √x, outside the domain of ln); point-slope and slope-intercept with the signs tidied, a horizontal line written as y = y₀; tabs Tangent point x₀ and Transform f.

- Limits (`shells/concepts/limit.js`, test page `pages/test63`, 2026-11-21): seven behaviours at a point c (continuous, hole, jump, two infinite, oscillating, one-sided); each brings c (a one-number row u), its one-sided limits and f(c) as data; two probes at c minus and plus epsilon, epsilon = 10^d so tiny distances are reachable; readouts epsilon, f(c - epsilon), f(c + epsilon).
- Continuity (`shells/concepts/continuity.js`, test page `pages/test64`, 2026-11-21): move c along the graph and the three-part checklist (defined, limit exists, equal) and the verdict (continuous, removable, jump, infinite) are worked out there; A is the function near c, V the value at c, read as `V_raw` because the rules otherwise see healed functions (the engine now gives every function both: `f` healed, `f_raw` as written); six functions incl. a wrong value at x = 1 and a staircase.
- The derivative (`shells/concepts/derivative.js`, test page `pages/test65`, 2026-11-21): f and f' (dashed) together, slider x_0, the tangent on f and the point (x_0, f'(x_0)) on f' joined by a dashed line; rising, falling or level said in words; seven functions with exact derivatives (ln's derivative carries ln's domain).

- Fundamental Theorem of Calculus (`shells/concepts/ftc.js`, test page `pages/test66`, 2026-11-21): integrand f, the signed area from a to b shaded as 120 thin strips (a repeated polygon), the accumulator F(x) = G(x) - G(a) with an exact antiderivative G, the tangent to F at b with slope f(b); tabs Part 1 (F' = f) and Part 2 (area = G(b) - G(a)). The moving bound is b because x is the graph's variable.
- Mean Value Theorem (`shells/concepts/mvt.js`, test page `pages/test67`, 2026-11-21): the secant and every c with f'(c) equal to its slope, found without solving: (a, b) cut into 400 pieces, a repeated mark appears where f'(x) - s changes sign (or is exactly 0 on a piece's left end), placed by straight-line interpolation; a count by the same test in `derived`; a straight line (every c works) and Rolle's case said in words.
- Optimization (`shells/concepts/optimization.js`, test page `pages/test68`, 2026-11-21): critical points in a shaded interval [a, b] by the same 400-piece scan of the exact f': + to - is a maximum (navy), - to + a minimum (amber), touching 0 without a sign change a level point that is neither (gray, as x^3 at 0); f' and f'' drawn (f'' off by default); tabs First-derivative test and Second-derivative test. Absolute extremes on [a, b] are explained, not computed.

- Average rate of change (`shells/concepts/average-rate.js`, test page `pages/test69`, 2026-11-21): f(x) = x^3/3 - x, tab Two points (x_1, x_2: the secant, a shaded slope triangle, and the old tool's four situations recognised — rising, falling, straddling the peak, straddling the valley) and tab Close in on c (points at c - h and c + h; the secant tends to the dashed tangent). A polygon needs three corners to draw.
- Concavity and inflection points (`shells/concepts/concavity.js`, test page `pages/test70`, 2026-11-21): point c, its tangent, and the gap between curve and tangent shaded on both sides (blue above, amber below); verdict from f''(c) and the sign of f'' at c - 0.05 and c + 0.05, so an inflection the slider steps over (0.707 for e^(-x^2)) is still found; x^4 shows f'' = 0 without an inflection.
- Newton's method (`shells/concepts/newton.js`, test page `pages/test71`, 2026-11-21): start x_0 and steps n (0 to 6), the six iterates chained in `derived`, tangent segments and drops drawn as three-corner polygons with two equal corners; converged / not there yet / flat tangent / diverged; three functions (x^3 - 2x - 5 with the old tool's three starts, x^2 - 2, cos x - x).
- Tangent line, calculus (`shells/concepts/tangent-calculus.js`, test page `pages/test72`, 2026-11-21): the calculus page's single curve x^3/3 - x, tab Slope at c (rising, falling, level at the peak and the valley, the equation) and tab Linear approximation (step d from c, L(c + d) against f(c + d), the error in red).

Placed 2026-11-21 (owner: "Place the 18 tools"): all eighteen data files above are now the main tool of their live pages — functions range, reflections, symmetry, asymptotes, inverse-function, composition, piecewise, tangent-line; calculus limit, continuity, derivative, fundamental-theorem, mean-value-theorem, optimization, average-rate-of-change, inflection-points, newtons-method, tangent-line. On each page: How to use, the usage sections, demos (ToolDemoPlayer on ConceptShell, height 560, no scale), feature list and FAQ answers rewritten; accent #2563EB; 300 px under the tool; renamed section ids carried to in-page links. The old tool components are no longer imported by these pages but are untouched. The placing scripts are in %TEMP%/brief-edit/place (lib.py + one p_<page>.py each).

The first three are the main tool of their live pages (/functions/visual-tools/transformations, /calculus/visual-tools/riemann-sum, /functions/visual-tools/domain). Since 2026-11-21 the pages' How to use, usage sections, FAQ answers and recorded demos describe and drive the Concept tool too; the demos embed `<ConceptShell concept={…} height={560} />`. For demo scripts: the choice menu is the only `select` (set it by option value), tabs are pressed by their label (`{ click: { button: 'Custom' } }`), sliders are `{ slide: { range: i } }` in the order of the tab's `sliders`, play buttons are `button[aria-label="Play a"]`, switches are `input[type="checkbox"]`. A new choice keeps the slider values.

From the Transformations tool these were left behind: the step-back and step-forward buttons, the picture icons in the function picker, the page's own "About" tab.

## The Scenario player shell

A prepared sequence of steps: the reader goes through it with Back and Next (or the arrow keys), jumps by the list of steps, or presses Play. Each step changes the scene and says what is happening; sliders move and the view glides over time. The scenario is a data file. Test page: `pages/test50`.

```jsx
import { ScenarioShell } from '@/app/components/graph-studio';
import secantToTangent from '@/app/components/graph-studio/shells/scenarios/secant-to-tangent.js';

<ScenarioShell scenario={secantToTangent} height={640} />
```

A step may have:

| Field | What it does |
| --- | --- |
| `title`, `text` | The step's name in the list, and what is said (lines, same writing as the Concept tool: `$…$`, `**…**`, `- `, `### `, `{{…}}`) |
| `show`, `hide` | Rows that appear or go (a row that comes later starts with `hidden: true`) |
| `rows` | Rows rewritten: `{ id: 'new text' }` |
| `set` | Slider values that jump |
| `animate` | Slider values that move: `{ h: { from, to, seconds } }` (`from` defaults to where the slider was) |
| `view` | Where the graph looks; it glides there in 0.8 s, zooming at a steady rate |
| `marks` | Teaching marks from this step on (placed by values, as in the Concept tool) |
| `hold` | Seconds the step stays when played (default 4, and never shorter than its moving parts plus 1 s) |

Steps add up: the state at a step is the scene with every earlier step applied. Next plays the step's changes; Back and the list jump straight to a step's finished state. Play goes through the steps by itself at 0.5×, 1×, 2× or 4×. The scenario may also carry `legend`, `derived` (quantities for the texts), `readouts` (numbers on the graph; `steps: [3, 6]` shows one only on those steps) and `marks` shown from the start. The steps are worked out by `engine/scenario.js` (`scenarioState`, `scenarioTiming`, `scenarioFrame`); nothing there assumes the rows are functions. The graph does not move or zoom by hand. On a narrow screen the controls come right under the graph, then the text, then the list.

The teaching text (`shells/parts/RichText.jsx`) is shared by the Concept tool and the Scenario player.

Built with it so far: From secant to tangent (`shells/scenarios/secant-to-tangent.js`), seven steps on f(x) = x²/2 at x = 1.

## The Calculator with graph shell

A computing tool whose result is drawn. The reader types f (and g, a, b or x₀ when the task needs them); the answer, a short account of how it was found, and the graph follow as they type. What the tool works out is written into the scene as generated rows, read-only, listed under "Drawn by the tool", plus marks (points, shaded areas). Test page: `pages/test51`.

```jsx
import { CalculatorGraphShell } from '@/app/components/graph-studio';

<CalculatorGraphShell calculatorHref="/…" />                                   all five tasks, as tabs
<CalculatorGraphShell task="tangent" initial={{ f: 'x^2/2', x0: 1 }} />       one tool
```

| Task | Needs | Answer | Drawn |
| --- | --- | --- | --- |
| `derivative` | f | f′(x) as a formula | f′ as a generated row |
| `tangent` | f, x₀ | y = mx + c and the point | the tangent line, the point |
| `roots` | f | every root between −10 and 10 | the roots |
| `integral` | f, a, b | ∫ₐᵇ f dx (numeric) | the signed area, lines at a and b |
| `area` | f, g, a, b | ∫ₐᵇ \|f − g\| dx (numeric) and where they meet | g, the area between, the meetings |
| `domain` | f | the domain in interval notation | the domain along the x-axis, a line at each x left out |
| `range` | f | the range in interval notation | the range along the y-axis, the levels approached |
| `asymptotes` | f | vertical, horizontal and slant asymptotes | each as a dashed line |
| `symmetry` | f | even, odd or neither (and the period) | f(-x) and -f(-x) |
| `inverse` | f, x₀ (a value to undo) | the inverse formula with its domain and range, or one branch | the mirror image in y = x |
| `composition` | f, g, x₀ (a number to trace) | f(g(x)) and g(f(x)) with their domains | both compositions; f and g dashed |
| `transformation` | f, a, b, h, k | a·f(b(x − h)) + k as a formula, its domain and range | the new graph; f dashed |
| `piecewise` | f (left piece), g (right piece), x₀ (break) | the function with a brace; smooth, corner or jump | each piece on its side, the two end dots |
| `limit` | f, x₀ (the point) | the two-sided limit, both one-sided limits, f at the point, the limits at ±∞ | lines through the point the curve heads for; hollow dot where it is not reached |
| `continuity` | f, x₀ (the point) | continuous, or the kind of break; every break between −10 and 10; the domain | the same marks as `limit`, a line at each asymptote |
| `averagerate` | f, a, b | (f(b) − f(a))/(b − a) written out, Δx and Δy, the secant line | the secant, the two points |
| `mvt` | f, a, b | the secant slope, every c with f′(c) equal to it, whether the theorem applies | the secant, a dashed tangent at each c (three at most) |
| `concavity` | f | inflection points, where f is concave up and down, f″ | blue and amber bands, the inflection points |
| `critical` | f, a, b | critical points in (a, b), local maxima and minima, highest and lowest value on [a, b] | the interval shaded, each point marked max, min or neither |
| `newton` | f, x₀ (start), k (steps, 1 to 10) | the last guess, f there, a verdict | each tangent down to the axis and the drop back to the curve |
| `sinusoid` | f | period, amplitude, phase shift, midline and range; the wave as a sine and as a cosine | midline, an amplitude bar, a period bar, where the wave starts |
| `trigvalues` | x₀ (an angle; no f) | the angle in both units, quadrant, reference angle, the six functions (exact at the familiar angles) | the unit circle, the terminal side, the cosine and sine legs |
| `inversetrig` | x₀ (a value; no f) | arcsin, arccos, arctan in radians and degrees; every angle with that sine | sin and cos, the level, the principal values, the other angles |

Props: `task` or `tasks`, `initial` (`{ f, g, a, b, x0 }`), `calculatorHref` (adds "Open in Calculator", carrying f and the generated rows), `height`. An integral or area across a vertical asymptote is refused with a sentence, not given a wrong number. While the input cannot be read, the last answer stays, dimmed, with one line saying why. Answers show at most four decimals; generated rows keep twelve digits. The answers come from `computeTask(task, input)` in `engine/compute.js`, which returns `{ ok, error, result: [{ label, tex }], steps, rows, marks }`.

The eight function tasks (`domain` to `piecewise`) are in `engine/compute-functions.js` and the seven calculus tasks (`limit` to `newton`) in `engine/compute-calculus.js`; `compute.js` hands them over. A task entry may carry `labels` (its own captions for the number boxes) and `fieldTex` (captions for the f and g boxes), and its answer may carry `base` (`{ hidden: true }` or line settings) to hide or dim the reader's own curve.

The three trigonometry tasks (`sinusoid`, `trigvalues`, `inversetrig`) are in `engine/compute-trig.js` (2026-11-23). A task entry may carry `noF: true` (the task takes no function: the f box and the f row are left out) and `view` (its own starting view; the unit circle needs equal scales). A number box also reads degrees: `150deg` or `150°` is turned into radians.

Notes on the calculus tasks (2026-11-22):

- A limit is read from the values of f on a run of points closing in on the point from each side. The points are not powers of ten, because sin(π/x) is 0 at every one of those. A side is settled (two steps in a row that hardly move), closing in slowly (the steps shrink by a steady share, as for √x at 0; the end is worked out from the last three), infinite, swinging, or drifting too slowly to call ("not settled", as 1/ln x at 0).
- Whole numbers, fractions with denominator up to 12, multiples of π and e are written exactly; fractions and π only for numbers up to 20, since among large numbers a fraction is always near by.
- Breaks the analysis does not report are found in the task file: `leapsOf` (a leap in the values, as at each step of floor(x), or in the slopes, as at the corner of |x|) halves the stretch where the change dwarfs that of its neighbours; `roughOf` adds upright tangents (∛x at 0), judged from f itself over a very short step.
- The number boxes read `2.5`, `-3`, `1/3`, `pi`, `2pi`, `pi/2`, `e`. A starting number may be given as text (`initial={{ b: '2pi' }}`) and is shown as written. A number box that is a multiple of π is written as one in the answer.
- Number boxes now follow the order of the task's `needs`.
- New mark type `segment` (`{ x, y, x2, y2, color, width, dashed }`): a straight stretch between two points, drawn by both renderers.
- Period detection (`engine/analysis.js`) now also sweeps finely across −6 … 6: the sixteen probes could all miss a single step, so |x|/x was taken as periodic and its domain came out wrong.

## Tool pairs and the link block

Every topic has a visual tool (prepared examples) and a calculator (the visitor's own function); the Graphing Calculator and the Function Explorer are the all-in-one tools. `pages/toolLinks.js` is the one list of these ties (`ALL_IN_ONE`, `PAIRS`), and `pages/ToolLinks.jsx` draws them: a calculator links to its visual tool(s) and the all-in-one tools, a visual tool to its calculator(s) and the all-in-one tools, an all-in-one tool to every calculator and visual tool. `CalculatorPage` draws the block by itself from `seoData.url`; a visual-tool page has `<ToolLinks url="…" />` under its tool. To add a pair, add one entry to `PAIRS` and, on a visual-tool page, that one line. The all-in-one tools are cross-listed in both functions hubs through `customItems` under the heading "All-in-One Tools".


Algebra joined the list on 2026-11-24: the nine equation solvers and seven inequality solvers (`/algebra/calculators/equations/<kind>`, `/inequalities/<kind>`, served by two `[view].jsx` pages, which draw the block from `currentView`) pair with the Equation and Inequality Visual Explorers; Completing the Square pairs with the quadratic equation solver; the Polynomial Calculator with Polynomial Multiplication; and the Roots of a Function Calculator now has a visual tool, the Equation Visual Explorer. On the all-in-one pages the block is drawn as one group for each section (Functions, Algebra, Trigonometry, Calculus), read from the first part of each address. A page that is in several pairs lists each partner once; an all-in-one tool that is itself the calculator of a pair (the Graphing Calculator, for the trigonometric graphs tool) is never listed twice.
Probability joined on 2026-11-24, again with no new pages. Two pairs: the Discrete Distributions Calculator with the PMF tool, the discrete CDF tool and the six discrete distribution explorers; the Continuous Distributions Calculator with the PDF tool, the continuous CDF tool and the three continuous distribution explorers. These six page files draw the block from `seoData.url`, one line above the table of contents. The visual tools hub lists the two all-in-one tools through `customItems`; the calculators hub is hand-built, so it has its own two cards (`allInOneCardsData`) at the top. The all-in-one block has a Probability group. The family table has no probability entry: the engine does not name a typed formula as a density.
Every page file carries the data its hub card is drawn from, in `seoData`: `name`, `svg` (the card picture, `viewBox="0 0 80 80"`, light lines for a dark blue card, written as a backtick text in the page file because the hub reads the file text), `hubDescription` (two or three sentences for the card), `category` and `subCategory`. A new page is not finished until all of them are filled and its card has been looked at on the hub. The hand-written cards of the two all-in-one tools on other hubs carry the same `svg`.
Complex numbers joined on 2026-11-24 with a new section, `/complex-numbers/calculators` (hub and two pages). The Polar Form Calculator (`polar-form-calculator`, two tabs: rectangular to polar, polar to rectangular) pairs with the Polar-Rectangular Converter tool; the Euler's Formula Calculator (`eulers-formula-calculator`) pairs with the Euler's Formula Explorer. Their three tasks are in `engine/compute-complex.js`: `topolar` (a, b: modulus, argument, polar and exponential form), `torect` (h as the modulus r, x0 as the argument: a + bi), `euler` (x0 as the angle: the value of e to the power iθ, its conjugate, the point on the unit circle). None takes a function. The other nine complex numbers tools are not about functions and have no calculators. Both complex numbers hubs list the two all-in-one tools.
The other complex numbers tools got their calculators on 2026-11-25 (seven pages in `/complex-numbers/calculators`): adding and subtracting, multiplying, dividing, conjugate, distance and midpoint, De Moivre (powers and roots) and powers of i. Their nine tasks are in `engine/compute-complex-arithmetic.js` (`cadd`, `csub`, `cmul`, `cdiv`, `conj`, `cdist`, `cpower`, `croots`, `ipower`); the first number is a + bi, the second h + ki, a whole number n is x0. The Complex Number Explorer pairs with the Polar Form Calculator. An answer may carry `fit` (how far its picture reaches from the origin): the Calculator with graph shell then zooms out in steps so that all of it is on screen.

## The remaining pairs (2026-11-25)

Every visual tool of the six linked sections now has a calculator. What was added:

| Section | New pages | Tasks (file) |
| --- | --- | --- |
| Calculus, Functions | increasing-decreasing-intervals, second-derivative, antiderivative (calculus); positive-negative-intervals, bounded-function (functions) | `monotonic`, `signchart`, `bounds`, `secondderivative`, `antiderivative` (`engine/compute-shape.js`) |
| Calculus | the visual tool `/calculus/visual-tools/area-between-curves` | concept data `shells/concepts/area-between.js` |
| Trigonometry | reference-angle, complementary-supplementary-angle, arc-length-sector-area, double-angle, half-angle, triple-angle, trig-identities (four tabs), triangle (three tabs) | thirteen tasks in `engine/compute-trig-angles.js` |
| Probability | variance (two tabs), chebyshev-markov-inequality (two tabs) | `datavariance`, `distvariance`, `chebyshev`, `markov` (`engine/compute-probability.js`) |

The older probability calculators (basic, two-events, three-events, conditional-probability, joint-probability, bayes-calculator, expected-value) were paired with their tools as they are; each got the link block.

Notes for whoever extends this:

- **The antiderivative** is found by rules, not by a computer algebra system: sums, constant multiples, polynomials, powers and roots of a linear bracket, 1/x, sin, cos, tan, sinh, cosh, exponentials and ln of a linear bracket, 1/(x² + 1). Every formula is checked by differentiating it numerically; anything else is refused with a message. The answer is kept as terms (a number times a body), which is what lets it be written as x⁴/4 − 3x²/2.
- **Intervals** (rise and fall, sign) come from the analysis window [−10, 10]; an end at the edge of the window is written as running on for ever, and a periodic function lists one stretch near 0.
- **A pair that is not about functions of x** carries `allInOne: false` in `toolLinks.js`: its pages do not offer the two all-in-one tools and those do not list it (events, variance, angles and triangles, arithmetic with complex numbers).
- **Lists of numbers**: a task entry with `lists: true` turns the two formula boxes into plain text boxes (`boxLabels`, `fieldTex` name them) and draws no row for them. An answer may bring `view` (the whole view, for a chart not centred on the origin) or `fit`.
- **Triangle tabs** use different input keys so that switching tabs keeps sensible numbers: SSS a, b, h; SAS a, b, x0; ASA a, x0, k.
- **Page files** of this batch were written from descriptions by `%TEMP%/brief-edit/pagegen.py` (called from c43, c46, c49); the files are ordinary pages and are edited by hand afterwards.
- In a concept tool only the sliders named in `concept.sliders` are values; a fixed number needed by marks and texts is given as a hidden constant function (`P(x) = -1`) and read as `P(0)` in `derived`.

## Lesson pages in the network

`pages/lessonLinks.js` is the one list of which lesson page goes with which calculators and visual tools (`LESSONS`: address, name, `pages`, `allInOne`). Two things are drawn from it:

- `pages/LessonLinks.jsx` on the lesson page (one line, `<LessonLinks url="/functions/domain" />`, placed under the table of contents): its calculators, its visual tools, and the two all-in-one tools where `allInOne` is true (lessons about functions of a real variable).
- the group "Read the theory" in `ToolLinks.jsx` on every calculator and visual tool: the lessons that list the page, the first four when there are more. The all-in-one tools do not list lessons; instead `FamilyLinks` shows a "Lesson" pill for the family of the typed function.

79 lesson pages carry the block (functions 12, calculus 20, trigonometry 5, algebra 24, probability 7, complex numbers 11). `/calculus/derivatives/techniques` is a hub-style page with no table of contents and is not in the list. Helpers: `lessonLinksFor(url)`, `lessonsOf(url)`, `unknownLessonPages()` (should be empty). Checker: `%TEMP%/brief-edit/lesson-check.cjs`.

Small tools on lesson pages (the lesson figures of "Figures in a lesson") were placed as a pilot of three on 2026-11-25, each in a section that held text only: step by step on `/calculus/derivatives/function` (section "Graphing f' from f"), a slider on `/algebra/logarithms/graphs` ("Domain and Range on the Graph"), a formula box on `/algebra/polynomials/graphing` ("Intercepts"). Each page builds its figure in `getStaticProps` as `gsFigures` and passes it as a prop. Most lesson sections already hold a diagram or a demonstration unit, so free places are few.

The rollout followed on 2026-11-25: 24 more small graphs on 20 lesson pages (functions 6, calculus 9, algebra 7, probability 2), which with the pilot makes 27 on 22 pages. How the places were found: a script listed the 119 sections of the 79 linked lessons whose content is text only; every candidate text was read; a graph was placed only where the text describes something a graph of a function shows (a reflection, a limit, a moving vertex, a family with a parameter). Sections of rules, worked algebra and all complex numbers sections were left. Kinds in the rollout: step by step 7, slider 8, picture that wakes up 7, formula box 2; the list is `gs-specs.mjs`.

The tools for this are kept outside the repository, in `%TEMP%/brief-edit`: `free-sections2.mjs` (lists text-only sections), `gs-specs.mjs` (one entry per graph: page, section id, kind, scene, steps, caption), `gs-plant.mjs` (checks that every row can be read and every figure builds, then plants: a `gsFigures` object in `getStaticProps`, the prop, the import, and one line after the section's text; `--write` to plant), `gs-check.mjs` (opens each page, uses each graph once, takes a picture). A page that already has `gsFigures` gets the new entries added to it.

A section never ends on the graph itself (owner, 2026-11-26): right after each small graph comes one short paragraph of two sentences, a remark on what the reader has just seen. It is a plain string in the section's content, marked `/* gs-remark */`; the 27 were placed by `gs-remarks.mjs`.

Writing rules that came up: a product with a slider letter is written with `*` (`a*x^3`, `(x - p)*(x - q)`); a piece of a function is a row with a restriction (`y = x + 1 {x < 1}`); a point that follows a slider is a row `(a, a^2)`; a caption goes in as `caption={"…"}` so that backslashes are written as in any JavaScript string.

## Home sections of the function families

There is one all-in-one pair for all functions, in /functions (owner, 2026-11-23). Each family of functions is at home in another section, which has its own specific tools and calculators: sin and cos in Trigonometry; linear, quadratic, polynomial, rational, radical, exponential, logarithmic and absolute value functions in Algebra. `pages/functionFamilies.js` is the one list of those homes (`FAMILIES`, `familyHome(family)`, `familyPages()`).

`shells/parts/FamilyLinks.jsx` draws the home of the function on screen: one sentence ("This is a logarithmic function. More in Algebra:") and a pill for each tool (blue) and calculator (amber) of that family. It is shown in the Function Explorer (panel "About this function") and in the Graphing Calculator (under the list, for the selected function, or the first one). It follows what is typed. A function with no home (floor(x), a constant) shows nothing.

The family comes from the engine: `analyzeFunction().family`, or `functionFamily(text)` when only the name is needed (reads the formula, does not study the function). Inverse trigonometric functions count as trigonometric, cube roots as radical, and any other named function is "General".

Each entry has a `lesson` address that is not shown yet; links to lesson pages come with the lesson-linking stage. Sections with no functions of their own (arithmetic, combinatorics, set theory, logic, linear algebra, geometry) have no entry. To add a page: one line in its family's entry. Checker: `%TEMP%/brief-edit/fam-check.cjs`.
## The Illustration shell

A frozen picture for a lesson page, made at build time from a saved scene and placed with the site's demonstration frame (`app/components/demo-unit/demoUnitFrame.js`), so it is a content item like the existing frozen pictures and the diagrams gallery can read it the same way. Test page: `pages/test52`. File: `illustration-build.js` (getStaticProps only).

Saved scenes live in `app/api/db/repositories/saved-scenes/<subject>.json`, one file per subject, each a list of records (owner left the choice to me, 2026-11-19). JSON has no Infinity: an axis stretch that runs on for ever is written `"Infinity"` / `"-Infinity"` and read back as numbers. A saved scene is a record: `{ id, title, subject, concept, tool: 'calculator' | 'explorer', scene, annotations, width, height, usedOn: [{ page, section }] }`. The picture is never saved; it is made from the record on every build, so a theme change or an engine fix updates every picture.

```js
import { illustrationFrame, checkIllustrations } from '@/app/components/graph-studio/illustration-build';

export async function getStaticProps() {
  const problems = checkIllustrations(savedScenes);          // stop the build on a bad record
  if (problems.length) throw new Error(problems.join('; '));
  return { props: { vertexUnit: illustrationFrame(record, { caption: 'Frozen picture', text: '…', tools: { calculator: '/…', explorer: '/…' } }) } };
}
// <div dangerouslySetInnerHTML={{ __html: vertexUnit }} />
```

| Function | What it does |
| --- | --- |
| `illustration(record, { theme, width, height })` | The SVG, its size, its alt text and the `#scene=…` link part |
| `illustrationFrame(record, { caption, text, tools, linkText })` | The picture in the frame, with one "Open in Calculator" or "Open in Explorer" link carrying the scene. The text is HTML as for demoUnitFrame (no `$…$`) |
| `checkIllustrations(records)` (the engine checks run it over every file in `saved-scenes/`) | Missing fields, ids that are not lowercase-with-dashes, repeated ids, empty `usedOn`, rows that cannot be read, pictures that would not repeat |
| `whereUsed(records, id)` | The pages and sections that show a saved scene |

Pictures are drawn at 440 × 300 with 13 px labels and lesson colours; on a phone the frame shrinks them to the column and the labels stay about 10 px. The same record gives the same SVG, character for character (checked). Each SVG carries `data-scene-id`.

Every shell's export window has a tab **Save as illustration**: title, subject, concept, page, section and the tool to open; it writes the record of what is on screen, ready to copy into the subject's file in `saved-scenes/`. The picture's link names the saved scene: `tool?scene=<id>` (`link: 'packed'` puts the whole scene in the link instead).

Not built: choosing the tool from the content registry's concept-to-tool choice, the gallery generator run over a real page that uses these pictures.

## Analysis of one function

```js
import { analyzeFunction } from '@/app/components/graph-studio';

const data = analyzeFunction('(x^2-1)/(x-2)');          // window [-10, 10]
data.family        // 'Rational'
data.domain        // 'ℝ \ {2}'
data.roots         // [-1, 1]
data.asymptotes    // [2]
data.derivTex      // LaTeX of f′, or null when only a numeric derivative exists
data.error         // set when the text cannot be read; nothing else is set then

analyzeFunction('a sin(bx) + c', { params: { a: 2, b: 0.5 } });   // c counts as 1
// .parameters → ['a', 'b', 'c'],  .values → { a: 2, b: 0.5, c: 1 }
```

Also returned: `formula`, `formulaTex`, `fn`, `fnPrime`, `fnDoublePrime`, `derivStr`, `deriv2Str`, `deriv2Tex`, `range`, `parity`, `period`, `symmetryAxis`, `extrema`, `inflections`, `singularities`, `horizAsymptotes`, `yIntercept`, `sign`, `mono`, `concavity`, `bounded`, `bounds`, `continuous`, `endLeft`, `endRight`, `injective`, `xMin`, `xMax`.

Helpers in the engine for drawing from a result: `markersIn(data, xFrom, xTo)` (roots, extrema, inflection points, asymptotes in a stretch; repeated for periodic functions), `antiderivative(data)`, `areaPolygon(data, from, to)`, `integrate(data, a, b)`, `valueAt(data, x)`. For moving a function between tools: `pickFunction(scene, preferId)` (a function of x in a scene, with the sliders it uses) and `functionRows(text, params)` (the rows to send).

The numeric method is the one of the earlier explorer's `buildPipeline`, moved as it was. Derivatives are symbolic through math.js where it knows the functions used (not for `floor`, `ceil`, `round`, `sign`, `min`, `max`), numeric otherwise.

## From one tool to another: a scene in the link

A shell hands its state to another shell through the address alone:

```
/graphing-calculator#scene=eyJlIjpbImYoeCkgPSAwLjF4XjIgLSAyIl0sInciOlswLDAsMC4wMywwLjAzXX0
```

- The part after `#` never reaches the server: no page is built for it, nothing is logged, and static pages keep working.
- It holds the rows (with sliders, ranges, colours, labels), the view, the settings that differ from the defaults, and the title. Row ids and defaults are left out, so a one-function link is about 100 characters.
- What is read from a link is checked (shape, sizes, colours, numbers) before use; a bad link is ignored.
- A link is used once: the receiving shell reads it and removes it from the address, so a reload does not bring it back over later work.

| Shell | Prop | What it adds |
| --- | --- | --- |
| `ExplorerShell` | `calculatorHref="/graphing-calculator"` | An "Open in Calculator" button: the function as the row `f(x) = …`, at the view on screen, in a new tab |
| `CalculatorShell` | `explorerHref="/function-explorer"` | An "Explore" button: the selected row when it is a function of x whose other letters are sliders of the scene, otherwise the first such row; greyed out when there is none. The sliders travel with it |
| both | `linkParam="scene"` | The name used in the address; `null` makes the shell ignore links |

Arriving at the calculator by a link shows the linked scene; the draft that was kept there is one Undo away, and the note above the list says so. Arriving at the explorer opens the first such function of the scene with its sliders (values and limits). "Open in Calculator" sends the function and one slider row per parameter. A row that depends on another row (`g(x) = f(x - 1)`, `y = d x` with `d = a + 1`) cannot be explored on its own.

In code: `sceneHash(scene)` → `'#scene=…'`, `readSceneHash(location.hash)` → a scene or `null` (both exported from the package entry).

This settles decision 13 of the brief (how a link carries the state) in the simplest way that needs no server. Saved scenes with ids (decision 12) are still open; a link to a saved scene could later use the same `#` place.

The Calculator has a "Copy link" button: it puts the address of the page with the whole graph (rows, sliders, view) on the clipboard. `linkParam={null}` takes the button away.

## Closed gaps (2026-11-20)

| Gap | Now |
| --- | --- |
| Typing `sin^2 x`, `sin^2(2x)` | Read as (sin x)², shown as sin²x. `sin^-1 x` (also cos, tan) is arcsin x |
| Primes | `f'(x)`, `f''(x)`, `f′(x)` are the first and second derivative of a function f of the scene (worked out from f numerically). Without an f the row says so. The editor's `f^{\prime}` is read too |
| `∞`, `≠` | Usable in restrictions: `{0 < x < ∞}`, `{x ≠ 1}`. A row such as `y ≠ x` says that ≠ belongs inside a restriction |
| Curves that only touch zero | `(x² + y² − 1)² = 0` and `(x − y)² = 0` are drawn. When F never changes sign on screen but comes close to 0, the zero lines of its slopes are traced and kept where F is 0 |
| Curves that swing faster than a pixel | A probe of every second pixel column counts turns; when a quarter of the columns turn several times, the curve is drawn column by column as the stretch of values it takes there (sin(1000x) is a band from −1 to 1; tan from far away fills every column) |
| Special points | Also for x = g(y), parametric and polar curves (axis crossings, highest and lowest points) and equations in x and y (axis crossings); a selected y = f(x) curve also shows where it meets those |
| Saved scenes by id | `/calculator?scene=parabola-vertex` opens that saved scene. The tool page gets the records in getStaticProps with `savedScenesForTools()` from `saved-scenes.js` and passes `savedScenes` to the shell. A scene packed after the # wins over an id. Lesson pictures now link by id |
| Heavy work off the page | `graph/useGeometry.js`: a scene whose drawing takes longer than 12 ms on the page moves to a background thread (`engine/geometry.worker.js`); the last picture stays until the new one is ready. Curves given as functions (`curves` prop) and browsers without workers stay on the page. Graph prop `offThread`: 'auto' (default), 'never', 'always'. Test page: `pages/test53` |

## Reading decisions (owner, 2026-11-20)

- `sin x^2` is sin(x²), as in Desmos. The square of the sine is written `sin^2 x` or `(sin x)^2`.
- A parametric curve without a range runs 0 ≤ t ≤ 2π (Desmos uses 0 ≤ t ≤ 1), so circles and ellipses come out whole.
- A scene carried in a link is packed after the # (`#scene=…`); a saved scene is named by `?scene=<id>`.

## The Graph component

```jsx
import { Graph } from '@/app/components/graph-studio';

<Graph
  scene={doc} onSceneChange={setDoc}      // controlled; or defaultScene={doc}
  selectedId={id} onSelect={setId}
  interaction={{ pan: true, zoom: true, dragPoints: true, trace: true, select: true }}
  overlays={{ specialPoints: 'selected' }} // or 'none'
  annotations={[{ type: 'vline', x: 2, dashed: true, label: 'x = 2' }]}
  curves={[{ id: 'd', f: x => 2 * x, color: '#475569', width: 1.5, dashed: true }]}   // extra curves given as functions
  onHover={p => …}                         // pointer in world units, null when it leaves
  onViewport={bounds => …}                 // the visible rectangle, when it changes
  theme="lesson"                           // overrides scene.settings.theme
  style={{ width: '100%', height: 420 }}
  ref={graphRef}
/>
```

- Works with no props (an empty grid).
- `ref`: `getSVG({ width?, height?, theme?, withSelection? })`, `getPNG()`, `getView()`, `setView(view | fn)`, `getScene()`, `getBounds()`, `getGeometryStats()`.
- Gestures: drag to move, wheel to zoom about the pointer, Shift + wheel x only, Alt + wheel y only, two-finger pinch, hover for coordinates on a curve, click a curve to select it, click a grey dot to pin its coordinates, drag a point bound to sliders.
- Annotations (world coordinates, drawn by both renderers): `vline`, `hline`, `xBand`, `yBand`, `line` (`{ x, y, slope }`, across the whole picture), `point` (`{ x, y, style: 'hollow' | 'solid', color, radius, label }`), `polygon` (`{ points: [[x, y], …], color, opacity, stroke }`), `segment` (`{ x, y, x2, y2, color, width, dashed }`).
- `curves` are for curves that are not rows of the scene (a derivative worked out by the analysis, for instance). `type: 'curveY'` with `g` draws x = g(y).

## Themes

Built in: `default`, `dark`, `lesson` (the site's blue, navy, amber), `projector`. A theme is a plain object; `ui` inside it styles the chrome of the shells.

```js
import { getTheme, registerTheme } from '@/app/components/graph-studio';
getTheme('dark');
getTheme({ base: 'lesson', curveWidth: 3 });
registerTheme('exam', { base: 'default', palette: ['#06357A', '#B45309'] });
```

No violet or indigo in any built-in theme.

## Pictures at build time

```js
import { sceneToSVG } from '@/app/components/graph-studio';

export async function getStaticProps() {
  return { props: { svg: sceneToSVG(scene, { width: 560, height: 320, theme: 'lesson' }) } };
}
```

No DOM is used, and the same scene always gives the same text.

## Figures in a lesson

A lesson gets its graphs as figures. Five kinds are agreed and built.

| # | Kind | What the reader can do | Built |
| --- | --- | --- | --- |
| 1 | Picture | Look | `GraphPicture` |
| 2 | Picture that wakes up | Press a button, then move, zoom, tap a curve for its points; Done puts the picture back | `GraphPictureLive` |
| 3 | Graph with sliders | Move the author's sliders under the graph; Reset puts them back | `GraphSliders` |
| 4 | Try your own | Rewrite the formula in a box under the graph, or press an offered formula; Reset puts the author's back | `GraphTry` |
| 5 | Step by step | Press Next and Back (or a dot) under the picture; each step has its own sentence and picture | `GraphSteps` |

```jsx
import { GraphPicture, GraphPictureLive, GraphSliders, GraphTry, GraphSteps } from '@/app/components/graph-studio/lesson';
import { scenePicture, sceneSteps } from '@/app/components/graph-studio/lesson-build';

export async function getStaticProps() {
  return { props: {
    parabola: scenePicture({ expressions: ['y = x^2/4 - 2'] },
      { width: 560, height: 320, annotations: [{ type: 'point', x: 0, y: -2, label: 'vertex' }] })
  } };
}

<GraphPicture picture={parabola} caption="The parabola $y = rac{x^2}{4} - 2$." />
<GraphPictureLive picture={parabola} caption="…" calculatorHref="/…" explorerHref="/…" />
```

- `scenePicture(scene, { width, height, theme = 'lesson', annotations, alt, narrowWidth = 340 })` runs at build time only and returns plain data: the drawing, a second drawing of the same rectangle for phones (so the numbers on the axes stay readable; shown at 480 px and narrower), the text for readers who cannot see it, the scene, and the link part `#scene=…`.
- Figure props: `picture`, `caption` (LaTeX between `$…$`), `calculatorHref`, `explorerHref` (each adds an "Open in …" link that carries the scene), `maxWidth`, `align` (`'center'` | `'left'`). `GraphPictureLive` also takes `buttonLabel`.
- Weight: a page with figures does not download the engine. It arrives (file `shells/embeds/LiveGraph.jsx`) when a reader first presses "Move and zoom". Import figures from `lesson`, never from the main entry.
- The live graph opens on exactly the rectangle of the picture. Points cannot be dragged in it.
- `GraphSliders` shows one slider for every slider row of the scene (`{ text: 'a = 1.5', slider: { min: -3, max: 3, step: 0 } }`); `only={['a']}` shows some of them. It loads as a picture; the engine is fetched when the figure comes near the screen, and the picture gives way to the live graph at the first move of a slider. The graph does not move or zoom, so a finger on it scrolls the page. The "Open in …" links carry the reader's slider values. Extra props: `only`, `resetLabel`.
- `GraphTry` shows the formula of one row in a box. Which row and which formulas are offered is said at build time: `scenePicture(scene, { editable: 1, tries: ['y = x^3 - 3x', 'y = 1/x'] })` (`editable` is the row's number from 0 or its id; default: the first row that draws something). It loads as a picture with the formula typeset; the math editor and the engine are fetched when the reader presses the box or an offered formula. While the text cannot be read, the last good graph stays and one line says so. The graph does not move or zoom. The "Open in …" links carry the reader's formula. Extra props: `label`, `triesLabel`, `resetLabel`.
- `GraphSteps` takes `steps={sceneSteps(scene, [step, …], options)}`. A step may have `text` (LaTeX between `$…$`), `show` (which rows are drawn: numbers from 0, or ids), `set` (slider values for this step, e.g. `{ a: -1 }`), `expressions` (other rows altogether), `view`, `annotations`, `alt`. Every step is a ready-made drawing, so this figure never downloads the engine. The place of the sentence has the height of the longest one, so nothing moves between steps. The "Open in …" links carry the scene of the step on show. Weight: about 12 KB of drawing per step (plus the phone drawing) inside the page, before compression. Extra prop: `start`.
- Test page: `pages/test46`.

## Lab and tests

- Lab page: `pages/test43` (not tracked by git). It lists 33 hard cases, each with a sentence saying what a correct picture is, and can show the SVG output beside the canvas.
- Engine tests: `node app/components/graph-studio/engine/tests/engine.test.mjs` — 232 checks; exits 1 on failure. A reported bug becomes a new lab case and a new check.

## Known gaps

- The filled area of a region is stepped at 2 px; the boundary line covers the steps, except along a restriction edge that is not straight up or across.
- Nested absolute bars are not supported when typed as `|…|` in plain text; the math editor writes `abs(…)`, which nests.
- The on-screen math keyboard was not tried on a real phone.
- An x² + y² = 0 (a single point) shows a tiny mark at most.
- After `?scene=<id>` the address keeps the id (Next.js puts it back after the page wakes), so a reload opens the saved scene again, as one Undo step over the draft.
- Hover labels and pinned labels are not part of the SVG output. The Explorer's legend is HTML, so it is not in exported pictures either.
- Explorer: `floor(x)` and similar step functions report a run of false roots on the step that lies on the axis (as the earlier explorer did).
- Explorer: derivative formulas come from math.js as it simplifies them; some are correct but not in the shortest form.

## Not built yet

Calculator with graph on the site's existing calculator pages (the step-by-step solutions they already show are not connected); more scenarios; a proof-style scenario (the player is ready for non-function rows, untried); more concept tools (the other sixteen wrappers of the earlier site, as data files); a play button for sliders in a lesson figure; in the Explorer: g in the Table and Map views while comparing, the picker for insight cards, a symbolic parent-and-transformations panel (still a static sketch); saved scenes with ids (decision 12 in the brief); "Explore" for a row that depends on another row; Web Worker; axis highlights, secant annotations.
