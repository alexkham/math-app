// TruthTable.jsx
// A truth table driven by data: one column per formula, rows of T / F, chosen columns and rows marked.
// Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'TruthTable', props: {
//       columns: [
//         { label: 'p', values: ['T', 'T', 'F', 'F'] },
//         { label: '¬(p ∧ q)', values: ['F', 'T', 'T', 'T'], color: 'green' },   // color marks the column
//       ],
//       rows: [1],                     // optional: row indices to mark (amber)
//       divider: 2,                    // optional: a thicker line after this many columns (variables | formulas)
//       caption: '…' } }
// color: 'blue' | 'amber' | 'green' | 'violet' | 'gray'.

import React from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const TruthTable = ({ columns = [], rows = [], divider, caption }) => {
  const n = Math.max(0, ...columns.map((c) => (c.values || []).length));
  const marked = new Set(rows);
  const cell = (c, i, j, head) => {
    const col = c.color ? MATRIX_COLORS[c.color] || MATRIX_COLORS.blue : null;
    const rowMark = !head && marked.has(i);
    const v = head ? c.label : (c.values || [])[i];
    return (
      <td key={j} style={{
        padding: '4px 10px', textAlign: 'center', whiteSpace: 'nowrap',
        fontWeight: head ? 700 : v === 'T' ? 600 : 400,
        color: head ? INK : v === 'F' ? MUTED : INK,
        background: rowMark ? MATRIX_COLORS.amber.fill : col ? col.fill : 'transparent',
        borderBottom: head ? `2px solid ${INK}` : `1px solid #e5e7eb`,
        borderLeft: divider && j === divider ? `2px solid ${INK}` : col ? `1px solid ${col.dark}` : 'none',
        borderRight: col ? `1px solid ${col.dark}` : 'none',
      }}>{v}</td>
    );
  };
  return (
    <figure style={{ margin: '6px 0 0' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto', fontSize: 15, fontFamily: 'inherit' }}>
          <thead><tr>{columns.map((c, j) => cell(c, -1, j, true))}</tr></thead>
          <tbody>
            {Array.from({ length: n }, (_, i) => <tr key={i}>{columns.map((c, j) => cell(c, i, j, false))}</tr>)}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default TruthTable;
