// UndoOrder.jsx
// Picture for "(AB)^-1 = B^-1 A^-1": what was done last is undone first.
//   doing:    x  -> apply B ->  Bx  -> apply A ->  ABx
//   undoing:  ABx -> undo A (A^-1) -> Bx -> undo B (B^-1) -> x
// B is amber and A is blue in both directions, so the reversed order is visible.
// Vectors are drawn as one-column boxes in the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'UndoOrder', props: { n: 3 } }
// Props: n         length of the vectors in the drawing (default 3)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const It = ({ children, fill, size = 16 }) => <tspan fontFamily={SERIF} fontStyle="italic" fontSize={size} {...(fill ? { fill } : {})}>{children}</tspan>;
const Inv = () => <tspan fontFamily={SERIF} fontSize="11" dy="-6">−1</tspan>;

const UndoOrder = ({ n = 3, caption = true }) => {
  const id = useId().replace(/:/g, '');
  const h = n * U;
  const pad = 46;
  const step = 170; // distance between two vectors
  const xs = [pad, pad + step, pad + 2 * step];
  const W = xs[2] + pad;
  const top = 58;
  const cy = top + h / 2;
  const up = cy - 16; // level of the "doing" arrows
  const down = cy + 16; // level of the "undoing" arrows
  const nameY = top + h + 22;
  const H = nameY + 46;
  const edge = U / 2 + 12;

  const Marker = ({ color, name }) => (
    <marker id={`${id}-${name}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill={color} />
    </marker>
  );
  const Arrow = ({ from, to, y, color, name }) => (
    <line x1={from} y1={y} x2={to} y2={y} stroke={color} strokeWidth="1.8" markerEnd={`url(#${id}-${name})`} />
  );
  const mid = (i) => (xs[i] + xs[i + 1]) / 2;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="A vector x is sent by B to Bx, and then by A to ABx. To come back, A is undone first and B is undone second.">
        <defs>
          <Marker color={AMBER.stroke} name="b" />
          <Marker color={BLUE.stroke} name="a" />
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={pad - 30} y="18" textAnchor="start" fontWeight="600" fill={INK}>Doing: first <It fill={AMBER.stroke}>B</It>, then <It fill={BLUE.stroke}>A</It></text>

          <MatrixGrid cx={xs[0]} cy={cy} rows={n} cols={1} color={GRAY} />
          <MatrixGrid cx={xs[1]} cy={cy} rows={n} cols={1} color={GRAY} />
          <MatrixGrid cx={xs[2]} cy={cy} rows={n} cols={1} color={GREEN} strokeWidth={2} />
          <text x={xs[0]} y={nameY} fill={INK}><It>x</It></text>
          <text x={xs[1]} y={nameY} fill={INK}><It>Bx</It></text>
          <text x={xs[2]} y={nameY} fill={INK}><It>ABx</It></text>

          <Arrow from={xs[0] + edge} to={xs[1] - edge} y={up} color={AMBER.stroke} name="b" />
          <text x={mid(0)} y={up - 9} fontWeight="600" fill={INK}>1. apply <It fill={AMBER.stroke}>B</It></text>
          <Arrow from={xs[1] + edge} to={xs[2] - edge} y={up} color={BLUE.stroke} name="a" />
          <text x={mid(1)} y={up - 9} fontWeight="600" fill={INK}>2. apply <It fill={BLUE.stroke}>A</It></text>

          <Arrow from={xs[2] - edge} to={xs[1] + edge} y={down} color={BLUE.stroke} name="a" />
          <text x={mid(1)} y={down + 20} fontWeight="600" fill={INK}>1. undo <It fill={BLUE.stroke}>A</It>: <It fill={BLUE.stroke}>A</It><Inv /></text>
          <Arrow from={xs[1] - edge} to={xs[0] + edge} y={down} color={AMBER.stroke} name="b" />
          <text x={mid(0)} y={down + 20} fontWeight="600" fill={INK}>2. undo <It fill={AMBER.stroke}>B</It>: <It fill={AMBER.stroke}>B</It><Inv /></text>

          <text x={pad - 30} y={H - 8} textAnchor="start" fontWeight="600" fill={INK}>Undoing: first <It fill={BLUE.stroke}>A</It>, then <It fill={AMBER.stroke}>B</It></text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          The matrix applied last is the one undone first. In <i>B</i><sup>−1</sup><i>A</i><sup>−1</sup> the factor on the right, <i>A</i><sup>−1</sup>, acts first.
        </figcaption>
      )}
    </figure>
  );
};

export default UndoOrder;
