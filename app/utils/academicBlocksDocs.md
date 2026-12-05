# academicBlocks.js — Documentation

`renderAcademicBlockHTML` is the renderer behind the `@academic[...]@` syntax used throughout the site's content. It takes a block-type token, a raw content body, and optional formatting flags, and produces a self-contained HTML string with inline styles. The string is then injected into the React tree by `processContent` via `dangerouslySetInnerHTML`.

This document is the reference for every block type, every option, and every piece of inline syntax that works inside the content body.

---

## 1. Where it lives and how it's wired

- File: `academicBlocks.js`, exporting `renderAcademicBlockHTML(content, blockType, customWidth, customAlign, customOpts)`.
- Consumer: `processContent.js`, which scans the source string for `@academic[...]@`, extracts the type and options, and calls `renderAcademicBlockHTML`. The returned HTML is wrapped in a `<div dangerouslySetInnerHTML={{ __html: ... }} />`.
- Math rendering: uses `react-katex` (`BlockMath`, `InlineMath`) serialized through `ReactDOMServer.renderToString` because the output is a static HTML string, not a React tree.

You do not call `renderAcademicBlockHTML` directly from content. You only write the `@academic[...]@` source, and the rest is automatic.

---

## 2. The `@academic` source syntax

General shape:

```
@academic[<type>[,<opt>:<value>,...]:<content>]@
```

- `<type>` — one of the block types listed in §4 (e.g. `theorem`, `formula_callout`).
- Zero or more `<opt>:<value>` pairs, comma-separated, before the first content `:`.
- Everything after the type+options separator `:` is the content body.

The parser distinguishes the type-options block from the content body using a regex that locates the first `:` whose left-hand side is **not** one of the known option keys (`width`, `align`, `cite`, `tags`, `number`, `linkto`, `collapsible`, `compact`, `aside`). This lets options like `width:60%` keep their colon intact.

### Minimal example

```
@academic[theorem:Pythagorean Theorem
For any right triangle with legs $a$ and $b$ and hypotenuse $c$:
$$a^2 + b^2 = c^2$$]@
```

The first line of the content is the title; everything after is the body.

---

## 3. Inline syntax usable inside the content body

These work in both the title line and the body, processed by an internal `processInline` helper:

| Syntax | Renders as |
|---|---|
| `$...$` | Inline math (KaTeX) |
| `$$...$$` | Block math (KaTeX) |
| `**...**` | Bold |
| `[label](url)` | External link (new tab) |
| `[label](!path)` | Internal link (same tab); leading `!` is stripped, `/` prepended if missing |
| `@[code]@` | Monospace inline code with light gray background |
| `\t` | 8 non-breaking spaces (indent) |
| `<center>line</center>` | Centered single line |

A blank line in the body produces a small vertical spacer.

---

## 4. Block types catalog

Every block type has a fixed color theme defined in the internal `styles` object. Types are grouped below by family.

### 4.1 Original boxed types

| Type | Look |
|---|---|
| `theorem` | 2px blue ring, pale blue bg, label "Theorem" |
| `definition` | 2px green ring, pale green bg, label "Definition" |
| `lemma` | 2px magenta ring, pale magenta bg, label "Lemma" |
| `example` | 2px indigo ring + 8px left accent, pale indigo bg, label "Example" |
| `proof` | 1px gray ring, very light gray bg, label "Proof" |

### 4.2 Thick-left variants

Same colors as 4.1 but with a 10px-wide left accent bar and a thin 1px outline elsewhere.

| Type |
|---|
| `thick_left_theorem` |
| `thick_left_definition` |
| `thick_left_lemma` |
| `thick_left_example` |
| `thick_left_proof` |

### 4.3 Color callouts

| Type | Look | Label |
|---|---|---|
| `gray` | Neutral gray | "Note" |
| `yellow` | Warning yellow | "Pitfall" |

### 4.4 Augmented (pedagogical) types

| Type | Look | Notes |
|---|---|---|
| `corollary` | Purple, 6px left accent | Label "Corollary" |
| `remark` | Slate left bar, transparent bg, italic body | Label "Remark" |
| `warning` | Red, no left accent | Label "⚠ Warning" |
| `tip` | Teal | Label "✓ Tip" |
| `exercise` | Orange | Label "Exercise" |
| `solution` | Dashed orange | Label "Solution"; pulls up against the preceding block (`tightTop`) |
| `intuition` | Amber | Label "💡 Intuition" |
| `recall` | Dashed blue | Label "↩ Recall" |

