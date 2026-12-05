// ReducesToIdentity.jsx
// Picture for "a square matrix is invertible exactly when it is row equivalent to the identity":
//   line 1: row reduction reaches the identity            -> invertible
//   line 2: row reduction ends with a zero row            -> not invertible
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'ReducesToIdentity', props: { n: 3 } }
// Props: n         order of the square matrices in the drawing (default 3)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const ReducesToIdentity = ({ n = 3, caption = true }) => {
  const arrow = `toid-arrow-${useId().replace(/:/g, '')}`;
  const s = n * U;
  const pad = 30;
  const len = 120;
  const from = pad + s + 16;
  const x2 = from + len + 16 + s / 2;
  const noteX = x2 + s / 2 + 14;
  const W = noteX + 130;
  const lineH = 18 + 14 + s + 18 + 24;
  const cyOf = (k) => 2 + k * lineH + 18 + 14 + s / 2;
  const titleY = (k) => 2 + k * lineH + 18;
  const H = 2 + 2 * lineH - 12;
  // The failed reduction: pivots on the diagonal except in the last row, which is zero.
  const stairCells = Array.from({ length: n - 1 }, (_, i) => [i, i]);

  const Row = ({ k, title, children }) => (
    <g>
      <text x={pad} y={titleY(k)} textAnchor="start" fontWeight="600" fill={INK}>{title}</text>
      <MatrixGrid cx={pad + s / 2} cy={cyOf(k)} rows={n} cols={n} color={BLUE} />
      <MatrixName x={pad + s / 2} y={cyOf(k) + 6}>A</MatrixName>
      <text x={pad + s / 2} y={cyOf(k) + s / 2 + 18}>n × n</text>
      <line x1={from} y1={cyOf(k)} x2={from + len} y2={cyOf(k)} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
      <text x={from + len / 2} y={cyOf(k) - 10} fontWeight="600" fill={INK}>row reduction</text>
      {children}
    </g>
  );

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Two cases. Row reduction of A reaches the identity matrix: A is invertible. Row reduction of A ends with a zero row: A is not invertible.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <Row k={0} title="The reduction reaches the identity">
            <MatrixGrid cx={x2} cy={cyOf(0)} rows={n} cols={n} color={GREEN} mark="diag" strokeWidth={2} />
            <MatrixName x={x2 + U} y={cyOf(0) - U + 6}>I</MatrixName>
            <text x={x2} y={cyOf(0) + s / 2 + 18}>n × n</text>
            <text x={noteX} y={cyOf(0) + 5} textAnchor="start" fontWeight="600" fill="#15803D">invertible</text>
          </Row>
          <Row k={1} title="The reduction ends with a zero row">
            <MatrixGrid cx={x2} cy={cyOf(1)} rows={n} cols={n} color={{ ...GRAY, dark: '#FFFFFF' }} mark="row" index={n - 1} cells={stairCells} />
            <text x={x2} y={cyOf(1) + s / 2 + 18}>n × n</text>
            <text x={noteX} y={cyOf(1) + s / 2 - U / 2 + 4} textAnchor="start">zero row</text>
            <text x={noteX} y={cyOf(1) - 2} textAnchor="start" fontWeight="600" fill="#DC2626">not invertible</text>
          </Row>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Row reduce <i>A</i>. If the result is the identity, <i>A</i> is invertible. If a zero row appears, it is not.
        </figcaption>
      )}
    </figure>
  );
};

export default ReducesToIdentity;
