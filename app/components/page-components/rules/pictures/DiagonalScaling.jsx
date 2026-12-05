// DiagonalScaling.jsx
// Picture for "multiplication by a diagonal matrix":
//   side 'right':  A · D = AD   column j of A is multiplied by d_j
//   side 'left':   D · A = DA   row i of A is multiplied by d_i
// The marked column (or row) of A, the one diagonal entry of D that acts on it, and the same column (or row)
// of the product are shown together.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'DiagonalScaling', props: { n: 3, side: 'right', index: 1 } }
// Props: n         order of the square matrices in the drawing (default 3)
//        side      'right' (D on the right, columns) | 'left' (D on the left, rows)
//        index     the marked column or row, counted from 0 (default 1)
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const Var = ({ children, sub }) => (
  <tspan fontFamily={SERIF} fontStyle="italic" fontSize="15">{children}{sub && <tspan fontSize="11" dy="4">{sub}</tspan>}{sub && <tspan dy="-4"> </tspan>}</tspan>
);

const DiagonalScaling = ({ n = 3, side = 'right', index = 1, caption = true }) => {
  const right = side !== 'left';
  const k = index;
  const s = n * U;
  const gap = 30;
  const padL = right ? 44 : 74;
  const padR = right ? 62 : 132;
  const top = right ? 46 : 30;
  const cy = top + s / 2;
  const x1 = padL + s / 2;
  const x2 = padL + s + gap + s / 2;
  const x3 = padL + 2 * (s + gap) + s / 2;
  const W = padL + 3 * s + 2 * gap + padR;
  const sizeY = cy + s / 2 + 20;
  const H = sizeY + 12;
  const colX = (cx) => cx - s / 2 + k * U + U / 2;
  const rowY = cy - s / 2 + k * U + U / 2 + 4;
  const letter = right ? 'j' : 'i';

  const aBox = (cx) => (
    <>
      <MatrixGrid cx={cx} cy={cy} rows={n} cols={n} color={BLUE} mark={right ? 'col' : 'row'} index={k} />
      <MatrixName x={cx} y={cy + 6}>A</MatrixName>
    </>
  );
  const dBox = (cx) => (
    <>
      <MatrixGrid cx={cx} cy={cy} rows={n} cols={n} color={GRAY} mark="diag" cells={[[k, k]]} />
      <MatrixName x={cx} y={cy + 6}>D</MatrixName>
    </>
  );

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={right
          ? 'A times a diagonal matrix D. One column is marked in A and in the product, and the diagonal entry of D in that column is marked.'
          : 'A diagonal matrix D times A. One row is marked in A and in the product, and the diagonal entry of D in that row is marked.'}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          {right ? aBox(x1) : dBox(x1)}
          <text x={x1} y={sizeY}>n × n</text>
          <text x={padL + s + gap / 2} y={cy + 6} fontSize="18" fill={INK}>·</text>
          {right ? dBox(x2) : aBox(x2)}
          <text x={x2} y={sizeY}>n × n</text>
          <text x={padL + 2 * s + gap + gap / 2} y={cy + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={x3} cy={cy} rows={n} cols={n} color={GREEN} mark={right ? 'col' : 'row'} index={k} strokeWidth={2} />
          <MatrixName x={x3} y={cy + 6} size={16}>{right ? 'AD' : 'DA'}</MatrixName>
          <text x={x3} y={sizeY}>n × n</text>

          {right ? (
            <>
              <text x={colX(x1)} y={cy - s / 2 - 8} fontWeight="600" fill={INK}>column <Var>{letter}</Var></text>
              <text x={colX(x2)} y={cy - s / 2 - 8} fontWeight="600" fill={INK}><Var sub={letter}>d</Var></text>
              <text x={colX(x3)} y={cy - s / 2 - 8} fontWeight="600" fill={INK}><Var sub={letter}>d</Var>× column <Var>{letter}</Var></text>
            </>
          ) : (
            <>
              <text x={x1 - s / 2 - 8} y={rowY} textAnchor="end" fontWeight="600" fill={INK}>row <Var>{letter}</Var></text>
              <text x={x3 + s / 2 + 8} y={rowY} textAnchor="start" fontWeight="600" fill={INK}><Var sub={letter}>d</Var>× row <Var>{letter}</Var> of <Var>A</Var></text>
            </>
          )}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          {right
            ? <><i>D</i> on the right works on columns. The dark cell of <i>D</i> is the entry <i>d<sub>j</sub></i>: it multiplies column <i>j</i> of <i>A</i>.</>
            : <><i>D</i> on the left works on rows. The dark cell of <i>D</i> is the entry <i>d<sub>i</sub></i>: it multiplies row <i>i</i> of <i>A</i>.</>}
        </figcaption>
      )}
    </figure>
  );
};

export default DiagonalScaling;
