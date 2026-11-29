// Fact.jsx
// React version of the `fact` academic block, for facts that need a component.
// Same look as the block. Put it in a section's content array:
//
//   <Fact
//     key="sym-free-entries"
//     id="sym-free-entries"
//     title="A symmetric matrix is fixed by the entries on and above the diagonal"
//     summary="Only $\frac{n(n+1)}{2}$ entries are free."
//     builtOn={[{ label: 'Symmetric matrix', url: '/linear-algebra/definitions#symmetric_matrix' }]}
//     detailsLabel="Try it"
//   >
//     {`Every entry below the diagonal is a copy of one above it.`}
//     <Fact.Details>
//       <AnyComponent />            {/* anything renders here */}
//     </Fact.Details>
//   </Fact>
//
// Props
//   id, title            anchor id and title (string props: getPageFacts and the sync script read them)
//   summary              one line for "Facts on this page" (not shown in the fact)
//   builtOn, similar     [{ label, url }] → "Related definitions", "Similar"
//   detailsLabel         text of the details toggle (default 'Explanation')
//   detailsOpen          open the details at first render (default false)
//   tiedTo               prose this fact belongs to: string (KaTeX/links) or element.
//                        Renders the gray block with the prose on the left.
//   nolist               keep out of "Facts on this page"
// Children: strings are processed like page content; <Fact.Details> holds the details.

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { FACT_COLORS, FACTS_SECTION_ID, FACT_LIST_LINK_ATTR } from '@/app/utils/factBlocks.mjs';

const C = FACT_COLORS;
const linkStyle = { color: C.link, textDecoration: 'none' };

const BulbIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={C.title} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: '6px' }}>
    <path d="M9 18h6" /><path d="M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
  </svg>
);

const renderNode = (node, key) => (typeof node === 'string' ? <div key={key}>{processContent(node)}</div> : node);

const LinkRow = ({ label, items }) => {
  if (!items || !items.length) return null;
  return (
    <div>
      <span style={{ color: C.muted, fontWeight: 600, marginRight: '6px' }}>{label}</span>
      {items.map((l, i) => (
        <React.Fragment key={`${label}-${i}`}>
          {i > 0 && <span> &middot; </span>}
          {l.url ? <a href={l.url} style={linkStyle}>{processContent(l.label)}</a> : <span>{processContent(l.label)}</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

const Details = ({ children }) => <>{children}</>;
Details.displayName = 'Fact.Details';

const Fact = ({
  id,
  title,
  builtOn = [],
  similar = [],
  detailsLabel = 'Explanation',
  detailsOpen = false,
  tiedTo = null,
  children,
}) => {
  const all = React.Children.toArray(children);
  const detailsChildren = all.filter((c) => React.isValidElement(c) && c.type === Details);
  const body = all.filter((c) => !(React.isValidElement(c) && c.type === Details));
  const tied = Boolean(tiedTo);
  const pad = tied ? '14px' : '18px';

  const card = (
    <div
      id={tied ? undefined : id}
      data-fact={tied ? undefined : id}
      style={{
        boxSizing: 'border-box',
        margin: tied ? 0 : '20px 0',
        borderRadius: '8px',
        border: `1px solid ${C.main}`,
        background: C.bg,
        overflow: 'hidden',
        lineHeight: 1.6,
        fontSize: tied ? '14px' : undefined,
        scrollMarginTop: '110px',
        ...(tied ? { flex: '0 1 380px', minWidth: '240px', alignSelf: 'flex-start' } : {}),
      }}
    >
      <div style={{ padding: tied ? '12px 14px 10px' : '16px 18px 12px' }}>
        <div style={{ fontWeight: 'bold', color: C.title, marginBottom: tied ? '6px' : '8px' }}>
          <BulbIcon />Did you know: {processContent(title)}
        </div>
        {body.map((node, i) => renderNode(node, `b-${i}`))}
      </div>

      {detailsChildren.length > 0 && (
        <details data-fact-details open={detailsOpen} style={{ borderTop: `1px dashed ${C.main}`, background: '#ffffff' }}>
          <summary style={{ listStyle: 'none', cursor: 'pointer', padding: `10px ${pad}`, fontSize: '13.5px', fontWeight: 700, color: C.link, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{detailsLabel}</span>
            <span style={{ fontSize: '12px' }}>&#9660;</span>
          </summary>
          <div style={{ padding: `0 ${pad} 14px` }}>
            {detailsChildren.map((d, i) => (
              <React.Fragment key={`d-${i}`}>
                {React.Children.toArray(d.props.children).map((node, j) => renderNode(node, `d-${i}-${j}`))}
              </React.Fragment>
            ))}
          </div>
        </details>
      )}

      <div style={{ padding: `8px ${pad} 10px`, background: 'rgba(255,255,255,0.6)', borderTop: `1px solid ${C.soft}`, fontSize: '12.5px', lineHeight: 1.6, display: 'flex', flexWrap: 'wrap', gap: '4px 22px' }}>
        <LinkRow label="Related definitions" items={builtOn} />
        <LinkRow label="Similar" items={similar} />
        <div {...{ [FACT_LIST_LINK_ATTR]: '' }} style={{ display: 'none' }}>
          <a href={`#${FACTS_SECTION_ID}`} style={{ ...linkStyle, fontWeight: 600 }}>All facts on this page &darr;</a>
        </div>
      </div>
    </div>
  );

  if (!tied) return card;

  return (
    <div id={id} data-fact={id} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'stretch', boxSizing: 'border-box', margin: '20px 0', padding: '14px', borderRadius: '8px', border: '1px solid #E5E7EB', background: '#F3F4F6', lineHeight: 1.6, scrollMarginTop: '110px' }}>
      <div style={{ flex: '1 1 320px', minWidth: 0 }}>{renderNode(tiedTo, 'prose')}</div>
      {card}
    </div>
  );
};

Fact.Details = Details;

export default Fact;
