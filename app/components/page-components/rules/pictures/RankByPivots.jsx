// RankByPivots.jsx
// Picture for "row rank equals column rank":
//   A  -> row reduction (keeps both ranks) ->  the echelon form of A, drawn as a staircase
// In the echelon form every pivot stands in exactly one row and one column. The rows with a pivot are the
// independent rows; the columns with a pivot are the independent columns. So both ranks are the number of pivots.
// Uses the cell size and colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'RankByPivots', props: { rows: 4, cols: 5, pivots: [0, 2, 3] } }
// Props: rows, cols   size of A in the drawing (defaults 4, 5)
//        pivots       the pivot column of each nonzero row of the echelon form, top to bottom, counted from 0
//        caption      false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE } = MATRIX_COLORS;
const PIVOT = '#2563EB';

const RankByPivots = ({ rows = 4, cols = 5, pivots = [0, 2, 3], caption = true }) => {
  const arrow = `rank-arrow-${useId().replace(/:/g, '')}`;
  const k = Math.min(pivots.length, rows);
  const w = cols * U;
  const h = rows * U;
  const pad = 30;
  const top = 64; // room for the column marks and their label
  const cy = top + h / 2;
  const aCx = pad + w / 2;
  const from = pad + w + 16;
  const len = 120;
  const x = from + len + 16; // left edge of the echelon grid
  const bx = x + w + 14;
  const W = bx + 150;
  const H = top + h + 30;

  const cells = [];
  for (let r = 0; r < k; r += 1) {
    for (let c = pivots[r]; c < cols; c += 1) {
      const pivot = c === pivots[r];
      cells.push(<rect key={`${r}-${c}`} x={x + c * U} y={top + r * U} width={U} height={U} rx="3" fill={pivot ? PIVOT : BLUE.fill} opacity={pivot ? 0.75 : 1} />);
    }
  }
  const lines = [];
  for (let r = 1; r < rows; r += 1) lines.push(<line key={`r${r}`} x1={x} y1={top + r * U} x2={x + w} y2={top + r * U} stroke={BLUE.stroke} strokeWidth=".6" opacity=".55" />);
  for (let c = 1; c < cols; c += 1) lines.push(<line key={`c${c}`} x1={x + c * U} y1={top} x2={x + c * U} y2={top + h} stroke={BLUE.stroke} strokeWidth=".6" opacity=".55" />);

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={`A matrix A is row reduced to echelon form. The echelon form has ${k} pivots. They mark ${k} independent rows and ${k} independent columns.`}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={aCx} cy={cy} rows={rows} cols={cols} color={BLUE} />
          <MatrixName x={aCx} y={cy + 6}>A</MatrixName>
          <text x={aCx} y={top + h + 20}>m × n</text>

          <line x1={from} y1={cy} x2={from + len} y2={cy} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={from + len / 2} y={cy - 10} fontWeight="600" fill={INK}>row reduction</text>
          <text x={from + len / 2} y={cy + 18}>keeps both ranks</text>

          <rect x={x} y={top} width={w} height={h} rx="3" fill="#FFFFFF" />
          {cells}
          {lines}
          <rect x={x} y={top} width={w} height={h} rx="3" fill="none" stroke={BLUE.stroke} strokeWidth="1.5" />
          <text x={x + w / 2} y={top + h + 20}>echelon form</text>

          {/* columns with a pivot */}
          <text x={x + w / 2} y={top - 34} fontWeight="600" fill={INK}>{k} columns with a pivot</text>
          {pivots.slice(0, k).map((c) => (
            <path key={`col${c}`} d={`M ${x + c * U + U / 2 - 5} ${top - 22} h 10 l -5 8 z`} fill={PIVOT} opacity=".75" />
          ))}

          {/* rows with a pivot */}
          {pivots.slice(0, k).map((c, r) => (
            <path key={`row${r}`} d={`M ${bx + 8} ${top + r * U + U / 2 - 5} v 10 l -8 -5 z`} fill={PIVOT} opacity=".75" />
          ))}
          <text x={bx + 16} y={top + (k * U) / 2 + 4} textAnchor="start" fontWeight="600" fill={INK}>{k} rows with a pivot</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Each pivot (dark cell) stands in one row and in one column. The rows with a pivot are the independent rows, and the columns with a pivot are the independent columns. So both ranks equal the number of pivots: {k}.
        </figcaption>
      )}
    </figure>
  );
};

export default RankByPivots;
