// placeFacts.jsx
// Places facts inside lesson text. Added in this project (not part of the original pack).
//
// In a section's text (a string), write a marker where the fact goes:
//
//   @fact[at-most-one-y-intercept]@                      standalone fact (layout 'expanded')
//
//   @fact[at-most-one-y-intercept
//   The paragraph this fact belongs to…]@                side remark: the paragraph on the left,
//                                                        the fact on the right (layout 'aside')
//
//   @fact[some-id,layout:tabs,label:Remark]@             options after the id: layout, label
//
// The fact's content comes from the facts data file (getPageFactData in getStaticProps).
// In the page component:
//
//   const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)
//
// Each string that holds markers is split into text, <FactWidget>, text. Other content is untouched.

import React from 'react';
import FactWidget from './FactWidget';

const MARKER = /@fact\[([a-z0-9-]+)((?:,[a-z]+:[^\n\],]*)*)[ \t]*\n?([\s\S]*?)\]@/g;

const splitText = (text, data, components, keyBase) => {
  if (typeof text !== 'string' || text.indexOf('@fact[') === -1) return [text];
  const out = [];
  let last = 0;
  let m;
  MARKER.lastIndex = 0;
  while ((m = MARKER.exec(text))) {
    const before = text.slice(last, m.index);
    if (before.trim()) out.push(before);
    const [, id, rawOpts, body] = m;
    const opts = Object.fromEntries(
      rawOpts.split(',').filter(Boolean).map((o) => [o.slice(0, o.indexOf(':')).trim(), o.slice(o.indexOf(':') + 1).trim()]),
    );
    const lead = body.trim();
    out.push(
      <FactWidget
        key={`${keyBase}-fact-${id}`}
        id={id}
        data={data}
        components={components}
        layout={opts.layout || (lead ? 'aside' : 'expanded')}
        {...(opts.label !== undefined ? { label: opts.label } : {})}
        {...(lead ? { lead } : {})}
      />,
    );
    last = m.index + m[0].length;
  }
  const rest = text.slice(last);
  if (rest.trim()) out.push(rest);
  return out;
};

const placeInContent = (content, data, components, keyBase) => {
  if (typeof content === 'string') {
    const parts = splitText(content, data, components, keyBase);
    return parts.length === 1 && parts[0] === content ? content : parts;
  }
  if (Array.isArray(content)) {
    return content.flatMap((item, i) => (typeof item === 'string' ? splitText(item, data, components, `${keyBase}-${i}`) : [item]));
  }
  return content;
};

export const withFactWidgets = (sections, pageFactData, components = {}) => {
  if (!Array.isArray(sections) || !pageFactData) return sections;
  return sections.map((section, i) => {
    if (!section || !section.content) return section;
    const content = placeInContent(section.content, pageFactData, components, section.id || `s${i}`);
    return content === section.content ? section : { ...section, content };
  });
};
