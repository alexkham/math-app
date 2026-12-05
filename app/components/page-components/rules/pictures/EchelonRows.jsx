// EchelonRows.jsx
// Picture for "the nonzero rows of a matrix in echelon form are a basis of its row space":
// a matrix in row echelon form drawn as a staircase.
//   dark cell   a pivot: the first nonzero entry of its row
//   light cell  any number
//   white cell  zero
// Every nonzero row has a pivot in a column where all the rows below are zero, so the nonzero rows are
// independent. They are counted on the right; the zero rows are set apart.
// Uses the cell size and colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'EchelonRows', props: { rows: 4, cols: 5, pivots: [0, 2, 3] } }
// Props: rows, cols   size of the matrix in the drawing (defaults 4, 5)
//        pivots       the pivot column of each nonzero row, top to bottom, counted from 0 and increasing;
//                     rows beyond this list are zero rows (default [0, 2, 3])
//        caption      false -> no caption

import React from 'react';
import { MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE } = MATRIX_COLORS;

const EchelonRows = ({ rows = 4, cols = 5, pivots = [0, 2, 3], caption = true }) => {
  const k = Math.min(pivots.length, rows);
  const x = 40;
  const y = 30;
  const w = cols * U;
  const h = rows * U;
  const bx = x + w + 14; // bracket beside the rows
  const W = bx + 210;
  const legendY = y + h + 34;
  const H = legendY + 12;

  const cells = [];
  for (let r = 0; r < k; r += 1) {
    for (let c = pivots[r]; c < cols; c += 1) {
      const pivot = c === pivots[r];
      cells.push(<rect key={`${r}-${c}`} x={x + c * U} y={y + r * U} width={U} height={U} rx="3" fill={pivot ? BLUE.stroke : BLUE.fill} opacity={pivot ? 0.75 : 1} />);
    }
  }
  const lines = [];
  for (let r = 1; r < rows; r += 1) lines.push(<line key={`r${r}`} x1={x} y1={y + r * U} x2={x + w} y2={y + r * U} stroke={BLUE.stroke} strokeWidth=".6" opacity=".55" />);
  for (let c = 1; c < cols; c += 1) lines.push(<line key={`c${c}`} x1={x + c * U} y1={y} x2={x + c * U} y2={y + h} stroke={BLUE.stroke} strokeWidth=".6" opacity=".55" />);

  // The staircase: a line under each pivot row, stepping right at each pivot.
  let stair = `M ${x + pivots[0] * U} ${y}`;
  for (let r = 0; r < k; r += 1) {
    stair += ` V ${y + (r + 1) * U}`;
    stair += ` H ${r + 1 < k ? x + pivots[r + 1] * U : x + w}`;
  }

  const bracket = (top, bottom) => `M ${bx} ${top + 3} h 6 V ${bottom - 3} h -6`;
  const Legend = ({ lx, fill, opacity = 1, stroke, children }) => (
    <g>
      <rect x={lx} y={legendY - 11} width="13" height="13" rx="2" fill={fill} opacity={opacity} stroke={stroke || 'none'} strokeWidth=".8" />
      <text x={lx + 19} y={legendY} textAnchor="start">{children}</text>
    </g>
  );

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={`A matrix in row echelon form with ${k} nonzero rows and ${rows - k} zero ${rows - k === 1 ? 'row' : 'rows'}. Each nonzero row starts with a pivot, further to the right than the pivot of the row above.`}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <rect x={x} y={y} width={w} height={h} rx="3" fill="#FFFFFF" />
          {cells}
          {lines}
          <rect x={x} y={y} width={w} height={h} rx="3" fill="none" stroke={BLUE.stroke} strokeWidth="1.5" />
          <path d={stair} fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <MatrixName x={x - 18} y={y + h / 2 + 6} halo={false}>A</MatrixName>

          {k > 0 && (
            <>
              <path d={bracket(y, y + k * U)} fill="none" stroke={MUTED} strokeWidth="1.2" />
              <text x={bx + 14} y={y + (k * U) / 2 - 3} textAnchor="start" fontWeight="600" fill={INK}>{k} nonzero rows</text>
              <text x={bx + 14} y={y + (k * U) / 2 + 14} textAnchor="start">a basis of the row space</text>
            </>
          )}
          {rows > k && (
            <>
              <path d={bracket(y + k * U, y + h)} fill="none" stroke={MUTED} strokeWidth="1.2" />
              <text x={bx + 14} y={y + k * U + ((rows - k) * U) / 2 + 4} textAnchor="start">{rows - k === 1 ? 'zero row: adds nothing' : 'zero rows: add nothing'}</text>
            </>
          )}

          <Legend lx={x} fill={BLUE.stroke} opacity={0.75}>pivot</Legend>
          <Legend lx={x + 78} fill={BLUE.fill} stroke={BLUE.stroke}>any number</Legend>
          <Legend lx={x + 190} fill="#FFFFFF" stroke={MUTED}>zero</Legend>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Below each pivot there are only zeros. So no nonzero row can be built from the others. The row rank is the number of nonzero rows: {k}.
        </figcaption>
      )}
    </figure>
  );
};

export default EchelonRows;
