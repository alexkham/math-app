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
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import renderLineTestV2 from '@/app/utils/illustrations/functions/graphs/lineTest.v2'
import { tableHeaders } from '@/app/styles/theme'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The properties of the logarithmic function: domain (0, ∞), range (−∞, ∞), monotonicity, the one-to-one property, continuity, the vertical asymptote at 0, and its inverse relationship with the exponential function, with a summary of all of them.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="44" x2="72" y2="44" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="16" y1="8" x2="16" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M11.7 62.0 L12.4 57.1 L13.2 51.3 L13.9 47.3 L14.7 44.2 L15.4 41.8 L16.2 39.7 L16.9 37.9 L17.7 36.3 L18.4 34.9 L19.2 33.6 L20.0 32.5 L20.7 31.4 L21.5 30.4 L22.2 29.5 L23.0 28.6 L23.7 27.8 L24.5 27.1 L25.2 26.3 L26.0 25.7 L26.7 25.0 L27.5 24.4 L28.3 23.8 L29.0 23.3 L29.8 22.7 L30.5 22.2 L31.3 21.7 L32.0 21.2 L32.8 20.8 L33.5 20.3 L34.3 19.9 L35.0 19.5 L35.8 19.0 L36.5 18.7 L37.3 18.3 L38.1 17.9 L38.8 17.5 L39.6 17.2 L40.3 16.8 L41.1 16.5 L41.8 16.2 L42.6 15.9 L43.3 15.6 L44.1 15.3 L44.8 15.0 L45.6 14.7 L46.4 14.4 L47.1 14.1 L47.9 13.8 L48.6 13.6 L49.4 13.3 L50.1 13.1 L50.9 12.8 L51.6 12.6 L52.4 12.3 L53.1 12.1 L53.9 11.8 L54.7 11.6 L55.4 11.4 L56.2 11.2 L56.9 11.0 L57.7 10.7 L58.4 10.5 L59.2 10.3 L59.9 10.1 L60.7 9.9 L61.4 9.7 L62.2 9.5 L62.9 9.3 L63.7 9.1 L64.5 9.0 L65.2 8.8 L66.0 8.6 L66.7 8.4 L67.5 8.2 L68.2 8.1 L69.0 7.9 L69.7 7.7 L70.5 7.6 L71.2 7.4 L72.0 7.2" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="72" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">domain (0, &#8734;), increasing</text></svg>`,
}

