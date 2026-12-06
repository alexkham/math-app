// MappingDiagram.jsx
// Arrow diagrams of functions between finite sets: sets side by side as ovals, elements inside, arrows between
// neighbouring sets. Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'MappingDiagram', props: {
//       sets: [{ label: 'A', items: ['1', '2', '3'], color: 'blue', mark: [0] },
//              { label: 'B', items: ['a', 'b'], color: 'amber' }],
//       maps: [{ label: 'f', pairs: [[0, 0], [1, 1], [2, 1]], color: 'gray', mark: [2] }],   // maps[k]: sets[k] → sets[k+1]
//       caption: '…' } }
// pairs: [i, j] sends item i of the left set to item j of the right set.
// mark (on a set): indices of items drawn darker. mark (on a map): indices of pairs drawn in the map's color, thicker;
// the other arrows are gray. A map with `back: true` draws its arrows right to left (sets[k+1] → sets[k]), below the others.
// Several diagrams side by side: panels: [{ sets, maps, title }] in place of sets/maps.

import React, { useId } from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const R = (v) => Math.round(v * 10) / 10;
const color = (c) => MATRIX_COLORS[c] || MATRIX_COLORS.gray;

const Panel = ({ sets = [], maps = [], title, uid, ox = 0, width }) => {
  const n = sets.length;
  const rows = Math.max(1, ...sets.map((s) => (s.items || []).length));
  const ROW = 30, TOP = title ? 46 : 30, OW = 58;
  const H = TOP + rows * ROW + 26;
  const gap = n > 1 ? (width - n * OW) / (n - 1) : 0;
  const cx = (k) => ox + OW / 2 + k * (OW + gap);
  const cy = (s, i) => {
    const m = (s.items || []).length;
    return TOP + 8 + ((rows - m) * ROW) / 2 + i * ROW + ROW / 2;
  };
  return (
    <g>
      {title && <text x={R(ox + width / 2)} y={16} textAnchor="middle" fill={INK} fontWeight="600" fontSize="14">{title}</text>}
      {sets.map((s, k) => {
        const c = color(s.color || 'blue');
        const m = (s.items || []).length;
        const h = Math.max(ROW, m * ROW) + 12;
        const y = TOP + 8 + ((rows - m) * ROW) / 2 - 6;
        return (
          <g key={`s${k}`}>
            <rect x={R(cx(k) - OW / 2)} y={R(y)} width={OW} height={R(h)} rx={OW / 2} fill={c.fill} stroke={c.stroke} strokeWidth="1.4" />
            <text x={R(cx(k))} y={R(y - 7)} textAnchor="middle" fill={c.stroke} fontWeight="700" fontSize="14">{s.label}</text>
            {(s.items || []).map((it, i) => {
              const marked = (s.mark || []).includes(i);
              return (
                <g key={`i${i}`}>
                  {marked && <circle cx={R(cx(k))} cy={R(cy(s, i))} r="11" fill={c.dark} />}
                  <text x={R(cx(k))} y={R(cy(s, i) + 4.5)} textAnchor="middle" fill={INK} fontSize="13.5" fontWeight={marked ? 700 : 500}>{it}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      {maps.map((m, k) => {
        const L = sets[k], Rt = sets[k + 1];
        if (!L || !Rt) return null;
        const c = color(m.color || 'gray');
        const x1 = cx(k) + 16, x2 = cx(k + 1) - 16;
        return (
          <g key={`m${k}`}>
            {m.label && <text x={R((x1 + x2) / 2)} y={R(TOP - 4 + (m.back ? rows * ROW + 30 : 0))} textAnchor="middle" fill={c.stroke} fontWeight="700" fontSize="14" fontStyle="italic">{m.label}</text>}
            {(m.pairs || []).map(([i, j], p) => {
              const on = !m.mark || m.mark.includes(p);
              const st = on ? c.stroke : '#94a3b8';
              let ya = cy(L, i), yb = cy(Rt, j);
              let a = [x1, ya], b = [x2, yb];
              if (m.back) { a = [x2, yb + 6]; b = [x1, ya + 6]; }
              const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
              const hx = b[0] - 8 * Math.cos(ang), hy = b[1] - 8 * Math.sin(ang);
              const left = [hx + 4 * Math.sin(ang), hy - 4 * Math.cos(ang)];
              const right = [hx - 4 * Math.sin(ang), hy + 4 * Math.cos(ang)];
              return (
                <g key={`p${p}`}>
                  <line x1={R(a[0])} y1={R(a[1])} x2={R(hx)} y2={R(hy)} stroke={st} strokeWidth={on && m.mark ? 2.4 : 1.6} strokeDasharray={m.back ? '5 3' : undefined} />
                  <polygon points={`${R(b[0])},${R(b[1])} ${R(left[0])},${R(left[1])} ${R(right[0])},${R(right[1])}`} fill={st} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

const panelHeight = (p) => {
  const rows = Math.max(1, ...(p.sets || []).map((s) => (s.items || []).length));
  const back = (p.maps || []).some((m) => m.back);
  return (p.title ? 46 : 30) + rows * 30 + 26 + (back ? 22 : 0);
};

const MappingDiagram = ({ sets, maps, panels, caption }) => {
  const uid = useId().replace(/:/g, '');
  const list = panels || [{ sets, maps }];
  const PW = list.length === 1 ? Math.min(360, 120 * Math.max(2, (list[0].sets || []).length)) : 230;
  const GAP = 34;
  const W = list.length * PW + (list.length - 1) * GAP;
  const H = Math.max(...list.map(panelHeight));
  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.min(640, W + 60), height: 'auto', margin: '0 auto' }}
        aria-label={caption || 'Arrow diagram of functions between sets.'}>
        <g fontFamily="inherit" fill={MUTED}>
          {list.map((p, i) => (
            <Panel key={`pn${i}`} {...p} uid={uid} ox={i * (PW + GAP)} width={PW} />
          ))}
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default MappingDiagram;
