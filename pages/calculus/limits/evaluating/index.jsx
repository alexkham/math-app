// tables-optimized: v4 | 2026-05-24 | 3 tables (obj1 aggregation, obj11 aggregation, obj13 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import functionLimitDiagrams from '@/app/components/functions/limit/functionLimitDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import limitsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-limits'
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to evaluate limits step by step. The page starts with direct substitution, then handles the indeterminate forms with factoring and canceling, rationalizing with conjugates, expanding, combining fractions and known special limits, plus one-sided evaluation, sign analysis and worked examples.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">(x&#178; &#8722; 1)/(x &#8722; 1)</text><line x1="40" y1="28" x2="40" y2="36" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="37,36 43,36 40,40" fill="#185FA5"/><text x="40" y="50" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">x + 1</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">0/0 &#8594; factor, cancel</text></svg>`,
}

// FeatureMatrix 2026-11-17: replaces the table summaryTable (limit evaluation playbook: step, trigger, technique, section); rows, wording and links taken from the table; the Form tag restates the form named in each trigger.
const fm_limitPlaybook = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  corner: 'Trigger',
  features: [
    { id: 'c0', name: 'Form', type: 'tag', tags: {
      any: { label: 'any limit', color: '#06357A', bg: '#e8eefc' },
      zz: { label: '0/0', color: '#2563EB', bg: '#dbeafe' },
      ii: { label: 'infinity/infinity', color: '#2563EB', bg: '#dbeafe' },
      known: { label: 'known form', color: '#06357A', bg: '#e8eefc' },
      sides: { label: 'left / right', color: '#06357A', bg: '#e8eefc' },
      kz: { label: 'nonzero/0', color: '#B45309', bg: '#fef3c7' },
    } },
    { id: 'c1', name: 'Technique', type: 'text' },
    { id: 'c2', name: 'Section', type: 'text' },
  ],
  items: [
    { id: 'r1', name: 'Any limit: always start here', sub: 'step 1', values: { c0: 'any', c1: 'direct substitution; if the result is defined and finite, that is the limit', c2: '[1](!#1)' } },
    { id: 'r2', name: '$\\frac{0}{0}$ with a polynomial numerator and denominator', sub: 'step 2', values: { c0: 'zz', c1: 'factor both, cancel the shared $(x - a)$ factor, substitute again', c2: '[4](!#4)' } },
    { id: 'r3', name: '$\\frac{0}{0}$ with radicals (square roots, etc.)', sub: 'step 3', values: { c0: 'zz', c1: 'multiply numerator and denominator by the conjugate, simplify the difference of squares, cancel', c2: '[5](!#5)' } },
    { id: 'r4', name: '$\\frac{0}{0}$ with shared factor hidden inside parens or powers', sub: 'step 4', values: { c0: 'zz', c1: 'expand or simplify the algebra until the $(x - a)$ factor emerges, then cancel', c2: '[6](!#6)' } },
    { id: 'r5', name: '$\\frac{0}{0}$ with a difference of fractions', sub: 'step 5', values: { c0: 'zz', c1: 'combine over a common denominator; the simplified numerator usually reveals the shared factor', c2: '[7](!#7)' } },
    { id: 'r6', name: '$\\frac{\\infty}{\\infty}$ for a rational function as $x \\to \\pm\\infty$', sub: 'step 6', values: { c0: 'ii', c1: 'divide every term by the highest power of $x$ in the denominator; see [limits and infinity](!/calculus/limits/infinity)', c2: '[8](!#8)' } },
    { id: 'r7', name: 'Expression resembles a known trig / exp form', sub: 'step 7', values: { c0: 'known', c1: 'rewrite to match a [special limit](!/calculus/limits/special) ($\\frac{\\sin u}{u}$, $\\frac{e^u - 1}{u}$, etc.) and apply', c2: '[9](!#9)' } },
    { id: 'r8', name: 'Absolute values, piecewise functions, or potential left / right asymmetry', sub: 'step 8', values: { c0: 'sides', c1: 'evaluate the [one-sided limits](!/calculus/limits/one-sided) separately; agreement determines whether the two-sided limit exists', c2: '[10](!#10)' } },
    { id: 'r9', name: 'Nonzero / $0$ (not indeterminate: limit is infinite)', sub: 'step 9', values: { c0: 'kz', c1: 'sign-analyze numerator and denominator near $a$ from each side to identify $+\\infty$ or $-\\infty$', c2: '[11](!#11)' } },
  ],
}

// FeatureMatrix 2026-11-16: replaces the table obj1Table (function classes where direct substitution gives the limit, and when); rows and conditions taken from the table.
const fm_directSubstitution = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  verdicts: {
    yes: { label: 'Always', mark: '✓', color: '#2563EB', bg: '#dbeafe' },
    part: { label: 'With a condition', mark: '◐', color: '#B45309', bg: '#fef3c7' },
  },
  corner: 'Function class',
  features: [
    { id: 'c1', name: 'Always?', type: 'verdict' },
    { id: 'c2', name: 'Direct substitution gives the limit when…', type: 'text' },
  ],
  items: [
    { id: 'r1', name: 'Polynomial', values: { c1: 'yes', c2: 'always: polynomials are continuous everywhere' } },
    { id: 'r2', name: 'Rational', sub: '$\\frac{p(x)}{q(x)}$', values: { c1: 'part', c2: '$q(a) \\neq 0$' } },
    { id: 'r3', name: 'Exponential', sub: '$a^x$ ($a > 0$)', values: { c1: 'yes', c2: 'always: continuous everywhere' } },
    { id: 'r4', name: 'Logarithm', sub: '$\\ln x$ (and $\\log_b x$)', values: { c1: 'part', c2: '$a > 0$: defined only on the positive reals' } },
    { id: 'r5', name: 'Trig', sub: '$\\sin x$, $\\cos x$', values: { c1: 'yes', c2: 'always: continuous everywhere' } },
    { id: 'r6', name: 'Trig', sub: '$\\tan x$, $\\sec x$, $\\csc x$, $\\cot x$', values: { c1: 'part', c2: '$a$ is not a vertical asymptote of the function' } },
    { id: 'r7', name: 'Sums, products, and compositions of the above', values: { c1: 'part', c2: 'each piece is continuous at the relevant input' } },
  ],
}

