// pages/combinatorics/rules/index.jsx
// Rules hub for combinatorics: theorems, lemmas, corollaries, claims and named rules (topics: counting; binomial coefficients; inclusion–exclusion).
// Data: app/api/db/rules/combinatorics/ (one file per sub-section, joined by index.js)
// Body: MethodsExplorer (v8 schema). Items are built in getStaticProps.

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import MethodsExplorer from '@/app/components/examples/methods-explorer/MethodsExplorer'
import { processContent } from '@/app/utils/contentProcessor'
// Pictures used by the rules (the same ones as on the lesson pages)
import AreaScaling from '@/app/components/page-components/rules/pictures/AreaScaling'
import AssociativeRoutes from '@/app/components/page-components/rules/pictures/AssociativeRoutes'
import CancelFactor from '@/app/components/page-components/rules/pictures/CancelFactor'
import ColumnCombination from '@/app/components/page-components/rules/pictures/ColumnCombination'
import DiagonalScaling from '@/app/components/page-components/rules/pictures/DiagonalScaling'
import DistributiveRoutes from '@/app/components/page-components/rules/pictures/DistributiveRoutes'
import EchelonRows from '@/app/components/page-components/rules/pictures/EchelonRows'
import ElementaryFactors from '@/app/components/page-components/rules/pictures/ElementaryFactors'
import IdentitySides from '@/app/components/page-components/rules/pictures/IdentitySides'
import InverseRoutes from '@/app/components/page-components/rules/pictures/InverseRoutes'
import InverseTwice from '@/app/components/page-components/rules/pictures/InverseTwice'
import PivotFreeColumns from '@/app/components/page-components/rules/pictures/PivotFreeColumns'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import PowerGrouping from '@/app/components/page-components/rules/pictures/PowerGrouping'
import ProductLine from '@/app/components/page-components/rules/pictures/ProductLine'
import ProductRoutes from '@/app/components/page-components/rules/pictures/ProductRoutes'
import RankByPivots from '@/app/components/page-components/rules/pictures/RankByPivots'
import ReducesToIdentity from '@/app/components/page-components/rules/pictures/ReducesToIdentity'
import RowEquivalence from '@/app/components/page-components/rules/pictures/RowEquivalence'
import RowOperationRoutes from '@/app/components/page-components/rules/pictures/RowOperationRoutes'
import ScalarTransposeRoutes from '@/app/components/page-components/rules/pictures/ScalarTransposeRoutes'
import SumRoutes from '@/app/components/page-components/rules/pictures/SumRoutes'
import SumShape from '@/app/components/page-components/rules/pictures/SumShape'
import TransposeTwice from '@/app/components/page-components/rules/pictures/TransposeTwice'
import ZeroLineSingular from '@/app/components/page-components/rules/pictures/ZeroLineSingular'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'
import ConditionMap from '@/app/components/page-components/rules/theorem/ConditionMap'
import MatrixShapes from '@/app/components/page-components/rules/theorem/MatrixShapes'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "All counting rules and theorems of combinatorics on one page, grouped by topic: counting principles, permutations and combinations, binomial coefficients and the binomial theorem, inclusion–exclusion. Each rule gives its exact statement, a worked picture, a proof and a link to the lesson where it is used.",

  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="4" height="64" fill="#185FA5"/><rect x="16" y="13" width="31.2" height="8" rx="2" fill="#185FA5"/><text x="31.6" y="19" font-family="Georgia,serif" font-size="4.8" fill="#ffffff" text-anchor="middle" font-weight="700">THEOREM</text><text x="42" y="36" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">|z&#8321;z&#8322;| = |z&#8321;||z&#8322;|</text><text x="42" y="50" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">z&#183;z&#772; = |z|&#178;</text><line x1="16" y1="58" x2="66" y2="58" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><text x="41" y="67" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">statement · proof</text></svg>`,
}

const SITE = 'https://www.learnmathclass.com'

// Components a rule may show on the hub (rule.visual.component, or { component } values in rule.hubTabs).
// Import and add any component here. Built in already: TeX, Refs, InfoCell, AssumesCallout, NumberedSteps, SeeAlso.
const RULE_COMPONENTS = { VennRegions, AreaScaling, AssociativeRoutes, CancelFactor, ColumnCombination, DiagonalScaling, DistributiveRoutes, EchelonRows, ElementaryFactors, IdentitySides, InverseRoutes, InverseTwice, PivotFreeColumns, PlaneVectors, PowerGrouping, ProductLine, ProductRoutes, RankByPivots, ReducesToIdentity, RowEquivalence, RowOperationRoutes, ScalarTransposeRoutes, SumRoutes, SumShape, TransposeTwice, ZeroLineSingular, MatrixSteps, ConditionMap, MatrixShapes, FunctionGraph }

// Pilot: keep out of the index until the hub has enough rules.
const HUB_INDEXED = false

