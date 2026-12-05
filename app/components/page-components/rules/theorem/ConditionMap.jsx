// ConditionMap.jsx
// Groups the conditions of an equivalence theorem by what they talk about.
//   <ConditionMap groups={[{ title: 'Equations', items: [{ label: '(h)', text: '$A\mathbf{x} = \mathbf{0}$ only trivially', url }] }]} />
// Text goes through processContent; an item with `url` links to its lesson.

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';

const ConditionMap = ({ groups = [], center = 'A is invertible' }) => (
  <div>
    <div style={{ textAlign: 'center', margin: '4px 0 10px' }}>
      <span style={{ display: 'inline-block', background: '#2563EB', color: '#fff', borderRadius: 999, padding: '4px 14px', fontWeight: 700, fontSize: 14 }}>{processContent(center)}</span>
      <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>each group below is equivalent to it</div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 8 }}>
      {groups.map((g) => (
        <div key={g.title} style={{ border: '1px solid #D3DFF5', borderRadius: 8, background: '#fff', padding: '8px 10px' }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#06357A', marginBottom: 4 }}>{g.title}</div>
          {g.items.map((it) => (
            <div key={it.label} style={{ display: 'flex', gap: 6, fontSize: 13.5, lineHeight: 1.5, margin: '2px 0' }}>
              <span style={{ flex: 'none', color: '#2563EB', fontWeight: 600 }}>{it.label}</span>
              <span>{it.url ? <a href={it.url} style={{ color: 'inherit' }}>{processContent(it.text)}</a> : processContent(it.text)}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default ConditionMap;
