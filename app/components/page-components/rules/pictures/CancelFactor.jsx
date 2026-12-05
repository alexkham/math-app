// CancelFactor.jsx
// Picture for the cancellation laws: an invertible factor on the same side of both products can be removed.
//   side 'left':   A · B = A · C   ->  multiply both sides on the left by A^-1  ->   B = C
//   side 'right':  B · A = C · A   ->  multiply both sides on the right by A^-1 ->   B = C
// In the second line the places where A stood are drawn as empty dashed boxes: A^-1 A = I leaves nothing there.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'CancelFactor', props: { side: 'left', n: 2, p: 3 } }
// Props: side      'left' | 'right'
//        n, p      sizes used for the drawing: A is n × n; B and C are n × p (left) or p × n (right)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, violet: VIOLET } = MATRIX_COLORS;

const CancelFactor = ({ side = 'left', n = 2, p = 3, caption = true }) => {
  const arrow = `cancel-arrow-${useId().replace(/:/g, '')}`;
  const left = side !== 'right';
  const aW = n * U;
  const aH = n * U;
  const bW = (left ? p : n) * U;
  const bH = (left ? n : p) * U;
  const tall = Math.max(aH, bH);
  const gap = 26;
  const eq = 40;
  const pad = 34;

  // One side of the equation: two boxes. Positions of the A box and of the other box.
  const pairW = aW + gap + bW;
  const firstW = left ? aW : bW;
  const sideAt = (x0) => ({
    a: left ? x0 + aW / 2 : x0 + bW + gap + aW / 2,
    m: left ? x0 + aW + gap + bW / 2 : x0 + bW / 2,
    dot: x0 + firstW + gap / 2,
  });
  const L = sideAt(pad);
  const R = sideAt(pad + pairW + eq);
  const eqX = pad + pairW + eq / 2;
  const W = pad + 2 * pairW + eq + pad;

  const cy1 = 20 + tall / 2;
  const downTop = cy1 + tall / 2 + 14;
  const downLen = 50;
  const cy2 = downTop + downLen + 16 + tall / 2;
  const H = cy2 + tall / 2 + 22;
  const mSize = left ? 'n × p' : 'p × n';

  const Empty = ({ cx }) => (
    <g>
      <rect x={cx - aW / 2} y={cy2 - aH / 2} width={aW} height={aH} rx="3" fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      <text x={cx} y={cy2 + 5} fontSize="12">gone</text>
    </g>
  );

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label={left
          ? 'A times B equals A times C. Multiplying both sides on the left by the inverse of A removes A, and B equals C.'
          : 'B times A equals C times A. Multiplying both sides on the right by the inverse of A removes A, and B equals C.'}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          {/* line 1 */}
          <MatrixGrid cx={L.a} cy={cy1} rows={n} cols={n} color={BLUE} mark="all" />
          <MatrixName x={L.a} y={cy1 + 6}>A</MatrixName>
          <text x={L.dot} y={cy1 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={L.m} cy={cy1} rows={left ? n : p} cols={left ? p : n} color={AMBER} />
          <MatrixName x={L.m} y={cy1 + 6}>B</MatrixName>
          <text x={eqX} y={cy1 + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={R.a} cy={cy1} rows={n} cols={n} color={BLUE} mark="all" />
          <MatrixName x={R.a} y={cy1 + 6}>A</MatrixName>
          <text x={R.dot} y={cy1 + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={R.m} cy={cy1} rows={left ? n : p} cols={left ? p : n} color={VIOLET} />
          <MatrixName x={R.m} y={cy1 + 6}>C</MatrixName>

          <line x1={eqX} y1={downTop} x2={eqX} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={eqX + 12} y={downTop + downLen / 2 - 3} textAnchor="start" fontWeight="600" fill={INK}>multiply both sides</text>
          <text x={eqX + 12} y={downTop + downLen / 2 + 14} textAnchor="start" fontWeight="600" fill={INK}>on the {left ? 'left' : 'right'} by A⁻¹</text>

          {/* line 2 */}
          <Empty cx={L.a} />
          <MatrixGrid cx={L.m} cy={cy2} rows={left ? n : p} cols={left ? p : n} color={AMBER} />
          <MatrixName x={L.m} y={cy2 + 6}>B</MatrixName>
          <text x={L.m} y={cy2 + bH / 2 + 18}>{mSize}</text>
          <text x={eqX} y={cy2 + 6} fontSize="18" fill={INK}>=</text>
          <Empty cx={R.a} />
          <MatrixGrid cx={R.m} cy={cy2} rows={left ? n : p} cols={left ? p : n} color={VIOLET} />
          <MatrixName x={R.m} y={cy2 + 6}>C</MatrixName>
          <text x={R.m} y={cy2 + bH / 2 + 18}>{mSize}</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          <i>A</i> stands on the {left ? 'left' : 'right'} of both products. <i>A</i><sup>−1</sup><i>A</i> = <i>I</i> removes it from both sides at once, and what is left is <i>B</i> = <i>C</i>.
        </figcaption>
      )}
    </figure>
  );
};

export default CancelFactor;
