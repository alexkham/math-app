// AreaScaling.jsx
// Picture for "the map x -> Ax multiplies areas by |det A|" (n = 2):
//   the unit square (area 1)  ->  the parallelogram spanned by the columns of A (area |det A|).
// Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'AreaScaling', props: { matrix: [[2, 1], [0, 1]] } }
// Props: matrix    the 2 × 2 matrix A (default [[2, 1], [0, 1]]; keep the entries between 0 and 2)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, green: GREEN } = MATRIX_COLORS;

const AreaScaling = ({ matrix = [[2, 1], [0, 1]], caption = true }) => {
  const arrow = `area-arrow-${useId().replace(/:/g, '')}`;
  const [[a, b], [c, d]] = matrix;
  const det = a * d - b * c;
  const S = 44; // one unit
  const base = 112;
  const ox1 = 70;
  const ox2 = 270;
  const W = 470;
  const H = 150;
  const P = (ox, x, y) => `${ox + x * S},${base - y * S}`;
  const square = [P(ox1, 0, 0), P(ox1, 1, 0), P(ox1, 1, 1), P(ox1, 0, 1)].join(' ');
  const image = [P(ox2, 0, 0), P(ox2, a, c), P(ox2, a + b, c + d), P(ox2, b, d)].join(' ');
  const mid2 = ox2 + ((a + b) * S) / 2;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.1), height: 'auto', margin: '0 auto' }}
        aria-label={`The unit square of area 1 is sent to a parallelogram of area ${Math.abs(det)}, the absolute value of the determinant.`}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <line x1={ox1 - 14} y1={base} x2={ox1 + 2 * S} y2={base} stroke={MUTED} strokeWidth=".8" />
          <line x1={ox1} y1={base + 10} x2={ox1} y2={base - 2 * S} stroke={MUTED} strokeWidth=".8" />
          <polygon points={square} fill={BLUE.fill} stroke={BLUE.stroke} strokeWidth="1.5" />
          <text x={ox1 + S / 2} y={base - S / 2 + 5} fill={INK}>1</text>
          <text x={ox1 + S / 2} y={base + 26}>unit square, area 1</text>

          <line x1={ox1 + 2 * S + 18} y1={base - S / 2} x2={ox2 - 26} y2={base - S / 2} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(ox1 + 2 * S + 18 + ox2 - 26) / 2} y={base - S / 2 - 10} fontWeight="600" fill={INK}>x ↦ Ax</text>

          <line x1={ox2 - 14} y1={base} x2={ox2 + (a + b) * S + 20} y2={base} stroke={MUTED} strokeWidth=".8" />
          <line x1={ox2} y1={base + 10} x2={ox2} y2={base - 2 * S} stroke={MUTED} strokeWidth=".8" />
          <polygon points={image} fill={GREEN.fill} stroke={GREEN.stroke} strokeWidth="1.5" />
          <text x={mid2} y={base - ((c + d) * S) / 2 + 5} fill={INK}>{Math.abs(det)}</text>
          <text x={mid2} y={base + 26}>area |det A| = {Math.abs(det)}</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          The sides of the parallelogram are the columns of A. Every other region is scaled by the same factor.
        </figcaption>
      )}
    </figure>
  );
};

export default AreaScaling;
