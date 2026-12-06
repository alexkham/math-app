// index.js
// Rules of logic: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on the hub.
// Field reference: app/api/db/rules/README.md

import laws from './laws.rules.js';
import tautologies from './tautologies.rules.js';

const GROUPS = [laws, tautologies];

const logicRules = {
  subject: 'Logic',
  subjectSlug: 'logic',
  hubPath: '/logic/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default logicRules;
