// InverseTwice.jsx
// Picture for "(A^-1)^-1 = A": inverting twice gives the matrix back.
//   A  -> invert ->  A^-1  -> invert ->  (A^-1)^-1 = A
// All boxes are square and the same size. An inverse is the same box filled dark, as in InverseRoutes.jsx;
// the second inversion brings back the light box.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'InverseTwice', props: { n: 3 } }
// Props: n         order of the square matrix in the drawing (default 3)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE } = MATRIX_COLORS;
const Inv = ({ size = 11 }) => <tspan fontSize={size} fontStyle="normal" dy="-7">−1</tspan>;

const InverseTwice = ({ n = 3, caption = true }) => {
  const arrow = `inv-twice-arrow-${useId().replace(/:/g, '')}`;
  const s = n * U;
  const pad = 30;
  const before = 18;
  const len = 96;
  const after = 16;
  const cy = 30 + s / 2;
  const x1 = pad + s / 2;
  const a1 = pad + s + before;
  const x2 = a1 + len + after + s / 2;
  const a2 = x2 + s / 2 + before;
  const x3 = a2 + len + after + s / 2;
  const W = x3 + s / 2 + 64;
  const sizeY = cy + s / 2 + 20;
  const H = sizeY + 30;

  const Arrow = ({ x }) => (
    <g>
      <line x1={x} y1={cy} x2={x + len} y2={cy} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
      <text x={x + len / 2} y={cy - 10} fontWeight="600" fill={INK}>invert</text>
    </g>
  );

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="A matrix A, its inverse, and the inverse of the inverse, which is A again.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={x1} cy={cy} rows={n} cols={n} color={BLUE} />
          <MatrixName x={x1} y={cy + 6}>A</MatrixName>
          <text x={x1} y={sizeY}>n × n</text>
          <Arrow x={a1} />
          <MatrixGrid cx={x2} cy={cy} rows={n} cols={n} color={BLUE} mark="all" />
          <MatrixName x={x2} y={cy + 6}>A<Inv /></MatrixName>
          <text x={x2} y={sizeY}>n × n</text>
          <Arrow x={a2} />
          <MatrixGrid cx={x3} cy={cy} rows={n} cols={n} color={BLUE} />
          <MatrixName x={x3} y={cy + 6} size={16}>(A<Inv size={10} /><tspan dy="7">)</tspan><Inv size={10} /></MatrixName>
          <MatrixName x={x3 + s / 2 + 12} y={cy + 6} anchor="start" halo={false}>= A</MatrixName>
          <text x={x3} y={sizeY}>n × n</text>
          <text x={x3} y={sizeY + 20} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          The dark box is the inverse. Inverting it brings back the first matrix.
        </figcaption>
      )}
    </figure>
  );
};

export default InverseTwice;
