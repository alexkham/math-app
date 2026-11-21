// Graph Studio — shell part: teaching text
//
// The text of an explanation, given as lines:
//   $…$            math, typeset
//   **…**          bold (math inside it goes in $…$ too)
//   "- " first     a list item
//   "### " first   a small heading
//   anything else  a paragraph
//
//   <RichText lines={['Slides **up** when $k > 0$.', '- one', '- two']} />
//
// Used by the shells that teach (Concept tool, Scenario player).

import React from 'react';
import MathText from './MathText.jsx';

const NAVY = '#06357A', MUTED = '#64748b';

export function Heading({ children }) {
  return <div style={{ margin: '14px 0 6px', fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: MUTED }}>{children}</div>;
}

function Inline({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (
    part.startsWith('**') && part.endsWith('**') && part.length > 4
      ? <strong key={i} style={{ color: NAVY }}><MathText text={part.slice(2, -2)} /></strong>
      : <MathText key={i} text={part} />
  ));
}

export default function RichText({ lines }) {
  const blocks = [];
  for (const line of lines || []) {
    if (!line) continue;
    if (line.startsWith('### ')) blocks.push({ h: line.slice(4) });
    else if (line.startsWith('- ')) {
      const last = blocks[blocks.length - 1];
      if (last && last.list) last.list.push(line.slice(2)); else blocks.push({ list: [line.slice(2)] });
    } else blocks.push({ p: line });
  }
  return blocks.map((b, i) => (b.h
    ? <Heading key={i}>{b.h}</Heading>
    : b.list
      ? <ul key={i} style={{ margin: '4px 0 8px', paddingLeft: 20 }}>{b.list.map((t, j) => <li key={j} style={{ margin: '3px 0' }}><Inline text={t} /></li>)}</ul>
      : <p key={i} style={{ margin: '0 0 8px' }}><Inline text={b.p} /></p>));
}