const sw_logEnds = {
  center: { name: '$\\log_a(x)$', sub: 'at the two ends of its domain' },
  axes: { cols: ['$a > 1$', '$0 < a < 1$'], rows: ['$x \\to 0^+$', '$x \\to \\infty$'] },
  options: { bullets: false },
  quadrants: [
    { label: 'Plunges downward', title: '$-\\infty$', items: [ '$\\lim_{x \\to 0^+} \\log_a(x) = -\\infty$', 'The graph approaches the $y$-axis without touching it.' ] },
    { label: 'Rises upward', title: '$+\\infty$', tone: 'b', items: [ '$\\lim_{x \\to 0^+} \\log_a(x) = +\\infty$', 'The graph approaches the $y$-axis without touching it.' ] },
    { label: 'Increases without bound', title: '$+\\infty$', tone: 'b', items: [ '$\\lim_{x \\to \\infty} \\log_a(x) = +\\infty$', { text: 'Growth is slow, at a decelerating rate.', note: 'doubling the input adds only a fixed constant to the output' } ] },
    { label: 'Decreases without bound', title: '$-\\infty$', tone: 'a', items: [ '$\\lim_{x \\to \\infty} \\log_a(x) = -\\infty$' ] }
  ],
  note: { label: 'Vertical asymptote', text: 'The line $x = 0$ (the $y$-axis) is a vertical asymptote for every logarithmic function.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Inverse Relationship with Exponential Functions"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Feature","features":[{"id":"c1","name":"logₐ(x)","type":"text"},{"id":"c2","name":"aˣ","type":"text"}],"items":[{"id":"r1","name":"Domain","values":{"c1":"(0, ∞)","c2":"(−∞, ∞)"}},{"id":"r2","name":"Range","values":{"c1":"(−∞, ∞)","c2":"(0, ∞)"}},{"id":"r3","name":"Asymptote","values":{"c1":"vertical, x = 0","c2":"horizontal, y = 0"}},{"id":"r4","name":"Anchor point","values":{"c1":"(1, 0)","c2":"(0, 1)"}},{"id":"r5","name":"Composition with the other","values":{"c1":"logₐ(aˣ) = x","c2":"a^(logₐ(x)) = x"}}]};
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Properties"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Practical consequence","type":"text"}],"items":[{"id":"r1","name":"Domain","values":{"c1":"(0, ∞) — the argument must be strictly positive","c2":"verify the argument is positive before accepting any solution"}},{"id":"r2","name":"Range","values":{"c1":"(−∞, ∞) — every real value is attained","c2":"logarithms can equal any real number, positive or negative"}},{"id":"r3","name":"Monotonicity","values":{"c1":"strictly increasing for a > 1; strictly decreasing for 0 < a < 1","c2":"inequality direction is set by the base"}},{"id":"r4","name":"One-to-one","values":{"c1":"logₐ(M) = logₐ(N) implies M = N","c2":"drop matching logs to reduce a logarithmic equation to an algebraic one"}},{"id":"r5","name":"Continuity","values":{"c1":"continuous on (0, ∞) — no jumps, breaks, or holes","c2":"small changes in input produce small changes in output"}},{"id":"r6","name":"Vertical asymptote","values":{"c1":"x = 0; logₐ(x) → ∓∞ as x → 0⁺ (sign depends on base)","c2":"graph hugs the y-axis but never touches it"}},{"id":"r7","name":"Inverse of aˣ","values":{"c1":"logₐ(aˣ) = x and a^(logₐ(x)) = x","c2":"switch between exponential and logarithmic form to solve equations"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Expand and condense logarithms", href: "/algebra/methods/expand-condense-logarithms", desc: "Break one log into a sum of simple logs, or fold a sum back into one log.", level: "composite" },
      { skill: "Split the log of a product", href: "/algebra/methods#log-product-rule", desc: "A logarithm of a product, or two logs with the same base added: $\\log(xy)$, $\\ln 2 + \\ln 5$.", level: "atomic" },
      { skill: "Split the log of a quotient", href: "/algebra/methods#log-quotient-rule", desc: "A logarithm of a fraction, or two logs with the same base subtracted: $\\log\\frac{x}{y}$, $\\log_2 40 - \\log_2 5$.", level: "atomic" },
      { skill: "Bring an exponent out of a log", href: "/algebra/methods#log-power-rule", desc: "A power inside a logarithm, or a number multiplying a log: $\\log x^3$, $\\ln\\sqrt{x}$, $2\\log 5$.", level: "atomic" },
      { skill: "Change the base of a logarithm", href: "/algebra/methods#change-of-base", desc: "A log whose base your calculator does not have, or two logs with different bases in one problem: $\\log_2 10$, $\\log_5 x$.", level: "atomic" },
      { skill: "Evaluate a logarithm", href: "/algebra/methods/evaluate-logarithms", desc: "Ask \"which exponent?\", use the key values, or change the base for a calculator.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/logarithms/properties')
const keyWords = [
  "properties of logarithms",
  "logarithm domain",
  "logarithm range",
  "logarithm monotonicity",
  "one-to-one property logarithm",
  "log function properties",
  "logarithm asymptote",
  "log x domain range",
  "logarithm increasing decreasing",
  "inverse of exponential",
  "logarithm continuity",
  "log function characteristics",
  "why log x undefined for negative",
  "logarithm injective",
  "exponential logarithm inverse"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj7 — comparison: log_a(x) vs a^x as inverses
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Feature</th>
      <th style="${tableHeaders.comparison} text-align: center;">logₐ(x)</th>
      <th style="${tableHeaders.comparison} text-align: center;">aˣ</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">vertical, x = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">horizontal, y = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Anchor point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, 1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Composition with the other</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">logₐ(aˣ) = x</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">a^(logₐ(x)) = x</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: all 7 properties
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Property</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Practical consequence</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞) — the argument must be strictly positive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify the argument is positive before accepting any solution</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞) — every real value is attained</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logarithms can equal any real number, positive or negative</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly increasing for a &gt; 1; strictly decreasing for 0 &lt; a &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inequality direction is set by the base</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One-to-one</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(M) = logₐ(N) implies M = N</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">drop matching logs to reduce a logarithmic equation to an algebraic one</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous on (0, ∞) — no jumps, breaks, or holes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small changes in input produce small changes in output</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 0; logₐ(x) → ∓∞ as x → 0⁺ (sign depends on base)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph hugs the y-axis but never touches it</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Inverse of aˣ</td>
      <td style="padding: 12px 15px; color: #34495e;">logₐ(aˣ) = x and a^(logₐ(x)) = x</td>
      <td style="padding: 12px 15px; color: #34495e;">switch between exponential and logarithmic form to solve equations</td>
    </tr>
  </tbody>
</table>
`


// Concept introduction (section 1, "Domain") — template C, failure first.
// Running instance: log₂ of 8, 1, 1/2, 0 and −4 found as exponents of 2. Old
// obj1 text is kept in sectionsContent.obj1, unused; its theorem box, five
// passages, pitfall, the argDomain demo frame and its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPowTable = ciTableOpen(['x', 'power of 2 that gives x', 'log₂(x)']) +
  ciRow(['8', '2³ = 8', '3']) +
  ciRow(['1', '2⁰ = 1', '0'], { shade: true }) +
  ciRow(['1/2', '2⁻¹ = 1/2', '−1']) +
  ciRow(['0', 'none', 'undefined'], { shade: true, color: '#a4243b', cols: [1, 2] }) +
  ciRow(['−4', 'none', 'undefined'], { last: true, color: '#a4243b', cols: [1, 2] }) +
  '</tbody></table>'

const sectionsContent = {
  
obj0: {
  title: `Key Terms`,
  content: `
## Structural Properties
 
- [Argument (of a Logarithm)](!/algebra/definitions#argument_(of_a_logarithm)) — must be positive; determines the domain
- [Monotonicity](!/algebra/definitions#monotonicity) — increasing for base $> 1$, decreasing for base between $0$ and $1$
- [One-to-One Property](!/algebra/definitions#one-to-one_property) — distinct inputs always produce distinct outputs
- [Logarithmic Function](!/algebra/definitions#logarithmic_function) — domain, range, asymptote, and inverse relationship`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
  obj1: {
    title: `Domain`,
    content: `

This restriction follows from the definition. The equation $\\log_a(x) = y$ means $a^y = x$. Since $a > 0$ and $a^y > 0$ for all real $y$, the output of any exponential with positive base is strictly positive. No real exponent produces zero or a negative number.

Consequently, $\\log_a(0)$ is undefined — no solution to $a^y = 0$ exists. Similarly, $\\log_a(-5)$ is undefined — no real $y$ satisfies $a^y = -5$.

For composite arguments, the entire expression inside the logarithm must be positive. The function $\\log_2(x - 3)$ requires $x - 3 > 0$, giving domain $x > 3$. The function $\\log_5(x^2 + 1)$ has domain all real numbers, since $x^2 + 1 > 0$ for every $x$.

@academic[pitfall,aside:true,width:35%:Including the endpoint
Writing the domain of $\\log_2(x - 3)$ as $x \\geq 3$ lets in $x = 3$, where the logarithm is $\\log_2(0)$ and undefined. The domain is $x > 3$, the interval $(3, \\infty)$.
[Read more](!#pitfall-including-the-endpoint)]@

Finding such a domain comes down to solving an inequality in $x$: the whole argument is compared with zero. The edge of the answer is the value of $x$ at which the argument itself equals zero, $x = 3$ for $\\log_2(x - 3)$.

Near that edge the argument is a small positive number and the logarithm is defined. The edge itself is the place where the definition from the start of this section has to be applied once more.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Range`,
    content: `

As $x$ increases from just above zero toward infinity, $\\log_a(x)$ takes every real value exactly once. For a base $a > 1$: near zero, the logarithm plunges toward $-\\infty$; at $x = 1$, it equals zero; as $x$ grows large, it increases without bound, though slowly. For $0 < a < 1$ the picture is reflected: it falls from $+\\infty$ to $-\\infty$.

@academic[pitfall,aside:true,width:35%:Thinking a logarithm cannot be negative
Applying "must be positive" to the output instead of the argument makes $\\log_2(x) = -3$ look impossible. But $2^{-3} = \\frac{1}{8}$, so $x = \\frac{1}{8}$; only the argument has to be positive.
[Read more](!#pitfall-thinking-a-logarithm-cannot-be-negative)]@

This unlimited range contrasts with the exponential function $g(x) = a^x$, whose range is $(0, \\infty)$. The domain and range swap between a function and its inverse — logarithms and exponentials exhibit this exchange precisely.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Monotonicity`,
    content: `Logarithmic functions are strictly monotonic — either always increasing or always decreasing throughout their domain.

When $a > 1$, the function $f(x) = \\log_a(x)$ is strictly increasing. If $x_1 < x_2$, then $\\log_a(x_1) < \\log_a(x_2)$. Larger inputs produce larger outputs. The functions $\\log_2(x)$, $\\log_{10}(x)$, and $\\ln(x)$ all increase.

When $0 < a < 1$, the function $f(x) = \\log_a(x)$ is strictly decreasing. If $x_1 < x_2$, then $\\log_a(x_1) > \\log_a(x_2)$. Larger inputs produce smaller outputs. The function $\\log_{1/2}(x)$ decreases.

This property is critical for solving [inequalities](!/algebra/logarithms/inequalities).

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Assuming every logarithm increases
Concluding from $2 < 4$ that $\\log_{1/2}(2) < \\log_{1/2}(4)$ treats base $\\frac{1}{2}$ like base $2$. In fact $\\log_{1/2}(2) = -1$ and $\\log_{1/2}(4) = -2$, so $\\log_{1/2}(2) > \\log_{1/2}(4)$.
[Read more](!#pitfall-assuming-every-logarithm-increases)]@

The corollary is used whenever two numbers are compared through their logarithms, or a logarithm is removed from both sides of an inequality. What decides the outcome is a single check made before any algebra: whether the base lies above $1$ or between $0$ and $1$.

The bases met most often, $2$, $10$ and $e$, all lie above $1$. Bases such as $\\frac{1}{2}$ or $0.1$ appear less often, and they are the ones that fall into the second case.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `One-to-One Property`,
    content: ``,
  contentAfterRule2: `

Algebraically: if $\\log_a(x) = \\log_a(y)$, then $x = y$.

This follows directly from strict monotonicity. A function that is always increasing (or always decreasing) cannot assign the same output to two different inputs — it would have to "turn around," violating monotonicity.

The one-to-one property justifies a key technique for solving [equations](!/algebra/logarithms/equations). When an equation has the form $\\log_a(M) = \\log_a(N)$ with the same base on both sides, the arguments must be equal: $M = N$. This reduces a logarithmic equation to an algebraic one.

@academic[example:Example
$\\log_3(2x + 1) = \\log_3(x + 5)$ implies $2x + 1 = x + 5$, giving $x = 4$.]@

@academic[pitfall,aside:true,width:35%:Equating arguments before condensing
Dropping the logarithms from $\\log_3(x) + \\log_3(2) = \\log_3(10)$ term by term gives $x + 2 = 10$, so $x = 8$, but $\\log_3(8) + \\log_3(2) = \\log_3(16)$. Condensed first, $\\log_3(2x) = \\log_3(10)$, so $x = 5$.
[Read more](!#pitfall-equating-arguments-before-condensing)]@

In the example each side is already a single logarithm with base $3$, which is exactly the form the property needs. The arguments $2x + 1$ and $x + 5$ are then set equal, and a linear equation is left.

Equations met in practice often start further away from that form, with several logarithms on one side joined by sums, differences or coefficients.

The [logarithmic equation solver](!/algebra/calculators/equations/logarithmic) uses this property whenever both sides are single logarithms with the same base.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Continuity`,
    content: ``,
  contentAfterRule3: `

There are no jumps, breaks, or holes in the graph for any $x > 0$. The function transitions smoothly from one value to the next. Small changes in input produce small changes in output.

At the boundary $x = 0$, continuity fails — the function is not defined there. The graph approaches the $y$-axis but never reaches it. This boundary behavior leads to the vertical asymptote discussed below.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Asymptotic Behavior`,
    content: ``,
  contentAfterRule4: `

As $x \\to 0^+$ (approaching zero from the right):
@academic[formula_callout:Asymptotic Behavior
$$\\lim_{x \\to 0^+} \\log_a(x) = -\\infty \\quad \\text{when } a > 1$$]@
@academic[formula_callout:Asymptotic Behavior
$$\\lim_{x \\to 0^+} \\log_a(x) = +\\infty \\quad \\text{when } 0 < a < 1$$]@

The graph approaches the $y$-axis without touching it, plunging downward (for $a > 1$) or rising upward (for $0 < a < 1$).

As $x \\to \\infty$:
@academic[formula_callout:Asymptotic Behavior
$$\\lim_{x \\to \\infty} \\log_a(x) = +\\infty \\quad \\text{when } a > 1$$]@
@academic[formula_callout:Asymptotic Behavior
$$\\lim_{x \\to \\infty} \\log_a(x) = -\\infty \\quad \\text{when } 0 < a < 1$$]@

Growth toward infinity is slow. For $a > 1$, the logarithm increases without bound but at a decelerating rate — doubling the input adds only a fixed constant to the output.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Inverse Relationship with Exponential Functions`,
    content: `The functions $f(x) = \\log_a(x)$ and $g(x) = a^x$ are inverses of each other.

Composition in either order returns the input:`,
  contentAfterRule5: `
`,
  contentAfterRule5AfterRule6: `

Domain and range exchange:
- $a^x$ has domain $(-\\infty, \\infty)$ and range $(0, \\infty)$
- $\\log_a(x)$ has domain $(0, \\infty)$ and range $(-\\infty, \\infty)$

Asymptotes exchange orientation:
- $a^x$ has horizontal asymptote $y = 0$
- $\\log_a(x)$ has vertical asymptote $x = 0$

This inverse relationship provides the foundation for converting between logarithmic and exponential forms when solving [equations](!/algebra/logarithms/equations).`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Summary of Properties`,
    content: `The seven properties above together describe how logarithmic functions behave on their domain and how that behavior shapes work with logarithmic equations, inequalities, and graphs. The table below collects each property in a single row — the statement and the practical consequence — useful as a reference card.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when these properties are put to work. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads one property. The argument must be strictly positive, the value of a logarithm can be any real number, a base between $0$ and $1$ makes the function decreasing, and a sum of logarithms is condensed with the product rule before the arguments are compared. Substituting the endpoint or the answer, or working out two values from the definition of the logarithm, settles each case.`,
    link: '',
  },
};

  const introContent = {
  id: "intro",
  title: `Structural Characteristics of Logarithmic Functions`,
  content: `Every [logarithmic function](!/algebra/logarithms) $f(x) = \\log_a(x)$ possesses properties that govern its behavior across the domain. These properties — domain, range, monotonicity, injectivity, continuity, asymptotic behavior, and inverse relationship to exponentials — determine how logarithms interact with equations, inequalities, and graphs.`,
};


// FAQ pass 2026-10-31: kept all four questions. Added the negative-output
// confusion (pitfall box in "Range"), the two solutions of
// log2(x^2 + 1) = 1 (only in the one-to-one figure card) and which
// properties depend on the base (only in the property cards).
const faqQuestions = {
  obj1: {
    question: "Why is the logarithm of a negative number undefined?",
    answer: "Because $\\log_a(x) = y$ means $a^y = x$, and a positive base raised to any real power is positive. No exponent $y$ satisfies $2^y = -5$, so $\\log_2(-5)$ has no answer. The same reasoning rules out zero, since nothing satisfies $a^y = 0$. Negative and zero inputs are excluded by the definition, not by convention.",
    sectionId: "1"
  },
  obj2: {
    question: "How do you find the domain of something like $\\log_2(x - 3)$?",
    answer: "Set whatever sits inside the logarithm greater than zero and solve. Here $x - 3 > 0$ gives domain $x > 3$. The rule applies to the whole argument, not just to $x$, so $\\log_5(x^2 + 1)$ has domain all real numbers because $x^2 + 1$ is positive for every $x$. Strictly greater than zero, never equal to it.",
    sectionId: "1"
  },
  obj3: {
    question: "Why does a logarithm grow so slowly?",
    answer: "Because each fixed step in the output demands a multiplicative jump in the input. With $\\log_2$, moving the output from $10$ to $11$ requires doubling the input, and doubling again adds only one more. Put the other way round, multiplying the input by a constant adds a constant to the output. The curve rises without bound, but at an ever-decelerating rate.",
    sectionId: "6"
  },
  obj4: {
    question: "Why does $\\log_a(a^x) = x$ hold for every $x$, but $a^{\\log_a(x)} = x$ only for $x > 0$?",
    answer: "Because the two compositions begin in different places. In $\\log_a(a^x)$ the exponential runs first and accepts any real $x$, handing the logarithm a positive number, so nothing is excluded. In $a^{\\log_a(x)}$ the logarithm runs first and demands a positive input, so $x \\leq 0$ never gets in. The restriction belongs to whichever function goes first.",
    sectionId: "7"
  },
  obj5: {
    question: "Can a logarithm be negative?",
    answer: "Yes. Only the argument has to be positive; the value of the logarithm can be any real number. For a base above $1$, every argument between $0$ and $1$ gives a negative logarithm: $\\log_{10}(0.01) = -2$, because $10^{-2} = 0.01$. So $\\log_2(x) = -3$ is not impossible; it has the solution $x = 2^{-3} = \\frac{1}{8}$, a positive argument.",
    sectionId: "2"
  },
  obj6: {
    question: "If logarithms are one-to-one, why does $\\log_2(x^2 + 1) = 1$ have two solutions?",
    answer: "Because the one-to-one property is about $\\log_2$, not about the argument. Equating gives $x^2 + 1 = 2$, a valid step, but $x^2 + 1$ takes the same value at $x$ and $-x$, so both $x = 1$ and $x = -1$ solve it. The logarithm itself never turns back; the argument does, falling to its lowest value at $x = 0$ and rising again.",
    sectionId: "4"
  },
  obj7: {
    question: "Which properties of a logarithm depend on the base?",
    answer: "Only two, and they are one fact seen twice. For $a > 1$ the logarithm increases and drops toward $-\\infty$ as $x \\to 0^+$; for $0 < a < 1$ it decreases and climbs toward $+\\infty$. The domain $(0, \\infty)$, the range $(-\\infty, \\infty)$, the one-to-one property, continuity and the inverse relationship with $a^x$ are the same for every base.",
    sectionId: "log-function-properties"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Properties of Logarithms",
    "description": "Learn logarithm properties: domain (0, ∞), range (-∞, ∞), monotonicity, one-to-one property, continuity, vertical asymptote, and inverse relationship with exponentials.",
    "url": "https://www.learnmathclass.com/algebra/logarithms/properties",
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
      "name": "Logarithm Properties"
    },
    "teaches": [
      "Domain of logarithmic functions",
      "Range of logarithmic functions",
      "Monotonicity and increasing/decreasing behavior",
      "One-to-one (injective) property",
      "Continuity on domain",
      "Asymptotic behavior and vertical asymptote",
      "Inverse relationship with exponential functions"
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
        "name": "Algebra",
        "item": "https://www.learnmathclass.com/algebra"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Logarithms",
        "item": "https://www.learnmathclass.com/algebra/logarithms"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Properties of Logarithms",
        "item": "https://www.learnmathclass.com/algebra/logarithms/properties"
      }
    ]
  }
}




  const fpLogArgDomain = { kind: 'pieces', svgTitle: 'log2(x - 3) is defined only for x > 3; log5(x^2 + 1) for every x', xRange: [-5, 9], yRange: [-3, 4],
    pieces: [
      { fn: (x) => Math.log2(x - 3), from: 3.13, to: 9, ends: [null, null], color: 'f', label: { text: 'log₂(x − 3): x > 3 only', x: 3.3, y: -1.7, pos: 'e' } },
      { fn: (x) => Math.log(x * x + 1) / Math.log(5), from: -5, to: 9, ends: [null, null], color: 'g' },
    ],
    vlines: [{ x: 3, label: 'x = 3' }],
    notes: [{ x: 3.8, y: 3.3, text: 'log₅(x² + 1): every x', pos: 'e', color: 'g' }],
    caption: 'x − 3 > 0 needs x > 3; x² + 1 is always positive' };
  const ltLogOneToOne = {
    kind: 'horizontal', svgTitle: 'Horizontal line test: log2 x passes, log2(x^2 + 1) fails',
    panels: [
      { title: 'log₂ x', f: (x) => Math.log2(x), from: 0.04, to: 5, lines: [1.5, -0.5, -2.5], verdict: 'one crossing per line: one-to-one' },
      { title: 'log₂(x² + 1)', f: (x) => Math.log2(x * x + 1), from: -5, to: 5, lines: [2, 1], verdict: 'x = ±1 both give 1: not one-to-one' },
    ],
    caption: 'Always increasing means one-to-one; log₂(x² + 1) turns back at 0',
  };

  const conceptIntroFigures = {
    powTable: ciPowTable,
  };

  const demoUnits = {
    argDomain: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogArgDomain),
      caption: 'The argument sets the domain',
      text: 'The section\'s two composite logarithms. log&#8322;(x &#8722; 3) needs x &#8722; 3 &gt; 0, so its graph begins at the dashed line x = 3 and nothing exists to the left. log&#8325;(x&#178; + 1) has an argument that is positive for every real x, so its graph runs across the whole axis, touching its lowest value 0 at x = 0.',
    }),
    oneToOne: demoUnitFrame({
      svg: renderLineTestV2(ltLogOneToOne),
      caption: 'One-to-one, seen with horizontal lines',
      text: 'Every horizontal line meets log&#8322; x exactly once, because the curve only ever rises: no two inputs share an output, so log&#8322;(M) = log&#8322;(N) forces M = N. The function log&#8322;(x&#178; + 1) is a different story: its argument falls and then rises again, so the graph turns back at 0 and the line y = 1 meets it at x = &#177;1. Two inputs share an output, and the one-to-one property fails.',
    }),
  };

  const logMonotonicityCases = {
    prefaceTitle: 'Always one direction',
    preface: 'Logarithmic functions are strictly monotonic: either always increasing or always decreasing throughout their domain. The base decides which.',
    conclusionTitle: 'Takeaway',
    conclusion: 'This is why taking logarithms preserves inequality direction when $a > 1$ and reverses it when $0 < a < 1$; see [inequalities](!/algebra/logarithms/inequalities).',
    parent: {
      kicker: 'Monotonicity',
      formula: '$f(x) = \\log_a(x)$',
      splitBy: 'the base $a$',
    },
    cases: [
      {
        id: 'increasing', condition: '$a > 1$',
        count: { n: '↑' },
        headline: 'Strictly increasing',
        desc: 'larger inputs produce larger outputs',
        formula: '$x_1 < x_2 \\Rightarrow \\log_a(x_1) < \\log_a(x_2)$',
        example: '$\\log_2(x)$, $\\log_{10}(x)$, $\\ln(x)$',
      },
      {
        id: 'decreasing', condition: '$0 < a < 1$',
        count: { n: '↓' },
        headline: 'Strictly decreasing',
        desc: 'larger inputs produce smaller outputs',
        formula: '$x_1 < x_2 \\Rightarrow \\log_a(x_1) > \\log_a(x_2)$',
        example: '$\\log_{1/2}(x)$',
      },
    ],
  };

  // PropertySheet (obj8): log-function-properties
  const logPropertyCards = {
    header: {
      kicker: 'logarithms',
      title: 'Properties of the logarithmic function',
      lede: 'Most of them hold for every base; two depend on whether the base is above or below 1.',
    },
    labels: { more: 'Consequence', detailsTitle: '' },
    verdicts: {
      always: { label: 'Every base', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
      base: { label: 'Depends on base', color: '#06357A', bg: '#e8eefc', mark: 'half' },
    },
    groups: [{ properties: [
      { id: 'dom', name: 'Domain', verdict: 'always', statement: '$x > 0$', note: 'the argument must be strictly positive',
        details: 'Check that the argument is positive before accepting any solution.', link: { label: 'Domain', href: '/algebra/logarithms/properties#1' } },
      { id: 'rng', name: 'Range', verdict: 'always', statement: '$(-\\infty, \\infty)$', note: 'every real value is reached' },
      { id: 'mono', name: 'Monotonicity', verdict: 'base', statement: 'increasing for $a > 1$', condition: 'decreasing for $0 < a < 1$',
        details: 'The direction of an inequality between logarithms is set by the base.', link: { label: 'Monotonicity', href: '/algebra/logarithms/properties#3' } },
      { id: 'one', name: 'One-to-one', verdict: 'always', statement: '$\\log_a M = \\log_a N \\Rightarrow M = N$',
        details: 'Drop matching logarithms to turn a logarithmic equation into an algebraic one.', link: { label: 'One-to-one property', href: '/algebra/logarithms/properties#4' } },
      { id: 'cont', name: 'Continuity', verdict: 'always', statement: 'continuous on $(0, \\infty)$', note: 'no jumps, breaks or holes' },
      { id: 'asym', name: 'Vertical asymptote', verdict: 'base', statement: '$x = 0$', condition: 'the sign of the infinity depends on the base', note: 'near 0 it drops toward $-\\infty$ when $a > 1$ and climbs toward $+\\infty$ when the base is below 1; the graph never touches the y-axis', link: { label: 'Asymptotic behavior', href: '/algebra/logarithms/properties#6' } },
      { id: 'inv', name: 'Inverse of the exponential', verdict: 'always', statement: '$\\log_a(a^x) = x$, $a^{\\log_a x} = x$', note: 'switch between exponential and logarithmic form', link: { label: 'Inverse relationship', href: '/algebra/logarithms/properties#7' } },
    ] }],
  };

  // MistakeFix batch 5, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'including-the-endpoint', name: `Including the endpoint`, errorAt: 1,
        what: `The domain of a composite logarithm is found by solving an inequality, but the inequality is written with $\\geq$ instead of $>$, so the value that makes the argument zero is let in.`,
        wrong: [`$$\\log_2(x - 3): \\quad x - 3 \\geq 0$$`, `$$\\implies x \\geq 3$$`],
        right: [`$$\\log_2(x - 3): \\quad x - 3 \\geq 0$$`, `The argument must be strictly positive.`, `$$x - 3 > 0$$`, `$$\\implies x > 3, \\text{ that is } (3, \\infty)$$`],
        why: `The restriction is remembered as "the argument cannot be negative", which leaves zero allowed, as it is for square roots, where $\\sqrt{0} = 0$.`,
        check: `Substitute the endpoint. $x = 3$ gives $\\log_2(0)$, and no real $y$ satisfies $2^y = 0$, so the endpoint is excluded.` },
      { id: 'thinking-a-logarithm-cannot-be-negative', name: `Thinking a logarithm cannot be negative`, errorAt: 1,
        what: `The rule that the argument must be positive is applied to the value of the logarithm instead, so an equation or a result with a negative logarithm is declared impossible.`,
        wrong: [`$$\\log_2(x) = -3$$`, `$$\\implies \\text{no solution,}$$
since a logarithm cannot be negative`],
        right: [`$$\\log_2(x) = -3$$`, `Convert to exponential form.`, `$$\\implies x = 2^{-3} = \\frac{1}{8}$$`, `The argument $\\frac{1}{8}$ is positive, so the solution is valid.`],
        why: `The domain $(0, \\infty)$ and the range $(-\\infty, \\infty)$ are easy to swap, and most first examples use arguments above $1$, whose logarithms are positive for a base above $1$.`,
        check: `Any argument between $0$ and $1$ gives a negative logarithm when the base is above $1$. For example $\\log_{10}(0.01) = -2$, since $10^{-2} = 0.01$.` },
      { id: 'assuming-every-logarithm-increases', name: `Assuming every logarithm increases`, errorAt: 1,
        what: `Two values of a logarithm are compared by comparing their arguments, with the order kept, even though the base lies between $0$ and $1$.`,
        wrong: [`$$2 < 4$$`, `$$\\implies \\log_{1/2}(2) < \\log_{1/2}(4)$$`],
        right: [`$$2 < 4$$`, `$\\log_{1/2}$ is strictly decreasing, so the order reverses.`, `$$\\log_{1/2}(2) = -1, \\quad \\log_{1/2}(4) = -2,$$
$$\\text{so } \\log_{1/2}(2) > \\log_{1/2}(4)$$`],
        why: `The bases used most often, $2$, $10$ and $e$, are all above $1$, and "larger input, larger output" becomes a habit.`,
        check: `Compute both values from the definition. $\\left(\\frac{1}{2}\\right)^{-1} = 2$ and $\\left(\\frac{1}{2}\\right)^{-2} = 4$, so the larger argument has the smaller logarithm.` },
      { id: 'equating-arguments-before-condensing', name: `Equating arguments before condensing`, errorAt: 1,
        what: `The one-to-one property is used to drop the logarithms from every term, although one side holds a sum of two logarithms rather than a single one.`,
        wrong: [`$$\\log_3(x) + \\log_3(2) = \\log_3(10)$$`, `$$\\implies x + 2 = 10$$`, `$$\\implies x = 8$$`],
        right: [`$$\\log_3(x) + \\log_3(2) = \\log_3(10)$$`, `Condense first with the product rule, then apply the property.`, `$$\\log_3(2x) = \\log_3(10)$$`, `$$\\implies 2x = 10$$`, `$$\\implies x = 5$$`],
        why: `The property is remembered as "remove the logarithms" instead of "if $\\log_a(M) = \\log_a(N)$, then $M = N$", and its condition, a single logarithm on each side, is skipped.`,
        check: `Substitute the answer into the original equation. $x = 8$ gives $\\log_3(8) + \\log_3(2) = \\log_3(16)$, not $\\log_3(10)$. $x = 5$ gives $\\log_3(5) + \\log_3(2) = \\log_3(10)$.` },
    ],
  };
  // TheoremCard data (log-one-to-one-card); every fact is from the section text
  const oneToOneLogCard = {
    header: { kicker: 'Logarithm properties', title: 'The one-to-one property', lede: 'Click the hypothesis to see what it does and what breaks without it.' },
    theorem: {
      hypotheses: [
        { text: '$\\log_a(M) = \\log_a(N)$: a single logarithm on each side, same base', job: 'Exactly the form the property needs; the arguments can then be set equal.',
          counter: 'Dropping the logarithms from $\\log_3(x) + \\log_3(2) = \\log_3(10)$ term by term gives $x + 2 = 10$, so $x = 8$, but $\\log_3(8) + \\log_3(2) = \\log_3(16)$. Condensed first, $\\log_3(2x) = \\log_3(10)$, so $x = 5$.' },
      ],
      conclusion: '$M = N$',
      meaning: 'Logarithmic functions are strictly monotonic, so they cannot assign the same output to two different inputs. $\\log_3(2x + 1) = \\log_3(x + 5)$ gives $2x + 1 = x + 5$, so $x = 4$.',
    },
  };


return {
  props: {
    pageTheorems,
      oneToOneLogCard,
    pitfallData,
    logPropertyCards,
    logMonotonicityCases,
    sectionsContent,
    introContent,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Properties of Logarithms: Domain, Range & More | Learn Math Class",
      description: "Learn logarithm properties: domain (0, ∞), range (-∞, ∞), monotonicity, one-to-one property, continuity, vertical asymptote, and inverse relationship with exponentials.",
      keywords: keyWords.join(", "),
      url: "/algebra/logarithms/properties",
      name: "Properties of Logarithms"
    },
  }
}
   }

