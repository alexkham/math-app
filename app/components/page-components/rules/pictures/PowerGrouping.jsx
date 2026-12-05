// PowerGrouping.jsx
// Picture for "A^j A^k = A^k A^j = A^(j+k)": the same row of j + k copies of A, cut in two places.
//   line 1: j copies | k copies  = A^(j+k)
//   line 2: k copies | j copies  = A^(j+k)
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'PowerGrouping', props: { j: 2, k: 3 } }
// Props: j, k      the two exponents used for the drawing (defaults 2, 3; keep them small and different)
//        n         side of the square matrix A in cells (default 2)
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, green: GREEN } = MATRIX_COLORS;

const Power = ({ x, y, exp, size = 16 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={size} fill={INK}>
    A<tspan fontSize={size - 5} dy="-6" fontStyle="normal">{exp}</tspan>
  </text>
);

const PowerGrouping = ({ j = 2, k = 3, n = 2, caption = true }) => {
  const S = n * U; // one copy of A
  const inGap = 6; // between copies inside one power
  const cut = 36; // between the two powers
  const eq = 40; // room for "="
  const padX = 24;
  const groupW = (c) => c * S + (c - 1) * inGap;
  const W = padX + groupW(j) + cut + groupW(k) + eq + S + padX;
  const rowH = S + 34;
  const rowGap = 20;
  const top = 12;
  const H = top + 2 * rowH + rowGap;

  const row = (first, second, y0, key) => {
    const cy = y0 + S / 2;
    const parts = [];
    let x = padX;
    [first, second].forEach((count, g) => {
      const start = x;
      for (let i = 0; i < count; i += 1) {
        parts.push(<MatrixGrid key={`${key}-${g}-${i}`} cx={x + S / 2} cy={cy} rows={n} cols={n} color={BLUE} mark={g === 0 ? 'all' : undefined} />);
        parts.push(<MatrixName key={`${key}-${g}-${i}-n`} x={x + S / 2} y={cy + 6} size={16}>A</MatrixName>);
        x += S + (i < count - 1 ? inGap : 0);
      }
      const by = y0 + S + 8;
      parts.push(<path key={`${key}-${g}-b`} d={`M${start} ${by - 4} V${by} H${x} V${by - 4}`} fill="none" stroke={MUTED} strokeWidth="1.2" />);
      parts.push(<Power key={`${key}-${g}-p`} x={(start + x) / 2} y={by + 20} exp={count} />);
      if (g === 0) {
        parts.push(<text key={`${key}-dot`} x={x + cut / 2} y={cy + 6} fontSize="20" fill={INK}>·</text>);
        x += cut;
      }
    });
    parts.push(<text key={`${key}-eq`} x={x + eq / 2} y={cy + 6} fontSize="18" fill={INK}>=</text>);
    const rx = x + eq + S / 2;
    parts.push(<MatrixGrid key={`${key}-r`} cx={rx} cy={cy} rows={n} cols={n} color={GREEN} />);
    parts.push(<Power key={`${key}-rp`} x={rx} y={y0 + S + 28} exp={first + second} />);
    return parts;
  };

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.15), height: 'auto', margin: '0 auto' }}
        aria-label={`Two lines of ${j + k} copies of A. In the first line the cut stands after ${j} copies, in the second after ${k} copies. Both lines give A to the power ${j + k}.`}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          {row(j, k, top, 'a')}
          {row(k, j, top + rowH + rowGap, 'b')}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Both lines are the same {j + k} copies of A. Only the place of the cut differs.
        </figcaption>
      )}
    </figure>
  );
};

export default PowerGrouping;
