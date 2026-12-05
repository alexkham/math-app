// RowOperationRoutes.jsx
// Picture for "a row operation on A is the same as multiplying A on the left by E":
//   line 1: the operation done on A directly          A  -> row operation ->  the changed A
//   line 2: the same operation done once on I         I  -> same operation -> E
//   line 3: E times A gives the same changed matrix   E · A = EA
// The row that changes is marked: it is the row where E differs from I, and the row where EA differs from A.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'RowOperationRoutes', props: { m: 3, n: 4, row: 2 } }
// Props: m, n      sizes used for the drawing: A is m × n, so I and E are m × m (defaults 3, 4)
//        row       index of the row the operation changes, counted from 0 (default: the last row)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, gray: GRAY, green: GREEN, amber: AMBER } = MATRIX_COLORS;

const RowOperationRoutes = ({ m = 3, n = 4, row, caption = true }) => {
  const arrow = `rowop-arrow-${useId().replace(/:/g, '')}`;
  const r = Number.isInteger(row) ? row : m - 1;
  const pad = 30;
  const h = m * U;
  const title = 16; // title line height above each row of boxes
  const sizeGap = 18;
  const lineH = title + 14 + h + sizeGap + 26;
  const cyOf = (k) => 4 + k * lineH + title + 14 + h / 2;
  const titleY = (k) => 4 + k * lineH + title;
  const arrowLen = 124;
  const gap = 30;

  const aW = n * U;
  const iW = m * U;
  // line 1: A -> changed A
  const l1 = { a: pad + aW / 2, from: pad + aW + 16, to: pad + aW + 16 + arrowLen };
  l1.res = l1.to + 16 + aW / 2;
  // line 2: I -> E
  const l2 = { i: pad + iW / 2, from: pad + iW + 16, to: pad + iW + 16 + arrowLen };
  l2.e = l2.to + 16 + iW / 2;
  // line 3: E · A = EA
  const l3 = { e: pad + iW / 2, dot: pad + iW + gap / 2, a: pad + iW + gap + aW / 2, eq: pad + iW + gap + aW + gap / 2 };
  l3.res = pad + iW + gap + aW + gap + aW / 2;

  const W = Math.max(l1.res, l3.res) + aW / 2 + pad;
  const H = 4 + 3 * lineH + 4;
  const rowLabelY = (k) => cyOf(k) - h / 2 + r * U + U / 2 + 4;

  const Arrow = ({ k, from, to, label }) => (
    <g>
      <line x1={from} y1={cyOf(k)} x2={to} y2={cyOf(k)} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
      <text x={(from + to) / 2} y={cyOf(k) - 10} fontWeight="600" fill={INK}>{label}</text>
    </g>
  );
  const Size = ({ x, k, children }) => <text x={x} y={cyOf(k) + h / 2 + sizeGap}>{children}</text>;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Three lines. A row operation changes one row of A. The same operation on the identity gives E. E times A is the same changed matrix.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={pad} y={titleY(0)} textAnchor="start" fontWeight="600" fill={INK}>1. The row operation, done on A</text>
          <MatrixGrid cx={l1.a} cy={cyOf(0)} rows={m} cols={n} color={BLUE} mark="row" index={r} />
          <MatrixName x={l1.a} y={cyOf(0) + 6 - (r === Math.floor(m / 2) ? U : 0)}>A</MatrixName>
          <Size x={l1.a} k={0}>m × n</Size>
          <Arrow k={0} from={l1.from} to={l1.to} label="row operation" />
          <MatrixGrid cx={l1.res} cy={cyOf(0)} rows={m} cols={n} color={GREEN} mark="row" index={r} strokeWidth={2} />
          <MatrixName x={l1.res} y={cyOf(0) + 6 - (r === Math.floor(m / 2) ? U : 0)} size={16}>φ(A)</MatrixName>
          <Size x={l1.res} k={0}>m × n</Size>

          <text x={pad} y={titleY(1)} textAnchor="start" fontWeight="600" fill={INK}>2. The same operation, done once on I</text>
          <MatrixGrid cx={l2.i} cy={cyOf(1)} rows={m} cols={m} color={GRAY} mark="diag" />
          <MatrixName x={l2.i} y={cyOf(1) + 6}>I</MatrixName>
          <Size x={l2.i} k={1}>m × m</Size>
          <Arrow k={1} from={l2.from} to={l2.to} label="same operation" />
          <MatrixGrid cx={l2.e} cy={cyOf(1)} rows={m} cols={m} color={AMBER} mark={['diag', 'row']} index={r} />
          <MatrixName x={l2.e} y={cyOf(1) + 6 - (r === Math.floor(m / 2) ? U : 0)}>E</MatrixName>
          <Size x={l2.e} k={1}>m × m</Size>

          <text x={pad} y={titleY(2)} textAnchor="start" fontWeight="600" fill={INK}>3. Multiply A by E on the left</text>
          <MatrixGrid cx={l3.e} cy={cyOf(2)} rows={m} cols={m} color={AMBER} mark={['diag', 'row']} index={r} />
          <MatrixName x={l3.e} y={cyOf(2) + 6 - (r === Math.floor(m / 2) ? U : 0)}>E</MatrixName>
          <Size x={l3.e} k={2}>m × m</Size>
          <text x={l3.dot} y={cyOf(2) + 6} fontSize="18" fill={INK}>·</text>
          <MatrixGrid cx={l3.a} cy={cyOf(2)} rows={m} cols={n} color={BLUE} mark="row" index={r} />
          <MatrixName x={l3.a} y={cyOf(2) + 6 - (r === Math.floor(m / 2) ? U : 0)}>A</MatrixName>
          <Size x={l3.a} k={2}>m × n</Size>
          <text x={l3.eq} y={cyOf(2) + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={l3.res} cy={cyOf(2)} rows={m} cols={n} color={GREEN} mark="row" index={r} strokeWidth={2} />
          <MatrixName x={l3.res} y={cyOf(2) + 6 - (r === Math.floor(m / 2) ? U : 0)} size={16}>EA</MatrixName>
          <Size x={l3.res} k={2}>m × n</Size>
          <text x={l3.res} y={cyOf(2) + h / 2 + sizeGap + 18} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME AS LINE 1</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          The dark row is the row the operation changes. It is the only row where <i>E</i> differs from <i>I</i>, and the only row where <i>EA</i> differs from <i>A</i>.
        </figcaption>
      )}
    </figure>
  );
};

export default RowOperationRoutes;
