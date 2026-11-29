# Facts components

| File | Role |
| --- | --- |
| `FactsList.jsx` | Card inside the "Facts on this page" section. Data from `getPageFacts` in getStaticProps |
| `FactCard.jsx` | One rubric fact from data (same look as the `fact_card` block) |
| `FactsHub.jsx` | Subject facts hub body: chips, category sections, gathered facts |

Helpers and palette: `app/utils/factBlocks.mjs`.
Block syntax and the index script: `app/utils/academicBlocksDocs.md`, section 13.
Live hub: `pages/linear-algebra/facts/index.jsx` with data `app/api/db/facts/linear-algebra.facts.js`.
