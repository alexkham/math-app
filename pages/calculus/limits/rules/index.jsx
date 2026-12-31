
// tables-optimized: v4 | 2026-05-24 | 3 tables (obj12 aggregation, obj15 aggregation, obj16 summary capstone)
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
import { tableHeaders } from '@/app/styles/theme'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The limit laws that let you split a limit into simple pieces: constant, identity, sum, difference, constant multiple, product, quotient, power, root and absolute value rules. The page then applies them to polynomials and rational functions, adds the composition rule and the Squeeze Theorem, and shows when the rules fail.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="4" height="64" fill="#185FA5"/><rect x="16" y="13" width="20.4" height="8" rx="2" fill="#185FA5"/><text x="26.2" y="19" font-family="Georgia,serif" font-size="4.8" fill="#ffffff" text-anchor="middle" font-weight="700">LAWS</text><text x="42" y="36" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">lim (f + g) =</text><text x="42" y="50" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">lim f + lim g</text><line x1="16" y1="58" x2="66" y2="58" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><text x="41" y="67" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">sum, product, squeeze</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Limits of Rational Functions"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function class at x = a","features":[{"id":"c1","name":"lim$_{x → a}$","type":"text"},{"id":"c2","name":"Status","type":"text"}],"items":[{"id":"r1","name":"Polynomial p(x)","values":{"c1":"p(a)","c2":"direct substitution always works (continuous everywhere)"}},{"id":"r2","name":"Rational p(x)/q(x), q(a) ≠ 0","values":{"c1":"p(a) / q(a)","c2":"direct substitution works"}},{"id":"r3","name":"Rational p(x)/q(x), q(a) = 0, p(a) ≠ 0","values":{"c1":"±∞","c2":"one-sided limits are infinite; analyze sign on each side of a to determine + or − (if the signs differ, the two-sided limit does not exist)"}},{"id":"r4","name":"Rational p(x)/q(x), p(a) = q(a) = 0","values":{"c1":"0 / 0 indeterminate","c2":"factor and cancel the common root, then re-evaluate — see [evaluating limits](!/calculus/limits/evaluating)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj15Table ("When Rules Fail"); converted from the table's own cells.
const fm_obj15Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Indeterminate form","features":[{"id":"c1","name":"Arising from","type":"text"},{"id":"c2","name":"Rule that fails","type":"text"}],"items":[{"id":"r1","name":"0 / 0","values":{"c1":"f → 0 divided by g → 0","c2":"quotient rule (denominator limit is 0)"}},{"id":"r2","name":"∞ / ∞","values":{"c1":"f → ∞ divided by g → ∞","c2":"quotient rule (neither side is finite)"}},{"id":"r3","name":"0 · ∞","values":{"c1":"f → 0 multiplied by g → ∞","c2":"product rule (one factor not finite)"}},{"id":"r4","name":"∞ − ∞","values":{"c1":"f → ∞ minus g → ∞","c2":"difference rule (both quantities not finite)"}},{"id":"r5","name":"0⁰","values":{"c1":"f → 0 raised to g → 0","c2":"power rule (subtle interaction between base and exponent)"}},{"id":"r6","name":"1$^{∞}$","values":{"c1":"f → 1 raised to g → ∞","c2":"power rule (the limit of 1 + 1/x to the x is e, not 1)"}},{"id":"r7","name":"∞⁰","values":{"c1":"f → ∞ raised to g → 0","c2":"power rule (subtle interaction between base and exponent)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Use the squeeze theorem", href: "/calculus/limits/methods/squeeze-theorem", desc: "Trap an oscillating function between two bounds that share a limit.", level: "composite", here: "#14" },
    ] },
    { title: "More limit methods", items: [
      { skill: "Find limits at infinity of rational functions", href: "/calculus/limits/methods/limits-at-infinity-rational", desc: "Compare degrees, or divide every term by the highest power of $x$ in the denominator.", level: "composite" },
      { skill: "Evaluate a limit by factoring", href: "/calculus/limits/methods/factoring-limits", desc: "A $\\frac{0}{0}$ form with polynomials: factor, cancel the vanishing factor, substitute.", level: "composite" },
      { skill: "Evaluate a limit by rationalizing", href: "/calculus/limits/methods/rationalizing-limits", desc: "A root in a $\\frac{0}{0}$ (or $\\infty - \\infty$) form: multiply by the conjugate, cancel, substitute.", level: "composite" },
      { skill: "Evaluate indeterminate powers", href: "/calculus/limits/methods/indeterminate-powers", desc: "$1^\\infty$, $0^0$ and $\\infty^0$: take the logarithm, find the limit of $g\\ln f$, exponentiate.", level: "composite" },
      { skill: "Find limits at infinity with square roots", href: "/calculus/limits/methods/limits-at-infinity-radicals", desc: "Factor the highest power out of the root; $\\sqrt{x^2} = |x|$, which is $-x$ as $x \\to -\\infty$.", level: "composite" },
      { skill: "Find horizontal asymptotes", href: "/calculus/limits/methods/horizontal-asymptotes", desc: "Take the limits as $x \\to \\infty$ and $x \\to -\\infty$ separately; each finite value gives $y = L$.", level: "composite" },
      { skill: "Find the limit of a piecewise function", href: "/calculus/limits/methods/piecewise-limits", desc: "At a break, the lower piece gives the left limit and the upper piece the right; compare.", level: "composite" },
      { skill: "Choose the right limit technique", href: "/calculus/limits/methods/which-limit-technique", desc: "A decision tree from what substitution gives you to the right technique.", level: "strategy" },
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
  const { pageTheorems } = await getPageRuleData('/calculus/limits/rules')
const keyWords = [
  "limit rules",
  "limit laws calculus",
  "sum rule limits",
  "product rule limits",
  "quotient rule limits",
  "power rule limits",
  "squeeze theorem",
  "limit of polynomial",
  "limit of rational function",
  "composition limit rule",
  "constant multiple limit",
  "indeterminate forms",
  "limit properties",
  "how to evaluate limits",
  "limit theorems"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj12 — aggregation: when direct substitution applies (covers obj11 + obj12)
const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function class at x = a</th>
      <th style="${tableHeaders.aggregation}">lim<sub>x → a</sub></th>
      <th style="${tableHeaders.aggregation}">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial p(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p(a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct substitution always works (continuous everywhere)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational p(x)/q(x), &nbsp;q(a) ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p(a) / q(a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct substitution works</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational p(x)/q(x), &nbsp;q(a) = 0, &nbsp;p(a) ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">±∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one-sided limits are infinite; analyze sign on each side of a to determine + or − (if the signs differ, the two-sided limit does not exist)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Rational p(x)/q(x), &nbsp;p(a) = q(a) = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">0 / 0 indeterminate</td>
      <td style="padding: 12px 15px; color: #34495e;">factor and cancel the common root, then re-evaluate — see <a href="/calculus/limits/evaluating" style="${linkStyle}">evaluating limits</a></td>
    </tr>
  </tbody>
</table>
`

// obj15 — aggregation: indeterminate forms and which rule fails
const obj15Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Indeterminate form</th>
      <th style="${tableHeaders.aggregation}">Arising from</th>
      <th style="${tableHeaders.aggregation}">Rule that fails</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0 / 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f → 0 divided by g → 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quotient rule (denominator limit is 0)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">∞ / ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f → ∞ divided by g → ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quotient rule (neither side is finite)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0 · ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f → 0 multiplied by g → ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product rule (one factor not finite)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">∞ − ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f → ∞ minus g → ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">difference rule (both quantities not finite)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0<sup>0</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f → 0 raised to g → 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power rule (subtle interaction between base and exponent)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1<sup>∞</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f → 1 raised to g → ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power rule (the limit of 1 + 1/x to the x is e, not 1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">∞<sup>0</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">f → ∞ raised to g → 0</td>
      <td style="padding: 12px 15px; color: #34495e;">power rule (subtle interaction between base and exponent)</td>
    </tr>
  </tbody>
</table>
`

// obj16 — summary capstone: master reference of limit rules
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Rule</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Conditions</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>x → a</sub> c = c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always — no conditions</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>x → a</sub> x = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always — no conditions</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum / Difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim (f ± g) = L ± M</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both component limits exist</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant multiple</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim (c · f) = c · L</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the limit of f exists; c any real constant</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim (f · g) = L · M</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both component limits exist</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim (f / g) = L / M</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both component limits exist AND M ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim f<sup>n</sup> = L<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n positive integer; rational n in lowest terms: any real L if the denominator is odd, L ≥ 0 if it is even (L ≠ 0 when n &lt; 0)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim &nbsp;<sup>n</sup>√f = <sup>n</sup>√L</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd n: all L; even n: L ≥ 0 and f ≥ 0 near a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim |f| = |L|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the limit of f exists (converse does not hold)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Composition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim f(g(x)) = f(L)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim g(x) = L AND f is <a href="/calculus/limits/continuity" style="${linkStyle}">continuous</a> at L</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Squeeze Theorem</td>
      <td style="padding: 12px 15px; color: #34495e;">lim f = L</td>
      <td style="padding: 12px 15px; color: #34495e;">g(x) ≤ f(x) ≤ h(x) near a, with lim g = lim h = L</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   // ─── /calculus/limits/rules ───────────────────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Limit](!/calculus/definitions#limit) — the object these rules operate on
// - [Indeterminate Form](!/calculus/definitions#indeterminate_form) — signals that limit rules cannot be applied directly
// - [Continuity](!/calculus/definitions#continuity) — continuous functions allow limits to pass through compositions`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `Why Limit Rules Matter`,
//     content: `
// Without rules, evaluating even simple limits would require returning to the definition each time. The definition asks whether $f(x)$ can be made arbitrarily close to $L$ by taking $x$ sufficiently close to $a$. Proving this directly for each new function is tedious.

// Limit rules provide shortcuts. Once you establish that basic limits exist—constants, the identity function, standard functions—you can combine them using algebraic rules to handle complex expressions.

// The rules also reveal structure. They show that limits behave like algebraic operations in many ways, which is why calculus meshes so naturally with algebra.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj2: {
//     title: `Limit of a Constant`,
//     content: `
// For any constant $c$:

// $$\\lim_{x \\to a} c = c$$

// A constant function $f(x) = c$ outputs the same value regardless of input. As $x$ approaches $a$, the output remains $c$. The limit is simply $c$.

// This rule seems trivial but serves as a foundation. Combined with other rules, it handles constant terms in any expression.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj3: {
//     title: `Limit of the Identity Function`,
//     content: `
// For the identity function $f(x) = x$:

// $$\\lim_{x \\to a} x = a$$

// As $x$ approaches $a$, the value of $x$ approaches $a$. This tautology provides the base case for handling any polynomial: every polynomial is built from constants and powers of $x$, and this rule handles the linear term.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj4: {
//     title: `Sum and Difference Rules`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$, then:

// $$\\lim_{x \\to a} [f(x) + g(x)] = L + M$$

// $$\\lim_{x \\to a} [f(x) - g(x)] = L - M$$

// The limit of a sum is the sum of the limits. The limit of a difference is the difference of the limits.

// Both component limits must exist. If either fails to exist, these rules do not apply. The indeterminate form $\\infty - \\infty$ illustrates what can go wrong: two quantities both growing without bound may have a difference that converges, diverges, or oscillates.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj5: {
//     title: `Constant Multiple Rule`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$ and $c$ is a constant:

// $$\\lim_{x \\to a} [c \\cdot f(x)] = c \\cdot L$$

// Constants factor out of limits. This is a special case of the product rule where one factor is constant, but it appears frequently enough to state separately.

// Scaling a function by a constant scales its limit by the same constant.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj6: {
//     title: `Product Rule`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$, then:

// $$\\lim_{x \\to a} [f(x) \\cdot g(x)] = L \\cdot M$$

// The limit of a product is the product of the limits. This extends to any finite number of factors: if each factor has a limit, the product's limit equals the product of those limits.

// The indeterminate form $0 \\cdot \\infty$ shows the rule's limitation. When one factor approaches $0$ while the other grows without bound, the product's behavior depends on the relative rates—it might approach $0$, $\\infty$, or any finite value.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj7: {
//     title: `Quotient Rule`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$ with $M \\neq 0$, then:

// $$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{L}{M}$$

// The limit of a quotient is the quotient of the limits, provided the denominator's limit is nonzero.

// When $M = 0$, the rule fails. If $L \\neq 0$ and $M = 0$, the limit is typically infinite (analyze the sign to determine $+\\infty$ or $-\\infty$). If both $L = 0$ and $M = 0$, you have the indeterminate form $0/0$, requiring [further techniques](!/calculus/limits/evaluating).
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj8: {
//     title: `Power Rule`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$ and $n$ is a positive integer:

// $$\\lim_{x \\to a} [f(x)]^n = L^n$$

// Repeated application of the product rule yields this result. The limit of a power is the power of the limit.

// For rational exponents:

// $$\\lim_{x \\to a} [f(x)]^{m/n} = L^{m/n}$$

// provided $L > 0$ (or $L \\geq 0$ when $n$ is odd). Root functions require care with domain restrictions.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj9: {
//     title: `Root Rule`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$ and the $n$-th root exists:

// $$\\lim_{x \\to a} \\sqrt[n]{f(x)} = \\sqrt[n]{L}$$

// For odd $n$, this holds for all real $L$. For even $n$, the rule requires $L \\geq 0$ and $f(x) \\geq 0$ near $a$.

// This is the power rule with exponent $1/n$. The limit of a root is the root of the limit, provided the root is defined.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj10: {
//     title: `Absolute Value Rule`,
//     content: `
// If $\\lim_{x \\to a} f(x) = L$, then:

// $$\\lim_{x \\to a} |f(x)| = |L|}$$

// The limit of an absolute value is the absolute value of the limit.

// The converse does not hold: $\\lim_{x \\to a} |f(x)}|$ may exist even when $\\lim_{x \\to a} f(x)$ does not. For example, $|(-1)^n|}$ equals $1$ for all $n$, but $(-1)^n$ has no limit as $n \\to \\infty$.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj11: {
//     title: `Limits of Polynomials`,
//     content: `
// For any polynomial $p(x) = a_n x^n + a_{n-1} x^{n-1} + \\cdots + a_1 x + a_0$:

// $$\\lim_{x \\to a} p(x) = p(a)$$

// Direct substitution always works for polynomials. This follows from applying the sum, constant multiple, and power rules to each term.

// Polynomials are [continuous](!/calculus/limits/continuity) everywhere, so the limit at any point equals the function value at that point.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj12: {
//     title: `Limits of Rational Functions`,
//     content: `
// For a rational function $r(x) = \\dfrac{p(x)}{q(x)}$ where $p$ and $q$ are polynomials:

// $$\\lim_{x \\to a} r(x) = \\frac{p(a)}{q(a)} \\quad \\text{provided } q(a) \\neq 0$$

// When the denominator is nonzero at $a$, substitute directly. When $q(a) = 0$, the quotient rule fails and [other techniques](!/calculus/limits/evaluating) are needed.

// If $q(a) = 0$ but $p(a) \\neq 0$, the limit is infinite. If both $p(a) = 0$ and $q(a) = 0$, factor and cancel the common root before substituting.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj13: {
//     title: `Composition Rule`,
//     content: `
// If $\\lim_{x \\to a} g(x) = L$ and $f$ is [continuous](!/calculus/limits/continuity) at $L$, then:

// $$\\lim_{x \\to a} f(g(x)) = f(L)$$

// The limit passes through continuous functions. You first find the limit of the inner function, then apply the outer function to that limit.

// Continuity of $f$ at $L$ is essential. Without it, the behavior of $f$ near $L$ might not match $f(L)$, and the rule fails.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj14: {
//     title: `The Squeeze Theorem`,
//     content: `
// Suppose $g(x) \\leq f(x) \\leq h(x)$ for all $x$ near $a$ (except possibly at $a$ itself). If:

// $$\\lim_{x \\to a} g(x) = L \\quad \\text{and} \\quad \\lim_{x \\to a} h(x) = L$$

// then:

// $$\\lim_{x \\to a} f(x) = L$$

// The function $f$ is trapped between two functions that converge to the same limit. It has nowhere to go but $L$.

// This theorem proves the [special limit](!/calculus/limits/special) $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$ through a geometric argument that bounds $\\dfrac{\\sin x}{x}$ between $\\cos x$ and $1$ near zero.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj15: {
//     title: `When Rules Fail`,
//     content: `
// Every rule requires component limits to exist. When they don't, the rule cannot be applied directly.

// Indeterminate forms signal this breakdown:

// - $\\dfrac{0}{0}$ — quotient rule fails
// - $\\dfrac{\\infty}{\\infty}$ — quotient rule fails
// - $0 \\cdot \\infty$ — product rule fails
// - $\\infty - \\infty$ — difference rule fails
// - $0^0$, $1^\\infty$, $\\infty^0$ — power rule fails

// These forms require transformation before rules apply. Factor and cancel, rationalize, rewrite in equivalent forms—the goal is to eliminate the indeterminate form so that limit rules can finish the computation.

// The [evaluating limits](!/calculus/limits/evaluating) page covers techniques for resolving these cases.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   },
//   obj16: {
//     title: `Summary: Master Reference of Limit Rules`,
//     content: `
// The rules above split into three families: the basic facts (constant, identity), the algebraic combination rules (sum/difference, constant multiple, product, quotient, power, root, absolute value), and the advanced rules (composition, Squeeze Theorem). The table below collects all eleven in one place with each rule&apos;s precise conditions, since the conditions — not the formulas — are what distinguish correct application from a misuse that produces a wrong answer.
// `,
//     before: ``,
//     after: ``,
//     link: ``
//   }
// };


// formulas-optimized: v1 | 2026-06-09 | 13 callouts (obj2, obj3, obj4, obj5, obj6, obj7, obj8, obj9, obj10, obj11, obj12, obj13, obj14)
// Concept introduction (section 1, "Why Limit Rules Matter") — template A,
// definition last. Running instance: the limit of x² + 3x as x approaches 2,
// built from two basic limits. Old obj1 text is kept in sectionsContent.obj1,
// unused; its three passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBuildTable = ciTableOpen(['step', 'limit as x → 2', 'reason']) +
  ciRow(['basic limit', 'lim x = 2', 'identity function']) +
  ciRow(['basic limit', 'lim 3 = 3', 'constant'], { shade: true }) +
  ciRow(['multiply', 'lim x² = 2 · 2 = 4', 'product rule']) +
  ciRow(['multiply', 'lim 3x = 3 · 2 = 6', 'constant multiple rule'], { shade: true }) +
  ciRow(['add', 'lim (x² + 3x) = 4 + 6 = 10', 'sum rule'], { last: true, color: '#2563EB', cols: [1] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/limits/rules ───────────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Limit](!/calculus/definitions#limit) — the object these rules operate on
- [Indeterminate Form](!/calculus/definitions#indeterminate_form) — signals that limit rules cannot be applied directly
- [Continuity](!/calculus/definitions#continuity) — continuous functions allow limits to pass through compositions`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Why Limit Rules Matter`,
    content: `
Without rules, evaluating even simple limits would require returning to the definition each time. The definition asks whether $f(x)$ can be made arbitrarily close to $L$ by taking $x$ sufficiently close to $a$. Proving this directly for each new function is tedious.

Limit rules provide shortcuts. Once you establish that basic limits exist—constants, the identity function, standard functions—you can combine them using algebraic rules to handle complex expressions.

The rules also reveal structure. They show that limits behave like algebraic operations in many ways, which is why calculus meshes so naturally with algebra.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj2: {
    title: `Limit of a Constant`,
    content: `
For any constant $c$:`,
  contentAfterRule1: `
A constant function $f(x) = c$ outputs the same value regardless of input. As $x$ approaches $a$, the output remains $c$. The limit is simply $c$.

This rule seems trivial but serves as a foundation. Combined with other rules, it handles constant terms in any expression.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj3: {
    title: `Limit of the Identity Function`,
    content: `
For the identity function $f(x) = x$:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

As $x$ approaches $a$, the value of $x$ approaches $a$. This tautology provides the base case for handling any polynomial: every polynomial is built from constants and powers of $x$, and this rule handles the linear term.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj4: {
    title: `Sum and Difference Rules`,
    content: `
If $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$, then:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

The limit of a sum is the sum of the limits. The limit of a difference is the difference of the limits.

@academic[pitfall,aside:true,width:35%:Cancelling infinity minus infinity to 0
Splitting $\\lim_{x \\to \\infty} (\\sqrt{x^2 + x} - x)$ into $\\infty - \\infty$ and calling it $0$ uses the rule on parts with no finite limit. Rewriting it as $\\frac{x}{\\sqrt{x^2 + x} + x}$ gives the limit $\\frac{1}{2}$.
[Read more](!#pitfall-cancelling-infinity-minus-infinity-to-0)]@

Both component limits must exist. If either fails to exist, these rules do not apply. The indeterminate form $\\infty - \\infty$ illustrates what can go wrong: two quantities both growing without bound may have a difference that converges, diverges, or oscillates.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj5: {
    title: `Constant Multiple Rule`,
    content: `
If $\\lim_{x \\to a} f(x) = L$ and $c$ is a constant:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

Constants factor out of limits. This is a special case of the product rule where one factor is constant, but it appears frequently enough to state separately.

Scaling a function by a constant scales its limit by the same constant.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj6: {
    title: `Product Rule`,
    content: `
If $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$, then:`,
  contentAfterRule5: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

The limit of a product is the product of the limits. This extends to any finite number of factors: if each factor has a limit, the product's limit equals the product of those limits.

@academic[pitfall,aside:true,width:35%:Treating zero times infinity as zero
Writing $\\lim_{x \\to 0^+} \\sin x \\cdot \\frac{1}{x} = 0$ because $\\sin x \\to 0$ ignores that $\\frac{1}{x} \\to \\infty$. The product is $\\frac{\\sin x}{x}$, and its limit is $1$.
[Read more](!#pitfall-treating-zero-times-infinity-as-zero)]@

The indeterminate form $0 \\cdot \\infty$ shows the rule's limitation. When one factor approaches $0$ while the other grows without bound, the product's behavior depends on the relative rates—it might approach $0$, $\\infty$, or any finite value.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj7: {
    title: `Quotient Rule`,
    content: `
If $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$ with $M \\neq 0$, then:`,
  contentAfterRule6: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

The limit of a quotient is the quotient of the limits, provided the denominator's limit is nonzero.

When $M = 0$, the rule fails. If $L \\neq 0$ and $M = 0$, the limit is never finite: it is infinite or does not exist (analyze the sign to determine $+\\infty$ or $-\\infty$; for $1/x$ at $0$ the one-sided limits have opposite signs, so the limit does not exist). If both $L = 0$ and $M = 0$, you have the indeterminate form $0/0$, requiring [further techniques](!/calculus/limits/evaluating).
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj8: {
    title: `Power Rule`,
    content: `
If $\\lim_{x \\to a} f(x) = L$ and $n$ is a positive integer:`,
  contentAfterRule7: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

Repeated application of the product rule yields this result. The limit of a power is the power of the limit.

For rational exponents:`,
  contentAfterRule7AfterRule9: `
provided that, with $m/n$ in lowest terms, $L$ is any real number when $n$ is odd and $L \\geq 0$ when $n$ is even (and $L \\neq 0$ if $m/n < 0$). Root functions require care with domain restrictions.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj9: {
    title: `Root Rule`,
    content: `
If $\\lim_{x \\to a} f(x) = L$ and the $n$-th root exists:`,
  contentAfterRule8: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

For odd $n$, this holds for all real $L$. For even $n$, the rule requires $L \\geq 0$ and $f(x) \\geq 0$ near $a$.

This is the power rule with exponent $1/n$. The limit of a root is the root of the limit, provided the root is defined.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj10: {
    title: `Absolute Value Rule`,
    content: `
If $\\lim_{x \\to a} f(x) = L$, then:`,
  contentAfterRule10: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

The limit of an absolute value is the absolute value of the limit.

The converse does not hold: $\\lim_{x \\to a} |f(x)|$ may exist even when $\\lim_{x \\to a} f(x)$ does not. For example, $|(-1)^n|$ equals $1$ for all $n$, but $(-1)^n$ has no limit as $n \\to \\infty$.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj11: {
    title: `Limits of Polynomials`,
    content: `
For any polynomial $p(x) = a_n x^n + a_{n-1} x^{n-1} + \\cdots + a_1 x + a_0$:`,
  contentAfterRule11: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

Direct substitution always works for polynomials. This follows from applying the sum, constant multiple, and power rules to each term.

Polynomials are [continuous](!/calculus/limits/continuity) everywhere, so the limit at any point equals the function value at that point.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj12: {
    title: `Limits of Rational Functions`,
    content: `
For a rational function $r(x) = \\dfrac{p(x)}{q(x)}$ where $p$ and $q$ are polynomials:`,
  contentAfterRule12: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

When the denominator is nonzero at $a$, substitute directly. When $q(a) = 0$, the quotient rule fails and [other techniques](!/calculus/limits/evaluating) are needed.

If $q(a) = 0$ but $p(a) \\neq 0$, the one-sided limits are infinite ($\\pm\\infty$); the two-sided limit is $\\pm\\infty$ only if both sides agree, otherwise it does not exist. If both $p(a) = 0$ and $q(a) = 0$, factor and cancel the common root before substituting.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj13: {
    title: `Composition Rule`,
    content: `
If $\\lim_{x \\to a} g(x) = L$ and $f$ is [continuous](!/calculus/limits/continuity) at $L$, then:`,
  contentAfterRule13: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Moving the limit inside a discontinuous function
Passing the limit into the floor function gives $\\lim_{x \\to 0} \\lfloor 1 - x^2 \\rfloor = \\lfloor 1 \\rfloor = 1$, but $\\lfloor u \\rfloor$ jumps at $u = 1$. Near $0$, $1 - x^2$ is just below $1$, so every value is $0$ and the limit is $0$.
[Read more](!#pitfall-moving-the-limit-inside-a-discontinuous-function)]@

The limit passes through continuous functions. You first find the limit of the inner function, then apply the outer function to that limit.

Continuity of $f$ at $L$ is essential. Without it, the behavior of $f$ near $L$ might not match $f(L)$, and the rule fails.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj14: {
    title: `The Squeeze Theorem`,
    content: ``,
  contentAfterRule14: `
@academic[formulas_link:Browse all limit formulas
/calculus/formulas]@


The function $f$ is trapped between two functions that converge to the same limit. It has nowhere to go but $L$.

This theorem proves the [special limit](!/calculus/limits/special) $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$ through a geometric argument that bounds $\\dfrac{\\sin x}{x}$ between $\\cos x$ and $1$ near zero.

The same idea pins down numbers as well as functions. A quantity that cannot be computed directly is caught between a lower estimate and an upper estimate that can be computed, and both estimates are refined until they agree to as many digits as needed.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj15: {
    title: `When Rules Fail`,
    content: `
Every rule requires component limits to exist. When they don't, the rule cannot be applied directly.


A failed condition only silences the rule. The rule then gives no value for the limit of the combination, but it does not rule out that such a limit exists either. The combination has to be examined on its own terms, as a single expression rather than as a sum or product of parts.

Indeterminate forms signal this breakdown:

- $\\frac{0}{0}$ — quotient rule fails
- $\\frac{\\infty}{\\infty}$ — quotient rule fails
- $0 \\cdot \\infty$ — product rule fails
- $\\infty - \\infty$ — difference rule fails
- $0^0$, $1^\\infty$, $\\infty^0$ — power rule fails

These forms require transformation before rules apply. Factor and cancel, rationalize, rewrite in equivalent forms—the goal is to eliminate the indeterminate form so that limit rules can finish the computation.

The [evaluating limits](!/calculus/limits/evaluating) page covers techniques for resolving these cases.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj16: {
    title: `Summary: Master Reference of Limit Rules`,
    content: `This summary gathers the thirteen limit rules of the page, one per row, in the order the page states them. Each row gives the name of the rule with a line on what the limit becomes and a link to its section, the rule itself, and the conditions under which it holds.

The rules fall into three families: the basic facts for a constant and for the identity function, the algebraic rules for sums, differences, multiples, products, quotients, powers, roots and absolute values, with their results for polynomials and rational functions, and the advanced rules, composition and the Squeeze Theorem. The conditions, not the formulas, separate a correct use from a misuse that gives a wrong answer.`,
    formulaSheetAfter: `Read the conditions before the formula. Every component limit must exist, a denominator limit must not be zero, and an even root needs a limit that is not negative. When a condition fails, rewrite the expression first and apply the rules only afterwards.`,
    before: ``,
    after: ``,
    link: ``
  },
  obj17: {
    title: `Common Pitfalls`,
    content: `Three mistakes cause most wrong answers when the limit rules are applied: each one uses a rule whose condition does not hold. Each is marked where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip applies a limit law where it does not hold. $\\infty - \\infty$ and $0 \\cdot \\infty$ are indeterminate, so the expression is rewritten first, and a limit moves inside a function only where that function is continuous. Evaluating at a large or a small input, or watching how the inner function approaches its limit, catches each slip.`,
    link: ``
  }
};

const introContent = {
  id: `intro`,
  title: `Breaking Limits Into Pieces`,
  content: `
Computing limits directly from definitions—chasing epsilons and deltas—is rigorous but impractical for everyday calculation. The power of limit rules lies in decomposition: break a complicated expression into simpler parts, find the limit of each part, then reassemble.

These rules reflect the algebraic structure of limits. The limit of a sum is the sum of the limits. The limit of a product is the product of the limits. Such properties hold because limits preserve algebraic operations, provided the component limits exist.

That final condition is crucial. Every rule listed here requires the individual limits to exist before the rule applies. When a limit yields an indeterminate form, the rules do not directly help—algebraic manipulation must come first.
`
};



// FAQ pass: cut all fifteen. This is a rule-reference page and every question
// mapped 1:1 to a rule-named h2 that states the answer in its first line.
// Invented three from the caveats buried in closing paragraphs — the
// conditions under which each rule stops working, which no heading mentions.
// FAQ pass 2026-10-31: kept all three. Added the sum of two missing limits
// (fact box under "When Rules Fail") and the converse of the absolute value
// rule (closing paragraph of "Absolute Value Rule"), neither asked by a heading.
const faqQuestions = {
  obj1: {
    question: "What happens if the limit of the denominator is zero?",
    answer: "The quotient rule no longer applies, and two cases split apart. If the numerator approaches a nonzero value while the denominator approaches zero, the quotient grows without bound — check the sign from each side to decide between +∞ and −∞. If both approach zero, the result is the indeterminate form 0/0, which carries no information until the expression is rewritten. See [evaluating limits](!/calculus/limits/evaluating).",
    sectionId: "7"
  },
  obj2: {
    question: "Why does the composition rule require continuity?",
    answer: "Because the rule moves the limit inside the outer function, and that step is only valid when the behavior of f near L matches f(L) — which is exactly what continuity at L guarantees. Without it, g(x) can approach L while f(g(x)) approaches something other than f(L). A hole or jump in f at L breaks the substitution even though the inner limit exists.",
    sectionId: "13"
  },
  obj3: {
    question: "When should you use the Squeeze Theorem?",
    answer: "Use it when a limit resists direct evaluation but the function can be trapped between two simpler ones sharing the same limit. If g(x) ≤ f(x) ≤ h(x) near a, and both g and h approach L, then f has nowhere to go but L. The classic application proves the [special limit](!/calculus/limits/special) sin(x)/x → 1 by bounding it between cos x and 1.",
    sectionId: "14"
  },
  obj4: {
    question: "Can the sum of two functions have a limit when neither function does?",
    answer: "Yes. Neither $\\lfloor x \\rfloor$ nor $\\lfloor -x \\rfloor$ has a limit at $0$, since both jump there, yet their sum equals $-1$ for every non-integer $x$, so the sum tends to $-1$. The sum rule simply gives no verdict when its parts have no limits. One missing limit cannot be rescued this way: if $f$ and $f + g$ both have limits, so does $g = (f + g) - f$.",
    sectionId: "15"
  },
  obj5: {
    question: "If |f(x)| has a limit, does f(x) have one too?",
    answer: "Not in general. The rule runs one way: a limit of $f$ gives a limit of $|f|$, but not the reverse. For $\\frac{|x|}{x}$ at $0$, the absolute value is $1$ on both sides, while the function itself is $-1$ on the left and $1$ on the right, so it has no limit. The one exception is the limit $0$: if $|f(x)| \\to 0$, then $f(x) \\to 0$, because $-|f(x)| \\leq f(x) \\leq |f(x)|$.",
    sectionId: "10"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Limit Rules",
    "description": "Complete guide to limit laws: sum, difference, product, quotient, power, and root rules. Plus polynomial limits, rational function limits, composition rule, and the Squeeze Theorem.",
    "url": "https://www.learnmathclass.com/calculus/limits/rules",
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
      "name": "Limit Rules"
    },
    "teaches": [
      "Basic limit laws (constant, identity, sum, difference)",
      "Product, quotient, and constant multiple rules",
      "Power and root rules for limits",
      "Limits of polynomials and rational functions",
      "Composition rule and Squeeze Theorem",
      "When limit rules fail: indeterminate forms",
      "Master reference of all limit rules"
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
        "name": "Limit Rules",
        "item": "https://www.learnmathclass.com/calculus/limits/rules"
      }
    ]
  }
}


  const sqF = (x) => (x === 0 ? 0 : x * x * Math.sin(1 / x));
  const sqEdges = Array.from({ length: 61 }, (_, i) => Math.sign(i - 30) * Math.pow(Math.abs(i - 30) / 30, 2) * 0.35);
  const sqPieces = sqEdges.slice(0, -1).map((a, i) => ({ fn: sqF, from: a, to: sqEdges[i + 1], ends: [null, null], color: 'f' }));
  const fpSqueeze = { kind: 'pieces', svgTitle: 'x^2 sin(1/x) oscillates between -x^2 and x^2; both bounds go to 0 at 0, so the squeezed function does too', xRange: [-0.35, 0.35], yRange: [-0.13, 0.13],
    pieces: [
      { fn: (x) => x * x, from: -0.35, to: 0.35, ends: [null, null], color: 'r', label: { text: 'h(x) = x²', x: -0.335, y: 0.105, pos: 'e' } },
      { fn: (x) => -x * x, from: -0.35, to: 0.35, ends: [null, null], color: 'g', label: { text: 'g(x) = −x²', x: -0.335, y: -0.115, pos: 'e' } },
      ...sqPieces,
    ],
    points: [{ x: 0, y: 0 }],
    notes: [{ x: 0.03, y: 0.115, text: 'f(x) = x² sin(1/x)', pos: 'e', color: 'f' }, { x: 0.03, y: -0.11, text: 'trapped: f → 0 as x → 0', pos: 'e', color: 'r' }],
    caption: 'The bounds close in on 0, and the trapped function has to follow' };
  const conceptIntroFigures = {
    buildTable: ciBuildTable,
  };

  const demoUnits = {
    squeeze: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSqueeze),
      caption: 'The squeeze theorem in action',
      text: 'f(x) = x&#178; sin(1/x) oscillates faster and faster as x approaches 0, so no limit rule can be applied to sin(1/x) directly. But sin(1/x) always lies between &#8722;1 and 1, so the graph of f is trapped between g(x) = &#8722;x&#178; and h(x) = x&#178;. Both bounds go to 0 at x = 0, the band pinches shut, and the trapped function has no choice: its limit at 0 is 0 as well.',
    }),
  };

  const quotientRuleCases = {
    prefaceTitle: 'When the quotient rule applies',
    preface: 'The limit of a quotient is the quotient of the limits, provided the denominator\'s limit is nonzero. When it is zero the rule fails, and the numerator\'s limit decides what happens instead.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Check $M$ first. Only when $M = 0$ does $L$ matter: a nonzero $L$ means the quotient grows without bound, and $L = 0$ leaves the indeterminate form $0/0$.',
    parent: {
      kicker: 'Quotient rule',
      formula: '$\\lim_{x \\to a} \\dfrac{f(x)}{g(x)}$',
      splitBy: 'the limits $L$ of $f$ and $M$ of $g$',
      desc: '$L = \\lim_{x \\to a} f(x)$ and $M = \\lim_{x \\to a} g(x)$',
    },
    cases: [
      {
        id: 'nonzero', condition: '$M \\neq 0$',
        count: { n: '✓' },
        headline: 'The rule applies',
        desc: 'the limit of the quotient is the quotient of the limits',
        formula: '$\\dfrac{L}{M}$',
      },
      {
        id: 'infinite', condition: '$M = 0,\\ L \\neq 0$',
        count: { n: '∞' },
        headline: 'Typically infinite',
        desc: 'analyze the sign from each side to decide between $+\\infty$ and $-\\infty$',
      },
      {
        id: 'indeterminate', condition: '$M = 0,\\ L = 0$',
        count: { n: '?' },
        headline: 'Indeterminate form $0/0$',
        desc: 'carries no information until the expression is rewritten; see [further techniques](!/calculus/limits/evaluating)',
      },
    ],
  };
  // TheoremCard data (squeeze-theorem-card); every fact is from the section text
  const squeezeCard = {
    header: { kicker: 'Limits', title: 'The Squeeze Theorem', lede: 'Click a hypothesis to see what it does.' },
    theorem: {
      hypotheses: [
        { text: '$g(x) \\leq f(x) \\leq h(x)$ for all $x$ near $a$', job: 'Traps $f$ between two functions; the point $a$ itself may be left out.' },
        { text: '$\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$', job: 'Both bounds converge to the same limit.' },
      ],
      conclusion: '$\\lim_{x \\to a} f(x) = L$',
      meaning: 'The function has nowhere to go but $L$.',
    },
  };


  // MistakeFix batch 15, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'cancelling-infinity-minus-infinity-to-0', name: `Cancelling infinity minus infinity to 0`, errorAt: 0,
        what: `A difference of two parts that both grow without bound is split with the difference rule, and $\\infty - \\infty$ is then cancelled to $0$ as if $\\infty$ were a number.`,
        wrong: [`$\\lim_{x \\to \\infty} (\\sqrt{x^2 + x} - x) = \\lim_{x \\to \\infty} \\sqrt{x^2 + x} - \\lim_{x \\to \\infty} x = \\infty - \\infty = 0$.`],
        right: [`Neither part has a finite limit, so the difference rule does not apply. Multiply and divide by $\\sqrt{x^2 + x} + x$: for $x > 0$, $\\sqrt{x^2 + x} - x = \\dfrac{(x^2 + x) - x^2}{\\sqrt{x^2 + x} + x} = \\dfrac{x}{\\sqrt{x^2 + x} + x} = \\dfrac{1}{\\sqrt{1 + \\frac{1}{x}} + 1}$, and the limit is $\\dfrac{1}{1 + 1} = \\dfrac{1}{2}$.`],
        why: `The difference rule is so natural that it is used before its condition is checked, and a number minus itself is $0$. But two quantities can both grow without bound while the gap between them settles, grows, or shrinks.`,
        check: `Evaluate at a large $x$. At $x = 100$, $\\sqrt{10100} - 100 \\approx 0.4988$; at $x = 10000$ the difference is about $0.49999$, closing in on $0.5$ and not on $0$.` },
      { id: 'treating-zero-times-infinity-as-zero', name: `Treating zero times infinity as zero`, errorAt: 0,
        what: `One factor of a product tends to $0$, and the product is declared to tend to $0$ without a look at the other factor. When the other factor grows without bound, the product rule does not apply.`,
        wrong: [`$\\lim_{x \\to 0^+} \\sin x = 0$, so $\\lim_{x \\to 0^+} \\sin x \\cdot \\dfrac{1}{x} = 0 \\cdot \\lim_{x \\to 0^+} \\dfrac{1}{x} = 0$.`],
        right: [`$\\dfrac{1}{x} \\to \\infty$ as $x \\to 0^+$, so the form is $0 \\cdot \\infty$ and the product rule says nothing. Combine the factors: $\\sin x \\cdot \\dfrac{1}{x} = \\dfrac{\\sin x}{x}$, and the [special limit](!/calculus/limits/special) $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$ gives the limit $1$.`],
        why: `Zero times any number is zero, and $\\infty$ is handled like one more number. The factor that tends to $0$ and the factor that grows without bound pull in opposite directions, and their rates decide the result.`,
        check: `Evaluate at a small positive $x$. At $x = 0.1$, $\\dfrac{\\sin 0.1}{0.1} \\approx 0.9983$, close to $1$ and far from $0$.` },
      { id: 'moving-the-limit-inside-a-discontinuous-function', name: `Moving the limit inside a discontinuous function`, errorAt: 0,
        what: `The composition rule is used without checking that the outer function is continuous at the limit of the inner one. The limit is moved inside, and the outer function is simply evaluated at that limit.`,
        wrong: [`$\\lim_{x \\to 0} (1 - x^2) = 1$, so $\\lim_{x \\to 0} \\lfloor 1 - x^2 \\rfloor = \\lfloor 1 \\rfloor = 1$.`],
        right: [`The floor function $\\lfloor u \\rfloor$ jumps from $0$ to $1$ at $u = 1$, so it is not continuous there and the composition rule does not apply. For $0 < |x| < 1$, $0 < 1 - x^2 < 1$, so $\\lfloor 1 - x^2 \\rfloor = 0$. The function equals $0$ for every $x$ near $0$ other than $0$ itself, and the limit is $0$.`],
        why: `For the functions met most often, such as polynomials, roots, exponentials, sine and cosine, moving the limit inside always works, so the continuity check is skipped.`,
        check: `Look at how the inner function approaches its limit. Here $1 - x^2$ approaches $1$ from below only, and $\\lfloor u \\rfloor = 0$ for every $u$ just below $1$. At $x = 0.1$, $\\lfloor 0.99 \\rfloor = 0$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Rule', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'cond', label: 'Conditions' },
    ],
    rows: [
      { name: 'Constant', formula: '$\\displaystyle \\lim_{x \\to a} c = c$', cond: 'always, no conditions',
        sub: 'A constant function has the same value everywhere, so its limit at any point is that value; see [the limit of a constant](!#2).' },
      { name: 'Identity', formula: '$\\displaystyle \\lim_{x \\to a} x = a$', cond: 'always, no conditions',
        sub: 'As $x$ approaches $a$, the output $x$ approaches $a$ too, as [the identity function](!#3) shows.' },
      { name: 'Sum / Difference', formula: '$\\displaystyle \\lim_{x \\to a} [f(x) \\pm g(x)] = \\lim_{x \\to a} f(x) \\pm \\lim_{x \\to a} g(x)$', cond: 'both component limits exist',
        sub: 'With limits $L$ and $M$, the sum or difference tends to $L \\pm M$; [the sum and difference rules](!#4) show how $\\infty - \\infty$ breaks this.' },
      { name: 'Constant multiple', formula: '$\\displaystyle \\lim_{x \\to a} [c \\cdot f(x)] = c \\cdot \\lim_{x \\to a} f(x)$', cond: 'the limit of $f$ exists; $c$ any real constant',
        sub: 'A constant factors out, so the limit is $c \\cdot L$, from [the constant multiple rule](!#5).' },
      { name: 'Product', formula: '$\\displaystyle \\lim_{x \\to a} [f(x) \\cdot g(x)] = \\lim_{x \\to a} f(x) \\cdot \\lim_{x \\to a} g(x)$', cond: 'both component limits exist',
        sub: 'The product tends to $L \\cdot M$, for any finite number of factors; [the product rule](!#6) shows how $0 \\cdot \\infty$ escapes it.' },
      { name: 'Quotient', formula: '$\\displaystyle \\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{\\lim_{x \\to a} f(x)}{\\lim_{x \\to a} g(x)}$', cond: 'both component limits exist and $M \\neq 0$',
        sub: 'The quotient tends to $L / M$; when $M = 0$ the rule fails, as [the quotient rule](!#7) explains.' },
      { name: 'Power', formula: '$\\displaystyle \\lim_{x \\to a} [f(x)]^n = \\left[\\lim_{x \\to a} f(x)\\right]^n$', cond: '$n$ a positive integer; for a rational exponent $m/n$ in lowest terms, any real $L$ when $n$ is odd and $L \\geq 0$ when $n$ is even ($L \\neq 0$ if $m/n < 0$)',
        sub: 'The power tends to $L^n$, and for rational exponents $\\lim_{x \\to a} [f(x)]^{m/n} = L^{m/n}$, from [the power rule](!#8).' },
      { name: 'Root', formula: '$\\displaystyle \\lim_{x \\to a} \\sqrt[n]{f(x)} = \\sqrt[n]{\\lim_{x \\to a} f(x)}$', cond: 'odd $n$: all $L$; even $n$: $L \\geq 0$ and $f(x) \\geq 0$ near $a$',
        sub: 'The root tends to $\\sqrt[n]{L}$; it is the power rule with exponent $1/n$, as [the root rule](!#9) notes.' },
      { name: 'Absolute value', formula: '$\\displaystyle \\lim_{x \\to a} |f(x)| = \\left|\\lim_{x \\to a} f(x)\\right|$', cond: 'the limit of $f$ exists (the converse does not hold)',
        sub: 'The limit of $|f(x)|$ is $|L|$; [the absolute value rule](!#10) shows $|f(x)|$ can have a limit when $f(x)$ has none.' },
      { name: 'Polynomial', formula: '$\\displaystyle \\lim_{x \\to a} p(x) = p(a)$', cond: 'any polynomial $p$, at any point $a$',
        sub: 'Direct substitution always works, because the sum, constant multiple and power rules apply term by term; see [limits of polynomials](!#11).' },
      { name: 'Rational function', formula: '$\\displaystyle \\lim_{x \\to a} \\frac{p(x)}{q(x)} = \\frac{p(a)}{q(a)}$', cond: '$p$ and $q$ polynomials with $q(a) \\neq 0$',
        sub: 'Substitute directly when the denominator is nonzero at $a$; [limits of rational functions](!#12) covers what to do when $q(a) = 0$.' },
      { name: 'Composition', formula: '$\\displaystyle \\lim_{x \\to a} f(g(x)) = f\\left(\\lim_{x \\to a} g(x)\\right)$', cond: '$\\lim_{x \\to a} g(x) = L$ and $f$ is continuous at $L$',
        sub: 'The limit passes through the outer function and gives $f(L)$, as [the composition rule](!#13) explains.' },
      { name: 'Squeeze Theorem', formula: '$\\displaystyle \\lim_{x \\to a} f(x) = L$', cond: '$g(x) \\leq f(x) \\leq h(x)$ near $a$, with $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$',
        sub: 'A function trapped between two functions with the same limit has nowhere to go but $L$; [the Squeeze Theorem](!#14) uses this for the sine limit at zero.' },
    ],
  };

  return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
      squeezeCard,
    sectionsContent,
    quotientRuleCases,
    introContent,
    obj12Table,
    obj15Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Limit Rules: Laws & Theorems | Learn Math Class",
      description: "Complete guide to limit laws: sum, difference, product, quotient, power, and root rules. Plus polynomial limits, rational function limits, composition rule, and the Squeeze Theorem.",
      keywords: keyWords.join(", "),
      url: "/calculus/limits/rules",
      name: "Limit Rules"
    },
  }
}
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function RulesPage({ pageTheorems,  formulaSummaryData, pitfallData,squeezeCard, seoData, sectionsContent, introContent, quotientRuleCases, obj12Table, obj15Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Proving a limit straight from the definition is slow work, even for x² + 3x.`,
        content: [
          `Without rules, evaluating even simple limits would require returning to the definition each time. The definition asks whether $f(x)$ can be made arbitrarily close to $L$ by taking $x$ sufficiently close to $a$. Proving this directly for each new function is tedious.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Two basic limits and three rules give the limit of x² + 3x at 2 without touching the definition.`,
        content: [
          ciTable('buildTable'),
          `Only the two basic limits needed proof. Every later step combines limits already known.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The limit of a combination is the same combination of the limits.`,
        content: [
          `Limit rules provide shortcuts. Once you establish that basic limits exist—constants, the identity function, standard functions—you can combine them using algebraic rules to handle complex expressions.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Limit rules** say how the limit of a sum, difference, product, quotient, power or root is obtained from the limits of its parts, provided those limits exist.`,
        footer: `So $\\lim_{x \\to 2} (x^2 + 3x) = 4 + 6 = 10$, found with the product, constant multiple and sum rules.`,
      },
      {
        id: 'kind',
        lead: `The rules make limits behave like ordinary algebra.`,
        content: [
          `The rules also reveal structure. They show that limits behave like algebraic operations in many ways, which is why calculus meshes so naturally with algebra.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rules apply only when the limits of the parts exist, and a quotient also needs a nonzero limit below.`,
        content: [
          `At $x = 0$, $\\frac{1}{x}$ has no limit, yet $x \\cdot \\frac{1}{x} = 1$ has limit $1$; the product rule cannot be used there. Cases like this are collected in [when rules fail](!/calculus/limits/rules#15).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the basic limits, the sum, constant multiple, product, quotient, power, root and absolute value rules, polynomials and rational functions, composition, the squeeze theorem, when the rules fail, a summary and common pitfalls.`,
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
          <Theorem key={'thm-limit-of-constant'} id="limit-of-constant" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-limit-of-identity'} id="limit-of-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-limit-sum-difference'} id="limit-sum-difference" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-limit-constant-multiple'} id="limit-constant-multiple" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule4,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-limit-product'} id="limit-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule5,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-limit-quotient'} id="limit-quotient" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule6,
          <DiagramFrame
            key={'obj7-diagram'}
            id="limit-quotient-rule-cases"
            title="The quotient rule for limits: three outcomes"
            source="/calculus/limits/rules"
          >
            <CaseSplit data={quotientRuleCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-limit-power'} id="limit-power" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule7,
          <Theorem key={'thm-limit-rational-power'} id="limit-rational-power" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule7AfterRule9,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-limit-root'} id="limit-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule8,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-limit-absolute-value'} id="limit-absolute-value" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule10,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-limit-polynomial'} id="limit-polynomial" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule11,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <Theorem key={'thm-limit-rational-function'} id="limit-rational-function" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj12.contentAfterRule12,
          <DiagramFrame
            key={'feature-matrix-rules-limits-rational-functions-matrix'}
            id="rules-limits-rational-functions-matrix"
            title="Limits of Rational Functions"
            source="/calculus/limits/rules"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <Theorem key={'thm-limit-composition'} id="limit-composition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj13.contentAfterRule13,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <Theorem key={'thm-squeeze-theorem'} id="squeeze-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule14,
          <div key={'unit-squeeze'} dangerouslySetInnerHTML={{ __html: demoUnits.squeeze }} />,
          `Without the factor x² the band would stay between −1 and 1 and the squeeze would fail.`,
          `@academic[punchline:A limit no rule can reach can still be forced: trap the function between two bounds that meet.]@`,
          <DiagramFrame
            key={'obj14-theorem'}
            id="squeeze-theorem-card"
            title="The Squeeze Theorem"
            source="/calculus/limits/rules"
            before={`Two hypotheses, one conclusion. The card shows the job each hypothesis does.`}
            after={`Trapped between two bounds that meet at $L$, the function has nowhere else to go.`}
          >
            <TheoremCard data={squeezeCard} variant="card" theme={theoremTheme} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use the squeeze theorem](!/calculus/limits/methods/squeeze-theorem) →@`,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <DiagramFrame
            key={'feature-matrix-rules-when-rules-fail-matrix'}
            id="rules-when-rules-fail-matrix"
            title="When Rules Fail"
            source="/calculus/limits/rules"
            related={false}
          >
            <FeatureMatrix data={fm_obj15Table} />
          </DiagramFrame>,
          `@academic[punchline:A limit rule applies only when its conditions hold; an indeterminate form means rewrite the expression first, then apply the rules.]@`,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'formula-summary'}
            id="limit-rule-formula-summary"
            title="Limit rules"
            source="/calculus/limits/rules"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.obj16.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
          <DiagramFrame
            key={'obj17-mistakes'}
            id="limit-law-pitfalls"
            title="Common pitfalls with the limit laws"
            source="/calculus/limits/rules"
            after={sectionsContent.obj17.after}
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
        title:`Limit Rules FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rules of Limits</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/limits/rules" />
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