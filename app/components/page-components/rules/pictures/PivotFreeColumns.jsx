// PivotFreeColumns.jsx
// Picture for the rank–nullity theorem: the n columns of an echelon form split into two groups.
//   pivot columns (blue)  -> their number is rank(A)
//   free columns (amber)  -> their number is n − rank(A), the dimension of the solution space of Ax = 0
// Uses the cell size and colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'PivotFreeColumns', props: { rows: 3, cols: 5, pivots: [0, 2, 3] } }
// Props: rows, cols   size of A in the drawing (defaults 3, 5)
//        pivots       the pivot column of each nonzero row of the echelon form, top to bottom, counted from 0
//        caption      false -> no caption

import React from 'react';
import { CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER } = MATRIX_COLORS;

const PivotFreeColumns = ({ rows = 3, cols = 5, pivots = [0, 2, 3], caption = true }) => {
  const padX = 24;
  const top = 34;
  const w = cols * U;
  const h = rows * U;
  const x0 = padX;
  const legendX = x0 + w + 34;
  const W = legendX + 236;
  const H = top + h + 16;
  const isPivot = (c) => pivots.includes(c);
  const free = cols - pivots.length;
  const midY = top + h / 2;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.15), height: 'auto', margin: '0 auto' }}
        aria-label={`An echelon form with ${cols} columns. ${pivots.length} columns hold a pivot and ${free} columns are free. The two numbers add up to ${cols}.`}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED}>
          {Array.from({ length: cols }, (_, c) => {
            const color = isPivot(c) ? BLUE : AMBER;
            return (
              <g key={c}>
                <text x={x0 + c * U + U / 2} y={top - 10} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="14" fill={INK}>
                  x<tspan fontSize="10" dy="4" fontStyle="normal">{c + 1}</tspan>
                </text>
                <rect x={x0 + c * U} y={top} width={U} height={h} fill={color.fill} />
              </g>
            );
          })}
          {pivots.map((c, r) => (
            <rect key={`p${r}`} x={x0 + c * U} y={top + r * U} width={U} height={U} rx="3" fill={BLUE.stroke} opacity=".75" />
          ))}
          {Array.from({ length: rows - 1 }, (_, r) => (
            <line key={`r${r}`} x1={x0} y1={top + (r + 1) * U} x2={x0 + w} y2={top + (r + 1) * U} stroke={MUTED} strokeWidth=".6" opacity=".55" />
          ))}
          {Array.from({ length: cols - 1 }, (_, c) => (
            <line key={`c${c}`} x1={x0 + (c + 1) * U} y1={top} x2={x0 + (c + 1) * U} y2={top + h} stroke={MUTED} strokeWidth=".6" opacity=".55" />
          ))}
          <rect x={x0} y={top} width={w} height={h} rx="3" fill="none" stroke={INK} strokeWidth="1.5" />

          <rect x={legendX} y={midY - 26} width="14" height="14" rx="3" fill={BLUE.fill} stroke={BLUE.stroke} />
          <text x={legendX + 22} y={midY - 14} fill={INK}>{pivots.length} pivot columns: rank(A) = {pivots.length}</text>
          <rect x={legendX} y={midY + 8} width="14" height="14" rx="3" fill={AMBER.fill} stroke={AMBER.stroke} />
          <text x={legendX + 22} y={midY + 20} fill={INK}>{free} free columns: dim P = {free}</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Every column is of one kind or the other, so {pivots.length} + {free} = {cols}, the number of unknowns.
        </figcaption>
      )}
    </figure>
  );
};

export default PivotFreeColumns;
