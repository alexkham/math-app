

// tables-optimized: v4 | 2026-05-24 | 2 tables (obj1 aggregation, obj8 summary capstone)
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
import functionRiemannDiagrams from '@/app/components/functions/riemann/functionRiemannDiagrams'
import functionFTCDiagrams from '@/app/components/functions/ftc/functionFTCDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import integralsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-integrals'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The definite integral as a limit of Riemann sums and as signed area. The page builds the Riemann sum with left, right and midpoint sample points, explains the notation and the signed area meaning, lists the properties and linearity, computes integrals with antiderivatives, and finds the average value of a function.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="58" x2="72" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="12" y1="8" x2="12" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="25.454545454545453" y="49.0" width="5.81818181818182" height="9.0" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="31.272727272727273" y="47.125" width="5.81818181818182" height="10.875" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="37.09090909090909" y="44.5" width="5.818181818181813" height="13.5" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="42.90909090909091" y="41.125" width="5.81818181818182" height="16.875" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="48.72727272727273" y="37.0" width="5.81818181818182" height="21.0" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="54.54545454545455" y="32.125" width="5.81818181818182" height="25.875" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><path d="M8.0 50.1 L8.8 50.2 L9.6 50.3 L10.4 50.4 L11.2 50.4 L12.0 50.5 L12.8 50.5 L13.6 50.5 L14.4 50.5 L15.2 50.5 L16.0 50.4 L16.8 50.4 L17.6 50.3 L18.4 50.3 L19.2 50.2 L20.0 50.1 L20.8 50.0 L21.6 49.8 L22.4 49.7 L23.2 49.5 L24.0 49.4 L24.8 49.2 L25.6 49.0 L26.4 48.7 L27.2 48.5 L28.0 48.3 L28.8 48.0 L29.6 47.7 L30.4 47.5 L31.2 47.2 L32.0 46.8 L32.8 46.5 L33.6 46.2 L34.4 45.8 L35.2 45.4 L36.0 45.0 L36.8 44.6 L37.6 44.2 L38.4 43.8 L39.2 43.4 L40.0 42.9 L40.8 42.4 L41.6 41.9 L42.4 41.5 L43.2 40.9 L44.0 40.4 L44.8 39.9 L45.6 39.3 L46.4 38.7 L47.2 38.2 L48.0 37.6 L48.8 36.9 L49.6 36.3 L50.4 35.7 L51.2 35.0 L52.0 34.4 L52.8 33.7 L53.6 33.0 L54.4 32.3 L55.2 31.5 L56.0 30.8 L56.8 30.0 L57.6 29.3 L58.4 28.5 L59.2 27.7 L60.0 26.9 L60.8 26.0 L61.6 25.2 L62.4 24.4 L63.2 23.5 L64.0 22.6 L64.8 21.7 L65.6 20.8 L66.4 19.9 L67.2 18.9 L68.0 18.0 L68.8 17.0 L69.6 16.0 L70.4 15.0 L71.2 14.0 L72.0 13.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">&#8747;&#8336;&#7495; f(x) dx</text></svg>`,
}

