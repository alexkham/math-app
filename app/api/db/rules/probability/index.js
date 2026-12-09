// index.js
// Rules of probability: one file per group, joined here for the hub and the scripts.
// Order of GROUPS = order of groups on /probability/rules.
// Field reference: app/api/db/rules/README.md

import basics from './basics.rules.js';
import conditional from './conditional.rules.js';
import random_variables from './random-variables.rules.js';
import expectation from './expectation.rules.js';
import distributions from './distributions.rules.js';
import limit_theorems from './limit-theorems.rules.js';

const GROUPS = [basics, conditional, random_variables, expectation, distributions, limit_theorems];

const probabilityRules = {
  subject: 'Probability',
  subjectSlug: 'probability',
  hubPath: '/probability/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default probabilityRules;
