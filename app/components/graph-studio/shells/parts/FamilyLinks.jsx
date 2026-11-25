// Graph Studio — part: the home section of the function on screen
//
// The all-in-one tools accept any function. This strip says which family
// the function belongs to and links to the tools and calculators of the
// section where that family is at home (pages/functionFamilies.js):
// sin(x) → Trigonometry, x^2 - 4 → Algebra. Nothing is drawn for a
// function with no home section.
//
//   <FamilyLinks family="Trigonometric" />
//
// Props: family (the engine's family name), style.

import React from 'react';
import { familyHome } from '../../pages/functionFamilies.js';

const NAVY = '#06357A', BLUE = '#2563EB', AMBER = '#B45309', MUTED = '#64748b', BORDER = '#e2e8f0';
const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';

const chip = color => ({
  display: 'inline-block', padding: '3px 9px', fontSize: 12, fontWeight: 600, lineHeight: 1.35, fontFamily: FONT,
  color, background: '#ffffff', border: `1px solid ${color}`, borderRadius: 999, textDecoration: 'none'
});

export default function FamilyLinks({ family, style }) {
  const home = familyHome(family);
  if (!home || home.tools.length + home.calculators.length === 0) return null;
  return (
    <nav aria-label={`${home.section} tools for this function`}
      style={{ padding: '10px 12px', fontFamily: FONT, fontSize: 12.5, lineHeight: 1.45, color: MUTED, background: '#f8fafc', borderTop: `1px solid ${BORDER}`, ...(style || {}) }}>
      <div style={{ marginBottom: 6 }}>
        This is {home.word}. More in <a href={home.sectionHref} style={{ color: NAVY, fontWeight: 700, textDecoration: 'none' }}>{home.section}</a>:
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {home.tools.map(t => <a key={t.href} href={t.href} style={chip(BLUE)}>{t.name}</a>)}
        {home.calculators.map(t => <a key={t.href} href={t.href} style={chip(AMBER)}>{t.name}</a>)}
        {home.lesson && <a href={home.lesson} style={chip(MUTED)}>Lesson</a>}
      </div>
    </nav>
  );
}
