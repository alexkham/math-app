// NumberLine.jsx
// A piece of the integer number line, driven by data: the multiples of n stand out, marked points, and brackets over stretches.
// Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'NumberLine', props: {
//       range: [-2, 20],                                       // first and last integer shown
//       n: 5,                                                  // optional: multiples of n get a tall tick and a label
//       labels: 'multiples',                                   // 'multiples' (default when n is set) | 'all' | 'none'
//       points: [{ at: 17, label: 'a = 17', color: 'blue' }],
//       spans: [{ from: 15, to: 17, label: 'r = 2', color: 'amber' }],   // drawn above the line; below: true puts it under
//       caption: '…' } }
// color: 'blue' | 'amber' | 'green' | 'violet' | 'gray'.

import React from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const NumberLine = ({ range = [0, 10], n, labels, points = [], spans = [], caption }) => {
  const [lo, hi] = range;
  const W = 420;
  const pad = 18;
  const above = spans.filter((s) => !s.below);
  const below = spans.filter((s) => s.below);
  const top = 26 + above.length * 26;
  const lineY = top + (above.length ? 30 : 12);  // room between the brackets and the point labels
  const H = lineY + 34 + below.length * 26;
  const X = (v) => +(pad + ((v - lo) / Math.max(1, hi - lo)) * (W - 2 * pad)).toFixed(2);  // rounded: same numbers on server and client
  const stroke = (c) => (MATRIX_COLORS[c] || MATRIX_COLORS.blue).stroke;
  const mode = labels || (n ? 'multiples' : 'all');
  const isMult = (k) => n && ((k % n) + n) % n === 0;
  const ticks = [];
  for (let k = lo; k <= hi; k++) ticks.push(k);
  const fs = hi - lo > 30 ? 10 : 12;
  const bracket = (s, i, y, dir) => {
    const x1 = X(s.from);
    const x2 = X(s.to);
    const c = stroke(s.color || 'amber');
    return (
      <g key={`s${dir}${i}`}>
        <path d={`M${x1} ${y + 6 * dir} L${x1} ${y} L${x2} ${y} L${x2} ${y + 6 * dir}`} fill="none" stroke={c} strokeWidth="2" />
        {s.label && <text x={(x1 + x2) / 2} y={dir > 0 ? y - 6 : y + 16} textAnchor="middle" fontSize="13" fontWeight="600" fill={c}
          stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{s.label}</text>}
      </g>
    );
  };
  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: 460, height: 'auto', margin: '0 auto' }}
        aria-label={caption || 'A number line.'}>
        <g fontFamily="inherit" fill={MUTED}>
          <line x1={pad - 10} y1={lineY} x2={W - pad + 10} y2={lineY} stroke={MUTED} strokeWidth="1.2" />
          {ticks.map((k) => {
            const tall = isMult(k);
            const show = mode === 'all' || (mode === 'multiples' && tall);
            return (
              <g key={`t${k}`}>
                <line x1={X(k)} y1={lineY - (tall ? 8 : 4)} x2={X(k)} y2={lineY + (tall ? 8 : 4)} stroke={tall ? INK : MUTED} strokeWidth={tall ? 1.6 : 1} />
                {show && <text x={X(k)} y={lineY + 22} textAnchor="middle" fontSize={fs} fill={tall ? INK : MUTED} fontWeight={tall ? 600 : 400}>{k}</text>}
              </g>
            );
          })}
          {above.map((s, i) => bracket(s, i, top - i * 26, 1))}
          {below.map((s, i) => bracket(s, i, lineY + 34 + i * 26, -1))}
          {points.map((p, i) => (
            <g key={`p${i}`}>
              <circle cx={X(p.at)} cy={lineY} r="5" fill={stroke(p.color || 'blue')} stroke="#fff" strokeWidth="1.5" />
              {p.label && <text x={X(p.at)} y={p.below ? lineY + 22 + (mode === 'none' ? 0 : 14) : lineY - 12} textAnchor="middle" fontSize="12" fontWeight="600"
                fill={stroke(p.color || 'blue')} stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{p.label}</text>}
            </g>
          ))}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default NumberLine;
