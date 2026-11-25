// Graph Studio — the link block on a lesson page
//
// Draws what lessonLinks.js lists for the lesson it is on: the calculators
// that work the topic out for the reader's own input, the visual tools that
// show it on prepared examples, and (where the lesson is about functions)
// the two all-in-one tools.
//
//   <LessonLinks url="/functions/domain" />
//
// A lesson that is not in the table draws nothing.

import React from 'react'
import Link from 'next/link'
import { lessonLinksFor } from './lessonLinks.js'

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

export default function LessonLinks({ url, style }) {
  const links = lessonLinksFor(url)
  if (!links || links.calculators.length + links.tools.length + links.allInOne.length === 0) return null
  return (
    <nav aria-label="Calculators and visual tools for this lesson"
      style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 32px', maxWidth: 1100, margin: '18px auto', padding: '14px 16px', boxSizing: 'border-box', background: LOOK.soft, border: `1px solid ${LOOK.border}`, borderRadius: 10, fontFamily: FONT, ...(style || {}) }}>
      <Group heading={`Work it out with your own input: calculator${links.calculators.length > 1 ? 's' : ''}`} items={links.calculators} color={LOOK.blue} />
      <Group heading={`See it on prepared examples: visual tool${links.tools.length > 1 ? 's' : ''}`} items={links.tools} color={LOOK.navy} />
      <Group heading="Any function: all-in-one tools" items={links.allInOne} color={LOOK.amber} />
    </nav>
  )
}
