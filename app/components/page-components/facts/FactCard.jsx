// FactCard.jsx
// One rubric fact on a facts hub, rendered from data (same look as the
// `fact_card` academic block). Fields: id, name, bridges, surprise,
// explanation, details, visual {component, props}, detailsLabel,
// builtOn [{label,url}], similar [{label,url}], lesson {url,label}.
// `components` maps component names to components (visual.component is looked up there).
// `bridgeLabels` maps bridge ids to chip text.

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';

const C = FACT_COLORS;
const linkStyle = { color: C.link, textDecoration: 'none' };

const LinkRow = ({ label, items }) => {
  if (!items || !items.length) return null;
  return (
    <div>
      <span style={{ fontWeight: 600, marginRight: '6px' }}>{label}</span>
      {items.map((l, i) => (
        <React.Fragment key={`${label}-${i}`}>
          {i > 0 && <span> &middot; </span>}
          {l.url ? <a href={l.url} style={linkStyle}>{processContent(l.label)}</a> : <span>{processContent(l.label)}</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

const FactCard = ({ fact, bridgeLabels = {}, components = {} }) => {
  const { id, name, bridges = [], surprise, explanation, details = '', visual = null, detailsLabel = 'Explanation', builtOn = [], similar = [], lesson = null } = fact;
  const Visual = visual && visual.component ? components[visual.component] : null;
  const hasDetails = Boolean(details) || Boolean(Visual);
  const hasLower = Boolean(explanation) || builtOn.length > 0 || similar.length > 0 || Boolean(lesson);

  return (
    <div
      id={id}
      style={{
        boxSizing: 'border-box',
        margin: '16px 0',
        borderRadius: '8px',
        border: `1px solid ${C.main}`,
        borderLeft: `6px solid ${C.main}`,
        background: C.bg,
        overflow: 'hidden',
        lineHeight: 1.6,
        scrollMarginTop: '110px',
      }}
    >
      <div style={{ padding: '16px 18px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em', color: '#ffffff', background: C.main, borderRadius: '4px', padding: '1px 7px' }}>FACT</span>
          {bridges.map((b) => (
            <span key={b} style={{ fontSize: '11px', background: C.soft, color: C.title, padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
              {bridgeLabels[b] || b}
            </span>
          ))}
        </div>
        <h3 style={{ margin: surprise ? '0 0 6px' : 0, fontWeight: 700, fontSize: '1.15rem', color: C.title, lineHeight: 1.35 }}>
          {processContent(name)}
        </h3>
        {surprise && (
          <div style={{ fontStyle: 'italic', color: '#6b7280', fontSize: '0.95rem' }}>{processContent(surprise)}</div>
        )}
      </div>
      {hasLower && (
        <div style={{ padding: '12px 18px 14px', background: '#ffffff', borderTop: `1px dashed ${C.main}` }}>
          {explanation && (
            <>
              <div style={{ fontWeight: 700, color: C.link, fontSize: '13px', marginBottom: '4px' }}>Why it is true</div>
              <div style={{ fontSize: '15px' }}>{processContent(explanation)}</div>
            </>
          )}
          {hasDetails && (
            <details data-fact-details style={{ margin: '10px -18px 0', borderTop: `1px dashed ${C.main}` }}>
              <summary style={{ listStyle: 'none', cursor: 'pointer', padding: '10px 18px', fontSize: '13.5px', fontWeight: 700, color: C.link, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{detailsLabel}</span>
                <span style={{ fontSize: '12px' }}>&#9660;</span>
              </summary>
              <div style={{ padding: '0 18px 6px', fontSize: '15px' }}>
                {details && <div>{processContent(details)}</div>}
                {Visual && (
                  <div style={{ margin: '10px 0' }}>
                    <Visual {...(visual.props || {})} />
                  </div>
                )}
              </div>
            </details>
          )}
          {(builtOn.length > 0 || similar.length > 0 || lesson) && (
            <div style={{ marginTop: '10px', fontSize: '13px', color: '#6b7280', display: 'flex', flexWrap: 'wrap', gap: '4px 22px' }}>
              {lesson && (
                <div>
                  <span style={{ fontWeight: 600, marginRight: '6px' }}>In the lesson</span>
                  <a href={lesson.url} style={linkStyle}>{processContent(lesson.label)} &rarr;</a>
                </div>
              )}
              <LinkRow label="Related definitions" items={builtOn} />
              <LinkRow label="Similar" items={similar} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FactCard;
