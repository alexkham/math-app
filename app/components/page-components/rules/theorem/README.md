# Theorem (lesson pages)

Used on: `/linear-algebra/matrix/operations` (`transpose-of-product`).

Files:
- `Theorem.jsx` — the theorem block. The condition and the statement(s) are one block. The tabs are buttons in a second block under it, always visible. All tabs and links come from data.
- `MatrixShapes.jsx`, `ConditionMap.jsx` — child components for tabs (demo content).

## Data flow

1. The rule is an entry in `app/api/db/rules/<section>/<sub-section>.rules.js`. Lesson-only parts are in its `display` field.
2. The page writes `<Theorem id="…" data={pageTheorems} />`. The id is a plain string literal.
3. `getStaticProps` calls `getPageRuleData(url)` (`app/utils/getPageRules.mjs`). It reads the page source, finds the `<Theorem id>` elements, takes their entries from the data files and returns `{ pageRules, pageTheorems }`.

```jsx
// getStaticProps
const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/operations')
return { props: { pageRules, pageTheorems, ... } }

// page
<Theorem id="transpose-of-product" data={pageTheorems} components={{ MatrixShapes }} />
const pageSections = withFactsSection(withRulesSection(genericSections, pageRules), pageFacts)
```

## One statement or a stack

Each item of `display.statements` is one statement block with its own buttons.

- **Stack:** several items. Every point has its own block and its own tabs.
- **One block:** one item. Write all points in its `text`, one per line. Lines that start with `(a)`, `(b)`, `(i)`, `(1)` become a labelled list. The buttons belong to the whole block.

```js
// stack
statements: [
  { label: '(a)', text: '$(A^T)^T = A$;', tabs: [ … ] },
  { label: '(b)', text: '$(A + B)^T = A^T + B^T$.', tabs: [ … ] },
]

// one block
statements: [
  { text: '(a) $(A^T)^T = A$;\n(b) $(A + B)^T = A^T + B^T$.', tabs: [ … ] },
]
```

In a stack the `lead` (the shared condition) stands first, in its own block. `display.tabs` adds buttons for the theorem as a whole, after the last statement.

## Tabs

- Tabs come only from data. No tabs in the data: no buttons block. A tab with no content is skipped.
- The first tab is open at first. Arrows at the bottom of each tab lead to the previous and the next one.
- Lesson pages use these tabs, in this order. Each one only when it has real content:
  1. **Meaning** — what the rule says in plain words, the one-line reason, and the picture when there is one.
  2. **Example** — one worked case with numbers.
  3. **Watch out** — the common mistake, or a case where the rule fails.
- No proofs on lesson pages. Proofs, "when to use", generalizations and more examples belong to the hub.
- A tab's `content` is a list. Text and child components can be mixed in any order:

```js
{ title: 'Meaning', content: [
  'Text with $math$ and **bold**.',
  { component: 'MatrixShapes', props: { … } },
  'More text.',
] }
```

Text goes through `processContent`, so everything it supports works in a tab: `$…$`, `$$…$$`, `**bold**`, links, lists, SVG.

## Color of the statement block

Prop `variant`: `blue` (default), `cream`, `mint`, `lavender`, `navy`.

```jsx
<Theorem id="transpose-of-product" data={pageTheorems} variant="cream" />
```

Colors are in `THEOREM_VARIANTS` in `Theorem.jsx`.

## Links

Added by the system:
- **All rules on this page** → `#rules`. Only when the page has the "Rules on this page" section (3 or more rules).
- **Proof and details** → `/<section>/rules#<id>`. Only when the section has a rules hub page.

Passed with the data:
- `display.statements[].links` — chips at the bottom of the open tab.
- `builtOn` — Related definitions.
- `similar` — Similar.

## Data entry (fields the component uses)

```js
{
  id, kind,                 // 'theorem' | 'lemma' | 'corollary' | 'axiom' | 'rule'
  name,                     // title
  statement,                // used as a single card when there is no `display`
  summary,                  // line in "Rules on this page"
  builtOn, similar,         // [{ label, url }]
  nolist,                   // true -> not listed
  display: {                // one line of JSON in the data file
    lead,                   // optional: "Let $A$ be an $n \\times n$ matrix. Then"
    statements: [{
      label,                // optional: '(a)'
      text,
      tabs,                 // optional: [{ title, content }] -> buttons
      links,                // optional: [{ label, url }]
    }],
    tabs,                   // optional: more buttons, for the theorem as a whole
  },
}
```

Tab `content` is one item or an array:
- `'text with $math$'`
- `{ svg: '<svg…>', caption }`
- `{ image: '/path.png', alt, caption }`
- `{ component: 'Name', props }` (looked up in `components`) or `{ component: Comp, props }`
