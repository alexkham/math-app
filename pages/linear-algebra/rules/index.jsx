// pages/linear-algebra/rules/index.jsx
// Rules hub for linear algebra: axioms, theorems, lemmas, corollaries and named rules.
// Data: app/api/db/rules/linear-algebra/ (one file per sub-section, joined by index.js)
// Body: MethodsExplorer (v8 schema). Items are built in getStaticProps.

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import MethodsExplorer from '@/app/components/examples/methods-explorer/MethodsExplorer'
import { processContent } from '@/app/utils/contentProcessor'

const SITE = 'https://www.learnmathclass.com'

// Components a rule may show on the hub (rule.visual.component, or { component } values in rule.hubTabs).
// Import and add any component here. Built in already: TeX, Refs, InfoCell, AssumesCallout, NumberedSteps, SeeAlso.
const RULE_COMPONENTS = {}

// Pilot: keep out of the index until the hub has enough rules.
const HUB_INDEXED = false

const KIND_LABEL = { axiom: 'Axiom', theorem: 'Theorem', lemma: 'Lemma', corollary: 'Corollary', rule: 'Rule' }

const humanise = (slug) => {
  const w = String(slug || '').replace(/-/g, ' ')
  return w.charAt(0).toUpperCase() + w.slice(1)
}

// { label, url } → SeeAlso item
const seeAlso = (links = []) => links.filter((l) => l && l.label).map((l) => ({ text: l.label, url: l.url || '#' }))

// Rule entry (data file) → MethodsExplorer item (v8 schema)
//   summary    prose statement ($math$ allowed)              card + detail header
//   statement  r.formula: pure LaTeX, optional               "Statement" box, display math
//   whenToUse  r.whenToUse: string or { text, refs }         "When to use" box (conditions)
//   notation   r.notation: string or { text, refs }          "Notation" box
//   kind       meta chip and "Kind" filter
//   fields     tabs, in this order:
//                r.tabs      sections from the lesson page (`+++ Label`): Proof, Example, …
//                r.hubTabs   { Label: value } hub-only tabs; a value is text, a { component, props }
//                            descriptor, or an array of both. Same label replaces the page tab.
//                r.visual    { component, props } → "Visual" tab
//                Links       SeeAlso blocks: Related definitions, Similar, In the lesson
const toItem = (r, groupLabels, categoryLabels) => {
  const kind = KIND_LABEL[r.kind] ? r.kind : 'rule'
  const group = r.group || (r.category || '').split('/')[0]
  const category = r.category || group
  const fields = {}
  ;(r.tabs || []).forEach((t) => { if (t && t.label && t.text) fields[t.label] = t.text })
  Object.entries(r.hubTabs || {}).forEach(([label, value]) => { fields[label] = value })
  if (r.visual && r.visual.component) fields['Visual'] = { component: r.visual.component, props: r.visual.props || {} }
  const links = []
  if (r.builtOn && r.builtOn.length) links.push({ component: 'SeeAlso', props: { label: 'Related definitions', items: seeAlso(r.builtOn) } })
  if (r.similar && r.similar.length) links.push({ component: 'SeeAlso', props: { label: 'Similar', items: seeAlso(r.similar) } })
  if (r.lesson && r.lesson.url) links.push({ component: 'SeeAlso', props: { label: 'In the lesson', items: [{ text: r.lesson.label || 'Open the lesson', url: r.lesson.url }] } })
  if (links.length) fields['Links'] = links
  return {
    id: r.id,
    name: r.name,
    summary: r.statement || r.summary || '',
    ...(r.formula ? { statement: r.formula } : {}),
    ...(r.whenToUse ? { whenToUse: r.whenToUse } : {}),
    ...(r.notation ? { notation: r.notation } : {}),
    kind: KIND_LABEL[kind],
    categories: [
      groupLabels[group] || humanise(group),
      ...(category !== group ? [categoryLabels[category] || humanise(category.split('/').slice(1).join(' '))] : []),
    ],
    tags: r.tags || [],
    fields,
  }
}

export async function getStaticProps() {
  const { default: data } = await import('@/app/api/db/rules/linear-algebra/index.js')

  const groupLabels = Object.fromEntries(data.groups.map((g) => [g.id, g.label]))
  const categoryLabels = Object.fromEntries((data.categories || []).map((c) => [c.id, c.label]))
  const items = data.rules.filter((r) => !r.nolist).map((r) => toItem(r, groupLabels, categoryLabels))

  const url = data.hubPath

  const seoData = {
    title: 'Linear Algebra Rules and Theorems | Learn Math Class',
    description:
      'Axioms, theorems, lemmas, corollaries and rules of linear algebra, grouped by topic, each with its statement, proof and a link to the lesson where it is used.',
    keywords: ['linear algebra theorems', 'matrix rules', 'determinant properties', 'linear algebra axioms', 'linear algebra corollaries'].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Linear Algebra Rules and Theorems',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Reference',
      about: { '@type': 'Thing', name: 'Linear algebra' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Linear algebra', item: `${SITE}/linear-algebra` },
        { '@type': 'ListItem', position: 3, name: 'Rules', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { items, seoData, schemas } }
}

const intro =
  "The axioms, theorems, lemmas, corollaries and rules of linear algebra. Each one has its statement, its proof or reason, the [definitions](!/linear-algebra/definitions) it is built on, and a link to the lesson where it is used."

export default function LinearAlgebraRulesPage({ items, seoData, schemas }) {
  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={`${SITE}${seoData.url}`} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:url" content={`${SITE}${seoData.url}`} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="robots" content={seoData.robots} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      </Head>
      <br />
      <br />
      <br />
      <br />
      <OperaSidebar side="right" sidebarWidth="45px" panelWidth="200px" iconColor="white" panelBackgroundColor="#f2f2f2" />
      <Breadcrumb />
      <br />
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px 80px', color: '#1f2937' }}>
        <h1 style={{ fontSize: '32px', lineHeight: 1.2, margin: '0 0 10px' }}>Linear Algebra Rules and Theorems</h1>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, margin: '0 0 18px' }}>{processContent(intro)}</p>
        {items.length === 0 ? (
          <p style={{ fontSize: '15px', color: '#64748b' }}>No rules yet.</p>
        ) : (
          <MethodsExplorer
            items={items}
            title="Linear algebra rules"
            searchPlaceholder="Search rules..."
            primarySidebarLabel="Topic"
            metaChips={[{ key: 'kind', label: 'Kind' }]}
            componentMap={RULE_COMPONENTS}
            defaultView="tabs"
            secondaryFacets={[
              { key: 'kind', label: 'Kind' },
              { key: 'categories', from: 'rest', label: 'Lesson', multi: true },
              { key: 'tags', label: 'Tags', multi: true },
            ]}
          />
        )}
      </div>
    </>
  )
}
