// TransposeTwice.jsx
// Picture for "(A^T)^T = A": a matrix turned on its side twice is back where it started.
//   A  -> transpose ->  A^T  -> transpose ->  (A^T)^T = A
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx): every box has the real shape of its
// matrix, and the dark first row of A is the dark first column of A^T.
//
// Used as tab content of <Theorem>:  { component: 'TransposeTwice', props: { m: 2, n: 3 } }
// Props: m, n      sizes used for the drawing: A is m × n (defaults 2, 3; keep them small and different)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, Transposed, CELL, MATRIX_COLORS, PICTURE_INK, PICTURE_MUTED } from './patterns/MatrixGrid';

const TransposeTwice = ({ m = 2, n = 3, caption = true }) => {
  const arrow = `twice-arrow-${useId().replace(/:/g, '')}`;
  const tall = Math.max(m, n) * CELL;
  const cy = 30 + tall / 2;
  const pad = 30;
  const before = 18; // box edge to arrow start
  const len = 96; // arrow length
  const after = 16; // arrow tip to next box

  const aLeft = pad;
  const aCx = aLeft + (n * CELL) / 2;
  const a1 = aLeft + n * CELL + before;
  const tLeft = a1 + len + after;
  const tCx = tLeft + (m * CELL) / 2;
  const a2 = tLeft + m * CELL + before;
  const bLeft = a2 + len + after;
  const bCx = bLeft + (n * CELL) / 2;
  const bRight = bLeft + n * CELL;
  const W = bRight + 64;
  const sizeY = cy + tall / 2 + 20;
  const H = sizeY + 30;

  const Arrow = ({ x }) => (
    <g>
      <line x1={x} y1={cy} x2={x + len} y2={cy} stroke={PICTURE_MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
      <text x={x + len / 2} y={cy - 10} fontWeight="600" fill={PICTURE_INK}>transpose</text>
    </g>
  );

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="A matrix A, its transpose, and the transpose of the transpose, which is A again.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={PICTURE_MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={PICTURE_MUTED} textAnchor="middle">
          <MatrixGrid cx={aCx} cy={cy} rows={m} cols={n} color={MATRIX_COLORS.blue} mark="row" />
          <MatrixName x={aCx} y={cy + 6}>A</MatrixName>
          <text x={aCx} y={sizeY}>m × n</text>

          <Arrow x={a1} />

          <MatrixGrid cx={tCx} cy={cy} rows={n} cols={m} color={MATRIX_COLORS.blue} mark="col" />
          <MatrixName x={tCx} y={cy + 6}>A<Transposed /></MatrixName>
          <text x={tCx} y={sizeY}>n × m</text>

          <Arrow x={a2} />

          <MatrixGrid cx={bCx} cy={cy} rows={m} cols={n} color={MATRIX_COLORS.blue} mark="row" />
          <MatrixName x={bCx} y={cy + 6} size={16}>(A<Transposed size={11} /><tspan dy="7">)</tspan><Transposed size={11} /></MatrixName>
          <MatrixName x={bRight + 12} y={cy + 6} anchor="start" halo={false}>= A</MatrixName>
          <text x={bCx} y={sizeY}>m × n</text>
          <text x={bCx} y={sizeY + 20} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: PICTURE_MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Transposing turns the box on its side: the dark first row becomes the dark first column. A second turn brings it back.
          <br />
          Drawn with <i>m</i> = {m}, <i>n</i> = {n}.
        </figcaption>
      )}
    </figure>
  );
};

export default TransposeTwice;