// CaseGraph 2026-11-12: "Which infinity, from the two signs" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    grid: {
      x0: -2, x1: 2, y0: -4, y1: 4,
      axes: [
        { id: 'num', name: 'Numerator at $a$', options: [
          { id: 'pos', label: 'positive $(+)$' },
          { id: 'neg', label: 'negative $(-)$' } ] },
        { id: 'den', name: 'Denominator as $x \\to a$', options: [
          { id: 'zp', label: 'small positive $(0^+)$' },
          { id: 'zm', label: 'small negative $(0^-)$' } ] },
      ],
      layout: { rows: 'num', cols: 'den' },
      cells: {
        'pos|zp': { f: (x) => (x > 0 ? 1 / x : NaN), intervals: [{ from: 0.0001, to: Infinity }], solution: '$+\\infty$' },
        'pos|zm': { f: (x) => (x < 0 ? 1 / x : NaN), intervals: [{ from: -Infinity, to: -0.0001 }], solution: '$-\\infty$' },
        'neg|zp': { f: (x) => (x > 0 ? -1 / x : NaN), intervals: [{ from: 0.0001, to: Infinity }], solution: '$-\\infty$' },
        'neg|zm': { f: (x) => (x < 0 ? -1 / x : NaN), intervals: [{ from: -Infinity, to: -0.0001 }], solution: '$+\\infty$' },
      },
    },
  };


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Evaluate indeterminate powers", href: "/calculus/limits/methods/indeterminate-powers", desc: "$1^\\infty$, $0^0$ and $\\infty^0$: take the logarithm, find the limit of $g\\ln f$, exponentiate.", level: "composite", here: "#3" },
      { skill: "Evaluate a limit by factoring", href: "/calculus/limits/methods/factoring-limits", desc: "A $\\frac{0}{0}$ form with polynomials: factor, cancel the vanishing factor, substitute.", level: "composite", here: "#4" },
      { skill: "Evaluate a limit by rationalizing", href: "/calculus/limits/methods/rationalizing-limits", desc: "A root in a $\\frac{0}{0}$ (or $\\infty - \\infty$) form: multiply by the conjugate, cancel, substitute.", level: "composite", here: "#5" },
      { skill: "Choose the right limit technique", href: "/calculus/limits/methods/which-limit-technique", desc: "A decision tree from what substitution gives you to the right technique.", level: "strategy", here: "#13" },
    ] },
    { title: "More limit methods", items: [
      { skill: "Evaluate one-sided limits", href: "/calculus/limits/methods/one-sided-limits", desc: "Left and right limits separately; the two-sided limit exists only when they agree.", level: "composite" },
      { skill: "Use L'Hôpital's rule", href: "/calculus/limits/methods/lhopitals-rule", desc: "For $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$: differentiate top and bottom separately and take the limit again.", level: "composite" },
      { skill: "Evaluate a limit by direct substitution", href: "/calculus/limits/methods#direct-substitution", desc: "The function is continuous at $a$: polynomials, rational functions whose denominator is not $0$ at $a$, roots, exponentials, logarithms and trig functions on their domains.", level: "atomic" },
      { skill: "Find limits at infinity of rational functions", href: "/calculus/limits/methods/limits-at-infinity-rational", desc: "Compare degrees, or divide every term by the highest power of $x$ in the denominator.", level: "composite" },
      { skill: "Find limits at infinity with square roots", href: "/calculus/limits/methods/limits-at-infinity-radicals", desc: "Factor the highest power out of the root; $\\sqrt{x^2} = |x|$, which is $-x$ as $x \\to -\\infty$.", level: "composite" },
      { skill: "Find and remove a removable discontinuity", href: "/calculus/limits/methods/removable-discontinuities", desc: "A hole: the limit exists but $f(a)$ is missing or wrong. Cancel, find the limit, redefine.", level: "composite" },
      { skill: "Find vertical asymptotes", href: "/calculus/limits/methods/vertical-asymptotes", desc: "Cancel common factors, find the zeros of the denominator, then the sign of each one-sided limit.", level: "composite" },
    ] },
  ],
  hub: { href: "/calculus/limits/methods", label: "All limit methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/limits/evaluating')
const keyWords = [
  "evaluating limits",
  "how to find limits",
  "direct substitution limit",
  "indeterminate form 0/0",
  "factoring limits",
  "rationalizing limits",
  "conjugate multiplication limits",
  "limit techniques calculus",
  "cancel common factors limit",
  "solve limits step by step",
  "limits with radicals",
  "combining fractions limits",
  "limit examples worked",
  "algebraic limit techniques",
  "indeterminate forms calculus"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj1 — aggregation: function classes where direct substitution works
const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function class</th>
      <th style="${tableHeaders.aggregation}">Direct substitution gives the limit when…</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always — polynomials are continuous everywhere</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational p(x) / q(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">q(a) ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential a<sup>x</sup>&nbsp;(a &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always — continuous everywhere</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithm ln x (and log<sub>b</sub> x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0 — defined only on the positive reals</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trig: sin x, cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always — continuous everywhere</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trig: tan x, sec x, csc x, cot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a is not a vertical asymptote of the function</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sums, products, and compositions of the above</td>
      <td style="padding: 12px 15px; color: #34495e;">each piece is continuous at the relevant input</td>
    </tr>
  </tbody>
</table>
`

// obj11 — aggregation: sign analysis for nonzero-numerator over zero-denominator
const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Numerator sign at a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Denominator sign as x → a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Resulting limit</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">positive (+)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">small positive (0⁺)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+∞</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">positive (+)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">small negative (0⁻)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−∞</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">negative (−)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">small positive (0⁺)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−∞</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">negative (−)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">small negative (0⁻)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">+∞</td>
    </tr>
  </tbody>
</table>
`

// obj13 — summary capstone: master technique catalog
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary} text-align: center;">Step</th>
      <th style="${tableHeaders.summary}">Trigger</th>
      <th style="${tableHeaders.summary}">Technique</th>
      <th style="${tableHeaders.summary} text-align: center;">Section</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any limit — always start here</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct substitution; if the result is defined and finite, that is the limit</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0/0 with a polynomial numerator and denominator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor both, cancel the shared (x − a) factor, substitute again</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0/0 with radicals (square roots, etc.)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply numerator and denominator by the conjugate, simplify the difference of squares, cancel</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0/0 with shared factor hidden inside parens or powers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expand or simplify the algebra until the (x − a) factor emerges, then cancel</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0/0 with a difference of fractions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combine over a common denominator; the simplified numerator usually reveals the shared factor</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∞/∞ for a rational function as x → ±∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide every term by the highest power of x in the denominator — see <a href="/calculus/limits/infinity" style="${linkStyle}">limits and infinity</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expression resembles a known trig/exp form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rewrite to match a <a href="/calculus/limits/special" style="${linkStyle}">special limit</a> (sin u / u, (e<sup>u</sup>−1)/u, etc.) and apply</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">9</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absolute values, piecewise functions, or potential left/right asymmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate the <a href="/calculus/limits/one-sided" style="${linkStyle}">one-sided limits</a> separately; agreement determines whether the two-sided limit exists</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">10</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">9</td>
      <td style="padding: 12px 15px; color: #34495e;">nonzero / 0 (not indeterminate — limit is infinite)</td>
      <td style="padding: 12px 15px; color: #34495e;">sign-analyze numerator and denominator near a from each side to identify +∞ or −∞</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">11</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 3, "Indeterminate Forms") — template G,
// exclusion. Running instance: six shapes a limit can take on substitution,
// each tried on several limits. Old obj3 text is kept in
// sectionsContent.obj3, unused; its two formula boxes, fact aside and four
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCandTable = ciTableOpen(['shape after substitution', 'reads as']) +
  ciRow(['0 / 5', 'something tiny over 5']) +
  ciRow(['1 / 0', '1 over something tiny'], { shade: true }) +
  ciRow(['∞ + ∞', 'huge plus huge']) +
  ciRow(['0 / 0', 'tiny over tiny'], { shade: true }) +
  ciRow(['∞ / ∞', 'huge over huge']) +
  ciRow(['∞ − ∞', 'huge minus huge'], { shade: true, last: true }) +
  '</tbody></table>'
const ciSortTable = ciTableOpen(['shape', 'limits with that shape', 'results', 'one answer?']) +
  ciRow(['0 / 5', 'x / 5 as x → 0', '0', 'yes']) +
  ciRow(['1 / 0', '1 / x² as x → 0', 'grows without bound', 'yes'], { shade: true }) +
  ciRow(['∞ + ∞', 'x + x² as x → ∞', 'grows without bound', 'yes']) +
  ciRow(['0 / 0', 'x / x, 2x / x, x² / x as x → 0', '1, 2, 0', 'no'], { shade: true, color: '#a4243b', cols: [2, 3] }) +
  ciRow(['∞ / ∞', 'x / x, x² / x, x / x² as x → ∞', '1, ∞, 0', 'no'], { color: '#a4243b', cols: [2, 3] }) +
  ciRow(['∞ − ∞', '(x + 1) − x, 2x − x, x − x² as x → ∞', '1, ∞, −∞', 'no'], { shade: true, last: true, color: '#a4243b', cols: [2, 3] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/limits/evaluating ──────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Limit](!/calculus/definitions#limit) — the value being computed
- [Indeterminate Form](!/calculus/definitions#indeterminate_form) — $\\frac{0}{0}$ and related forms that require algebraic resolution
- [Continuity](!/calculus/definitions#continuity) — when present, direct substitution gives the limit
- [One-Sided Limit](!/calculus/definitions#one_sided_limit) — needed when left and right behavior differ`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Direct Substitution — Try This First`,
    content: `
Before attempting any technique, substitute $a$ into $f(x)$ directly. If the result is a finite number with no division by zero, that number is the limit:

@academic[formula_callout:Direct Substitution — Try This First
$$\\lim_{x \\to a} f(x) = f(a)$$]@

This works for:

- Polynomials — always
- Rational functions — when the denominator is nonzero at $a$
- Exponential, logarithmic, and trigonometric functions — at points in their domains
- Sums, products, and compositions of continuous functions

Direct substitution exploits [continuity](!/calculus/limits/continuity). When $f$ is continuous at $a$, the limit equals the function value by definition.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj2: {
    title: `When Direct Substitution Fails`,
    content: `
Substitution fails when it produces an undefined or indeterminate expression. The most common outcome is $0/0$: both numerator and denominator evaluate to zero.

For example:

@academic[formula_callout:When Direct Substitution Fails
$$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$$]@

Substituting $x = 2$ gives $\\dfrac{0}{0}$. This does not mean the limit is zero, undefined, or nonexistent. It means the expression's behavior near $x = 2$ is not yet determined—more work is needed.

The $0/0$ form indicates that both numerator and denominator share a common factor of $(x - 2)$. Removing this factor reveals the limit.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj3: {
    title: `Indeterminate Forms`,
    content: `
Several forms signal that [limit rules](!/calculus/limits/rules) cannot be applied directly:

@academic[formula_callout:Indeterminate Forms
$$\\frac{0}{0} \\qquad \\frac{\\infty}{\\infty} \\qquad 0 \\cdot \\infty \\qquad \\infty - \\infty$$]@

@academic[formula_callout:Indeterminate Forms
$$0^0 \\qquad 1^\\infty \\qquad \\infty^0$$]@


Each form represents a competition between opposing tendencies. In $0/0$, both numerator and denominator vanish—which vanishes faster determines the limit. In $\\infty - \\infty$, both terms grow without bound—their difference depends on relative growth rates.

The techniques on this page settle the competition by algebra: they rewrite the expression until the competing parts can be compared directly. Once derivatives are available, one more tool handles most $\\frac{0}{0}$ and $\\frac{\\infty}{\\infty}$ forms at once. When $f$ and $g$ both tend to $0$, or both to $\\infty$, and the limit of $\\frac{f'(x)}{g'(x)}$ exists, the limit of $\\frac{f(x)}{g(x)}$ equals it. This is L'Hôpital's rule.

Indeterminate forms require transformation. The goal is to rewrite the expression so that substitution or [limit rules](!/calculus/limits/rules) apply.
`,
    before: ``,
    after: ``,
    link: ``
  },
  notation: {
    title: `Notation of Indeterminate Forms`,
    lead: `The seven form-labels, the lookalikes that are not on the list, and the one piece of working notation every evaluation chain depends on.`,
    inherited: `$\\lim$ and DNE — [two-sided limits](!/calculus/limits/two-sided); $\\infty$ and its signs — [limits at infinity](!/calculus/limits/infinity).`,
    entries: [
      {
        id: 'quotient-forms',
        tex: `$\\frac{0}{0}$ · $\\frac{\\infty}{\\infty}$`,
        read: `Zero over zero; infinity over infinity`,
        means: `Diagnoses, not fractions. Each records what substitution reported and announces that the contest between numerator and denominator is still undecided. No arithmetic is being performed.`,
        cases: `$0/0$ at a finite point — a shared factor is hiding, removed in **Factoring and Canceling** below. $\\infty/\\infty$ — a growth-rate contest, settled by dominant terms on [limits at infinity](!/calculus/limits/infinity) or by L'Hôpital once [derivative rules](!/calculus/derivatives/rules) are available.`,
        alsoWritten: `Quoted — “the form $0/0$” — in careful texts, stressing label over value.`,
        confusedWith: `An answer. $0/0$ does not mean the limit is $0$, undefined, or nonexistent — it means undetermined, and any of those outcomes is still possible.`,
      },
      {
        id: 'other-forms',
        tex: `$0 \\cdot \\infty$ · $\\infty - \\infty$ · $0^0$ · $1^{\\infty}$ · $\\infty^0$`,
        read: `The product, difference, and power indeterminate forms`,
        means: `The same undecided-contest idea in three more shapes: a vanishing factor against an exploding one, two explosions subtracted, and exponentials pulling in opposite directions.`,
        cases: `$0 \\cdot \\infty$ — rewrite as a quotient to join the entry above. $\\infty - \\infty$ — combine into one fraction. The power trio — take logarithms, which turns each into $0 \\cdot \\infty$.`,
        alsoWritten: `$\\infty \\cdot 0$, order immaterial.`,
        confusedWith: `$1^{\\infty}$ with plain powers of one. The base is not exactly $1$ — it **approaches** $1$ while the exponent explodes, which is how $\\left(1 + \\frac{1}{n}\\right)^n$ reaches $e$ on [special limits](!/calculus/limits/special).`,
      },
      {
        id: 'determinate-lookalikes',
        tex: `$\\frac{1}{0}$ · $\\frac{0}{\\infty}$ · $\\infty + \\infty$`,
        read: `The determinate lookalikes`,
        means: `Not on the list. In each, one tendency wins outright: $1/0$ forces unboundedness, $0/\\infty$ forces $0$, $\\infty + \\infty$ forces $\\infty$. No contest, no further work — only sign analysis remains.`,
        cases: `$1/0$ resolves to an [infinite limit](!/calculus/limits/infinity) once the sign is read off each side, as in **Sign Analysis Near the Point** below.`,
        confusedWith: `Membership in the indeterminate list. Students promote $1/0$ to indeterminate because it fails substitution — but failing substitution and being undecided are different events; $1/0$ has a verdict.`,
      },
      {
        id: 'carried-lim',
        tex: `$\\lim \\cdots = \\lim \\cdots = L$`,
        read: `The evaluation chain`,
        means: `Working notation: every intermediate line keeps its own $\\lim$. The algebra rewrites the expression **inside** the operator; $\\lim$ drops only at the substitution step, when a number finally appears.`,
        cases: `The cancellations along the chain are legal because $x \\neq a$ throughout — the punctured $0 < |x - a|$ carried by every [limit](!/calculus/limits/two-sided).`,
        confusedWith: `Dropping $\\lim$ after the first line. The naked middle lines then assert that $\\frac{x^2 - 4}{x - 2}$ **equals** $x + 2$ — false at $x = 2$; only their limits agree. The commonest written error in submitted work.`,
      },
    ],
    symbolsHref: `/math-symbols/calculus`,
    symbolsLabel: `All calculus symbols`,
    parentHref: `/calculus/limits`,
    parentLabel: `Limits`,
  },
  obj4: {
    title: `Factoring and Canceling`,
    content: `
When substitution into a rational function yields $0/0$, the numerator and denominator share a common factor. Factor both, cancel the shared factor, then substitute.

@academic[formula_callout:Factoring and Canceling
$$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$$]@

Factor the numerator:

@academic[formula_callout:Factoring and Canceling
$$= \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2}$$]@

Cancel $(x - 2)$:

@academic[formula_callout:Factoring and Canceling
$$= \\lim_{x \\to 2} (x + 2) = 4$$]@

@academic[pitfall,aside:true,width:35%:Cancelling terms instead of factors
Striking out an $x$ in $x^2$ and in $x - 2$ turns $\\frac{x^2 - 4}{x - 2}$ into $\\frac{x - 4}{-2}$, which tends to $1$ as $x \\to 2$. Factoring first gives $\\frac{(x - 2)(x + 2)}{x - 2} = x + 2$, and the limit is $4$.
[Read more](!#pitfall-cancelling-terms-instead-of-factors)]@

The cancellation is valid because the limit considers $x$ near $2$, not at $2$. For $x \\neq 2$, the factor $(x - 2)$ is nonzero and cancels legitimately.

The same three steps handle any rational function that gives $0/0$ at a point $a$. A polynomial that is $0$ at $a$ has $(x - a)$ as a factor, so in a $0/0$ form both the numerator and the denominator contain it. Cancelling it once is often enough; if substitution still gives $0/0$, the factor is present again and the step is repeated.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj5: {
    title: `Rationalizing — Conjugate Multiplication`,
    content: `
When radicals appear and substitution fails, multiply by the conjugate to eliminate the radical.

@academic[formula_callout:Rationalizing — Conjugate Multiplication
$$\\lim_{x \\to 0} \\frac{\\sqrt{x + 1} - 1}{x}$$]@

Substituting gives $0/0$. Multiply numerator and denominator by $\\sqrt{x + 1} + 1$:

@academic[formula_callout:Rationalizing — Conjugate Multiplication
$$= \\lim_{x \\to 0} \\frac{(\\sqrt{x + 1} - 1)(\\sqrt{x + 1} + 1)}{x(\\sqrt{x + 1} + 1)}$$]@

The numerator becomes a difference of squares:

@academic[formula_callout:Rationalizing — Conjugate Multiplication
$$= \\lim_{x \\to 0} \\frac{(x + 1) - 1}{x(\\sqrt{x + 1} + 1)} = \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x + 1} + 1)}$$]@

Cancel $x$:

@academic[formula_callout:Rationalizing — Conjugate Multiplication
$$= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + 1} + 1} = \\frac{1}{2}$$]@

@academic[pitfall,aside:true,width:35%:Multiplying only the numerator
Multiplying just the top by $\\sqrt{x + 1} + 1$ turns the expression into $\\frac{x}{x} = 1$, a different function, and gives the limit $1$. Multiplying top and bottom keeps the value: $\\frac{1}{\\sqrt{x + 1} + 1} \\to \\frac{1}{2}$.
[Read more](!#pitfall-multiplying-only-the-numerator)]@

The factor $\\dfrac{\\sqrt{x + 1} + 1}{\\sqrt{x + 1} + 1}$ equals $1$ for every $x$ near $0$, so multiplying by it changes the form of the expression and not its value. What the new form gains is the difference of squares in the numerator: the radical disappears, and the factor $x$ that caused the $0/0$ comes out into the open, where it can be cancelled against the $x$ in the denominator.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj6: {
    title: `Expanding and Simplifying`,
    content: `
Sometimes expanding a product or simplifying a complex fraction reveals the cancellation needed.

@academic[formula_callout:Expanding and Simplifying
$$\\lim_{x \\to 1} \\frac{(x + 1)^2 - 4}{x - 1}$$]@

Expand the numerator:

@academic[formula_callout:Expanding and Simplifying
$$= \\lim_{x \\to 1} \\frac{x^2 + 2x + 1 - 4}{x - 1} = \\lim_{x \\to 1} \\frac{x^2 + 2x - 3}{x - 1}$$]@

Factor:

@academic[formula_callout:Expanding and Simplifying
$$= \\lim_{x \\to 1} \\frac{(x - 1)(x + 3)}{x - 1} = \\lim_{x \\to 1} (x + 3) = 4$$]@

The initial form obscured the factor of $(x - 1)$; expansion made it visible.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj7: {
    title: `Combining Fractions`,
    content: `
When the expression involves a difference of fractions, combine them over a common denominator.

@academic[formula_callout:Combining Fractions
$$\\lim_{x \\to 1} \\left( \\frac{1}{x - 1} - \\frac{2}{x^2 - 1} \\right)$$]@

Note that $x^2 - 1 = (x - 1)(x + 1)$. Rewrite with common denominator:

@academic[formula_callout:Combining Fractions
$$= \\lim_{x \\to 1} \\left( \\frac{x + 1}{(x - 1)(x + 1)} - \\frac{2}{(x - 1)(x + 1)} \\right)$$]@

@academic[formula_callout:Combining Fractions
$$= \\lim_{x \\to 1} \\frac{x + 1 - 2}{(x - 1)(x + 1)} = \\lim_{x \\to 1} \\frac{x - 1}{(x - 1)(x + 1)}$$]@

Cancel $(x - 1)$:

@academic[formula_callout:Combining Fractions
$$= \\lim_{x \\to 1} \\frac{1}{x + 1} = \\frac{1}{2}$$]@
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj8: {
    title: `Multiplying by Strategic Forms of 1`,
    content: `
For [limits at infinity](!/calculus/limits/infinity), divide numerator and denominator by the highest power of $x$ in the denominator.

@academic[formula_callout:Multiplying by Strategic Forms of 1
$$\\lim_{x \\to \\infty} \\frac{3x^2 + 5x - 1}{2x^2 - 7}$$]@

Divide every term by $x^2$:

@academic[formula_callout:Multiplying by Strategic Forms of 1
$$= \\lim_{x \\to \\infty} \\frac{3 + \\frac{5}{x} - \\frac{1}{x^2}}{2 - \\frac{7}{x^2}}$$]@

As $x \\to \\infty$, terms with $x$ in the denominator vanish:

@academic[formula_callout:Multiplying by Strategic Forms of 1
$$= \\frac{3 + 0 - 0}{2 - 0} = \\frac{3}{2}$$]@

@academic[pitfall,aside:true,width:35%:Setting infinity over infinity to 1
Reading $\\frac{\\infty}{\\infty}$ as $1$ gives $1$ for $\\lim_{x \\to \\infty} \\frac{3x^2 + 5x - 1}{2x^2 - 7}$. At $x = 1000$ the quotient is already about $1.50$; dividing by $x^2$ gives the limit $\\frac{3}{2}$.
[Read more](!#pitfall-setting-infinity-over-infinity-to-1)]@

This technique isolates the dominant terms that control behavior at infinity.

Dividing by $x^2$ is the strategic form of $1$ in this example: dividing the numerator and the denominator by the same nonzero quantity leaves the value of the quotient unchanged for every $x \\neq 0$. After the division the numerator tends to $3$ and the denominator to $2$, the two leading coefficients. For a rational function whose numerator and denominator have the same degree, the limit at infinity is always the ratio of the leading coefficients.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj9: {
    title: `Using Known Limits`,
    content: `
Recognize when parts of an expression match [special limits](!/calculus/limits/special) and rewrite accordingly.

@academic[formula_callout:Using Known Limits
$$\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$$]@

Rewrite to match the standard form $\\dfrac{\\sin u}{u}$:

@academic[formula_callout:Using Known Limits
$$= \\lim_{x \\to 0} \\frac{\\sin 3x}{x} \\cdot \\frac{3}{3} = 3 \\cdot \\lim_{x \\to 0} \\frac{\\sin 3x}{3x}$$]@

Let $u = 3x$. As $x \\to 0$, $u \\to 0$:

@academic[formula_callout:Using Known Limits
$$= 3 \\cdot \\lim_{u \\to 0} \\frac{\\sin u}{u} = 3 \\cdot 1 = 3$$]@

@academic[pitfall,aside:true,width:35%:Using the special limit without matching the argument
Treating $\\frac{\\sin 3x}{x}$ as $\\frac{\\sin u}{u}$ gives $1$, but the denominator is $x$, not $3x$. At $x = 0.01$ the quotient is about $2.9996$; matching the argument gives $3$.
[Read more](!#pitfall-using-the-special-limit-without-matching-the-argument)]@

The factor $\\dfrac{3}{3}$ equals $1$, so it changes the form of the expression and not its value. Its job is to make the denominator equal to the argument of the sine, so that the substitution $u = 3x$ produces the standard form exactly. The factor $3$ left outside the limit is what carries the answer.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj10: {
    title: `One-Sided Evaluation`,
    content: `
When [one-sided limits](!/calculus/limits/one-sided) differ, evaluate each separately.

@academic[formula_callout:One-Sided Evaluation
$$\\lim_{x \\to 0} \\frac{|x|}{x}$$]@

For $x > 0$: $|x| = x$, so $\\dfrac{|x|}{x} = 1$

For $x < 0$: $|x| = -x$, so $\\dfrac{|x|}{x} = -1$

@academic[formula_callout:One-Sided Evaluation
$$\\lim_{x \\to 0^+} \\frac{|x|}{x} = 1 \\qquad \\lim_{x \\to 0^-} \\frac{|x|}{x} = -1$$]@

@academic[pitfall,aside:true,width:35%:Dropping the absolute value
Replacing $|x|$ by $x$ simplifies $\\frac{|x|}{x}$ to $1$ and gives the limit $1$. That holds only for $x > 0$; for $x < 0$, $|x| = -x$ and the quotient is $-1$, so the left-hand limit is $-1$.
[Read more](!#pitfall-dropping-the-absolute-value)]@

The one-sided limits differ, so the two-sided limit does not exist.

Absolute values, piecewise definitions and other expressions whose formula changes at the point all call for this split. Each side is evaluated with the formula that holds on that side, and only then are the two results compared. The point itself plays no part: $\\frac{|x|}{x}$ has no value at $0$, and the limit is decided by the values on either side.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj11: {
    title: `Sign Analysis Near the Point`,
    content: `
When a limit involves potential division by zero with a nonzero numerator, determine the sign to identify $+\\infty$ or $-\\infty$.

@academic[formula_callout:Sign Analysis Near the Point
$$\\lim_{x \\to 3^+} \\frac{x + 1}{x - 3}$$]@

At $x = 3$: numerator $= 4 > 0$, denominator $\\to 0$.

For $x$ slightly greater than $3$: $x - 3 > 0$ (small positive).

Positive divided by small positive gives large positive:

@academic[formula_callout:Sign Analysis Near the Point
$$\\lim_{x \\to 3^+} \\frac{x + 1}{x - 3} = +\\infty$$]@

From the left, $x - 3 < 0$, so:

@academic[formula_callout:Sign Analysis Near the Point
$$\\lim_{x \\to 3^-} \\frac{x + 1}{x - 3} = -\\infty$$]@
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj12: {
    title: `Worked Examples`,
    content: `
## Example 1: Factoring

@academic[formula_callout:Worked Examples
$$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3}(x + 3) = 6$$]@

## Example 2: Rationalizing

@academic[formula_callout:Worked Examples
$$\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4} = \\lim_{x \\to 4} \\frac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x} + 2)} = \\lim_{x \\to 4} \\frac{x - 4}{(x - 4)(\\sqrt{x} + 2)} = \\frac{1}{4}$$]@

## Example 3: Using Special Limits`,
  contentAfterRule1: `
@academic[formulas_link:Browse all calculus formulas
/calculus/formulas]@

This follows from the [special limit](!/calculus/limits/special) $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$: multiplying top and bottom by $1 + \\cos x$ gives $\\dfrac{\\sin^2 x}{x^2(1 + \\cos x)}$, which tends to $1 \\cdot \\dfrac{1}{2}$.

## Example 4: Combining Fractions

@academic[formula_callout:Worked Examples
$$\\lim_{x \\to 2} \\left( \\frac{1}{x - 2} - \\frac{4}{x^2 - 4} \\right) = \\lim_{x \\to 2} \\frac{x + 2 - 4}{(x-2)(x+2)} = \\lim_{x \\to 2} \\frac{x - 2}{(x-2)(x+2)} = \\frac{1}{4}$$]@
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj13: {
    title: `Summary: The Limit Evaluation Playbook`,
    content: `
Every limit evaluation problem on this page follows the same arc: try direct substitution first, then classify the indeterminate form, then pick the technique that resolves it. The chart below collects the nine moves in priority order — start at the top and move down only as needed. The right side of each row notes where on this page (or which sibling page) the move is detailed.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj14: {
    title: `Common Pitfalls`,
    content: `Six mistakes cause most wrong answers when limits are evaluated by algebra. Five of them are marked where they happen in the sections above; the first is the one the section on failed substitution warns against. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip stops at the form of the limit instead of finding its value. $\\frac{0}{0}$ calls for factoring, factors cancel but terms do not, a conjugate multiplies the denominator too, $\\frac{\\infty}{\\infty}$ is settled by the leading terms, $\\frac{\\sin 3x}{x}$ tends to $3$, and $|x|$ is $-x$ for negative $x$. Evaluating at points close to the limit point catches each slip.`,
    link: ``
  }
};

const introContent = {

     id:"intro",

  title: `When Substitution Fails`,
  content: `
The simplest approach to any limit is direct substitution: plug in the value and compute. For polynomials, this always works. For rational functions away from zeros of the denominator, it works just as well. But substitution has limits of its own.

When plugging in produces $0/0$, the expression is indeterminate—neither the numerator nor denominator alone determines the result. The limit might be any finite number, or infinite, or nonexistent. The form $0/0$ signals that cancellation is hiding the true behavior, and algebraic work is required to reveal it.

This page covers the core techniques: factoring, rationalizing, and algebraic manipulation. Each method transforms an indeterminate expression into one where substitution succeeds.
`
};


// FAQ pass: cut ten case-A questions — direct substitution, indeterminate
// forms, factoring, rationalizing, expanding, combining fractions, sign
// analysis and worked examples each have an h2 stating the answer; limits at
// infinity and special limits are owned by their dedicated pages. Kept the
// 0/0 question, extended; invented three from the notation section, whose
// entries no heading surfaces.
// FAQ pass 2026-10-31: kept all four. Added the logarithm method for the
// three power forms (notation card, "Cases" line) and who found L'Hôpital's
// rule (fact box under "Indeterminate Forms"), neither asked by a heading.
const faqQuestions = {
  obj1: {
    question: "What does 0/0 mean when evaluating a limit?",
    answer: "It is a diagnosis, not an answer. Substitution produced 0/0, which records only that the contest between numerator and denominator is still undecided — no arithmetic has been performed. The limit may yet turn out to be any number, or infinite, or nonexistent. Usually a shared factor is hiding in the expression, and factoring then canceling it resolves the form.",
    sectionId: "3"
  },
  obj2: {
    question: "Is 1/0 an indeterminate form?",
    answer: "No. Indeterminate means undecided, and 1/0 has a verdict: a nonzero numerator over a vanishing denominator forces the magnitude to grow without bound. Only the sign is left to settle, by checking each side separately. Students often promote 1/0 to the indeterminate list because it fails direct substitution, but failing substitution and being undecided are different events.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why is 1 to the power of infinity indeterminate?",
    answer: "Because the base is never exactly 1 — it only approaches 1 while the exponent explodes, and the two tendencies pull against each other. A base slightly above 1 raised to a huge power grows without bound; slightly below 1, it collapses toward zero. That balance is why (1 + 1/n) to the n approaches e rather than 1. See [special limits](!/calculus/limits/special).",
    sectionId: "notation"
  },
  obj4: {
    question: "Do you need to write lim on every line?",
    answer: "Yes, until the substitution step. The algebra rewrites the expression inside the operator, so each intermediate line keeps its own lim; the symbol drops only once a number finally appears. Omitting it makes the middle lines claim that (x² − 4)/(x − 2) equals x + 2, which is false at x = 2 — only their limits agree.",
    sectionId: "notation"
  },
  obj5: {
    question: "How do you evaluate limits of the form 1^∞, 0^0 or ∞^0?",
    answer: "Take logarithms. Write $f(x)^{g(x)} = e^{g(x) \\ln f(x)}$; in each of the three forms the exponent $g(x) \\ln f(x)$ becomes a $0 \\cdot \\infty$ form, which can be rewritten as a quotient and resolved. Then exponentiate the result. For $\\left(1 + \\frac{2}{x}\\right)^x$ as $x \\to \\infty$, the exponent $x \\ln\\left(1 + \\frac{2}{x}\\right)$ tends to $2$, so the limit is $e^2$.",
    sectionId: "notation"
  },
  obj6: {
    question: "Who discovered L'Hôpital's rule?",
    answer: "Johann Bernoulli, L'Hôpital's teacher. In 1694 the Marquis de L'Hôpital agreed to pay Bernoulli 300 livres a year for his discoveries, and in 1696 he printed the rule in his textbook, the first on differential calculus. The rule settles most $\\frac{0}{0}$ and $\\frac{\\infty}{\\infty}$ forms with derivatives; when it applies is covered under [derivative rules](!/calculus/derivatives/rules).",
    sectionId: "3"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Evaluating Limits",
    "description": "Master limit evaluation techniques: direct substitution, factoring, rationalizing with conjugates, combining fractions, and using special limits. Solve indeterminate forms step by step.",
    "url": "https://www.learnmathclass.com/calculus/limits/evaluating",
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
      "name": "Evaluating Limits"
    },
    "teaches": [
      "Direct substitution for continuous functions",
      "Recognizing and handling indeterminate forms",
      "Factoring and canceling common factors",
      "Rationalizing with conjugate multiplication",
      "Combining fractions and expanding expressions",
      "Using special limits and sign analysis",
      "The limit-evaluation playbook"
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
        "name": "Limits",
        "item": "https://www.learnmathclass.com/calculus/limits"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Evaluating Limits",
        "item": "https://www.learnmathclass.com/calculus/limits/evaluating"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const leSign = (x) => (x + 1) / (x - 3);
  const fpHoleLimit = { kind: 'pieces', svgTitle: '(x^2 - 4)/(x - 2) is the line x + 2 with a hole at (2, 4): substitution gives 0/0 but the limit is 4', xRange: [-1, 5], yRange: [-1, 7],
    pieces: [
      { fn: (x) => x + 2, from: -1, to: 2, ends: [null, 'open'], color: 'f' },
      { fn: (x) => x + 2, from: 2, to: 5, ends: ['open', null], color: 'f', label: { text: 'y = (x² − 4)/(x − 2)', x: 2.9, y: 4.9, pos: 'se' } },
    ],
    vlines: [{ x: 2 }],
    notes: [{ x: 0.2, y: 6.4, text: 'at x = 2: 0/0, no value', pos: 'e', color: 'r' }, { x: 0.2, y: 5.7, text: 'heights near x = 2 → 4', pos: 'e', color: 'f' }],
    caption: '0/0 at the point, yet the limit is 4: the graph has only a hole' };
  const fpSignAnalysis = { kind: 'pieces', svgTitle: '(x + 1)/(x - 3): just right of 3 the quotient is large positive, just left large negative', xRange: [-2, 8], yRange: [-12, 12], yStep: 4,
    pieces: [
      { fn: leSign, from: -2, to: 2.67, ends: [null, null], color: 'f' },
      { fn: leSign, from: 3.36, to: 8, ends: [null, null], color: 'f', label: { text: 'y = (x + 1)/(x − 3)', x: 4.5, y: leSign(4.5), pos: 'ne' } },
    ],
    vlines: [{ x: 3, label: 'x = 3' }],
    notes: [{ x: 3.8, y: 10.2, text: '4 / (small +) → +∞', pos: 'e', color: 'r' }, { x: -1.9, y: -10.2, text: '4 / (small −) → −∞', pos: 'e', color: 'r' }],
    caption: 'The sign of the small denominator decides +∞ or −∞' };
  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    onesided: demoUnitFrame({
      svg: functionLimitDiagrams.jump,
      caption: 'Step at x = 0: left limit 0, right limit 1',
      text: 'Evaluated from the left the probe heads to 0, from the right to 1; the two one-sided limits are perfectly well defined and simply differ, so the two-sided limit does not exist. Any expression that changes formula at a point, like |x|/x, has to be evaluated this way. Read each side separately on the',
      href: '/calculus/visual-tools/limit',
      linkText: 'limit explorer',
    }),
    holeLimit: demoUnitFrame({
      svg: renderFunctionPlotV4(fpHoleLimit),
      caption: 'What 0/0 hides',
      text: 'The section&#8217;s (x&#178; &#8722; 4)/(x &#8722; 2). For every x &#8800; 2 it equals x + 2, so its graph is that line with a single point missing at (2, 4): substituting x = 2 gives 0/0 because the formula has no value there. The heights on both sides still close in on 4, and the limit is 4. 0/0 says only that more work is needed, which factoring and canceling then supplies.',
    }),
    signAnalysis: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSignAnalysis),
      caption: 'Which infinity, from which side',
      text: 'The section&#8217;s (x + 1)/(x &#8722; 3) near x = 3. The numerator stays near 4 while the denominator shrinks to 0. Just right of 3 the denominator is a small positive number, so the quotient is a large positive number and the graph shoots up; just left of 3 it is a small negative number and the graph drops. So the right-hand limit is +&#8734; and the left-hand limit is &#8722;&#8734;.',
    }),
  };

  // BeforeAfter (obj4): the section's 0/0 quotient, factored and cancelled so the limit can be read by substitution
  const factorCancelSteps = {
    header: {
      kicker: 'Evaluating limits',
      title: 'Factoring and canceling',
      lede: 'When substitution gives $0/0$, numerator and denominator share a factor. Factor both, cancel it, then substitute.',
    },
    steps: [
      { id: 'zero', label: 'Substitution gives 0/0', stamp: 'Before', expr: '$\\lim\\limits_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$',
        move: { label: 'Factor the numerator', note: 'x² − 4 = (x − 2)(x + 2)' } },
      { id: 'factored', label: 'Shared factor visible', expr: '$\\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(x + 2)}{x - 2}$',
        move: { label: 'Cancel (x − 2)', note: 'allowed: for x near 2 but not at 2 the factor is nonzero' } },
      { id: 'substitute', label: 'Substitute', stamp: 'After', expr: '$\\lim\\limits_{x \\to 2} (x + 2) = 4$',
        detailsLabel: 'Cancel factors, not terms',
        detailsTitle: '',
        details: 'Striking out an $x$ in $x^2$ and in $x - 2$ turns the quotient into $\\frac{x - 4}{-2}$, which tends to $1$. Factoring first gives $x + 2$, and the limit is $4$.' },
    ],
  };

  // BeforeAfter (obj5): the section's radical 0/0, rationalized by the conjugate
  const conjugateLimitSteps = {
    header: {
      kicker: 'Evaluating limits',
      title: 'Rationalizing with the conjugate',
      lede: 'Multiplying by the conjugate over itself changes the form, not the value: the radical leaves the numerator and the factor behind 0/0 comes into the open.',
    },
    steps: [
      { id: 'radical', label: 'Substitution gives 0/0', stamp: 'Before', expr: '$\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 1} - 1}{x}$',
        move: { label: 'Multiply by the conjugate', note: 'numerator and denominator by √(x + 1) + 1' } },
      { id: 'conjugate', label: 'Conjugate in', expr: '$\\lim\\limits_{x \\to 0} \\dfrac{(\\sqrt{x + 1} - 1)(\\sqrt{x + 1} + 1)}{x(\\sqrt{x + 1} + 1)}$',
        move: { label: 'Difference of squares on top', note: '(x + 1) − 1 = x' } },
      { id: 'exposed', label: 'Factor x exposed', expr: '$\\lim\\limits_{x \\to 0} \\dfrac{x}{x(\\sqrt{x + 1} + 1)}$',
        move: { label: 'Cancel x', note: 'the factor that caused the 0/0' } },
      { id: 'substitute', label: 'Substitute', stamp: 'After', expr: '$\\lim\\limits_{x \\to 0} \\dfrac{1}{\\sqrt{x + 1} + 1} = \\dfrac{1}{2}$',
        detailsLabel: 'Top and bottom, both',
        detailsTitle: '',
        details: 'Multiplying only the numerator turns the expression into $\\frac{x}{x} = 1$, a different function, and gives the limit $1$. Multiplying top and bottom keeps the value.' },
    ],
  };

  // BeforeAfter (obj6): a factor hidden inside a square, uncovered by expanding
  const expandSimplifySteps = {
    header: {
      kicker: 'Evaluating limits',
      title: 'Expanding to find the hidden factor',
      lede: 'The initial form obscured the factor of $(x - 1)$; expansion made it visible.',
    },
    steps: [
      { id: 'hidden', label: 'Factor hidden', stamp: 'Before', expr: '$\\lim\\limits_{x \\to 1} \\dfrac{(x + 1)^2 - 4}{x - 1}$',
        move: { label: 'Expand the numerator', note: '(x + 1)² − 4 = x² + 2x + 1 − 4 = x² + 2x − 3' } },
      { id: 'expanded', label: 'Expanded', expr: '$\\lim\\limits_{x \\to 1} \\dfrac{x^2 + 2x - 3}{x - 1}$',
        move: { label: 'Factor', note: 'x² + 2x − 3 = (x − 1)(x + 3)' } },
      { id: 'factored', label: 'Shared factor visible', expr: '$\\lim\\limits_{x \\to 1} \\dfrac{(x - 1)(x + 3)}{x - 1}$',
        move: { label: 'Cancel (x − 1)', note: 'then substitute x = 1' } },
      { id: 'substitute', label: 'Substitute', stamp: 'After', expr: '$\\lim\\limits_{x \\to 1} (x + 3) = 4$' },
    ],
  };

  // BeforeAfter (obj8): a limit at infinity, divided through by the highest power of x
  const strategicOneSteps = {
    header: {
      kicker: 'Evaluating limits',
      title: 'Dividing by the highest power',
      lede: 'This technique isolates the dominant terms that control behavior at infinity.',
    },
    steps: [
      { id: 'infinity', label: 'Infinity over infinity', stamp: 'Before', expr: '$\\lim\\limits_{x \\to \\infty} \\dfrac{3x^2 + 5x - 1}{2x^2 - 7}$',
        move: { label: 'Divide every term by x²', note: 'top and bottom by the same nonzero quantity: the value does not change' } },
      { id: 'divided', label: 'Divided by x²', expr: '$\\lim\\limits_{x \\to \\infty} \\dfrac{3 + \\frac{5}{x} - \\frac{1}{x^2}}{2 - \\frac{7}{x^2}}$',
        move: { label: 'Let x → ∞', note: 'every term with x in the denominator vanishes' } },
      { id: 'limit', label: 'Leading coefficients', stamp: 'After', expr: '$\\dfrac{3 + 0 - 0}{2 - 0} = \\dfrac{3}{2}$',
        detailsLabel: 'Why not 1?',
        detailsTitle: '',
        details: 'Reading $\\frac{\\infty}{\\infty}$ as $1$ gives the wrong limit $1$. At $x = 1000$ the quotient is already about $1.50$.' },
    ],
  };

  // BeforeAfter (obj9): sin 3x / x rewritten to match the special limit sin u / u
  const knownLimitSteps = {
    header: {
      kicker: 'Evaluating limits',
      title: 'Matching a known limit',
      lede: 'The factor 3/3 equals 1. Its job is to make the denominator equal to the argument of the sine, so the special limit applies exactly.',
    },
    steps: [
      { id: 'mismatch', label: 'Argument does not match', stamp: 'Before', expr: '$\\lim\\limits_{x \\to 0} \\dfrac{\\sin 3x}{x}$',
        move: { label: 'Multiply by 3/3', note: 'a form of 1: the form changes, not the value' } },
      { id: 'matched', label: 'Denominator matches the argument', expr: '$3 \\cdot \\lim\\limits_{x \\to 0} \\dfrac{\\sin 3x}{3x}$',
        move: { label: 'Substitute u = 3x', note: 'as x → 0, u → 0' } },
      { id: 'standard', label: 'Standard form', expr: '$3 \\cdot \\lim\\limits_{u \\to 0} \\dfrac{\\sin u}{u}$',
        move: { label: 'Use the special limit', note: 'sin u / u → 1' } },
      { id: 'value', label: 'Value', stamp: 'After', expr: '$3 \\cdot 1 = 3$',
        detailsLabel: 'Why not 1?',
        detailsTitle: '',
        details: 'Treating $\\frac{\\sin 3x}{x}$ as $\\frac{\\sin u}{u}$ gives $1$, but the denominator is $x$, not $3x$. At $x = 0.01$ the quotient is about $2.9996$.' },
    ],
  };
  // ScopeCard data (direct-substitution-scope); every fact is from the section text
  const substitutionScope = {
    header: { kicker: 'Evaluating limits', title: 'Direct substitution', lede: 'Try it first; read the result before trusting it.' },
    rule: { name: 'Direct substitution', expr: '$\\lim_{x \\to a} f(x) = f(a)$', condition: '$f(a)$ is a finite number with no division by zero: $f$ continuous at $a$' },
    inside: { title: 'Substitution gives the limit', items: [
      { id: 'poly', expr: 'Polynomials', why: 'Always.' },
      { id: 'rat', expr: 'Rational functions', why: 'When the denominator is nonzero at $a$.' },
      { id: 'elem', expr: 'Exponential, logarithmic and trigonometric functions', why: 'At points in their domains.' },
      { id: 'comb', expr: 'Sums, products and compositions of continuous functions', why: 'Continuity at $a$ makes the limit equal the function value.' },
    ] },
    outside: { title: 'Substitution fails', items: [
      { id: 'zero', expr: '$\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$ gives $\\dfrac{0}{0}$', why: 'Indeterminate: the limit is not zero, not undefined, not nonexistent, just not yet determined.' },
      { id: 'undef', expr: 'An undefined expression at $a$', why: 'Division by zero with a nonzero numerator, or a point outside the domain.' },
    ] },
    edgeCases: { badge: 'What 0/0 means', items: [
      { id: 'factor', marker: '$0/0$', body: 'Numerator and denominator share a common factor of $(x - 2)$; removing it reveals the limit.' },
    ] },
  };


  // MistakeFix batch 15, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj14 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-0-0-as-the-answer', name: `Reading 0/0 as the answer`, errorAt: 0,
        what: `Substitution gives $\\dfrac{0}{0}$, and that result is turned into an answer: $0$ because the numerator is $0$, $1$ because the two parts are equal, or "does not exist" because of the division by zero.`,
        wrong: [`Substituting $x = 2$ into $\\dfrac{x^2 - 4}{x - 2}$ gives $\\dfrac{0}{0}$, so $\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2} = 0$.`],
        right: [`$\\dfrac{0}{0}$ only says that more work is needed. Factoring gives $\\lim_{x \\to 2} \\dfrac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$.`],
        why: `$\\dfrac{0}{0}$ looks like a number, and three familiar rules each seem to apply to it: $0$ over anything is $0$, anything over itself is $1$, and division by $0$ is undefined. They contradict each other, which is exactly why the form decides nothing.`,
        check: `Evaluate the expression at points close to $2$. At $x = 2.01$ it gives $4.01$ and at $x = 1.99$ it gives $3.99$, far from $0$ and closing in on $4$.` },
      { id: 'cancelling-terms-instead-of-factors', name: `Cancelling terms instead of factors`, errorAt: 0,
        what: `In a fraction such as $\\dfrac{x^2 - 4}{x - 2}$, matching symbols are struck out of single terms of the numerator and the denominator, before anything has been factored.`,
        wrong: [`Strike one $x$ out of $x^2$ and the $x$ out of $x - 2$, leaving $\\dfrac{x - 4}{-2}$. Substituting $x = 2$ gives $\\dfrac{-2}{-2} = 1$.`],
        right: [`Factor first. $\\dfrac{x^2 - 4}{x - 2} = \\dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$ for $x \\neq 2$, and the limit is $2 + 2 = 4$.`],
        why: `Cancelling works on factors, $\\dfrac{x \\cdot a}{x \\cdot b} = \\dfrac{a}{b}$, and the same crossing out looks just as natural inside sums, where it does not hold.`,
        check: `Compare the original and the rewritten expression at any convenient value. At $x = 3$ the original gives $\\dfrac{9 - 4}{3 - 2} = 5$, the wrong form gives $\\dfrac{3 - 4}{-2} = 0.5$, and $x + 2$ gives $5$.` },
      { id: 'multiplying-only-the-numerator', name: `Multiplying only the numerator`, errorAt: 0,
        what: `When rationalizing, the conjugate is multiplied into the numerator only. The expression that results is a different function, and its limit is a different number.`,
        wrong: [`$\\dfrac{(\\sqrt{x + 1} - 1)(\\sqrt{x + 1} + 1)}{x} = \\dfrac{(x + 1) - 1}{x} = \\dfrac{x}{x} = 1$, so the limit is $1$.`],
        right: [`Multiply the numerator and the denominator by $\\sqrt{x + 1} + 1$, which multiplies the expression by $1$. Then $\\dfrac{x}{x(\\sqrt{x + 1} + 1)} = \\dfrac{1}{\\sqrt{x + 1} + 1}$, and the limit as $x \\to 0$ is $\\dfrac{1}{1 + 1} = \\dfrac{1}{2}$.`],
        why: `The conjugate is thought of as a tool for removing the radical from the numerator, and the denominator, which has no radical, seems to need nothing.`,
        check: `The rewritten expression must have the same value as the original at any allowed $x$. At $x = 3$ the original gives $\\dfrac{2 - 1}{3} = \\dfrac{1}{3}$; the right form gives $\\dfrac{1}{2 + 1} = \\dfrac{1}{3}$, the wrong form gives $1$.` },
      { id: 'setting-infinity-over-infinity-to-1', name: `Setting infinity over infinity to 1`, errorAt: 0,
        what: `As $x \\to \\infty$, the numerator and the denominator both grow without bound, and $\\dfrac{\\infty}{\\infty}$ is cancelled to $1$ as if $\\infty$ were a number.`,
        wrong: [`In $\\lim_{x \\to \\infty} \\dfrac{3x^2 + 5x - 1}{2x^2 - 7}$ both parts tend to $\\infty$, so the limit is $\\dfrac{\\infty}{\\infty} = 1$.`],
        right: [`Divide every term by $x^2$. The expression becomes $\\dfrac{3 + \\frac{5}{x} - \\frac{1}{x^2}}{2 - \\frac{7}{x^2}}$, which tends to $\\dfrac{3}{2}$.`],
        why: `A number divided by itself is $1$, and $\\infty$ is handled like a number. But the two infinities can grow at different rates: $\\dfrac{x^2}{x}$ is also of the form $\\dfrac{\\infty}{\\infty}$ and tends to $\\infty$, while $\\dfrac{x}{x^2}$ tends to $0$.`,
        check: `Evaluate at a large $x$. At $x = 1000$ the quotient is $\\dfrac{3004999}{1999993} \\approx 1.5025$, close to $1.5$ and not to $1$.` },
      { id: 'using-the-special-limit-without-matching-the-argument', name: `Using the special limit without matching the argument`, errorAt: 0,
        what: `The special limit $\\lim_{u \\to 0} \\dfrac{\\sin u}{u} = 1$ is applied to an expression that has the sine of one quantity over a different quantity.`,
        wrong: [`$\\lim_{x \\to 0} \\dfrac{\\sin 3x}{x} = 1$, by the special limit.`],
        right: [`The denominator has to match the argument of the sine. $\\dfrac{\\sin 3x}{x} = 3 \\cdot \\dfrac{\\sin 3x}{3x}$, and with $u = 3x$ the limit is $3 \\cdot 1 = 3$.`],
        why: `The expression has the shape "sine of something over something", and the pattern is recognized by its shape before the two somethings are compared.`,
        check: `Evaluate at a small $x$. At $x = 0.01$, $\\dfrac{\\sin 0.03}{0.01} \\approx 2.9996$. For small angles $\\sin 3x \\approx 3x$, which also points to $3$.` },
      { id: 'dropping-the-absolute-value', name: `Dropping the absolute value`, errorAt: 0,
        what: `The absolute value is removed as if $|x| = x$ for all $x$, so the expression is simplified to a single formula and only one limit is computed.`,
        wrong: [`$\\dfrac{|x|}{x} = \\dfrac{x}{x} = 1$, so $\\lim_{x \\to 0} \\dfrac{|x|}{x} = 1$.`],
        right: [`$|x| = x$ only for $x \\geq 0$. For $x > 0$ the quotient is $1$, and for $x < 0$ it is $\\dfrac{-x}{x} = -1$. The one-sided limits are $1$ and $-1$, so the two-sided limit does not exist.`],
        why: `The values pictured for $x$ are usually positive, and for those the absolute value changes nothing.`,
        check: `Try one negative value. At $x = -0.1$ the quotient is $\\dfrac{0.1}{-0.1} = -1$, not $1$.` },
    ],
  };

return {
  props: {
    pageTheorems,
    pitfallData,
      substitutionScope,
    demoUnits,
    conceptIntroFigures,
    factorCancelSteps,
    conjugateLimitSteps,
    expandSimplifySteps,
    strategicOneSteps,
    knownLimitSteps,
    sectionsContent,
    introContent,
    obj1Table,
    obj11Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Evaluating Limits: Techniques & Examples | Learn Math Class",
      description: "Master limit evaluation techniques: direct substitution, factoring, rationalizing with conjugates, combining fractions, and using special limits. Solve indeterminate forms step by step.",
      keywords: keyWords.join(", "),
      url: "/calculus/limits/evaluating",
      name: "Evaluating Limits"
    },
  }
}
   }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  pitfallData,substitutionScope, seoData, sectionsContent, introContent, obj1Table, obj11Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures, factorCancelSteps, conjugateLimitSteps, expandSimplifySteps, strategicOneSteps, knownLimitSteps}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Plugging in the limit point can leave several odd-looking shapes. Which of them already tell you the answer?`,
        content: [
          `Each shape below records what the top and bottom, or the two terms, are doing as $x$ approaches the point. Some look harmless, some look alarming.`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Try several limits of each shape: three shapes always give the same result, three give different results.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `0/0, ∞/∞ and ∞ − ∞ fail because the shape leaves out how fast each part moves; 1/0 looks alarming but is settled.`,
        content: [
          `In $\\frac{x}{x}$, $\\frac{2x}{x}$ and $\\frac{x^2}{x}$ the top and bottom both go to $0$, but at different rates, and the rates decide the answer. By contrast $\\frac{1}{0}$-type limits always blow up — the shape is frightening, yet it fixes the outcome — and $0/5$ and $\\infty + \\infty$ leave nothing to argue about.`,
          `Each form represents a competition between opposing tendencies. In $0/0$, both numerator and denominator vanish—which vanishes faster determines the limit. In $\\infty - \\infty$, both terms grow without bound—their difference depends on relative growth rates.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: a shape is indeterminate when limits of that shape can come out to different values.`,
        content: [
          `It is like a tug-of-war reported only as "two teams pulling hard": the report cannot say who wins. The shape names a contest, not its result.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [indeterminate form](!/calculus/definitions#indeterminate_form) is a shape such as $\\frac{0}{0}$ that a limit can take on direct substitution without the shape fixing the value of the limit.`,
        formula: [
          `Several forms signal that [limit rules](!/calculus/limits/rules) cannot be applied directly:`,
          `@academic[formula_callout:Indeterminate Forms
$$\\frac{0}{0} \\qquad \\frac{\\infty}{\\infty} \\qquad 0 \\cdot \\infty \\qquad \\infty - \\infty$$]@`,
          `@academic[formula_callout:Indeterminate Forms
$$0^0 \\qquad 1^\\infty \\qquad \\infty^0$$]@`,
        ],
        footer: `So $0/0$, $\\infty/\\infty$ and $\\infty - \\infty$ from the table are indeterminate forms; $0/5$, $1/0$ and $\\infty + \\infty$ are not.`,
      },
      {
        id: 'kind',
        lead: `An indeterminate form is a signal about a limit, not a value: it says "more work needed".`,
        content: [
          `The techniques on this page settle the competition by algebra: they rewrite the expression until the competing parts can be compared directly. Once derivatives are available, one more tool handles most $\\frac{0}{0}$ and $\\frac{\\infty}{\\infty}$ forms at once. When $f$ and $g$ both tend to $0$, or both to $\\infty$, and the limit of $\\frac{f'(x)}{g'(x)}$ exists, the limit of $\\frac{f(x)}{g(x)}$ equals it. This is L'Hôpital's rule.`,
          `Indeterminate forms require transformation. The goal is to rewrite the expression so that substitution or [limit rules](!/calculus/limits/rules) apply.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rejected shapes are useful too: they finish a limit on the spot.`,
        content: `Seeing $0/5$ or $\\infty + \\infty$ after substitution means the limit is already known; seeing $1/0$ means it blows up, and only the sign is left to check. Only the indeterminate shapes send you to algebra — starting with [factoring and canceling](!/calculus/limits/evaluating#4).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation of indeterminate forms and the techniques that resolve them: factoring, rationalizing, expanding, and others.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
          <DiagramFrame
            key={'feature-matrix-direct-substitution'}
            id="direct-substitution-by-function-class"
            title="Where Direct Substitution Works"
            source="/calculus/limits/evaluating"
            related={false}
          >
            <FeatureMatrix data={fm_directSubstitution} />
          </DiagramFrame>,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-holeLimit'} dangerouslySetInnerHTML={{ __html: demoUnits.holeLimit }} />,
          `Factoring in section 4 removes the common factor x − 2 and fills in the value 4.`,
          `@academic[punchline:A $0/0$ from substitution decides nothing: the limit has to be read from the values near the point.]@`,
          <DiagramFrame
            key={'obj2-scope'}
            id="direct-substitution-scope"
            title="Where direct substitution works and where it stops"
            source="/calculus/limits/evaluating"
            before={`The card draws the line around direct substitution: the cases where plugging in $a$ gives the limit, and the one outcome that means more work.`}
            after={`A $0/0$ result is not an answer. It says the expression’s behaviour near $a$ is not yet determined.`}
          >
            <ScopeCard data={substitutionScope} variant="boundary" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <ConceptIntro key={'obj3-intro'} data={conceptIntro} />,
          <Theorem key={'thm-lhopital-rule'} id="lhopital-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate indeterminate powers](!/calculus/limits/methods/indeterminate-powers) →@`,
        ]
    },
    {
        id:'notation',
        title:sectionsContent.notation.title,
        link:``,
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
            inherited={sectionsContent.notation.inherited}
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={limitsNotationSheet}
            current={'/calculus/limits/evaluating'}
          />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-diagram'}
            id="factor-cancel-steps"
            title="Evaluating lim (x² − 4)/(x − 2) as x → 2"
            source="/calculus/limits/evaluating"
            before={"The section's example, one move at a time. The limit is the same at every step; only the form changes, until substitution works."}
            after={"If substitution still gives $0/0$ after one cancellation, the factor is present again and the step is repeated."}
          >
            <BeforeAfter
              data={factorCancelSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
          `@academic[punchline:Cancelling is allowed because a limit never uses the value at the point, only the values around it.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate a limit by factoring](!/calculus/limits/methods/factoring-limits) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-diagram'}
            id="conjugate-limit-steps"
            title="Evaluating lim (√(x + 1) − 1)/x as x → 0"
            source="/calculus/limits/evaluating"
            before={"The section's example, one move at a time. Watch the numerator: the radical disappears, and the factor $x$ behind the $0/0$ appears."}
            after={"Once the shared $x$ is in the open, this is the [factoring and canceling](!#4) case: cancel it, then substitute."}
          >
            <BeforeAfter
              data={conjugateLimitSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate a limit by rationalizing](!/calculus/limits/methods/rationalizing-limits) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-diagram'}
            id="expand-simplify-steps"
            title="Evaluating lim ((x + 1)² − 4)/(x − 1) as x → 1"
            source="/calculus/limits/evaluating"
            before={"The section's example, one move at a time. The factor $(x - 1)$ is there from the start, but only expanding and factoring show it."}
            after={"After the first move this is the [factoring and canceling](!#4) case: expanding a product, or simplifying a complex fraction, is often what reveals the cancellation needed."}
          >
            <BeforeAfter
              data={expandSimplifySteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-diagram'}
            id="strategic-one-steps"
            title="Evaluating lim (3x² + 5x − 1)/(2x² − 7) as x → ∞"
            source="/calculus/limits/evaluating"
            before={"The section's limit at infinity, one move at a time. Dividing by $x^2$ is the strategic form of $1$ here."}
            after={"After the division the numerator tends to $3$ and the denominator to $2$, the two leading coefficients. More on this in [limits at infinity](!/calculus/limits/infinity)."}
          >
            <BeforeAfter
              data={strategicOneSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-diagram'}
            id="known-limit-steps"
            title="Evaluating lim sin 3x / x as x → 0"
            source="/calculus/limits/evaluating"
            before={"The section's example, one move at a time. Each move brings the expression closer to the standard form $\\dfrac{\\sin u}{u}$."}
            after={"The factor $3$ left outside the limit is what carries the answer. The same rewriting works whenever part of an expression matches one of the [special limits](!/calculus/limits/special)."}
          >
            <BeforeAfter
              data={knownLimitSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
                  <div key={'unit-onesided'} dangerouslySetInnerHTML={{ __html: demoUnits.onesided }} />,
          `When the two sides agree the one-sided evaluation was unnecessary; when they differ it was the whole answer.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <div key={'unit-signAnalysis'} dangerouslySetInnerHTML={{ __html: demoUnits.signAnalysis }} />,
          `Because the two sides disagree, the two-sided limit at 3 does not exist, not even as ∞.`,
          <DiagramFrame
            key={'case-graph-infinite-limit-sign-grid'}
            id="infinite-limit-sign-grid"
            title="Which infinity, from the two signs"
            source="/calculus/limits/evaluating"
            related={false}
            before={"A nonzero numerator over a denominator that tends to $0$: one row per sign of the numerator, one column per side the denominator approaches from. Each sketch shows that side only."}
            after={"Like signs give $+\\infty$ and unlike signs give $-\\infty$, exactly as in ordinary division."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrame>,
          `@academic[punchline:A nonzero number over a vanishing denominator always blows up; the signs on each side decide which infinity.]@`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <Theorem key={'thm-one-minus-cos-over-x-squared-limit'} id="one-minus-cos-over-x-squared-limit" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj12.contentAfterRule1,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'feature-matrix-limit-playbook'}
            id="limit-evaluation-playbook"
            title="The Limit Evaluation Playbook"
            source="/calculus/limits/evaluating"
            related={false}
            layout="top"
          >
            <FeatureMatrix data={fm_limitPlaybook} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which limit technique should I use?](!/calculus/limits/methods/which-limit-technique) →@`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <DiagramFrame
            key={'obj14-mistakes'}
            id="evaluating-limit-pitfalls"
            title="Common pitfalls in evaluating limits"
            source="/calculus/limits/evaluating"
            after={sectionsContent.obj14.after}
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
        title:`Evaluating Limits FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Evaluating Limits</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/limits/evaluating" />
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