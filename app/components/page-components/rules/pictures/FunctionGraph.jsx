// FunctionGraph.jsx
// Graphs of functions on one set of axes, driven by data. Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'FunctionGraph', props: {
//       curves: [{ coeffs: [-1, 0, 1], label: 'x² − 1', color: 'blue' }],   // coeffs: a₀, a₁, …, aₙ (lowest power first)
//       x: [-3, 3], y: [-2, 4],                                             // the window
//       points: [{ at: [1, 0], label: '1' }],
//       caption: '…' } }
// color: 'blue' | 'amber' | 'green' | 'violet' | 'gray'. The curve is clipped to the window.
//
// More curve options (all optional):
//   den: [b₀, b₁, …]     the curve is coeffs / den (a rational function); the line breaks at the poles
//   fn: 'sqrt' | 'cbrt' | 'exp2' | 'log2' | 'abs' | 'floor' | 'ceil' | 'sin' | 'cos' | 'tan' | 'sec' | 'csc' | 'cot' | 'exp' | 'ln' | 'sin_inv' (sin(1/x))
//       | 'asin' | 'acos' | 'atan' | 'acot' | 'asec' | 'acsc' | 'sinh' | 'cosh' | 'tanh' | 'coth' | 'sech' | 'csch' | 'asinh' | 'acosh' | 'atanh'
//       | 'recip' (1/x) | 'rsqrt' (1/√x) | 'bump' (e^(−1/x²), 0 at 0) | 'asinsin' (arcsin(sin x))
//                        a named function, used in place of coeffs. With fn, the curve is (mul(x) · fn(inner(x)) + add(x)) / div(x),
//                        where inner, mul, add, div are optional coefficient lists (defaults: x, 1, 0, 1).
//                        Example: sin x / x is { fn: 'sin', div: [0, 1] }; x ln x is { fn: 'ln', mul: [0, 1] }.
//   domain: [a, b]       draw only for a ≤ x ≤ b
//   inverse: true        draw the mirror image across y = x: the points (f(t), t), for t in `domain` (or the y window)
//   dashed: true
// Other props:
//   hlines: [{ y, label, color }], vlines: [{ x, label, color }]   dashed guide lines across the window
//   points: [{ at, label, color, open, below }]                     open: true draws a hollow dot
//   callouts: [{ at: [x, y], from: [x, y], text, color }]            a label at `from` with an arrow to the point `at`
//   legend: [{ color, label, kind: 'dot' | 'line', dashed }]         a visual legend under the picture
//   axisLabels: ['x', 'y']                                           names at the ends of the axes, with arrowheads
//   ticks: true                                                      a small mark at every whole number on both axes

import React, { useId } from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const evalPoly = (coeffs, x) => (coeffs || [0]).reduceRight((acc, a) => acc * x + a, 0);
const NAMED = {
  sqrt: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
  cbrt: (x) => Math.cbrt(x),
  exp2: (x) => 2 ** x,
  log2: (x) => (x > 0 ? Math.log2(x) : NaN),
  abs: (x) => Math.abs(x),
  floor: (x) => Math.floor(x),
  ceil: (x) => Math.ceil(x),
  sin: (x) => Math.sin(x),
  cos: (x) => Math.cos(x),
  tan: (x) => (Math.abs(Math.cos(x)) < 1e-6 ? NaN : Math.tan(x)),
  exp: (x) => Math.exp(x),
  ln: (x) => (x > 0 ? Math.log(x) : NaN),
  sin_inv: (x) => (x === 0 ? NaN : Math.sin(1 / x)),
  sec: (x) => (Math.abs(Math.cos(x)) < 1e-6 ? NaN : 1 / Math.cos(x)),
  csc: (x) => (Math.abs(Math.sin(x)) < 1e-6 ? NaN : 1 / Math.sin(x)),
  cot: (x) => (Math.abs(Math.sin(x)) < 1e-6 ? NaN : Math.cos(x) / Math.sin(x)),
  asin: (x) => (Math.abs(x) <= 1 ? Math.asin(x) : NaN),
  acos: (x) => (Math.abs(x) <= 1 ? Math.acos(x) : NaN),
  atan: (x) => Math.atan(x),
  acot: (x) => Math.PI / 2 - Math.atan(x),
  asec: (x) => (Math.abs(x) >= 1 ? Math.acos(1 / x) : NaN),
  acsc: (x) => (Math.abs(x) >= 1 ? Math.asin(1 / x) : NaN),
  sinh: (x) => Math.sinh(x),
  cosh: (x) => Math.cosh(x),
  tanh: (x) => Math.tanh(x),
  coth: (x) => (x === 0 ? NaN : 1 / Math.tanh(x)),
  sech: (x) => 1 / Math.cosh(x),
  csch: (x) => (x === 0 ? NaN : 1 / Math.sinh(x)),
  asinh: (x) => Math.asinh(x),
  acosh: (x) => (x >= 1 ? Math.acosh(x) : NaN),
  atanh: (x) => (Math.abs(x) < 1 ? Math.atanh(x) : NaN),
  recip: (x) => (x === 0 ? NaN : 1 / x),
  rsqrt: (x) => (x > 0 ? 1 / Math.sqrt(x) : NaN),
  bump: (x) => (x === 0 ? 0 : Math.exp(-1 / (x * x))),
  asinsin: (x) => Math.asin(Math.sin(x)),
};
const valueOf = (c, x) => {
  if (c.fn && NAMED[c.fn]) {
    const u = c.inner ? evalPoly(c.inner, x) : x;
    let v = NAMED[c.fn](u);
    if (c.mul) v *= evalPoly(c.mul, x);
    if (c.add) v += evalPoly(c.add, x);
    if (c.div) { const q = evalPoly(c.div, x); v = Math.abs(q) < 1e-12 ? NaN : v / q; }
    return v;
  }
  const p = evalPoly(c.coeffs, x);
  if (!c.den) return p;
  const q = evalPoly(c.den, x);
  return Math.abs(q) < 1e-9 ? NaN : p / q;
};
const plain = (c) => !c.den && !c.fn && !c.inverse && !c.domain;

