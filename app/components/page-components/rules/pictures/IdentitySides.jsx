// IdentitySides.jsx
// Picture for "I_m A = A = A I_n": the identity matrix leaves A unchanged from either side,
// but its size depends on the side. On the left it has as many rows as A (m × m);
// on the right it has as many columns as A (n × n).
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx). The identity is a square box
// with its diagonal marked.
//
// Used as tab content of <Theorem>:  { component: 'IdentitySides', props: { m: 2, n: 3 } }
// Props: m, n      sizes used for the drawing: A is m × n (defaults 2, 3; keep them small and different)
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, gray: GRAY } = MATRIX_COLORS;

const Sub = ({ children }) => <tspan fontSize="11" dy="5">{children}</tspan>;

const IdentitySides = ({ m = 2, n = 3, caption = true }) => {
  const pad = 30;
  const gap = 30; // room for the dot and the equals sign

  // Row 1: I_m · A = A.   Row 2: A · I_n = A.
  const h1 = m * U;
  const h2 = Math.max(m, n) * U;
  const title1 = 18;
  const cy1 = title1 + 16 + h1 / 2;
  const size1 = cy1 + h1 / 2 + 18;
  const title2 = size1 + 34;
  const cy2 = title2 + 16 + h2 / 2;
  const size2 = cy2 + h2 / 2 + 18;
  const H = size2 + 12;

  const r1 = { i: pad + (m * U) / 2 };
  r1.dot = pad + m * U + gap / 2;
  r1.a = pad + m * U + gap + (n * U) / 2;
  r1.eq = pad + m * U + gap + n * U + gap / 2;
  r1.res = pad + m * U + gap + n * U + gap + (n * U) / 2;

  const r2 = { a: pad + (n * U) / 2 };
  r2.dot = pad + n * U + gap / 2;
  r2.i = pad + n * U + gap + (n * U) / 2;
  r2.eq = pad + n * U + gap + n * U + gap / 2;
  r2.res = pad + n * U + gap + n * U + gap + (n * U) / 2;

  const W = Math.max(r1.res, r2.res) + (n * U) / 2 + pad;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Two products. The m by m identity times A gives A. A times the n by n identity gives A.">
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={pad} y={title1} textAnchor="start" fontWeight="600" fill={INK}>Identity on the left: m × m</text>
          <MatrixGrid cx={r1.i} cy={cy1} rows={m} cols={m} color={GRAY} mark="diag" />
          <MatrixName x={r1.i} y={cy1 + 6}>I<Sub>m</Sub></MatrixName>
          <text x={r1.i} y={size1}>m × m</text>
          <text x={r1.dot} y={cy1 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={r1.a} cy={cy1} rows={m} cols={n} color={BLUE} mark="row" />
          <MatrixName x={r1.a} y={cy1 + 6}>A</MatrixName>
          <text x={r1.a} y={size1}>m × n</text>
          <text x={r1.eq} y={cy1 + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={r1.res} cy={cy1} rows={m} cols={n} color={BLUE} mark="row" />
          <MatrixName x={r1.res} y={cy1 + 6}>A</MatrixName>
          <text x={r1.res} y={size1}>m × n</text>

          <text x={pad} y={title2} textAnchor="start" fontWeight="600" fill={INK}>Identity on the right: n × n</text>
          <MatrixGrid cx={r2.a} cy={cy2} rows={m} cols={n} color={BLUE} mark="row" />
          <MatrixName x={r2.a} y={cy2 + 6}>A</MatrixName>
          <text x={r2.a} y={size2}>m × n</text>
          <text x={r2.dot} y={cy2 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={r2.i} cy={cy2} rows={n} cols={n} color={GRAY} mark="diag" />
          <MatrixName x={r2.i} y={cy2 + 6}>I<Sub>n</Sub></MatrixName>
          <text x={r2.i} y={size2}>n × n</text>
          <text x={r2.eq} y={cy2 + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={r2.res} cy={cy2} rows={m} cols={n} color={BLUE} mark="row" />
          <MatrixName x={r2.res} y={cy2 + 6}>A</MatrixName>
          <text x={r2.res} y={size2}>m × n</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          <i>A</i> comes out unchanged both times. The two identity matrices are different boxes when <i>A</i> is not square.
          <br />
          Drawn with <i>m</i> = {m}, <i>n</i> = {n}.
        </figcaption>
      )}
    </figure>
  );
};

export default IdentitySides;