const KIND_LABEL = { axiom: 'Axiom', theorem: 'Theorem', lemma: 'Lemma', corollary: 'Corollary', claim: 'Claim', rule: 'Rule' }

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
//                explanation "Explanation" tab, first, open by default: the lesson's Meaning text and pictures,
//                            Example and Watch out of every point (from r.display)
//                r.proof     "Proof" tab (r.proofIdea: "Proof idea" tab, for theorems beyond the course)
//                r.tabs      sections from the lesson page (`+++ Label`): Proof, Example, …
//                r.converse  "Converse" tab: does the reverse statement hold
//                r.hubTabs   { Label: value } hub-only tabs; a value is text, a { component, props }
//                            descriptor, or an array of both. Same label replaces the page tab.
//                r.visual    { component, props } → "Visual" tab
//                Links       SeeAlso blocks: Proof uses (r.uses: rule ids), Used by (built from all r.uses),
//                            Related definitions, Similar, In the lesson
// The hub opens a rule from its address: /combinatorics/rules#<rule id>.
// The lesson's explanation of the rule (r.display): for each point its Meaning text and pictures,
// then its Example and Watch out, under a small heading. Same data as the lesson page.
const explanation = (r) => {
  const sts = (r.display && r.display.statements) || []
  const out = []
  sts.forEach((st) => {
    const tabs = (st.tabs || []).filter((t) => t && t.content)
    if (!tabs.length) return
    if (sts.length > 1 && st.label) out.push(`**${st.label}**`)
    tabs.forEach((t) => {
      if (t.title && t.title !== 'Meaning') out.push(`**${t.title}**`)
      out.push(...(Array.isArray(t.content) ? t.content : [t.content]))
    })
  })
  return out
}
const ruleLink = (rule) => ({ text: rule.name, url: `#${rule.id}` })
const toItem = (r, groupLabels, categoryLabels, byId, usedBy) => {
  const kind = KIND_LABEL[r.kind] ? r.kind : 'rule'
  const group = r.group || (r.category || '').split('/')[0]
  const category = r.category || group
  const fields = {}
  const expl = explanation(r)
  if (expl.length) fields['Explanation'] = expl
  if (r.proof) fields['Proof'] = r.proof
  if (r.proofIdea) fields['Proof idea'] = r.proofIdea
  ;(r.tabs || []).forEach((t) => { if (t && t.label && t.text) fields[t.label] = t.text })
  if (r.converse) fields['Converse'] = r.converse
  Object.entries(r.hubTabs || {}).forEach(([label, value]) => { fields[label] = value })
  if (r.visual && r.visual.component) fields['Visual'] = { component: r.visual.component, props: r.visual.props || {} }
  const links = []
  const uses = (r.uses || []).map((id) => byId[id]).filter(Boolean)
  if (uses.length) links.push({ component: 'SeeAlso', props: { label: 'Proof uses', items: uses.map(ruleLink) } })
  const users = (usedBy[r.id] || []).map((id) => byId[id]).filter(Boolean)
  if (users.length) links.push({ component: 'SeeAlso', props: { label: 'Used by', items: users.map(ruleLink) } })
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
  const { default: data } = await import('@/app/api/db/rules/combinatorics/index.js')

  const groupLabels = Object.fromEntries(data.groups.map((g) => [g.id, g.label]))
  const categoryLabels = Object.fromEntries((data.categories || []).map((c) => [c.id, c.label]))
  const byId = Object.fromEntries(data.rules.map((r) => [r.id, r]))
  const usedBy = {}
  data.rules.forEach((r) => (r.uses || []).forEach((id) => { (usedBy[id] = usedBy[id] || []).push(r.id) }))
  const items = data.rules.filter((r) => !r.nolist).map((r) => toItem(r, groupLabels, categoryLabels, byId, usedBy))

  const url = data.hubPath

  const seoData = {
    title: 'Combinatorics Rules and Theorems | Learn Math Class',
    description:
      'Theorems, lemmas, corollaries and claims of combinatorics, grouped by topic, each with its statement, explanation, proof and a link to the lesson where it is used.',
    keywords: ['counting principles', 'permutation formula', 'combination formula', 'binomial theorem', 'pascal rule', 'inclusion-exclusion principle', 'derangements'].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Combinatorics Rules and Theorems',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Reference',
      about: { '@type': 'Thing', name: 'Combinatorics' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Combinatorics', item: `${SITE}/combinatorics` },
        { '@type': 'ListItem', position: 3, name: 'Rules', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { items, seoData, schemas } }
}

const intro =
  "The theorems, lemmas, corollaries and claims of combinatorics. Each one has its statement, an explanation with a picture, its proof, the [definitions](!/combinatorics/definitions) it is built on, and a link to the lesson where it is used."

export default function CombinatoricsRulesPage({ items, seoData, schemas }) {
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
      {/* Full width: only the title and the intro keep a reading width. 70px on the right leaves room for the sidebar. */}
      <div style={{ padding: '0 70px 80px 24px', color: '#1f2937' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '32px', lineHeight: 1.2, margin: '0 0 10px' }}>Combinatorics Rules and Theorems</h1>
          <p style={{ fontSize: '16.5px', lineHeight: 1.6, margin: '0 0 18px' }}>{processContent(intro)}</p>
        </div>
        {items.length === 0 ? (
          <p style={{ fontSize: '15px', color: '#64748b' }}>No rules yet.</p>
        ) : (
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <MethodsExplorer
            items={items}
            title="Combinatorics rules"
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
          </div>
        )}
      </div>
    </>
  )
}
