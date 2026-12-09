// tables-optimized: v4 | 2026-05-24 | 3 tables (obj4 aggregation, obj5 aggregation, obj8 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The standard integrals worth knowing by heart: powers, exponentials, trigonometric functions, inverse trigonometric forms such as arctan and arcsin, and integrals that lead to logarithms. Each comes with how it is found, including the secant integral, and a master reference table.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">&#8747; x&#8319; dx = x&#8319;&#8314;&#185;/(n+1)</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#8747; e&#739; dx = e&#739;</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#8747; 1/x dx = ln|x|</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">&#8747; 1/(1+x&#178;) = arctan x</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Inverse Trigonometric Forms"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Integrand","features":[{"id":"c1","name":"Antiderivative","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"1 / (1 + x²)","values":{"c1":"arctan x + C","c2":"base form (a = 1)"}},{"id":"r2","name":"1 / √(1 − x²)","values":{"c1":"arcsin x + C","c2":"base form (a = 1); valid on |x| < 1"}},{"id":"r3","name":"1 / (x · √(x² − 1))","values":{"c1":"arcsec |x| + C","c2":"absolute value handles both x > 1 and x < −1"}},{"id":"r4","name":"1 / (a² + x²)","values":{"c1":"(1/a) arctan(x/a) + C","c2":"generalization with a > 0"}},{"id":"r5","name":"1 / √(a² − x²)","values":{"c1":"arcsin(x/a) + C","c2":"generalization with a > 0; valid on |x| < a"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Trigonometric Functions"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Integrand","features":[{"id":"c1","name":"Antiderivative","type":"text"},{"id":"c2","name":"Reverses derivative of","type":"text"}],"items":[{"id":"r1","name":"sin x","values":{"c1":"−cos x + C","c2":"cos x (which gives −sin x)"}},{"id":"r2","name":"cos x","values":{"c1":"sin x + C","c2":"sin x"}},{"id":"r3","name":"sec² x","values":{"c1":"tan x + C","c2":"tan x"}},{"id":"r4","name":"csc² x","values":{"c1":"−cot x + C","c2":"cot x (which gives −csc² x)"}},{"id":"r5","name":"sec x · tan x","values":{"c1":"sec x + C","c2":"sec x"}},{"id":"r6","name":"csc x · cot x","values":{"c1":"−csc x + C","c2":"csc x (which gives −csc x cot x)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Integrate powers of sine and cosine", href: "/calculus/integrals/techniques/trig-powers-integrals", desc: "Odd power: save one factor and substitute. Even powers: reduce the power with half angles.", level: "composite", here: "#4" },
    ] },
    { title: "More integration techniques", items: [
      { skill: "Integrate the basic trig functions", href: "/calculus/integrals/techniques#trig-integrals", desc: "A plain $\\sin x$, $\\cos x$, $\\sec^2 x$, $\\sec x\\tan x$, $\\csc^2 x$ or $\\csc x\\cot x$, or $\\tan x$ and $\\sec x$ via their logarithmic antiderivatives.", level: "atomic" },
      { skill: "Use trigonometric substitution", href: "/calculus/integrals/techniques/trig-substitution", desc: "Remove $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$ or $\\sqrt{x^2 - a^2}$ with $x = a\\sin\\theta$, $a\\tan\\theta$ or $a\\sec\\theta$.", level: "composite" },
      { skill: "Integrate by u-substitution", href: "/calculus/integrals/techniques/u-substitution", desc: "Undo the chain rule: an inner function whose derivative is also in the integrand.", level: "composite" },
      { skill: "Choose the right integration technique", href: "/calculus/integrals/techniques/which-integration-technique", desc: "A decision tree from the shape of the integrand to the right technique.", level: "strategy" },
    ] },
  ],
  hub: { href: "/calculus/integrals/techniques", label: "All integration techniques" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/integrals/special')
const keyWords = [
  "special integrals",
  "integral formulas",
  "basic integration formulas",
  "power rule integration",
  "integral of x^n",
  "exponential integral",
  "trigonometric integrals",
  "integral of sin cos",
  "inverse trig integrals",
  "arctan integral",
  "arcsin integral",
  "logarithmic integrals",
  "integral of tan x",
  "integral of sec x",
  "integration table"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj4 — aggregation: the six basic trigonometric integrals
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Integrand</th>
      <th style="${tableHeaders.aggregation}">Antiderivative</th>
      <th style="${tableHeaders.aggregation}">Reverses derivative of</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−cos x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos x (which gives −sin x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec² x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc² x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−cot x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cot x (which gives −csc² x)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec x · tan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">csc x · cot x</td>
      <td style="padding: 12px 15px; color: #34495e;">−csc x + C</td>
      <td style="padding: 12px 15px; color: #34495e;">csc x (which gives −csc x cot x)</td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation: inverse trigonometric integral forms
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Integrand</th>
      <th style="${tableHeaders.aggregation}">Antiderivative</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 / (1 + x²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arctan x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">base form (a = 1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 / √(1 − x²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">base form (a = 1); valid on |x| &lt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 / (x · √(x² − 1))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsec |x| + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absolute value handles both x &gt; 1 and x &lt; −1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 / (a² + x²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1/a) arctan(x/a) + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">generalization with a &gt; 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 / √(a² − x²)</td>
      <td style="padding: 12px 15px; color: #34495e;">arcsin(x/a) + C</td>
      <td style="padding: 12px 15px; color: #34495e;">generalization with a &gt; 0; valid on |x| &lt; a</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: master special-integrals reference
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Family</th>
      <th style="${tableHeaders.summary}">Integrand</th>
      <th style="${tableHeaders.summary}">Antiderivative (+ C)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>n</sup>&nbsp;&nbsp;(n ≠ −1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>n+1</sup> / (n + 1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln |x|</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>x</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>x</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup>&nbsp;&nbsp;(a &gt; 0, a ≠ 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup> / ln a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>kx</sup>&nbsp;&nbsp;(k ≠ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>kx</sup> / k</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−cos x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec² x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">csc² x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−cot x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x · tan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">csc x · cot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−csc x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trig</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / (1 + x²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arctan x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trig</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / √(1 − x²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trig</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / (x · √(x² − 1))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsec |x|</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ln x − x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic pattern</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(x) / f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln |f(x)|</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trig → log</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−ln |cos x| &nbsp;=&nbsp; ln |sec x|</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trig → log</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln |sin x|</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trig → log</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln |sec x + tan x|</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Trig → log</td>
      <td style="padding: 12px 15px; color: #34495e;">csc x</td>
      <td style="padding: 12px 15px; color: #34495e;">−ln |csc x + cot x| &nbsp;=&nbsp; ln |csc x − cot x|</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   // ─── /calculus/integrals/special ──────────────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Antiderivative](!/calculus/definitions#antiderivative) — each formula reverses a known derivative
// - [Indefinite Integral](!/calculus/definitions#indefinite_integral) — the notation $\\int f(x)\\,dx = F(x) + C$
// - [Integrand](!/calculus/definitions#integrand) — recognizing the integrand's form selects the formula`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `Why Memorize Special Integrals?`,
//     content: `
// Integration techniques transform unfamiliar integrals into recognizable ones. These standard forms are the targets.

// Knowing them provides:

// - Speed—instant recognition eliminates derivation
// - Building blocks—complex integrals reduce to combinations of simple ones
// - Verification—differentiate to confirm correctness
// - Pattern anchors—guide technique selection by identifying what form to aim for

// Each formula inverts a differentiation rule. Mastery of derivatives implies knowledge of these integrals.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj2: {
//     title: `Power Functions`,
//     content: `
// The power rule for integration:

// $$\\int x^n\\, dx = \\frac{x^{n+1}}{n+1} + C \\qquad (n \\neq -1)$$

// The exponent increases by one; divide by the new exponent.

// The exception $n = -1$ is critical:

// $$\\int x^{-1}\\, dx = \\int \\frac{1}{x}\\, dx = \\ln|x| + C$$

// The absolute value ensures validity for negative $x$. For $x > 0$, the antiderivative is $\\ln x$; for $x < 0$, it is $\\ln(-x)$. Both cases combine into $\\ln|x|$.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj3: {
//     title: `Exponential Functions`,
//     content: `
// The exponential function is its own antiderivative:

// $$\\int e^x\\, dx = e^x + C$$

// For other bases:

// $$\\int a^x\\, dx = \\frac{a^x}{\\ln a} + C \\qquad (a > 0,\\, a \\neq 1)$$

// The factor $1/\\ln a$ compensates for the chain rule in $(a^x)' = a^x \\ln a$.

// With a linear argument:

// $$\\int e^{kx}\\, dx = \\frac{e^{kx}}{k} + C$$
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj4: {
//     title: `Trigonometric Functions`,
//     content: `
// Basic trigonometric integrals:

// $$\\int \\sin x\\, dx = -\\cos x + C$$

// $$\\int \\cos x\\, dx = \\sin x + C$$

// $$\\int \\sec^2 x\\, dx = \\tan x + C$$

// $$\\int \\csc^2 x\\, dx = -\\cot x + C$$

// $$\\int \\sec x \\tan x\\, dx = \\sec x + C$$

// $$\\int \\csc x \\cot x\\, dx = -\\csc x + C$$

// Each reverses a standard derivative. The negative signs in $\\sin x$ and $\\csc^2 x$ integrals reflect the negatives in $(\\cos x)' = -\\sin x$ and $(\\cot x)' = -\\csc^2 x$.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj5: {
//     title: `Inverse Trigonometric Forms`,
//     content: `
// These integrals produce inverse trigonometric functions:

// $$\\int \\frac{1}{1 + x^2}\\, dx = \\arctan x + C$$

// $$\\int \\frac{1}{\\sqrt{1 - x^2}}\\, dx = \\arcsin x + C$$

// $$\\int \\frac{1}{x\\sqrt{x^2 - 1}}\\, dx = \\text{arcsec}\\,|x| + C$$

// More generally, with constant $a > 0$:

// $$\\int \\frac{1}{a^2 + x^2}\\, dx = \\frac{1}{a}\\arctan\\frac{x}{a} + C$$

// $$\\int \\frac{1}{\\sqrt{a^2 - x^2}}\\, dx = \\arcsin\\frac{x}{a} + C$$
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj6: {
//     title: `Logarithmic Integrals`,
//     content: `
// The logarithm itself requires integration by parts:

// $$\\int \\ln x\\, dx = x\\ln x - x + C$$

// A crucial pattern recognizes when integrands have the form $f'(x)/f(x)$:

// $$\\int \\frac{f'(x)}{f(x)}\\, dx = \\ln|f(x)| + C$$

// This pattern appears frequently in disguise.

// **Example:**

// $$\\int \\tan x\\, dx = \\int \\frac{\\sin x}{\\cos x}\\, dx = -\\ln|\\cos x| + C$$

// Here $f(x) = \\cos x$ and $f'(x) = -\\sin x$, so the integrand is $-f'(x)/f(x)$.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj7: {
//     title: `Integrals Leading to Logarithms`,
//     content: `
// Several standard integrals produce logarithms:

// $$\\int \\tan x\\, dx = -\\ln|\\cos x| + C = \\ln|\\sec x| + C$$

// $$\\int \\cot x\\, dx = \\ln|\\sin x| + C$$

// $$\\int \\sec x\\, dx = \\ln|\\sec x + \\tan x| + C$$

// $$\\int \\csc x\\, dx = -\\ln|\\csc x + \\cot x| + C = \\ln|\\csc x - \\cot x| + C$$

// The $\\sec x$ and $\\csc x$ integrals are less obvious—they require multiplying by clever forms of $1$ to create the $f'/f$ pattern.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj8: {
//     title: `Master Reference: All Special Integrals at a Glance`,
//     content: `
// The formulas covered in the sections above all share the same role: standard endpoints that techniques aim to reach. The master reference below collects every formula on this page in one place, grouped by family so that scanning by integrand form returns the matching antiderivative directly. Use it as a lookup card while working integrals — the section above each row supplies the derivation and the context.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   }
// };

// formulas-optimized: v1 | 2026-06-09 | 19 callouts (obj2, obj3, obj4, obj5, obj6, obj7)
// Concept introduction (section 1, "Why Memorize Special Integrals?") —
// template A, definition last. Running instance: four familiar derivatives
// read backwards as integrals. Old obj1 text is kept in sectionsContent.obj1,
// unused; its three passages and list are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciReverseTable = ciTableOpen(['derivative you know', 'integral it gives']) +
  ciRow(['(x³/3)′ = x²', '∫ x² dx = x³/3 + C']) +
  ciRow(['(sin x)′ = cos x', '∫ cos x dx = sin x + C'], { shade: true }) +
  ciRow(['(eˣ)′ = eˣ', '∫ eˣ dx = eˣ + C']) +
  ciRow(['(arctan x)′ = 1/(1 + x²)', '∫ 1/(1 + x²) dx = arctan x + C'], { shade: true, last: true, color: '#2563EB', cols: [1] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/integrals/special ──────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Antiderivative](!/calculus/definitions#antiderivative) — each formula reverses a known derivative
- [Indefinite Integral](!/calculus/definitions#indefinite_integral) — the notation $\\int f(x)\\,dx = F(x) + C$
- [Integrand](!/calculus/definitions#integrand) — recognizing the integrand's form selects the formula`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Why Memorize Special Integrals?`,
    content: `
Integration techniques transform unfamiliar integrals into recognizable ones. These standard forms are the targets.

Knowing them provides:

- Speed—instant recognition eliminates derivation
- Building blocks—complex integrals reduce to combinations of simple ones
- Verification—differentiate to confirm correctness
- Pattern anchors—guide technique selection by identifying what form to aim for

Each formula inverts a differentiation rule. Mastery of derivatives implies knowledge of these integrals.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj2: {
    title: `Power Functions`,
    content: `
The power rule for integration:`,
  contentAfterRule1: `
The exponent increases by one; divide by the new exponent.

The exception $n = -1$ is critical:`,
  contentAfterRule1AfterRule2: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

The absolute value ensures validity for negative $x$. For $x > 0$, the antiderivative is $\\ln x$; for $x < 0$, it is $\\ln(-x)$. Both cases combine into $\\ln|x|$.

@academic[pitfall,aside:true,width:35%:Using ln for every reciprocal
Writing $\\int \\frac{1}{x^2}\\, dx = \\ln(x^2) + C$ gives a function whose derivative is $\\frac{2}{x}$, not $\\frac{1}{x^2}$. As $x^{-2}$, the power rule gives $\\frac{x^{-1}}{-1} + C = -\\frac{1}{x} + C$.
[Read more](!#pitfall-using-ln-for-every-reciprocal)]@

The logarithm belongs to the exponent $-1$ alone. Other reciprocals of powers, such as $\\frac{1}{x^2} = x^{-2}$ or $\\frac{1}{\\sqrt{x}} = x^{-1/2}$, are first rewritten with a negative exponent and then fall under the power rule, so their antiderivatives are again powers of $x$.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj3: {
    title: `Exponential Functions`,
    content: `
The exponential function is its own antiderivative:`,
  contentAfterRule3: `
For other bases:`,
  contentAfterRule3AfterRule4: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

The factor $1/\\ln a$ compensates for the chain rule in $(a^x)' = a^x \\ln a$.

With a linear argument:`,
  contentAfterRule3AfterRule4AfterRule5: `
@academic[pitfall,aside:true,width:35%:Forgetting the 1/k
Writing $\\int e^{3x}\\, dx = e^{3x} + C$ gives a function whose derivative is $3e^{3x}$, three times the integrand. Dividing by the inner constant gives $\\frac{e^{3x}}{3} + C$.
[Read more](!#pitfall-forgetting-the-1-k)]@

The factor $\\frac{1}{k}$ does the same job as $\\frac{1}{\\ln a}$ above. Differentiating $e^{kx}$ by the chain rule brings down the constant $k$, the derivative of the inner $kx$, and the antiderivative divides that constant back out. Any linear argument $kx + b$ behaves the same way, since its derivative is the constant $k$.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj4: {
    title: `Trigonometric Functions`,
    content: `
Basic trigonometric integrals:`,
  contentAfterRule6: ``,
  contentAfterRule6AfterRule7: ``,
  contentAfterRule6AfterRule7AfterRule8: ``,
  contentAfterRule6AfterRule7AfterRule8AfterRule9: ``,
  contentAfterRule6AfterRule7AfterRule8AfterRule9AfterRule10: ``,
  contentAfterRule6AfterRule7AfterRule8AfterRule9AfterRule10AfterRule11: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Integrating sin x to cos x
Writing $\\int \\sin x\\, dx = \\cos x + C$ gives a function whose derivative is $-\\sin x$, the integrand with the wrong sign. The antiderivative is $-\\cos x + C$.
[Read more](!#pitfall-integrating-sin-x-to-cos-x)]@

Each reverses a standard derivative. The negative signs in $\\sin x$ and $\\csc^2 x$ integrals reflect the negatives in $(\\cos x)' = -\\sin x$ and $(\\cot x)' = -\\csc^2 x$.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj5: {
    title: `Inverse Trigonometric Forms`,
    content: `
These integrals produce inverse trigonometric functions:`,
  contentAfterRule12: ``,
  contentAfterRule12AfterRule13: ``,
  contentAfterRule12AfterRule13AfterRule14: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

More generally, with constant $a > 0$:

@academic[formula_callout:Arctangent Form
$$\\int \\frac{1}{a^2 + x^2}\\, dx = \\frac{1}{a}\\arctan\\frac{x}{a} + C$$
/calculus/formulas#arctangent_form]@

@academic[formula_callout:Arcsine Form
$$\\int \\frac{1}{\\sqrt{a^2 - x^2}}\\, dx = \\arcsin\\frac{x}{a} + C$$
/calculus/formulas#arcsine_form]@

@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the 1/a in the arctangent form
Writing $\\int \\frac{1}{4 + x^2}\\, dx = \\arctan\\frac{x}{2} + C$ gives a function whose derivative is $\\frac{2}{4 + x^2}$, twice the integrand. With $a = 2$ the answer is $\\frac{1}{2}\\arctan\\frac{x}{2} + C$.
[Read more](!#pitfall-dropping-the-1-a-in-the-arctangent-form)]@

Both general forms reduce to the base forms through the substitution $x = au$, $dx = a\\, du$. In the arctangent form the denominator becomes $a^2(1 + u^2)$, and one factor $a$ is left over after $dx$ is replaced. In the arcsine form the radical becomes $a\\sqrt{1 - u^2}$, and the $a$ cancels completely, which is why that form has no factor in front.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj6: {
    title: `Logarithmic Integrals`,
    content: `
The logarithm itself requires integration by parts:`,
  contentAfterRule15: `
The parts come from $u = \\ln x$ and $dv = dx$, so that $du = \\frac{1}{x}\\, dx$ and $v = x$. The formula then gives $x\\ln x - \\int x \\cdot \\frac{1}{x}\\, dx = x\\ln x - x + C$, and differentiating confirms it: $(x\\ln x - x)' = \\ln x + 1 - 1 = \\ln x$. Over an interval such as $[1, n]$ the antiderivative gives $\\int_1^n \\ln x\\, dx = n\\ln n - n + 1$.`,
    afterProof: `A crucial pattern recognizes when integrands have the form $f'(x)/f(x)$:`,
  afterProofAfterRule16: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

This pattern appears frequently in disguise.

@academic[example:Example

$$\\int \\tan x\\, dx = \\int \\frac{\\sin x}{\\cos x}\\, dx = -\\ln|\\cos x| + C$$

Here $f(x) = \\cos x$ and $f'(x) = -\\sin x$, so the integrand is $-f'(x)/f(x)$.]@

@academic[pitfall,aside:true,width:35%:Using ln without the derivative on top
Writing $\\int \\frac{1}{x^2 + 1}\\, dx = \\ln(x^2 + 1) + C$ gives a function whose derivative is $\\frac{2x}{x^2 + 1}$. The numerator $1$ is not the derivative of $x^2 + 1$; the integral is $\\arctan x + C$.
[Read more](!#pitfall-using-ln-without-the-derivative-on-top)]@

Before the pattern is used, the numerator is compared with the derivative of the denominator. A constant factor between them does no harm, since it can be moved outside the integral: in $\\int \\frac{x}{x^2 + 1}\\, dx$ the derivative of the denominator is $2x$, so the integral is $\\frac{1}{2}\\ln(x^2 + 1) + C$. In the example above the factor is $-1$, which gives the minus sign in $-\\ln|\\cos x|$.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj7: {
    title: `Integrals Leading to Logarithms`,
    content: `
Several standard integrals produce logarithms:`,
  contentAfterRule17: ``,
  contentAfterRule17AfterRule18: ``,
  contentAfterRule17AfterRule18AfterRule19: ``,
  contentAfterRule17AfterRule18AfterRule19AfterRule20: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@


The $\\sec x$ and $\\csc x$ integrals are less obvious—they require multiplying by clever forms of $1$ to create the $f'/f$ pattern.

For $\\sec x$ the form of $1$ is $\\frac{\\sec x + \\tan x}{\\sec x + \\tan x}$. The numerator becomes $\\sec^2 x + \\sec x\\tan x$, which is exactly the derivative of the new denominator $\\sec x + \\tan x$, so the integral is $\\ln|\\sec x + \\tan x| + C$. The step is easy to check once it is written down, but nothing in the integrand $\\sec x$ points to it, and the formula is hard to find by reasoning alone.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj8: {
    title: `Master Reference: All Special Integrals at a Glance`,
    content: `Every formula on this page plays the same role: a standard endpoint that the integration techniques aim to reach. This summary collects all twenty in six families, grouped by the form of the integrand so that scanning for an integrand returns its antiderivative. The buttons above the cards show one family at a time, and each formula has a line on how to spot it or where it comes from, linked to its section.

The power and exponential families come first, then the six basic trigonometric integrals and three inverse trigonometric forms. The logarithmic family holds the logarithm and the pattern of a derivative over its function, and the last family integrates tangent, cotangent, secant and cosecant to logarithms.`,
    formulaSheetAfter: `When an integral resists, the aim is to rewrite it until one of these forms appears, by substitution, by splitting or by an identity. Every answer can then be checked by differentiating it, and the constant of integration belongs on every line.`,
    before: ``,
    after: ``,
    link: ``
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Five mistakes cause many of the wrong answers when these formulas are used. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip borrows a formula from the wrong integral. Only $\\frac{1}{x}$ integrates to a logarithm of $x$; $\\int e^{kx}\\,dx = \\frac{1}{k}e^{kx} + C$; $\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\frac{dx}{a^2 + x^2} = \\frac{1}{a}\\arctan\\frac{x}{a} + C$; and $\\ln|g(x)|$ needs $g'(x)$ on top. Differentiating the answer, or bounding the integral between two simple values, catches each slip.`,
    link: ``
  }
};


const introContent = {
  id: `intro`,
  title: `Formulas Worth Knowing`,
  content: `
Certain integrals appear so frequently that recognizing them on sight saves considerable effort. These standard forms serve as endpoints—the targets that techniques aim to reach.

Each formula below reverses a known derivative. The integral of $\\cos x$ is $\\sin x$ because the derivative of $\\sin x$ is $\\cos x$. The integral of $1/(1 + x^2)$ is $\\arctan x$ because the derivative of $\\arctan x$ is $1/(1 + x^2)$.

Memorizing these forms accelerates computation and provides reference points for more complex integrals. When a [technique](!/calculus/integrals/techniques) transforms an integral into one of these patterns, the work is essentially done.
`
};



// FAQ pass: formula-library page — category headings, so formula-shaped
// queries survive as case B. Cut the two that named their own h2 ("Why
// Memorize Special Integrals?" and "Inverse Trigonometric Forms") and
// replaced the listy multi-formula questions with the single formulas
// people actually search for, each carrying the reason its sign, factor,
// or absolute value is there.
// FAQ pass 2026-10-31: kept all six. Added the 1/a in the arctangent form
// but not the arcsine form (paragraph under "Inverse Trigonometric Forms"),
// ln x and factorials (fact box under "Logarithmic Integrals") and the two
// printed forms of the cosecant integral (formula under "Integrals Leading
// to Logarithms").
const faqQuestions = {
  obj1: {
    question: "What is the power rule for integration?",
    answer: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C, valid for every n except −1. Raise the exponent by one, then divide by the new exponent — the exact reverse of the derivative power rule, which lowers the exponent and multiplies by the old one. The exclusion of n = −1 is not a technicality: dividing by n + 1 would divide by zero.",
    sectionId: "2"
  },
  obj2: {
    question: "Why is ∫(1/x) dx = ln|x| instead of ln x?",
    answer: "Because 1/x is defined for negative x but ln x is not. For x > 0 the antiderivative is ln x; for x < 0 it is ln(−x), whose derivative is also 1/x by the chain rule. The absolute value packs both branches into one formula. Strictly, each branch carries its own constant, since the domain splits at zero.",
    sectionId: "2"
  },
  obj3: {
    question: "What is the integral of a^x?",
    answer: "∫aˣ dx = aˣ/ln a + C, for a > 0 and a ≠ 1. The 1/ln a compensates for the chain rule: differentiating aˣ produces aˣ ln a, so the antiderivative has to divide that factor back out. When a = e the factor is ln e = 1, which is why ∫eˣ dx = eˣ + C carries no coefficient.",
    sectionId: "3"
  },
  obj4: {
    question: "Why is ∫sin x dx = −cos x?",
    answer: "Because the derivative that produces sin x carries a minus sign. Since (cos x)′ = −sin x, reversing it means the antiderivative of sin x is −cos x, not cos x. Check by differentiating: (−cos x)′ = sin x. The same inversion explains ∫csc²x dx = −cot x, since (cot x)′ = −csc²x.",
    sectionId: "4"
  },
  obj5: {
    question: "How do you spot an integral that gives a logarithm?",
    answer: "Look for the pattern f′(x)/f(x) — a function in the denominator with its own derivative on top. Any integrand of that shape integrates to ln|f(x)| + C. It shows up in disguise constantly: ∫tan x dx is ∫sin x / cos x dx, which is −f′/f with f = cos x, giving −ln|cos x| + C.",
    sectionId: "6"
  },
  obj6: {
    question: "What is the integral of sec x?",
    answer: "∫sec x dx = ln|sec x + tan x| + C. It is the least obvious of the standard trigonometric integrals, because you get there by multiplying by a clever form of 1: sec x · (sec x + tan x)/(sec x + tan x). The numerator then becomes the derivative of the denominator, turning it into the f′/f pattern.",
    sectionId: "7"
  },
  obj7: {
    question: "Why does the arctangent form have a 1/a in front but the arcsine form does not?",
    answer: "Because of what the substitution $x = au$, $dx = a\\, du$ leaves over. In $\\int \\frac{dx}{a^2 + x^2}$ the denominator becomes $a^2(1 + u^2)$, and only one factor $a$ cancels against $dx$, so $\\frac{1}{a}\\arctan\\frac{x}{a}$ remains. In $\\int \\frac{dx}{\\sqrt{a^2 - x^2}}$ the radical becomes $a\\sqrt{1 - u^2}$, a single $a$ that cancels completely, leaving $\\arcsin\\frac{x}{a}$. Writing the arctangent form in the arcsine's shape gives twice the right answer when $a = 2$.",
    sectionId: "5"
  },
  obj8: {
    question: "What does the integral of ln x have to do with factorials?",
    answer: "It approximates their logarithm. The sum $\\ln 1 + \\ln 2 + \\cdots + \\ln n$ is $\\ln n!$, and it stays close to $\\int_1^n \\ln x\\, dx = n\\ln n - n + 1$: for $n = 100$ the two are $363.7$ and $361.5$. Taking exponentials, $n!$ grows roughly like $e^{n\\ln n - n} = \\left(\\frac{n}{e}\\right)^n$, the main factor in Stirling's formula.",
    sectionId: "6"
  },
  obj9: {
    question: "Why are there two different answers for the integral of csc x?",
    answer: "Because the two are the same function written differently. $(\\csc x + \\cot x)(\\csc x - \\cot x) = \\csc^2 x - \\cot^2 x = 1$, so $\\csc x - \\cot x$ is the reciprocal of $\\csc x + \\cot x$, and $-\\ln|\\csc x + \\cot x| = \\ln|\\csc x - \\cot x|$. Tables print either one. The tangent integral has the same double form: $-\\ln|\\cos x| = \\ln|\\sec x|$, since $\\sec x = \\frac{1}{\\cos x}$.",
    sectionId: "7"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Special Integrals",
    "description": "Essential integration formulas: power rule, exponential, trigonometric, inverse trig (arctan, arcsin), and logarithmic integrals. Standard forms every calculus student should memorize.",
    "url": "https://www.learnmathclass.com/calculus/integrals/special",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "High School, College",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Special Integrals"
    },
    "teaches": [
      "Power rule for integration including n = -1 case",
      "Exponential function integrals",
      "Basic trigonometric integrals",
      "Inverse trigonometric integral forms",
      "Logarithmic integrals and the f'/f pattern",
      "Integrals of tan, cot, sec, and csc",
      "Master reference table of special integrals"
    ],
    "keywords": keyWords.join(", "),
    "author": {
      "@type": "Organization",
      "name": "Learn Math Class"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Learn Math Class"
    },
    "datePublished": "2024-01-15",
    "dateModified": new Date().toISOString()
  },

  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.learnmathclass.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Calculus",
        "item": "https://www.learnmathclass.com/calculus"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Integrals",
        "item": "https://www.learnmathclass.com/calculus/integrals"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Special Integrals",
        "item": "https://www.learnmathclass.com/calculus/integrals/special"
      }
    ]
  }
}


  const fpLnAbs = { kind: 'pieces', svgTitle: '1/x and ln|x| on both sides of 0: ln|x| has slope 1/x for negative x too', xRange: [-4, 4], yRange: [-3, 3],
    pieces: [
      { fn: (x) => 1 / x, from: -4, to: -0.34, ends: [null, null], color: 'r' },
      { fn: (x) => 1 / x, from: 0.34, to: 4, ends: [null, null], color: 'r', label: { text: 'y = 1/x', x: 0.55, y: 1 / 0.55, pos: 'e' } },
      { fn: (x) => Math.log(-x), from: -4, to: -0.06, ends: [null, null], color: 'f', label: { text: 'ln(−x)', x: -3.2, y: Math.log(3.2), pos: 'n' } },
      { fn: Math.log, from: 0.06, to: 4, ends: [null, null], color: 'f', label: { text: 'ln x', x: 3.2, y: Math.log(3.2), pos: 'n' } },
    ],
    points: [{ x: -2, y: Math.log(2) }, { x: -2, y: -0.5 }],
    notes: [{ x: -3.9, y: -2.2, text: 'slope of ln|x| at −2: −1/2', pos: 'e', color: 'r' }],
    caption: 'ln|x| is an antiderivative of 1/x on both sides of 0' };
  const conceptIntroFigures = {
    reverseTable: ciReverseTable,
  };

  const demoUnits = {
    lnAbs: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLnAbs),
      caption: 'Why the absolute value in ln|x|',
      text: '1/x is defined on both sides of 0, but ln x only for x &gt; 0. On the left the antiderivative is ln(&#8722;x), the mirror image of ln x, and the two halves together are ln|x|. At x = &#8722;2 the left branch is falling with slope &#8722;1/2, which is exactly 1/x there. Writing only ln x would leave the negative half of 1/x without an antiderivative.',
    }),
  };

  const specialIntegralsOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Twenty integrals in seven families',
    preface: 'The integrals on this page group by the kind of integrand. Each row shows the integrand and its antiderivative; add + C to every one.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Where the logarithms come from',
    conclusion: 'Logarithms appear whenever the integrand has the form f′(x) / f(x): 1/x, tan x, cot x, sec x and csc x all follow that pattern.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Special integrals', children: [
        { id: 'p', name: 'Power', children: [
          { id: 'p1', name: 'xⁿ', def: 'n ≠ −1', example: 'xⁿ⁺¹ / (n + 1)' },
          { id: 'p2', name: '1 / x', example: 'ln |x|' },
        ] },
        { id: 'e', name: 'Exponential', children: [
          { id: 'e1', name: 'eˣ', example: 'eˣ' },
          { id: 'e2', name: 'aˣ', def: 'a > 0, a ≠ 1', example: 'aˣ / ln a' },
          { id: 'e3', name: 'eᵏˣ', def: 'k ≠ 0', example: 'eᵏˣ / k' },
        ] },
        { id: 't', name: 'Trigonometric', children: [
          { id: 't1', name: 'sin x', example: '−cos x' },
          { id: 't2', name: 'cos x', example: 'sin x' },
          { id: 't3', name: 'sec² x', example: 'tan x' },
          { id: 't4', name: 'csc² x', example: '−cot x' },
          { id: 't5', name: 'sec x · tan x', example: 'sec x' },
          { id: 't6', name: 'csc x · cot x', example: '−csc x' },
        ] },
        { id: 'it', name: 'Inverse trigonometric', children: [
          { id: 'it1', name: '1 / (1 + x²)', example: 'arctan x' },
          { id: 'it2', name: '1 / √(1 − x²)', example: 'arcsin x' },
          { id: 'it3', name: '1 / (x · √(x² − 1))', example: 'arcsec |x|' },
        ] },
        { id: 'l', name: 'Logarithmic', children: [
          { id: 'l1', name: 'ln x', example: 'x ln x − x' },
        ] },
        { id: 'lp', name: 'Logarithmic pattern', children: [
          { id: 'lp1', name: 'f′(x) / f(x)', example: 'ln |f(x)|' },
        ] },
        { id: 'tl', name: 'Trigonometric to logarithm', children: [
          { id: 'tl1', name: 'tan x', example: 'ln |sec x|' },
          { id: 'tl2', name: 'cot x', example: 'ln |sin x|' },
          { id: 'tl3', name: 'sec x', example: 'ln |sec x + tan x|' },
          { id: 'tl4', name: 'csc x', example: 'ln |csc x − cot x|' },
        ] },
      ] },
    ],
  };

  // BeforeAfter (obj7): ∫ sec x dx, given an f'/f shape by a clever form of 1
  const secantIntegralSteps = {
    header: {
      kicker: 'Integrals leading to logarithms',
      title: 'The secant integral',
      lede: 'Nothing in sec x suggests a logarithm. Multiplying by a clever form of 1 creates the f′/f pattern.',
    },
    steps: [
      { id: 'secant', label: 'No pattern yet', stamp: 'Before', expr: '$\\displaystyle\\int \\sec x\\, dx$',
        move: { label: 'Multiply by a form of 1', note: '(sec x + tan x)/(sec x + tan x)' } },
      { id: 'pattern', label: 'Numerator is the derivative of the denominator',
        expr: '$\\displaystyle\\int \\frac{\\sec^2 x + \\sec x \\tan x}{\\sec x + \\tan x}\\, dx$',
        move: { label: 'Integrate f′/f', note: '∫ f′/f dx = ln|f| + C, with f = sec x + tan x' } },
      { id: 'log', label: 'Logarithm', stamp: 'After', expr: '$\\ln|\\sec x + \\tan x| + C$' },
    ],
  };

  // MistakeFix batch 14, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-ln-for-every-reciprocal', name: `Using ln for every reciprocal`, errorAt: 0,
        what: `The antiderivative $\\ln|x|$ of $\\frac{1}{x}$ is carried over to other reciprocals, so $\\frac{1}{x^2}$ or $\\frac{1}{x^3}$ is integrated to a logarithm as well.`,
        wrong: [`$\\int \\frac{1}{x^2}\\, dx = \\ln(x^2) + C$.`],
        right: [`$\\frac{1}{x^2} = x^{-2}$, so $\\int x^{-2}\\, dx = \\frac{x^{-1}}{-1} + C = -\\frac{1}{x} + C$.`],
        why: `$\\frac{1}{x}$ is the reciprocal met most often, and its integral is the one that gets memorised. Written as a fraction, $\\frac{1}{x^2}$ hides its exponent, so it is not obvious that only the exponent $-1$ is the exception.`,
        check: `On $[1, 2]$ the integrand $\\frac{1}{x^2}$ lies between $\\frac{1}{4}$ and $1$, so $\\int_1^2 \\frac{1}{x^2}\\, dx$ lies between $\\frac{1}{4}$ and $1$. The power rule gives $\\left[-\\frac{1}{x}\\right]_1^2 = -\\frac{1}{2} + 1 = \\frac{1}{2}$; the logarithm gives $\\ln 4 - \\ln 1 \\approx 1.386$, which is too large.` },
      { id: 'forgetting-the-1-k', name: `Forgetting the 1/k`, errorAt: 0,
        what: `The exponential $e^{kx}$ is treated like $e^x$, and its antiderivative is written down as the function itself, without dividing by $k$.`,
        wrong: [`$\\int e^{3x}\\, dx = e^{3x} + C$.`],
        right: [`$\\int e^{3x}\\, dx = \\frac{e^{3x}}{3} + C$, because $\\frac{d}{dx}\\left[\\frac{e^{3x}}{3}\\right] = \\frac{3e^{3x}}{3} = e^{3x}$.`],
        why: `$e^x$ is its own antiderivative, and the rule "the exponential stays the same" is applied to every exponential. The factor $3$ from the chain rule only shows up when the answer is differentiated.`,
        check: `Differentiate the answer. $\\frac{d}{dx}[e^{3x}] = 3e^{3x}$, three times the integrand, so the answer must be divided by $3$.` },
      { id: 'integrating-sin-x-to-cos-x', name: `Integrating sin x to cos x`, errorAt: 0,
        what: `Because the derivative of $\\sin x$ is $\\cos x$ with no sign, the integral of $\\sin x$ is taken to be $\\cos x$ with no sign as well.`,
        wrong: [`$\\int \\sin x\\, dx = \\cos x + C$.`],
        right: [`$(\\cos x)' = -\\sin x$, so $(-\\cos x)' = \\sin x$, and $\\int \\sin x\\, dx = -\\cos x + C$.`],
        why: `Between $\\sin x$ and $\\cos x$, the minus sign appears in only one direction of differentiation, and it is easy to attach it to the wrong one.`,
        check: `On $[0, \\pi]$ the integrand $\\sin x$ is never negative, so $\\int_0^\\pi \\sin x\\, dx$ must be positive. The right answer gives $-\\cos \\pi + \\cos 0 = 1 + 1 = 2$; the wrong one gives $\\cos \\pi - \\cos 0 = -2$.` },
      { id: 'dropping-the-1-a-in-the-arctangent-form', name: `Dropping the 1/a in the arctangent form`, errorAt: 0,
        what: `In $\\int \\frac{1}{a^2 + x^2}\\, dx$, the argument of the arctangent is correctly changed to $\\frac{x}{a}$, but the factor $\\frac{1}{a}$ in front is left off.`,
        wrong: [`$\\int \\frac{1}{4 + x^2}\\, dx = \\arctan\\frac{x}{2} + C$.`],
        right: [`With $x = 2u$ and $dx = 2\\, du$, $\\int \\frac{2\\, du}{4(1 + u^2)} = \\frac{1}{2}\\arctan u + C = \\frac{1}{2}\\arctan\\frac{x}{2} + C$.`],
        why: `The two general forms are learned together, and the arcsine form $\\arcsin\\frac{x}{a}$ has no factor in front. The arctangent form is then remembered in the same shape.`,
        check: `On $[0, 2]$ the integrand $\\frac{1}{4 + x^2}$ lies between $\\frac{1}{8}$ and $\\frac{1}{4}$, so $\\int_0^2 \\frac{1}{4 + x^2}\\, dx$ lies between $\\frac{1}{4}$ and $\\frac{1}{2}$. The right answer gives $\\frac{1}{2}\\arctan 1 = \\frac{\\pi}{8} \\approx 0.393$; the wrong one gives $\\arctan 1 = \\frac{\\pi}{4} \\approx 0.785$, outside that range.` },
      { id: 'using-ln-without-the-derivative-on-top', name: `Using ln without the derivative on top`, errorAt: 0,
        what: `Any fraction with a function in the denominator is integrated to the logarithm of that denominator, whether or not the numerator is its derivative.`,
        wrong: [`$\\int \\frac{1}{x^2 + 1}\\, dx = \\ln(x^2 + 1) + C$.`],
        right: [`$\\frac{1}{1 + x^2}$ is the arctangent form, so $\\int \\frac{1}{x^2 + 1}\\, dx = \\arctan x + C$. The logarithm belongs to $\\int \\frac{x}{x^2 + 1}\\, dx = \\frac{1}{2}\\ln(x^2 + 1) + C$, where the numerator is half the derivative of the denominator.`],
        why: `The pattern $\\int \\frac{f'(x)}{f(x)}\\, dx = \\ln|f(x)| + C$ is remembered as "a fraction gives a logarithm", and the check on the numerator is skipped.`,
        check: `Differentiate the answer. $\\frac{d}{dx}[\\ln(x^2 + 1)] = \\frac{2x}{x^2 + 1}$, which is $0$ at $x = 0$, while the integrand $\\frac{1}{x^2 + 1}$ is $1$ there.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'power', name: 'Power', sub: 'The power rule and the one exponent it leaves out.', pairs: [
        [{ formula: '$\\displaystyle \\int x^n\\, dx = \\frac{x^{n+1}}{n+1} + C \\quad n \\neq -1$', text: 'Raise the exponent by one and divide by the new exponent, as [power functions](!#2) shows.' },
         { formula: '$\\displaystyle \\int \\frac{1}{x}\\, dx = \\ln|x| + C$', text: 'The case $n = -1$ gives a logarithm; the absolute value covers both sides of $0$ ([power functions](!#2)).' }],
      ] },
      { id: 'exp', name: 'Exponential', sub: 'Exponentials integrate to themselves, divided by a constant.', pairs: [
        [{ formula: '$\\displaystyle \\int e^x\\, dx = e^x + C$', text: 'The natural exponential is its own antiderivative, from [exponential functions](!#3).' },
         { formula: '$\\displaystyle \\int a^x\\, dx = \\frac{a^x}{\\ln a} + C \\quad a > 0, \\, a \\neq 1$', text: 'A general base divides by $\\ln a$, as [exponential functions](!#3) explains.' }],
        [{ formula: '$\\displaystyle \\int e^{kx}\\, dx = \\frac{e^{kx}}{k} + C, \\quad k \\neq 0$', text: 'A constant in the exponent divides out, which reverses the chain rule ([exponential functions](!#3)).' }, ''],
      ] },
      { id: 'trig', name: 'Trigonometric', sub: 'Each formula reverses a derivative from the trigonometric list.', pairs: [
        [{ formula: '$\\displaystyle \\int \\sin x\\, dx = -\\cos x + C$', text: 'The minus sign comes from $(\\cos x)\' = -\\sin x$; see [trigonometric functions](!#4).' },
         { formula: '$\\displaystyle \\int \\cos x\\, dx = \\sin x + C$', text: 'Cosine integrates to sine with no sign change ([trigonometric functions](!#4)).' }],
        [{ formula: '$\\displaystyle \\int \\sec^2 x\\, dx = \\tan x + C$', text: 'Reverses the derivative of the tangent, from [trigonometric functions](!#4).' },
         { formula: '$\\displaystyle \\int \\csc^2 x\\, dx = -\\cot x + C$', text: 'Reverses the derivative of the cotangent, with its minus sign ([trigonometric functions](!#4)).' }],
        [{ formula: '$\\displaystyle \\int \\sec x \\tan x\\, dx = \\sec x + C$', text: 'Reverses the derivative of the secant, as [trigonometric functions](!#4) lists.' },
         { formula: '$\\displaystyle \\int \\csc x \\cot x\\, dx = -\\csc x + C$', text: 'Reverses the derivative of the cosecant ([trigonometric functions](!#4)).' }],
      ] },
      { id: 'invtrig', name: 'Inverse trigonometric', sub: 'Algebraic integrands whose antiderivatives are inverse trigonometric functions.', pairs: [
        [{ formula: '$\\displaystyle \\int \\frac{1}{1 + x^2}\\, dx = \\arctan x + C$', text: 'The sum $1 + x^2$ in the denominator points to the arctangent, as [inverse trigonometric forms](!#5) shows.' },
         { formula: '$\\displaystyle \\int \\frac{1}{\\sqrt{1 - x^2}}\\, dx = \\arcsin x + C$', text: 'The root of $1 - x^2$ points to the arcsine ([inverse trigonometric forms](!#5)).' }],
        [{ formula: '$\\displaystyle \\int \\frac{1}{x\\sqrt{x^2 - 1}}\\, dx = \\operatorname{arcsec}|x| + C$', text: 'The root of $x^2 - 1$ with a factor $x$ outside points to the arcsecant ([inverse trigonometric forms](!#5)).' }, ''],
      ] },
      { id: 'log', name: 'Logarithmic', sub: 'The logarithm itself, and the pattern that produces logarithms.', pairs: [
        [{ formula: '$\\displaystyle \\int \\ln x\\, dx = x\\ln x - x + C$', text: 'Found by integration by parts, as [logarithmic integrals](!#6) shows.' },
         { formula: "$\\displaystyle \\int \\frac{f'(x)}{f(x)}\\, dx = \\ln|f(x)| + C$", text: 'Whenever the numerator is the derivative of the denominator, the answer is a logarithm ([logarithmic integrals](!#6)).' }],
      ] },
      { id: 'triglog', name: 'Trigonometric to logarithm', sub: 'The remaining four trigonometric functions, which integrate to logarithms.', pairs: [
        [{ formula: '$\\displaystyle \\int \\tan x\\, dx = -\\ln|\\cos x| + C = \\ln|\\sec x| + C$', text: 'Writing $\\tan x$ as $\\sin x / \\cos x$ gives the logarithm pattern, as [integrals leading to logarithms](!#7) shows.' },
         { formula: '$\\displaystyle \\int \\cot x\\, dx = \\ln|\\sin x| + C$', text: 'The same pattern with $\\cos x / \\sin x$ ([integrals leading to logarithms](!#7)).' }],
        [{ formula: '$\\displaystyle \\int \\sec x\\, dx = \\ln|\\sec x + \\tan x| + C$', text: 'The secant needs a multiplying trick before the pattern appears; see [integrals leading to logarithms](!#7).' },
         { formula: '$\\displaystyle \\int \\csc x\\, dx = -\\ln|\\csc x + \\cot x| + C = \\ln|\\csc x - \\cot x| + C$', text: 'The cosecant version, with two equal forms ([integrals leading to logarithms](!#7)).' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Integrating ln x by parts" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\int \\ln x\\, dx = x\\ln x - x + C$' },
    steps: [
      { action: 'Choose the parts', math: '$u = \\ln x \\qquad dv = dx$' },
      { action: 'Find $du$ and $v$', math: '$\\displaystyle du = \\frac{1}{x}\\, dx \\qquad v = x$' },
      { action: 'Apply the formula', math: '$\\displaystyle x\\ln x - \\int x \\cdot \\frac{1}{x}\\, dx$' },
      { action: 'Integrate what is left', math: '$= x\\ln x - x + C$', why: 'The integrand left over, $x \\cdot \\frac{1}{x}$, is $1$.' },
      { action: 'Check by differentiating', math: "$(x\\ln x - x)' = \\ln x + 1 - 1 = \\ln x$", why: 'Differentiating confirms the antiderivative.' },
    ],
    conclusion: { text: '$\\int \\ln x\\, dx = x\\ln x - x + C$' },
  };

  return {
  props: {
    pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    specialIntegralsOutline,
    secantIntegralSteps,
    sectionsContent,
    introContent,
    obj4Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Special Integrals: Essential Formulas | Learn Math Class",
      description: "Essential integration formulas: power rule, exponential, trigonometric, inverse trig (arctan, arcsin), and logarithmic integrals. Standard forms every calculus student should memorize.",
      keywords: keyWords.join(", "),
      url: "/calculus/integrals/special",
      name: "Special Integrals"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  proofStepsData, formulaSummaryData, pitfallData,specialIntegralsOutline, secantIntegralSteps, seoData, sectionsContent, introContent, obj4Table, obj5Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Every derivative you know, read backwards, is an integral you know.`,
        content: [
          `Since the derivative of $\\sin x$ is $\\cos x$, an antiderivative of $\\cos x$ is $\\sin x$ — no technique needed.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Reversing four familiar derivatives gives four integrals at once.`,
        content: [
          ciTable('reverseTable'),
          `Each entry on the right can be checked by differentiating it back to the integrand.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Harder integrals are worked until they look like one of these.`,
        content: [
          `Integration techniques transform unfamiliar integrals into recognizable ones. These standard forms are the targets.`,
          `Each formula inverts a differentiation rule. Mastery of derivatives implies knowledge of these integrals.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **special integral** is an integral whose antiderivative is known directly, because it reverses a basic differentiation rule.`,
        footer: `So $\\int \\frac{1}{1 + x^2}\\,dx = \\arctan x + C$ is a special integral: it reverses the derivative of $\\arctan x$.`,
      },
      {
        id: 'kind',
        lead: `Knowing them by heart pays off in four ways.`,
        content: [
          `Knowing them provides:`,
          `- Speed—instant recognition eliminates derivation
- Building blocks—complex integrals reduce to combinations of simple ones
- Verification—differentiate to confirm correctness
- Pattern anchors—guide technique selection by identifying what form to aim for`,
        ],
      },
      {
        id: 'caveat',
        lead: `A small change in the integrand can move it out of the list.`,
        content: [
          `$\\int \\frac{1}{1 + x^2}\\,dx$ is a special integral, but $\\int \\frac{x}{1 + x^2}\\,dx = \\frac{1}{2}\\ln(1 + x^2) + C$ comes from a different form, and $\\int \\frac{1}{1 + x^3}\\,dx$ matches none of them without partial fractions first. The full list is in the [master reference](!/calculus/integrals/special#8).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers power, exponential, trigonometric and inverse trigonometric forms, logarithmic integrals and integrals leading to logarithms, a master reference and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-power-rule-integral'} id="power-rule-integral" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <Theorem key={'thm-reciprocal-antiderivative'} id="reciprocal-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1AfterRule2,
          <div key={'unit-lnAbs'} dangerouslySetInnerHTML={{ __html: demoUnits.lnAbs }} />,
          `The two halves can even carry different constants: 0 is not in the domain, so nothing links them.`,
          `@academic[punchline:The power rule covers every exponent except $-1$, and that single gap is filled by the logarithm $\\ln|x|$.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-exp-antiderivative'} id="exp-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <Theorem key={'thm-exp-general-antiderivative'} id="exp-general-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3AfterRule4,
          <Theorem key={'thm-exp-kx-antiderivative'} id="exp-kx-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3AfterRule4AfterRule5,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-sin-antiderivative'} id="sin-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule6,
          <Theorem key={'thm-cos-antiderivative'} id="cos-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule6AfterRule7,
          <Theorem key={'thm-sec2-antiderivative'} id="sec2-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule6AfterRule7AfterRule8,
          <Theorem key={'thm-csc2-antiderivative'} id="csc2-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule6AfterRule7AfterRule8AfterRule9,
          <Theorem key={'thm-sec-tan-antiderivative'} id="sec-tan-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule6AfterRule7AfterRule8AfterRule9AfterRule10,
          <Theorem key={'thm-csc-cot-antiderivative'} id="csc-cot-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule6AfterRule7AfterRule8AfterRule9AfterRule10AfterRule11,
          <DiagramFrame
            key={'feature-matrix-special-trigonometric-functions-matrix'}
            id="special-trigonometric-functions-matrix"
            title="Trigonometric Functions"
            source="/calculus/integrals/special"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to integrate powers of sine and cosine](!/calculus/integrals/techniques/trig-powers-integrals) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-arctan-antiderivative'} id="arctan-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule12,
          <Theorem key={'thm-arcsin-antiderivative'} id="arcsin-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule12AfterRule13,
          <Theorem key={'thm-arcsec-antiderivative'} id="arcsec-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule12AfterRule13AfterRule14,
          <DiagramFrame
            key={'feature-matrix-special-inverse-trigonometric-forms-matrix'}
            id="special-inverse-trigonometric-forms-matrix"
            title="Inverse Trigonometric Forms"
            source="/calculus/integrals/special"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-ln-antiderivative'} id="ln-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule15,
          <DiagramFrame
            key={'proof-steps-integral-of-ln-x-steps'}
            id="integral-of-ln-x-steps"
            title="Integrating ln x by parts"
            source="/calculus/integrals/special"
            related={false}
            before={"The integration by parts above, one step per screen: use Next and Back to move through it."}
            after={"Taking $dv = dx$ is what makes it work: $\\ln x$ has a simple derivative, and the integral left over is only $\\int 1\\, dx$."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
          <Theorem key={'thm-log-derivative-integral'} id="log-derivative-integral" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.afterProofAfterRule16,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-tan-antiderivative'} id="tan-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule17,
          <Theorem key={'thm-cot-antiderivative'} id="cot-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule17AfterRule18,
          <Theorem key={'thm-sec-antiderivative'} id="sec-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule17AfterRule18AfterRule19,
          <Theorem key={'thm-csc-antiderivative'} id="csc-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule17AfterRule18AfterRule19AfterRule20,
          <DiagramFrame
            key={'obj7-diagram'}
            id="secant-integral-steps"
            title="Integrating sec x"
            source="/calculus/integrals/special"
            before={"The section's secant integral, one move at a time. The whole trick is the choice of the form of $1$."}
            after={"The step is easy to check once it is written down: the derivative of $\\sec x + \\tan x$ is $\\sec x\\tan x + \\sec^2 x$, exactly the numerator. The cosecant integral needs the same kind of form of $1$."}
          >
            <BeforeAfter
              data={secantIntegralSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'formula-summary'}
            id="special-integral-formula-summary"
            title="Special integrals"
            source="/calculus/integrals/special"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj8-diagram'}
            id="special-integrals-outline"
            title="Special integrals by family"
            source="/calculus/integrals/special"
          >
            <TaxonomyOutline data={specialIntegralsOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="special-integral-pitfalls"
            title="Common pitfalls with special integrals"
            source="/calculus/integrals/special"
            after={sectionsContent.obj9.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'skills',
        title:'Skills You Should Learn',
        link:``,
        content:[
          <SkillsToLearn key={'skills-to-learn'} data={skillsToLearn} />,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Special Integrals FAQ`,
        link:``,
        content:[
          <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
            <FAQSection
              faqQuestions={faqQuestions}
              theme={'leftBorder'}
              width={'100%'}
              openFirst={false}
            />
          </div>,
        ]
    },
]

  return (
   <>

<Head>
  <title>{seoData.title}</title>
  <meta name="description" content={seoData.description} />
  <meta name="keywords" content={seoData.keywords} />
  <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
  <meta property="og:title" content={seoData.title} />
  <meta property="og:description" content={seoData.description} />
  <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Learn Math Class" />
  
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={seoData.title} />
  <meta name="twitter:description" content={seoData.description} />
  
  <meta name="robots" content="index, follow" />
  
  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.learningResource)
    }}
  />

  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.breadcrumb)
    }}
  />
</Head>
   {/* <GenericNavbar/> */}
   <br/>
   <br/>
   <br/>
   <br/>
    <OperaSidebar 
           side='right'
           // topOffset='65px' 
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <br/>
   <br/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Special Integrals</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <br/>
   <br/>
   <br/>
    <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          //  "#f2f2f2"
          textColor="#06357a"
        />
   <br/>
   <KeyTermsCard
  id="0"
  title={sectionsContent.obj0.title}
  content={sectionsContent.obj0.content}
  after={sectionsContent.obj0.after}
  variant="light"
/>
   <br/>
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}