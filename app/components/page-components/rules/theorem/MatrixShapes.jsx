// MatrixShapes.jsx
// Generic size picture for matrix products: each factor is a box whose width and height
// follow its symbolic size (m, n, p, …). The inner sizes of neighbouring factors are coloured:
// green when they match, red when they do not.
//
//   <MatrixShapes rows={[
//     { terms: [{ name: 'Bᵀ', r: 'p', c: 'n' }, { name: 'Aᵀ', r: 'n', c: 'm' }], result: { name: 'BᵀAᵀ', r: 'p', c: 'm' }, note: '…' },
//     { terms: [{ name: 'Aᵀ', r: 'n', c: 'm' }, { name: 'Bᵀ', r: 'p', c: 'n' }], note: '…' },
//   ]} />
//   sizes: px per size letter (optional); notes go through processContent.

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';

const DEFAULT_SIZES = { m: 46, n: 66, p: 32, q: 54, k: 40, 1: 12 };
const OK = '#15803d';
const BAD = '#b91c1c';

const Row = ({ row, sizes }) => {
  const px = (s) => sizes[s] || 40;
  const pad = 22;
  const gap = 30;
  const maxH = Math.max(...row.terms.map((t) => px(t.r)), row.result ? px(row.result.r) : 0);
  let x = 8;
  const parts = [];
  const fits = row.terms.every((t, i) => i === 0 || row.terms[i - 1].c === t.r);
  row.terms.forEach((t, i) => {
    const w = px(t.c);
    const h = px(t.r);
    const y = pad + (maxH - h) / 2;
    const leftMatch = i > 0 ? row.terms[i - 1].c === t.r : null;
    const rightMatch = i < row.terms.length - 1 ? t.c === row.terms[i + 1].r : null;
    parts.push(
      <g key={`t${i}`}>
        <rect x={x} y={y} width={w} height={h} rx={3} fill="#E8F0FE" stroke="#2563EB" />
        <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="15" fontStyle="italic" fill="#06357A">{t.name}</text>
        <text x={x + w / 2} y={pad + maxH + 18} textAnchor="middle" fontSize="12.5" fill="#334155">
          <tspan fill={leftMatch === null ? '#334155' : leftMatch ? OK : BAD} fontWeight={leftMatch === null ? 400 : 700}>{t.r}</tspan>
          <tspan> × </tspan>
          <tspan fill={rightMatch === null ? '#334155' : rightMatch ? OK : BAD} fontWeight={rightMatch === null ? 400 : 700}>{t.c}</tspan>
        </text>
      </g>,
    );
    x += w;
    if (i < row.terms.length - 1) {
      parts.push(<text key={`d${i}`} x={x + gap / 2} y={pad + maxH / 2 + 5} textAnchor="middle" fontSize="16" fill="#334155">·</text>);
      x += gap;
    }
  });
  x += 8;
  if (fits && row.result) {
    parts.push(<text key="eq" x={x + 12} y={pad + maxH / 2 + 5} textAnchor="middle" fontSize="16" fill="#334155">=</text>);
    x += 26;
    const w = px(row.result.c);
    const h = px(row.result.r);
    const y = pad + (maxH - h) / 2;
    parts.push(
      <g key="res">
        <rect x={x} y={y} width={w} height={h} rx={3} fill="#DCFCE7" stroke={OK} />
        <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14" fontStyle="italic" fill="#14532d">{row.result.name}</text>
        <text x={x + w / 2} y={pad + maxH + 18} textAnchor="middle" fontSize="12.5" fill="#334155">{row.result.r} × {row.result.c}</text>
      </g>,
    );
    x += w;
  } else if (!fits) {
    parts.push(<text key="no" x={x + 4} y={pad + maxH / 2 + 5} fontSize="13" fontWeight="700" fill={BAD}>not defined</text>);
    x += 90;
  }
  return (
    <div style={{ margin: '4px 0 10px' }}>
      <svg width={x + 8} height={pad + maxH + 28} role="img" aria-label={row.terms.map((t) => `${t.name} (${t.r}×${t.c})`).join(' times ')} style={{ maxWidth: '100%' }}>
        {parts}
      </svg>
      {row.note && <div style={{ fontSize: 13.5, color: '#475569' }}>{processContent(row.note)}</div>}
    </div>
  );
};

const MatrixShapes = ({ rows = [], sizes = DEFAULT_SIZES }) => (
  <div>{rows.map((r, i) => <Row key={i} row={r} sizes={{ ...DEFAULT_SIZES, ...sizes }} />)}</div>
);

export default MatrixShapes;
