// index.js
// Rules of linear algebra: one file per sub-section, joined here for the hub and the scripts.
// Order of GROUPS = order of sub-sections on /linear-algebra/rules.
// Field reference: app/api/db/rules/README.md

import matrix from './matrix.rules.js';
import vectors from './vectors.rules.js';
import vectorSpaces from './vector-spaces.rules.js';
import linearSystems from './linear-systems.rules.js';
import determinants from './determinants.rules.js';
import eigen from './eigen.rules.js';
import orthogonality from './orthogonality.rules.js';
import transformations from './transformations.rules.js';
import decompositions from './decompositions.rules.js';

const GROUPS = [matrix, vectors, vectorSpaces, linearSystems, determinants, eigen, orthogonality, transformations, decompositions];

const linearAlgebraRules = {
  subject: 'Linear algebra',
  subjectSlug: 'linear-algebra',
  hubPath: '/linear-algebra/rules',
  groups: GROUPS.map((g) => ({ id: g.group, label: g.label })),
  categories: GROUPS.flatMap((g) => g.categories || []),
  rules: GROUPS.flatMap((g) => g.rules.map((r) => ({ ...r, group: r.group || g.group }))),
};

export default linearAlgebraRules;
