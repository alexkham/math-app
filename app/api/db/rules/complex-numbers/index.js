// index.js
// Rules of complex numbers: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on /complex-numbers/rules.
// Field reference: app/api/db/rules/README.md

import field from './field.rules.js';
import conjugate from './conjugate.rules.js';
import polar from './polar.rules.js';
import polynomials from './polynomials.rules.js';

const GROUPS = [field, conjugate, polar, polynomials];

const complexNumbersRules = {
  subject: 'Complex numbers',
  subjectSlug: 'complex-numbers',
  hubPath: '/complex-numbers/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default complexNumbersRules;
