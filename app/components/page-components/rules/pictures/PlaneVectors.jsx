// PlaneVectors.jsx
// A small drawing in the plane, driven by data: arrows (vectors), full lines, dashed segments and points.
// Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'PlaneVectors', props: {
//       vectors: [{ to: [3, 1], label: 'a', color: 'blue' }, { from: [0, 2], to: [2, 3], label: 'b', color: 'amber' }],
//       lines:   [{ through: [0, 0], dir: [2, 1], label: 'ℝa' }],
//       dashed:  [[[3, 1], [4, 3]]],
//       points:  [{ at: [2, 1], label: '(2, 1)' }],
//       caption: '…' } }
// Coordinates are ordinary plane coordinates (y upwards). The frame is fitted to the data.
// color: 'blue' | 'amber' | 'green' | 'violet' | 'gray'.

import React, { useId } from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF as SERIF } from './patterns/MatrixGrid';

const PlaneVectors = ({ vectors = [], lines = [], dashed = [], points = [], axes = true, caption }) => {
  const uid = useId().replace(/:/g, '');
  const pts = [[0, 0]];
  vectors.forEach((v) => { pts.push(v.from || [0, 0], v.to); });
  dashed.forEach(([p, q]) => { pts.push(p, q); });
  points.forEach((p) => pts.push(p.at));
  lines.forEach((l) => pts.push(l.through));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 0.9;
  const x0 = Math.min(...xs) - pad;
  const x1 = Math.max(...xs) + pad;
  const y0 = Math.min(...ys) - pad;
  const y1 = Math.max(...ys) + pad;
  const S = Math.min(48, 380 / (x1 - x0));
  const W = (x1 - x0) * S;
  const H = (y1 - y0) * S;
  const X = (x) => (x - x0) * S;
  const Y = (y) => (y1 - y) * S;
  const stroke = (c) => (MATRIX_COLORS[c] || MATRIX_COLORS.blue).stroke;

  // a full line, clipped to the frame
  const lineEnds = ({ through: [px, py], dir: [dx, dy] }) => {
    const ts = [];
    if (dx) ts.push((x0 - px) / dx, (x1 - px) / dx);
    if (dy) ts.push((y0 - py) / dy, (y1 - py) / dy);
    const inside = ts.filter((t) => {
      const x = px + t * dx;
      const y = py + t * dy;
      return x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9;
    }).sort((a, b) => a - b);
    const a = inside[0];
    const b = inside[inside.length - 1];
    return [[px + a * dx, py + a * dy], [px + b * dx, py + b * dy]];
  };

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.1), height: 'auto', margin: '0 auto' }}
        aria-label={caption || 'A drawing of vectors in the plane.'}>
        <defs>
          {['blue', 'amber', 'green', 'violet', 'gray'].map((c) => (
            <marker key={c} id={`pv-${uid}-${c}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={stroke(c)} />
            </marker>
          ))}
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED}>
          {axes && (
            <>
              <line x1={0} y1={Y(0)} x2={W} y2={Y(0)} stroke={MUTED} strokeWidth=".7" opacity=".6" />
              <line x1={X(0)} y1={0} x2={X(0)} y2={H} stroke={MUTED} strokeWidth=".7" opacity=".6" />
            </>
          )}
          {lines.map((l, i) => {
            const [[ax, ay], [bx, by]] = lineEnds(l);
            return (
              <g key={`l${i}`}>
                <line x1={X(ax)} y1={Y(ay)} x2={X(bx)} y2={Y(by)} stroke={stroke(l.color || 'gray')} strokeWidth="1.6" />
                {l.label && <text x={X(bx) - 8} y={Y(by) + (by >= y1 - 0.01 ? 16 : -8)} textAnchor="end" fill={INK} fontWeight="600">{l.label}</text>}
              </g>
            );
          })}
          {dashed.map(([p, q], i) => (
            <line key={`d${i}`} x1={X(p[0])} y1={Y(p[1])} x2={X(q[0])} y2={Y(q[1])} stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />
          ))}
          {vectors.map((v, i) => {
            const f = v.from || [0, 0];
            const c = v.color || 'blue';
            const mx = (f[0] + v.to[0]) / 2;
            const my = (f[1] + v.to[1]) / 2;
            return (
              <g key={`v${i}`}>
                <line x1={X(f[0])} y1={Y(f[1])} x2={X(v.to[0])} y2={Y(v.to[1])} stroke={stroke(c)} strokeWidth="2.2" markerEnd={`url(#pv-${uid}-${c})`} />
                {v.label && (
                  <text x={X(mx) + (v.dx || 0)} y={Y(my) + (v.dy === undefined ? -8 : v.dy)} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="16" fill={INK}
                    stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{v.label}</text>
                )}
              </g>
            );
          })}
          {points.map((p, i) => (
            <g key={`p${i}`}>
              <circle cx={X(p.at[0])} cy={Y(p.at[1])} r="4.5" fill={stroke(p.color || 'green')} />
              {p.label && <text x={X(p.at[0]) + 9} y={Y(p.at[1]) - 8} fill={INK} fontWeight="600">{p.label}</text>}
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

export default PlaneVectors;
