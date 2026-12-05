// SumRoutes.jsx
// Picture for "(A + B)^T = A^T + B^T": two routes from the same start to the same end.
//   route 1: A + B  -> add -> A + B -> transpose -> (A + B)^T
//   route 2: A + B  -> transpose each -> A^T + B^T -> add -> A^T + B^T
// Unlike a product (see ProductRoutes.jsx), the order of the two matrices is kept.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'SumRoutes', props: { m: 2, n: 3 } }
// Props: m, n      sizes used for the drawing: A and B are m × n (defaults 2, 3; keep them small and different)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, Transposed, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const SumRoutes = ({ m = 2, n = 3, caption = true }) => {
  const arrow = `sum-arrow-${useId().replace(/:/g, '')}`;
  const gap = 30; // room for the plus sign between two boxes
  const wide = Math.max(m, n) * U;
  const leftW = 2 * wide + gap;
  const padX = 36;
  const leftMid = padX + leftW / 2;
  const arrowLen = 120;
  const rightMid = padX + leftW + arrowLen + 24 + wide / 2;
  const labelW = 132; // "(A + B)^T = A^T + B^T" beside the result
  const W = rightMid + wide / 2 + labelW;

  const topH = m * U;
  const botH = n * U;
  const topMid = 34 + topH / 2;
  const sizeGap = 20;
  const downLen = 60;
  const downTop = topMid + topH / 2 + sizeGap + 12;
  const botMid = downTop + downLen + 18 + botH / 2;
  const H = botMid + botH / 2 + sizeGap + 30;

  // top pair: both m × n
  const a1 = leftMid - gap / 2 - (n * U) / 2;
  const b1 = leftMid + gap / 2 + (n * U) / 2;
  // bottom pair: both n × m
  const a2 = leftMid - gap / 2 - (m * U) / 2;
  const b2 = leftMid + gap / 2 + (m * U) / 2;
  const sumLeft = rightMid - (n * U) / 2;
  const resLeft = rightMid - (m * U) / 2;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Two routes from A and B to the same matrix. Route one: add A and B, then transpose the sum. Route two: transpose A and B, then add.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={leftMid} y="16" fontSize="12" fontWeight="600" fill="#06357A" letterSpacing=".04em">START</text>

          <MatrixGrid cx={a1} cy={topMid} rows={m} cols={n} color={BLUE} mark="row" />
          <MatrixName x={a1} y={topMid + 6}>A</MatrixName>
          <text x={a1} y={topMid + topH / 2 + sizeGap}>m × n</text>
          <text x={leftMid} y={topMid + 6} fontSize="18" fill={INK}>+</text>
          <MatrixGrid cx={b1} cy={topMid} rows={m} cols={n} color={AMBER} mark="row" />
          <MatrixName x={b1} y={topMid + 6}>B</MatrixName>
          <text x={b1} y={topMid + topH / 2 + sizeGap}>m × n</text>

          <line x1={b1 + (n * U) / 2 + 20} y1={topMid} x2={sumLeft - 18} y2={topMid} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(b1 + (n * U) / 2 + 20 + sumLeft - 18) / 2} y={topMid - 10} fontWeight="600" fill={INK}>add</text>

          <MatrixGrid cx={rightMid} cy={topMid} rows={m} cols={n} color={GRAY} />
          <MatrixName x={rightMid} y={topMid + 6} size={16}>A + B</MatrixName>
          <text x={rightMid} y={topMid + topH / 2 + sizeGap}>m × n</text>

          <line x1={leftMid} y1={downTop} x2={leftMid} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={leftMid + 12} y={downTop + downLen / 2 - 4} textAnchor="start" fontWeight="600" fill={INK}>transpose each,</text>
          <text x={leftMid + 12} y={downTop + downLen / 2 + 13} textAnchor="start" fontWeight="600" fill={INK}>same order</text>

          <line x1={rightMid} y1={downTop} x2={rightMid} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={rightMid + 12} y={downTop + downLen / 2 + 5} textAnchor="start" fontWeight="600" fill={INK}>transpose</text>

          <MatrixGrid cx={a2} cy={botMid} rows={n} cols={m} color={BLUE} mark="col" />
          <MatrixName x={a2} y={botMid + 6}>A<Transposed /></MatrixName>
          <text x={a2} y={botMid + botH / 2 + sizeGap}>n × m</text>
          <text x={leftMid} y={botMid + 6} fontSize="18" fill={INK}>+</text>
          <MatrixGrid cx={b2} cy={botMid} rows={n} cols={m} color={AMBER} mark="col" />
          <MatrixName x={b2} y={botMid + 6}>B<Transposed /></MatrixName>
          <text x={b2} y={botMid + botH / 2 + sizeGap}>n × m</text>

          <line x1={b2 + (m * U) / 2 + 20} y1={botMid} x2={resLeft - 18} y2={botMid} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(b2 + (m * U) / 2 + 20 + resLeft - 18) / 2} y={botMid - 10} fontWeight="600" fill={INK}>add</text>

          <MatrixGrid cx={rightMid} cy={botMid} rows={n} cols={m} color={GREEN} strokeWidth={2} />
          <text x={rightMid} y={botMid + botH / 2 + sizeGap}>n × m</text>
          <MatrixName x={rightMid + (m * U) / 2 + 14} y={botMid - 6} size={17} anchor="start" halo={false}>(A + B)<Transposed size={11} /></MatrixName>
          <MatrixName x={rightMid + (m * U) / 2 + 14} y={botMid + 18} size={17} anchor="start" halo={false}>= A<Transposed size={11} /><tspan dy="7"> + B</tspan><Transposed size={11} /></MatrixName>
          <text x={rightMid} y={botMid + botH / 2 + sizeGap + 22} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Add, then transpose. Or transpose each matrix, then add. Both routes end at the same matrix, and <i>A</i> stays first in both.
          <br />
          Drawn with <i>m</i> = {m}, <i>n</i> = {n}.
        </figcaption>
      )}
    </figure>
  );
};

export default SumRoutes;
