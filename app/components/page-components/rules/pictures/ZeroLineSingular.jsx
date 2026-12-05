// ZeroLineSingular.jsx
// Picture for "a matrix with a zero row (or a zero column) is not invertible":
//   line 'row':  A · B = AB ≠ I    a zero row of A gives a zero row of AB; the identity has a 1 in that row
//   line 'col':  B · A = BA ≠ I    a zero column of A gives a zero column of BA; the identity has a 1 in that column
// The zero line is drawn empty. The cell of I that can never be reached is drawn strong.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'ZeroLineSingular', props: { n: 3, line: 'row', index: 1 } }
// Props: n         order of the square matrices in the drawing (default 3)
//        line      'row' | 'col'
//        index     the zero row or column, counted from 0 (default 1)
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, green: GREEN, gray: GRAY } = MATRIX_COLORS;
const emptyLine = (color) => ({ ...color, dark: '#FFFFFF' });

const Var = ({ children }) => <tspan fontFamily={SERIF} fontStyle="italic" fontSize="15">{children}</tspan>;

const ZeroLineSingular = ({ n = 3, line = 'row', index = 1, caption = true }) => {
  const byRow = line !== 'col';
  const k = index;
  const s = n * U;
  const gap = 30;
  const padL = byRow ? 96 : 34;
  const padR = byRow ? 96 : 34;
  const top = byRow ? 30 : 46;
  const cy = top + s / 2;
  const cx = (i) => padL + i * (s + gap) + s / 2;
  const sign = (i) => padL + i * (s + gap) + s + gap / 2;
  const W = padL + 4 * s + 3 * gap + padR;
  const sizeY = cy + s / 2 + 20;
  const H = sizeY + 28;
  const rowY = cy - s / 2 + k * U + U / 2 + 4;
  const colX = (i) => cx(i) - s / 2 + k * U + U / 2;
  const letter = byRow ? 'i' : 'j';
  const mark = byRow ? 'row' : 'col';

  // byRow:  A · B = AB ≠ I      byCol:  B · A = BA ≠ I
  const aAt = byRow ? 0 : 1;
  const bAt = byRow ? 1 : 0;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={byRow
          ? 'A has a zero row. A times any B has the same zero row. The identity has a 1 in that row, so the product is not the identity.'
          : 'A has a zero column. Any B times A has the same zero column. The identity has a 1 in that column, so the product is not the identity.'}>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={cx(aAt)} cy={cy} rows={n} cols={n} color={emptyLine(BLUE)} mark={mark} index={k} />
          <MatrixName x={cx(aAt)} y={cy + 6 - (byRow ? U : 0)} >A</MatrixName>
          <text x={cx(aAt)} y={sizeY}>n × n</text>

          <MatrixGrid cx={cx(bAt)} cy={cy} rows={n} cols={n} color={AMBER} mark="all" />
          <MatrixName x={cx(bAt)} y={cy + 6}>B</MatrixName>
          <text x={cx(bAt)} y={sizeY}>n × n</text>
          <text x={cx(bAt)} y={sizeY + 18} fontWeight="600" fill={INK}>any <Var>B</Var></text>

          <text x={sign(0)} y={cy + 6} fontSize="18" fill={INK}>·</text>
          <text x={sign(1)} y={cy + 6} fontSize="18" fill={INK}>=</text>

          <MatrixGrid cx={cx(2)} cy={cy} rows={n} cols={n} color={emptyLine(GREEN)} mark={mark} index={k} strokeWidth={2} />
          <MatrixName x={cx(2)} y={cy + 6 - (byRow ? U : 0)} size={16}>{byRow ? 'AB' : 'BA'}</MatrixName>
          <text x={cx(2)} y={sizeY}>n × n</text>

          <text x={sign(2)} y={cy + 7} fontSize="20" fontWeight="600" fill="#DC2626">≠</text>

          <MatrixGrid cx={cx(3)} cy={cy} rows={n} cols={n} color={GRAY} mark="diag" cells={[[k, k]]} />
          <MatrixName x={cx(3)} y={cy + 6 - (byRow ? U : 0)}>I</MatrixName>
          <text x={cx(3)} y={sizeY}>n × n</text>

          {byRow ? (
            <>
              <text x={padL - 8} y={rowY} textAnchor="end" fontWeight="600" fill={INK}>zero row <Var>{letter}</Var></text>
              <text x={cx(3) + s / 2 + 8} y={rowY} textAnchor="start" fontWeight="600" fill={INK}>a 1 in row <Var>{letter}</Var></text>
            </>
          ) : (
            <>
              <text x={colX(aAt)} y={cy - s / 2 - 8} fontWeight="600" fill={INK}>zero column <Var>{letter}</Var></text>
              <text x={colX(2)} y={cy - s / 2 - 24} fontWeight="600" fill={INK}>zero column <Var>{letter}</Var></text>
              <text x={colX(3)} y={cy - s / 2 - 8} fontWeight="600" fill={INK}>a 1 in column <Var>{letter}</Var></text>
            </>
          )}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          {byRow
            ? <>Row <i>i</i> of <i>AB</i> is zero for any <i>B</i>. Row <i>i</i> of <i>I</i> holds a 1. So <i>AB</i> is never <i>I</i>.</>
            : <>Column <i>j</i> of <i>BA</i> is zero for any <i>B</i>. Column <i>j</i> of <i>I</i> holds a 1. So <i>BA</i> is never <i>I</i>.</>}
        </figcaption>
      )}
    </figure>
  );
};

export default ZeroLineSingular;
