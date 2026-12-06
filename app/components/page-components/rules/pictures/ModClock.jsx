// ModClock.jsx
// A clock dial with n positions 0, 1, …, n − 1, driven by data: marked positions and counted steps around the dial.
// Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'ModClock', props: {
//       n: 12,                                                  // number of positions; 0 at the top
//       marks: [{ at: 9, label: 'start', color: 'blue' }],      // positions to mark (at is reduced mod n)
//       arcs: [{ from: 9, steps: 17, label: '+17', color: 'amber' }],   // steps clockwise (negative = back); each full turn is drawn one ring further in
//       labels: { 0: '12' },                                    // optional: other text for a position
//       caption: '…' } }
// color: 'blue' | 'amber' | 'green' | 'violet' | 'gray'.

import React, { useId } from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const mod = (a, n) => ((a % n) + n) % n;

const ModClock = ({ n = 12, marks = [], arcs = [], labels = {}, caption }) => {
  const uid = useId().replace(/:/g, '');
  const W = 400;  // room at the sides for the labels of marked positions
  const H = 300;
  const cx = W / 2;
  const cy = H / 2;
  const R = 104;
  const stroke = (c) => (MATRIX_COLORS[c] || MATRIX_COLORS.blue).stroke;
  const ang = (k) => (-90 + (360 * k) / n) * (Math.PI / 180);
  const at = (k, r) => [+(cx + r * Math.cos(ang(k))).toFixed(2), +(cy + r * Math.sin(ang(k))).toFixed(2)];  // rounded: same numbers on server and client
  const arcPath = (from, steps, ring) => {
    const turns = Math.max(1, Math.abs(steps) / n);
    const N = Math.max(24, Math.ceil(Math.abs(steps) * 8));
    let d = '';
    for (let i = 0; i <= N; i++) {
      const t = (steps * i) / N;
      const r = R - 16 - ring * 10 - (Math.abs(t) / n) * (turns > 1 ? 12 : 0);
      const [x, y] = at(from + t, r);
      d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };
  const arcLabel = (from, steps, ring) => {
    const [x, y] = at(from + steps / 2, R - 46 - ring * 10);
    return [x, y];
  };
  const fontSize = n > 16 ? 10 : 13;
  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: 400, height: 'auto', margin: '0 auto' }}
        aria-label={caption || `A clock with ${n} positions.`}>
        <defs>
          {arcs.map((a, i) => (
            <marker key={`m${i}`} id={`mc-${uid}-${i}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={stroke(a.color || 'amber')} />
            </marker>
          ))}
        </defs>
        <g fontFamily="inherit" fill={MUTED}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={MUTED} strokeWidth="1.2" opacity=".7" />
          {Array.from({ length: n }, (_, k) => {
            const [x1, y1] = at(k, R - 5);
            const [x2, y2] = at(k, R + 5);
            const [tx, ty] = at(k, R + 20);
            return (
              <g key={`k${k}`}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth="1.2" />
                <text x={tx} y={ty + fontSize * 0.35} textAnchor="middle" fontSize={fontSize} fill={INK}>{labels[k] !== undefined ? labels[k] : k}</text>
              </g>
            );
          })}
          {arcs.map((a, i) => (
            <g key={`a${i}`}>
              <path d={arcPath(a.from, a.steps, a.ring || 0)} fill="none" stroke={stroke(a.color || 'amber')} strokeWidth="2.4"
                markerEnd={`url(#mc-${uid}-${i})`} />
              {a.label && (() => {
                const [lx, ly] = arcLabel(a.from, a.steps, a.ring || 0);
                return <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill={stroke(a.color || 'amber')}
                  stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{a.label}</text>;
              })()}
            </g>
          ))}
          {marks.map((m, i) => {
            const [x, y] = at(mod(m.at, n), R);
            const [lx, ly] = at(mod(m.at, n), R + 34);
            const side = Math.abs(lx - cx) < 12 ? 'middle' : (lx > cx ? 'start' : 'end');
            return (
              <g key={`p${i}`}>
                <circle cx={x} cy={y} r="6" fill={stroke(m.color || 'blue')} stroke="#fff" strokeWidth="1.5" />
                {m.label && <text x={lx} y={ly + 4} textAnchor={side} fontSize="12" fontWeight="600" fill={stroke(m.color || 'blue')}
                  stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{m.label}</text>}
              </g>
            );
          })}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default ModClock;