### 4.5 Notation variants

Seven color themes for short notation entries:

| Type | Theme |
|---|---|
| `notation_slate` | Cool blue-gray |
| `notation_teal` | Teal |
| `notation_lavender` | Soft violet |
| `notation_beige` | Warm beige |
| `notation_mono` | Slate gray, monospace title |
| `notation_indigo` | Indigo on transparent bg |
| `notation_stone` | Warm stone |

The bare alias `notation` maps to `notation_beige`.

### 4.6 Combo types

These split the body on a single line containing only `---`:

| Type | Renders as |
|---|---|
| `theorem+proof` | Theorem-styled top, neutral proof-styled bottom |
| `lemma+proof` | Lemma-styled top, neutral proof-styled bottom |
| `corollary+proof` | Corollary-styled top, neutral proof-styled bottom |

Source shape:

```
@academic[theorem+proof:Title
Statement body here.
---
Proof body here.]@
```

### 4.7 Formula callouts

Special-purpose blocks for embedding reference-style formula cards in content pages, with a built-in back-link footer. See §6 for the dedicated section.

| Type | Look |
|---|---|
| `formula_callout` | 2px blue ring, sans-serif title with bottom border |
| `formula_callout_serif` | Same shell, centered serif title with bottom border |

---

## 5. Options reference

All options are passed inline before the content separator `:`. Multiple options are comma-separated. Values are read as plain strings (no quoting needed unless the value itself contains a comma).

| Option | Type | Effect | Applies to |
|---|---|---|---|
| `width` | CSS length (e.g. `60%`, `400px`, `40rem`) | Sets explicit width and `max-width` | All types |
| `align` | `left` \| `center` \| `right` | Horizontal alignment when a width is set | All types |
| `cite` | string | Adds an italic right-aligned citation footer | All non-combo types |
| `tags` | pipe-separated string (e.g. `geometry\|classical`) | Renders colored pill tags below the title | All non-combo types |
| `number` | string (e.g. `1.1`) | Prepends `<Label> <number> — ` to the title | All non-combo types |
| `linkto` | URL string | Wraps the title in a link with a dashed underline | All non-combo types |
| `collapsible` | `true` | Renders the block as a `<details>` element with a click-to-expand summary | Single types |
| `compact` | `true` | One-line variant with small padding and reduced font size | Single types |
| `aside` | `true` | Floats the block to the right (`float: right`), 40% width default | Single types |

Mutually exclusive: `compact`, `collapsible`, and `aside` each take their own dedicated rendering branch — only one applies. If multiple are set, the order checked is `aside` → `collapsible` → `compact`.

### 5.1 Width and alignment defaults

For most types:

- No `width` set → block fills 100% of its parent, `margin: 20px 0`.
- `width` set, no `align` → centered (`margin: 20px auto`).
- `width` set, `align:left` → `margin: 20px 0`.
- `width` set, `align:right` → `margin: 20px 0 20px auto`.

Formula callouts override this; see §6.2.

---

## 6. Formula callouts (deep dive)

### 6.1 Purpose

Two block types render formula reference cards inline within content pages, distinct from the prose around them, with a built-in back-link to the formula's full reference entry on the relevant `/<section>/formulas` page.

### 6.2 Source convention — three lines

```
@academic[formula_callout:Composition of Functions
$$(f \circ g)(x) = f(g(x))$$
/functions/formulas#composition_of_functions]@
```

