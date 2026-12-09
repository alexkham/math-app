// index.js
// Rules of calculus: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on the hub.
// Field reference: app/api/db/rules/README.md

import limits from './limits.rules.js';
import derivatives from './derivatives.rules.js';
import integrals from './integrals.rules.js';

const GROUPS = [limits, derivatives, integrals];

const calculusRules = {
  subject: 'Calculus',
  subjectSlug: 'calculus',
  hubPath: '/calculus/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default calculusRules;
