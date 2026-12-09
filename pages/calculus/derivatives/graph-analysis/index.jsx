// tables-optimized: v4 | 2026-05-24 | 4 tables (obj6 comparison, obj7 comparison, obj10 aggregation, overview summary capstone)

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

import functionTangentLineDiagrams from '@/app/components/calculus/visualizers/functionTangentLineDiagrams'
import functionOptimizationDiagrams from '@/app/components/functions/optimization/functionOptimizationDiagrams'
import functionConcavityDiagrams from '@/app/components/calculus/visualizers/functionConcavityDiagrams'
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How derivatives reveal the shape of a graph. The page covers tangent lines, where a function increases or decreases, critical points, the first and second derivative tests, concavity and inflection points, full curve sketching, optimization and related rates, with a summary of the whole toolkit.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 60.0 L8.8 57.8 L9.6 53.4 L10.4 49.4 L11.2 45.7 L12.0 42.2 L12.8 39.0 L13.6 36.0 L14.4 33.3 L15.2 30.8 L16.0 28.6 L16.8 26.5 L17.6 24.7 L18.4 23.1 L19.2 21.8 L20.0 20.6 L20.8 19.5 L21.6 18.7 L22.4 18.1 L23.2 17.6 L24.0 17.2 L24.8 17.0 L25.6 17.0 L26.4 17.1 L27.2 17.3 L28.0 17.6 L28.8 18.1 L29.6 18.7 L30.4 19.3 L31.2 20.0 L32.0 20.9 L32.8 21.8 L33.6 22.7 L34.4 23.8 L35.2 24.8 L36.0 26.0 L36.8 27.1 L37.6 28.3 L38.4 29.5 L39.2 30.8 L40.0 32.0 L40.8 33.2 L41.6 34.5 L42.4 35.7 L43.2 36.9 L44.0 38.0 L44.8 39.2 L45.6 40.2 L46.4 41.3 L47.2 42.2 L48.0 43.1 L48.8 44.0 L49.6 44.7 L50.4 45.3 L51.2 45.9 L52.0 46.4 L52.8 46.7 L53.6 46.9 L54.4 47.0 L55.2 47.0 L56.0 46.8 L56.8 46.4 L57.6 45.9 L58.4 45.3 L59.2 44.5 L60.0 43.4 L60.8 42.2 L61.6 40.9 L62.4 39.3 L63.2 37.5 L64.0 35.4 L64.8 33.2 L65.6 30.7 L66.4 28.0 L67.2 25.0 L68.0 21.8 L68.8 18.3 L69.6 14.6 L70.4 10.6 L71.2 6.2 L72.0 4.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25.454545454545457" cy="17.0" r="2.3" fill="#854F0B"/><circle cx="54.54545454545455" cy="47.0" r="2.3" fill="#27500A"/><circle cx="40.0" cy="32.0" r="2.3" fill="#0C447C"/><text x="40" y="70" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">f&#8242; = 0, f&#8243; = 0</text><text x="40" y="78" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">extrema and inflection</text></svg>`,
}

const tx_firstDerivativeTest = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', sketchCurve: '#06357A', sketchDot: '#B45309' },
  tree: {
    root: { name: 'Critical point $c$', sub: "classified by how $f'$ changes sign around it" },
    branches: [
      { leaves: [
        { name: 'Local maximum', condition: "$f'$ changes from positive to negative at $c$.", example: 'the function rises then falls',
          sketch: { x0: -2, x1: 2, y0: -1.2, y1: 1.4, axis: false, pieces: [{ f: (x) => 1 - 0.55 * x * x, from: -2, to: 2 }], dots: [[0, 1]] } },
        { name: 'Local minimum', condition: "$f'$ changes from negative to positive at $c$.", example: 'the function falls then rises',
          sketch: { x0: -2, x1: 2, y0: -1.4, y1: 1.2, axis: false, pieces: [{ f: (x) => 0.55 * x * x - 1, from: -2, to: 2 }], dots: [[0, -1]] } },
        { name: 'Neither', condition: "$f'$ does not change sign at $c$.", example: 'positive on both sides or negative on both sides',
          sketch: { x0: -2, x1: 2, y0: -1.3, y1: 1.3, axis: false, pieces: [{ f: (x) => 0.16 * x * x * x, from: -2, to: 2 }], dots: [[0, 0]] } }
      ] }
    ]
  },
  note: { label: 'When the test applies', text: "It works even when $f'(c)$ does not exist, as long as $f$ is continuous at $c$. No information about $f''$ is needed." }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import derivativesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-derivatives'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// CaseGraph 2026-11-12: "The two tests side by side" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    grid: {
      x0: -1.6, x1: 1.6, y0: -2.2, y1: 2.2,
      axes: [
        { id: 'v', name: 'Verdict at $c$', options: [
          { id: 'max', label: 'local maximum' },
          { id: 'min', label: 'local minimum' },
          { id: 'none', label: 'neither' } ] },
        { id: 't', name: 'Test', options: [
          { id: 'first', label: 'First derivative test', sub: "needs $f$ continuous at $c$; reads the sign of $f'$ left and right of $c$" },
          { id: 'second', label: 'Second derivative test', sub: "needs $f'(c) = 0$ and $f''(c)$ to exist; reads the sign of $f''(c)$" } ] },
      ],
      layout: { rows: 'v', cols: 't' },
      cells: {
        'max|first':   { f: (x) => 1 - x * x, solution: "$f'$: $+$ to $-$" },
        'max|second':  { f: (x) => 1 - x * x, solution: "$f''(c) < 0$" },
        'min|first':   { f: (x) => x * x - 1, solution: "$f'$: $-$ to $+$" },
        'min|second':  { f: (x) => x * x - 1, solution: "$f''(c) > 0$" },
        'none|first':  { f: (x) => x * x * x, roots: [{ x: 0, label: 'c' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], solution: 'no sign change' },
        'none|second': { f: (x) => x * x * x, roots: [{ x: 0, label: 'c' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], solution: "$f''(c) = 0$: inconclusive" },
      },
    },
  };
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// ProcedureV2 (stages) 2026-11-15: replaces the table obj10Table (optimization workflow: step, action, why it matters); actions and reasons taken from the table, run on the function of the section's own figure.
const optimizationStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { exprNow: 'Found so far' },
  run: {
    label: 'Absolute extremes of $x^4 - 4x^2$ on $[-3, 3]$',
    start: '$x^4 - 4x^2$ on $[-3, 3]$',
  },
  groups: [
    { label: 'Set up', sub: 'steps 1 to 3', kind: 'must', stages: [
      { n: 1, name: 'Quantity', what: 'Identify the quantity to optimize', cond: 'Why: names the objective the derivative will be taken of',
        example: 'the value of $x^4 - 4x^2$', exampleNote: 'both its largest and its smallest value are wanted' },
      { n: 2, name: 'One variable', what: 'Express it as a function of a single variable', cond: 'Why: constraints are used here to eliminate extra variables',
        example: '$f(x) = x^4 - 4x^2$', exampleNote: 'already in one variable, so there is nothing to eliminate' },
      { n: 3, name: 'Domain', what: 'Determine the feasible domain', cond: 'Why: physical or geometric meaning restricts where the variable can live',
        example: '$-3 \\leq x \\leq 3$', exampleNote: 'a closed interval, given with the problem' },
    ] },
    { label: 'Candidates', sub: 'step 4', kind: 'must', stages: [
      { n: 4, name: 'Critical points', what: 'Find the critical points inside that domain', cond: 'Why: candidates for the extremum come from $f\'(x) = 0$ or $f\'(x)$ undefined',
        example: '$f\'(x) = 4x^3 - 8x = 4x(x^2 - 2) = 0$', exampleNote: 'so $x = 0$ and $x = \\pm\\sqrt{2}$, all inside the interval' },
    ] },
    { label: 'The answer', sub: 'step 5', kind: 'out', stages: [
      { n: 5, name: 'Compare', what: 'Compare values at critical points and at the endpoints', cond: 'Why: on a closed interval, the Extreme Value Theorem guarantees the maximum and minimum lie among these',
        example: '$f(\\pm 3) = 45$, $f(0) = 0$, $f(\\pm\\sqrt{2}) = -4$', exampleNote: 'so the maximum is $45$, at $x = \\pm 3$, and the minimum is $-4$, at $x = \\pm\\sqrt{2}$',
        result: 'maximum $45$ at $x = \\pm 3$, minimum $-4$ at $x = \\pm\\sqrt{2}$' },
    ] },
  ],
}

