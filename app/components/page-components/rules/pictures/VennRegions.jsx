// VennRegions.jsx
// Venn diagrams with shaded regions, driven by data: one or more panels side by side, joined by signs.
// Colors of the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:
//   { component: 'VennRegions', props: {
//       sets: ['A', 'B'],                                   // 1, 2 or 3 set names
//       panels: [
//         { label: '(A ∪ B)ᶜ', shade: ['00'] },             // a region is one digit per set: 1 = inside, 0 = outside
//         { label: 'Aᶜ ∩ Bᶜ', shade: ['00'], color: 'green' },
//       ],
//       links: ['='],                                       // between the panels
//       counts: { '10': 3, '11': 2 },                       // optional numbers written in regions (all panels)
//       nested: true,                                       // optional: the first set drawn inside the second (inside the third)
//       caption: '…' } }
// color: 'blue' | 'amber' | 'green' | 'violet' | 'gray'. Region '00' (or '000') is the part of U outside every set.

import React, { useId } from 'react';
import { MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED, PICTURE_SERIF } from './patterns/MatrixGrid';

const W = 200;
const H = 150;
const LAYOUT = {
  1: { circles: [[100, 75, 48]], names: [[100, 20]], spots: { 1: [100, 78], 0: [22, 135] } },
  2: { circles: [[80, 77, 46], [122, 77, 46]], names: [[52, 24], [150, 24]],
       spots: { 10: [62, 80], '01': [140, 80], 11: [101, 80], '00': [20, 138] } },
  3: { circles: [[84, 64, 38], [118, 64, 38], [101, 94, 38]], names: [[44, 26], [158, 26], [146, 134]],
       spots: { 100: [70, 55], '010': [132, 55], '001': [101, 112], 110: [101, 48], 101: [80, 88], '011': [122, 88], 111: [101, 74], '000': [18, 14] } },
};

// Nested sets: the first set lies inside the second (and the second inside the third).
const NESTED = {
  2: { circles: [[88, 84, 26], [100, 77, 58]], names: [[88, 66], [150, 32]],
       spots: { 11: [88, 92], '01': [132, 100], '00': [20, 138] } },
  3: { circles: [[86, 92, 18], [94, 84, 38], [100, 78, 62]], names: [[86, 78], [118, 60], [154, 30]],
       spots: { 111: [86, 98], '011': [112, 100], '001': [140, 112], '000': [18, 14] } },
};

const Panel = ({ uid, k, n, sets, panel, counts, nested }) => {
  const L = (nested && NESTED[n]) || LAYOUT[n];
  const c = MATRIX_COLORS[panel.color || 'blue'] || MATRIX_COLORS.blue;
  const pid = `${uid}-${k}`;
  return (
    <svg viewBox={`0 0 ${W} ${H + 22}`} role="img" style={{ width: '100%', maxWidth: 200, height: 'auto', display: 'block' }}
      aria-label={panel.label || 'Venn diagram'}>
      <defs>
        {L.circles.map(([x, y, r], i) => (
          <clipPath key={`c${i}`} id={`vc-${pid}-${i}`}><circle cx={x} cy={y} r={r} /></clipPath>
        ))}
        {(panel.shade || []).map((code) => (
          <mask key={`m${code}`} id={`vm-${pid}-${code}`}>
            <rect x="0" y="0" width={W} height={H} fill="#fff" />
            {L.circles.map(([x, y, r], i) => (code[i] === '0' ? <circle key={i} cx={x} cy={y} r={r} fill="#000" /> : null))}
          </mask>
        ))}
      </defs>
      <rect x="1" y="1" width={W - 2} height={H - 2} rx="6" fill="#fff" stroke={MUTED} strokeWidth="1.2" />
      {(panel.shade || []).map((code) => {
        let node = <rect x="1" y="1" width={W - 2} height={H - 2} rx="6" fill={c.dark} opacity={0.9} mask={`url(#vm-${pid}-${code})`} />;
        L.circles.forEach((_, i) => {
          if (code[i] === '1') node = <g clipPath={`url(#vc-${pid}-${i})`}>{node}</g>;
        });
        return <g key={code}>{node}</g>;
      })}
      {L.circles.map(([x, y, r], i) => (
        <circle key={`o${i}`} cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth="1.4" />
      ))}
      {L.names.map(([x, y], i) => (
        <text key={`n${i}`} x={x} y={y} textAnchor="middle" fontFamily={PICTURE_SERIF} fontStyle="italic" fontSize="17" fill={INK}>{sets[i]}</text>
      ))}
      <text x={W - 10} y={H - 9} textAnchor="end" fontFamily={PICTURE_SERIF} fontStyle="italic" fontSize="15" fill={MUTED}>U</text>
      {counts && Object.entries(counts).map(([code, v]) => (L.spots[code] ? (
        <text key={`v${code}`} x={L.spots[code][0]} y={L.spots[code][1] + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill={INK}>{v}</text>
      ) : null))}
      {panel.label && <text x={W / 2} y={H + 17} textAnchor="middle" fontSize="14" fontWeight="600" fill={INK}>{panel.label}</text>}
    </svg>
  );
};

const VennRegions = ({ sets = ['A', 'B'], panels = [], links = [], counts, nested = false, caption }) => {
  const uid = useId().replace(/:/g, '');
  const n = Math.min(3, Math.max(1, sets.length));
  return (
    <figure style={{ margin: '6px 0 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
        {panels.map((p, k) => (
          <React.Fragment key={k}>
            {k > 0 && <span style={{ fontSize: 22, color: INK, padding: '0 2px' }}>{links[k - 1] || ''}</span>}
            <div style={{ flex: '1 1 150px', maxWidth: 200 }}>
              <Panel uid={uid} k={k} n={n} sets={sets} panel={p} counts={counts} nested={nested} />
            </div>
          </React.Fragment>
        ))}
      </div>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default VennRegions;
