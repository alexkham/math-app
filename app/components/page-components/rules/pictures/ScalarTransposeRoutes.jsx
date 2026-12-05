// ScalarTransposeRoutes.jsx
// Picture for "(sA)^T = sA^T", with numbers: two routes from the same matrix to the same matrix.
//   route 1: A -> times s -> sA -> transpose -> (sA)^T
//   route 2: A -> transpose -> A^T -> times s -> sA^T
// One row of A is followed through both routes, so the reader sees each entry end up in the same place
// with the same value.
// The matrices are drawn by the project's matrix illustration component
// (app/components/illustrations/matrix/MatrixTemplate.jsx, spec API).
//
// Used as tab content of <Theorem>:
//   { component: 'ScalarTransposeRoutes', props: { A: [[1, 2, 3], [4, 5, 6]], s: 2, row: 0 } }
// Props: A         the matrix, as rows of numbers (keep it small: 2 × 3)
//        s         the scalar (default 2)
//        row       the row of A that is followed (default 0)
//        caption   false -> no caption

import React from 'react';
import MatrixTemplate from '@/app/components/illustrations/matrix/MatrixTemplate';

const MUTED = '#64748b';
const INK = '#1f2937';

const times = (M, s) => M.map((r) => r.map((x) => x * s));
const transpose = (M) => M[0].map((_, j) => M.map((r) => r[j]));

const Route = ({ title, spec }) => (
  <div style={{ margin: '10px 0 4px' }}>
    <div style={{ fontSize: 13, fontWeight: 600, color: INK, marginBottom: 2 }}>{title}</div>
    <MatrixTemplate spec={spec} />
  </div>
);

const ScalarTransposeRoutes = ({ A = [[1, 2, 3], [4, 5, 6]], s = 2, row = 0, caption = true }) => {
  const sA = times(A, s);
  const AT = transpose(A);
  const asRow = [{ target: { kind: 'row', index: row }, color: 'activeRow' }];
  const asCol = [{ target: { kind: 'col', index: row }, color: 'activeRow' }];
  const arrow = (label) => ({ symbol: '→', sublabel: label });

  const first = {
    matrices: [
      { name: 'A', data: A, highlights: asRow, showDimension: true },
      { name: `${s}A`, data: sA, highlights: asRow, showDimension: true },
      { name: `(${s}A)ᵀ`, data: transpose(sA), highlights: asCol, showDimension: true },
    ],
    operators: [arrow(`times ${s}`), arrow('transpose')],
  };
  const second = {
    matrices: [
      { name: 'A', data: A, highlights: asRow, showDimension: true },
      { name: 'Aᵀ', data: AT, highlights: asCol, showDimension: true },
      { name: `${s}Aᵀ`, data: times(AT, s), highlights: asCol, showDimension: true },
    ],
    operators: [arrow('transpose'), arrow(`times ${s}`)],
  };

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <Route title={`Multiply by ${s}, then transpose`} spec={first} />
      <Route title={`Transpose, then multiply by ${s}`} spec={second} />
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Follow the marked row of <i>A</i>. In both routes it ends as the same column, with every entry multiplied by {s}. The two last matrices are equal.
        </figcaption>
      )}
    </figure>
  );
};

export default ScalarTransposeRoutes;
