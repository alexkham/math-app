// Graph Studio — the link block under a tool
//
// Draws the ties listed in toolLinks.js for the page it is on:
//
//   on a calculator         its visual tool(s), then the all-in-one tools
//   on a visual tool        its calculator(s), then the all-in-one tools
//   on an all-in-one tool   every calculator and every visual tool, a group for each section
//
// A calculator or a visual tool also links back to the lesson pages of its topic (lessonLinks.js).
//
//   <ToolLinks url="/functions/calculators/domain-calculator" />
//
// A page that is in no pair draws nothing.

import React from 'react'
import Link from 'next/link'
import { linksFor } from './toolLinks.js'
import { lessonsOf } from './lessonLinks.js'

const LOOK = { navy: '#06357A', blue: '#2563EB', amber: '#B45309', muted: '#64748b', border: '#e2e8f0', soft: '#f8fafc', white: '#ffffff' }
const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'

function Group({ heading, items, color }) {
  if (!items.length) return null
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: LOOK.muted, marginBottom: 6 }}>{heading}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {items.map(t => (
          <Link key={t.href} href={t.href} title={t.note || t.name}
            style={{ display: 'inline-block', padding: '6px 12px', fontSize: 13.5, fontWeight: 600, lineHeight: 1.3, textDecoration: 'none', color, background: LOOK.white, border: `1px solid ${color}`, borderRadius: 999 }}>
            {t.name} <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

// the section a page belongs to, from its address: /calculus/calculators/… → Calculus
const SECTION_ORDER = ['functions', 'algebra', 'trigonometry', 'calculus', 'probability', 'complex-numbers']
const sectionOf = t => t.href.split('/')[1] || ''
const sectionName = s => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')
function bySection(items) {
  const keys = [...new Set(items.map(sectionOf))].sort((p, q) => (SECTION_ORDER.indexOf(p) + 1 || 99) - (SECTION_ORDER.indexOf(q) + 1 || 99))
  return keys.map(k => ({ key: k, name: sectionName(k), items: items.filter(t => sectionOf(t) === k) }))
}

export default function ToolLinks({ url, style }) {
  const links = linksFor(url)
  if (!links.role) return null
  const lessons = lessonsOf(url).slice(0, 4)
  const partnerHeading = links.role === 'calculator'
    ? `See it on prepared examples: visual tool${links.partners.length > 1 ? 's' : ''}`
    : `Work it out with your own input: calculator${links.partners.length > 1 ? 's' : ''}`
  return (
    <nav aria-label="Related calculators and visual tools"
      style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 32px', marginTop: 14, padding: '14px 16px', background: LOOK.soft, border: `1px solid ${LOOK.border}`, borderRadius: 10, fontFamily: FONT, ...(style || {}) }}>
      {links.role === 'all-in-one' ? (
        <>
          {/* every calculator and every visual tool, a group for each section */}
          {bySection(links.calculators).map(g => <Group key={'c-' + g.key} heading={`${g.name} calculators`} items={g.items} color={LOOK.blue} />)}
          {bySection(links.tools).map(g => <Group key={'t-' + g.key} heading={`${g.name} visual tools`} items={g.items} color={LOOK.navy} />)}
          <Group heading="The other all-in-one tool" items={links.allInOne} color={LOOK.amber} />
        </>
      ) : (
        <>
          <Group heading={partnerHeading} items={links.partners} color={links.role === 'calculator' ? LOOK.navy : LOOK.blue} />
          <Group heading="Everything together: all-in-one tools" items={links.allInOne} color={LOOK.amber} />
          {/* the lesson pages where the topic is taught (lessonLinks.js); the first four when there are many */}
          <Group heading={`Read the theory: lesson${lessons.length > 1 ? 's' : ''}`} items={lessons} color={LOOK.muted} />
        </>
      )}
    </nav>
  )
}
