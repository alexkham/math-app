// SumShape.jsx
// Picture for the size rule of matrix addition.
//   default:   A (m × n) + B (m × n) = A + B (m × n): three boxes of one shape.
//   mismatch:  A (m × n) + B (n × m) = ?  : the shapes differ, the sum is not defined.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'SumShape', props: { m: 2, n: 3 } }
//                                    { component: 'SumShape', props: { m: 2, n: 3, mismatch: true } }
// Props: m, n       sizes used for the drawing (defaults 2, 3; keep them small and different)
//        mismatch   true -> B is drawn n × m and the result is an empty dashed box
//        caption    false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, green: GREEN } = MATRIX_COLORS;

const SumShape = ({ m = 2, n = 3, mismatch = false, caption = true }) => {
  const sign = 40; // room for "+" and "=" between two boxes
  const padX = 24;
  const aW = n * U;
  const bW = (mismatch ? m : n) * U;
  const rW = n * U;
  const tall = Math.max(m, mismatch ? n : m) * U;
  const cy = 22 + tall / 2;
  const aX = padX + aW / 2;
  const plusX = padX + aW + sign / 2;
  const bX = padX + aW + sign + bW / 2;
  const eqX = padX + aW + sign + bW + sign / 2;
  const rX = padX + aW + sign + bW + sign + rW / 2;
  const W = rX + rW / 2 + padX;
  const sizeY = cy + tall / 2 + 20;
  const H = sizeY + 14;
  const bRows = mismatch ? n : m;
  const bCols = mismatch ? m : n;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.15), height: 'auto', margin: '0 auto' }}
        aria-label={mismatch
          ? 'A is m by n, B is n by m. The shapes differ, so the sum A plus B is not defined.'
          : 'A and B are both m by n. Their sum A plus B is m by n as well.'}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={aX} cy={cy} rows={m} cols={n} color={BLUE} cells={[[0, 0]]} />
          <MatrixName x={aX} y={cy + 6}>A</MatrixName>
          <text x={aX} y={sizeY}>m × n</text>

          <text x={plusX} y={cy + 6} fontSize="18" fill={INK}>+</text>

          <MatrixGrid cx={bX} cy={cy} rows={bRows} cols={bCols} color={AMBER} cells={[[0, 0]]} />
          <MatrixName x={bX} y={cy + 6}>B</MatrixName>
          <text x={bX} y={sizeY}>{mismatch ? 'n × m' : 'm × n'}</text>

          <text x={eqX} y={cy + 6} fontSize="18" fill={INK}>=</text>

          {mismatch ? (
            <>
              <rect x={rX - rW / 2} y={cy - (m * U) / 2} width={rW} height={m * U} rx="3" fill="none" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
              <text x={rX} y={cy + 6} fontSize="18" fill={INK}>?</text>
              <text x={rX} y={sizeY} fontWeight="600" fill="#B91C1C">not defined</text>
            </>
          ) : (
            <>
              <MatrixGrid cx={rX} cy={cy} rows={m} cols={n} color={GREEN} cells={[[0, 0]]} />
              <MatrixName x={rX} y={cy + 6} size={16}>A + B</MatrixName>
              <text x={rX} y={sizeY}>m × n</text>
            </>
          )}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          {mismatch
            ? 'The marked entry of A has a partner in B, but the last column of A has none.'
            : 'Each entry of A meets the entry of B in the same position. The sum has the same rows and columns.'}
        </figcaption>
      )}
    </figure>
  );
};

export default SumShape;
