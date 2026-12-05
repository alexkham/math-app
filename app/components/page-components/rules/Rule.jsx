// Rule.jsx
// React version of a titled `rule_*` academic block, for rules whose proof or details need a component.
// Same look as the block. Put it in a section's content array:
//
//   <Rule
//     key="inverse-unique"
//     kind="theorem"
//     id="inverse-unique"
//     title="The inverse of a matrix is unique"
//     summary="If $B$ and $C$ are both inverses of $A$, then $B = C$."
//     builtOn={[{ label: 'Inverse matrix', url: '/linear-algebra/definitions#inverse_matrix' }]}
//   >
//     {`If $AB = BA = I$ and $AC = CA = I$, then $B = C$.`}
//     <Rule.Details>
//       <AnyComponent />            {/* anything renders here */}
//     </Rule.Details>
//   </Rule>
//
// Props
//   kind                 'axiom' | 'theorem' | 'lemma' | 'corollary' | 'rule' (default 'rule')
//   id, title            anchor id and title (string props: getPageRules and the sync script read them)
//   summary              one line for "Rules on this page" (not shown in the rule)
//   builtOn, similar     [{ label, url }] → "Related definitions", "Similar"
//   detailsLabel         text of the details toggle (default by kind: 'Proof', 'Why it follows', 'Explanation')
//   detailsOpen          open the details at first render (default false)
//                        Several <Rule.Details label="…"> children render as tabs (first label defaults like detailsLabel).
//   tiedTo               prose this rule belongs to: string (KaTeX/links) or element.
//                        Renders the gray block with the prose on the left.
//   nolist               keep out of "Rules on this page"
// Children: strings are processed like page content; <Rule.Details> holds the proof or details.

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { RULE_COLORS, RULES_SECTION_ID, RULE_LIST_LINK_ATTR, RULE_KINDS, RULE_DETAILS_LABEL } from '@/app/utils/ruleBlocks.mjs';

const C = RULE_COLORS;
const linkStyle = { color: C.link, textDecoration: 'none' };

const KindTag = ({ kind }) => (
  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em', color: '#ffffff', background: C.main, borderRadius: '4px', padding: '1px 6px', marginRight: '8px', verticalAlign: '1px' }}>
    {kind.toUpperCase()}
  </span>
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
Details.displayName = 'Rule.Details';

const Rule = ({
  kind = 'rule',
  id,
  title,
  builtOn = [],
  similar = [],
  detailsLabel,
  detailsOpen = false,
  tiedTo = null,
  children,
}) => {
  const k = RULE_KINDS.includes(kind) ? kind : 'rule';
  const toggleLabel = detailsLabel || RULE_DETAILS_LABEL[k];
  const all = React.Children.toArray(children);
  const detailsChildren = all.filter((c) => React.isValidElement(c) && c.type === Details);
  const tabLabel = (d, i) => d.props.label || (i === 0 ? toggleLabel : `Part ${i + 1}`);
  const [openTab, setOpenTab] = React.useState(detailsOpen ? 0 : null);
  const body = all.filter((c) => !(React.isValidElement(c) && c.type === Details));
  const tied = Boolean(tiedTo);
  const pad = tied ? '14px' : '18px';

  const card = (
    <div
      id={tied ? undefined : id}
      data-rule={tied ? undefined : ''}
      data-rule-kind={tied ? undefined : k}
      data-rule-id={tied ? undefined : id}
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
          <KindTag kind={k} />{processContent(title)}
        </div>
        {body.map((node, i) => renderNode(node, `b-${i}`))}
      </div>

      {detailsChildren.length > 1 && (
        <div data-rule-details style={{ borderTop: `1px dashed ${C.main}`, background: '#ffffff' }}>
          <div role="tablist" style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: `0 ${pad}`, borderBottom: openTab === null ? 'none' : '1px solid #E5E7EB' }}>
            {detailsChildren.map((d, i) => (
              <button
                key={`t-${i}`}
                type="button"
                role="tab"
                aria-selected={openTab === i}
                onClick={() => setOpenTab(i)}
                style={{ background: 'none', border: 'none', borderBottom: `2px solid ${openTab === i ? C.main : 'transparent'}`, marginBottom: '-1px', padding: '10px 10px 8px', fontSize: '13.5px', fontWeight: 700, color: openTab === i ? C.link : '#64748b', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                {tabLabel(d, i)}
              </button>
            ))}
            <button
              type="button"
              aria-label={openTab === null ? 'Open' : 'Close'}
              onClick={() => setOpenTab(openTab === null ? 0 : null)}
              style={{ marginLeft: 'auto', background: 'none', border: 'none', color: C.link, cursor: 'pointer', fontSize: '12px', padding: '10px 0 10px 10px' }}
            >
              {openTab === null ? '\u25bc' : '\u25b2'}
            </button>
          </div>
          {/* Every panel stays in the HTML; only the open one is shown. */}
          {detailsChildren.map((d, i) => (
            <div key={`p-${i}`} role="tabpanel" style={{ display: openTab === i ? 'block' : 'none', padding: `12px ${pad} 14px` }}>
              {React.Children.toArray(d.props.children).map((node, j) => renderNode(node, `d-${i}-${j}`))}
            </div>
          ))}
        </div>
      )}

      {detailsChildren.length === 1 && (
        <details data-rule-details open={detailsOpen} style={{ borderTop: `1px dashed ${C.main}`, background: '#ffffff' }}>
          <summary style={{ listStyle: 'none', cursor: 'pointer', padding: `10px ${pad}`, fontSize: '13.5px', fontWeight: 700, color: C.link, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{tabLabel(detailsChildren[0], 0)}</span>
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
        <div {...{ [RULE_LIST_LINK_ATTR]: '' }} style={{ display: 'none' }}>
          <a href={`#${RULES_SECTION_ID}`} style={{ ...linkStyle, fontWeight: 600 }}>All rules on this page &darr;</a>
        </div>
      </div>
    </div>
  );

  if (!tied) return card;

  return (
    <div id={id} data-rule="" data-rule-kind={k} data-rule-id={id} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'stretch', boxSizing: 'border-box', margin: '20px 0', padding: '14px', borderRadius: '8px', border: '1px solid #E5E7EB', background: '#F3F4F6', lineHeight: 1.6, scrollMarginTop: '110px' }}>
      <div style={{ flex: '1 1 320px', minWidth: 0 }}>{renderNode(tiedTo, 'prose')}</div>
      {card}
    </div>
  );
};

Rule.Details = Details;

export default Rule;