// PropertySheet (cards) 2026-11-15: replaces the table obj1Table (sample point choices for Riemann sums: choice, formula for the sample point, resulting sum); one card per row, wording from the table.
const samplePointChoices = {
  header: {
    kicker: 'Riemann sums',
    title: 'Three choices of sample point',
    lede: 'Where $x_i^*$ is taken inside the $i$-th subinterval decides which Riemann sum results.',
  },
  verdicts: {
    left: { label: 'Left sum', color: '#06357A', bg: '#e8eefc', mark: 'none' },
    right: { label: 'Right sum', color: '#2563EB', bg: '#dbeafe', mark: 'none' },
    mid: { label: 'Midpoint sum', color: '#B45309', bg: '#fef3c7', mark: 'none' },
  },
  groups: [{ properties: [
    { id: 'left', name: 'Left endpoint', verdict: 'left', statement: '$x_i^* = x_{i-1}$', note: 'Left edge of the $i$-th subinterval. Left Riemann sum: rectangle heights $f(x_{i-1})$' },
    { id: 'right', name: 'Right endpoint', verdict: 'right', statement: '$x_i^* = x_i$', note: 'Right edge of the $i$-th subinterval. Right Riemann sum: rectangle heights $f(x_i)$' },
    { id: 'mid', name: 'Midpoint', verdict: 'mid', statement: '$x_i^* = \\frac{x_{i-1} + x_i}{2}$', note: 'Midpoint Riemann sum: rectangle heights at the center of each subinterval' },
  ] }],
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Three Lenses on the Definite Integral"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Lens","features":[{"id":"c1","name":"Defining expression","type":"text"},{"id":"c2","name":"What it gives","type":"text"},{"id":"c3","name":"Geometric picture","type":"text"}],"items":[{"id":"r1","name":"Riemann sum (limit definition)","values":{"c1":"lim$_{n → ∞}$ Σᵢ₌₁ⁿ f(xᵢ$^{*}$) Δx","c2":"the rigorous construction — what the integral fundamentally is","c3":"infinitely many rectangles becoming infinitesimally thin"}},{"id":"r2","name":"Signed area","values":{"c1":"∫ₐ$^{b}$ f(x) dx","c2":"a single number measuring net accumulation over [a, b]","c3":"area above the x-axis minus area below"}},{"id":"r3","name":"Average value","values":{"c1":"(1 / (b − a)) · ∫ₐ$^{b}$ f(x) dx","c2":"the mean output of f over [a, b]","c3":"height of a rectangle on [a, b] whose area equals the area under f"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Compute a Riemann sum", href: "/calculus/integrals/techniques/riemann-sums", desc: "Left, right and midpoint rectangle sums, and how a limit of sums becomes an integral.", level: "composite", here: "#1" },
      { skill: "Evaluate a definite integral with the Fundamental Theorem", href: "/calculus/integrals/techniques/definite-integrals-ftc", desc: "Find an antiderivative $F$ and compute $F(b) - F(a)$; Part 1 for accumulation functions.", level: "composite", here: "#6" },
      { skill: "Find the average value of a function", href: "/calculus/integrals/techniques/average-value", desc: "Integrate over $[a, b]$ and divide by $b - a$; then find where $f$ equals its average.", level: "composite", here: "#7" },
    ] },
    { title: "More integration techniques", items: [
      { skill: "Evaluate improper integrals", href: "/calculus/integrals/techniques/improper-integrals", desc: "An infinite limit or a blow-up inside the interval: replace it by $t$, integrate, take the limit.", level: "composite" },
      { skill: "Use substitution in a definite integral", href: "/calculus/integrals/techniques/definite-substitution", desc: "Convert the limits to $u$-values, or substitute back before evaluating; never mix the two.", level: "composite" },
      { skill: "Solve accumulation problems", href: "/calculus/integrals/techniques/accumulation-problems", desc: "A rate integrated over time gives the total change: water in a tank, distance from velocity.", level: "applied" },
      { skill: "Find the area between two curves", href: "/calculus/integrals/techniques/area-between-curves", desc: "Integrate top minus bottom between the intersections; split where the curves cross.", level: "composite" },
      { skill: "Find a volume with the disk and washer methods", href: "/calculus/integrals/techniques/volume-disk-washer", desc: "Slice a solid of revolution perpendicular to its axis: $\\pi r^2$ disks, or $\\pi(R^2 - r^2)$ washers.", level: "composite" },
      { skill: "Find a volume with cylindrical shells", href: "/calculus/integrals/techniques/volume-shells", desc: "Slice parallel to the axis: each strip sweeps a shell of volume $2\\pi r h\\,dx$.", level: "composite" },
      { skill: "Find the arc length of a curve", href: "/calculus/integrals/techniques/arc-length", desc: "Integrate $\\sqrt{1 + [f'(x)]^2}$ along the curve; parametric curves use $\\sqrt{x'^2 + y'^2}$.", level: "composite" },
      { skill: "Approximate an integral numerically", href: "/calculus/integrals/techniques/numerical-integration", desc: "Trapezoidal rule and Simpson's rule for integrands with no elementary antiderivative or given as a table.", level: "composite" },
      { skill: "Solve area and volume word problems", href: "/calculus/integrals/techniques/area-volume-problems", desc: "A plate, a window, a bowl or a tank described in words: draw it, choose the slice, integrate.", level: "applied" },
      { skill: "Solve work problems with integrals", href: "/calculus/integrals/techniques/work-problems", desc: "A changing force (a spring) or parts moving different distances (pumping a tank).", level: "applied" },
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
  const { pageTheorems } = await getPageRuleData('/calculus/integrals/definite')
const keyWords = [
  "definite integral",
  "definite integral definition",
  "Riemann sum",
  "area under curve",
  "signed area integral",
  "integral notation",
  "definite integral properties",
  "integral bounds",
  "evaluate definite integral",
  "average value function",
  "integral additivity",
  "definite integral calculus",
  "Riemann sum limit",
  "area between curve and axis"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj1 — aggregation: choices of sample point for Riemann sums
const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Sample point choice</th>
      <th style="${tableHeaders.aggregation}">Formula for x<sub>i</sub><sup>*</sup></th>
      <th style="${tableHeaders.aggregation}">Resulting Riemann sum</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Left endpoint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>i</sub><sup>*</sup> = x<sub>i−1</sub> &nbsp;(left edge of i-th subinterval)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">left Riemann sum — rectangle heights f(x<sub>i−1</sub>)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right endpoint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>i</sub><sup>*</sup> = x<sub>i</sub> &nbsp;(right edge of i-th subinterval)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right Riemann sum — rectangle heights f(x<sub>i</sub>)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Midpoint</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sub>i</sub><sup>*</sup> = (x<sub>i−1</sub> + x<sub>i</sub>) / 2</td>
      <td style="padding: 12px 15px; color: #34495e;">midpoint Riemann sum — rectangle heights at the center of each subinterval</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: three conceptual lenses on the definite integral
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Lens</th>
      <th style="${tableHeaders.summary}">Defining expression</th>
      <th style="${tableHeaders.summary}">What it gives</th>
      <th style="${tableHeaders.summary}">Geometric picture</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Riemann sum (limit definition)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>n → ∞</sub> Σ<sub>i=1</sub><sup>n</sup> f(x<sub>i</sub><sup>*</sup>) Δx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the rigorous construction — what the integral fundamentally is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">infinitely many rectangles becoming infinitesimally thin</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Signed area</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∫<sub>a</sub><sup>b</sup> f(x) dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single number measuring net accumulation over [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">area above the x-axis minus area below</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Average value</td>
      <td style="padding: 12px 15px; color: #34495e;">(1 / (b − a)) · ∫<sub>a</sub><sup>b</sup> f(x) dx</td>
      <td style="padding: 12px 15px; color: #34495e;">the mean output of f over [a, b]</td>
      <td style="padding: 12px 15px; color: #34495e;">height of a rectangle on [a, b] whose area equals the area under f</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   // ─── /calculus/integrals/definite ─────────────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Definite Integral](!/calculus/definitions#definite_integral) — $\\int_a^b f(x)\\,dx$, a number representing accumulated quantity
// - [Riemann Sum](!/calculus/definitions#riemann_sum) — the approximating sum whose limit is the integral
// - [Bounds of Integration](!/calculus/definitions#bounds_of_integration) — where accumulation starts ($a$) and ends ($b$)
// - [Signed Area](!/calculus/definitions#signed_area) — positive above the axis, negative below
// - [Average Value of a Function](!/calculus/definitions#average_value_of_a_function) — $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$
// - [Integrand](!/calculus/definitions#integrand) — the function being accumulated`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `The Riemann Sum Construction`,
//     content: `
// The definite integral arises as a limit of approximating sums.

// Partition the interval $[a, b]$ into $n$ subintervals of width $\\Delta x = (b - a)/n$. In each subinterval, choose a sample point $x_i^*$ and form the rectangle with height $f(x_i^*)$ and width $\\Delta x$. The total area of these rectangles is the Riemann sum:

// $$S_n = \\sum_{i=1}^{n} f(x_i^*) \\Delta x$$

// As $n \\to \\infty$ and the rectangles become infinitely thin, the Riemann sum approaches the definite integral:

// $$\\int_a^b f(x)\\, dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\Delta x$$

// The choice of sample points—left endpoints, right endpoints, midpoints—affects individual Riemann sums but not the limit, provided $f$ is integrable.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj2: {
//     title: `Notation and Meaning`,
//     content: `
// The definite integral

// $$\\int_a^b f(x)\\, dx$$

// consists of several components. The lower limit $a$ and upper limit $b$ bound the interval of integration. The integrand $f(x)$ specifies what is being accumulated. The differential $dx$ indicates the variable of integration.

// The result is a number, not a function. The variable $x$ is a dummy variable—a placeholder that disappears after integration. The expressions

// $$\\int_0^1 t^2\\, dt \\qquad \\int_0^1 u^2\\, du \\qquad \\int_0^1 x^2\\, dx$$

// all represent the same value: $1/3$.


//  @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@

// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj3: {
//     title: `Signed Area Interpretation`,
//     content: `
// The definite integral computes area with sign.

// Where $f(x) > 0$, the region between the curve and the $x$-axis lies above the axis and contributes positive area. Where $f(x) < 0$, the region lies below the axis and contributes negative area.

// The integral sums these signed contributions:

// $$\\int_a^b f(x)\\, dx = (\\text{area above}) - (\\text{area below})$$

// This means the integral can be zero even when substantial area exists—positive and negative regions may cancel. It can also be negative when the curve lies predominantly below the axis.

// To find total unsigned area, integrate the absolute value:

// $$\\text{Total area} = \\int_a^b |f(x)|\\, dx$$
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj4: {
//     title: `Properties of Definite Integrals`,
//     content: `
// Definite integrals satisfy several fundamental properties.

// **Additivity over intervals:**

// $$\\int_a^b f(x)\\, dx + \\int_b^c f(x)\\, dx = \\int_a^c f(x)\\, dx$$

// **Reversing limits negates the integral:**

// $$\\int_a^b f(x)\\, dx = -\\int_b^a f(x)\\, dx$$

// **Zero-width interval:**

// $$\\int_a^a f(x)\\, dx = 0$$

// **Comparison:** If $f(x) \\leq g(x)$ on $[a, b]$, then

// $$\\int_a^b f(x)\\, dx \\leq \\int_a^b g(x)\\, dx$$
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj5: {
//     title: `Linearity`,
//     content: `
// Definite integrals respect addition and scalar multiplication.

// **Sum rule:**

// $$\\int_a^b [f(x) + g(x)]\\, dx = \\int_a^b f(x)\\, dx + \\int_a^b g(x)\\, dx$$

// **Constant multiple rule:**

// $$\\int_a^b c \\cdot f(x)\\, dx = c \\int_a^b f(x)\\, dx$$

// These [rules](!/calculus/integrals/rules) allow complex integrands to be broken into simpler pieces, each integrated separately and then combined.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj6: {
//     title: `Computing Definite Integrals`,
//     content: `
// Direct computation via Riemann sums is tedious. The Fundamental Theorem of Calculus provides the shortcut.

// If $F$ is any antiderivative of $f$—meaning $F'(x) = f(x)$—then:

// $$\\int_a^b f(x)\\, dx = F(b) - F(a)$$

// This result, detailed on the [rules](!/calculus/integrals/rules) page, transforms integration from a limiting process into a two-step procedure: find an antiderivative, then evaluate at the endpoints.

// The notation $F(x) \\Big|_a^b$ or $[F(x)]_a^b$ denotes the evaluation $F(b) - F(a)$.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj7: {
//     title: `Average Value of a Function`,
//     content: `
// The average value of $f$ on the interval $[a, b]$ is:

// $$f_{\\text{avg}} = \\frac{1}{b - a} \\int_a^b f(x)\\, dx$$

// This generalizes the familiar average of discrete values. The integral computes the total, and division by the interval length yields the mean.

// Geometrically, $f_{\\text{avg}}$ is the height of a rectangle with base $[a, b]$ whose area equals the area under the curve. The Mean Value Theorem for Integrals guarantees that a continuous function actually attains this average value at some point $c$ in $(a, b)$:

// $$f(c) = f_{\\text{avg}}$$
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj8: {
//     title: `Summary: Three Lenses on the Definite Integral`,
//     content: `
// The sections above introduce the definite integral from three angles: as the limit of Riemann sums (the construction), as signed area between a curve and the x-axis (the geometric meaning), and as a way to define the average value of a function on an interval (a derived use). The table below collects these three lenses together — each is a valid perspective, and each is useful in a different setting. Computing a definite integral in practice usually relies on the Fundamental Theorem of Calculus, detailed on the [rules](!/calculus/integrals/rules) page.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   }
// };


// formulas-optimized: v1 | 2026-06-09 | 2 callouts (obj3, obj7)
// Concept introduction (section 1, "The Riemann Sum Construction") —
// template H, open question. Running instance: the area under x² on [0, 3],
// trapped between left and right sums that close in on 9; picture: the
// Riemann sum tool's frozen right-endpoint state. Old obj1 text is kept in
// sectionsContent.obj1, unused; its two formula boxes, theorem box, fact
// aside, four passages, the obj1Table and the construction demo frame with
// its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSqueezeTable = ciTableOpen(['number of strips n', 'left heights (too small)', 'right heights (too big)', 'gap']) +
  ciRow(['3', '5', '14', '9']) +
  ciRow(['6', '6.875', '11.375', '4.5'], { shade: true }) +
  ciRow(['12', '7.906', '10.156', '2.25']) +
  ciRow(['100', '8.865', '9.135', '0.27'], { shade: true, last: true, color: '#2563EB', cols: [1, 2] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/integrals/definite ─────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Definite Integral](!/calculus/definitions#definite_integral) — $\\int_a^b f(x)\\,dx$, a number representing accumulated quantity
- [Riemann Sum](!/calculus/definitions#riemann_sum) — the approximating sum whose limit is the integral
- [Bounds of Integration](!/calculus/definitions#bounds_of_integration) — where accumulation starts ($a$) and ends ($b$)
- [Signed Area](!/calculus/definitions#signed_area) — positive above the axis, negative below
- [Average Value of a Function](!/calculus/definitions#average_value_of_a_function) — $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$
- [Integrand](!/calculus/definitions#integrand) — the function being accumulated`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `The Riemann Sum Construction`,
    content: `
The definite integral arises as a limit of approximating sums.

Partition the interval $[a, b]$ into $n$ subintervals of width $\\Delta x = (b - a)/n$. In each subinterval, choose a sample point $x_i^*$ and form the rectangle with height $f(x_i^*)$ and width $\\Delta x$. The total area of these rectangles is the Riemann sum:

@academic[formula_callout:The Riemann Sum Construction
$$S_n = \\sum_{i=1}^{n} f(x_i^*) \\Delta x$$]@

As $n \\to \\infty$ and the rectangles become infinitely thin, the Riemann sum approaches the definite integral:

@academic[formula_callout:The Riemann Sum Construction
$$\\int_a^b f(x)\\, dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\Delta x$$]@


Filling a curved region with simpler shapes of known area is far older than the integral sign. Greek geometers did it by what is now called the method of exhaustion: pieces are added until the region left over is smaller than any given amount, and a proposed value is confirmed by showing that the area can be neither larger nor smaller than it. A Riemann sum does the same with thin rectangles, and the limit replaces the two-sided argument with a single step.
`,
    before: ``,
    after: ``,
    link: ``
  },
  notation: {
    title: `Definite Integral Notation`,
    lead: `What the bounds add to the sign, which letters are disposable, and the bracket that closes every FTC computation.`,
    inherited: `The bare sign and $dx$ — [indefinite integrals](!/calculus/integrals/indefinite#3); $\\Delta x$ — [differentials](!/calculus/derivatives/differentials#notation); $\\lim$ — [two-sided limits](!/calculus/limits/two-sided#notation).`,
    entries: [
      {
        id: 'bounded-sign',
        tex: `$\\int_a^b f(x)\\, dx$`,
        read: `The integral from a to b of f of x, d x`,
        means: `The [indefinite sign](!/calculus/integrals/indefinite#3) with bounds welded on — and the output changes species: a number, not a family. Lower limit $a$ below, upper limit $b$ above; sign and bounds act as one operator on the integrand.`,
        cases: `$b < a$ is legal — reversing the bounds flips the sign, **Properties of Definite Integrals** below. $a = b$ gives $0$. A bound of $\\pm\\infty$, or an integrand blowing up inside $[a,b]$, hands the symbol to [improper integrals](!/calculus/integrals/improper).`,
        alsoWritten: `$\\int_{[a,b]} f$ — over-the-set style in analysis and measure theory, where orientation is deliberately absent.`,
        confusedWith: `The indefinite family. No $+C$ appears here — any antiderivative gives the same $F(b) - F(a)$; the constant cancels.`,
      },
      {
        id: 'dummy-variable',
        tex: `$\\int_0^1 t^2\\, dt = \\int_0^1 x^2\\, dx$`,
        read: `The variable of integration is a dummy`,
        means: `Inside a definite integral the letter is a bound placeholder — it vanishes with the $dx$ when the number comes out. Both spellings above name the same value, $\\tfrac{1}{3}$; so would $u$, $\\tau$, or anything else.`,
        cases: `The letter turns load-bearing in accumulation functions: $\\int_a^x f(t)\\,dt$ **needs** $t$ inside because $x$ is busy in the bound — $\\int_a^x f(x)\\,dx$ collides the two roles. Engineering writes $\\tau$ under the sign when $t$ is real time outside it.`,
        alsoWritten: `$\\xi$ as the standing dummy in Russian analysis texts.`,
        confusedWith: `The [indefinite integral's](!/calculus/integrals/indefinite#3) variable — **not** a dummy there: the answer $F(x) + C$ keeps it alive.`,
      },
      {
        id: 'evaluation-bracket',
        tex: `$F(x)\\,\\Big|_a^b$ · $\\left[F(x)\\right]_a^b$`,
        read: `F of x, evaluated from a to b`,
        means: `Shorthand for $F(b) - F(a)$ — the closing move of every FTC computation, **Computing Definite Integrals** below. Upper value minus lower, always that order.`,
        cases: `Bar and bracket forms are interchangeable; the bracket survives long expressions better in print. Reversing the bounds flips its sign along with the integral's.`,
        alsoWritten: `$F\\big|_a^b$ with the argument suppressed.`,
        confusedWith: `The one-point [evaluation bar](!/calculus/derivatives/function#notation) $\\big|_{x=a}$ — same glyph, different arithmetic: substitution there, subtraction of two substitutions here.`,
      },
      {
        id: 'riemann-metamorphosis',
        tex: `$\\sum_{i=1}^{n} f(x_i^*)\\,\\Delta x \\;\\longrightarrow\\; \\int_a^b f(x)\\, dx$`,
        read: `The Riemann sum becomes the integral`,
        means: `The notation records its own limit, from **The Riemann Sum Construction** above: $\\Sigma$ stretches into the elongated S, $\\Delta x$ shrinks to $dx$, the sampled $x_i^*$ relaxes into a continuous $x$. Leibniz designed the symbol as exactly this metamorphosis.`,
        cases: `The star in $x_i^*$ marks a **chosen** sample point — left endpoint, right endpoint, midpoint all legal; the limit forgets the choice.`,
        alsoWritten: `$S_n$ for the $n$-th Riemann sum, as above.`,
        sameGlyphElsewhere: `The same superscript star marks the [complex conjugate](!/complex-numbers/complex-conjugate) $z^*$ — an unrelated job in the same corner of the symbol.`,
      },
    ],
    symbolsHref: `/math-symbols/calculus`,
    symbolsLabel: `All calculus symbols`,
    parentHref: `/calculus/integrals`,
    parentLabel: `Integrals`,
  },
  obj3: {
    title: `Signed Area Interpretation`,
    content: `
The definite integral computes area with sign.

Where $f(x) > 0$, the region between the curve and the $x$-axis lies above the axis and contributes positive area. Where $f(x) < 0$, the region lies below the axis and contributes negative area.

The integral sums these signed contributions:

@academic[formula_callout:Signed Area Interpretation
$$\\int_a^b f(x)\\, dx = (\\text{area above}) - (\\text{area below})$$]@

This means the integral can be zero even when substantial area exists—positive and negative regions may cancel. It can also be negative when the curve lies predominantly below the axis.

To find total unsigned area, integrate the absolute value:

@academic[formula_callout:Total Unsigned Area
$$\\text{Total area} = \\int_a^b |f(x)|\\, dx$$
/calculus/formulas#total_unsigned_area]@

@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Moving the absolute value outside
Taking $\\left|\\int_{-1}^{2} x\\, dx\\right| = \\frac{3}{2}$ as the area still lets the part below the axis cancel against the part above. Splitting at the zero $x = 0$ gives $\\frac{1}{2} + 2 = \\frac{5}{2}$.
[Read more](!#pitfall-moving-the-absolute-value-outside)]@

Computing $\\int_a^b |f(x)|\\, dx$ starts with the zeros of $f$ in $[a, b]$. Between consecutive zeros $f$ keeps one sign, so on each piece $|f(x)|$ is either $f(x)$ or $-f(x)$ and an ordinary antiderivative applies. The integrals over the pieces are then added. The [Area Between Curves Calculator](!/calculus/calculators/area-between-curves-calculator) with $g(x) = 0$ does exactly this: it finds the zeros in the interval, counts every piece as positive and gives the total area.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj4: {
    title: `Properties of Definite Integrals`,
    content: `
Definite integrals satisfy several fundamental properties.

**Additivity over intervals:**`,
  contentAfterRule1: `
@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

**Reversing limits negates the integral:**

@academic[formula_callout:Reversing Limits of Integration
$$\\int_a^b f(x)\\, dx = -\\int_b^a f(x)\\, dx$$
/calculus/formulas#reversing_limits_of_integration]@

@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Ignoring the order of the limits
Treating $\\int_3^1 2x\\, dx$ as the integral over $[1, 3]$ gives $9 - 1 = 8$. The upper limit is $1$, so the value is $F(1) - F(3) = 1 - 9 = -8$.
[Read more](!#pitfall-ignoring-the-order-of-the-limits)]@

Integrating from $b$ down to $a$ makes the width $\\Delta x = (a - b)/n$ negative, so every term $f(x_i^*)\\,\\Delta x$ of the Riemann sum changes sign while the heights stay the same. The bounds therefore carry a direction as well as an interval: the lower limit is where accumulation starts and the upper limit is where it stops, even when the upper limit is the smaller number.

**Zero-width interval:**

@academic[formula_callout:Zero-Width Interval
$$\\int_a^a f(x)\\, dx = 0$$
/calculus/formulas#zero-width_interval]@

@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

**Comparison:** If $f(x) \\leq g(x)$ on $[a, b]$, then`,
  contentAfterRule1AfterRule3: ``,
    before: ``,
    after: ``,
    link: ``
  },
  obj5: {
    title: `Linearity`,
    content: `
Definite integrals respect addition and scalar multiplication.`,
  contentAfterRule2: `
@academic[pitfall,aside:true,width:35%:Integrating a product factor by factor
Splitting $\\int_0^1 x \\cdot x\\, dx$ into $\\int_0^1 x\\, dx \\cdot \\int_0^1 x\\, dx$ gives $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$. Linearity covers sums and constant factors only; $\\int_0^1 x^2\\, dx = \\frac{1}{3}$.
[Read more](!#pitfall-integrating-a-product-factor-by-factor)]@

These [rules](!/calculus/integrals/rules) allow complex integrands to be broken into simpler pieces, each integrated separately and then combined.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj6: {
    title: `Computing Definite Integrals`,
    content: `
Direct computation via Riemann sums is tedious. The Fundamental Theorem of Calculus provides the shortcut.

If $F$ is any antiderivative of $f$—meaning $F'(x) = f(x)$—then:`,
  contentAfterRule4: `
@academic[pitfall,aside:true,width:35%:Dropping the lower-limit term
Assuming $F(0) = 0$ in $\\int_0^{\\pi} \\sin x\\, dx = \\left[-\\cos x\\right]_0^{\\pi}$ gives $-\\cos \\pi = 1$. But $F(0) = -\\cos 0 = -1$, so the integral is $1 - (-1) = 2$.
[Read more](!#pitfall-dropping-the-lower-limit-term)]@

This result, detailed on the [rules](!/calculus/integrals/rules) page, transforms integration from a limiting process into a two-step procedure: find an antiderivative, then evaluate at the endpoints.

The notation $F(x) \\Big|_a^b$ or $[F(x)]_a^b$ denotes the evaluation $F(b) - F(a)$. The [Definite Integral Calculator](!/calculus/calculators/definite-integral-calculator) gives the value of $\\int_a^b f(x)\\, dx$ for any function and limits and shades the signed area.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj7: {
    title: `Average Value of a Function`,
    content: `
The average value of $f$ on the interval $[a, b]$ is:

@academic[formula_callout:Average Value of a Function
$$f_{\\text{avg}} = \\frac{1}{b - a} \\int_a^b f(x)\\, dx$$
/calculus/formulas#average_value_of_a_function]@

@academic[formulas_link:Browse all integral formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Averaging the endpoint values
Taking $\\frac{f(0) + f(3)}{2}$ for $f(x) = x^2$ on $[0, 3]$ gives $\\frac{0 + 9}{2} = 4.5$. The average value uses the whole interval: $\\frac{1}{3}\\int_0^3 x^2\\, dx = \\frac{9}{3} = 3$.
[Read more](!#pitfall-averaging-the-endpoint-values)]@

This generalizes the familiar average of discrete values. The integral computes the total, and division by the interval length yields the mean.

Geometrically, $f_{\\text{avg}}$ is the height of a rectangle with base $[a, b]$ whose area equals the area under the curve. The Mean Value Theorem for Integrals guarantees that a continuous function actually attains this average value at some point $c$ in $(a, b)$:

@academic[formula_callout:Average Value of a Function
$$f(c) = f_{\\text{avg}}$$]@


The average value depends on the interval as well as on the function. On $[0, \\pi]$ the arch of $\\sin x$ has area $2$, so its average value there is $\\frac{2}{\\pi} \\approx 0.64$. On the full period $[0, 2\\pi]$ the area below the axis cancels the area above, and the average value is $0$. Any quantity that swings evenly between positive and negative values has average value $0$ over a whole cycle, however large its swings are.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj8: {
    title: `Summary: Three Lenses on the Definite Integral`,
    content: `
The sections above introduce the definite integral from three angles: as the limit of Riemann sums (the construction), as signed area between a curve and the x-axis (the geometric meaning), and as a way to define the average value of a function on an interval (a derived use). The table below collects these three lenses together — each is a valid perspective, and each is useful in a different setting. Computing a definite integral in practice usually relies on the Fundamental Theorem of Calculus, detailed on the [rules](!/calculus/integrals/rules) page.
`,
    before: ``,
    after: ``,
    link: ``
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the formulas of the page into four families, and the buttons above the cards show one family at a time. Each formula has a line on what it means or when it holds, with a link to the section that explains it.

The construction comes first: the Riemann sum and its limit, which defines the integral. The area family sets the signed area beside the total area. The properties cover joining and reversing intervals, an empty interval, comparing two integrands and the two linearity rules. The last family gives the evaluation by an antiderivative, the average value of a function and the point where that average is reached.`,
    before: ``,
    after: `The definition by Riemann sums says what the integral means, but the evaluation by an antiderivative is how it is computed. The properties do the rest of the work, splitting an awkward interval or integrand into pieces that the evaluation formula handles one at a time.`,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Five mistakes cause many wrong answers with definite integrals. Each is marked where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip breaks a property of the definite integral. The absolute value of an integral is not the area, which is found piece by piece; swapping the limits changes the sign; the integral of a product is not the product of the integrals; the lower-limit term $F(a)$ is subtracted too; and the average value is $\\frac{1}{b - a}\\int_a^b f(x)\\,dx$, not the mean of the endpoint values. Checking the sign, estimating the area, or trying the simplest functions catches each slip.`,
    link: ``
  }
};



const introContent = {
  title: `From Sums to Areas`,
  content: `
The definite integral answers a concrete question: what is the total accumulated quantity between two points? Geometrically, this corresponds to the area between a curve and the horizontal axis—but with a crucial refinement. Regions below the axis contribute negative area, making the integral a signed quantity.

The notation

@academic[formula_callout:Definite Integral Notation
$$\\int_a^b f(x)\\, dx$$]@

specifies the integrand $f(x)$, the variable of integration $x$, and the bounds from $a$ to $b$. The result is a single number, not a function. This number represents net accumulation: the sum of infinitely many infinitesimal contributions $f(x)\\, dx$ as $x$ traverses the interval.

Riemann sums provide the rigorous foundation. Approximate the region with rectangles, compute their total area, and take the limit as the rectangles become infinitely thin. What emerges is not an approximation but an exact value—the definite integral.
`
};



// FAQ pass: all seven originals named their own h2 — Riemann sums,
// notation, signed area, properties, linearity, computing (which the rules
// page owns anyway, via the FTC), and average value. Replaced with the two
// notation traps, the unsigned-area formula the "signed area" heading hides,
// the named theorem at the end of the average-value section, and the
// sample-point question the Riemann construction answers in its last line.
// FAQ pass 2026-10-31: kept all five. Added the gap between left and right
// sums (only in the opening strips table), Archimedes' parabolic segment (the
// fact box under the Riemann construction) and the average value of sin x
// (a paragraph and the mains-voltage fact box in the average-value section).
const faqQuestions = {
  obj1: {
    question: "Why is there no + C in a definite integral?",
    answer: "Because the constant cancels. A definite integral evaluates F(b) − F(a), and using F(x) + C instead gives (F(b) + C) − (F(a) + C), where the two copies of C subtract away. Any antiderivative produces the same number, so there is nothing for + C to record. The family only survives in the [indefinite integral](!/calculus/integrals/indefinite#3).",
    sectionId: "2"
  },
  obj2: {
    question: "Why is ∫ₐˣ f(t) dt written with t instead of x?",
    answer: "Because x is already in use as the upper bound. Inside a definite integral the variable is a dummy — ∫₀¹ t² dt and ∫₀¹ x² dx name the same number — so the letter is normally free. But an accumulation function needs x for the bound, and ∫ₐˣ f(x) dx would give one letter two jobs at once.",
    sectionId: "2"
  },
  obj3: {
    question: "Does it matter whether you use left or right endpoints in a Riemann sum?",
    answer: "For any fixed number of rectangles, yes — left endpoints, right endpoints, and midpoints generally give three different numbers. In the limit, no: as the rectangles become infinitely thin all three converge to the same definite integral, provided f is integrable. The star in x* marks the sample point precisely because the choice is free.",
    sectionId: "1"
  },
  obj4: {
    question: "How do you find the total area between a curve and the x-axis?",
    answer: "Integrate the absolute value: total area = ∫ₐᵇ |f(x)| dx. The plain definite integral gives signed area, counting regions below the axis as negative, so it can come out smaller than the true area or even zero when the parts cancel. In practice, find where f crosses the axis, integrate each piece separately, and add the absolute values.",
    sectionId: "3"
  },
  obj5: {
    question: "What is the Mean Value Theorem for Integrals?",
    answer: "It guarantees that a continuous function actually attains its own average value somewhere on the interval: there is at least one c in (a, b) with f(c) = f_avg, where f_avg = (1/(b − a))∫ₐᵇ f(x) dx. Geometrically, the rectangle of height f(c) over [a, b] has exactly the area under the curve.",
    sectionId: "7"
  },
  obj6: {
    question: "How far apart are the left and right Riemann sums?",
    answer: "By exactly $(f(b) - f(a))\\,\\Delta x$, for any function. The two sums use the same heights except one: the left sum has $f(a)$ where the right sum has $f(b)$, and everything else cancels. For $x^2$ on $[0, 3]$ the gap is $9 \\cdot \\frac{3}{n} = \\frac{27}{n}$, so $9$ for $n = 3$ and $0.27$ for $n = 100$. When $f$ only rises or only falls, the integral lies between the two sums, so either one is within that gap of it.",
    sectionId: "1"
  },
  obj7: {
    question: "How did Archimedes find the area of a parabolic segment without calculus?",
    answer: "By filling it with triangles. He inscribed one triangle in the segment, filled the two gaps beside it with triangles of total area $\\frac{1}{4}$ of the first, the next gaps with $\\frac{1}{16}$, and so on. He proved that $1 + \\frac{1}{4} + \\frac{1}{16} + \\cdots = \\frac{4}{3}$, so the segment has $\\frac{4}{3}$ the area of the first triangle. This method of exhaustion is what a Riemann sum repeats with thin rectangles and a limit.",
    sectionId: "1"
  },
  obj8: {
    question: "What is the average value of sin x?",
    answer: "It depends on the interval. Over one arch, $[0, \\pi]$, the area is $2$, so the average value is $\\frac{2}{\\pi} \\approx 0.64$. Over a full period, $[0, 2\\pi]$, the part below the axis cancels the part above and the average value is $0$. That is why alternating voltage is rated by the square root of the average of its square: $\\sin^2 x$ averages $\\frac{1}{2}$ over a cycle, so $230$-volt mains peaks near $230\\sqrt{2} \\approx 325$ volts.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Definite Integrals",
    "description": "Learn definite integrals: Riemann sum construction, integral notation, signed area interpretation, properties, linearity, computing with antiderivatives, and average value of a function.",
    "url": "https://www.learnmathclass.com/calculus/integrals/definite",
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
      "name": "Definite Integrals"
    },
    "teaches": [
      "Riemann sum construction and limit definition",
      "Definite integral notation and meaning",
      "Signed area interpretation",
      "Properties: additivity, reversing limits, comparison",
      "Linearity: sum rule and constant multiple rule",
      "Average value of a function",
      "Three conceptual lenses on the definite integral"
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
        "name": "Definite Integrals",
        "item": "https://www.learnmathclass.com/calculus/integrals/definite"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const deTwoPi = 2 * Math.PI;
  const deSignedBars = Array.from({ length: 36 }, (_, i) => { const x = (i + 0.5) * deTwoPi / 36, y = Math.sin(x); return { from: Math.min(0, y), to: Math.max(0, y), color: y >= 0 ? 'f' : 'r', dx: x / 7 * 388 }; });
  const deAvgBars = Array.from({ length: 30 }, (_, i) => { const x = (i + 0.5) * 3 / 30, y = x * x; return { from: Math.min(3, y), to: Math.max(3, y), color: y >= 3 ? 'r' : 'g', dx: x / 4 * 388 }; });
  const fpSignedArea = { kind: 'pieces', svgTitle: 'sin x on [0, 2 pi]: area +2 above the axis and -2 below cancel, so the integral is 0', xRange: [0, 7], yRange: [-1.5, 1.5],
    pieces: [{ fn: Math.sin, from: 0, to: deTwoPi, ends: [null, null], color: 'f', label: { text: 'y = sin x', x: 1.6, y: 1, pos: 'n' } }],
    yBars: deSignedBars,
    notes: [{ x: 0.8, y: 0.35, text: '+2', pos: 'e', color: 'f' }, { x: 3.95, y: -0.45, text: '−2', pos: 'e', color: 'r' }, { x: 3.5, y: 1.25, text: 'integral over [0, 2π]: 2 − 2 = 0', pos: 'e', color: 'r' }],
    caption: 'Signed area: the part below the axis counts negative' };
  const fpAvgValue = { kind: 'pieces', svgTitle: 'x^2 on [0, 3] has average value 3: the excess above y = 3 balances the shortfall below; reached at x = sqrt 3', xRange: [0, 4], yRange: [-1, 10],
    pieces: [
      { fn: () => 3, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0, 3.6]], label: { text: 'f_avg = 3', x: 3.6, y: 3, pos: 'n' } },
      { fn: (x) => x * x, from: 0, to: 3.1, ends: [null, null], color: 'f', label: { text: 'y = x²', x: 2.9, y: 8.41, pos: 'w' } },
    ],
    yBars: deAvgBars,
    vlines: [{ x: 3 }],
    points: [{ x: Math.sqrt(3), y: 3, label: 'c = √3', pos: 'nw' }],
    notes: [{ x: 0.15, y: 9.2, text: 'area under x² on [0, 3]: 9 = 3 · 3', pos: 'e' }, { x: 0.15, y: 8.2, text: 'amber excess = navy shortfall', pos: 'e', color: 'r' }],
    caption: 'The average value is the level where excess and shortfall balance' };
  const conceptIntroFigures = {
    squeezeTable: ciSqueezeTable,
    right: functionRiemannDiagrams.right,
  };

  const demoUnits = {
    construction: demoUnitFrame({
      svg: functionRiemannDiagrams.left,
      caption: 'Left-endpoint sum for x&#178; on [0, 3], n = 8',
      text: 'The interval is cut into eight strips of width &#916;x = 3/8 and each rectangle takes the height of the curve at the left end of its strip; because the parabola rises, every rectangle falls short and the sum underestimates the area, 9. Choose the right endpoints instead and every rectangle overshoots. Switch the sample point and increase n on the',
      href: '/calculus/visual-tools/riemann-sum',
      linkText: 'Riemann sum visualizer',
    }),
    signed: demoUnitFrame({
      svg: functionFTCDiagrams.sine,
      caption: 'sin t from 0 to 2: area counted with sign',
      text: 'The shading follows the curve above the axis, and if the right edge were pushed past &#960; the shading below the axis would count as negative: the accumulated value rises while the curve is above the axis and falls while it is below. Here, from 0 to 2, the total is 1 &#8722; cos 2 &#8776; 1.42. Push the right edge past &#960; and watch the total start to shrink on the',
      href: '/calculus/visual-tools/fundamental-theorem',
      linkText: 'fundamental theorem of calculus visualizer',
    }),
    ftc: demoUnitFrame({
      svg: functionFTCDiagrams.quadratic,
      caption: '&#8747;&#8320;&#178; t&#178; dt = F(2) &#8722; F(0) = 8/3',
      text: 'The shaded area is the definite integral, and the accumulation curve above it reads F(2) = 8/3 exactly: the antiderivative t&#179;/3 evaluated at the right edge minus its value at the left. No rectangles were summed to get the number. Move the right edge and read the area straight off the antiderivative on the',
      href: '/calculus/visual-tools/fundamental-theorem',
      linkText: 'fundamental theorem of calculus visualizer',
    }),
    signedArea: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSignedArea),
      caption: 'Area above and below the axis',
      text: 'y = sin x on [0, 2&#960;]. The blue strips between the curve and the axis on [0, &#960;] have total area 2 and count as +2. The amber strips on [&#960;, 2&#960;] have the same area but lie below the axis, so they count as &#8722;2. The definite integral adds the two: 2 &#8722; 2 = 0, although the total shaded area is 4, which is what &#8747;|sin x| dx would give.',
    }),
    avgValue: demoUnitFrame({
      svg: renderFunctionPlotV4(fpAvgValue),
      caption: 'The average value as a balancing level',
      text: 'f(x) = x&#178; on [0, 3] has &#8747;&#8320;&#179; x&#178; dx = 9, so its average value is 9/3 = 3. The dashed level y = 3 is that average: where the curve is above it (amber) the excess area exactly equals the shortfall where the curve is below it (navy), so a rectangle of height 3 over [0, 3] has the same area 9. The curve crosses the level at c = &#8730;3, the point the Mean Value Theorem for Integrals promises.',
    }),
  };

  // MistakeFix batch 14, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'moving-the-absolute-value-outside', name: `Moving the absolute value outside`, errorAt: 0,
        what: `The total area between a curve and the axis is wanted, and the absolute value is applied to the finished integral instead of to the integrand. The cancellation between the parts above and below the axis has then already happened.`,
        wrong: [`$\\left|\\int_{-1}^{2} x\\, dx\\right| = \\left|\\left[\\frac{x^2}{2}\\right]_{-1}^{2}\\right| = \\left|2 - \\frac{1}{2}\\right| = \\frac{3}{2}$.`],
        right: [`$x$ is negative on $(-1, 0)$ and positive on $(0, 2)$, so split at $0$. $\\int_{-1}^{0} (-x)\\, dx = \\left[-\\frac{x^2}{2}\\right]_{-1}^{0} = 0 - \\left(-\\frac{1}{2}\\right) = \\frac{1}{2}$ and $\\int_0^2 x\\, dx = 2$, so the total area is $\\frac{1}{2} + 2 = \\frac{5}{2}$.`],
        why: `$\\left|\\int_a^b f(x)\\, dx\\right|$ and $\\int_a^b |f(x)|\\, dx$ look almost the same, and for a function that keeps one sign on $[a, b]$ they are equal.`,
        check: `The region here is two triangles, one with base $1$ and height $1$, area $\\frac{1}{2}$, and one with base $2$ and height $2$, area $2$. In general $\\left|\\int_a^b f(x)\\, dx\\right| \\leq \\int_a^b |f(x)|\\, dx$, with equality only when $f$ does not change sign.` },
      { id: 'ignoring-the-order-of-the-limits', name: `Ignoring the order of the limits`, errorAt: 0,
        what: `An integral whose upper limit is smaller than its lower limit is evaluated as if it ran over the same interval in the usual direction.`,
        wrong: [`$\\int_3^1 2x\\, dx$ is read as an integral over $[1, 3]$, so it equals $\\left[x^2\\right]_1^3 = 9 - 1 = 8$.`],
        right: [`The upper limit is $1$ and the lower limit is $3$, so $\\int_3^1 2x\\, dx = F(1) - F(3) = 1 - 9 = -8$, which is $-\\int_1^3 2x\\, dx$.`],
        why: `Both versions cover the same set of points, so the order of the bounds seems to be only a matter of notation.`,
        check: `When the integrand is positive and the upper limit is the smaller number, the integral must come out negative.` },
      { id: 'integrating-a-product-factor-by-factor', name: `Integrating a product factor by factor`, errorAt: 0,
        what: `The sum rule and the constant multiple rule are extended to products, as if the integral of a product were the product of the integrals.`,
        wrong: [`$\\int_0^1 x \\cdot x\\, dx = \\int_0^1 x\\, dx \\cdot \\int_0^1 x\\, dx = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$.`],
        right: [`Simplify the integrand first. $x \\cdot x = x^2$, and $\\int_0^1 x^2\\, dx = \\left[\\frac{x^3}{3}\\right]_0^1 = \\frac{1}{3}$.`],
        why: `Both rules of linearity let the integral pass through a combination of functions, and a product looks like the next case of the same pattern.`,
        check: `Try the simplest functions. With $f(x) = g(x) = 1$ on $[0, 2]$, $\\int_0^2 1 \\cdot 1\\, dx = 2$, while $\\int_0^2 1\\, dx \\cdot \\int_0^2 1\\, dx = 2 \\cdot 2 = 4$.` },
      { id: 'dropping-the-lower-limit-term', name: `Dropping the lower-limit term`, errorAt: 0,
        what: `After the antiderivative is found, only its value at the upper limit is kept. The habit comes from examples where the lower limit is $0$ and the antiderivative is $0$ there.`,
        wrong: [`$\\int_0^{\\pi} \\sin x\\, dx = \\left[-\\cos x\\right]_0^{\\pi} = -\\cos \\pi = 1$.`],
        right: [`$\\int_0^{\\pi} \\sin x\\, dx = (-\\cos \\pi) - (-\\cos 0) = 1 - (-1) = 2$.`],
        why: `In $\\int_0^2 t^2\\, dt = \\left[\\frac{t^3}{3}\\right]_0^2$ the lower term is $0$, and the step is skipped by habit. A lower limit of $0$ does not make $F(0)$ equal to $0$.`,
        check: `Estimate the area. The arch of $\\sin x$ on $[0, \\pi]$ lies above the triangle with base $\\pi$ and height $1$, whose area is $\\frac{\\pi}{2} \\approx 1.57$, so $1$ is too small.` },
      { id: 'averaging-the-endpoint-values', name: `Averaging the endpoint values`, errorAt: 0,
        what: `The average value of a function on $[a, b]$ is taken as the average of its two endpoint values, as for two numbers, instead of from the integral over the whole interval.`,
        wrong: [`For $f(x) = x^2$ on $[0, 3]$, $f_{\\text{avg}} = \\frac{f(0) + f(3)}{2} = \\frac{0 + 9}{2} = 4.5$.`],
        right: [`$f_{\\text{avg}} = \\frac{1}{3 - 0}\\int_0^3 x^2\\, dx = \\frac{1}{3} \\cdot 9 = 3$.`],
        why: `The average of two numbers is familiar, and for a linear function it gives the right answer. For $f(x) = 2x + 1$ on $[0, 3]$ both methods give $4$, which hides the difference.`,
        check: `The rectangle of height $f_{\\text{avg}}$ over $[a, b]$ must have the same area as the region under the curve. $4.5 \\cdot 3 = 13.5$, but $\\int_0^3 x^2\\, dx = 9$; $3 \\cdot 3 = 9$ matches.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'build', name: 'Construction', sub: 'Rectangles under the curve, made infinitely thin.', pairs: [
        [{ formula: '$\\displaystyle S_n = \\sum_{i=1}^{n} f(x_i^*) \\Delta x$', text: 'The Riemann sum: $n$ rectangles of width $\\Delta x = (b - a)/n$ and height $f(x_i^*)$, as [the Riemann sum construction](!#1) shows.' },
         { formula: '$\\displaystyle \\int_a^b f(x)\\, dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\Delta x$', text: 'The definite integral is the limit of the Riemann sums ([the Riemann sum construction](!#1)).' }],
      ] },
      { id: 'area', name: 'Area', sub: 'Area below the axis counts as negative.', pairs: [
        [{ formula: '$\\displaystyle \\int_a^b f(x)\\, dx = (\\text{area above}) - (\\text{area below})$', text: 'The integral is a net, signed area and can be zero or negative, as [signed area](!#3) explains.' },
         { formula: '$\\displaystyle \\text{Total area} = \\int_a^b |f(x)|\\, dx$', text: 'Integrating the absolute value counts every region as positive ([signed area](!#3)).' }],
      ] },
      { id: 'props', name: 'Properties', sub: 'Rules for the interval and for comparing integrands.', pairs: [
        [{ formula: '$\\displaystyle \\int_a^b f(x)\\, dx + \\int_b^c f(x)\\, dx = \\int_a^c f(x)\\, dx$', text: 'Adjacent intervals join into one, from [properties of definite integrals](!#4).' },
         { formula: '$\\displaystyle \\int_a^b f(x)\\, dx = -\\int_b^a f(x)\\, dx$', text: 'Swapping the limits changes the sign, since the width of each rectangle turns negative ([properties](!#4)).' }],
        [{ formula: '$\\displaystyle \\int_a^a f(x)\\, dx = 0$', text: 'An interval of zero width holds no area ([properties of definite integrals](!#4)).' },
         { formula: '$\\displaystyle \\int_a^b f(x)\\, dx \\leq \\int_a^b g(x)\\, dx$', text: 'Holds when $f(x) \\leq g(x)$ on $[a, b]$: a smaller integrand gives a smaller integral ([properties](!#4)).' }],
        [{ formula: '$\\displaystyle \\int_a^b [f(x) + g(x)]\\, dx = \\int_a^b f(x)\\, dx + \\int_a^b g(x)\\, dx$', text: 'A sum is integrated one term at a time, as [linearity](!#5) shows.' },
         { formula: '$\\displaystyle \\int_a^b c \\cdot f(x)\\, dx = c \\int_a^b f(x)\\, dx$', text: 'A constant factor moves outside the integral ([linearity](!#5)).' }],
      ] },
      { id: 'eval', name: 'Evaluation and average', sub: 'The shortcut past the Riemann sums, and the mean height of a function.', pairs: [
        [{ formula: '$\\displaystyle \\int_a^b f(x)\\, dx = F(b) - F(a)$', text: 'For any antiderivative $F$ of $f$: find $F$, then evaluate at the endpoints, as [computing definite integrals](!#6) shows.' }, ''],
        [{ formula: '$\\displaystyle f_{\\text{avg}} = \\frac{1}{b - a} \\int_a^b f(x)\\, dx$', text: 'The total divided by the length of the interval, the height of a rectangle with the same area ([average value](!#7)).' },
         { formula: '$f(c) = f_{\\text{avg}}$', text: 'A continuous function takes its average value at some $c$ in $(a, b)$, by the Mean Value Theorem for Integrals ([average value](!#7)).' }],
      ] },
    ],
  };

    return {
      props: {
        pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
        sectionsContent,
        introContent,
        obj1Table,
        summaryTable,
        faqQuestions,
        schemas,
        seoData: {
          title: "Definite Integrals: Riemann Sums & Properties | Learn Math Class",
          description: "Learn definite integrals: Riemann sum construction, integral notation, signed area interpretation, properties, linearity, computing with antiderivatives, and average value of a function.",
          keywords: keyWords.join(", "),
          url: "/calculus/integrals/definite",
          name: "Definite Integrals"
        },
      }
    }

   }
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj1Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `What is the area under y = x² between x = 0 and x = 3?`,
        content: [
          `Rectangles, triangles and circles have area formulas; a region with a curved top does not. Measuring it needs a new idea.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Rectangles can trap the area: using the left heights falls short, using the right heights overshoots — and the two close in as the strips get thinner.`,
        content: [
          ciTable('squeezeTable'),
          `Halving the strip width halves the gap. Both sums are squeezed toward the same number, $9$. Change the number of strips and the sample point on the [Riemann sum visualizer](!/calculus/visual-tools/riemann-sum).`,
        ],
        visual: ciSvg('right'),
      },
      {
        id: 'pattern',
        lead: `Each of these approximations is a Riemann sum, and thinner strips give better ones.`,
        content: [
          `The definite integral arises as a limit of approximating sums.`,
          `Partition the interval $[a, b]$ into $n$ subintervals of width $\\Delta x = (b - a)/n$. In each subinterval, choose a sample point $x_i^*$ and form the rectangle with height $f(x_i^*)$ and width $\\Delta x$. The total area of these rectangles is the Riemann sum:`,
          `@academic[formula_callout:The Riemann Sum Construction
$$S_n = \\sum_{i=1}^{n} f(x_i^*) \\Delta x$$]@`,
          <DiagramFrame
            key={'property-sheet-sample-point-choices'}
            id="riemann-sample-point-choices"
            title="Three Choices of Sample Point"
            source="/calculus/integrals/definite"
            related={false}
            layout="top"
          >
            <PropertySheet data={samplePointChoices} variant="cards" />
          </DiagramFrame>,
          `Whichever point is chosen, the rectangles are built the same way; only their heights change.`,
          <div key={'unit-construction'} dangerouslySetInnerHTML={{ __html: demoUnits.construction }} />,
          `The definite integral is the value all of these sums share once n grows without bound.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [definite integral](!/calculus/definitions#definite_integral) of $f$ from $a$ to $b$ is the limit of its Riemann sums as the strips become infinitely thin; when $f \\geq 0$ it is the area under the graph.`,
        formula: [
          `As $n \\to \\infty$ and the rectangles become infinitely thin, the Riemann sum approaches the definite integral:`,
          `@academic[formula_callout:The Riemann Sum Construction
$$\\int_a^b f(x)\\, dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\Delta x$$]@`,
          `@academic[fact,id:sample-points-do-not-matter:The sample points do not change the integral
Left sums and right sums give different numbers, so the choice seems to matter. An integrable function is one whose Riemann sums approach one number however the sample points are chosen, as the subintervals shrink. So left, right and midpoint sums all tend to the same integral, even though each finite sum differs.
---
builton: Riemann sum | /calculus/definitions#riemann_sum
builton: Definite integral | /calculus/definitions#definite_integral
summary: Left, right or midpoint: same limit for an integrable $f$.]@`,
        ],
        footer: `So $\\int_0^3 x^2\\, dx = 9$.`,
      },
      {
        id: 'kind',
        lead: `A definite integral is a number, not a function.`,
        content: [
          `$\\int_0^3 x^2\\, dx$ is $9$: no $x$ is left in the answer. The indefinite integral $\\int x^2\\, dx = \\frac{x^3}{3} + C$ is a family of functions instead; the two are linked in [computing definite integrals](!/calculus/integrals/definite#6).`,
          `Filling a curved region with simpler shapes of known area is far older than the integral sign. Greek geometers did it by what is now called the method of exhaustion: pieces are added until the region left over is smaller than any given amount, and a proposed value is confirmed by showing that the area can be neither larger nor smaller than it. A Riemann sum does the same with thin rectangles, and the limit replaces the two-sided argument with a single step.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Area is the picture only where the graph is above the axis; below it, the integral counts area as negative.`,
        content: `$\\int_{-1}^{1} x\\, dx = 0$: the triangle below the axis cancels the one above it. How this works is the subject of [signed area interpretation](!/calculus/integrals/definite#3).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, signed area, the properties of definite integrals, linearity, computing them, and the average value of a function.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to compute a Riemann sum](!/calculus/integrals/techniques/riemann-sums) →@`,
        ]
    },
    {
        id:'2',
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
            sheet={integralsNotationSheet}
            current={'/calculus/integrals/definite'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-signedArea'} dangerouslySetInnerHTML={{ __html: demoUnits.signedArea }} />,
          `Over [0, π] alone the integral is 2: only a full period cancels.`,
                  <div key={'unit-signed'} dangerouslySetInnerHTML={{ __html: demoUnits.signed }} />,
          `Total unsigned area needs the integrand split at its zeros; the integral itself does not.`,
          `@academic[punchline:A definite integral measures net accumulation, not area: to count every region as positive, integrate $|f|$.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-additivity-over-intervals'} id="additivity-over-intervals" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <Theorem key={'thm-integral-comparison'} id="integral-comparison" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1AfterRule3,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-definite-integral-linearity'} id="definite-integral-linearity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-ftc-part-2'} id="ftc-part-2" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule4,
                  <div key={'unit-ftc'} dangerouslySetInnerHTML={{ __html: demoUnits.ftc }} />,
          `This is why antiderivatives, not rectangles, do the computing in practice.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate a definite integral with the Fundamental Theorem](!/calculus/integrals/techniques/definite-integrals-ftc) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <div key={'unit-avgValue'} dangerouslySetInnerHTML={{ __html: demoUnits.avgValue }} />,
          `Because x² curves upward, its average 3 lies above the midpoint value f(1.5) = 2.25.`,
          `@academic[punchline:The average value is the total divided by the interval's length, and a continuous function always attains it.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the average value of a function](!/calculus/integrals/techniques/average-value) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-definite-summary-three-lenses-definite-matrix'}
            id="definite-summary-three-lenses-definite-matrix"
            title="Summary: Three Lenses on the Definite Integral"
            source="/calculus/integrals/definite"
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
            id="definite-integral-formula-summary"
            title="Definite integral formulas"
            source="/calculus/integrals/definite"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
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
            id="definite-integral-pitfalls"
            title="Common pitfalls with definite integrals"
            source="/calculus/integrals/definite"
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
        title:`Definite Integrals FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Definite Integrals</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/integrals/definite" />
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