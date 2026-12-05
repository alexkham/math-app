// ColumnCombination.jsx
// Picture for "every column of PQ is a linear combination of the columns of P":
//   line 1:  P · Q = PQ, with column j marked in Q and in PQ
//   line 2:  that column of PQ, taken apart:  column j of PQ = q_1j · p_1 + q_2j · p_2 + …
// The columns of P are the only building blocks; the marked column of Q only says how much of each to take.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'ColumnCombination', props: { m: 3, k: 2, n: 4, col: 2 } }
// Props: m, k, n   sizes used for the drawing: P is m × k, Q is k × n (defaults 3, 2, 4; keep k at 2 or 3)
//        col       the marked column of Q and of PQ, counted from 0 (default 2)
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, green: GREEN } = MATRIX_COLORS;
const SUBS = ['₁', '₂', '₃', '₄'];

const It = ({ children, fill, size = 15 }) => <tspan fontFamily={SERIF} fontStyle="italic" fontSize={size} {...(fill ? { fill } : {})}>{children}</tspan>;

const ColumnCombination = ({ m = 3, k = 2, n = 4, col = 2, caption = true }) => {
  const gap = 30;
  const pad = 34;

  // line 1: P · Q = PQ
  const tall1 = Math.max(m, k) * U;
  const cy1 = 46 + tall1 / 2;
  const pCx = pad + (k * U) / 2;
  const qLeft = pad + k * U + gap;
  const qCx = qLeft + (n * U) / 2;
  const rLeft = qLeft + n * U + gap;
  const rCx = rLeft + (n * U) / 2;
  const size1 = cy1 + tall1 / 2 + 20;
  const W1 = rLeft + n * U + pad;

  // line 2: column j of PQ = q1j p1 + q2j p2 + …
  const title2 = size1 + 40;
  const cy2 = title2 + 18 + (m * U) / 2;
  const term = 58; // "= q" or "+ q" before each column of P
  const x0 = pad + U / 2;
  const colX = (i) => pad + U + term + i * (U + term) + U / 2;
  const W2 = colX(k - 1) + U / 2 + pad;
  const W = Math.max(W1, W2);
  const below2 = cy2 + (m * U) / 2 + 20;
  const H = below2 + 12;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="P times Q equals PQ, with one column marked in Q and in PQ. Below, that column of PQ is written as a sum of the columns of P, each multiplied by one entry of the marked column of Q.">
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={pCx} cy={cy1} rows={m} cols={k} color={BLUE} mark="all" />
          <MatrixName x={pCx} y={cy1 + 6}>P</MatrixName>
          <text x={pCx} y={size1}>m × k</text>
          {Array.from({ length: k }, (_, i) => (
            <text key={`p${i}`} x={pad + i * U + U / 2} y={cy1 - (m * U) / 2 - 8} fontWeight="600" fill={INK}><It>p{SUBS[i]}</It></text>
          ))}
          <text x={pad + k * U + gap / 2} y={cy1 + 6} fontSize="18" fill={INK}>·</text>

          <MatrixGrid cx={qCx} cy={cy1} rows={k} cols={n} color={AMBER} mark="col" index={col} />
          <MatrixName x={qCx - (col === Math.floor(n / 2) ? U : 0)} y={cy1 + 6}>Q</MatrixName>
          <text x={qCx} y={size1}>k × n</text>
          <text x={qLeft + col * U + U / 2} y={cy1 - (k * U) / 2 - 8} fontWeight="600" fill={INK}>column <It>j</It></text>
          <text x={qLeft + n * U + gap / 2} y={cy1 + 6} fontSize="18" fill={INK}>=</text>

          <MatrixGrid cx={rCx} cy={cy1} rows={m} cols={n} color={GREEN} mark="col" index={col} strokeWidth={2} />
          <MatrixName x={rCx - (col === Math.floor(n / 2) ? U : 0)} y={cy1 + 6} size={16}>PQ</MatrixName>
          <text x={rCx} y={size1}>m × n</text>
          <text x={rLeft + col * U + U / 2} y={cy1 - (m * U) / 2 - 8} fontWeight="600" fill={INK}>column <It>j</It></text>

          <text x={pad} y={title2} textAnchor="start" fontWeight="600" fill={INK}>Column <It>j</It> of <It>PQ</It>, taken apart</text>
          <MatrixGrid cx={x0} cy={cy2} rows={m} cols={1} color={GREEN} mark="all" strokeWidth={2} />
          {Array.from({ length: k }, (_, i) => (
            <g key={`t${i}`}>
              <text x={colX(i) - U / 2 - term / 2} y={cy2 + 6} fontSize="16" fill={INK}>
                {i === 0 ? '= ' : '+ '}<It fill={AMBER.stroke} size={17}>q{SUBS[i]}</It><tspan fontFamily={SERIF} fontStyle="italic" fontSize="12" fill={AMBER.stroke} dy="4">j</tspan><tspan dy="-4"> ·</tspan>
              </text>
              <MatrixGrid cx={colX(i)} cy={cy2} rows={m} cols={1} color={BLUE} mark="all" />
              <text x={colX(i)} y={below2} fontWeight="600" fill={INK}><It>p{SUBS[i]}</It></text>
            </g>
          ))}
          <text x={x0} y={below2}>m × 1</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          The blue columns of <i>P</i> are the only building blocks. The entries of column <i>j</i> of <i>Q</i> (amber) say how much of each to take.
        </figcaption>
      )}
    </figure>
  );
};

export default ColumnCombination;
