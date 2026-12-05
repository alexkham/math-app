// AssociativeRoutes.jsx
// Picture for "(AB)C = A(BC)": two routes from the same three matrices to the same matrix.
//   left route:  multiply A and B first  ->  AB · C   ->  (AB)C
//   right route: multiply B and C first  ->  A · BC   ->  A(BC)
// The order A, B, C never changes; only which pair is joined first.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'AssociativeRoutes', props: { m: 2, n: 3, p: 2, q: 4 } }
// Props: m, n, p, q   sizes used for the drawing: A is m × n, B is n × p, C is p × q (defaults 2, 3, 2, 4)
//        caption      false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, violet: VIOLET, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const AssociativeRoutes = ({ m = 2, n = 3, p = 2, q = 4, caption = true }) => {
  const arrow = `assoc-arrow-${useId().replace(/:/g, '')}`;
  const gap = 28; // room for the product dot
  const pad = 30;
  const between = 64; // space between the two pairs of the middle row

  // Middle row: [AB · C] and [A · BC].
  const leftW = p * U + gap + q * U;
  const rightW = n * U + gap + q * U;
  const W = pad + leftW + between + rightW + pad;
  const mid = W / 2;

  // Top row: A · B · C, centred.
  const topW = n * U + gap + p * U + gap + q * U;
  const tall1 = Math.max(m, n, p) * U;
  const cy1 = 30 + tall1 / 2;
  const size1 = cy1 + tall1 / 2 + 18;
  const aCx = mid - topW / 2 + (n * U) / 2;
  const bCx = aCx + (n * U) / 2 + gap + (p * U) / 2;
  const cCx = bCx + (p * U) / 2 + gap + (q * U) / 2;

  const slope = 56; // height of a slanted arrow
  const tall2 = Math.max(m, n, p) * U;
  const top2 = size1 + 12 + slope + 12;
  const cy2 = top2 + tall2 / 2;
  const size2 = cy2 + tall2 / 2 + 18;
  const abCx = pad + (p * U) / 2;
  const c2Cx = pad + p * U + gap + (q * U) / 2;
  const leftMid = pad + leftW / 2;
  const a2Cx = pad + leftW + between + (n * U) / 2;
  const bcCx = a2Cx + (n * U) / 2 + gap + (q * U) / 2;
  const rightMid = pad + leftW + between + rightW / 2;

  const top3 = size2 + 12 + slope + 12;
  const cy3 = top3 + (m * U) / 2;
  const size3 = cy3 + (m * U) / 2 + 18;
  const H = size3 + 28;

  const y1a = size1 + 12;
  const y1b = y1a + slope;
  const y2a = size2 + 12;
  const y2b = y2a + slope;
  const Line = (props) => <line stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} {...props} />;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Two routes from A, B and C to the same matrix. Left: multiply A and B first, then multiply by C. Right: multiply B and C first, then multiply A by the result.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={mid} y="16" fontSize="12" fontWeight="600" fill="#06357A" letterSpacing=".04em">START</text>
          <MatrixGrid cx={aCx} cy={cy1} rows={m} cols={n} color={BLUE} />
          <MatrixName x={aCx} y={cy1 + 6}>A</MatrixName>
          <text x={aCx} y={size1}>m × n</text>
          <text x={aCx + (n * U) / 2 + gap / 2} y={cy1 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={bCx} cy={cy1} rows={n} cols={p} color={AMBER} />
          <MatrixName x={bCx} y={cy1 + 6}>B</MatrixName>
          <text x={bCx} y={size1}>n × p</text>
          <text x={bCx + (p * U) / 2 + gap / 2} y={cy1 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={cCx} cy={cy1} rows={p} cols={q} color={VIOLET} />
          <MatrixName x={cCx} y={cy1 + 6}>C</MatrixName>
          <text x={cCx} y={size1}>p × q</text>

          <Line x1={mid - 30} y1={y1a} x2={leftMid + 20} y2={y1b} />
          <text x={(mid - 30 + leftMid + 20) / 2 - 12} y={(y1a + y1b) / 2 - 2} textAnchor="end" fontWeight="600" fill={INK}>A and B first</text>
          <Line x1={mid + 30} y1={y1a} x2={rightMid - 20} y2={y1b} />
          <text x={(mid + 30 + rightMid - 20) / 2 + 12} y={(y1a + y1b) / 2 - 2} textAnchor="start" fontWeight="600" fill={INK}>B and C first</text>

          <MatrixGrid cx={abCx} cy={cy2} rows={m} cols={p} color={GRAY} />
          <MatrixName x={abCx} y={cy2 + 6} size={16}>AB</MatrixName>
          <text x={abCx} y={size2}>m × p</text>
          <text x={pad + p * U + gap / 2} y={cy2 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={c2Cx} cy={cy2} rows={p} cols={q} color={VIOLET} />
          <MatrixName x={c2Cx} y={cy2 + 6}>C</MatrixName>
          <text x={c2Cx} y={size2}>p × q</text>

          <MatrixGrid cx={a2Cx} cy={cy2} rows={m} cols={n} color={BLUE} />
          <MatrixName x={a2Cx} y={cy2 + 6}>A</MatrixName>
          <text x={a2Cx} y={size2}>m × n</text>
          <text x={a2Cx + (n * U) / 2 + gap / 2} y={cy2 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={bcCx} cy={cy2} rows={n} cols={q} color={GRAY} />
          <MatrixName x={bcCx} y={cy2 + 6} size={16}>BC</MatrixName>
          <text x={bcCx} y={size2}>n × q</text>

          <Line x1={leftMid + 20} y1={y2a} x2={mid - 34} y2={y2b} />
          <text x={(leftMid + 20 + mid - 34) / 2 - 12} y={(y2a + y2b) / 2 + 12} textAnchor="end" fontWeight="600" fill={INK}>multiply</text>
          <Line x1={rightMid - 20} y1={y2a} x2={mid + 34} y2={y2b} />
          <text x={(rightMid - 20 + mid + 34) / 2 + 12} y={(y2a + y2b) / 2 + 12} textAnchor="start" fontWeight="600" fill={INK}>multiply</text>

          <MatrixGrid cx={mid} cy={cy3} rows={m} cols={q} color={GREEN} strokeWidth={2} />
          <MatrixName x={mid + (q * U) / 2 + 14} y={cy3 - 4} size={17} anchor="start" halo={false}>(AB)C</MatrixName>
          <MatrixName x={mid + (q * U) / 2 + 14} y={cy3 + 18} size={17} anchor="start" halo={false}>= A(BC)</MatrixName>
          <text x={mid} y={size3}>m × q</text>
          <text x={mid} y={size3 + 20} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Join <i>A</i> and <i>B</i> first, or join <i>B</i> and <i>C</i> first. Both routes end at the same matrix. The order <i>A</i>, <i>B</i>, <i>C</i> never changes.
          <br />
          Drawn with <i>m</i> = {m}, <i>n</i> = {n}, <i>p</i> = {p}, <i>q</i> = {q}.
        </figcaption>
      )}
    </figure>
  );
};

export default AssociativeRoutes;
