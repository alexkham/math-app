// index.js
// Rules of combinatorics: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on the hub.
// Field reference: app/api/db/rules/README.md

import counting from './counting.rules.js';
import binomial from './binomial.rules.js';
import inclusion_exclusion from './inclusion-exclusion.rules.js';

const GROUPS = [counting, binomial, inclusion_exclusion];

const combinatoricsRules = {
  subject: 'Combinatorics',
  subjectSlug: 'combinatorics',
  hubPath: '/combinatorics/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default combinatoricsRules;
