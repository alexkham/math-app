// index.js
// Rules of algebra: one file per sub-section, joined here for the hub and the scripts.
// Order of GROUPS = order of sub-sections on /algebra/rules.
// Field reference: app/api/db/rules/README.md

import polynomials from './polynomials.rules.js';

const GROUPS = [polynomials];

const algebraRules = {
  subject: 'Algebra',
  subjectSlug: 'algebra',
  hubPath: '/algebra/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default algebraRules;
