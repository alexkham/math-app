// index.js
// Rules of trigonometry: one file per topic, joined here for the hub and the scripts.
// Order of GROUPS = order of topics on the hub.
// Field reference: app/api/db/rules/README.md

import angles from './angles.rules.js';
import functions from './functions.rules.js';
import identities from './identities.rules.js';
import triangles from './triangles.rules.js';

const GROUPS = [angles, functions, identities, triangles];

const trigonometryRules = {
  subject: 'Trigonometry',
  subjectSlug: 'trigonometry',
  hubPath: '/trigonometry/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default trigonometryRules;
