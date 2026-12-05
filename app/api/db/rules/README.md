# Rules data

Rules: axioms, theorems, lemmas, corollaries and named rules (laws, properties, identities).

## Files

One folder per site section, one file per sub-section:

```
app/api/db/rules/<section>/<sub-section>.rules.js    data of one sub-section
app/api/db/rules/<section>/index.js                  joins the sub-section files (hub, scripts)
app/api/db/rules/rules.index.json                    every rule block on every page (generated)
```

`app/api/db/repositories/rules.json` is a separate repository (ids, kinds, concepts). It is not storage. A rule here can point to it with `repoId`.

## Sub-section file

```js
{
  subject: 'linear-algebra',
  group: 'matrix',                 // sub-section id = first folder below the section
  label: 'Matrices',
  categories: [{ id, label }],     // optional labels for lesson pages
  rules: [ … ],
}
```

## Rule entry

| Field | Owner | Meaning |
| --- | --- | --- |
| `id` | page | Anchor id on the lesson page and on the hub |
| `kind` | page | `axiom` \| `theorem` \| `lemma` \| `corollary` \| `claim` \| `rule`. The kind is the one the source gives: a claim of the books is `claim`, a corollary is `corollary`. `rule` is only for a statement that is not in the source. |
| `name` | page | Title |
| `statement` | page | The statement in words (KaTeX allowed). Hub: under the title |
| `tabs` | page | `[{ label, text }]` the block's details sections (`+++ Label`): Proof, Example, Watch out, … Hub: one tab each |
| `summary` | page | One line for lists |
| `builtOn` | page | `[{ label, url }]` → Related definitions |
| `similar` | page | `[{ label, url }]` → Similar |
| `lesson` | page | `{ url: '/page#id', label }` once placed |
| `interactive` | page | `true` when a `<Rule>` has `<Rule.Details>` |
| `group` | file | Sub-section id (default: the file's `group`) |
| `category` | file | Lesson page below the section, e.g. `matrix/inverse` |
| `tags` | file | Filter chips on the hub |
| `formula` | file | The statement as one formula, pure LaTeX without `$` (optional). Hub: "Statement" box |
| `whenToUse` | file | Conditions: string, or `{ text, refs: [{ text, url }] }`. Hub: "When to use" box |
| `notation` | file | Symbols: string, or `{ text, refs: [{ text, url }] }`. Hub: "Notation" box |
| `hubTabs` | file | `{ Label: value }` tabs shown only on the hub. A value is text, a `{ component, props }` descriptor, or an array of both. A label equal to a page tab replaces it (e.g. `Proof` as `NumberedSteps`) |
| `visual` | file | `{ component, props }` → hub tab "Visual" |
| `repoId` | file | id in `repositories/rules.json` |
| `aliases` | file | Other names (search) |
| `target` | file | Page to place it on, until placed |
| `display` | file | Lesson-page parts for `<Theorem id>`: `{ lead, statements: [{ label, text, tabs, links }], tabs }`. One line of JSON. See `app/components/page-components/rules/theorem/README.md` |

"page" fields are rewritten from the lesson page by `npm run rules-sync`. "file" fields are kept.

Components used in `hubTabs` or `visual` must be registered in `RULE_COMPONENTS` on the hub page. Built in: `TeX`, `Refs`, `InfoCell`, `AssumesCallout`, `NumberedSteps`, `SeeAlso`.

Example of hub-only fields:

```js
formula: '\\det(AB) = \\det(A)\\,\\det(B)',
whenToUse: { text: '$A$ and $B$ are $n \\times n$.', refs: [{ text: 'Determinant', url: '/linear-algebra/definitions#determinant' }] },
hubTabs: {
  Proof: [
    { component: 'AssumesCallout', props: { text: '$A$, $B$ are $n \\times n$.' } },
    { component: 'NumberedSteps', props: { steps: [{ title: 'Singular case', body: '…' }, { title: 'Factor $A$', body: '…' }] } },
  ],
},
```

Two kinds of entries:
- **Planned:** written in the file with a `target`, not yet on a page.
- **Placed:** on a page, with `lesson`. The page is its source.
- **Placed with `<Theorem id>`:** the data file is its source. The page holds only the id. `rules-sync` does not touch it.
