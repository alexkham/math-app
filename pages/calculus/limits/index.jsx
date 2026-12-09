





// tables-optimized: v4 | 2026-05-24 | 4 tables (obj2 aggregation, obj4 comparison, obj8 comparison, obj10 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'

import functionLimitDiagrams from '@/app/components/functions/limit/functionLimitDiagrams'
import functionContinuityDiagrams from '@/app/components/functions/continuity/functionContinuityDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="54" x2="72" y2="54" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="14" y1="8" x2="14" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 51.8 L8.8 51.3 L9.6 50.8 L10.4 50.3 L11.2 49.9 L12.0 49.4 L12.8 48.9 L13.6 48.5 L14.4 48.0 L15.2 47.5 L16.0 47.1 L16.8 46.6 L17.6 46.1 L18.4 45.7 L19.2 45.2 L20.0 44.7 L20.8 44.2 L21.6 43.8 L22.4 43.3 L23.2 42.8 L24.0 42.4 L24.8 41.9 L25.6 41.4 L26.4 41.0 L27.2 40.5 L28.0 40.0 L28.8 39.6 L29.6 39.1 L30.4 38.6 L31.2 38.2 L32.0 37.7 L32.8 37.2 L33.6 36.8 L34.4 36.3 L35.2 35.8 L36.0 35.3 L36.8 34.9 L37.6 34.4 L38.4 33.9 L39.2 33.5 L40.0 33.0 L40.8 32.5 L41.6 32.1 L42.4 31.6 L43.2 31.1 L44.0 30.7 L44.8 30.2 L45.6 29.7 L46.4 29.3 L47.2 28.8 L48.0 28.3 L48.8 27.8 L49.6 27.4 L50.4 26.9 L51.2 26.4 L52.0 26.0 L52.8 25.5 L53.6 25.0 L54.4 24.6 L55.2 24.1 L56.0 23.6 L56.8 23.2 L57.6 22.7 L58.4 22.2 L59.2 21.8 L60.0 21.3 L60.8 20.8 L61.6 20.3 L62.4 19.9 L63.2 19.4 L64.0 18.9 L64.8 18.5 L65.6 18.0 L66.4 17.5 L67.2 17.1 L68.0 16.6 L68.8 16.1 L69.6 15.7 L70.4 15.2 L71.2 14.7 L72.0 14.2" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40.0" cy="33.0" r="2.4" fill="#ffffff" stroke="#185FA5" stroke-width="1.3"/><line x1="40.0" y1="36.0" x2="40.0" y2="58" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><path d="M25.066666666666666 62 L35.733333333333334 62" fill="none" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="35.733333333333334,59 35.733333333333334,65 39.733333333333334,62" fill="#854F0B"/><text x="40" y="75" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">lim f(x) as x &#8594; a</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Limits That Fail to Exist"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Failure mode","features":[{"id":"c1","name":"What happens","type":"text"},{"id":"c2","name":"Canonical example","type":"text"}],"items":[{"id":"r1","name":"Oscillation","values":{"c1":"function bounces between values without settling on any single one","c2":"sin(1/x) as x → 0"}},{"id":"r2","name":"Unbounded behavior","values":{"c1":"function grows without bound rather than approaching a finite value","c2":"1/x² as x → 0 — described as an [infinite limit](!/calculus/limits/infinity), but no finite L"}},{"id":"r3","name":"Direction-dependent","values":{"c1":"left-hand and right-hand limits give different values","c2":"a step function at the jump point"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSteps } from '@/app/components/graph-studio/lesson'
import { sceneSteps } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Navigating the Limits Subtree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Topic","features":[{"id":"c1","name":"What it covers","type":"text"},{"id":"c2","name":"Key idea","type":"text"},{"id":"c3","name":"Page","type":"text"}],"items":[{"id":"r1","name":"[Two-sided limits](!/calculus/limits/two-sided)","values":{"c1":"the standard limit — x approaches a from both sides","c2":"exists iff both one-sided limits exist and agree","c3":"/calculus/limits/two-sided"}},{"id":"r2","name":"[One-sided limits](!/calculus/limits/one-sided)","values":{"c1":"direction-specific approach: left only or right only","c2":"essential for piecewise functions and domain endpoints","c3":"/calculus/limits/one-sided"}},{"id":"r3","name":"[Limit rules](!/calculus/limits/rules)","values":{"c1":"shortcuts for computing complex limits","c2":"sum, product, quotient, constant multiple, and Squeeze Theorem","c3":"/calculus/limits/rules"}},{"id":"r4","name":"[Evaluating limits](!/calculus/limits/evaluating)","values":{"c1":"handling indeterminate forms like 0/0","c2":"factor, cancel, rationalize, transform until substitution works","c3":"/calculus/limits/evaluating"}},{"id":"r5","name":"[Special limits](!/calculus/limits/special)","values":{"c1":"memorized building blocks for trig and exponential limits","c2":"sin(x)/x → 1, (eˣ−1)/x → 1, (1 + 1/x)ˣ → e","c3":"/calculus/limits/special"}},{"id":"r6","name":"[Limits and infinity](!/calculus/limits/infinity)","values":{"c1":"limits at infinity (end behavior) and infinite limits (blowups)","c2":"horizontal vs vertical asymptotes; dominant-term analysis","c3":"/calculus/limits/infinity"}},{"id":"r7","name":"[Continuity](!/calculus/limits/continuity)","values":{"c1":"when a limit equals the function value","c2":"three conditions; classification of discontinuities; IVT","c3":"/calculus/limits/continuity"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Limits and Infinity"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Concept","features":[{"id":"c1","name":"Notation","type":"text"},{"id":"c2","name":"What x does","type":"text"},{"id":"c3","name":"What f does","type":"text"},{"id":"c4","name":"Asymptote it signals","type":"text"}],"items":[{"id":"r1","name":"Limit at infinity","values":{"c1":"lim$_{x → ±∞}$ f(x) = L","c2":"grows without bound","c3":"approaches a finite value L","c4":"horizontal asymptote y = L"}},{"id":"r2","name":"Infinite limit","values":{"c1":"lim$_{x → a}$ f(x) = ±∞","c2":"approaches a finite value a","c3":"grows without bound","c4":"vertical asymptote x = a"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("One-Sided Limits"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Limit type","features":[{"id":"c1","name":"Notation","type":"text"},{"id":"c2","name":"Direction of approach","type":"text"},{"id":"c3","name":"Exists when…","type":"text"}],"items":[{"id":"r1","name":"[Left-hand limit](!/calculus/limits/one-sided)","values":{"c1":"lim$_{x → a⁻}$ f(x)","c2":"x approaches a through values less than a only","c3":"values from below settle on a single L"}},{"id":"r2","name":"[Right-hand limit](!/calculus/limits/one-sided)","values":{"c1":"lim$_{x → a⁺}$ f(x)","c2":"x approaches a through values greater than a only","c3":"values from above settle on a single L"}},{"id":"r3","name":"[Two-sided limit](!/calculus/limits/two-sided)","values":{"c1":"lim$_{x → a}$ f(x)","c2":"x approaches a from both sides at once","c3":"both one-sided limits exist AND are equal"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Limit methods", items: [
      { skill: "Check whether a function is continuous at a point", href: "/calculus/limits/methods/continuity-check", desc: "Three conditions: $f(a)$ exists, the limit exists, they are equal; then classify any failure.", level: "composite" },
      { skill: "Find and remove a removable discontinuity", href: "/calculus/limits/methods/removable-discontinuities", desc: "A hole: the limit exists but $f(a)$ is missing or wrong. Cancel, find the limit, redefine.", level: "composite" },
      { skill: "Evaluate indeterminate powers", href: "/calculus/limits/methods/indeterminate-powers", desc: "$1^\\infty$, $0^0$ and $\\infty^0$: take the logarithm, find the limit of $g\\ln f$, exponentiate.", level: "composite" },
      { skill: "Evaluate a limit by factoring", href: "/calculus/limits/methods/factoring-limits", desc: "A $\\frac{0}{0}$ form with polynomials: factor, cancel the vanishing factor, substitute.", level: "composite" },
      { skill: "Evaluate a limit by rationalizing", href: "/calculus/limits/methods/rationalizing-limits", desc: "A root in a $\\frac{0}{0}$ (or $\\infty - \\infty$) form: multiply by the conjugate, cancel, substitute.", level: "composite" },
      { skill: "Choose the right limit technique", href: "/calculus/limits/methods/which-limit-technique", desc: "A decision tree from what substitution gives you to the right technique.", level: "strategy" },
      { skill: "Find horizontal asymptotes", href: "/calculus/limits/methods/horizontal-asymptotes", desc: "Take the limits as $x \\to \\infty$ and $x \\to -\\infty$ separately; each finite value gives $y = L$.", level: "composite" },
      { skill: "Find limits at infinity of rational functions", href: "/calculus/limits/methods/limits-at-infinity-rational", desc: "Compare degrees, or divide every term by the highest power of $x$ in the denominator.", level: "composite" },
      { skill: "Find limits at infinity with square roots", href: "/calculus/limits/methods/limits-at-infinity-radicals", desc: "Factor the highest power out of the root; $\\sqrt{x^2} = |x|$, which is $-x$ as $x \\to -\\infty$.", level: "composite" },
      { skill: "Find vertical asymptotes", href: "/calculus/limits/methods/vertical-asymptotes", desc: "Cancel common factors, find the zeros of the denominator, then the sign of each one-sided limit.", level: "composite" },
      { skill: "Find the limit of a piecewise function", href: "/calculus/limits/methods/piecewise-limits", desc: "At a break, the lower piece gives the left limit and the upper piece the right; compare.", level: "composite" },
      { skill: "Evaluate one-sided limits", href: "/calculus/limits/methods/one-sided-limits", desc: "Left and right limits separately; the two-sided limit exists only when they agree.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/calculus/limits')
const keyWords = [
  "limits calculus",
  "limit of a function",
  "evaluating limits",
  "limit rules",
  "one-sided limits",
  "two-sided limits",
  "limits at infinity",
  "infinite limits",
  "squeeze theorem",
  "limit does not exist",
  "continuity",
  "special limits",
  "indeterminate forms",
  "limit notation",
  "calculus foundations"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj2 — aggregation: the three failure modes for limits
// Concept introduction (section 1) — template H, open question. Running
// instance: (x² − 1)/(x − 1) as x → 1, the section's own demo frame (the
// limit tool's removable state). Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box and the demo frame with its
// closing line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciApproachTable = ciTableOpen(['x', 'distance from 1', 'f(x)', 'distance from 2']) +
  ciRow(['0.9', '0.1', '1.9', '0.1']) +
  ciRow(['0.99', '0.01', '1.99', '0.01'], { shade: true }) +
  ciRow(['0.999', '0.001', '1.999', '0.001']) +
  ciRow(['1', '0', '0/0 — no value', '—'], { shade: true, color: '#B45309' }) +
  ciRow(['1.001', '0.001', '2.001', '0.001']) +
  ciRow(['1.01', '0.01', '2.01', '0.01'], { shade: true }) +
  ciRow(['1.1', '0.1', '2.1', '0.1'], { last: true }) +
  '</tbody></table>'
const ciMisleadTable = ciTableOpen(['x', 'sin(π/x)']) +
  ciRow(['0.1', '0']) +
  ciRow(['0.01', '0'], { shade: true }) +
  ciRow(['0.001', '0']) +
  ciRow(['0.0952…', '1'], { shade: true, color: '#a4243b' }) +
  ciRow(['0.00995…', '1'], { last: true, color: '#a4243b' }) +
  '</tbody></table>'

const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Failure mode</th>
      <th style="${tableHeaders.aggregation}">What happens</th>
      <th style="${tableHeaders.aggregation}">Canonical example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Oscillation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function bounces between values without settling on any single one</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin(1/x) as x → 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unbounded behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function grows without bound rather than approaching a finite value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1/x² as x → 0 — described as an <a href="/calculus/limits/infinity" style="${linkStyle}">infinite limit</a>, but no finite L</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Direction-dependent</td>
      <td style="padding: 12px 15px; color: #34495e;">left-hand and right-hand limits give different values</td>
      <td style="padding: 12px 15px; color: #34495e;">a step function at the jump point</td>
    </tr>
  </tbody>
</table>
`

// obj4 — comparison: one-sided vs two-sided limits (synthesis after obj3+obj4)
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Limit type</th>
      <th style="${tableHeaders.comparison}">Notation</th>
      <th style="${tableHeaders.comparison}">Direction of approach</th>
      <th style="${tableHeaders.comparison}">Exists when…</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/one-sided" style="${linkStyle}">Left-hand limit</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>x → a⁻</sub> f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x approaches a through values less than a only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values from below settle on a single L</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/one-sided" style="${linkStyle}">Right-hand limit</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>x → a⁺</sub> f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x approaches a through values greater than a only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values from above settle on a single L</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/calculus/limits/two-sided" style="${linkStyle}">Two-sided limit</a></td>
      <td style="padding: 12px 15px; color: #34495e;">lim<sub>x → a</sub> f(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">x approaches a from both sides at once</td>
      <td style="padding: 12px 15px; color: #34495e;">both one-sided limits exist AND are equal</td>
    </tr>
  </tbody>
</table>
`

// obj8 — comparison: limits at infinity vs infinite limits
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Concept</th>
      <th style="${tableHeaders.comparison}">Notation</th>
      <th style="${tableHeaders.comparison}">What x does</th>
      <th style="${tableHeaders.comparison}">What f does</th>
      <th style="${tableHeaders.comparison}">Asymptote it signals</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Limit at infinity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>x → ±∞</sub> f(x) = L</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grows without bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">approaches a finite value L</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal asymptote y = L</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Infinite limit</td>
      <td style="padding: 12px 15px; color: #34495e;">lim<sub>x → a</sub> f(x) = ±∞</td>
      <td style="padding: 12px 15px; color: #34495e;">approaches a finite value a</td>
      <td style="padding: 12px 15px; color: #34495e;">grows without bound</td>
      <td style="padding: 12px 15px; color: #34495e;">vertical asymptote x = a</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: navigation map of the limits subtree
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Topic</th>
      <th style="${tableHeaders.summary}">What it covers</th>
      <th style="${tableHeaders.summary}">Key idea</th>
      <th style="${tableHeaders.summary}">Page</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/two-sided" style="${linkStyle}">Two-sided limits</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the standard limit — x approaches a from both sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exists iff both one-sided limits exist and agree</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">/calculus/limits/two-sided</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/one-sided" style="${linkStyle}">One-sided limits</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direction-specific approach: left only or right only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">essential for piecewise functions and domain endpoints</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">/calculus/limits/one-sided</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/rules" style="${linkStyle}">Limit rules</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shortcuts for computing complex limits</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum, product, quotient, constant multiple, and Squeeze Theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">/calculus/limits/rules</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/evaluating" style="${linkStyle}">Evaluating limits</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">handling indeterminate forms like 0/0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor, cancel, rationalize, transform until substitution works</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">/calculus/limits/evaluating</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/special" style="${linkStyle}">Special limits</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">memorized building blocks for trig and exponential limits</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin(x)/x → 1, (e<sup>x</sup>−1)/x → 1, (1 + 1/x)<sup>x</sup> → e</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">/calculus/limits/special</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/limits/infinity" style="${linkStyle}">Limits and infinity</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">limits at infinity (end behavior) and infinite limits (blowups)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal vs vertical asymptotes; dominant-term analysis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">/calculus/limits/infinity</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/calculus/limits/continuity" style="${linkStyle}">Continuity</a></td>
      <td style="padding: 12px 15px; color: #34495e;">when a limit equals the function value</td>
      <td style="padding: 12px 15px; color: #34495e;">three conditions; classification of discontinuities; IVT</td>
      <td style="padding: 12px 15px; color: #34495e;">/calculus/limits/continuity</td>
    </tr>
  </tbody>
</table>
`

const sectionsContent = {
  // ─── /calculus/limits (hub) ───────────────────────────────────────────────
 
  obj0: {
    title: `Key Terms`,
    content: `
## Foundations
 
- [Limit](!/calculus/definitions#limit) — the value $f(x)$ approaches as $x$ approaches a point
- [One-Sided Limit](!/calculus/definitions#one_sided_limit) — limit from the left ($a^-$) or right ($a^+$) only
- [Continuity](!/calculus/definitions#continuity) — no breaks: $\\lim_{x \\to a} f(x) = f(a)$
- [Discontinuity](!/calculus/definitions#discontinuity) — a point where continuity fails
 
## Behavior
 
- [Indeterminate Form](!/calculus/definitions#indeterminate_form) — $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, and similar forms requiring further analysis
- [Asymptote](!/calculus/definitions#asymptote) — a line the graph approaches at infinity or near a blowup`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },
 
  obj1: {
    title: `The Central Idea of a Limit`,
    content: `
A limit answers the question: what value does $f(x)$ approach as $x$ approaches $a$? The emphasis falls on behavior near the point, not at the point. The function value $f(a)$ might not exist, or it might differ from what the surrounding values suggest. The limit ignores $f(a)$ entirely and focuses only on the approach.

The notation

@academic[formula_callout:The Central Idea of a Limit
$$\\lim_{x \\to a} f(x) = L$$]@

states that $f(x)$ gets arbitrarily close to $L$ as $x$ gets sufficiently close to $a$. "Arbitrarily close" means closer than any positive distance you specify. "Sufficiently close" means there exists some neighborhood around $a$ where this closeness holds.

This definition captures something precise: no matter how tight a tolerance you demand around $L$, you can always find inputs near $a$ that produce outputs within that tolerance. The function values converge toward $L$ even if they never reach it.

Limits serve as the foundation for all of calculus. The derivative is defined as a limit of difference quotients. The definite integral is defined as a limit of Riemann sums. Continuity is defined by comparing limits to function values. Every major concept in calculus rests on this single idea of controlled approach.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj2: {
    title: `Limits That Fail to Exist`,
    content: `
Not every limit exists. When asking what value $f(x)$ approaches as $x \\to a$, sometimes there is no single answer. Three failure modes appear repeatedly.

## Oscillation


A function may bounce between values without settling. Consider $\\sin(1/x)$ as $x \\to 0$. As $x$ shrinks, the argument $1/x$ grows without bound, and the sine oscillates between $-1$ and $1$ infinitely often. No single value $L$ captures what the function approaches.

The swings come faster the closer $x$ gets to $0$. The sine runs through a full cycle each time $1/x$ grows by $2\\pi$, so between $x = 0.01$ and $x = 0.001$ alone the graph completes more than a hundred full cycles.

## Unbounded Behavior

A function may grow without bound rather than approach a finite value. When

@academic[formula_callout:Limits That Fail to Exist
$$\\lim_{x \\to a} f(x) = \\infty$$]@

we say the function has an [infinite limit](!/calculus/limits/infinity), but this means the limit in the usual finite sense does not exist. The notation describes unbounded growth, not convergence to a number.

## Left and Right Disagree

A function may approach different values depending on the direction of approach. If the [left-hand limit](!/calculus/limits/one-sided) yields one value and the [right-hand limit](!/calculus/limits/one-sided) yields another, no single number works for both. The two-sided limit does not exist.

Recognizing these failure modes is as important as computing limits that do exist. The type of failure reveals information about the function's behavior.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj3: {
    title: `Two-Sided Limits`,
    content: `
The standard limit notation

@academic[formula_callout:Two-Sided Limits
$$\\lim_{x \\to a} f(x) = L$$]@

requires $x$ to approach $a$ from both directions simultaneously. Values less than $a$ must yield function outputs approaching $L$, and values greater than $a$ must do the same. This is the [two-sided limit](!/calculus/limits/two-sided).

`,
  contentAfterRule3: `

If

@academic[formula_callout:Two-Sided Limits
$$\\lim_{x \\to a^-} f(x) = L \\quad \\text{and} \\quad \\lim_{x \\to a^+} f(x) = L$$]@

then the two-sided limit equals $L$. If the one-sided limits differ, or if either fails to exist, the two-sided limit does not exist.

This requirement unifies behavior from both directions into a single value.

@academic[pitfall,aside:true,width:35%:Checking only one side
Testing $\\frac{|x|}{x}$ at $x = 0.1$, $0.01$ and $0.001$ gives $1$ each time, so the limit at $0$ looks like $1$. From the left the values are $-1$: the one-sided limits differ, and the two-sided limit does not exist.
[Read more](!#pitfall-checking-only-one-side)]@

Each one-sided limit is found separately, using only inputs from its own side of $a$: values below $a$ for the left-hand limit and values above $a$ for the right-hand limit. Only when both are known can they be compared, and only their agreement gives the two-sided limit a value.

The limit symbol and its one-sided variants are catalogued among the [calculus symbols](!/math-symbols/calculus) together with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/two-sided`
  },
  obj4: {
    title: `One-Sided Limits`,
    content: `
Sometimes only one direction of approach matters—or the two directions behave differently. [One-sided limits](!/calculus/limits/one-sided) isolate each direction.

The left-hand limit uses a minus superscript:

@academic[formula_callout:One-Sided Limits
$$\\lim_{x \\to a^-} f(x)$$]@

Here $x$ approaches $a$ through values less than $a$ only. The right-hand limit uses a plus superscript:

@academic[formula_callout:One-Sided Limits
$$\\lim_{x \\to a^+} f(x)$$]@

Here $x$ approaches $a$ through values greater than $a$ only.

One-sided limits are essential for piecewise functions, where different formulas apply on different intervals. At the boundary between pieces, the left-hand and right-hand limits may differ. They also arise naturally at domain endpoints, where only one direction of approach is possible.

The two-sided limit exists precisely when both one-sided limits exist and match.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/one-sided`
  },
  obj5: {
    title: `Limit Rules`,
    content: `
Computing limits directly from definitions is tedious. [Limit rules](!/calculus/limits/rules) provide shortcuts by breaking complex expressions into simpler pieces.`,
  contentAfterRule1: `

Similar rules hold for differences, constant multiples, and powers. The critical requirement: the component limits must exist. When they don't—when you encounter indeterminate forms like $0/0$—these rules cannot be applied directly.

The [Squeeze Theorem](!/calculus/limits/rules) offers another approach.

`,
  contentAfterRule1AfterRule2: `

The function is trapped between two bounds converging to the same value.

@academic[pitfall,aside:true,width:35%:Bounds that fail for negative x
Multiplying $-1 \\leq \\sin(1/x) \\leq 1$ by $x$ gives $-x \\leq x \\sin(1/x) \\leq x$, false for $x < 0$: at $x = -0.1$ it says $0.1 \\leq x \\sin(1/x) \\leq -0.1$. The bounds $-|x| \\leq x \\sin(1/x) \\leq |x|$ hold on both sides and give the limit $0$.
[Read more](!#pitfall-bounds-that-fail-for-negative-x)]@

The theorem is the standard tool for a product in which one factor oscillates and the other tends to $0$, such as $x \\sin(1/x)$ as $x \\to 0$. The factor $\\sin(1/x)$ has no limit, so the product rule above does not apply, but it always lies between $-1$ and $1$, and bounds for the whole product are built from that.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/rules`
  },
  obj6: {
    title: `Evaluating Limits`,
    content: `
The first technique to try is direct substitution: plug $a$ into $f(x)$ and see what happens. For polynomials, this always works. For rational functions, it works whenever the denominator is nonzero at $a$.

When substitution yields an indeterminate form—most commonly $0/0$—the expression must be transformed. [Evaluating limits](!/calculus/limits/evaluating) in these cases requires algebraic manipulation.

## Factoring

If a polynomial numerator and denominator both vanish at $a$, they share a common factor of $(x - a)$. Factor it out, cancel, and substitute again:

@academic[formula_callout:Evaluating Limits
$$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x-2)(x+2)}{x-2} = \\lim_{x \\to 2} (x + 2) = 4$$]@

@academic[pitfall,aside:true,width:35%:Stopping at 0/0
Substituting $x = 2$ into $\\frac{x^2 - 4}{x - 2}$ gives $\\frac{0}{0}$, and reading that as a limit of $0$, or as no limit, stops too early. After cancelling $x - 2$, the limit is $2 + 2 = 4$.
[Read more](!#pitfall-stopping-at-0-0)]@

The cancellation is legitimate because the limit never uses the value at $x = 2$ itself. For every $x \\neq 2$ the expressions $\\frac{x^2 - 4}{x - 2}$ and $x + 2$ are equal, and the limit looks only at those inputs, so the two have the same limit. The simplified form is a polynomial, and substitution now gives a number.

## Rationalizing

When radicals appear, multiply by the conjugate to eliminate them. The difference of squares identity transforms the expression into one where cancellation is possible.

The goal in every case is to rewrite the expression so that direct substitution produces a determinate result.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/evaluating`
  },
  obj7: {
    title: `Special Limits`,
    content: `
Certain limits appear so frequently that memorizing them pays dividends. These [special limits](!/calculus/limits/special) cannot be evaluated by substitution—each gives an indeterminate form—but their values are well established.

The fundamental trigonometric limit:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all calculus formulas
/calculus/formulas]@

This holds when $x$ is measured in radians. It underlies the derivatives of sine and cosine.

@academic[pitfall,aside:true,width:35%:Reading every sine limit as 1
Giving $\\lim_{x \\to 0} \\frac{\\sin 3x}{x}$ the value $1$ ignores that the angle is $3x$ but the denominator is $x$. Rewriting it as $3 \\cdot \\frac{\\sin 3x}{3x}$ gives $3 \\cdot 1 = 3$.
[Read more](!#pitfall-reading-every-sine-limit-as-1)]@

The limit applies to one exact shape: the sine of a quantity divided by the same quantity, with that quantity tending to $0$. Since $5x \\to 0$ and $x^2 \\to 0$ as $x \\to 0$, the expressions $\\frac{\\sin 5x}{5x}$ and $\\frac{\\sin(x^2)}{x^2}$ have this shape and also tend to $1$.

The fundamental exponential limit:`,
  contentAfterRule4AfterRule5: `
@academic[formulas_link:Browse all calculus formulas
/calculus/formulas]@

This defines the derivative of $e^x$ at $x = 0$.

The definition of $e$ itself emerges from a limit:

@academic[formula_callout:Definition of e as a Limit
$$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$$
/calculus/formulas#definition_of_e_as_a_limit]@

@academic[formulas_link:Browse all calculus formulas
/calculus/formulas]@

These results serve as building blocks for evaluating more complex expressions.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/special`
  },
  obj8: {
    title: `Limits and Infinity`,
    content: `
Infinity enters limits in two distinct ways. [Limits at infinity](!/calculus/limits/infinity) ask what happens to $f(x)$ as $x$ grows without bound:

@academic[formula_callout:Limits and Infinity
$$\\lim_{x \\to \\infty} f(x) \\quad \\text{or} \\quad \\lim_{x \\to -\\infty} f(x)$$]@

These describe end behavior. When such a limit equals a finite value $L$, the line $y = L$ is a horizontal asymptote.

[Infinite limits](!/calculus/limits/infinity) describe functions that grow without bound as $x$ approaches a finite value:

@academic[formula_callout:Limits and Infinity
$$\\lim_{x \\to a} f(x) = \\infty \\quad \\text{or} \\quad \\lim_{x \\to a} f(x) = -\\infty$$]@

When this occurs, the line $x = a$ is a vertical asymptote.

For rational functions, dominant term analysis determines behavior at infinity. Divide numerator and denominator by the highest power of $x$ appearing in the denominator, then observe which terms vanish and which remain.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/infinity`
  },
  obj9: {
    title: `Continuity`,
    content: `
A function is [continuous](!/calculus/limits/continuity) at $x = a$ when the limit equals the function value:

@academic[formula_callout:Continuity
$$\\lim_{x \\to a} f(x) = f(a)$$]@

This single equation encodes three requirements. First, $f(a)$ must be defined—the function must have a value at $a$. Second, the limit must exist—$f(x)$ must approach some definite value as $x \\to a$. Third, these two values must match.

@academic[pitfall,aside:true,width:35%:Taking f(a) as the limit
For $f(x) = \\frac{x^2 - 1}{x - 1}$ when $x \\neq 1$ and $f(1) = 5$, substituting $x = 1$ gives a limit of $5$. Values near $1$ approach $2$, so the limit is $2$, and $f$ is not continuous at $1$.
[Read more](!#pitfall-taking-f-a-as-the-limit)]@

Failure of any condition creates a discontinuity. A hole in the graph (removable discontinuity) occurs when the limit exists but differs from the function value or the function is undefined. A jump discontinuity occurs when left and right limits differ. An infinite discontinuity occurs when the function blows up.

`,
  contentAfterRule6: `

This result has profound consequences for proving that equations have solutions.
`,
    before: ``,
    after: ``,
    link: `/calculus/limits/continuity`
  },
  obj10: {
    title: `Summary: Navigating the Limits Subtree`,
    content: `
The sections above introduce the foundational ideas; each topic gets a dedicated page that develops the techniques, examples, and edge cases more fully. The table below collects the seven leaf pages in a suggested reading order — from the basic one-sided / two-sided distinction through the computational rules and evaluation techniques, on to special limits, behavior at infinity, and finally continuity. Each row pairs a topic with its key idea and a link to the page where the detail lives.
`,
    before: ``,
    after: ``,
    link: ``
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the main formulas of the limits overview in nine rows, in the order the page introduces them. Each row names the formula with a short note and a link to its section, states it, and says what it gives.

The first two rows give the limit itself and the condition for a two-sided limit through the left and right limits. Three limit rules follow, for sums, products and quotients, then three special limits for the sine, the exponential and the number e, and last the equation that defines continuity at a point. Each topic has its own page that develops it in full.`,
    before: ``,
    after: `Most limits come down to the rules in the middle rows: when the component limits exist, the limit of a combination is the combination of the limits. When they do not, as with the special limits, the expression has to be rewritten before a value can be found.`,
    link: '',
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers with limits. Each one is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip judges a limit from too little evidence. Both sides of the point must be checked, squeeze bounds must hold for negative $x$ too, $\\frac{0}{0}$ calls for more work, $\\frac{\\sin 3x}{x}$ tends to $3$, and the limit does not depend on the value $f(a)$. Evaluating at inputs on both sides, near the point but not at it, catches each slip.`,
    link: ``
  }
};



const introContent = {
  id: "intro",
  title: `The Language of Approaching`,
  content: `
Calculus begins with a deceptively simple question: what value does a function approach as its input gets closer and closer to some target? The answer—a limit—captures behavior near a point without requiring the function to actually reach that point. This distinction matters. A function might have a hole at $x = 2$, yet still approach a perfectly well-defined value as $x$ moves toward 2 from either side.

Limits formalize the intuition of "getting arbitrarily close." The notation

@academic[formula_callout:Limit Notation
$$\\lim_{x \\to a} f(x) = L$$]@


means that $f(x)$ can be made as close to $L$ as desired by taking $x$ sufficiently close to $a$. The function need not be defined at $a$, and even if it is, the value $f(a)$ plays no role in determining the limit. Only the approach matters.

This concept underpins everything that follows in calculus. Derivatives measure instantaneous rates of change through limits. Integrals accumulate quantities through limits. Continuity is defined by limits. Understanding limits thoroughly is not optional preparation—it is the foundation on which the entire subject rests.
`
};

// FAQ pass: cut all seven. Every topic here has a dedicated subpage that owns
// it — rules, evaluating, infinity, continuity, one-sided, two-sided, special —
// and the definition question is answered by the h2 "The Central Idea of a
// Limit". Invented three the hub genuinely owns: the why-limits-matter framing
// and two confusions from "Limits That Fail to Exist", the one section of this
// subtree with no dedicated page of its own.
// FAQ pass 2026-10-31: kept all three. Added the misleading table of values
// (the sin(π/x) table in "The Central Idea of a Limit", no heading asks it)
// and Dirichlet's function (fact box under "Limits That Fail to Exist").
const faqQuestions = {
  obj1: {
    question: "Why are limits important in calculus?",
    answer: "Because every major construction in calculus is defined as a limit. The derivative is the limit of difference quotients as the interval shrinks toward zero. The definite integral is the limit of Riemann sums as the partition is refined. Continuity is defined by comparing a limit to a function value. Without limits, none of these definitions can be stated precisely.",
    sectionId: "1"
  },
  obj2: {
    question: "Does a function have to be defined at a point for the limit to exist?",
    answer: "No. A limit describes behavior near a point, not at it. The value f(a) may be undefined, or defined but different from the limit, and the limit is unaffected either way. The function (x² − 4)/(x − 2) is undefined at x = 2, yet its limit there is 4. The limit ignores f(a) entirely and looks only at the approach.",
    sectionId: "1"
  },
  obj3: {
    question: "If a limit equals infinity, does the limit exist?",
    answer: "Not in the usual finite sense. Writing lim f(x) = ∞ records that the function grows without bound, which describes how the limit fails rather than a value it reaches. The notation still carries information, since it distinguishes unbounded growth from the other two common failure modes, oscillation and a jump where the one-sided limits disagree. See [limits at infinity](!/calculus/limits/infinity) for the full treatment.",
    sectionId: "2"
  },
  obj4: {
    question: "Can a table of values prove a limit?",
    answer: "No. A table samples only a few inputs, and they can be unlucky choices. For $\\sin(\\pi/x)$ near $0$, the inputs $0.1$, $0.01$ and $0.001$ all give $0$, which suggests a limit of $0$, yet $x = \\frac{1}{10.5} \\approx 0.0952$ gives $1$, and the function keeps swinging between $-1$ and $1$, so the limit does not exist. A table can suggest an answer; an argument such as cancelling a common factor is what confirms it.",
    sectionId: "1"
  },
  obj5: {
    question: "Is there a function that has no limit at any point?",
    answer: "Yes. Dirichlet's function, from 1829, equals $1$ at every rational number and $0$ at every irrational one. Every interval, however small, contains numbers of both kinds, so near any point the values keep jumping between $0$ and $1$ and never settle on one number. The limit fails at every point, an extreme case of the oscillation failure mode.",
    sectionId: "2"
  }
}



const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Limits in Calculus",
    "description": "Master limits in calculus: definition, one-sided and two-sided limits, limit rules, evaluation techniques, special limits, limits at infinity, and continuity. The foundation of derivatives and integrals.",
    "url": "https://www.learnmathclass.com/calculus/limits",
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
      "name": "Limits in Calculus"
    },
    "teaches": [
      "Definition of limits",
      "One-sided and two-sided limits",
      "When limits fail to exist",
      "Limit rules and Squeeze Theorem",
      "Evaluating indeterminate forms",
      "Special trigonometric and exponential limits",
      "Limits at infinity and asymptotes",
      "Continuity and the Intermediate Value Theorem",
      "Navigation map of the limits subtree"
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
      }
    ]
  }
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  // Concept introduction figures (section 1), one running instance: (x² − 1)/(x − 1), x → 1.
  const fpCiHole = { kind: 'pieces', svgTitle: 'y = (x^2 - 1)/(x - 1) has a hole at x = 1', xRange: [-1, 3], yRange: [-0.5, 4.5],
    pieces: [
      { fn: (x) => x + 1, from: -1, to: 1, ends: [null, 'open'], color: 'f' },
      { fn: (x) => x + 1, from: 1, to: 3, ends: ['open', null], color: 'f', label: { text: 'y = (x² − 1)/(x − 1)', x: 1.4, y: 1.2, pos: 'e' } },
    ],
    vlines: [{ x: 1, label: 'x = 1' }],
    notes: [{ x: -0.9, y: 3.6, text: 'no value at x = 1', pos: 'e', color: 'r' }],
    caption: 'An unbroken line with one point missing' };
  const fpCiBand = { kind: 'pieces', svgTitle: 'Inputs within 0.5 of 1 give outputs within 0.5 of 2', xRange: [0, 2], yRange: [1, 3], xStep: 0.5, yStep: 0.5,
    pieces: [
      { fn: (x) => x + 1, from: 0, to: 1, ends: [null, 'open'], color: 'f' },
      { fn: (x) => x + 1, from: 1, to: 2, ends: ['open', null], color: 'f' },
      { fn: () => 2.5, from: 0, to: 2, ends: [null, null], color: 'g' },
      { fn: () => 1.5, from: 0, to: 2, ends: [null, null], color: 'g' },
    ],
    vlines: [{ x: 0.5 }, { x: 1.5 }],
    caption: 'Any x between 0.5 and 1.5 lands between 1.5 and 2.5' };

  const conceptIntroFigures = {
    hole: renderFunctionPlotV4(fpCiHole),
    band: renderFunctionPlotV4(fpCiBand),
    approachTable: ciApproachTable,
    misleadTable: ciMisleadTable,
  };

  const demoUnits = {
    idea: demoUnitFrame({
      svg: functionLimitDiagrams.removable,
      caption: '(x&#178; &#8722; 1)/(x &#8722; 1) near x = 1: the hole',
      text: 'The function has no value at 1, but the probes on either side, at 0.5 and 1.5, read 1.5 and 2.5, and closing in they both head for 2. That number is the limit, and it exists although f(1) does not: behaviour near the point, not at it. Slide the probes toward the hole on the',
      href: '/calculus/visual-tools/limit',
      linkText: 'limit explorer',
    }),
    onesided: demoUnitFrame({
      svg: functionLimitDiagrams.onesided,
      caption: '&#8730;x at x = 0: only the right-hand approach exists',
      text: 'To the right of 0 the probe reads a value heading to 0; to the left there is no function at all, so the left-hand limit cannot even be asked. The right-hand limit is 0, and it is the only one available at an endpoint of the domain. Try to place the left probe on the',
      href: '/calculus/visual-tools/limit',
      linkText: 'limit explorer',
    }),
    infinity: demoUnitFrame({
      svg: functionLimitDiagrams['infinite-pos'],
      caption: '1/x&#178; near x = 0: both sides run to +&#8734;',
      text: 'The probes at &#8722;0.5 and 0.5 both read 4, and every step inward multiplies the readings: the outputs grow without bound while the inputs approach 0. That is an infinite limit, written lim = &#8734;, and the line x = 0 is a vertical asymptote. Watch the readings climb as the probes close in on the',
      href: '/calculus/visual-tools/limit',
      linkText: 'limit explorer',
    }),
    continuity: demoUnitFrame({
      svg: functionContinuityDiagrams.wrongvalue,
      caption: 'Wrong value at x = 1: the limit exists, f(1) misses it',
      text: 'Both approaches agree on a limit at x = 1, and f(1) is defined, yet the marked value sits away from where the curve is heading: the third condition fails and the function is not continuous there. Fixing the single value would repair it. See which of the three conditions each example fails on the',
      href: '/calculus/visual-tools/continuity',
      linkText: 'continuity checker',
    }),
    oscillating: demoUnitFrame({
      svg: functionLimitDiagrams.oscillating,
      caption: 'sin(1/x): a limit that fails by oscillating',
      text: 'Near x = 0 the graph of sin(1/x) swings between &#8722;1 and 1 faster and faster: every interval around 0, however small, contains points where the function is 1 and points where it is &#8722;1. No single height L stays within a fixed band of the curve near 0, so the limit does not exist even though the function stays bounded. Freeze other cases on the',
      href: '/calculus/visual-tools/limit',
      linkText: 'limit explorer',
    }),
  };

  // MistakeFix batch 15, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'checking-only-one-side', name: `Checking only one side`, errorAt: 1,
        what: `A two-sided limit is estimated from inputs on one side of the point only, usually the right, where values like $0.1$, $0.01$ and $0.001$ are easy to write down. Whatever those values approach is reported as the limit.`,
        wrong: [`For $\\lim_{x \\to 0} \\frac{|x|}{x}$,`, `The inputs $0.1$, $0.01$ and $0.001$ all give $\\frac{|x|}{x} = 1$, so the limit is reported as $1$.`],
        right: [`For $\\lim_{x \\to 0} \\frac{|x|}{x}$,`, `For $x > 0$, $|x| = x$ and $\\frac{|x|}{x} = 1$, so $\\lim_{x \\to 0^+} \\frac{|x|}{x} = 1$. For $x < 0$, $|x| = -x$ and $\\frac{|x|}{x} = -1$, so $\\lim_{x \\to 0^-} \\frac{|x|}{x} = -1$. The one-sided limits differ, so $\\lim_{x \\to 0} \\frac{|x|}{x}$ does not exist.`],
        why: `For most functions met early on, such as polynomials, both sides give the same answer, so checking one side seems enough.`,
        check: `Always evaluate at least one input on each side of the point. Here $x = 0.01$ gives $1$ and $x = -0.01$ gives $-1$.` },
      { id: 'bounds-that-fail-for-negative-x', name: `Bounds that fail for negative x`, errorAt: 0,
        what: `To apply the Squeeze Theorem to $x \\sin(1/x)$ as $x \\to 0$, the inequality $-1 \\leq \\sin(1/x) \\leq 1$ is multiplied by $x$, without noticing that multiplying by a negative number reverses the inequality signs.`,
        wrong: [`From $-1 \\leq \\sin(1/x) \\leq 1$ it follows that $-x \\leq x \\sin(1/x) \\leq x$. At $x = -0.1$ this claims $0.1 \\leq x \\sin(1/x) \\leq -0.1$, which no number satisfies.`],
        right: [`Take absolute values. $|x \\sin(1/x)| = |x| \\cdot |\\sin(1/x)| \\leq |x|$, so $-|x| \\leq x \\sin(1/x) \\leq |x|$ for every $x \\neq 0$. Both bounds tend to $0$ as $x \\to 0$, so $\\lim_{x \\to 0} x \\sin(1/x) = 0$.`],
        why: `The squeeze is set up with positive $x$ in mind, but a two-sided limit at $0$ uses negative inputs as well.`,
        check: `Test the bounds at a negative input. At $x = -0.1$, $x \\sin(1/x) = -0.1 \\sin(-10) \\approx -0.054$. The correct bounds give $-0.1 \\leq -0.054 \\leq 0.1$, which holds; the wrong ones put the lower bound $0.1$ above the upper bound $-0.1$.` },
      { id: 'stopping-at-0-0', name: `Stopping at 0/0`, errorAt: 0,
        what: `Direct substitution gives $\\frac{0}{0}$, and this is taken as the answer: read either as a limit of $0$ or as a sign that the limit does not exist.`,
        wrong: [`$\\frac{2^2 - 4}{2 - 2} = \\frac{0}{0}$, so $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$ is reported as $0$, or as not existing.`],
        right: [`The numerator factors as $(x - 2)(x + 2)$. Cancel $x - 2$, which is allowed because $x \\neq 2$ throughout the approach, then substitute: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$.`],
        why: `$\\frac{0}{0}$ looks like a result. A zero on top seems to make the fraction zero, and a zero below seems to make it impossible. It is neither; it only says that substitution has not decided the limit.`,
        check: `Evaluate near the point. At $x = 1.99$ the expression is $3.99$, and at $x = 2.01$ it is $4.01$, both close to $4$.` },
      { id: 'reading-every-sine-limit-as-1', name: `Reading every sine limit as 1`, errorAt: 0,
        what: `Any limit of the sine of something divided by something, as $x \\to 0$, is given the value $1$, even when the angle and the denominator are different.`,
        wrong: [`$\\lim_{x \\to 0} \\frac{\\sin 3x}{x} = 1$.`],
        right: [`Make the denominator match the angle. $\\frac{\\sin 3x}{x} = 3 \\cdot \\frac{\\sin 3x}{3x}$, and $3x \\to 0$ as $x \\to 0$, so $\\lim_{x \\to 0} \\frac{\\sin 3x}{x} = 3 \\cdot 1 = 3$.`],
        why: `The special limit is remembered as "sine over $x$ goes to $1$", and the condition that the angle and the denominator be the same quantity is lost.`,
        check: `Evaluate at a small input. At $x = 0.01$, $\\frac{\\sin 0.03}{0.01} \\approx 2.9996$, close to $3$ and far from $1$.` },
      { id: 'taking-f-a-as-the-limit', name: `Taking f(a) as the limit`, errorAt: 1,
        what: `The limit at $a$ is found by evaluating the function at $a$, even when the function is given its value at $a$ by a separate rule. Substitution gives the limit only for a function that is continuous at $a$, which is exactly what is in question.`,
        wrong: [`Let $f(x) = \\frac{x^2 - 1}{x - 1}$ for $x \\neq 1$ and $f(1) = 5$.`, `Then $\\lim_{x \\to 1} f(x) = f(1) = 5$, and since the limit equals $f(1)$, $f$ is called continuous at $1$.`],
        right: [`Let $f(x) = \\frac{x^2 - 1}{x - 1}$ for $x \\neq 1$ and $f(1) = 5$.`, `The limit uses only inputs $x \\neq 1$, where $f(x) = \\frac{(x - 1)(x + 1)}{x - 1} = x + 1$. So $\\lim_{x \\to 1} f(x) = 2$. Since $f(1) = 5 \\neq 2$, the third condition fails, and $f$ has a removable discontinuity at $1$.`],
        why: `Direct substitution works for polynomials and for most functions met in practice, so it becomes the default way to find any limit.`,
        check: `Evaluate near the point rather than at it. At $x = 0.99$ and $x = 1.01$ the values are $1.99$ and $2.01$, near $2$ and far from $5$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it gives' },
    ],
    rows: [
      { name: 'Limit', formula: '$\\displaystyle \\lim_{x \\to a} f(x) = L$', says: 'the value $f(x)$ approaches as $x$ approaches $a$',
        sub: 'The value $f(a)$ itself plays no part, as [the central idea of a limit](!#1) explains.' },
      { name: 'Two-sided limit', formula: '$\\displaystyle \\lim_{x \\to a^-} f(x) = L \\quad \\text{and} \\quad \\lim_{x \\to a^+} f(x) = L$', says: 'the two-sided limit equals $L$',
        sub: 'Both one-sided limits must exist and agree; if they differ, [two-sided limits](!#3) shows the limit does not exist.' },
      { name: 'Sum rule', formula: '$\\displaystyle \\lim_{x \\to a} [f(x) + g(x)] = \\lim_{x \\to a} f(x) + \\lim_{x \\to a} g(x)$', says: 'the limit of a sum is the sum of the limits',
        sub: 'Holds when both limits exist; [limit rules](!#5) notes the same for differences, multiples and powers.' },
      { name: 'Product rule', formula: '$\\displaystyle \\lim_{x \\to a} [f(x) \\cdot g(x)] = \\lim_{x \\to a} f(x) \\cdot \\lim_{x \\to a} g(x)$', says: 'the limit of a product is the product of the limits',
        sub: 'The component limits must exist, as [limit rules](!#5) stresses.' },
      { name: 'Quotient rule', formula: '$\\displaystyle \\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{\\lim_{x \\to a} f(x)}{\\lim_{x \\to a} g(x)}$', says: 'the quotient of the limits, provided $\\lim_{x \\to a} g(x) \\neq 0$',
        sub: 'When the denominator tends to $0$ the rule cannot be used directly, as [limit rules](!#5) warns.' },
      { name: 'Sine limit at zero', formula: '$\\displaystyle \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$', says: '$1$, with $x$ measured in radians',
        sub: 'Substitution gives $0/0$, yet the value is known; it underlies the derivatives of sine and cosine ([special limits](!#7)).' },
      { name: 'Exponential limit at zero', formula: '$\\displaystyle \\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$', says: '$1$',
        sub: 'Another $0/0$ form with a well-known value, among [special limits](!#7).' },
      { name: 'Definition of e', formula: '$\\displaystyle \\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$', says: 'the number $e$',
        sub: 'A limit as $x \\to \\infty$ that defines a constant, from [special limits](!#7).' },
      { name: 'Continuity', formula: '$\\displaystyle \\lim_{x \\to a} f(x) = f(a)$', says: '$f$ is continuous at $a$',
        sub: 'One equation with three requirements: $f(a)$ is defined, the limit exists, and the two match; see [continuity](!#9).' },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    twoSided: sceneSteps({"expressions":[{"text":"y = x + 1 {x \u003c 1}","color":"#2563EB","width":2.5},{"text":"y = 3 - x {x > 1}","color":"#B45309","width":2.5}],"view":{"cx":1,"cy":2,"ux":0.0125,"uy":0.0125}}, [{"text":"From the left the values approach $2$; from the right they approach $2$ as well. The one-sided limits agree, so the limit at $x = 1$ is $2$, although the function has no value there.","annotations":[{"type":"point","x":1,"y":2,"color":"#06357A"}]},{"text":"Now the right-hand piece approaches $3$, while the left-hand piece still approaches $2$. The one-sided limits differ, so the two-sided limit at $x = 1$ does not exist.","expressions":[{"text":"y = x + 1 {x \u003c 1}","color":"#2563EB","width":2.5},{"text":"y = 4 - x {x > 1}","color":"#B45309","width":2.5}],"annotations":[{"type":"point","x":1,"y":2,"color":"#2563EB"},{"type":"point","x":1,"y":3,"color":"#B45309"}]}], {"width":560,"height":320}),
  }
   return {
  props: {
    pageTheorems,
    gsFigures,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj4Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Limits: Definition, Rules & Evaluation Techniques | Learn Math Class",
      description: "Master limits in calculus: definition, one-sided and two-sided limits, limit rules, evaluation techniques, special limits, limits at infinity, and continuity. The foundation of derivatives and integrals.",
      keywords: keyWords.join(", "),
      url: "/calculus/limits",
      name: "Limits in Calculus"
    },
  }
}
   }
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function LimitsPage({ pageTheorems,  gsFigures, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj2Table, obj4Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `What is this function at x = 1?`,
        content: `Take $f(x) = \\frac{x^2 - 1}{x - 1}$. Its graph looks like an ordinary straight line, except that at $x = 1$ there is a gap: the point is missing. It is a fair question what value belongs there — the line clearly seems to be aiming at something.`,
        visual: ciSvg('hole'),
        caption: `The open dot is the missing point at $x = 1$. Everywhere else the graph is the line $y = x + 1$.`,
      },
      {
        id: 'deadend',
        lead: `Substituting gives nothing.`,
        content: `The usual tool is to put the number in:
$$f(1) = \\frac{1^2 - 1}{1 - 1} = \\frac{0}{0}$$
and $\\frac{0}{0}$ is not a number. Division by zero has no answer, so the function simply has no value at $1$. Every method so far — substitute, simplify the result, read it off — stops right here.`,
      },
      {
        id: 'approach',
        kind: 'instance',
        lead: `Getting close instead of arriving gives a clear answer.`,
        content: [
          `Stay away from $1$, but come as close as you like, from both sides.`,
          ciTable('approachTable'),
          `Each time $x$ is ten times closer to $1$, $f(x)$ is ten times closer to $2$, from below on the left and from above on the right. The values never reach $2$ — they cannot, since the one input that would give it is the missing one — but they close in on it without limit.`,
          <div key={'unit-idea'} dangerouslySetInnerHTML={{ __html: demoUnits.idea }} />,
          `Everything that follows refines this one question: what is the function heading toward?`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [limit](!/calculus/definitions#limit) of $f(x)$ as $x$ approaches $a$ is the number $L$ that $f(x)$ gets arbitrarily close to when $x$ gets sufficiently close to $a$, without being equal to $a$. It is written`,
        formula: `@academic[formula_callout:The Central Idea of a Limit
$$\\lim_{x \\to a} f(x) = L$$]@`,
        footer: `For our function, $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = 2$.`,
      },
      {
        id: 'kind',
        lead: `A limit is a single number, and it ignores the value at the point itself.`,
        content: `It is not a function and not a process; it is one number attached to a function and a point — here, $2$. "Arbitrarily close" means closer than any positive distance you specify. "Sufficiently close" means there exists some neighborhood around $a$ where this closeness holds. And $f(a)$ plays no part: it may not exist, as here, or it may differ from what the surrounding values suggest. The limit looks only at the approach.`,
        visual: ciSvg('band'),
        caption: `Demand outputs within $0.5$ of $2$ (the two horizontal lines) and inputs within $0.5$ of $1$ (the two dashed lines) deliver them. Demand $0.001$ and inputs within $0.001$ do. Any tolerance can be met.`,
      },
      {
        id: 'caveat',
        lead: `A table is persuasive, not a proof.`,
        content: [
          `Tables can mislead. Here is one that seems to settle $\\lim_{x \\to 0} \\sin(\\pi/x)$:`,
          ciTable('misleadTable'),
          `The first three rows say $0$, but they were lucky choices: other inputs just as close to $0$ give $1$, and the function keeps swinging between $-1$ and $1$ — that limit does not exist. For our function the answer $2$ can be confirmed another way: for $x \\neq 1$, $\\frac{x^2 - 1}{x - 1} = \\frac{(x - 1)(x + 1)}{x - 1} = x + 1$, which is near $2$ when $x$ is near $1$. Turning "the values seem to approach" into "they do" is what the rules and methods below are for.`,
        ],
      },
      {
        id: 'exit',
        content: `Limits serve as the foundation for all of calculus. The derivative is defined as a limit of difference quotients. The definite integral is defined as a limit of Riemann sums. Continuity is defined by comparing limits to function values. The rest of the page covers when limits fail to exist, two-sided and one-sided limits, the limit rules, how to evaluate them, special limits, limits involving infinity, and continuity.`,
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
          <div key={'unit-oscillating'} dangerouslySetInnerHTML={{ __html: demoUnits.oscillating }} />,
          `The unbounded case is pictured in section 8; a jump, where left and right disagree, on the two-sided limits page.`,
          <DiagramFrame
            key={'feature-matrix-limits-limits-that-fail-exist-matrix'}
            id="limits-limits-that-fail-exist-matrix"
            title="Limits That Fail to Exist"
            source="/calculus/limits"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-two-sided-iff-one-sided'} id="two-sided-iff-one-sided" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <GraphSteps key={'gs-twoSided'} steps={gsFigures.twoSided} caption={"A two-sided limit needs both sides to arrive at the same height."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "The value at the point never entered the picture. Only the two approaches did, and they have to agree.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-limits-one-sided-limits-matrix'}
            id="limits-one-sided-limits-matrix"
            title="One-Sided Limits"
            source="/calculus/limits"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
                  <div key={'unit-onesided'} dangerouslySetInnerHTML={{ __html: demoUnits.onesided }} />,
          `Two-sided limits are then the case where the two one-sided answers agree.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-limit-sum-difference'} id="limit-sum-difference" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-limit-product'} id="limit-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-limit-quotient'} id="limit-quotient" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <Theorem key={'thm-squeeze-theorem'} id="squeeze-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1AfterRule2,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-sin-x-over-x-limit'} id="sin-x-over-x-limit" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4,
          <Theorem key={'thm-exp-limit-at-zero'} id="exp-limit-at-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4AfterRule5,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-limits-limits-infinity-matrix'}
            id="limits-limits-infinity-matrix"
            title="Limits and Infinity"
            source="/calculus/limits"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-infinity'} dangerouslySetInnerHTML={{ __html: demoUnits.infinity }} />,
          `Infinity is a description of behaviour here, never a value the function takes.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-intermediate-value-theorem'} id="intermediate-value-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule6,
                  <div key={'unit-continuity'} dangerouslySetInnerHTML={{ __html: demoUnits.continuity }} />,
          `The dedicated page treats each of the three conditions and each way it can fail.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-limits-summary-navigating-limits-subtree-matrix'}
            id="limits-summary-navigating-limits-subtree-matrix"
            title="Summary: Navigating the Limits Subtree"
            source="/calculus/limits"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="limits-overview-formula-summary"
            title="Limit formulas"
            source="/calculus/limits"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-mistakes'}
            id="limit-pitfalls"
            title="Common pitfalls with limits"
            source="/calculus/limits"
            after={sectionsContent.obj11.after}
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
        title:`Limits FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Limits in Calculus</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/limits" />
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