// index.js
// Rules of algebra: one file per sub-section, joined here for the hub and the scripts.
// Order of GROUPS = order of sub-sections on /algebra/rules.
// Field reference: app/api/db/rules/README.md

import polynomials from './polynomials.rules.js';
import powers from './powers.rules.js';
import roots from './roots.rules.js';
import logarithms from './logarithms.rules.js';
import equations from './equations.rules.js';
import inequalities from './inequalities.rules.js';
import absolute_value from './absolute-value.rules.js';
import sequences from './sequences.rules.js';

const GROUPS = [polynomials, powers, roots, logarithms, equations, inequalities, absolute_value, sequences];

const algebraRules = {
  subject: 'Algebra',
  subjectSlug: 'algebra',
  hubPath: '/algebra/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default algebraRules;
