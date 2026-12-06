// MatrixSteps.jsx
// The numeric pattern for rule pictures: matrices with real numbers, in one or more rows.
// Each row is a route: matrices joined by labelled arrows or operators, read left to right.
// One row, column or cell can be marked in each matrix, so the reader follows it from step to step.
// Fully driven by data, so a new numeric picture needs no new component.
// The matrices are drawn by app/components/illustrations/matrix/MatrixTemplate.jsx (spec API).
//
// Used as tab content of <Theorem>:
//   { component: 'MatrixSteps', props: {
//       rows: [
//         { title: 'Multiply by 2, then transpose',
//           matrices: [
//             { name: 'A', data: [[1, 2, 3], [4, 5, 6]], row: 0 },      // row | col: index of the marked line
//             { name: '2A', data: [[2, 4, 6], [8, 10, 12]], row: 0 },
//             { name: '(2A)ᵀ', data: [[2, 8], [4, 10], [6, 12]], col: 0 },
//           ],
//           links: ['times 2', 'transpose'] },                           // between the matrices, in order
//       ],
//       caption: 'Follow the marked row of A.',
//   } }
//
// A link is a label for an arrow ('times 2' draws "→" with the label under it), or one of the
// operator signs '×', '·', '+', '−', '=', '⊥', '∘' drawn as they are.
// Matrix fields: name, data (rows of numbers or short strings), row, col, cell: [r, c], diagonal: true,
//   rows: [r, …], cells: [[r, c], …] with cellColor (several marks at once),
//   color ('activeRow' blue, default | 'activeCol' | 'result' | 'transformed' | 'alt'), size: false (hide "m × n").

import React from 'react';
import MatrixTemplate from '@/app/components/illustrations/matrix/MatrixTemplate';
import { PICTURE_INK, PICTURE_MUTED } from './MatrixGrid';

const SIGNS = ['×', '·', '+', '−', '-', '=', '⊥', '∘'];

const highlight = (m) => {
  const color = m.color || 'activeRow';
  const list = [];
  if (Number.isInteger(m.row)) list.push({ target: { kind: 'row', index: m.row }, color });
  if (Number.isInteger(m.col)) list.push({ target: { kind: 'col', index: m.col }, color });
  if (Array.isArray(m.cell)) list.push({ target: { kind: 'cell', row: m.cell[0], col: m.cell[1] }, color });
  if (m.diagonal) list.push({ target: { kind: 'diagonal' }, color });
  // Several cells or rows at once. Cells come first, so a marked cell wins over its marked row.
  const extra = [];
  (m.cells || []).forEach(([r, c]) => extra.push({ target: { kind: 'cell', row: r, col: c }, color: m.cellColor || color }));
  (m.rows || []).forEach((r) => extra.push({ target: { kind: 'row', index: r }, color }));
  list.unshift(...extra.filter((h) => h.target.kind === 'cell'));
  list.push(...extra.filter((h) => h.target.kind === 'row'));
  return list;
};

// Cells holding text (e.g. "x³ + 2x") get wider, so the text stays inside its box.
const cellSizeFor = (row) => {
  const longest = Math.max(0, ...(row.matrices || []).flatMap((m) => (m.data || []).flat().map((v) => String(v).length)));
  return longest > 3 ? { w: Math.round(Math.max(44, longest * 8.5 + 16)) } : undefined;
};

const toSpec = (row) => ({
  cellSize: cellSizeFor(row),
  matrices: (row.matrices || []).map((m) => ({
    name: m.name,
    data: m.data,
    highlights: highlight(m),
    showDimension: m.size !== false,
  })),
  operators: (row.links || []).map((l) => (SIGNS.includes(l) ? l : { symbol: '→', sublabel: l })),
});

const MatrixSteps = ({ rows = [], caption }) => {
  const list = rows.filter((r) => r && Array.isArray(r.matrices) && r.matrices.length);
  if (!list.length) return null;
  return (
    <figure style={{ margin: '6px 0 0' }}>
      {list.map((row, i) => (
        <div key={i} style={{ margin: '10px 0 4px' }}>
          {row.title && <div style={{ fontSize: 13, fontWeight: 600, color: PICTURE_INK, marginBottom: 2 }}>{row.title}</div>}
          <MatrixTemplate spec={toSpec(row)} />
        </div>
      ))}
      {caption && (
        <figcaption style={{ fontSize: 14, color: PICTURE_MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default MatrixSteps;
