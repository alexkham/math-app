// FactsList.jsx
// The card inside the "Facts on this page" section (added with withFactsSection below).
// Data comes from getStaticProps (getPageFacts), so the list is in the static HTML.
//   facts     [{ id, title, summary, builton: [{ label, url }] }]
// Each item: title, one-line summary, "In context" anchor link, Related definitions links.

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { FACT_COLORS, FACTS_MIN, FACTS_SECTION_ID, FACT_LIST_LINK_ATTR } from '@/app/utils/factBlocks.mjs';

const C = FACT_COLORS;
const linkStyle = { color: C.link, textDecoration: 'none' };

const FactsList = ({ facts = [] }) => {
  if (!facts.length) return null;

  return (
    <div style={{ border: `1px solid ${C.main}`, borderRadius: '10px', background: '#ffffff', overflow: 'hidden' }}>
      {/* Shows the "All facts on this page" link inside every fact block of this page. */}
      <style dangerouslySetInnerHTML={{ __html: `[${FACT_LIST_LINK_ATTR}]{display:block !important}` }} />
      <div style={{ padding: '10px 18px', background: C.bg, borderBottom: `1px solid ${C.soft}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '13px', color: C.title, fontWeight: 600 }}>
          {facts.length} facts on this page
        </span>
      </div>
      <ol style={{ margin: 0, padding: '6px 18px 10px 42px', lineHeight: 1.55, color: C.title }}>
        {facts.map((fact, i) => (
          <li key={fact.id} style={{ padding: '10px 0', borderBottom: i === facts.length - 1 ? 'none' : '1px solid #EEF2F7' }}>
            <div style={{ fontWeight: 700, color: C.title }}>
              {processContent(fact.title)}
              {(fact.interactive || fact.hasDetails) && (
                <span style={{ fontSize: '11px', fontWeight: 600, color: C.main, background: C.soft, borderRadius: '10px', padding: '1px 7px', marginLeft: '8px', whiteSpace: 'nowrap' }}>
                  {fact.interactive ? 'interactive' : 'explanation'}
                </span>
              )}
            </div>
            {fact.summary && (
              <div style={{ fontSize: '14px', color: '#374151' }}>{processContent(fact.summary)}</div>
            )}
            <div style={{ fontSize: '12.5px', marginTop: '3px' }}>
              <a href={`#${fact.id}`} style={linkStyle}>In context &#8599;</a>
              {fact.builton.length > 0 && <span style={{ color: '#cbd5e1', margin: '0 6px' }}>|</span>}
              {fact.builton.map((l, j) => (
                <React.Fragment key={`${fact.id}-b-${j}`}>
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

// Adds a "Facts on this page" section to a page's sections array, right before the FAQ
// section (id 'faq'), or at the end when there is no FAQ. The same array feeds
// <SectionTableOfContents> and <Sections>, so the section is in the side menu too.
// pageFacts is the result of getPageFacts(); null (fewer than FACTS_MIN facts) adds nothing.
// The section's `link` is the subject facts hub (pageFacts.hubUrl).
export const withFactsSection = (sections, pageFacts, { id = FACTS_SECTION_ID, title = 'Facts on this page' } = {}) => {
  if (!pageFacts || !Array.isArray(pageFacts.facts) || pageFacts.facts.length < FACTS_MIN) return sections;
  const factsSection = {
    id,
    title,
    link: pageFacts.hubUrl || '', // Sections renders it as the section's link to the facts hub
    ...(pageFacts.hubUrl ? { linkText: pageFacts.hubLabel || 'See all facts' } : {}),
    content: [
      <FactsList key="facts-list" facts={pageFacts.facts} />,
    ],
  };
  const faqIndex = sections.findIndex((sec) => sec && sec.id === 'faq');
  if (faqIndex === -1) return [...sections, factsSection];
  return [...sections.slice(0, faqIndex), factsSection, ...sections.slice(faqIndex)];
};

export default FactsList;
