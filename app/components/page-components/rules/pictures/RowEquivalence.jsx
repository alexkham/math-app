// RowEquivalence.jsx
// Picture for "B is row equivalent to A exactly when B = CA for an invertible C":
//   line 1: a chain of row operations takes A to B          A -> E1 -> E2 -> E3 -> B
//   line 2: the same chain, packed into one matrix C        C · A = B,   C = E3 E2 E1
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'RowEquivalence', props: { m: 3, n: 4, steps: 3 } }
// Props: m, n      sizes used for the drawing: A and B are m × n, so C is m × m (defaults 3, 4)
//        steps     number of row operations in the chain (default 3, at most 4)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, violet: VIOLET, green: GREEN } = MATRIX_COLORS;
const SUBS = ['₁', '₂', '₃', '₄'];
const It = ({ children, size = 15 }) => <tspan fontFamily={SERIF} fontStyle="italic" fontSize={size}>{children}</tspan>;

const RowEquivalence = ({ m = 3, n = 4, steps = 3, caption = true }) => {
  const arrow = `roweq-arrow-${useId().replace(/:/g, '')}`;
  const k = Math.max(1, Math.min(4, steps));
  const pad = 30;
  const aw = n * U;
  const h = m * U;
  const cw = m * U;
  const gap = 30;
  const seg = 50; // one arrow of the chain
  const segGap = 8;

  const title1 = 18;
  const cy1 = title1 + 16 + h / 2;
  const chainFrom = pad + aw + 12;
  const chainTo = chainFrom + k * seg + (k - 1) * segGap;
  const b1 = chainTo + 14 + aw / 2;
  const size1 = cy1 + h / 2 + 18;

  const title2 = size1 + 36;
  const cy2 = title2 + 16 + h / 2;
  const cCx = pad + cw / 2;
  const a2 = pad + cw + gap + aw / 2;
  const b2 = pad + cw + gap + aw + gap + aw / 2;
  const size2 = cy2 + h / 2 + 18;
  const W = Math.max(b1 + aw / 2, b2 + aw / 2) + pad;
  const H = size2 + 30;

  const product = Array.from({ length: k }, (_, i) => `E${SUBS[k - 1 - i]}`).join('');

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="A chain of row operations takes A to B. The same chain is one invertible matrix C, and C times A equals B.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={pad} y={title1} textAnchor="start" fontWeight="600" fill={INK}>A chain of row operations</text>
          <MatrixGrid cx={pad + aw / 2} cy={cy1} rows={m} cols={n} color={BLUE} />
          <MatrixName x={pad + aw / 2} y={cy1 + 6}>A</MatrixName>
          <text x={pad + aw / 2} y={size1}>m × n</text>
          {Array.from({ length: k }, (_, i) => {
            const x = chainFrom + i * (seg + segGap);
            return (
              <g key={i}>
                <line x1={x} y1={cy1} x2={x + seg} y2={cy1} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
                <text x={x + seg / 2} y={cy1 - 10} fontWeight="600" fill={INK}><It>E{SUBS[i]}</It></text>
              </g>
            );
          })}
          <MatrixGrid cx={b1} cy={cy1} rows={m} cols={n} color={GREEN} strokeWidth={2} />
          <MatrixName x={b1} y={cy1 + 6}>B</MatrixName>
          <text x={b1} y={size1}>m × n</text>

          <text x={pad} y={title2} textAnchor="start" fontWeight="600" fill={INK}>The same chain, as one multiplication</text>
          <MatrixGrid cx={cCx} cy={cy2} rows={m} cols={m} color={VIOLET} />
          <MatrixName x={cCx} y={cy2 + 6}>C</MatrixName>
          <text x={cCx} y={size2}>m × m</text>
          <text x={cCx} y={size2 + 18} fontWeight="600" fill={INK}><It>C</It> = <It>{product}</It></text>
          <text x={pad + cw + gap / 2} y={cy2 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={a2} cy={cy2} rows={m} cols={n} color={BLUE} />
          <MatrixName x={a2} y={cy2 + 6}>A</MatrixName>
          <text x={a2} y={size2}>m × n</text>
          <text x={pad + cw + gap + aw + gap / 2} y={cy2 + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={b2} cy={cy2} rows={m} cols={n} color={GREEN} strokeWidth={2} />
          <MatrixName x={b2} y={cy2 + 6}>B</MatrixName>
          <text x={b2} y={size2}>m × n</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Each row operation is one elementary matrix. Their product <i>C</i> does the whole chain at once. <i>C</i> is invertible, because every step can be undone.
        </figcaption>
      )}
    </figure>
  );
};

export default RowEquivalence;
