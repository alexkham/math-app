// ProductRoutes.jsx
// Picture for "the transpose of a product is the product of the transposes in the reverse order".
// A sequence with two routes from the same start to the same end:
//   route 1: A · B  -> multiply -> AB -> transpose -> (AB)^T
//   route 2: A · B  -> transpose each, swap the order -> B^T · A^T -> multiply -> B^T A^T
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
// Every box has the real shape of its matrix (m × n cells). The first row of A and of B is dark;
// after transposing it is the dark first column, so a transposed box reads as the same box turned on its side.
//
// Used as tab content of <Theorem>:  { component: 'ProductRoutes', props: { m: 2, n: 3, p: 4 } }
// Props: m, n, p   sizes used for the drawing: A is m × n, B is n × p (defaults 2, 3, 4; keep them small)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid as Box, MatrixName as Name, Transposed as Sup, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, green: GREEN } = MATRIX_COLORS;
// The intermediate product has no marked row.
const GRAY = MATRIX_COLORS.gray;

const ProductRoutes = ({ m = 2, n = 3, p = 4, caption = true }) => {
  const arrow = `routes-arrow-${useId().replace(/:/g, '')}`;
  const big = Math.max(m, n, p);

  // Columns: the start pair on the left, the products on the right.
  const gap = 28; // room for the product dot between two boxes
  const leftW = Math.max(n * U + gap + p * U, n * U + gap + m * U);
  const padX = 40;
  const leftMid = padX + leftW / 2;
  const arrowLen = 130;
  const rightMid = padX + leftW + arrowLen + 20 + (Math.max(p, m) * U) / 2;
  const labelW = 110; // "(AB)^T = B^T A^T" beside the result
  const W = rightMid + (Math.max(p, m) * U) / 2 + labelW + 10;

  // Rows: top (before transposing), bottom (after).
  const topH = Math.max(m, n) * U;
  const botH = Math.max(p, n) * U;
  const topMid = 34 + topH / 2;
  const sizeGap = 20; // box bottom to its size label
  const downLen = 66;
  const downTop = topMid + topH / 2 + sizeGap + 12;
  const botMid = downTop + downLen + 18 + botH / 2;
  const H = botMid + botH / 2 + sizeGap + 30;

  // Start pair: A (m × n), B (n × p).
  const aCx = leftMid - (n * U + gap + p * U) / 2 + (n * U) / 2;
  const bCx = aCx + (n * U) / 2 + gap + (p * U) / 2;
  const dotTop = aCx + (n * U) / 2 + gap / 2;
  // After: B^T (p × n) first, then A^T (n × m).
  const btCx = leftMid - (n * U + gap + m * U) / 2 + (n * U) / 2;
  const atCx = btCx + (n * U) / 2 + gap + (m * U) / 2;
  const dotBot = btCx + (n * U) / 2 + gap / 2;

  const leftEdgeTop = bCx + (p * U) / 2;
  const leftEdgeBot = atCx + (m * U) / 2;
  const abLeft = rightMid - (p * U) / 2;
  const resLeft = rightMid - (m * U) / 2;
  const sizeY = (mid, h) => mid + h / 2 + sizeGap;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Two routes from A and B to the same matrix. Route one: multiply A and B, then transpose the product. Route two: transpose A and B, swap their order, then multiply.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={leftMid} y="16" fontSize="12" fontWeight="600" fill="#06357A" letterSpacing=".04em">START</text>

          <Box cx={aCx} cy={topMid} rows={m} cols={n} color={BLUE} mark="row" />
          <Name x={aCx} y={topMid + 6}>A</Name>
          <text x={aCx} y={sizeY(topMid, m * U)}>m × n</text>
          <text x={dotTop} y={topMid + 6} fontSize="18" fill={INK}>·</text>
          <Box cx={bCx} cy={topMid} rows={n} cols={p} color={AMBER} mark="row" />
          <Name x={bCx} y={topMid + 6}>B</Name>
          <text x={bCx} y={sizeY(topMid, n * U)}>n × p</text>

          <line x1={leftEdgeTop + 22} y1={topMid} x2={abLeft - 18} y2={topMid} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(leftEdgeTop + 22 + abLeft - 18) / 2} y={topMid - 10} fontWeight="600" fill={INK}>multiply</text>

          <Box cx={rightMid} cy={topMid} rows={m} cols={p} color={GRAY} />
          <Name x={rightMid} y={topMid + 6}>AB</Name>
          <text x={rightMid} y={sizeY(topMid, m * U)}>m × p</text>

          <line x1={leftMid} y1={downTop} x2={leftMid} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={leftMid + 12} y={downTop + downLen / 2 - 4} textAnchor="start" fontWeight="600" fill={INK}>transpose each,</text>
          <text x={leftMid + 12} y={downTop + downLen / 2 + 13} textAnchor="start" fontWeight="600" fill={INK}>swap the order</text>

          <line x1={rightMid} y1={downTop} x2={rightMid} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={rightMid + 12} y={downTop + downLen / 2 + 5} textAnchor="start" fontWeight="600" fill={INK}>transpose</text>

          <Box cx={btCx} cy={botMid} rows={p} cols={n} color={AMBER} mark="col" />
          <Name x={btCx} y={botMid + 6}>B<Sup /></Name>
          <text x={btCx} y={sizeY(botMid, botH)}>p × n</text>
          <text x={dotBot} y={botMid + 6} fontSize="18" fill={INK}>·</text>
          <Box cx={atCx} cy={botMid} rows={n} cols={m} color={BLUE} mark="col" />
          <Name x={atCx} y={botMid + 6}>A<Sup /></Name>
          <text x={atCx} y={sizeY(botMid, botH)}>n × m</text>

          <line x1={leftEdgeBot + 22} y1={botMid} x2={resLeft - 18} y2={botMid} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(leftEdgeBot + 22 + resLeft - 18) / 2} y={botMid - 10} fontWeight="600" fill={INK}>multiply</text>

          <Box cx={rightMid} cy={botMid} rows={p} cols={m} color={GREEN} strokeWidth={2} />
          <text x={rightMid} y={sizeY(botMid, botH)}>p × m</text>
          <Name x={rightMid + (m * U) / 2 + 14} y={botMid - 6} size={17} anchor="start" halo={false}>(AB)<Sup size={11} /></Name>
          <Name x={rightMid + (m * U) / 2 + 14} y={botMid + 18} size={17} anchor="start" halo={false}>= B<Sup size={11} /><tspan dy="7">A</tspan><Sup size={11} /></Name>
          <text x={rightMid} y={sizeY(botMid, botH) + 22} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Multiply, then transpose. Or transpose each matrix, swap the order, then multiply. Both routes end at the same matrix.
          <br />
          Each box shows the real shape of its matrix, here with <i>m</i> = {m}, <i>n</i> = {n}, <i>p</i> = {p}. Transposing turns a box on its side: its dark first row becomes its dark first column.
        </figcaption>
      )}
    </figure>
  );
};

export default ProductRoutes;
