// index.js
// Rules of functions: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on the hub.
// Field reference: app/api/db/rules/README.md

import operations from './operations.rules.js';
import inverse from './inverse.rules.js';
import graphs from './graphs.rules.js';

const GROUPS = [operations, inverse, graphs];

const functionsRules = {
  subject: 'Functions',
  subjectSlug: 'functions',
  hubPath: '/functions/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default functionsRules;