const FunctionGraph = ({ curves = [], x = [-3, 3], y = [-3, 3], points = [], hlines = [], vlines = [], callouts = [], legend = [], axisLabels = null, ticks = false, caption }) => {
  const uid = useId().replace(/:/g, '');
  const [x0, x1] = x;
  const [y0, y1] = y;
  const W = 380;
  const H = Math.max(160, Math.min(300, W * (y1 - y0) / (x1 - x0)));
  const X = (v) => ((v - x0) / (x1 - x0)) * W;
  const Y = (v) => ((y1 - v) / (y1 - y0)) * H;
  const stroke = (c) => (MATRIX_COLORS[c] || MATRIX_COLORS.blue).stroke;
  const N = 240;
  const span = y1 - y0;
  // sample points [[x, y]] of a curve, in screen order; null marks a break
  const samples = (c) => {
    const out = [];
    if (c.inverse) {
      const [t0, t1] = c.domain || [y0, y1];
      for (let i = 0; i <= N; i++) {
        const t = t0 + ((t1 - t0) * i) / N;
        const v = valueOf({ ...c, inverse: false }, t);
        out.push(Number.isFinite(v) ? [v, t] : null);
      }
      return out;
    }
    const [a, b] = c.domain || [x0, x1];
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const xv = a + ((b - a) * i) / N;
      let yv = valueOf(c, xv);
      if (plain(c)) { out.push([xv, Math.max(y0 - span, Math.min(y1 + span, yv))]); continue; }
      if (!Number.isFinite(yv) || yv < y0 - span || yv > y1 + span) { out.push(null); prev = null; continue; }
      if (prev !== null && Math.abs(yv - prev) > span * 0.6) out.push(null);   // a jump or a pole
      out.push([xv, yv]); prev = yv;
    }
    return out;
  };
  const path = (c) => {
    let d = ''; let pen = false;
    samples(c).forEach((p) => {
      if (!p) { pen = false; return; }
      d += `${pen ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`; pen = true;
    });
    return d;
  };
  const labelAt = (c) => {
    // the right-most sample still inside the window
    const s = samples(c);
    for (let i = s.length - 1; i >= 0; i--) {
      const p = s[i];
      if (p && p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1) return [X(p[0]), Y(p[1])];
    }
    return [W, H / 2];
  };
  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: 420, height: 'auto', margin: '0 auto' }}
        aria-label={caption || 'Graphs of functions.'}>
        <defs>
          <clipPath id={`fg-${uid}`}><rect x="0" y="0" width={W} height={H} /></clipPath>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED}>
          {y0 <= 0 && y1 >= 0 && <line x1={0} y1={Y(0)} x2={W} y2={Y(0)} stroke={MUTED} strokeWidth=".8" opacity=".7" />}
          {x0 <= 0 && x1 >= 0 && <line x1={X(0)} y1={0} x2={X(0)} y2={H} stroke={MUTED} strokeWidth=".8" opacity=".7" />}
          {axisLabels && y0 <= 0 && y1 >= 0 && (
            <g>
              <path d={`M${W} ${Y(0)} L${W - 9} ${Y(0) - 4} L${W - 9} ${Y(0) + 4} Z`} fill={MUTED} />
              <text x={W - 4} y={Y(0) + 18} textAnchor="end" fill={INK} fontStyle="italic" fontWeight="600" fontSize="15">{axisLabels[0]}</text>
            </g>
          )}
          {axisLabels && x0 <= 0 && x1 >= 0 && (
            <g>
              <path d={`M${X(0)} 0 L${X(0) - 4} 9 L${X(0) + 4} 9 Z`} fill={MUTED} />
              <text x={X(0) - 9} y={14} textAnchor="end" fill={INK} fontStyle="italic" fontWeight="600" fontSize="15">{axisLabels[1]}</text>
            </g>
          )}
          {ticks && y0 <= 0 && y1 >= 0 && Array.from({ length: Math.floor(x1) - Math.ceil(x0) + 1 }, (_, i) => Math.ceil(x0) + i)
            .filter((v) => v !== 0 && v > x0 && v < x1)
            .map((v) => <line key={`tx${v}`} x1={X(v)} y1={Y(0) - 3} x2={X(v)} y2={Y(0) + 3} stroke={MUTED} strokeWidth="1" />)}
          {ticks && x0 <= 0 && x1 >= 0 && Array.from({ length: Math.floor(y1) - Math.ceil(y0) + 1 }, (_, i) => Math.ceil(y0) + i)
            .filter((v) => v !== 0 && v > y0 && v < y1)
            .map((v) => <line key={`ty${v}`} x1={X(0) - 3} y1={Y(v)} x2={X(0) + 3} y2={Y(v)} stroke={MUTED} strokeWidth="1" />)}
          {hlines.map((l, i) => (
            <g key={`h${i}`}>
              <line x1={0} y1={Math.round(Y(l.y) * 10) / 10} x2={W} y2={Math.round(Y(l.y) * 10) / 10} stroke={l.color ? stroke(l.color) : MUTED} strokeWidth="1.4" strokeDasharray="5 4" />
              {l.label && <text x={6} y={Math.round(Y(l.y) * 10) / 10 - 6} fill={l.color ? stroke(l.color) : INK} fontWeight="600"
                stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{l.label}</text>}
            </g>
          ))}
          {vlines.map((l, i) => (
            <g key={`v${i}`}>
              <line x1={Math.round(X(l.x) * 10) / 10} y1={0} x2={Math.round(X(l.x) * 10) / 10} y2={H} stroke={l.color ? stroke(l.color) : MUTED} strokeWidth="1.4" strokeDasharray="5 4" />
              {l.label && <text x={Math.round(X(l.x) * 10) / 10 + 5} y={16} fill={l.color ? stroke(l.color) : INK} fontWeight="600"
                stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{l.label}</text>}
            </g>
          ))}
          <g clipPath={`url(#fg-${uid})`}>
            {curves.map((c, i) => (
              <path key={`c${i}`} d={path(c)} fill="none" stroke={stroke(c.color || 'blue')} strokeWidth="2.2" strokeDasharray={c.dashed ? '6 4' : undefined} />
            ))}
          </g>
          {curves.map((c, i) => {
            if (!c.label) return null;
            const [lx, ly] = labelAt(c);
            return (
              <text key={`t${i}`} x={Math.min(lx, W - 4)} y={Math.max(14, Math.min(ly - 8, H - 6))} textAnchor="end" fill={stroke(c.color || 'blue')} fontWeight="600"
                stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{c.label}</text>
            );
          })}
          {points.map((p, i) => (
            <g key={`p${i}`}>
              <circle cx={X(p.at[0])} cy={Y(p.at[1])} r="4.5" fill={p.open ? '#fff' : stroke(p.color || 'green')}
                stroke={p.open ? stroke(p.color || 'green') : 'none'} strokeWidth={p.open ? 2 : 0} />
              {p.label && <text x={X(p.at[0]) + 7} y={Y(p.at[1]) + (p.below ? 18 : -8)} fill={INK} fontWeight="600"
                stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{p.label}</text>}
            </g>
          ))}
          {callouts.map((c, i) => {
            const ax = X(c.at[0]); const ay = Y(c.at[1]);
            const fx = X(c.from[0]); const fy = Y(c.from[1]);
            const len = Math.hypot(ax - fx, ay - fy) || 1;
            const ux = (ax - fx) / len; const uy = (ay - fy) / len;
            const ex = ax - ux * 8; const ey = ay - uy * 8;          // stop short of the dot
            const sx = fx + ux * 6; const sy = fy + uy * 6;
            const col = stroke(c.color || 'gray');
            return (
              <g key={`co${i}`}>
                <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={col} strokeWidth="1.4" />
                <path d={`M${ex} ${ey} L${ex - ux * 8 - uy * 4} ${ey - uy * 8 + ux * 4} L${ex - ux * 8 + uy * 4} ${ey - uy * 8 - ux * 4} Z`} fill={col} />
                <text x={fx} y={fy + (fy > ay ? 14 : -4)} textAnchor="middle" fill={col} fontWeight="700"
                  stroke="#fff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{c.text}</text>
              </g>
            );
          })}
        </g>
      </svg>
      {legend.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 22px', marginTop: 10, fontSize: 14, color: INK, fontFamily: 'Arial, sans-serif' }}>
          {legend.map((l, i) => (
            <span key={`lg${i}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true">
                {l.kind === 'line'
                  ? <line x1="1" y1="6" x2="25" y2="6" stroke={stroke(l.color || 'blue')} strokeWidth="2.4" strokeDasharray={l.dashed ? '5 3' : undefined} />
                  : <circle cx="13" cy="6" r="5" fill={stroke(l.color || 'green')} />}
              </svg>
              {l.label}
            </span>
          ))}
        </div>
      )}
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default FunctionGraph;
