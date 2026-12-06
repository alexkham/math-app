// index.js
// Rules of set theory: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on the hub.
// Field reference: app/api/db/rules/README.md

import laws from './laws.rules.js';
import subsets from './subsets.rules.js';
import cardinality from './cardinality.rules.js';

const GROUPS = [laws, subsets, cardinality];

const setTheoryRules = {
  subject: 'Set theory',
  subjectSlug: 'set-theory',
  hubPath: '/set-theory/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default setTheoryRules;
