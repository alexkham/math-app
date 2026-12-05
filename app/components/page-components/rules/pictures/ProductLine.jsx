// ProductLine.jsx
// Picture for "one row (or one column) of a product":
//   row mode:    row i of AB is (row i of A) times all of B
//   column mode: column j of AB is all of A times (column j of B)
// A · B = AB, with the same row marked in A and in AB, or the same column marked in B and in AB.
// The factor that is used whole is marked whole.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'ProductLine', props: { m: 3, n: 2, p: 4, row: 1 } }   or   { ..., col: 2 }
// Props: m, n, p   sizes used for the drawing: A is m × n, B is n × p (defaults 3, 2, 4)
//        row       index of the marked row, counted from 0 (row mode)
//        col       index of the marked column, counted from 0 (column mode; wins over row)
//        zero      true -> the marked line is a zero line: it is drawn empty and named "zero row" / "zero column"
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, green: GREEN } = MATRIX_COLORS;
const EMPTY = { ...MATRIX_COLORS.gray, fill: '#F8FAFC', dark: '#FFFFFF' };

const Var = ({ children }) => <tspan fontFamily={SERIF} fontStyle="italic" fontSize="15">{children}</tspan>;

const ProductLine = ({ m = 3, n = 2, p = 4, row = 1, col, zero = false, caption = true }) => {
  const byCol = Number.isInteger(col);
  const tall = Math.max(m, n) * U;
  const top = byCol ? 46 : 30; // room for "column j" above the boxes
  const cy = top + tall / 2;
  const side = byCol ? 34 : (zero ? 100 : 78); // room for "row i" beside the boxes
  const gap = 34;

  const aLeft = side;
  const aCx = aLeft + (n * U) / 2;
  const bLeft = aLeft + n * U + gap;
  const bCx = bLeft + (p * U) / 2;
  const cLeft = bLeft + p * U + gap;
  const cCx = cLeft + (p * U) / 2;
  const cRight = cLeft + p * U;
  const W = cRight + side;
  const sizeY = cy + tall / 2 + 20;
  const H = sizeY + 34;

  const line = zero ? (byCol ? 'zero column' : 'zero row') : (byCol ? 'column' : 'row');
  const letter = byCol ? 'j' : 'i';
  // In zero mode the marked line is white inside a normal box.
  const aColor = zero && !byCol ? { ...BLUE, dark: '#FFFFFF' } : BLUE;
  const bColor = zero && byCol ? { ...AMBER, dark: '#FFFFFF' } : AMBER;
  const cColor = zero ? { ...GREEN, dark: '#FFFFFF' } : GREEN;

  const rowY = (rows) => cy - (rows * U) / 2 + row * U + U / 2 + 4;
  const colX = (left) => left + col * U + U / 2;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={byCol
          ? 'The product A times B. One column is marked in B, and the same column is marked in AB. All of A is used.'
          : 'The product A times B. One row is marked in A, and the same row is marked in AB. All of B is used.'}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={aCx} cy={cy} rows={m} cols={n} color={aColor} mark={byCol ? 'all' : 'row'} index={row} />
          <MatrixName x={aCx} y={cy + 6}>A</MatrixName>
          <text x={aCx} y={sizeY}>m × n</text>
          {byCol && <text x={aCx} y={sizeY + 18} fontWeight="600" fill={INK}>all of <Var>A</Var></text>}
          {!byCol && <text x={aLeft - 8} y={rowY(m)} textAnchor="end" fontWeight="600" fill={INK}>{line} <Var>{letter}</Var></text>}

          <text x={bLeft - gap / 2} y={cy + 6} fontSize="18" fill={INK}>·</text>

          <MatrixGrid cx={bCx} cy={cy} rows={n} cols={p} color={bColor} mark={byCol ? 'col' : 'all'} index={col} />
          <MatrixName x={bCx} y={cy + 6}>B</MatrixName>
          <text x={bCx} y={sizeY}>n × p</text>
          {!byCol && <text x={bCx} y={sizeY + 18} fontWeight="600" fill={INK}>all of <Var>B</Var></text>}
          {byCol && <text x={colX(bLeft)} y={cy - (n * U) / 2 - 8} fontWeight="600" fill={INK}>{line} <Var>{letter}</Var></text>}

          <text x={cLeft - gap / 2} y={cy + 6} fontSize="18" fill={INK}>=</text>

          <MatrixGrid cx={cCx} cy={cy} rows={m} cols={p} color={cColor} mark={byCol ? 'col' : 'row'} index={byCol ? col : row} strokeWidth={2} />
          <MatrixName x={cCx} y={cy + 6}>AB</MatrixName>
          <text x={cCx} y={sizeY}>m × p</text>
          {!byCol && <text x={cRight + 8} y={rowY(m)} textAnchor="start" fontWeight="600" fill={INK}>{line} <Var>{letter}</Var></text>}
          {byCol && <text x={colX(cLeft)} y={cy - (m * U) / 2 - 8} fontWeight="600" fill={INK}>{line} <Var>{letter}</Var></text>}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          {byCol
            ? (zero
              ? <>A zero column of <i>B</i> gives a zero column of <i>AB</i>, in the same place.</>
              : <>Column <i>j</i> of the product comes from column <i>j</i> of <i>B</i> alone, multiplied by all of <i>A</i>.</>)
            : (zero
              ? <>A zero row of <i>A</i> gives a zero row of <i>AB</i>, in the same place.</>
              : <>Row <i>i</i> of the product comes from row <i>i</i> of <i>A</i> alone, multiplied by all of <i>B</i>.</>)}
        </figcaption>
      )}
    </figure>
  );
};

export default ProductLine;