- **Line 1:** Title (the formula's display name).
- **Lines 2 to N-1:** The formula. Typically a single block math line, but can be multi-line.
- **Last line:** The destination URL. Optional leading `!` is accepted and stripped (for parity with the rest of the link convention on the site).

The footer renders as:

> Learn more about this formula: **Composition of Functions →**

with the link wrapped around the bold portion + arrow.

### 6.3 Variants

| Type | Title style |
|---|---|
| `formula_callout` | Sans-serif, left-aligned, 1.05rem, bottom border |
| `formula_callout_serif` | Serif (Georgia), centered, 1.2rem, bottom border |

Both share the shell (2px blue ring, pale blue background, vertical breathing room around the formula, footer with divider + back-link).

### 6.4 Width behavior

Different from other block types — formula callouts auto-grow:

```css
min-width: 60%;
width: fit-content;
```

- Formulas narrower than 60% → block sits at 60%.
- Formulas wider than 60% → block grows to fit the formula naturally, up to the parent's available width.
- No manual tagging required for wide formulas.

A `,width:` override is still accepted and forces an explicit width.

### 6.5 Centralized customization

All visual constants for formula callouts live in one object at the top of the file:

```js
const FORMULA_CALLOUT_DEFAULTS = {
  minWidth: '60%',
  borderColor: '#0040a0',
  background: '#f8f9ff',
  titleColor: '#0040a0',
  dividerColor: '#0040a040',
  formulaPadY: '18px',
  formulaPadYSerif: '20px',
  footerText: 'Learn more about this formula:',
  arrow: '\u2192',
};
```

Edit this object to retheme every formula callout site-wide.

---

## 7. The combo types (theorem+proof family) — deep dive

### 7.1 Source convention

```
@academic[theorem+proof:Pythagorean Theorem
For any right triangle with legs $a$ and $b$ and hypotenuse $c$, $a^2 + b^2 = c^2$.
---
Construct squares on each side and apply equal-area arguments.
By dissection, the squares on the two legs together equal the square on the hypotenuse.
$\square$]@
```

The `---` line separates the statement from the proof. Whitespace around `---` is allowed; the line must contain only the three dashes.

### 7.2 Rendering

- The top half uses the styling of the base type (`theorem`, `lemma`, or `corollary`).
- The bottom half uses a neutral light-gray "Proof" panel, separated by a dashed divider.
- Width defaults to 100% (override with `,width:`).

---

## 8. Special rendering branches

The renderer is a sequence of branches, checked in this order:

1. `formula_callout` / `formula_callout_serif` → §6.
2. `theorem+proof` / `lemma+proof` / `corollary+proof` → §7.
3. `aside: true` → floating sidebar block.
4. `collapsible: true` → `<details>`/`<summary>` block.
5. `compact: true` → one-line inline-styled variant.
6. Default → standard boxed block.

Branches 3–5 require an option flag and apply to any single (non-combo) block type. Branches 1–2 are triggered by type alone.

---

## 9. Integration with `processContent`

`processContent` does the following for each `@academic[...]@` match:

1. Strips the `@academic[` prefix and `]@` suffix.
2. Finds the first `:` not preceded by a known option key.
3. Splits into `beforeColon` (type + options) and `blockContent` (the body).
4. Splits `beforeColon` on commas: `parts[0]` is the type, the rest are options.
5. Calls `renderAcademicBlockHTML(blockContent.trim(), type, customWidth, customAlign, customOpts)`.
6. Stores the resulting HTML string in an `academicBlocks` array and replaces the match with `__ACADEMIC_PLACEHOLDER_N__`.
7. When the placeholder is later encountered, wraps the stored HTML in a `<div dangerouslySetInnerHTML>`.

No changes to `processContent` are needed when adding new block types — the new type token simply flows through.

---

## 10. Worked examples

### 10.1 Plain theorem

```
@academic[theorem:Triangle Inequality
For any vectors $\mathbf{u}, \mathbf{v}$:
$$\|\mathbf{u} + \mathbf{v}\| \leq \|\mathbf{u}\| + \|\mathbf{v}\|$$]@
```

### 10.2 Numbered theorem with tags and citation

```
@academic[theorem,number:1.1,tags:geometry|classical,cite:Euclid, Elements I.47:Pythagorean Theorem
For any right triangle with legs $a, b$ and hypotenuse $c$, $a^2 + b^2 = c^2$.]@
```

### 10.3 Collapsible solution

```
@academic[solution,collapsible:true:Solution to Exercise 3
Apply the chain rule to $f(g(x))$:
$$\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x)$$]@
```

### 10.4 Aside (floats right)

```
@academic[gray,aside:true,width:35%:Side note
This identity is often useful in proofs involving $\sin^2 + \cos^2 = 1$.]@
```

### 10.5 Compact warning

```
@academic[warning,compact:true:Don't forget the constant of integration
Every indefinite integral has a $+ C$ term.]@
```

### 10.6 Formula callout (sans)

```
@academic[formula_callout:Quadratic Formula
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
/algebra/formulas#quadratic_formula]@
```

### 10.7 Formula callout (serif), explicit full width for a wide formula

```
@academic[formula_callout_serif,width:100%:General Form of the Wave Equation
$$\frac{\partial^2 u}{\partial t^2} = c^2 \left( \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2} \right)$$
/calculus/formulas#wave_equation]@
```

### 10.8 Theorem + proof combo

```
@academic[theorem+proof:Mean Value Theorem
If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists $c \in (a, b)$ with $f'(c) = \frac{f(b) - f(a)}{b - a}$.
---
Apply Rolle's Theorem to $g(x) = f(x) - L(x)$, where $L$ is the secant line through the endpoints.
$\square$]@
```

---

## 11. Caveats and gotchas

- **No `:` in titles before the content separator.** The parser splits on the first `:` not preceded by an option key. A title beginning with `Pythagorean:` would have its `Pythagorean` interpreted as the type. (Inside the body, `:` is free.)
- **Pipe `|` is reserved as the tag separator.** If a tag value needs a literal pipe, you'd need to pass `tags` as an array via a code path, not via the source syntax.
- **`---` is reserved inside combo types** as the statement/proof separator. A literal `---` inside a statement or proof body will be mis-split.
- **`collapsible: true` blocks don't render their content until expanded.** For SEO purposes, anything you want indexed should stay outside collapsibles.
- **The `aside` branch uses `float: right`.** It pulls out of the normal flow. Use only when the surrounding content is long enough to wrap around it.
- **Formula callout URLs are emitted raw into `href`.** The renderer does not prepend `/` or do other rewriting. If you write `functions/formulas#x` instead of `/functions/formulas#x`, the link will be treated as relative to the current path.
- **Math in titles is supported but layout-sensitive.** Block math (`$$...$$`) inside a title row will render but may produce unusual vertical spacing. Inline math (`$...$`) is the safe choice for titles.

---

## 12. Adding new block types

To add a simple new boxed type:

1. Add an entry to the `styles` object with `border`, `background`, `color`, and `label`.
2. Optionally set `borderLeft`, `italic`, `mono`, or `tightTop` flags for special handling.
3. The renderer's default branch picks it up automatically.

To add a structurally different block (like the formula callouts or the combo types), add a dedicated branch near the top of `renderAcademicBlockHTML`, before the default flow. Follow the patterns established by `formula_callout` and `theorem+proof`.

`processContent` does not need changes for any new block type that goes through the existing `@academic[...]@` syntax.
---

## 13. Fact blocks: `fact` and `fact_card`

Pure helpers live in `app/utils/factBlocks.mjs` (no React): parsing, ids, `extractFacts`, `collectFactsDeep`, and the palette `FACT_COLORS`. Change `FACT_COLORS` to retheme every fact element.

### 13.1 `fact` — "Did you know"

Label **Did you know**. Nothing floats. Two layouts:

| Layout | When | How |
| --- | --- | --- |
| **Standalone** (default) | The fact shares only the general topic with the text around it | Full-width block |
| **Tied** | The fact belongs to a specific paragraph | The paragraph and the fact side by side in one light gray block. The paragraph goes inside the block, after `===` |

`aside:true` is ignored: old aside facts render as standalone.

Standalone:
```
@academic[fact,id:symmetric-square-only:A symmetric matrix must be square
$A^T = A$ compares two matrices, so both must have the same size. ...
---
builton: Symmetric matrix | /linear-algebra/definitions#symmetric_matrix
builton: Transpose | /linear-algebra/definitions#transpose]@
```

Tied:
```
@academic[fact,id:sym-and-skew:Only the zero matrix is both symmetric and skew-symmetric
$A^T = A$ and $A^T = -A$ give $A = -A$, so $2A = 0$ and $A = 0$.
---
builton: Skew-symmetric matrix | /linear-algebra/definitions#skew_symmetric_matrix
===
Uniqueness rests on the fact beside this text. If $A = S_1 + K_1 = S_2 + K_2$ ...]@
```

| Footer line | Format | Renders as |
| --- | --- | --- |
| `builton:` | `Label \| URL`, repeatable | "Related definitions" links |
| `similar:` | `Label \| URL`, repeatable | "Similar" links |
| `summary:` | one line | Text in "Facts on this page". Default: first sentence of the body |
| `detailslabel:` | one line | Text of the details toggle. Default: Explanation |

| Option | Effect |
| --- | --- |
| `id:<slug>` | Anchor id. Default: `fact-` + slug of the title |
| `collapsible:true` | Standalone only: title visible, body on click |
| `nolist:true` | Keep the block out of "Facts on this page" |

Every fact gets an `id`, `data-fact`, and `scroll-margin-top`. It also carries a hidden "All facts on this page ↓" link to `#facts`, shown only on pages that have that section.

### 13.2 `fact_card` — rubric fact

Claim, surprise line, "Why it is true", footer. Three parts split by `---`.

```
@academic[fact_card,id:det-square-only,tags:determinants|geometry:The determinant is defined only for square matrices
It feels like any table of numbers should have one.
---
The determinant measures how a map scales area or volume. ...
---
builton: Determinant | /linear-algebra/definitions#determinant
similar: Trace is defined only for square matrices | /linear-algebra/facts#trace-square-only]@
```

Options: `id`, `tags:a|b` (chips), `collapsible:true`, `width`.

### 13.3 "Facts on this page"

A section added after the last section of a page. Its data comes from `getStaticProps`, so it is in the static HTML.

```js
// getStaticProps
const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
const pageFacts = getPageFacts('/linear-algebra/matrix')
return { props: { ..., pageFacts } }

// page component
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
const pageSections = withFactsSection(genericSections, pageFacts)
<SectionTableOfContents sections={pageSections} ... />
<Sections sections={pageSections} />
```

- `getPageFacts(url)` reads the page's own source file, skips `//` comment lines, drops `nolist:true` blocks and repeated ids.
- It returns `null` when the page has fewer than `FACTS_MIN` facts (3, in `factBlocks.mjs`). Then no section is rendered.
- `hubUrl` links to `/<subject>/facts` once `pages/<subject>/facts/index.jsx` exists.
- Wired so far: `/linear-algebra/matrix`.

The section's `link` is the subject facts hub (`hubUrl`); `Sections` renders it as the section's link.

`withFactsSection` puts the section right before the FAQ section (id `faq`), or at the end if there is none. Because the same array feeds the side menu, the section appears there too.

Component: `FactsList.jsx` (the card and `withFactsSection`).

### 13.4 Facts index

`node build-facts-index.mjs` (also `npm run facts-index`, and the first step of `npm run build`) scans `pages/` and `app/` and writes `app/api/db/facts/facts.index.json`: id, kind, title, summary, page, url, file, builton, similar. Commented-out `//` lines are skipped.

`npm run facts-check` prints warnings only:
- the same id twice in one file (often an unused old copy of the content);
- a `similar:` link to `…#fact-…` that matches no fact.

### 13.5 Facts hubs

One data file per subject: `app/api/db/facts/<subject>.facts.js`. One list of facts, one look on the hub.

- Facts written directly in the file (not yet placed in a lesson).
- Facts copied from lesson pages by `node scripts/facts-from-pages.mjs`. They carry `lesson: { url, label }`, so the hub links back to the lesson. The script skips facts already copied; run it again after adding facts to pages.
- Page: `pages/<subject>/facts/index.jsx` → `<FactsHub data={data} />`.
- `FactsHub.jsx`: groups (Roman numerals) and categories. Groups and categories not listed in the file are added from the facts, with labels made from their ids. Chips filter by `bridges`.
- `FactCard.jsx`: one card. Shows "In the lesson" when the fact has `lesson`.

### 13.6 Placing a fact on a lesson page (routine)

1. **Plan.** In `<subject>.facts.js`, give the fact `category: '<page below subject>'` and `target: '/<subject>/<page>'`.
2. **Status.** `npm run facts-status linear-algebra` lists every page: facts on the page, facts planned, the count after placement, and whether the page is wired.
3. **Place.** Edit the page: pick the section, adjust the prose around it, insert the block with the **same id**:
   `@academic[fact,aside:true,width:35%,id:det-square-only:Title` … `]@` (footer with `builton:` lines).
4. **Sync.** `npm run facts-sync`. The fact in the file gets `lesson: { url, label }` and loses `target`. Facts new on pages are appended.
5. **Wire.** When the page reaches 3 facts, add `getPageFacts('<url>')` to its `getStaticProps` and pass `withFactsSection(genericSections, pageFacts)` to both the side menu and `<Sections>`.
6. **Review** the page in `npm run dev`.

### 13.7 Details and components

**Details in a block** — after a `+++` line (between the footer and `===`). Text, math, display math, links, SVG. Closed by default, text stays in the HTML.

```
@academic[fact,id:skew-zero-diagonal:A skew-symmetric matrix has zeros on its diagonal
On the diagonal, $A^T = -A$ reads $a_{ii} = -a_{ii}$, so $a_{ii} = 0$.
---
builton: Skew-symmetric matrix | /linear-algebra/definitions#skew_symmetric_matrix
detailslabel: Why
+++
Transposing swaps $a_{ij}$ and $a_{ji}$ ...
$$a_{ii} = -a_{ii} \Longrightarrow a_{ii} = 0$$]@
```

**Any component on a lesson page** — `<Fact>` (`app/components/page-components/facts/Fact.jsx`) in a section's content array. Same look. Anything inside `<Fact.Details>` renders. Props: `id`, `title`, `summary`, `builtOn`, `similar`, `detailsLabel`, `detailsOpen`, `tiedTo`, `nolist`. Use string literals for `id`, `title`, `summary`: `getPageFacts` and the sync script read them from the source.

**Facts page** — fact fields `details` (text) and `visual: { component, props }`. The page passes `components={FACT_COMPONENTS}` to `FactsHub`; `visual.component` is looked up there. Add a component: import it in the page and add it to `FACT_COMPONENTS`.

**Facts on this page** — no details or components; facts that have them get an "explanation" or "interactive" mark.

## 14. Rule blocks: `rule`, `rule_theorem`, `rule_lemma`, `rule_corollary`, `rule_axiom`

Helpers: `app/utils/ruleBlocks.mjs`. Rendered by `renderFactLike`, the same function as `fact`, with the rule palette (`RULE_COLORS`) and a kind tag before the title.

### 14.1 Titled block
Same content parts as `fact` (section 13), in this order; everything after the body is optional.
The details part may have several sections: each `+++ Label` line starts one, and two or more sections render as tabs.

```
@academic[rule_theorem,id:mean-value-theorem:Mean Value Theorem
<statement>
---
builton: <Label> | <URL>        (repeatable) → Related definitions
similar: <Label> | <URL>        (repeatable) → Similar
summary: <one line for "Rules on this page">
detailslabel: <label of a bare +++ section>
+++ Proof
<text, $math$, $$display math$$, links, SVG>
+++ Example
<…>
+++ Watch out
<…>
===
<tied prose: the paragraph this rule belongs to>]@
```

- One section (bare `+++` or one `+++ Label`): a single closed toggle, as in `fact`.
- Two or more sections: a tab bar under the statement, closed at first; a tab opens its panel, ▲ closes. No client JS (radio inputs and a style rule scoped to the block id). Every panel is in the static HTML.
- A bare `+++` takes the default label below (or `detailslabel:`); a later bare `+++` is "Part n".
- Lists (rule blocks only, in the statement and in every section): lines starting with `- ` form a bulleted list, lines starting with `1. `, `2. ` … a numbered list. Use them for any statement with more than one part, with a bold label per item: `- **Commutative:** $A + B = B + A$.` Other block types are not affected.

| Type | Tag | Default label of a bare `+++` |
| --- | --- | --- |
| `rule` | RULE | Proof |
| `rule_theorem` | THEOREM | Proof |
| `rule_lemma` | LEMMA | Proof |
| `rule_corollary` | COROLLARY | Why it follows |
| `rule_axiom` | AXIOM | Explanation |

Options: `id:<slug>` (always set it; default `rule-` + slug of the title), `collapsible:true`, `nolist:true`, `width`, `align`.
The block carries `id`, `data-rule`, `data-rule-kind`, `data-rule-id`, and a hidden "All rules on this page ↓" link (`data-rule-list-link`), shown only when the page has the "Rules on this page" section.

### 14.2 `_plain` variants
`rule_plain`, `rule_theorem_plain`, `rule_lemma_plain`, `rule_corollary_plain`, `rule_axiom_plain`: no title, the whole content is the statement. A quiet box as wide as its text. Not listed, not indexed, not synced.

### 14.3 Scripts
| Command | What it does |
| --- | --- |
| `npm run rules-sync [section]` | Copies titled rule blocks from lesson pages into `app/api/db/rules/<section>/<sub-section>.rules.js` |
| `npm run rules-status <section> [sub-section]` | Per lesson page: rules on the page, planned, count after placement, wired |
| `npm run rules-index` | Writes `app/api/db/rules/rules.index.json`. Also a step of `npm run build` |
| `npm run rules-check` | Warnings only: repeated ids, broken `similar` anchors, data entries whose page anchor is gone |
