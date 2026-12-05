// ElementaryFactors.jsx
// Picture for "a square matrix is invertible exactly when it is a product of elementary matrices":
//   A = E1 · E2 · E3, where each factor is drawn as the identity (dark diagonal) with one changed entry.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'ElementaryFactors', props: { n: 3 } }
// Props: n         order of the square matrices in the drawing (default 3)
//        factors   [{ cell: [row, col], label }]  the changed entry of each factor and the word under it
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER } = MATRIX_COLORS;

const DEFAULT_FACTORS = [
  { cell: [0, 0], label: 'scales a row' },
  { cell: [1, 0], label: 'adds a row' },
  { cell: [0, 1], label: 'adds a row' },
];

const ElementaryFactors = ({ n = 3, factors = DEFAULT_FACTORS, caption = true }) => {
  const S = n * U;
  const padX = 24;
  const eq = 40;
  const dot = 30;
  const cy = 14 + S / 2;
  const labelY = cy + S / 2 + 20;
  const H = labelY + 14;
  const aX = padX + S / 2;
  const firstX = padX + S + eq + S / 2;
  const W = padX + S + eq + factors.length * S + (factors.length - 1) * dot + padX;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.15), height: 'auto', margin: '0 auto' }}
        aria-label={`An invertible matrix A written as a product of ${factors.length} elementary matrices. Each factor is the identity matrix with one changed entry.`}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={aX} cy={cy} rows={n} cols={n} color={BLUE} mark="all" />
          <MatrixName x={aX} y={cy + 6}>A</MatrixName>
          <text x={aX} y={labelY}>invertible</text>
          <text x={padX + S + eq / 2} y={cy + 6} fontSize="18" fill={INK}>=</text>
          {factors.map((f, i) => {
            const x = firstX + i * (S + dot);
            return (
              <g key={i}>
                {i > 0 && <text x={x - S / 2 - dot / 2} y={cy + 6} fontSize="20" fill={INK}>·</text>}
                <MatrixGrid cx={x} cy={cy} rows={n} cols={n} color={AMBER} mark="diag" cells={[f.cell]} />
                <MatrixName x={x} y={cy + 6}>E<tspan fontSize="11" dy="5" fontStyle="normal">{i + 1}</tspan></MatrixName>
                <text x={x} y={labelY}>{f.label}</text>
              </g>
            );
          })}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Each factor is the identity matrix with one changed entry: one row operation.
        </figcaption>
      )}
    </figure>
  );
};

export default ElementaryFactors;