// FeatureMatrix 2026-11-14: replaces the table overviewTable ("The Full Derivative Toolkit at a Glance"); converted from the table's own cells.
const fm_overviewTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Tool","features":[{"id":"c1","name":"What it reveals","type":"text"},{"id":"c2","name":"Derivative information needed","type":"text"}],"items":[{"id":"r1","name":"Value of f'(a)","values":{"c1":"slope and direction of f at the single point (a, f(a))","c2":"first derivative evaluated at a"}},{"id":"r2","name":"Tangent line","values":{"c1":"best linear approximation to f near x = a: y − f(a) = f'(a)(x − a)","c2":"first derivative evaluated at a"}},{"id":"r3","name":"Sign of f'","values":{"c1":"intervals where f is increasing or decreasing","c2":"first derivative across each interval"}},{"id":"r4","name":"Critical points","values":{"c1":"candidates for local extrema (must be tested further)","c2":"solutions of f'(x) = 0 plus points where f' is undefined"}},{"id":"r5","name":"First derivative test","values":{"c1":"classifies a critical point as max, min, or neither","c2":"sign of f' on each side of the critical point"}},{"id":"r6","name":"Second derivative test","values":{"c1":"faster classification when f'' is available and nonzero","c2":"value of f''(c) at a critical point with f'(c) = 0"}},{"id":"r7","name":"Sign of f''","values":{"c1":"intervals of concave up or concave down behavior","c2":"second derivative across each interval"}},{"id":"r8","name":"Inflection points","values":{"c1":"points where concavity reverses","c2":"f''(x) = 0 or undefined, plus a sign change of f'' across the point"}},{"id":"r9","name":"Curve sketching","values":{"c1":"a complete qualitative picture: monotonicity, extrema, concavity, asymptotes","c2":"f' and f'' combined with domain, intercepts, and end behavior"}},{"id":"r10","name":"Optimization","values":{"c1":"absolute maximum or minimum on a domain or under a constraint","c2":"critical points of the objective function, plus endpoint values"}},{"id":"r11","name":"Related rates","values":{"c1":"how an unknown rate of change depends on known rates of related quantities","c2":"implicit differentiation of a constraint equation with respect to time"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Concavity"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Sign of f'","features":[{"id":"c1","name":"Sign of f''","type":"text"},{"id":"c2","name":"What f does on the interval","type":"text"},{"id":"c3","name":"Visual picture","type":"text"}],"items":[{"id":"r1","name":"+","values":{"c1":"+","c2":"increasing and concave up","c3":"rising with slope getting steeper"}},{"id":"r2","name":"+","values":{"c1":"−","c2":"increasing and concave down","c3":"rising but flattening — like a thrown ball approaching its peak"}},{"id":"r3","name":"−","values":{"c1":"+","c2":"decreasing and concave up","c3":"falling but flattening — approaching a local minimum from the left"}},{"id":"r4","name":"−","values":{"c1":"−","c2":"decreasing and concave down","c3":"falling with slope getting more negative"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find tangent and normal lines", href: "/calculus/derivatives/techniques/tangent-normal-lines", desc: "The line through a point of the curve with slope $f'(a)$, and the perpendicular line.", level: "composite", here: "#2" },
      { skill: "Find where a function is increasing or decreasing", href: "/calculus/derivatives/techniques/increasing-decreasing-intervals", desc: "Sign chart of $f'$: the intervals where the graph rises and where it falls.", level: "composite", here: "#3" },
      { skill: "Find critical points and extrema", href: "/calculus/derivatives/techniques/critical-points", desc: "Solve $f'(x) = 0$, then classify each point as a maximum, minimum or neither.", level: "composite", here: "#4" },
      { skill: "Find concavity and inflection points", href: "/calculus/derivatives/techniques/concavity-inflection-points", desc: "Sign chart of $f''$: which way the graph bends, and where the bending switches.", level: "composite", here: "#7" },
      { skill: "Sketch a curve using derivatives", href: "/calculus/derivatives/techniques/curve-sketching", desc: "Domain, asymptotes, rise and fall, bending and key points, put together into one graph.", level: "composite", here: "#9" },
      { skill: "Solve optimization problems", href: "/calculus/derivatives/techniques/optimization-problems", desc: "Maximize or minimize a quantity under a constraint.", level: "applied", here: "#10" },
      { skill: "Solve related rates problems", href: "/calculus/derivatives/techniques/related-rates-problems", desc: "Rates of change of connected quantities.", level: "applied", here: "#11" },
    ] },
    { title: "More derivative techniques", items: [
      { skill: "Use implicit differentiation", href: "/calculus/derivatives/techniques/implicit-differentiation", desc: "Find $dy/dx$ when $y$ is not isolated, e.g. $x^2 + y^2 = 25$.", level: "composite" },
      { skill: "Use linear approximation", href: "/calculus/derivatives/techniques/linear-approximation", desc: "Estimate $f(x)$ near $a$ with the tangent line, and small changes with differentials.", level: "composite" },
      { skill: "Differentiate parametric curves", href: "/calculus/derivatives/techniques/parametric-differentiation", desc: "$dy/dx$ for $x = x(t)$, $y = y(t)$.", level: "composite" },
    ] },
  ],
  hub: { href: "/calculus/derivatives/techniques", label: "All derivative techniques" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/derivatives/graph-analysis')
const keyWords = [
  "graph analysis derivatives",
  "first derivative test",
  "second derivative test",
  "critical points calculus",
  "concavity",
  "inflection points",
  "increasing decreasing functions",
  "curve sketching",
  "optimization calculus",
  "related rates",
  "local maximum minimum",
  "tangent line equation",
  "extrema derivatives",
  "concave up concave down"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — comparison: first vs second derivative test
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Test</th>
      <th style="${tableHeaders.comparison}">When applicable</th>
      <th style="${tableHeaders.comparison}">How it works</th>
      <th style="${tableHeaders.comparison}">Verdict at c</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">First derivative test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f continuous at c (works even if f&apos;(c) does not exist)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">examine the sign of f&apos; immediately to the left and right of c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+ → −: local maximum;&nbsp; − → +: local minimum;&nbsp; no sign change: neither</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Second derivative test</td>
      <td style="padding: 12px 15px; color: #34495e;">f&apos;(c) = 0 and f&apos;&apos;(c) exists</td>
      <td style="padding: 12px 15px; color: #34495e;">evaluate the sign of f&apos;&apos;(c)</td>
      <td style="padding: 12px 15px; color: #34495e;">f&apos;&apos;(c) &gt; 0: local minimum;&nbsp; f&apos;&apos;(c) &lt; 0: local maximum;&nbsp; f&apos;&apos;(c) = 0: inconclusive</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — comparison: 4 sign combinations of f-prime and f-double-prime
  // (no apostrophes in comments in this file: hub-card extraction stashes
  // string literals before stripping comments, and a stray apostrophe
  // mis-pairs every quote after it)
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison} text-align: center;">Sign of f&apos;</th>
      <th style="${tableHeaders.comparison} text-align: center;">Sign of f&apos;&apos;</th>
      <th style="${tableHeaders.comparison}">What f does on the interval</th>
      <th style="${tableHeaders.comparison}">Visual picture</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">increasing and concave up</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rising with slope getting steeper</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">increasing and concave down</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rising but flattening — like a thrown ball approaching its peak</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decreasing and concave up</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">falling but flattening — approaching a local minimum from the left</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">−</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−</td>
      <td style="padding: 12px 15px; color: #34495e;">decreasing and concave down</td>
      <td style="padding: 12px 15px; color: #34495e;">falling with slope getting more negative</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — aggregation/process: optimization workflow
  const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">Why it matters</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify the quantity to optimize</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">names the objective the derivative will be taken of</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">express it as a function of a single variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constraints are used here to eliminate extra variables</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">determine the feasible domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">physical or geometric meaning restricts where the variable can live</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find the critical points inside that domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">candidates for the extremum come from f&apos;(x) = 0 or f&apos;(x) undefined</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">compare values at critical points and at the endpoints</td>
      <td style="padding: 12px 15px; color: #34495e;">on a closed interval, the Extreme Value Theorem guarantees the maximum and minimum lie among these</td>
    </tr>
  </tbody>
</table>
`

  // overview — summary capstone: master reference of derivative tools
  const overviewTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Tool</th>
      <th style="${tableHeaders.summary}">What it reveals</th>
      <th style="${tableHeaders.summary}">Derivative information needed</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Value of f&apos;(a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slope and direction of f at the single point (a, f(a))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first derivative evaluated at a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Tangent line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">best linear approximation to f near x = a:&nbsp; y − f(a) = f&apos;(a)(x − a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first derivative evaluated at a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign of f&apos;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intervals where f is increasing or decreasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first derivative across each interval</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Critical points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">candidates for local extrema (must be tested further)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solutions of f&apos;(x) = 0 plus points where f&apos; is undefined</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">First derivative test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">classifies a critical point as max, min, or neither</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign of f&apos; on each side of the critical point</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Second derivative test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">faster classification when f&apos;&apos; is available and nonzero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">value of f&apos;&apos;(c) at a critical point with f&apos;(c) = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign of f&apos;&apos;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intervals of concave up or concave down behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">second derivative across each interval</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inflection points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">points where concavity reverses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;&apos;(x) = 0 or undefined, plus a sign change of f&apos;&apos; across the point</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Curve sketching</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a complete qualitative picture: monotonicity, extrema, concavity, asymptotes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; and f&apos;&apos; combined with domain, intercepts, and end behavior</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Optimization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absolute maximum or minimum on a domain or under a constraint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">critical points of the objective function, plus endpoint values</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Related rates</td>
      <td style="padding: 12px 15px; color: #34495e;">how an unknown rate of change depends on known rates of related quantities</td>
      <td style="padding: 12px 15px; color: #34495e;">implicit differentiation of a constraint equation with respect to time</td>
    </tr>
  </tbody>
</table>
`

  // •

//   \u2022 First item
// \u2022 Second item

  
// <hr style="border-width:1px;"></hr>

// <hr style="color:blue;" />

// <hr style="border-color:#3498db; border-width:1px;" />



// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.notation)}
        // </div>,


//   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//     {processContent(sectionsContent.normal.parameters)}
// </div>,
        
//  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,


//  <div key={'dist'} style={{
//                     textAlign: 'center',
//                     transform: 'scale(0.98)',
//                     transformOrigin: 'center',
//                     marginTop:'50px',
//                     marginLeft:'-150px'
//                   }} dangerouslySetInnerHTML={{ 
//                     __html:   sectionContent.distributions.svg,
//                   }} />

//   const sectionsContent = {
//   // ─── /calculus/derivatives/graph-analysis ─────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// ## First Derivative

// - [Tangent Line](!/calculus/definitions#tangent_line) — line through $(a, f(a))$ with slope $f'(a)$
// - [Critical Point](!/calculus/definitions#critical_point) — where $f' = 0$ or $f'$ is undefined
// - [Local Extremum](!/calculus/definitions#local_extremum) — local maximum or minimum at a critical point
// - [Monotonic Function](!/calculus/definitions#monotonic_function) — $f' > 0$ means increasing, $f' < 0$ means decreasing

// ## Second Derivative

// - [Concavity](!/calculus/definitions#concavity) — $f'' > 0$ concave up, $f'' < 0$ concave down
// - [Inflection Point](!/calculus/definitions#inflection_point) — where concavity reverses`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `The Derivative at a Point`,
//     content: `
// The value $f'(a)$ is a number—the slope of the tangent line to the graph of $f$ at the point $(a, f(a))$. A positive value means the function is increasing at that instant. A negative value means it is decreasing. A value of zero means the graph is momentarily flat.

// The magnitude $|f'(a)|$ measures steepness. A derivative of $10$ at a point means the function is climbing steeply; a derivative of $0.01$ means it is nearly flat. The sign gives direction; the size gives intensity.

// At points where $f'(a)$ does not exist—corners, cusps, vertical tangents, or discontinuities—the function has no well-defined instantaneous rate of change. These points require separate treatment under [differentiability](!/calculus/derivatives/differentiability).
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Tangent Lines`,
//     content: `
// The tangent line to $f$ at $x = a$ passes through $(a, f(a))$ with slope $f'(a)$. Its equation in point-slope form is:

// $$y - f(a) = f'(a)(x - a)$$

// This line is the best linear approximation to $f$ near $x = a$. For values of $x$ close to $a$, the tangent line and the curve are nearly indistinguishable. This is the geometric foundation of [linear approximation](!/calculus/derivatives/differentials).

// The normal line at the same point is perpendicular to the tangent. If $f'(a) \\neq 0$, its slope is $-1/f'(a)$. If $f'(a) = 0$, the tangent is horizontal and the normal is vertical.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Increasing and Decreasing Functions`,
//     content: `
// The sign of $f'$ on an interval determines the direction of $f$ on that interval.

// If $f'(x) > 0$ for all $x$ in an open interval $(a, b)$, then $f$ is strictly increasing on $(a, b)$: larger inputs produce larger outputs. If $f'(x) < 0$ on $(a, b)$, then $f$ is strictly decreasing: larger inputs produce smaller outputs.

// The proof relies on the [Mean Value Theorem](!/calculus/derivatives/rules). For any two points $x_1 < x_2$ in $(a, b)$, there exists $c$ between them with $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$. If $f'(c) > 0$ and $x_2 - x_1 > 0$, then $f(x_2) - f(x_1) > 0$, confirming $f$ is increasing.

// To find where a function increases or decreases: solve $f'(x) = 0$ and identify where $f'$ is undefined, then test the sign of $f'$ in each resulting interval.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Critical Points`,
//     content: `
// A critical point of $f$ is a value $x = c$ in the domain of $f$ where either $f'(c) = 0$ or $f'(c)$ does not exist.

// Critical points are the only candidates for local extrema. If $f$ has a local maximum or minimum at $c$, then $c$ must be a critical point. This is Fermat's theorem: a local extremum at an interior point requires the derivative to vanish or fail to exist.

// The converse is false. The function $f(x) = x^3$ has $f'(0) = 0$, so $x = 0$ is a critical point, but $f$ has no extremum there—it increases through the origin. A critical point is a candidate that must be tested further.

// Finding critical points is the first step in any extremum or optimization problem. The subsequent tests—first derivative test and second derivative test—classify what happens at each candidate.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `The First Derivative Test`,
//     content: `
// The first derivative test classifies a critical point $c$ by examining how $f'$ changes sign around it.

// If $f'$ changes from positive to negative at $c$—the function rises then falls—then $f$ has a local maximum at $c$. If $f'$ changes from negative to positive—the function falls then rises—then $f$ has a local minimum at $c$. If $f'$ does not change sign—positive on both sides or negative on both sides—then $c$ is neither a maximum nor a minimum.

// The test works even when $f'(c)$ does not exist, as long as $f$ is continuous at $c$. It requires checking the sign of $f'$ in an interval immediately to the left and immediately to the right of $c$. No information about $f''$ is needed, making this test universally applicable among derivative-based classification methods.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `The Second Derivative Test`,
//     content: `
// When $f'(c) = 0$ and $f''(c)$ exists, the second derivative test provides a quicker classification.

// If $f''(c) > 0$, the graph is concave up at $c$, and the horizontal tangent sits at the bottom of a cup: $f$ has a local minimum at $c$. If $f''(c) < 0$, the graph is concave down, and the horizontal tangent sits at the top of a cap: $f$ has a local maximum at $c$.

// If $f''(c) = 0$, the test is inconclusive. The point might be an extremum or an inflection point—further analysis is required. In this case, fall back to the first derivative test or examine [higher-order derivatives](!/calculus/derivatives/higher-order).

// The second derivative test is faster than the first derivative test when $f''$ is easy to compute, but it cannot handle critical points where $f'$ does not exist. The table below sets the two tests side by side across their hypotheses, mechanics, and verdicts.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Concavity`,
//     content: `
// Concavity describes how the slope of $f$ changes, not whether the function rises or falls but how it bends while doing so.

// If $f''(x) > 0$ on an interval, the derivative $f'$ is increasing there: the slope gets steeper (or less negative). The graph bends upward—concave up. Visually, the curve lies above its tangent lines.

// If $f''(x) < 0$ on an interval, the derivative $f'$ is decreasing: the slope gets less steep (or more negative). The graph bends downward—concave down. The curve lies below its tangent lines.

// A function can be increasing and concave down simultaneously—rising but decelerating, like a ball thrown upward before reaching its peak. Concavity and direction are independent properties controlled by $f''$ and $f'$ respectively. The four sign combinations of $f'$ and $f''$ produce four qualitatively distinct shapes, collected in the table below alongside the visual picture each one produces.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Inflection Points`,
//     content: `
// An inflection point is a point where the concavity of $f$ changes—from concave up to concave down, or the reverse.

// At an inflection point, $f''$ must either equal zero or fail to exist. However, $f''(c) = 0$ alone does not guarantee an inflection point. The function $f(x) = x^4$ has $f''(0) = 0$, but the concavity does not change at $x = 0$—the graph is concave up on both sides. The sign of $f''$ must actually switch across the point.

// To locate inflection points: find where $f''(x) = 0$ or $f''$ is undefined, then verify that $f''$ changes sign. On the graph of $f'$, inflection points of $f$ correspond to local extrema of $f'$—the slope of $f$ reaches a peak or trough and reverses direction.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj9: {
//     title: `Curve Sketching`,
//     content: `
// Curve sketching assembles all derivative information into a complete picture of a function's graph.

// The process begins with preliminary analysis: domain, intercepts, symmetry (even, odd, periodic), and asymptotes. Vertical asymptotes arise where the function is undefined; horizontal asymptotes come from [limits at infinity](!/calculus/limits/infinity).

// First derivative analysis determines where $f$ increases and decreases, and locates all local extrema. Second derivative analysis determines concavity intervals and inflection points. End behavior—the function's direction as $x \\to \\pm\\infty$—frames the overall shape.

// Combining these elements produces a qualitative sketch without plotting individual points. The derivative framework reveals structure that pointwise computation alone would miss: a function might appear flat in a table of values while the derivatives expose a subtle extremum nearby.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj10: {
//     title: `Optimization`,
//     content: `
// Optimization finds the absolute maximum or minimum value of a function, often on a specified interval or subject to constraints.

// On a closed interval $[a, b]$, the Extreme Value Theorem guarantees that a continuous function attains both an absolute maximum and an absolute minimum. The candidates are the critical points inside $(a, b)$ and the endpoints $a$ and $b$. Evaluate $f$ at each candidate; the largest value is the absolute maximum, the smallest is the absolute minimum.

// Applied optimization problems translate a real scenario into a function of one variable. The steps are: identify the quantity to optimize, express it as a function of a single variable, determine the feasible domain, find critical points within that domain, and compare values at critical points and endpoints.

// The derivative identifies candidates; the context determines which candidate solves the problem. Checking that a critical point is actually a maximum (or minimum) rather than merely a critical point is an essential final step. The table below collects this procedure as a five-step recipe.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj11: {
//     title: `Related Rates`,
//     content: `
// Related rates problems involve two or more quantities that change simultaneously with respect to a common variable, usually time $t$. A known rate of change in one quantity determines an unknown rate of change in another, connected through an equation.

// The method uses [implicit differentiation](!/calculus/derivatives/techniques) with respect to $t$. Start with an equation relating the variables—geometric, physical, or algebraic. Differentiate both sides with respect to $t$, applying the chain rule to every variable that depends on $t$. Substitute known values and known rates, then solve for the unknown rate.

// Setting up the relationship correctly is the critical step. The equation must hold at all times, not just at the particular instant in question. Constants can be substituted only after differentiation—replacing a variable with a fixed value before differentiating eliminates its rate of change from the equation.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   overview: {
//     title: `The Full Derivative Toolkit at a Glance`,
//     content: `
// Every section above introduced a separate way the first or second derivative answers a question about the graph of f — direction, steepness, extrema, concavity, inflection, sketching, optimization, related rates. The table below lays them all out side by side: each tool, the geometric or applied question it settles, and the specific derivative information it needs.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// formulas-optimized: v1 | 2026-06-09 | 9 callouts (obj2, obj3, obj4, obj5, obj6, obj7, obj8, obj10)
// Concept introduction (section 4, "Critical Points") — template A,
// definition last. Running instance: f(x) = x³ − 3x and its slope at five
// points. Old obj4 text is kept in sectionsContent.obj4, unused; its five
// passages, formula box and link, Fermat's theorem box, pitfall, the critical
// demo frame and its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSlopeTable = ciTableOpen(['x', 'f(x) = x³ − 3x', "slope f′(x) = 3x² − 3", 'peak or valley?']) +
  ciRow(['−2', '−2', '9', 'no, still rising']) +
  ciRow(['−1', '2', '0', 'peak'], { shade: true, color: '#2563EB', cols: [2, 3] }) +
  ciRow(['0', '0', '−3', 'no, falling']) +
  ciRow(['1', '−2', '0', 'valley'], { shade: true, color: '#2563EB', cols: [2, 3] }) +
  ciRow(['2', '2', '9', 'no, rising'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/derivatives/graph-analysis ─────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
## First Derivative

- [Tangent Line](!/calculus/definitions#tangent_line) — line through $(a, f(a))$ with slope $f'(a)$
- [Critical Point](!/calculus/definitions#critical_point) — where $f' = 0$ or $f'$ is undefined
- [Local Extremum](!/calculus/definitions#local_extremum) — local maximum or minimum at a critical point
- [Monotonic Function](!/calculus/definitions#monotonic_function) — $f' > 0$ means increasing, $f' < 0$ means decreasing

## Second Derivative

- [Concavity](!/calculus/definitions#concavity) — $f'' > 0$ concave up, $f'' < 0$ concave down
- [Inflection Point](!/calculus/definitions#inflection_point) — where concavity reverses`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `The Derivative at a Point`,
    content: `
The value $f'(a)$ is a number—the slope of the tangent line to the graph of $f$ at the point $(a, f(a))$. A positive value means the function is increasing at that instant. A negative value means it is decreasing. A value of zero means the graph is momentarily flat.

The magnitude $|f'(a)|$ measures steepness. A derivative of $10$ at a point means the function is climbing steeply; a derivative of $0.01$ means it is nearly flat. The sign gives direction; the size gives intensity.

At points where $f'(a)$ does not exist—corners, cusps, vertical tangents, or discontinuities—the function has no well-defined instantaneous rate of change. These points require separate treatment under [differentiability](!/calculus/derivatives/differentiability).
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Tangent Lines`,
    content: `
The tangent line to $f$ at $x = a$ passes through $(a, f(a))$ with slope $f'(a)$. Its equation in point-slope form is:

@academic[formula_callout:Tangent Line Equation
$$y - f(a) = f'(a)(x - a) \\qquad y = f(a) + f'(a)(x - a)$$
/calculus/formulas#tangent_line_equation]@

@academic[pitfall,aside:true,width:35%:Leaving x in the slope
Putting the derivative function into the formula for $f(x) = x^2$ at $a = 3$ gives $y - 9 = 2x(x - 3)$, a parabola, not a line. The slope is the number $f'(3) = 6$: $y - 9 = 6(x - 3)$, so $y = 6x - 9$.
[Read more](!#pitfall-leaving-x-in-the-slope)]@

This line is the best linear approximation to $f$ near $x = a$. For values of $x$ close to $a$, the tangent line and the curve are nearly indistinguishable. This is the geometric foundation of [linear approximation](!/calculus/derivatives/differentials). The [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator) finds this equation for any function and point and draws the line on the curve.

The normal line at the same point is perpendicular to the tangent. If $f'(a) \\neq 0$, its slope is $-1/f'(a)$. If $f'(a) = 0$, the tangent is horizontal and the normal is vertical.

@academic[formula_callout:Normal Line Equation
$$y - f(a) = -\\frac{1}{f'(a)}(x - a)$$
/calculus/formulas#normal_line_equation]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Notation of Graph Analysis`,
    lead: `Three working conventions the tests below lean on: the reserved letter $c$, the sign-change arrow, and inequalities written on whole functions.`,
    inherited: `$f'$ and $f'(a)$ — [the derivative function](!/calculus/derivatives/function#notation); $f''$ — [higher-order derivatives](!/calculus/derivatives/higher-order#notation); the $\\implies$ arrow — [logical implication](!/logic/propositional-logic/semantics/implication).`,
    entries: [
      {
        id: 'critical-c',
        tex: `$c$`,
        read: `The critical number c`,
        means: `A witness letter: a specific but unnamed point. $x$ ranges, $a$ is a chosen anchor, $c$ is **found** — by solving $f'(c) = 0$, by spotting where $f'$ fails to exist (**Critical Points** below), or handed over by the Mean Value Theorem.`,
        cases: `$f'(c) = 0$ and “$f'(c)$ does not exist” are both critical — forgetting the second loses corner extrema like $|x|$ at $0$.`,
        alsoWritten: `$x_0$ — the subscript-zero convention, standard in Russian and European texts for the same distinguished point.`,
        confusedWith: `The capital $+C$ of the [indefinite integral](!/calculus/integrals/indefinite) — an arbitrary constant, free to be anything; this $c$ is the opposite, one fixed point.`,
      },
      {
        id: 'sign-change-arrow',
        tex: `$f': \\; + \\to -$`,
        read: `f prime changes from positive to negative`,
        means: `Sign immediately left of $c$, then immediately right. The arrow is spatial — crossing $c$ — not the limit arrow of [two-sided limits](!/calculus/limits/two-sided#notation), which shares the glyph.`,
        cases: `$+ \\to -$ — local max; $- \\to +$ — local min; no change — neither, as in **The First Derivative Test** below.`,
        alsoWritten: `Sign charts: intervals in a row, signs beneath. French texts draw the **tableau de variations**, with ↗ and ↘ arrows carrying the same information pictorially.`,
        confusedWith: `A statement about $f'(c)$ itself. The test reads the sign **around** $c$, never at it — $f'(c)$ may be zero or fail to exist and the test still runs.`,
      },
      {
        id: 'function-inequality',
        tex: `$f' > 0$ on $(a,b)$`,
        read: `f prime is positive on the interval`,
        means: `An inequality on a whole function: $f'(x) > 0$ for **every** $x$ in $(a,b)$, argument suppressed. The quantifier is hidden in the word “on”.`,
        cases: `At a single point — $f''(c) > 0$, the second-derivative test's hypothesis. On an interval — monotonicity and concavity claims. The two read alike and assert very different amounts.`,
        alsoWritten: `Spelled out: $\\forall x \\in (a,b),\\; f'(x) > 0$ — the [universal quantifier](!/logic) made visible.`,
        confusedWith: `“$f'$ is positive somewhere.” The suppressed quantifier is **every**, not **some** — one sign check per interval only suffices after the zeros of $f'$ have been found, which is what makes critical points the required first step.`,
      },
    ],
    symbolsHref: `/math-symbols/calculus`,
    symbolsLabel: `All calculus symbols`,
    parentHref: `/calculus/derivatives`,
    parentLabel: `Derivatives`,
  },
  obj3: {
    title: `Increasing and Decreasing Functions`,
    content: `
The sign of $f'$ on an interval determines the direction of $f$ on that interval.

If $f'(x) > 0$ for all $x$ in an open interval $(a, b)$, then $f$ is strictly increasing on $(a, b)$: larger inputs produce larger outputs. If $f'(x) < 0$ on $(a, b)$, then $f$ is strictly decreasing: larger inputs produce smaller outputs.`,
  contentAfterRule1: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

The proof relies on the [Mean Value Theorem](!/calculus/derivatives/rules). For any two points $x_1 < x_2$ in $(a, b)$, there exists $c$ between them with $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$. If $f'(c) > 0$ and $x_2 - x_1 > 0$, then $f(x_2) - f(x_1) > 0$, confirming $f$ is increasing.`,
    afterProof: `To find where a function increases or decreases: solve $f'(x) = 0$ and identify where $f'$ is undefined, then test the sign of $f'$ in each resulting interval.

@academic[pitfall,aside:true,width:35%:Joining intervals across a break
For $f(x) = -\\frac{1}{x}$, $f'(x) = \\frac{1}{x^2} > 0$ wherever it exists, yet "increasing on $(-\\infty, 0) \\cup (0, \\infty)$" is false: $f(-1) = 1 > f(1) = -1$. The function is increasing on $(-\\infty, 0)$ and on $(0, \\infty)$, separately.
[Read more](!#pitfall-joining-intervals-across-a-break)]@

The points found this way split the domain into open intervals. On each interval $f'$ keeps a single sign, so one test value inside it is enough: for $f(x) = x^3 - 3x$, the points $x = \\pm 1$ give three intervals, and $f'(-2) = 9$, $f'(0) = -3$ and $f'(2) = 9$ show that $f$ increases, decreases, then increases again. A value of $x$ where $f$ itself is undefined also splits the domain, since $f'$ cannot exist there either.

@academic[punchline:On each interval where $f'$ keeps one sign, that sign alone tells whether $f$ rises or falls.]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Critical Points`,
    content: `
A critical point of $f$ is a value $x = c$ in the domain of $f$ where either $f'(c) = 0$ or $f'(c)$ does not exist.

@academic[formula_callout:Critical Point Condition
$$f'(c) = 0 \\quad \\text{or} \\quad f'(c) \\text{ undefined}$$
/calculus/formulas#critical_point_condition]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

Critical points are the only candidates for local extrema.

This is Fermat's theorem: a local extremum at an interior point requires the derivative to vanish or fail to exist.

@academic[pitfall,aside:true,width:35%:Skipping points where the derivative is undefined
Solving only $f'(x) = 0$ for $f(x) = x^{2/3}$ finds nothing, since $f'(x) = \\frac{2}{3}x^{-1/3}$ is never $0$. But $f'(0)$ does not exist, so $x = 0$ is a critical point, and it is the minimum: $f(0) = 0$.
[Read more](!#pitfall-skipping-points-where-the-derivative-is-undefined)]@

The converse is false. The function $f(x) = x^3$ has $f'(0) = 0$, so $x = 0$ is a critical point, but $f$ has no extremum there—it increases through the origin. A critical point is a candidate that must be tested further.

Finding critical points is the first step in any extremum or optimization problem. The subsequent tests—first derivative test and second derivative test—classify what happens at each candidate.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `The First Derivative Test`,
    content: `
The first derivative test classifies a critical point $c$ by examining how $f'$ changes sign around it.

If $f'$ changes from positive to negative at $c$—the function rises then falls—then $f$ has a local maximum at $c$. If $f'$ changes from negative to positive—the function falls then rises—then $f$ has a local minimum at $c$. If $f'$ does not change sign—positive on both sides or negative on both sides—then $c$ is neither a maximum nor a minimum.`,
  contentAfterRule2: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@


The test works even when $f'(c)$ does not exist, as long as $f$ is continuous at $c$. It requires checking the sign of $f'$ in an interval immediately to the left and immediately to the right of $c$. No information about $f''$ is needed, which makes this test the most widely applicable of the derivative-based classification methods.

The test needs one sign of $f'$ on a whole interval just left of $c$ and one sign on a whole interval just right of it. For a non-constant polynomial such intervals always exist, because $f'$ has only finitely many zeros and keeps one sign between neighboring ones. The test is a sufficient condition for an extremum: when it gives a verdict, the verdict is right.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `The Second Derivative Test`,
    content: `
When $f'(c) = 0$ and $f''(c)$ exists, the second derivative test provides a quicker classification.

If $f''(c) > 0$, the graph is concave up at $c$, and the horizontal tangent sits at the bottom of a cup: $f$ has a local minimum at $c$. If $f''(c) < 0$, the graph is concave down, and the horizontal tangent sits at the top of a cap: $f$ has a local maximum at $c$.`,
  contentAfterRule3: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Swapping the two verdicts
Reading $f''(c) > 0$ as a peak calls $x = 1$ a maximum of $f(x) = x^3 - 3x$, where $f''(1) = 6$. A positive second derivative means a cup, so $x = 1$ is the local minimum, $f(1) = -2$; the maximum is at $x = -1$, where $f''(-1) = -6$.
[Read more](!#pitfall-swapping-the-two-verdicts)]@

If $f''(c) = 0$, the test is inconclusive. The point might be an extremum or an inflection point—further analysis is required. In this case, fall back to the first derivative test or examine [higher-order derivatives](!/calculus/derivatives/higher-order).

The second derivative test is faster than the first derivative test when $f''$ is easy to compute, but it cannot handle critical points where $f'$ does not exist. The table below sets the two tests side by side across their hypotheses, mechanics, and verdicts.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Concavity`,
    content: `
Concavity describes how the slope of $f$ changes, not whether the function rises or falls but how it bends while doing so.

If $f''(x) > 0$ on an interval, the derivative $f'$ is increasing there: the slope gets steeper (or less negative). The graph bends upward—concave up. Visually, the curve lies above its tangent lines.

If $f''(x) < 0$ on an interval, the derivative $f'$ is decreasing: the slope gets less steep (or more negative). The graph bends downward—concave down. The curve lies below its tangent lines.`,
  contentAfterRule4: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

A function can be increasing and concave down simultaneously—rising but decelerating, like a ball thrown upward before reaching its peak. Concavity and direction are independent properties controlled by $f''$ and $f'$ respectively. The four sign combinations of $f'$ and $f''$ produce four qualitatively distinct shapes, collected in the table below alongside the visual picture each one produces.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Inflection Points`,
    content: `
An inflection point is a point where the concavity of $f$ changes—from concave up to concave down, or the reverse.`,
  contentAfterRule5: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@


At an inflection point, $f''$ must either equal zero or fail to exist. However, $f''(c) = 0$ alone does not guarantee an inflection point. The function $f(x) = x^4$ has $f''(0) = 0$, but the concavity does not change at $x = 0$—the graph is concave up on both sides. The sign of $f''$ must actually switch across the point.

To locate inflection points: find where $f''(x) = 0$ or $f''$ is undefined, then verify that $f''$ changes sign. On the graph of $f'$, inflection points of $f$ correspond to local extrema of $f'$—the slope of $f$ reaches a peak or trough and reverses direction.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Curve Sketching`,
    content: `
Curve sketching assembles all derivative information into a complete picture of a function's graph.

The process begins with preliminary analysis: domain, intercepts, symmetry (even, odd, periodic), and asymptotes. Vertical asymptotes arise where the function is undefined; horizontal asymptotes come from [limits at infinity](!/calculus/limits/infinity).

First derivative analysis determines where $f$ increases and decreases, and locates all local extrema. Second derivative analysis determines concavity intervals and inflection points. End behavior—the function's direction as $x \\to \\pm\\infty$—frames the overall shape.

Combining these elements produces a qualitative sketch without plotting individual points. The derivative framework reveals structure that pointwise computation alone would miss: a function might appear flat in a table of values while the derivatives expose a subtle extremum nearby.

@academic[punchline:The signs of $f'$ and $f''$, read interval by interval, fix the shape of a graph before a single point is plotted.]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj10: {
    title: `Optimization`,
    content: `
Optimization finds the absolute maximum or minimum value of a function, often on a specified interval or subject to constraints.

On a closed interval $[a, b]$, the Extreme Value Theorem guarantees that a continuous function attains both an absolute maximum and an absolute minimum. The candidates are the critical points inside $(a, b)$ and the endpoints $a$ and $b$. Evaluate $f$ at each candidate; the largest value is the absolute maximum, the smallest is the absolute minimum.`,
  contentAfterRule6: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Forgetting the endpoints
Comparing only the critical values of $f(x) = x^3 - 3x$ on $[-3, 3]$, $f(-1) = 2$ and $f(1) = -2$, gives a maximum of $2$. The endpoints give $f(3) = 18$ and $f(-3) = -18$, so the absolute maximum is $18$ and the absolute minimum is $-18$.
[Read more](!#pitfall-forgetting-the-endpoints)]@

Applied optimization problems translate a real scenario into a function of one variable. The steps are: identify the quantity to optimize, express it as a function of a single variable, determine the feasible domain, find critical points within that domain, and compare values at critical points and endpoints.

The derivative identifies candidates; the context determines which candidate solves the problem. Checking that a critical point is actually a maximum (or minimum) rather than merely a critical point is an essential final step. The steps below collect this procedure as a five-step recipe, carried out on one function.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj11: {
    title: `Related Rates`,
    content: `
Related rates problems involve two or more quantities that change simultaneously with respect to a common variable, usually time $t$. A known rate of change in one quantity determines an unknown rate of change in another, connected through an equation.

The method uses [implicit differentiation](!/calculus/derivatives/techniques) with respect to $t$. Start with an equation relating the variables—geometric, physical, or algebraic. Differentiate both sides with respect to $t$, applying the chain rule to every variable that depends on $t$. Substitute known values and known rates, then solve for the unknown rate.

@academic[pitfall,aside:true,width:35%:Dropping the chain-rule factor
Differentiating $A = \\pi r^2$ with respect to $t$ as $\\frac{dA}{dt} = 2\\pi r$ leaves out $\\frac{dr}{dt}$. With $r = 5$ and $\\frac{dr}{dt} = 2$ this gives $10\\pi$; the chain rule gives $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 20\\pi$.
[Read more](!#pitfall-dropping-the-chain-rule-factor)]@

Setting up the relationship correctly is the critical step. The equation must hold at all times, not just at the particular instant in question. Constants can be substituted only after differentiation—replacing a variable with a fixed value before differentiating eliminates its rate of change from the equation.

@academic[punchline:Differentiate the relation that holds at every instant, and only then substitute the numbers of the moment.]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  overview: {
    title: `The Full Derivative Toolkit at a Glance`,
    content: `
Every section above introduced a separate way the first or second derivative answers a question about the graph of f — direction, steepness, extrema, concavity, inflection, sketching, optimization, related rates. The table below lays them all out side by side: each tool, the geometric or applied question it settles, and the specific derivative information it needs.
`,
    before: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the formulas of the page into four families, and the buttons above the cards show one family at a time. Each formula has a line on what it tells about the graph, with a link to the section that explains it, and formulas that come as opposites sit side by side on one line.

The first family gives the tangent line and the normal line at a point. The first-derivative family covers rising and falling, the condition for a critical point and the first derivative test for a maximum or a minimum. The second-derivative family covers concavity, the second derivative test and the condition for an inflection point, and the last family states the Extreme Value Theorem behind optimization.`,
    before: ``,
    after: `The first derivative locates the candidates and the second describes the bending around them, so a sketch usually needs both signs on every interval. For an absolute maximum or minimum on a closed interval, the endpoints join the critical points as candidates.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Six mistakes cause many wrong answers when derivatives are used to read a graph. Each is marked by a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip stops one step short. The slope of a tangent line is the number $f'(a)$, the sign test speaks about one interval at a time, critical points include those where $f'$ does not exist, $f'' > 0$ marks a minimum, the endpoints compete for the absolute extremum, and a related rate keeps its chain-rule factor $\\frac{dr}{dt}$. Evaluating $f$ at a few points, or checking the units, catches each slip.`,
    link: '',
  },
};


const introContent = {
  id: `intro`,
  title: `Reading Functions Through Their Derivatives`,
  content: `
A function's graph carries information about direction, curvature, turning points, and long-run behavior. The derivative extracts this information systematically. Where the derivative is positive, the function rises. Where it is negative, the function falls. Where it equals zero, something potentially interesting happens—a peak, a valley, or a momentary pause.

The second derivative adds depth. It determines whether the graph bends upward or downward, distinguishing between a function that accelerates and one that decelerates. Together, the first and second derivatives provide a complete toolkit for analyzing the shape of any differentiable function.

This page develops the full framework: from the derivative at a single point through tangent lines, monotonicity, extrema, concavity, inflection points, curve sketching, optimization, and related rates.
`
};



// FAQ pass: all eleven originals restated their own h2 — derivative at a
// point, tangent lines, increasing/decreasing, critical points, both tests,
// concavity, inflection points, curve sketching, optimization, related
// rates. Replaced with six results the headings hide: the normal line, the
// two "candidate is not a verdict" traps, the independence of direction and
// bending, the choice between the tests, and the related-rates timing rule.
// FAQ pass 2026-10-31: kept all six. Added -1/x, positive derivative yet not
// increasing (pitfall box under "Increasing and Decreasing Functions"), the
// minimum the first derivative test cannot read (fact box under "The First
// Derivative Test"), and the bell curve's inflection points at one standard
// deviation (fact box under "Inflection Points").
const faqQuestions = {
  obj1: {
    question: "How do you find the equation of the normal line?",
    answer: "The normal line at x = a is perpendicular to the tangent there, so it passes through (a, f(a)) with slope −1/f′(a), giving y − f(a) = −(1/f′(a))(x − a). The negative reciprocal comes from perpendicularity. If f′(a) = 0 the tangent is horizontal, so the normal is the vertical line x = a and no slope formula applies.",
    sectionId: "2"
  },
  obj2: {
    question: "Is every critical point a maximum or minimum?",
    answer: "No. Critical points are the only candidates for a local extremum, but many are not extrema. f(x) = x³ has f′(0) = 0, yet the function increases straight through the origin — no peak, no valley. That is why finding critical points is only the first step; the first or second derivative test has to classify each one.",
    sectionId: "4"
  },
  obj3: {
    question: "Should you use the first or second derivative test?",
    answer: "Use the second derivative test when f′(c) = 0 and f″ is easy to compute — it is a single evaluation rather than a sign check on both sides. Use the first derivative test when f″(c) = 0, when f″ is awkward, or when f′(c) does not exist, since the second test cannot handle that case at all.",
    sectionId: "6"
  },
  obj4: {
    question: "Can a function be increasing and concave down at the same time?",
    answer: "Yes — direction and bending are independent. The sign of f′ says whether the function rises or falls; the sign of f″ says how the slope is changing. A ball thrown upward is rising while decelerating: f′ > 0 and f″ < 0. The four sign combinations of f′ and f″ give four distinct graph shapes.",
    sectionId: "7"
  },
  obj5: {
    question: "Does f″(x) = 0 always mean there is an inflection point?",
    answer: "No. It makes the point a candidate, not a verdict — the concavity has to actually reverse there. For f(x) = x⁴, f″(0) = 0, yet the graph is concave up on both sides of the origin, so there is no inflection. Always confirm that f″ changes sign across the point before calling it one.",
    sectionId: "8"
  },
  obj6: {
    question: "Why can't you substitute values before differentiating in a related rates problem?",
    answer: "Because substituting a value first turns a variable into a constant, and constants have zero rate of change — the term you needed disappears from the differentiated equation. Set up a relation that holds at every instant, differentiate it with respect to t using [implicit differentiation](!/calculus/derivatives/techniques), and only then plug in the values true at that moment.",
    sectionId: "11"
  },
  obj7: {
    question: "Can a function have a positive derivative everywhere and not be increasing?",
    answer: "Yes, if its domain has a break. For $f(x) = -\\frac{1}{x}$, $f'(x) = \\frac{1}{x^2} > 0$ for every $x \\neq 0$, yet $-1 < 1$ while $f(-1) = 1 > f(1) = -1$. The sign test speaks about one open interval at a time, so $f$ is increasing on $(-\\infty, 0)$ and on $(0, \\infty)$ separately, but not on their union.",
    sectionId: "3"
  },
  obj8: {
    question: "Can the first derivative test fail?",
    answer: "Yes, when $f'$ has no single sign on either side of the point. For $f(x) = x^2\\left(2 + \\sin\\frac{1}{x}\\right)$ with $f(0) = 0$, the point $0$ is a strict minimum, since $f(x) \\geq x^2$. Yet $f'(x) = 2x\\left(2 + \\sin\\frac{1}{x}\\right) - \\cos\\frac{1}{x}$ takes both signs on every interval beside $0$, so the test has no sign to read. When the test does give a verdict, the verdict is right.",
    sectionId: "5"
  },
  obj9: {
    question: "Where are the inflection points of the bell curve?",
    answer: "One standard deviation from the center. For the standard bell curve $f(x) = e^{-x^2/2}$, the second derivative is $f''(x) = (x^2 - 1)e^{-x^2/2}$, which changes sign at $x = \\pm 1$. Between them the curve is a cap, outside them a cup. So $\\sigma$ can be read off a drawn bell curve as the distance from the peak to the point where the bending changes.",
    sectionId: "8"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Graph Analysis with Derivatives",
    "description": "Complete guide to analyzing graphs with derivatives: critical points, first and second derivative tests, concavity, inflection points, curve sketching, optimization, and related rates.",
    "url": "https://www.learnmathclass.com/calculus/derivatives/graph-analysis",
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
      "name": "Graph Analysis with Derivatives"
    },
    "teaches": [
      "Tangent lines and derivative at a point",
      "Increasing and decreasing functions",
      "Critical points and extrema tests",
      "Concavity and inflection points",
      "Curve sketching techniques",
      "Optimization and related rates"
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
        "name": "Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Graph Analysis with Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives/graph-analysis"
      }
    ]
  }
}

  //  return {
  //     props:{
  //        sectionsContent,
  //        introContent,
  //         seoData: {
  //       title: "Graph Analyzis with Derivatives | Learn Math Class",
  //       description: "Metadescription",
  //       keywords: keyWords.join(", "),
  //       url: "/calculus/derivatives/graph-analysis",
  //        name: "name"
  //     },
        
  //      }
  //   }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    slopeTable: ciSlopeTable,
  };

  const demoUnits = {
    tangent: demoUnitFrame({
      svg: functionTangentLineDiagrams.pos,
      caption: 'Tangent at P with slope f&#8242;(c) = 1.89',
      text: 'The line touches the curve at P and nowhere else nearby, and its slope 1.89 is the derivative at that point; the point-slope equation of the section is this line written out. Where the curve is steeper the line tilts more, where the curve flattens the line goes level. Drag P along the curve and read the slope on the',
      href: '/calculus/visual-tools/tangent-line',
      linkText: 'tangent line at a point tool',
    }),
    critical: demoUnitFrame({
      svg: functionOptimizationDiagrams['cubic-bump'],
      caption: 'x&#179; &#8722; 3x on [&#8722;3, 3]: critical points at x = &#177;1',
      text: 'The derivative 3x&#178; &#8722; 3 vanishes at x = &#8722;1 and x = 1, and the tool marks both: a local maximum on the left, a local minimum on the right, each with a horizontal tangent. Nothing else in the interval is a candidate for an extreme except the two endpoints. Change the interval or the function and watch the candidates recomputed on the',
      href: '/calculus/visual-tools/optimization',
      linkText: 'optimization and critical points visualizer',
    }),
    secondTest: demoUnitFrame({
      svg: functionConcavityDiagrams.up,
      caption: 'f&#8243;(c) = 2.60: concave up, a cup',
      text: 'At the marked point the curve bends upward and the second derivative is positive; a horizontal tangent here would sit at the bottom of the cup, which is the local-minimum case of the second derivative test. Turn the bend over and the sign flips with it. Move the marker to a downward bend on the',
      href: '/calculus/visual-tools/inflection-points',
      linkText: 'concavity and inflection points tool',
    }),
    concavity: demoUnitFrame({
      svg: functionConcavityDiagrams.down,
      caption: 'f&#8243;(c) = &#8722;2.60: concave down',
      text: 'Here the slopes decrease as x increases: the tangent lines turn clockwise as they move right, and the curve stays below each of them. That is concavity read from the second derivative, negative throughout this stretch. Compare the two bends side by side on the',
      href: '/calculus/visual-tools/inflection-points',
      linkText: 'concavity and inflection points tool',
    }),
    inflection: demoUnitFrame({
      svg: functionConcavityDiagrams.infl,
      caption: 'f&#8243;(c) = 0.00: the bending changes sides',
      text: 'To the left of the marker the curve cups down, to the right it cups up, and at the marker itself the second derivative is exactly zero while it changes sign: the definition of an inflection point in one picture. A zero of f&#8243; without the sign change would not qualify. Slide the marker through the crossing on the',
      href: '/calculus/visual-tools/inflection-points',
      linkText: 'concavity and inflection points tool',
    }),
    optimization: demoUnitFrame({
      svg: functionOptimizationDiagrams['quartic-w'],
      caption: 'x&#8308; &#8722; 4x&#178; on [&#8722;3, 3]: critical points and endpoints',
      text: 'The W-shaped quartic has three critical points, two minima at x = &#177;&#8730;2 and a local maximum at 0, and the tool lists them beside the two endpoints; the absolute extremes on the closed interval are found by comparing just these five values. That is the Extreme Value Theorem turned into a procedure. Narrow the interval and watch the absolute maximum move to an endpoint on the',
      href: '/calculus/visual-tools/optimization',
      linkText: 'optimization and critical points visualizer',
    }),
    noSignChange: demoUnitFrame({
      svg: functionOptimizationDiagrams.cubic,
      caption: 'A critical point that is neither max nor min',
      text: 'f(x) = x&#179; with f&#8242;(x) = 3x&#178; and f&#8243;(x) = 6x. At x = 0 the derivative touches zero, so 0 is a critical point, but f&#8242; is positive just to the left and just to the right: it does not change sign. By the first derivative test the point is neither a maximum nor a minimum, and the graph keeps rising through it. The second derivative is 0 there too, so only the sign of f&#8242; settles the case. Try other families on the',
      href: '/calculus/visual-tools/optimization',
      linkText: 'optimization and critical points visualizer',
    }),
  };

  const cubicDirectionProfile = {
    header: {
      kicker: 'one function, sign of the derivative',
      title: 'Where x³ − 3x rises and falls',
      formula: "$f'(x) = 3x^2 - 3$",
    },
    quickStats: [
      { n: '2', label: 'critical points' },
      { n: '3', label: 'intervals' },
    ],
    graph: {
      xRange: [-2.4, 2.4], yRange: [-4.2, 4.2],
      points: Array.from({ length: 241 }, (_, i) => {
        const x = -2.4 + i * 0.02;
        return [Number(x.toFixed(2)), Number((x * x * x - 3 * x).toFixed(4))];
      }),
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-4, -2, 0, 2, 4],
    },
    features: [
      { id: 'crit', kind: 'warm', points: [{ x: -1, y: 2 }, { x: 1, y: -2 }] },
      { id: 'test', points: [{ x: -2, y: -2 }, { x: 0, y: 0 }, { x: 2, y: 2 }] },
    ],
    intervals: [
      { label: "sign of f'", spans: [
        { from: null, to: -1, kind: 'pos', sign: '+' },
        { from: -1, to: 1, kind: 'neg', sign: '−' },
        { from: 1, to: null, kind: 'pos', sign: '+' },
      ] },
      { label: 'direction', spans: [
        { from: null, to: -1, kind: 'pos', text: 'increasing', arrow: 'right' },
        { from: -1, to: 1, kind: 'neg', text: 'decreasing' },
        { from: 1, to: null, kind: 'pos', text: 'increasing', arrow: 'right' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'crit', label: "f' = 0 at", value: 'x = −1, x = 1', tone: 'warm' },
        { featureId: 'test', label: 'Test values', value: 'x = −2, 0, 2' },
      ] },
      { name: 'Global', rows: [
        { label: 'Test results', value: "$f'(-2) = 9,\\; f'(0) = -3,\\; f'(2) = 9$" },
        { label: 'Increasing on', value: '$(-\\infty, -1)$ and $(1, \\infty)$' },
        { label: 'Decreasing on', value: '$(-1, 1)$' },
      ] },
    ],
  };
  // TheoremCard data (fermat-theorem-converse); every fact is from the section text
  const fermatConverse = {
    header: { kicker: 'Critical points', title: 'Fermat’s Theorem', lede: 'The converse is false.' },
    theorem: {
      says: 'If $f$ has a local maximum or minimum at $c$, then $c$ is a critical point: $f\'(c) = 0$ or $f\'(c)$ does not exist.',
      not: 'If $c$ is a critical point, then $f$ has a local maximum or minimum at $c$.',
      counter: {
        label: 'Reading the theorem backwards',
        wrong: "$f(x) = x^3$ has $f'(0) = 0$, so $x = 0$ is a critical point, hence an extremum.",
        right: '$f$ increases through the origin and has no extremum there. A critical point is a candidate that must be tested further.',
      },
      scope: '**Candidates only:** critical points are the only places a local extremum can occur; the derivative tests classify each one.',
    },
  };


  // MistakeFix batch 13, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'leaving-x-in-the-slope', name: `Leaving x in the slope`, errorAt: 0,
        what: `When the tangent line at $x = a$ is written, the derivative goes into the point-slope formula as the function $f'(x)$ instead of its value $f'(a)$. The slope then still contains $x$, and the equation is no longer a line.`,
        wrong: [`For $f(x) = x^2$ at $a = 3$, $f(3) = 9$ and $f'(x) = 2x$, so $y - 9 = 2x(x - 3)$. This expands to $y = 2x^2 - 6x + 9$, a parabola.`],
        right: [`Evaluate the derivative first, $f'(3) = 6$. Then $y - 9 = 6(x - 3)$, so $y = 6x - 9$.`],
        why: `The formula $y - f(a) = f'(a)(x - a)$ contains both $a$ and $x$, and right after $f'(x)$ has been computed the two letters are easy to merge.`,
        check: `A tangent line has the form $y = mx + b$ with numbers $m$ and $b$, and no power of $x$ beyond the first. It must also pass through the point: at $x = 3$, $6 \\cdot 3 - 9 = 9 = f(3)$.` },
      { id: 'joining-intervals-across-a-break', name: `Joining intervals across a break`, errorAt: 1,
        what: `$f'$ has the same sign on both sides of a point where $f$ is undefined, and the two intervals are joined into one, as if $f$ kept increasing across the gap.`,
        wrong: [`For $f(x) = -\\frac{1}{x}$,`, `$f'(x) = \\frac{1}{x^2} > 0$ for every $x \\neq 0$, so $f$ is increasing on $(-\\infty, 0) \\cup (0, \\infty)$.`],
        right: [`For $f(x) = -\\frac{1}{x}$,`, `The sign test speaks about one open interval at a time. $f$ is increasing on $(-\\infty, 0)$ and increasing on $(0, \\infty)$, but not on their union: $-1 < 1$, while $f(-1) = 1 > f(1) = -1$.`],
        why: `The hole at $x = 0$ is easy to overlook when $f'$ has the same sign on both sides of it, and a union of intervals looks like a tidy single answer.`,
        check: `Take one input on each side of the break and compare the outputs. If the larger input gives the smaller output, the function is not increasing across the break.` },
      { id: 'skipping-points-where-the-derivative-is-undefined', name: `Skipping points where the derivative is undefined`, errorAt: 1,
        what: `Critical points are found by solving $f'(x) = 0$ only. Points of the domain where $f'$ does not exist are left out, and an extremum at a corner or a cusp is lost.`,
        wrong: [`For $f(x) = x^{2/3}$, $f'(x) = \\frac{2}{3}x^{-1/3}$,`, `Which is never $0$. So $f$ has no critical points and no extrema.`],
        right: [`For $f(x) = x^{2/3}$, $f'(x) = \\frac{2}{3}x^{-1/3}$,`, `$f(0) = 0$ is defined but $f'(0)$ does not exist, so $x = 0$ is a critical point. For $x < 0$, $f'(x) < 0$, and for $x > 0$, $f'(x) > 0$, so $f$ has a local minimum at $0$. Since $x^{2/3} = (x^{1/3})^2 \\geq 0$ for every $x$, it is also the absolute minimum.`],
        why: `The condition $f'(x) = 0$ turns into an equation to solve, while the condition "$f'(c)$ does not exist" has nothing to solve and is easily forgotten.`,
        check: `After solving $f'(x) = 0$, look for values in the domain of $f$ where the formula for $f'$ breaks down: a zero denominator, a negative power of $x$, an absolute value.` },
      { id: 'swapping-the-two-verdicts', name: `Swapping the two verdicts`, errorAt: 1,
        what: `In the second derivative test, the sign of $f''(c)$ is matched to the wrong verdict: a positive value is read as a peak and a negative value as a valley.`,
        wrong: [`For $f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3$ is $0$ at $x = \\pm 1$, and $f''(x) = 6x$.`, `Since $f''(1) = 6 > 0$, $x = 1$ is a local maximum.`],
        right: [`For $f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3$ is $0$ at $x = \\pm 1$, and $f''(x) = 6x$.`, `$f''(1) > 0$ means concave up, a cup, so $x = 1$ is a local minimum, $f(1) = -2$. At $x = -1$, $f''(-1) = -6 < 0$, a cap, so $x = -1$ is a local maximum, $f(-1) = 2$.`],
        why: `"positive" sounds like "high", and the maximum is the high point, so the positive sign gets attached to the maximum.`,
        check: `Try the simplest case. $f(x) = x^2$ has $f''(0) = 2 > 0$ and an obvious minimum at $0$. In the example, the values agree: $f(1) = -2$ is lower than $f(-1) = 2$.` },
      { id: 'forgetting-the-endpoints', name: `Forgetting the endpoints`, errorAt: 1,
        what: `On a closed interval, the absolute extrema are chosen from the critical points alone, and the values at the endpoints are never computed.`,
        wrong: [`For $f(x) = x^3 - 3x$ on $[-3, 3]$, the critical points are $x = \\pm 1$, with $f(-1) = 2$ and $f(1) = -2$.`, `So the absolute maximum is $2$ and the absolute minimum is $-2$.`],
        right: [`For $f(x) = x^3 - 3x$ on $[-3, 3]$, the critical points are $x = \\pm 1$, with $f(-1) = 2$ and $f(1) = -2$.`, `The candidates are the critical points and the endpoints. $f(-3) = -27 + 9 = -18$, $f(-1) = 2$, $f(1) = -2$, $f(3) = 27 - 9 = 18$. The absolute maximum is $18$ at $x = 3$ and the absolute minimum is $-18$ at $x = -3$.`],
        why: `The derivative finds the points where the graph turns, and an endpoint is not a turning point, so it never appears when $f'(x) = 0$ is solved.`,
        check: `A local maximum is only the highest point nearby. Evaluate $f$ at both ends of the interval and compare before naming an absolute extremum.` },
      { id: 'dropping-the-chain-rule-factor', name: `Dropping the chain-rule factor`, errorAt: 0,
        what: `In a related rates problem, a quantity that depends on time is differentiated as if it were the variable of differentiation itself, and the factor from the chain rule is lost.`,
        wrong: [`For a circle with area $A = \\pi r^2$, $\\frac{dA}{dt} = 2\\pi r$. With $r = 5$ cm and $\\frac{dr}{dt} = 2$ cm/s, this gives $10\\pi$.`],
        right: [`$r$ depends on $t$, so $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$. At $r = 5$ and $\\frac{dr}{dt} = 2$: $\\frac{dA}{dt} = 2\\pi \\cdot 5 \\cdot 2 = 20\\pi \\approx 62.8$ cm²/s.`],
        why: `$2\\pi r$ is the familiar derivative of $\\pi r^2$ with respect to $r$, and the switch from $r$ to $t$ as the variable is easy to miss.`,
        check: `Look at the units. $2\\pi r$ is measured in cm, not in cm²/s. And if the radius stopped growing, $\\frac{dr}{dt} = 0$, the area could not change, so the rate must contain $\\frac{dr}{dt}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'lines', name: 'Lines at a point', sub: 'The two lines through the point on the graph where the slope is known.', pairs: [
        [{ formula: "$y - f(a) = f'(a)(x - a)$", text: 'The tangent line, the best straight-line fit to $f$ near $a$, as [tangent lines](!#2) shows.' },
         { formula: "$\\displaystyle y - f(a) = -\\frac{1}{f'(a)}(x - a)$", text: 'The normal line, perpendicular to the tangent, from [tangent lines](!#2); it needs $f\'(a) \\neq 0$.' }],
      ] },
      { id: 'first', name: 'First derivative', sub: 'The sign of $f\'$ decides where $f$ rises and falls.', pairs: [
        [{ formula: "$f'(x) > 0 \\implies f \\text{ increasing}$", text: 'A positive slope on an interval means the graph rises there; see [increasing and decreasing functions](!#3).' },
         { formula: "$f'(x) < 0 \\implies f \\text{ decreasing}$", text: 'A negative slope means the graph falls, from [the same section](!#3).' }],
        [{ formula: "$f'(c) = 0 \\quad \\text{or} \\quad f'(c) \\text{ undefined}$", text: 'The condition for a critical point, the only candidates for a local extremum, as [critical points](!#4) explains.' }, ''],
        [{ formula: "$f'(x) \\text{ changes } + \\to - \\text{ at } c \\implies c \\text{ is a local max}$", text: 'The first derivative test reads the sign of $f\'$ on each side of $c$, as [the first derivative test](!#5) shows.' },
         { formula: "$f'(x) \\text{ changes } - \\to + \\text{ at } c \\implies c \\text{ is a local min}$", text: 'The opposite change of sign gives a minimum; no change means neither ([the first derivative test](!#5)).' }],
      ] },
      { id: 'second', name: 'Second derivative', sub: 'The sign of $f\'\'$ decides which way the graph bends.', pairs: [
        [{ formula: "$f''(x) > 0 \\implies f \\text{ concave up}$", text: 'The slope is increasing and the graph bends upward, as [concavity](!#7) explains.' },
         { formula: "$f''(x) < 0 \\implies f \\text{ concave down}$", text: 'The slope is decreasing and the graph bends downward, from [concavity](!#7).' }],
        [{ formula: "$f'(c) = 0, \\; f''(c) > 0 \\implies c \\text{ is a local min}$", text: 'At a horizontal tangent, upward bending means a minimum, as [the second derivative test](!#6) shows.' },
         { formula: "$f'(c) = 0, \\; f''(c) < 0 \\implies c \\text{ is a local max}$", text: 'Downward bending means a maximum; when $f\'\'(c) = 0$ the test says nothing ([the second derivative test](!#6)).' }],
        [{ formula: "$f''(c) = 0$ or undefined, and $f''(x)$ changes sign at $c$", text: 'The condition for an inflection point, where the concavity reverses; see [inflection points](!#8).' }, ''],
      ] },
      { id: 'opt', name: 'Optimization', sub: 'The guarantee that an absolute maximum and minimum exist.', pairs: [
        [{ formula: '$f$ continuous on $[a, b]$ $\\implies$ $f$ attains a max and min on $[a, b]$', text: 'The Extreme Value Theorem; the candidates are the critical points and the endpoints, as [optimization](!#10) shows.' }, ''],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Why a positive derivative means increasing" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: "If $f'(x) > 0$ for all $x$ in $(a, b)$, then $f$ is strictly increasing on $(a, b)$" },
    steps: [
      { math: '$x_1 < x_2$', tag: 'pick', why: 'Any two points in $(a, b)$' },
      { math: "$f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$", tag: 'MVT', key: true, why: 'The Mean Value Theorem gives some $c$ between them' },
      { math: "$f'(c) > 0, \\quad x_2 - x_1 > 0$", tag: 'signs', why: 'Both factors are positive' },
      { math: '$f(x_2) - f(x_1) > 0$', tag: 'conclude', why: 'The product of two positive numbers' },
    ],
    conclusion: { text: '$f$ is increasing on $(a, b)$', say: 'Larger inputs produce larger outputs.' },
  };

  const curveSketchStages = {
    groups: [
      { label: 'Preliminary analysis', sub: 'before any derivative', kind: 'must', stages: [
        { n: 1, name: 'Domain and intercepts', what: 'where $f$ is defined and where the graph meets the axes' },
        { n: 2, name: 'Symmetry', what: 'even, odd or periodic' },
        { n: 3, name: 'Asymptotes', what: 'vertical and horizontal', cond: 'vertical where $f$ is undefined, horizontal from limits at infinity' },
      ] },
      { label: 'Shape', sub: 'derivatives and end behavior', kind: 'must', stages: [
        { n: 4, name: 'First derivative', what: 'where $f$ increases and decreases', cond: 'locates all local extrema' },
        { n: 5, name: 'Second derivative', what: 'concavity intervals', cond: 'locates the inflection points' },
        { n: 6, name: 'End behavior', what: 'direction of $f$ as $x \\to \\pm\\infty$', cond: 'frames the overall shape' },
      ] },
      { label: 'What comes out', sub: '', kind: 'out', stages: [
        { name: 'The sketch', what: 'a qualitative graph', cond: 'drawn without plotting individual points' },
      ] },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    slopeAtPoint: scenePicture({"expressions":[{"text":"a = 1.5","slider":{"min":-2.5,"max":2.5,"step":0}},{"text":"y = x^3/3 - x","color":"#2563EB","width":2.5},{"text":"y = (a^3/3 - a) + (a^2 - 1)*(x - a)","color":"#B45309","width":2},{"text":"(a, a^3/3 - a)","color":"#06357A","width":2.5}],"view":{"cx":0,"cy":0,"ux":0.0125,"uy":0.0125}}, {"width":560,"height":320}),
  }
  return {
  props: {
    pageTheorems,
    gsFigures,
    curveSketchStages,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
      fermatConverse,
    cubicDirectionProfile,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj6Table,
    obj7Table,
    obj10Table,
    overviewTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Graph Analysis with Derivatives: Extrema & Curves | Learn Math Class",
      description: "Complete guide to analyzing graphs with derivatives: critical points, first and second derivative tests, concavity, inflection points, curve sketching, optimization, and related rates.",
      keywords: keyWords.join(", "),
      url: "/calculus/derivatives/graph-analysis",
      name: "Graph Analysis with Derivatives"
    },
  }
}
   }
const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  gsFigures, curveSketchStages, proofStepsData, formulaSummaryData, pitfallData,fermatConverse, cubicDirectionProfile, 
  seoData,
  sectionsContent,
  introContent,
  obj6Table,
  obj7Table,
  obj10Table,
  overviewTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 4 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `At the top of a hill or the bottom of a valley, a smooth graph is momentarily flat.`,
        content: [
          `Check this on $f(x) = x^3 - 3x$ by comparing its values with its slope.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The graph of x³ − 3x turns exactly where its slope is zero.`,
        content: [
          ciTable('slopeTable'),
          `Where the slope is $9$ or $-3$ the graph is still climbing or falling, so it cannot have a peak or a valley there.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Peaks and valleys can only occur where the slope is zero, or where there is no slope at all.`,
        content: [
          `Critical points are the only candidates for local extrema.`,
          `If $f$ has a local maximum or minimum at $c$, then $c$ must be a critical point.`,
          `This is Fermat's theorem: a local extremum at an interior point requires the derivative to vanish or fail to exist.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [critical point](!/calculus/definitions#critical_point) of $f$ is a value $c$ in its domain where $f'(c) = 0$ or $f'(c)$ does not exist.`,
        formula: [
          `A critical point of $f$ is a value $x = c$ in the domain of $f$ where either $f'(c) = 0$ or $f'(c)$ does not exist.`,
          `@academic[formula_callout:Critical Point Condition
$$f'(c) = 0 \\quad \\text{or} \\quad f'(c) \\text{ undefined}$$
/calculus/formulas#critical_point_condition]@`,
          `@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@`,
        ],
        footer: `So $f(x) = x^3 - 3x$ has critical points at $x = -1$ and $x = 1$, where $f'(x) = 3x^2 - 3 = 0$.`,
      },
      {
        id: 'kind',
        lead: `Critical points are candidates: found first, tested afterwards.`,
        content: [
          `Finding critical points is the first step in any extremum or optimization problem. The subsequent tests—first derivative test and second derivative test—classify what happens at each candidate.`,
          <div key={'unit-critical'} dangerouslySetInnerHTML={{ __html: demoUnits.critical }} />,
          `Locating the critical points is the first step; classifying them is the work of the two tests that follow.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Not every critical point is a peak or a valley, and not every one comes from f′ = 0.`,
        content: [
          `The converse is false. The function $f(x) = x^3$ has $f'(0) = 0$, so $x = 0$ is a critical point, but $f$ has no extremum there—it increases through the origin. A critical point is a candidate that must be tested further.`,
          `@academic[pitfall,aside:true,width:35%:Skipping points where the derivative is undefined
Solving only $f'(x) = 0$ for $f(x) = x^{2/3}$ finds nothing, since $f'(x) = \\frac{2}{3}x^{-1/3}$ is never $0$. But $f'(0)$ does not exist, so $x = 0$ is a critical point, and it is the minimum: $f(0) = 0$.
[Read more](!#pitfall-skipping-points-where-the-derivative-is-undefined)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the first and second derivative tests, concavity, inflection points, curve sketching, optimization and related rates.`,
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
          <GraphSliders key={'gs-slopeAtPoint'} picture={gsFigures.slopeAtPoint} caption={"Move $a$ along $f(x) = \\dfrac{x^3}{3} - x$. The amber tangent has slope $f'(a) = a^2 - 1$: positive where the curve rises, negative where it falls, and $0$ at $a = -1$ and $a = 1$, where the graph is momentarily flat."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "One number at each point, and it changes as the point moves. Collect those numbers along the whole curve and you have the derivative as a function.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-tangent'} dangerouslySetInnerHTML={{ __html: demoUnits.tangent }} />,
          `The tangent line is the local stand-in for the curve, and its slope is the derivative made visible.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find tangent and normal lines](!/calculus/derivatives/techniques/tangent-normal-lines) →@`,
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
            sheet={derivativesNotationSheet}
            current={'/calculus/derivatives/graph-analysis'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-increasing-decreasing-test'} id="increasing-decreasing-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <DiagramFrameV2
            key={'proof-steps-increasing-function-test-proof'}
            id="increasing-function-test-proof"
            title="Why a positive derivative means increasing"
            source="/calculus/derivatives/graph-analysis"
            related={false}
            before={"The Mean Value Theorem argument, one line at a time."}
            after={"The Mean Value Theorem turns a fact about slopes at single points into a comparison of two values of $f$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrameV2>,
          sectionsContent.obj3.afterProof,
          `The same test, carried out in full for $f(x) = x^3 - 3x$. Its derivative $f'(x) = 3x^2 - 3$ is zero at $x = -1$ and $x = 1$, and those two points split the line into three intervals. One test value in each settles the sign: $f'(-2) = 9$, $f'(0) = -3$ and $f'(2) = 9$.`,
          <DiagramFrameV2
            key={'obj3-profile'}
            id="cubic-direction-profile"
            title="Where x³ − 3x rises and falls"
            source="/calculus/derivatives/graph-analysis"
          >
            <FunctionAnalysis data={cubicDirectionProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrameV2>,
          `Read the two strips together: wherever the sign of $f'$ is $+$, the curve directly above it climbs, and wherever it is $-$, the curve falls. The direction can change only at the critical points $x = \\pm 1$, which is why the graph turns there and nowhere else.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find where a function is increasing or decreasing](!/calculus/derivatives/techniques/increasing-decreasing-intervals) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          <ConceptIntro key={'obj4-intro'} data={conceptIntro} />,
          <Theorem key={'thm-fermat-theorem'} id="fermat-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'obj4-theorem'}
            id="fermat-theorem-converse"
            title="Fermat’s Theorem: what it does not say"
            source="/calculus/derivatives/graph-analysis"
            before={`Fermat’s theorem runs one way. The card separates the statement from its false converse.`}
            after={`A critical point is a candidate. The first and second derivative tests decide what happens there.`}
          >
            <TheoremCard data={fermatConverse} variant="converse" theme={theoremTheme} />
          </DiagramFrameV2>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find critical points and extrema](!/calculus/derivatives/techniques/critical-points) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-first-derivative-test'} id="first-derivative-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <div key={'unit-noSignChange'} dangerouslySetInnerHTML={{ __html: demoUnits.noSignChange }} />,
          `Compare section 4’s x³ − 3x: there f′ crosses zero at ±1 and the test finds a maximum and a minimum.`,
          <DiagramFrameV2
            key={'taxonomy-first-derivative-test-outcomes'}
            id="first-derivative-test-outcomes"
            title="The First Derivative Test"
            source="/calculus/derivatives/graph-analysis"
            related={false}
          >
            <Taxonomy data={tx_firstDerivativeTest} variant="tree" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-second-derivative-test'} id="second-derivative-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule3,
          <DiagramFrameV2
            key={'case-graph-derivative-tests-verdict-grid'}
            id="derivative-tests-verdict-grid"
            title="The two tests side by side"
            source="/calculus/derivatives/graph-analysis"
            related={false}
            before={"One row per verdict at a critical point $c$ (drawn at the centre), one column per test, with what each test reads to reach it."}
            after={"Both tests reach the same verdicts; only the second can come back inconclusive, and only the first works where $f'(c)$ does not exist."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrameV2>,
                  <div key={'unit-secondTest'} dangerouslySetInnerHTML={{ __html: demoUnits.secondTest }} />,
          `When f&#8243;(c) = 0 the test is silent, and the first derivative test must decide.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-concavity-test'} id="concavity-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4,
          <DiagramFrameV2
            key={'feature-matrix-graph-analysis-concavity-matrix'}
            id="graph-analysis-concavity-matrix"
            title="Concavity"
            source="/calculus/derivatives/graph-analysis"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrameV2>,
                  <div key={'unit-concavity'} dangerouslySetInnerHTML={{ __html: demoUnits.concavity }} />,
          `Concavity is the shape of the shape: not where the graph goes, but how it curves on the way.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find concavity and inflection points](!/calculus/derivatives/techniques/concavity-inflection-points) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-inflection-point-condition'} id="inflection-point-condition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5,
                  <div key={'unit-inflection'} dangerouslySetInnerHTML={{ __html: demoUnits.inflection }} />,
          `Inflection points are to the second derivative what critical points are to the first.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame key={'obj9-procedure'} id="curve-sketching-stages" title="Curve sketching, stage by stage"
            source="/calculus/derivatives/graph-analysis" related={false}
            before={"The stages of this section in the order they are carried out."}>
            <ProcedureV2 data={curveSketchStages} variant="stages" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to sketch a curve using derivatives](!/calculus/derivatives/techniques/curve-sketching) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-extreme-value-theorem'} id="extreme-value-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule6,
          <DiagramFrame
            key={'procedure-optimization-stages'}
            id="optimization-five-steps"
            title="Optimization in Five Steps"
            source="/calculus/derivatives/graph-analysis"
            related={false}
          >
            <ProcedureV2 data={optimizationStages} variant="stages" />
          </DiagramFrame>,
          `The figure below draws the same function with its three critical points marked.`,
                  <div key={'unit-optimization'} dangerouslySetInnerHTML={{ __html: demoUnits.optimization }} />,
          `Constraints change the function to be optimized, never the procedure.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve optimization problems](!/calculus/derivatives/techniques/optimization-problems) →@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve related rates problems](!/calculus/derivatives/techniques/related-rates-problems) →@`,
        ]
    },
    {
        id:'overview',
        title:sectionsContent.overview.title,
        link:sectionsContent.overview.link,
        content:[
          sectionsContent.overview.content,
          <DiagramFrameV2
            key={'feature-matrix-graph-analysis-full-derivative-toolkit-matrix'}
            id="graph-analysis-full-derivative-toolkit-matrix"
            title="The Full Derivative Toolkit at a Glance"
            source="/calculus/derivatives/graph-analysis"
            related={false}
          >
            <FeatureMatrix data={fm_overviewTable} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrameV2
            key={'formula-summary'}
            id="graph-analysis-formula-summary"
            title="Graph analysis formulas"
            source="/calculus/derivatives/graph-analysis"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="graph-analysis-pitfalls"
            title="Common pitfalls in analyzing graphs with derivatives"
            source="/calculus/derivatives/graph-analysis"
            after={sectionsContent.pitfalls.after}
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
        title:`Graph Analysis FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Graph Analysis with Derivatives</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/derivatives/graph-analysis" />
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