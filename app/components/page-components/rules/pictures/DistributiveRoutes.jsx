// DistributiveRoutes.jsx
// Picture for the distributive laws: two routes from the same three matrices to the same matrix.
//   side 'right':  (A + B) · C    left route: add first -> (A+B) · C     right route: multiply each -> AC + BC
//   side 'left':   C · (A + B)    left route: add first -> C · (A+B)     right route: multiply each -> CA + CB
// C stays on its side in every product. A is blue, B amber, C violet; a sum or a product is gray; the result green.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'DistributiveRoutes', props: { side: 'right', m: 2, n: 3, p: 2 } }
// Props: side      'right' (C on the right: C is n × p) | 'left' (C on the left: C is p × m)
//        m, n, p   sizes used for the drawing: A and B are m × n (defaults 2, 3, 2)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, violet: VIOLET, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const DistributiveRoutes = ({ side = 'right', m = 2, n = 3, p = 2, caption = true }) => {
  const arrow = `distr-arrow-${useId().replace(/:/g, '')}`;
  const right = side !== 'left';
  const gap = 28;
  const pad = 30;
  const between = 64;

  // Shapes [rows, cols].
  const AB = [m, n]; // A, B and A + B
  const C = right ? [n, p] : [p, m];
  const PR = right ? [m, p] : [p, n]; // every product, and the result
  const w = (s) => s[1] * U;
  const h = (s) => s[0] * U;
  const abSize = 'm × n';
  const cSize = right ? 'n × p' : 'p × m';
  const prSize = right ? 'm × p' : 'p × n';

  // Row 2: left pair (sum and C), right pair (two products).
  const leftW = w(AB) + gap + w(C);
  const rightW = 2 * w(PR) + gap;
  // Row 1: ( A + B ) and C, with brackets.
  const br = 10; // bracket width
  const topW = br + w(AB) + gap + w(AB) + br + gap + w(C);
  const W = Math.max(pad + leftW + between + rightW + pad, topW + 2 * pad);
  const mid = W / 2;
  const rowLeft = (W - (leftW + between + rightW)) / 2;

  const tall1 = Math.max(h(AB), h(C));
  const cy1 = 30 + tall1 / 2;
  const size1 = cy1 + tall1 / 2 + 18;
  const slope = 56;
  const tall2 = Math.max(h(AB), h(C), h(PR));
  const cy2 = size1 + 12 + slope + 12 + tall2 / 2;
  const size2 = cy2 + tall2 / 2 + 18;
  const cy3 = size2 + 12 + slope + 12 + h(PR) / 2;
  const size3 = cy3 + h(PR) / 2 + 18;
  const H = size3 + 28;

  // Row 1 positions, left to right, in reading order.
  const t0 = mid - topW / 2;
  let sumLeft; // left edge of "( A + B )"
  let cCx1;
  if (right) { sumLeft = t0; cCx1 = t0 + br + w(AB) + gap + w(AB) + br + gap + w(C) / 2; } else { cCx1 = t0 + w(C) / 2; sumLeft = t0 + w(C) + gap; }
  const a1 = sumLeft + br + w(AB) / 2;
  const b1 = a1 + w(AB) / 2 + gap + w(AB) / 2;
  const sumRight = b1 + w(AB) / 2 + br;
  const dot1 = right ? sumRight + gap / 2 : sumLeft - gap / 2;

  // Row 2 positions.
  const sumCx = right ? rowLeft + w(AB) / 2 : rowLeft + w(C) + gap + w(AB) / 2;
  const cCx2 = right ? rowLeft + w(AB) + gap + w(C) / 2 : rowLeft + w(C) / 2;
  const dot2 = right ? rowLeft + w(AB) + gap / 2 : rowLeft + w(C) + gap / 2;
  const leftMid = rowLeft + leftW / 2;
  const pr1 = rowLeft + leftW + between + w(PR) / 2;
  const pr2 = pr1 + w(PR) / 2 + gap + w(PR) / 2;
  const rightMid = rowLeft + leftW + between + rightW / 2;

  const y1a = size1 + 12;
  const y1b = y1a + slope;
  const y2a = size2 + 12;
  const y2b = y2a + slope;
  const Line = (props) => <line stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} {...props} />;
  const bracket = (x, dir) => `M ${x + dir * 6} ${cy1 - h(AB) / 2 - 4} Q ${x - dir * 2} ${cy1} ${x + dir * 6} ${cy1 + h(AB) / 2 + 4}`;
  const name = (x) => (right ? `${x}C` : `C${x}`);

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={right
          ? 'Two routes to the same matrix. Left: add A and B, then multiply the sum by C on the right. Right: multiply A by C and B by C, then add.'
          : 'Two routes to the same matrix. Left: add A and B, then multiply the sum by C on the left. Right: multiply C by A and C by B, then add.'}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={mid} y="16" fontSize="12" fontWeight="600" fill="#06357A" letterSpacing=".04em">START</text>
          <path d={bracket(sumLeft, 1)} fill="none" stroke={INK} strokeWidth="1.4" />
          <path d={bracket(sumRight, -1)} fill="none" stroke={INK} strokeWidth="1.4" />
          <MatrixGrid cx={a1} cy={cy1} rows={AB[0]} cols={AB[1]} color={BLUE} />
          <MatrixName x={a1} y={cy1 + 6}>A</MatrixName>
          <text x={a1} y={size1}>{abSize}</text>
          <text x={(a1 + b1) / 2} y={cy1 + 6} fontSize="18" fill={INK}>+</text>
          <MatrixGrid cx={b1} cy={cy1} rows={AB[0]} cols={AB[1]} color={AMBER} />
          <MatrixName x={b1} y={cy1 + 6}>B</MatrixName>
          <text x={b1} y={size1}>{abSize}</text>
          <text x={dot1} y={cy1 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={cCx1} cy={cy1} rows={C[0]} cols={C[1]} color={VIOLET} />
          <MatrixName x={cCx1} y={cy1 + 6}>C</MatrixName>
          <text x={cCx1} y={size1}>{cSize}</text>

          <Line x1={mid - 30} y1={y1a} x2={leftMid + 16} y2={y1b} />
          <text x={(mid - 30 + leftMid + 16) / 2 - 12} y={(y1a + y1b) / 2 - 2} textAnchor="end" fontWeight="600" fill={INK}>add first</text>
          <Line x1={mid + 30} y1={y1a} x2={rightMid - 16} y2={y1b} />
          <text x={(mid + 30 + rightMid - 16) / 2 + 12} y={(y1a + y1b) / 2 - 2} textAnchor="start" fontWeight="600" fill={INK}>multiply each</text>

          <MatrixGrid cx={sumCx} cy={cy2} rows={AB[0]} cols={AB[1]} color={GRAY} />
          <MatrixName x={sumCx} y={cy2 + 6} size={16}>A + B</MatrixName>
          <text x={sumCx} y={size2}>{abSize}</text>
          <text x={dot2} y={cy2 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={cCx2} cy={cy2} rows={C[0]} cols={C[1]} color={VIOLET} />
          <MatrixName x={cCx2} y={cy2 + 6}>C</MatrixName>
          <text x={cCx2} y={size2}>{cSize}</text>

          <MatrixGrid cx={pr1} cy={cy2} rows={PR[0]} cols={PR[1]} color={GRAY} />
          <MatrixName x={pr1} y={cy2 + 6} size={16}>{name('A')}</MatrixName>
          <text x={pr1} y={size2}>{prSize}</text>
          <text x={(pr1 + pr2) / 2} y={cy2 + 6} fontSize="18" fill={INK}>+</text>
          <MatrixGrid cx={pr2} cy={cy2} rows={PR[0]} cols={PR[1]} color={GRAY} />
          <MatrixName x={pr2} y={cy2 + 6} size={16}>{name('B')}</MatrixName>
          <text x={pr2} y={size2}>{prSize}</text>

          <Line x1={leftMid + 16} y1={y2a} x2={mid - w(PR) / 2 - 8} y2={y2b} />
          <text x={(leftMid + 16 + mid - w(PR) / 2 - 8) / 2 - 12} y={(y2a + y2b) / 2 + 12} textAnchor="end" fontWeight="600" fill={INK}>multiply</text>
          <Line x1={rightMid - 16} y1={y2a} x2={mid + w(PR) / 2 + 8} y2={y2b} />
          <text x={(rightMid - 16 + mid + w(PR) / 2 + 8) / 2 + 12} y={(y2a + y2b) / 2 + 12} textAnchor="start" fontWeight="600" fill={INK}>add</text>

          <MatrixGrid cx={mid} cy={cy3} rows={PR[0]} cols={PR[1]} color={GREEN} strokeWidth={2} />
          <MatrixName x={mid + w(PR) / 2 + 14} y={cy3 - 4} size={17} anchor="start" halo={false}>{right ? '(A + B)C' : 'C(A + B)'}</MatrixName>
          <MatrixName x={mid + w(PR) / 2 + 14} y={cy3 + 18} size={17} anchor="start" halo={false}>{right ? '= AC + BC' : '= CA + CB'}</MatrixName>
          <text x={mid} y={size3}>{prSize}</text>
          <text x={mid} y={size3 + 20} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Add first and multiply once, or multiply twice and add. Both routes end at the same matrix. <i>C</i> stays on the {right ? 'right' : 'left'} in every product.
        </figcaption>
      )}
    </figure>
  );
};

export default DistributiveRoutes;
