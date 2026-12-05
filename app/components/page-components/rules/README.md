# Rules components

| File | Role |
| --- | --- |
| `Rule.jsx` | React version of a titled `rule_*` block, for proofs or details that need a component |
| `RulesList.jsx` | Card inside the "Rules on this page" section, plus `withRulesSection`. Data from `getPageRules` in getStaticProps |

Helpers and palette: `app/utils/ruleBlocks.mjs`.
Block syntax: `app/utils/academicBlocksDocs.md`, section 14.
Hub: `pages/linear-algebra/rules/index.jsx` (body: `TheoremsExplorer`), data `app/api/db/rules/linear-algebra/`.
Data fields: `app/api/db/rules/README.md`.
