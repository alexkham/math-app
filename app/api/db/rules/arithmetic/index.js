// index.js
// Rules of arithmetic: one file per sub-section, joined here for the hub and the scripts.
// Order of GROUPS = order of sub-sections on /arithmetic/rules.
// Field reference: app/api/db/rules/README.md

import divisibility from './divisibility.rules.js';
import modulo from './modulo.rules.js';

const GROUPS = [divisibility, modulo];

const arithmeticRules = {
  subject: 'Arithmetic',
  subjectSlug: 'arithmetic',
  hubPath: '/arithmetic/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default arithmeticRules;
