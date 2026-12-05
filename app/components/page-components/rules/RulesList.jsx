// RulesList.jsx
// The card inside the "Rules on this page" section (added with withRulesSection below).
// Data comes from getStaticProps (getPageRules), so the list is in the static HTML.
//   rules     [{ id, kind, title, summary, builton: [{ label, url }], tabs: ['Proof', …], hasDetails, interactive }]
// Each item: kind tag, title, one-line summary, "In context" anchor link, Related definitions links,
// and a mark with the section names ("proof · example") or "interactive".

import React, { useEffect, useState } from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { RULE_COLORS, RULES_MIN, RULES_SECTION_ID, RULE_LIST_LINK_ATTR, RULE_DETAILS_LABEL } from '@/app/utils/ruleBlocks.mjs';
import { FACTS_SECTION_ID } from '@/app/utils/factBlocks.mjs';

const C = RULE_COLORS;
const linkStyle = { color: C.link, textDecoration: 'none' };

const kindTag = (kind) => (
  <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.04em', color: '#ffffff', background: C.main, borderRadius: '4px', padding: '1px 6px', marginRight: '8px', verticalAlign: '1px' }}>
    {String(kind || 'rule').toUpperCase()}
  </span>
);

// Page order: after mount, the list follows the order of the rule elements in the page ([data-rule-id]).
// The source order can differ from the rendered order (section data vs. section layout, <Theorem> entries).
const useDomOrder = (rules) => {
  const [ordered, setOrdered] = useState(rules);
  useEffect(() => {
    const pos = new Map();
    document.querySelectorAll('[data-rule-id]').forEach((el, i) => {
      const id = el.getAttribute('data-rule-id');
      if (!pos.has(id)) pos.set(id, i);
    });
    const at = (r) => (pos.has(r.id) ? pos.get(r.id) : Infinity);
    setOrdered(rules.map((r, i) => ({ r, i })).sort((a, b) => (at(a.r) - at(b.r)) || (a.i - b.i)).map((x) => x.r));
  }, [rules]);
  return ordered;
};

const RulesList = ({ rules: sourceRules = [] }) => {
  const rules = useDomOrder(sourceRules);
  if (!rules.length) return null;

  return (
    <div style={{ border: `1px solid ${C.main}`, borderRadius: '10px', background: '#ffffff', overflow: 'hidden' }}>
      {/* Shows the "All rules on this page" link inside every rule block of this page. */}
      <style dangerouslySetInnerHTML={{ __html: `[${RULE_LIST_LINK_ATTR}]{display:block !important}` }} />
      <div style={{ padding: '10px 18px', background: C.bg, borderBottom: `1px solid ${C.soft}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '13px', color: C.title, fontWeight: 600 }}>
          {rules.length} rules on this page
        </span>
      </div>
      <ol style={{ margin: 0, padding: '6px 18px 10px 42px', lineHeight: 1.55, color: C.title }}>
        {rules.map((rule, i) => (
          <li key={rule.id} style={{ padding: '10px 0', borderBottom: i === rules.length - 1 ? 'none' : '1px solid #EEF2F7' }}>
            <div style={{ fontWeight: 700, color: C.title }}>
              {kindTag(rule.kind)}
              {processContent(rule.title)}
              {(rule.interactive || rule.hasDetails) && (
                <span style={{ fontSize: '11px', fontWeight: 600, color: C.main, background: C.soft, borderRadius: '10px', padding: '1px 7px', marginLeft: '8px', whiteSpace: 'nowrap' }}>
                  {rule.interactive ? 'interactive' : (rule.tabs && rule.tabs.length ? rule.tabs.join(' \u00b7 ') : String(RULE_DETAILS_LABEL[rule.kind] || 'proof')).toLowerCase()}
                </span>
              )}
            </div>
            {rule.summary && (
              <div style={{ fontSize: '14px', color: '#374151' }}>{processContent(rule.summary)}</div>
            )}
            <div style={{ fontSize: '12.5px', marginTop: '3px' }}>
              <a href={`#${rule.id}`} style={linkStyle}>In context &#8599;</a>
              {rule.builton.length > 0 && <span style={{ color: '#cbd5e1', margin: '0 6px' }}>|</span>}
              {rule.builton.map((l, j) => (
                <React.Fragment key={`${rule.id}-b-${j}`}>
                  {j > 0 && <span style={{ color: C.muted }}> &middot; </span>}
                  {l.url ? <a href={l.url} style={linkStyle}>{processContent(l.label)}</a> : <span>{processContent(l.label)}</span>}
                </React.Fragment>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

// Adds a "Rules on this page" section to a page's sections array, right before the
// "Facts on this page" section, else before the FAQ section (id 'faq'), else at the end.
// The same array feeds <SectionTableOfContents> and <Sections>, so the section is in the side menu too.
// pageRules is the result of getPageRules(); null (fewer than RULES_MIN rules) adds nothing.
// The section's `link` is the subject rules hub (pageRules.hubUrl).
export const withRulesSection = (sections, pageRules, { id = RULES_SECTION_ID, title = 'Rules on this page' } = {}) => {
  if (!pageRules || !Array.isArray(pageRules.rules) || pageRules.rules.length < RULES_MIN) return sections;
  const rulesSection = {
    id,
    title,
    link: pageRules.hubUrl || '',
    ...(pageRules.hubUrl ? { linkText: pageRules.hubLabel || 'See all rules' } : {}),
    content: [
      <RulesList key="rules-list" rules={pageRules.rules} />,
    ],
  };
  let at = sections.findIndex((sec) => sec && sec.id === FACTS_SECTION_ID);
  if (at === -1) at = sections.findIndex((sec) => sec && sec.id === 'faq');
  if (at === -1) return [...sections, rulesSection];
  return [...sections.slice(0, at), rulesSection, ...sections.slice(at)];
};

export default RulesList;