// export default function PropertiesPage({seoData,sectionsContent , introContent}) {
const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function PropertiesPage({ pageTheorems, oneToOneLogCard,  pitfallData,logPropertyCards, logMonotonicityCases, 
  seoData,
  sectionsContent,
  introContent,
  obj7Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures,
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `log₂(x) asks: to what power must 2 be raised to give x?`,
        content: [
          `Ask that question for a few values of $x$, positive, zero and negative.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `For 8, 1 and 1/2 there is an answer; for 0 and −4 there is none.`,
        content: [
          ciTable('powTable'),
          `Every power of $2$ is positive, however large or however negative the exponent.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `A logarithm can only return what a power can produce, and powers of a positive base are always positive.`,
        content: [
          `This restriction follows from the definition. The equation $\\log_a(x) = y$ means $a^y = x$. Since $a > 0$ and $a^y > 0$ for all real $y$, the output of any exponential with positive base is strictly positive. No real exponent produces zero or a negative number.`,
          `Consequently, $\\log_a(0)$ is undefined — no solution to $a^y = 0$ exists. Similarly, $\\log_a(-5)$ is undefined — no real $y$ satisfies $a^y = -5$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **domain** of $\\log_a(x)$ is the set of positive real numbers, $(0, \\infty)$: the [logarithm](!/algebra/definitions#logarithm) is defined exactly where $x > 0$.`,
        formula: [
          `The domain of $f(x) = \\log_a(x)$ is the set of all positive real numbers: $(0, \\infty)$.`,
        ],
        footer: `So $\\log_2(8) = 3$ and $\\log_2(\\frac{1}{2}) = -1$, while $\\log_2(0)$ and $\\log_2(-4)$ are undefined.`,
      },
      {
        id: 'kind',
        lead: `For a composite argument, the whole argument must be positive.`,
        content: [
          `For composite arguments, the entire expression inside the logarithm must be positive. The function $\\log_2(x - 3)$ requires $x - 3 > 0$, giving domain $x > 3$. The function $\\log_5(x^2 + 1)$ has domain all real numbers, since $x^2 + 1 > 0$ for every $x$.`,
          `Finding such a domain comes down to solving an inequality in $x$: the whole argument is compared with zero. The edge of the answer is the value of $x$ at which the argument itself equals zero, $x = 3$ for $\\log_2(x - 3)$.`,
          <div key={'unit-argDomain'} dangerouslySetInnerHTML={{ __html: demoUnits.argDomain }} />,
          `The domain of a composite logarithm is wherever its whole argument is positive.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The point where the argument equals zero is never part of the domain.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Including the endpoint
Writing the domain of $\\log_2(x - 3)$ as $x \\geq 3$ lets in $x = 3$, where the logarithm is $\\log_2(0)$ and undefined. The domain is $x > 3$, the interval $(3, \\infty)$.
[Read more](!#pitfall-including-the-endpoint)]@`,
          `Near that edge the argument is a small positive number and the logarithm is defined. The edge itself is the place where the definition from the start of this section has to be applied once more.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the range, monotonicity, the one-to-one property, continuity, asymptotic behavior, the inverse relationship with exponential functions, a summary and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
     {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          <Theorem key={'thm-logarithm-domain-range'} id="logarithm-domain-range" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-logarithm-monotonic'} id="logarithm-monotonic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <DiagramFrame
            key={'obj3-diagram'}
            id="logarithm-monotonicity-base-cases"
            title="Monotonicity of the logarithm: the base decides"
            source="/algebra/logarithms/properties"
          >
            <CaseSplit data={logMonotonicityCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-logarithm-one-to-one'} id="logarithm-one-to-one" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <div key={'unit-oneToOne'} dangerouslySetInnerHTML={{ __html: demoUnits.oneToOne }} />,
          `Equating arguments is always valid for log_a; what needs care is the equation that follows when the argument, as a function of x, is not one-to-one.`,
          <DiagramFrame
            key={'obj4-theorem'}
            id="log-one-to-one-card"
            title="The one-to-one property of logarithms"
            source="/algebra/logarithms/properties"
            before={`One hypothesis carries the technique. Drop it to see what goes wrong when the sides are not single logarithms yet.`}
            after={`Condense first, then equate the arguments.`}
          >
            <TheoremCard data={oneToOneLogCard} variant="card" theme={theoremTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-logarithm-continuous'} id="logarithm-continuous" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-logarithm-vertical-asymptote'} id="logarithm-vertical-asymptote" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule4,
          <DiagramFrame
            key={'four-sides-logarithm-asymptotic-behavior'}
            id="logarithm-asymptotic-behavior"
            title="Asymptotic Behavior"
            source="/algebra/logarithms/properties"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_logEnds} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-logarithm-exponential-inverse'} id="logarithm-exponential-inverse" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule5,
          <Theorem key={'thm-inverse-graph-reflection'} id="inverse-graph-reflection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule5AfterRule6,
          <DiagramFrame
            key={'feature-matrix-properties-inverse-relationship-exponential-functions-matrix'}
            id="properties-inverse-relationship-exponential-functions-matrix"
            title="Inverse Relationship with Exponential Functions"
            source="/algebra/logarithms/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Knowing $a^x$ means knowing $\\log_a(x)$: each graph is the other's mirror image in the line $y = x$.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-properties-summary-properties-matrix'}
            id="properties-summary-properties-matrix"
            title="Summary of Properties"
            source="/algebra/logarithms/properties"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          `The seven properties as cards, each marked by whether it holds for every base or depends on it.`,
          <DiagramFrame
            key={'obj8-propsheet'}
            id="log-function-properties"
            title="Properties of the logarithmic function"
            source="/algebra/logarithms/properties"
          >
            <PropertySheet data={logPropertyCards} />
          </DiagramFrame>,
          `The two base-dependent properties are one fact seen twice: for $a > 1$ the logarithm rises and drops to $-\\infty$ near $0$; for $0 < a < 1$ it falls and climbs to $+\\infty$. Everything else, from the domain to the one-to-one property, works the same for every base.`,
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
            id="logarithm-property-pitfalls"
            title="Common pitfalls with the properties of logarithms"
            source="/algebra/logarithms/properties"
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
        title:`Properties of Logarithms FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Logarithms</h1>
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
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}