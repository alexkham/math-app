import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import FormulaAnatomy from '@/app/components/infographics/FormulaAnatomy/FormulaAnatomy'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The rules for working with logarithms: the product, quotient and power rules and the change of base formula. The page shows how to expand and condense logarithmic expressions with them, and lists the common errors such as splitting the log of a sum.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">log(xy) = log x + log y</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">log(x/y) = log x &#8722; log y</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">log(x&#8319;) = n log x</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">log&#8336;x = ln x / ln a</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Expand and condense logarithms", href: "/algebra/methods/expand-condense-logarithms", desc: "Break one log into a sum of simple logs, or fold a sum back into one log.", level: "composite", here: "#5" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Solve an exponential equation with logarithms", href: "/algebra/methods/exponential-equations-logarithms", desc: "Isolate the power, take a log of both sides, bring the exponent down, solve.", level: "composite" },
      { skill: "Split the log of a product", href: "/algebra/methods#log-product-rule", desc: "A logarithm of a product, or two logs with the same base added: $\\log(xy)$, $\\ln 2 + \\ln 5$.", level: "atomic" },
      { skill: "Split the log of a quotient", href: "/algebra/methods#log-quotient-rule", desc: "A logarithm of a fraction, or two logs with the same base subtracted: $\\log\\frac{x}{y}$, $\\log_2 40 - \\log_2 5$.", level: "atomic" },
      { skill: "Bring an exponent out of a log", href: "/algebra/methods#log-power-rule", desc: "A power inside a logarithm, or a number multiplying a log: $\\log x^3$, $\\ln\\sqrt{x}$, $2\\log 5$.", level: "atomic" },
      { skill: "Change the base of a logarithm", href: "/algebra/methods#change-of-base", desc: "A log whose base your calculator does not have, or two logs with different bases in one problem: $\\log_2 10$, $\\log_5 x$.", level: "atomic" },
      { skill: "Solve a logarithmic equation", href: "/algebra/methods/logarithmic-equations", desc: "Condense to one log, convert to exponential form or equate arguments, then check the domain.", level: "composite" },
      { skill: "Solve exponential growth and decay problems", href: "/algebra/methods/exponential-growth-decay-problems", desc: "Populations, half-lives, depreciation: build the model, find the rate, solve for the time.", level: "applied" },
      { skill: "Solve compound interest problems", href: "/algebra/methods/compound-interest-problems", desc: "A = P(1 + r/n)^(nt) and A = Pe^(rt): find the amount, the principal, the time or the rate.", level: "applied" },
      { skill: "Evaluate a logarithm", href: "/algebra/methods/evaluate-logarithms", desc: "Ask \"which exponent?\", use the key values, or change the base for a calculator.", level: "composite" },
    ] },
    { title: "Derivative techniques", items: [
      { skill: "Use logarithmic differentiation", href: "/calculus/derivatives/techniques/logarithmic-differentiation", desc: "Variable exponents like $x^x$, or long products and quotients.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

// FeatureMatrix 2026-11-15: replaces the table derivationsTable (the four derivations side by side: setup, exponent law applied, read off as a logarithm); cells taken from the table.
const fm_derivationsTable = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  corner: 'Rule',
  features: [
    { id: 'c1', name: '1. Setup', type: 'text' },
    { id: 'c2', name: '2. Exponent law applied', type: 'text' },
    { id: 'c3', name: '3. Read off as a logarithm', type: 'text' },
  ],
  items: [
    { id: 'r1', name: 'Product', values: {
      c1: 'let $\\log_a(x) = m$, $\\log_a(y) = n$, so $x = a^m$, $y = a^n$',
      c2: '$a^m \\cdot a^n = a^{m+n}$',
      c3: '$\\log_a(xy) = m + n = \\log_a(x) + \\log_a(y)$' } },
    { id: 'r2', name: 'Quotient', values: {
      c1: 'same setup: $x = a^m$, $y = a^n$',
      c2: '$\\frac{a^m}{a^n} = a^{m-n}$',
      c3: '$\\log_a\\left(\\frac{x}{y}\\right) = m - n = \\log_a(x) - \\log_a(y)$' } },
    { id: 'r3', name: 'Power', values: {
      c1: 'let $\\log_a(x) = m$, so $x = a^m$',
      c2: '$(a^m)^n = a^{mn}$',
      c3: '$\\log_a(x^n) = mn = n \\cdot \\log_a(x)$' } },
    { id: 'r4', name: 'Change of base', values: {
      c1: 'let $\\log_a(x) = y$, so $a^y = x$',
      c2: 'take $\\log_b$ of both sides; apply the power rule',
      c3: '$y \\cdot \\log_b(a) = \\log_b(x)$, so $\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$' } },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/logarithms/rules')
const keyWords = [
  'logarithm rules',
  'log product rule',
  'log quotient rule',
  'log power rule',
  'change of base formula',
  'expanding logarithms',
  'condensing logarithms',
  'logarithm properties',
  'log rules algebra',
  'logarithmic expressions',
  'log of a product',
  'log of a quotient',
  'logarithm common errors',
  'logarithm exponent connection'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // After obj4 — aggregation: parallel derivations of all four rules
  const derivationsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Rule</th>
      <th style="${tableHeaders.aggregation}">Setup</th>
      <th style="${tableHeaders.aggregation}">Exponent law applied</th>
      <th style="${tableHeaders.aggregation}">Read off as a logarithm</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">let logₐ(x) = m, logₐ(y) = n, so x = aᵐ, y = aⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aᵐ · aⁿ = aᵐ⁺ⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(xy) = m + n = logₐ(x) + logₐ(y)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same setup: x = aᵐ, y = aⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aᵐ ⁄ aⁿ = aᵐ⁻ⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x⁄y) = m − n = logₐ(x) − logₐ(y)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">let logₐ(x) = m, so x = aᵐ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(aᵐ)ⁿ = aᵐⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(xⁿ) = mn = n · logₐ(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Change of base</td>
      <td style="padding: 12px 15px; color: #34495e;">let logₐ(x) = y, so aʸ = x</td>
      <td style="padding: 12px 15px; color: #34495e;">take log_b of both sides; apply the power rule</td>
      <td style="padding: 12px 15px; color: #34495e;">y · log_b(a) = log_b(x), so logₐ(x) = log_b(x) ⁄ log_b(a)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: the four rules in one place
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Rule</th>
      <th style="${tableHeaders.summary}">Identity</th>
      <th style="${tableHeaders.summary}">What it transforms</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x·y) = logₐ(x) + logₐ(y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplication inside ↔ addition outside</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₂(8·4) = 3 + 2 = 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x⁄y) = logₐ(x) − logₐ(y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">division inside ↔ subtraction outside</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₃(81⁄9) = 4 − 2 = 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(xⁿ) = n · logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponent inside ↔ coefficient outside</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₂(8³) = 3 · 3 = 9</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Change of base</td>
      <td style="padding: 12px 15px; color: #34495e;">logₐ(x) = log_b(x) ⁄ log_b(a)</td>
      <td style="padding: 12px 15px; color: #34495e;">rewrites a logarithm in any new base b</td>
      <td style="padding: 12px 15px; color: #34495e;">log₂(7) = log(7)⁄log(2) ≈ 2.807</td>
    </tr>
  </tbody>
</table>
`


// const sectionsContent = {
  
// obj0: {
//   title: `Key Terms`,
//   content: `
// ## The Rules
 
// - [Product Rule (Logarithms)](!/algebra/definitions#product_rule_(logarithms)) — $\\log_a(xy) = \\log_a(x) + \\log_a(y)$
// - [Quotient Rule (Logarithms)](!/algebra/definitions#quotient_rule_(logarithms)) — $\\log_a(x/y) = \\log_a(x) - \\log_a(y)$
// - [Power Rule (Logarithms)](!/algebra/definitions#power_rule_(logarithms)) — $\\log_a(x^n) = n \\cdot \\log_a(x)$
// - [Change of Base Formula](!/algebra/definitions#change_of_base_formula) — $\\log_a(x) = \\log_b(x) / \\log_b(a)$
 
// ## Supporting Concepts
 
// - [Logarithm](!/algebra/definitions#logarithm) — each rule derives from an exponent law inverted through the definition
// - [Common Logarithm](!/algebra/definitions#common_logarithm) — typical target base for change of base
// - [Natural Logarithm](!/algebra/definitions#natural_logarithm) — alternative target base

// ## Formulas Used on This Page

// - [Product Rule (Logarithms)](!/algebra/formulas#product_rule_logarithms) — $\\log_a(xy) = \\log_a(x) + \\log_a(y)$
// - [Quotient Rule (Logarithms)](!/algebra/formulas#quotient_rule_logarithms) — $\\log_a\\left(\\frac{x}{y}\\right) = \\log_a(x) - \\log_a(y)$
// - [Power Rule (Logarithms)](!/algebra/formulas#power_rule_logarithms) — $\\log_a(x^n) = n \\cdot \\log_a(x)$
// - [Change of Base Formula](!/algebra/formulas#change_of_base_formula) — $\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$

// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },
 
//   obj1: {
//     title: `The Product Rule`,
//     content: `The logarithm of a product equals the sum of the logarithms:

// $$\\log_a(xy) = \\log_a(x) + \\log_a(y)$$

// Multiplication inside the argument becomes addition outside.

// Derivation: Let $\\log_a(x) = m$ and $\\log_a(y) = n$. Then $x = a^m$ and $y = a^n$. The product $xy = a^m \\cdot a^n = a^{m+n}$. Taking the logarithm: $\\log_a(xy) = m + n = \\log_a(x) + \\log_a(y)$.

// Example: $\\log_2(8 \\cdot 4) = \\log_2(8) + \\log_2(4) = 3 + 2 = 5$. Verification: $8 \\cdot 4 = 32 = 2^5$.

// The rule extends to any number of factors:
// $$\\log_a(xyz) = \\log_a(x) + \\log_a(y) + \\log_a(z)$$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `The Quotient Rule`,
//     content: `The logarithm of a quotient equals the difference of the logarithms:

// $$\\log_a\\left(\\frac{x}{y}\\right) = \\log_a(x) - \\log_a(y)$$

// Division inside the argument becomes subtraction outside.

// Derivation: Let $\\log_a(x) = m$ and $\\log_a(y) = n$. Then $x = a^m$ and $y = a^n$. The quotient $\\frac{x}{y} = \\frac{a^m}{a^n} = a^{m-n}$. Taking the logarithm: $\\log_a(x/y) = m - n = \\log_a(x) - \\log_a(y)$.

// Example: $\\log_3(81/9) = \\log_3(81) - \\log_3(9) = 4 - 2 = 2$. Verification: $81/9 = 9 = 3^2$.

// The quotient rule also yields: $\\log_a(1/x) = \\log_a(1) - \\log_a(x) = 0 - \\log_a(x) = -\\log_a(x)$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `The Power Rule`,
//     content: `The logarithm of a power equals the exponent times the logarithm:

// $$\\log_a(x^n) = n \\cdot \\log_a(x)$$

// Exponents inside the argument become coefficients outside.

// Derivation: Let $\\log_a(x) = m$, so $x = a^m$. Then $x^n = (a^m)^n = a^{mn}$. Taking the logarithm: $\\log_a(x^n) = mn = n \\cdot \\log_a(x)$.

// Example: $\\log_2(8^4) = 4 \\cdot \\log_2(8) = 4 \\cdot 3 = 12$. Verification: $8^4 = 4096 = 2^{12}$.

// The rule holds for any real exponent $n$, including fractions and negatives:
// $$\\log_a(\\sqrt{x}) = \\log_a(x^{1/2}) = \\frac{1}{2}\\log_a(x)$$
// $$\\log_a(x^{-3}) = -3\\log_a(x)$$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `The Change of Base Formula`,
//     content: `A logarithm in one base can be expressed using logarithms in any other base:

// $$\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$$

// This formula converts logarithms to a convenient base — typically $10$ or $e$ for calculator computation.

// Derivation: Let $\\log_a(x) = y$, so $a^y = x$. Taking $\\log_b$ of both sides: $\\log_b(a^y) = \\log_b(x)$. By the power rule: $y \\cdot \\log_b(a) = \\log_b(x)$. Solving for $y$: $y = \\frac{\\log_b(x)}{\\log_b(a)}$.

// Common applications:
// $$\\log_2(10) = \\frac{\\log(10)}{\\log(2)} = \\frac{1}{0.301} \\approx 3.322$$
// $$\\log_5(7) = \\frac{\\ln(7)}{\\ln(5)} = \\frac{1.946}{1.609} \\approx 1.209$$

// A useful special case: $\\log_a(b) = \\frac{1}{\\log_b(a)}$. The logarithms are reciprocals when arguments and bases swap.

// The four rules above all follow the same shape: name the logarithms, convert to exponential form, apply the matching exponent law, then read the result back as a logarithm. The table below sets the four derivations side by side so the shared pattern is visible at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Expanding Logarithmic Expressions`,
//     content: `A single logarithm with a compound argument can be written as a sum or difference of simpler logarithms, with exponents pulled out as coefficients. The product rule splits multiplication, the quotient rule splits division, and the power rule extracts exponents.

// Example: Expand $\\log_2\\left(\\frac{x^3 y}{z^2}\\right)$.

// $$\\log_2\\left(\\frac{x^3 y}{z^2}\\right) = \\log_2(x^3 y) - \\log_2(z^2)$$
// $$= \\log_2(x^3) + \\log_2(y) - \\log_2(z^2)$$
// $$= 3\\log_2(x) + \\log_2(y) - 2\\log_2(z)$$

// Example: Expand $\\ln\\left(\\sqrt{\\frac{a}{b^3}}\\right)$.

// $$\\ln\\left(\\sqrt{\\frac{a}{b^3}}\\right) = \\ln\\left(\\frac{a}{b^3}\\right)^{1/2} = \\frac{1}{2}\\ln\\left(\\frac{a}{b^3}\\right)$$
// $$= \\frac{1}{2}\\left(\\ln(a) - \\ln(b^3)\\right) = \\frac{1}{2}\\ln(a) - \\frac{3}{2}\\ln(b)$$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Condensing Logarithmic Expressions`,
//     content: `Multiple logarithms can be combined into a single logarithm by reversing the expansion process. Coefficients become exponents through the power rule, sums become products through the product rule, and differences become quotients through the quotient rule.

// Example: Condense $2\\log(x) + \\log(y) - 3\\log(z)$.

// $$2\\log(x) + \\log(y) - 3\\log(z) = \\log(x^2) + \\log(y) - \\log(z^3)$$
// $$= \\log(x^2 y) - \\log(z^3) = \\log\\left(\\frac{x^2 y}{z^3}\\right)$$

// Example: Condense $\\frac{1}{2}\\ln(a+1) - \\ln(b) - \\ln(c)$.

// $$\\frac{1}{2}\\ln(a+1) - \\ln(b) - \\ln(c) = \\ln(a+1)^{1/2} - \\ln(b) - \\ln(c)$$
// $$= \\ln\\sqrt{a+1} - \\ln(bc) = \\ln\\left(\\frac{\\sqrt{a+1}}{bc}\\right)$$

// Condensing is essential for solving [equations](!/algebra/logarithms/equations) where multiple logarithms must combine before applying the one-to-one [property](!/algebra/logarithms/properties).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Common Errors`,
//     content: `Several incorrect "rules" persistently appear. None of the following equalities hold:

// $$\\log_a(x + y) \\neq \\log_a(x) + \\log_a(y)$$

// The logarithm of a sum does not split. There is no simplification for $\\log_a(x + y)$.

// $$\\log_a(x - y) \\neq \\log_a(x) - \\log_a(y)$$

// The logarithm of a difference does not split either.

// $$\\log_a(x) \\cdot \\log_a(y) \\neq \\log_a(xy)$$

// Multiplying logarithms is not the same as the logarithm of a product.

// $$\\frac{\\log_a(x)}{\\log_a(y)} \\neq \\log_a\\left(\\frac{x}{y}\\right)$$

// Dividing logarithms is not the same as the logarithm of a quotient. However, note that $\\frac{\\log_a(x)}{\\log_a(y)} = \\log_y(x)$ by the change of base formula.

// $$(\\log_a(x))^n \\neq n\\log_a(x)$$

// Raising a logarithm to a power is not the same as multiplying by that power. The power rule applies to exponents inside the argument, not outside.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Summary of Logarithm Rules`,
//     content: `The four rules together form a single transformation system: each one converts an operation inside the argument into a different operation on the outside. The table below collects the rules in one place — identity, what gets transformed, and a quick numerical example — useful as a reference card while expanding or condensing expressions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// Concept introduction (section 4, "The Change of Base Formula") — template
// F, two descriptions shown to agree. Running instance: log₂(10) found from
// common and from natural logarithms. Old obj4 text is kept in
// sectionsContent.obj4, unused; its passages, formula boxes and link,
// corollary, pitfall, derivationsTable and the anatomy diagram are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBasesTable = ciTableOpen(['base used', 'log of 10', 'log of 2', '(log of 10) ÷ (log of 2)']) +
  ciRow(['10', '1', '0.30103', '3.3219']) +
  ciRow(['e', '2.30259', '0.69315', '3.3219'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## The Rules

- [Product Rule (Logarithms)](!/algebra/definitions#product_rule_(logarithms)) — $\\log_a(xy) = \\log_a(x) + \\log_a(y)$
- [Quotient Rule (Logarithms)](!/algebra/definitions#quotient_rule_(logarithms)) — $\\log_a(x/y) = \\log_a(x) - \\log_a(y)$
- [Power Rule (Logarithms)](!/algebra/definitions#power_rule_(logarithms)) — $\\log_a(x^n) = n \\cdot \\log_a(x)$
- [Change of Base Formula](!/algebra/definitions#change_of_base_formula) — $\\log_a(x) = \\log_b(x) / \\log_b(a)$

## Supporting Concepts

- [Logarithm](!/algebra/definitions#logarithm) — each rule derives from an exponent law inverted through the definition
- [Common Logarithm](!/algebra/definitions#common_logarithm) — typical target base for change of base
- [Natural Logarithm](!/algebra/definitions#natural_logarithm) — alternative target base

## Formulas Used on This Page

- [Product Rule (Logarithms)](!/algebra/formulas#product_rule_logarithms) — $\\log_a(xy) = \\log_a(x) + \\log_a(y)$
- [Quotient Rule (Logarithms)](!/algebra/formulas#quotient_rule_logarithms) — $\\log_a\\left(\\frac{x}{y}\\right) = \\log_a(x) - \\log_a(y)$
- [Power Rule (Logarithms)](!/algebra/formulas#power_rule_logarithms) — $\\log_a(x^n) = n \\cdot \\log_a(x)$
- [Change of Base Formula](!/algebra/formulas#change_of_base_formula) — $\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `The Product Rule`,
    content: `The logarithm of a product equals the sum of the logarithms:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Multiplication inside the argument becomes addition outside.

Derivation: Let $\\log_a(x) = m$ and $\\log_a(y) = n$. Then $x = a^m$ and $y = a^n$. The product $xy = a^m \\cdot a^n = a^{m+n}$. Taking the logarithm: $\\log_a(xy) = m + n = \\log_a(x) + \\log_a(y)$.`,
    afterProof: `@academic[example:Example
$\\log_2(8 \\cdot 4) = \\log_2(8) + \\log_2(4) = 3 + 2 = 5$. Verification: $8 \\cdot 4 = 32 = 2^5$.]@

The rule extends to any number of factors:
@academic[formula_callout:The Product Rule
$$\\log_a(xyz) = \\log_a(x) + \\log_a(y) + \\log_a(z)$$]@

@academic[pitfall,aside:true,width:35%:Splitting a sum
Writing $\\log_2(4 + 4)$ as $\\log_2(4) + \\log_2(4)$ gives $2 + 2 = 4$. But $\\log_2(4 + 4) = \\log_2(8) = 3$: the rule splits products only, and $\\log_a(x + y)$ does not split.
[Read more](!#pitfall-log-of-sum)]@

In every use of the rule, the first step is to read the argument and find its factors. In $\\log_2(8 \\cdot 4)$ the factors are $8$ and $4$, and each one contributes its own logarithm to the sum. The same reading works with variables: $\\log_a(3x)$ has the factors $3$ and $x$, so it becomes $\\log_a(3) + \\log_a(x)$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `The Quotient Rule`,
    content: `The logarithm of a quotient equals the difference of the logarithms:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Division inside the argument becomes subtraction outside.

Derivation: Let $\\log_a(x) = m$ and $\\log_a(y) = n$. Then $x = a^m$ and $y = a^n$. The quotient $\\frac{x}{y} = \\frac{a^m}{a^n} = a^{m-n}$. Taking the logarithm: $\\log_a(x/y) = m - n = \\log_a(x) - \\log_a(y)$.`,
    afterProof: `@academic[example:Example
$\\log_3(81/9) = \\log_3(81) - \\log_3(9) = 4 - 2 = 2$. Verification: $81/9 = 9 = 3^2$.]@

@academic[pitfall,aside:true,width:35%:Dividing the logarithms
Writing $\\log_2(32/4)$ as $\\frac{\\log_2(32)}{\\log_2(4)}$ gives $\\frac{5}{2}$. The rule subtracts instead: $\\log_2(32) - \\log_2(4) = 5 - 2 = 3$, and $32/4 = 8 = 2^3$.
[Read more](!#pitfall-quotient-of-logs)]@

The quotient rule always works on a single logarithm whose argument is a fraction. In $\\log_3(81/9)$ the division sits inside the logarithm, and the rule turns it into the subtraction $\\log_3(81) - \\log_3(9)$. Read the other way, a difference of two logarithms in the same base condenses back into one logarithm of a quotient.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `The Power Rule`,
    content: `The logarithm of a power equals the exponent times the logarithm:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Exponents inside the argument become coefficients outside.

Derivation: Let $\\log_a(x) = m$, so $x = a^m$. Then $x^n = (a^m)^n = a^{mn}$. Taking the logarithm: $\\log_a(x^n) = mn = n \\cdot \\log_a(x)$.`,
    afterProof: `@academic[example:Example
$\\log_2(8^4) = 4 \\cdot \\log_2(8) = 4 \\cdot 3 = 12$. Verification: $8^4 = 4096 = 2^{12}$.]@

The rule holds for any real exponent $n$, including fractions and negatives:
@academic[formula_callout:The Power Rule
$$\\log_a(\\sqrt{x}) = \\log_a(x^{1/2}) = \\frac{1}{2}\\log_a(x)$$]@
@academic[formula_callout:The Power Rule
$$\\log_a(x^{-3}) = -3\\log_a(x)$$]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `The Change of Base Formula`,
    content: `A logarithm in one base can be expressed using logarithms in any other base:

@academic[formula_callout:Change of Base Formula
$$\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$$
/algebra/formulas#change_of_base_formula]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This formula converts logarithms to a convenient base — typically $10$ or $e$ for calculator computation.

Derivation: Let $\\log_a(x) = y$, so $a^y = x$. Taking $\\log_b$ of both sides: $\\log_b(a^y) = \\log_b(x)$. By the power rule: $y \\cdot \\log_b(a) = \\log_b(x)$. Solving for $y$: $y = \\frac{\\log_b(x)}{\\log_b(a)}$.

Common applications:
@academic[formula_callout:The Change of Base Formula
$$\\log_2(10) = \\frac{\\log(10)}{\\log(2)} = \\frac{1}{0.301} \\approx 3.322$$]@
@academic[formula_callout:The Change of Base Formula
$$\\log_5(7) = \\frac{\\ln(7)}{\\ln(5)} = \\frac{1.946}{1.609} \\approx 1.209$$]@

@academic[pitfall,aside:true,width:35%:Inverting the fraction
Writing $\\log_2(8)$ as $\\frac{\\ln(2)}{\\ln(8)}$ puts the base on top and gives $\\frac{1}{3}$. The argument goes in the numerator: $\\frac{\\ln(8)}{\\ln(2)} = 3$, and $2^3 = 8$.
[Read more](!#pitfall-inverting-the-fraction)]@

Each application above follows the same pattern: two logarithms in a base the calculator knows, one divided by the other. A rough size check is always available. $\\log_2(10)$ must lie between $3$ and $4$, because $2^3 = 8$ and $2^4 = 16$, and $\\log_5(7)$ must lie between $1$ and $2$, because $5 < 7 < 25$.

The four rules above all follow the same shape: name the logarithms, convert to exponential form, apply the matching exponent law, then read the result back as a logarithm. The table below sets the four derivations side by side so the shared pattern is visible at a glance.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Expanding Logarithmic Expressions`,
    content: `A single logarithm with a compound argument can be written as a sum or difference of simpler logarithms, with exponents pulled out as coefficients. The product rule splits multiplication, the quotient rule splits division, and the power rule extracts exponents.

@academic[example:Example
Expand $\\log_2\\left(\\frac{x^3 y}{z^2}\\right)$.

$$\\log_2\\left(\\frac{x^3 y}{z^2}\\right) = \\log_2(x^3 y) - \\log_2(z^2)$$
$$= \\log_2(x^3) + \\log_2(y) - \\log_2(z^2)$$
$$= 3\\log_2(x) + \\log_2(y) - 2\\log_2(z)$$]@

@academic[example:Example
Expand $\\ln\\left(\\sqrt{\\frac{a}{b^3}}\\right)$.

$$\\ln\\left(\\sqrt{\\frac{a}{b^3}}\\right) = \\ln\\left(\\frac{a}{b^3}\\right)^{1/2} = \\frac{1}{2}\\ln\\left(\\frac{a}{b^3}\\right)$$
$$= \\frac{1}{2}\\left(\\ln(a) - \\ln(b^3)\\right) = \\frac{1}{2}\\ln(a) - \\frac{3}{2}\\ln(b)$$]@

@academic[pitfall,aside:true,width:35%:Applying an exponent to the whole argument
Writing $\\log_2(2 \\cdot 4^3)$ as $3\\log_2(2 \\cdot 4)$ gives $3 \\cdot 3 = 9$. The exponent belongs to $4$ only: $\\log_2(2) + 3\\log_2(4) = 1 + 6 = 7$, and $2 \\cdot 4^3 = 128 = 2^7$.
[Read more](!#pitfall-exponent-on-whole-argument)]@

In both examples the expansion runs from the outside in. The outermost operation is split first, and the power rule comes last, applied to each piece that carries its own exponent. In the first example the exponent $3$ sits on $x$ and the exponent $2$ sits on $z$, so each becomes the coefficient of its own logarithm; in the second, the square root covers the whole fraction, so its $\\frac{1}{2}$ multiplies everything.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Condensing Logarithmic Expressions`,
    content: `Multiple logarithms can be combined into a single logarithm by reversing the expansion process. Coefficients become exponents through the power rule, sums become products through the product rule, and differences become quotients through the quotient rule.

@academic[example:Example
Condense $2\\log(x) + \\log(y) - 3\\log(z)$.

$$2\\log(x) + \\log(y) - 3\\log(z) = \\log(x^2) + \\log(y) - \\log(z^3)$$
$$= \\log(x^2 y) - \\log(z^3) = \\log\\left(\\frac{x^2 y}{z^3}\\right)$$]@

@academic[example:Example
Condense $\\frac{1}{2}\\ln(a+1) - \\ln(b) - \\ln(c)$.

$$\\frac{1}{2}\\ln(a+1) - \\ln(b) - \\ln(c) = \\ln(a+1)^{1/2} - \\ln(b) - \\ln(c)$$
$$= \\ln\\sqrt{a+1} - \\ln(bc) = \\ln\\left(\\frac{\\sqrt{a+1}}{bc}\\right)$$]@

@academic[pitfall,aside:true,width:35%:Turning a coefficient into a factor
Condensing $2\\log(x) + \\log(y)$ to $\\log(2xy)$: with $x = y = 10$ the sum is $2 + 1 = 3$, but $\\log(200) \\approx 2.301$. The coefficient becomes an exponent: $\\log(x^2 y) = \\log(1000) = 3$.
[Read more](!#pitfall-coefficient-as-factor)]@

The order of the steps is the same in both examples. Every coefficient is dealt with first, so that each logarithm stands alone with coefficient $1$; only then do the sums and differences merge into a single argument. In the second example both $\\ln(b)$ and $\\ln(c)$ are subtracted, so $b$ and $c$ both end up in the denominator.

Condensing is essential for solving [equations](!/algebra/logarithms/equations) where multiple logarithms must combine before applying the one-to-one [property](!/algebra/logarithms/properties).

@academic[punchline:Condensing runs expansion backwards: turn every coefficient into an exponent first, then merge everything into one logarithm.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Common Errors`,
    content: `Several incorrect "rules" persistently appear. None of the following equalities hold:`,
    before: ``,
    after: `The product, quotient and power rules all work inside a single logarithm: they take apart a product, a quotient or a power in its argument. The first five rows break this in one of two ways. Either they start from a sum or a difference in the argument, which has no rule, or they apply an operation to whole logarithms (multiplying, dividing or raising to a power), which no rule covers. The last three are real rules used the wrong way round or on the wrong part, and a quick check with round numbers catches each of them.`,
    link: '',
  },

  obj8: {
    title: `Summary of Logarithm Rules`,
    content: `This summary collects the four logarithm rules on one card, as a reference for expanding and condensing expressions. Each row gives the rule's name, its identity, and what it transforms, written as the operation inside the logarithm next to the operation it becomes outside. Under each name sits a worked number example and a link to the section that derives the rule.

The product, quotient and power rules turn multiplication into addition, division into subtraction, and an exponent into a coefficient in front. The change of base formula is of a different kind: it rewrites a logarithm in any new base, which is how a logarithm in an unusual base is computed on a calculator.`,
    formulaSheetAfter: `Read from left to right, each of the first three rules expands one logarithm into simpler pieces; read from right to left, it condenses several logarithms into one. Change of base is the only rule that alters the base itself, and it is derived from the power rule.`,
    before: ``,
    after: ``,
    link: '',
  },
};


  const introContent = {
  id: 'intro',
  title: `Transforming Products, Quotients, and Powers`,
  content: `The [logarithm](!/algebra/logarithms) of a product, quotient, or power breaks apart in predictable ways. Each rule corresponds to an exponent law, inverted through the logarithmic lens. Mastering these rules enables expanding complex logarithmic expressions into simpler components and condensing sums or differences of logarithms into single expressions — both essential skills for solving [equations](!/algebra/logarithms/equations).`,
};


// FAQ pass 2026-10-31: kept all four questions. Added multiplying with
// logarithm tables (the Napier fact box and the paragraph under it in "The
// Product Rule") and the coefficient-becomes-a-factor slip (pitfall box in
// "Condensing Logarithmic Expressions").
const faqQuestions = {
  obj1: {
    question: "Can you split $\\log(x + y)$ into $\\log(x) + \\log(y)$?",
    answer: "No. The product rule turns a product inside the argument into a sum outside it, which is the reverse of what this asks. There is no rule for a sum or a difference inside a logarithm, so $\\log_a(x + y)$ and $\\log_a(x - y)$ do not simplify at all. Check it: $\\log_{10}(1 + 99) = 2$, while $\\log_{10}(1) + \\log_{10}(99) \\approx 1.996$.",
    sectionId: "7"
  },
  obj2: {
    question: "What is $\\frac{\\log_a(x)}{\\log_a(y)}$ if it isn't $\\log_a\\left(\\frac{x}{y}\\right)$?",
    answer: "It is $\\log_y(x)$, which is the change of base formula read backwards. Dividing two logarithms changes the base rather than dividing the arguments; the quotient rule needs the division to sit inside a single logarithm. Multiplying fares no better: $\\log_a(x) \\cdot \\log_a(y)$ is not $\\log_a(xy)$ and has no tidy form.",
    sectionId: "7"
  },
  obj3: {
    question: "Why doesn't the power rule apply to $(\\log_a x)^n$?",
    answer: "Because the power rule moves an exponent sitting inside the argument, not one applied to the finished logarithm. $\\log_a(x^n) = n\\log_a(x)$, but $(\\log_a x)^n$ raises the output and stays where it is. Take $\\log_{10}(100) = 2$: then $\\log_{10}(100^3) = 6$, while $(\\log_{10} 100)^3 = 8$. The position of the exponent decides everything.",
    sectionId: "7"
  },
  obj4: {
    question: "Is $\\log_a(b)$ related to $\\log_b(a)$?",
    answer: "They are reciprocals: $\\log_a(b) = \\frac{1}{\\log_b(a)}$. Swapping the base and the argument inverts the value. It falls out of change of base with $x = b$, since $\\log_a(b) = \\frac{\\log_b(b)}{\\log_b(a)}$ and $\\log_b(b) = 1$. So $\\log_2(8) = 3$ forces $\\log_8(2) = \\frac{1}{3}$, which is right because $8^{1/3} = 2$.",
    sectionId: "4"
  },
  obj5: {
    question: "How were logarithms used to multiply before calculators?",
    answer: "Through the product rule and printed tables. To find $xy$, look up $\\log(x)$ and $\\log(y)$, add the two values, then search the table for the number whose logarithm is that sum: a long multiplication becomes one addition and three look-ups. John Napier published the first table of logarithms in 1614, and tables and slide rules, which add lengths on logarithmic scales, stayed standard until pocket calculators took over in the 1970s.",
    sectionId: "1"
  },
  obj6: {
    question: "When condensing, does $2\\log(x)$ become $\\log(2x)$?",
    answer: "No, it becomes $\\log(x^2)$. The power rule turns a coefficient into an exponent, never into a factor, so $2\\log(x) + \\log(y)$ condenses to $\\log(x^2 y)$. Test it with $x = y = 10$: the sum is $2 + 1 = 3$, and $\\log(1000) = 3$ agrees, while $\\log(2xy) = \\log(200) \\approx 2.301$ does not. Deal with every coefficient first, then merge the logarithms.",
    sectionId: "6"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Logarithm Rules",
    "description": "Master logarithm rules: product, quotient, power, and change of base. Learn to expand and condense logarithmic expressions with examples and common errors.",
    "url": "https://www.learnmathclass.com/algebra/logarithms/rules",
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
      "name": "Logarithm Rules"
    },
    "teaches": [
      "Product rule for logarithms",
      "Quotient rule for logarithms",
      "Power rule for logarithms",
      "Change of base formula",
      "Expanding and condensing logarithmic expressions",
      "Common errors with logarithm rules"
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
        "name": "Logarithm Rules",
        "item": "https://www.learnmathclass.com/algebra/logarithms/rules"
      }
    ]
  }
}

  const fpLogProduct = { kind: 'pieces', svgTitle: 'log2 32 = log2 8 + log2 4: multiplying inputs adds outputs', xRange: [0, 34], yRange: [-1, 6], xStep: 4,
    pieces: [{ fn: (x) => Math.log2(x), from: 0.5, to: 34, ends: [null, null], color: 'f', label: { text: 'y = log₂ x', x: 20, y: Math.log2(20), pos: 's' } }],
    points: [{ x: 4, y: 2, label: 'log₂ 4 = 2', pos: 'se' }, { x: 8, y: 3, label: 'log₂ 8 = 3', pos: 'se' }, { x: 32, y: 5, label: 'log₂ 32 = 5 = 3 + 2', pos: 'nw' }],
    notes: [{ x: 1, y: 5.6, text: '8 × 4 = 32, and 3 + 2 = 5', pos: 'e', color: 'r' }],
    caption: 'Multiplying inputs adds outputs: log₂(8 · 4) = log₂ 8 + log₂ 4' };

  const conceptIntroFigures = {
    basesTable: ciBasesTable,
  };

  const demoUnits = {
    product: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogProduct),
      caption: 'The product rule on the graph',
      text: 'The section\'s example on the curve y = log&#8322; x. At x = 4 the height is 2 and at x = 8 it is 3. Multiplying the inputs, 8 &#215; 4 = 32, gives the point (32, 5), and 5 is exactly 3 + 2. The logarithm turns the multiplication of inputs into the addition of heights, which is the product rule log&#8322;(xy) = log&#8322; x + log&#8322; y.',
    }),
  };

  const logRuleTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four rules for logarithms',
    preface: 'Three rules turn multiplication, division and powers into addition, subtraction and multiplication. The fourth moves between bases.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Logarithms turn hard operations into easy ones',
    conclusion: 'Each of the first three rules mirrors an exponent law; change of base lets any logarithm be computed with the one your calculator has.',
    root: { name: 'Logarithm rules', sub: '4 rules' },
    children: [
      { id: 'prod', name: 'Product', symbol: '$\\log(xy) = \\log x + \\log y$', items: [ { label: 'Turns', text: 'multiplication into addition' } ] },
      { id: 'quot', name: 'Quotient', symbol: '$\\log(x/y) = \\log x - \\log y$', items: [ { label: 'Turns', text: 'division into subtraction' } ] },
      { id: 'pow', name: 'Power', symbol: '$\\log x^n = n \\log x$', items: [ { label: 'Turns', text: 'a power into a multiple' } ] },
      { id: 'cob', name: 'Change of base', symbol: '$\\log_a x = \\log_b x / \\log_b a$', items: [ { label: 'Does', text: 'rewrites in any base' } ] },
    ],
  };

  const changeOfBaseAnatomy = {
    header: {
      kicker: 'the formula, part by part',
      title: 'Change of base',
      lede: 'any logarithm becomes a quotient of two logarithms in a base the calculator knows',
    },
    formula: [
      { kind: 'part', id: 'want', children: [
        { kind: 'op', text: 'log', tight: true }, { kind: 'sub', children: [ { kind: 'var', text: 'a' } ] },
        { kind: 'op', text: '(', tight: true }, { kind: 'var', text: 'x' }, { kind: 'op', text: ')', tight: true },
      ] },
      { kind: 'op', text: '=' },
      { kind: 'frac',
        num: [
          { kind: 'part', id: 'arg', children: [
            { kind: 'op', text: 'log', tight: true }, { kind: 'sub', children: [ { kind: 'var', text: 'b' } ] },
            { kind: 'op', text: '(', tight: true }, { kind: 'var', text: 'x' }, { kind: 'op', text: ')', tight: true },
          ] },
        ],
        den: [
          { kind: 'part', id: 'base', children: [
            { kind: 'op', text: 'log', tight: true }, { kind: 'sub', children: [ { kind: 'var', text: 'b' } ] },
            { kind: 'op', text: '(', tight: true }, { kind: 'var', text: 'a' }, { kind: 'op', text: ')', tight: true },
          ] },
        ],
      },
    ],
    parts: [
      { id: 'want', chip: 'logₐ(x)', title: 'The logarithm you want', side: 'top',
        tip: 'The power a must be raised to in order to give x.',
        desc: 'Base a, argument x, in a base the calculator may not have. Example: log₂(10) asks which power of 2 gives 10. It must lie between 3 and 4, because 2³ = 8 and 2⁴ = 16.' },
      { id: 'arg', chip: 'numerator', title: 'Argument on top', side: 'top',
        tip: 'The argument x, rewritten in the new base b.',
        desc: 'Any base works as long as top and bottom use the same one; in practice 10 or e, which a calculator has. Example: for log₂(10) in base 10, the top is log(10) = 1.' },
      { id: 'base', chip: 'denominator', title: 'Old base below', side: 'bottom',
        tip: 'The old base a, in the same new base b.',
        desc: 'Swapping top and bottom gives the reciprocal, a different number. Example: the bottom is log(2) ≈ 0.301, so log₂(10) = 1 / 0.301 ≈ 3.322. Upside down it would give 0.301, not a power between 3 and 4.' },
    ],
  };

  // MistakeFix pilot 2026-11-01: the "Common Errors" entries, moved word for
  // word out of sectionsContent.obj7 into the MistakeFix data (ledger layout).
  // The five false rules were formula callouts written with ≠; under the
  // ledger's "Not true" tag they are written with =.
  const logErrors = {
    options: { ledger: true },
    mistakes: [
      { id: 'log-of-sum',
        wrong: `$$\\log_a(x + y) = \\log_a(x) + \\log_a(y)$$`,
        name: `The logarithm of a sum does not split. There is no simplification for $\\log_a(x + y)$.` },
      { id: 'log-of-difference',
        wrong: `$$\\log_a(x - y) = \\log_a(x) - \\log_a(y)$$`,
        name: `The logarithm of a difference does not split either.` },
      { id: 'product-of-logs',
        wrong: `$$\\log_a(x) \\cdot \\log_a(y) = \\log_a(xy)$$`,
        name: `Multiplying logarithms is not the same as the logarithm of a product.` },
      { id: 'quotient-of-logs',
        wrong: `$$\\frac{\\log_a(x)}{\\log_a(y)} = \\log_a\\left(\\frac{x}{y}\\right)$$`,
        name: `Dividing logarithms is not the same as the logarithm of a quotient. However, note that $\\frac{\\log_a(x)}{\\log_a(y)} = \\log_y(x)$ by the change of base formula.` },
      { id: 'power-of-log',
        wrong: `$$(\\log_a(x))^n = n\\log_a(x)$$`,
        name: `Raising a logarithm to a power is not the same as multiplying by that power. The power rule applies to exponents inside the argument, not outside.` },
      { id: 'inverting-the-fraction', name: `Inverting the fraction`,
        what: `The change of base formula is written with the two logarithms in the wrong places: the base of the original logarithm goes in the numerator and the argument goes in the denominator.`,
        wrong: [`$$\\log_2(8) = \\frac{\\ln(2)}{\\ln(8)} = \\frac{\\ln(2)}{3\\ln(2)} = \\frac{1}{3}$$`, `That value is $\\log_8(2)$, the reciprocal of the right answer.`],
        truth: `$$\\log_2(8) = \\frac{\\ln(8)}{\\ln(2)} = \\frac{3\\ln(2)}{\\ln(2)} = 3$$`,
        right: [`The argument goes on top and the old base below.`],
        why: `Once both logarithms are in the new base they look alike, and nothing in the notation $\\log_a(x)$ shows which one belongs on top.`,
        check: `Estimate first. $\\log_2(8)$ asks for the power of $2$ that gives $8$, which is $3$, not a number below $1$. With a base greater than $1$, an argument larger than the base always gives a result greater than $1$.` },
      { id: 'exponent-on-whole-argument', name: `Applying an exponent to the whole argument`,
        what: `The argument is a product with an exponent on one factor, and the power rule is used as if the exponent covered the whole product.`,
        wrong: [`$$\\log_2(2 \\cdot 4^3) = 3\\log_2(2 \\cdot 4) = 3\\log_2(8) = 9$$`],
        truth: `$$\\log_2(2 \\cdot 4^3) = \\log_2(2) + \\log_2(4^3)$$
$$= 1 + 3\\log_2(4) = 1 + 6 = 7$$`,
        right: [`Split the product first, then apply the power rule to the factor that carries the exponent.`],
        why: `The exponent is the most visible part of the argument, so the power rule is applied before the product is taken apart.`,
        check: `Compute the argument directly. $2 \\cdot 4^3 = 2 \\cdot 64 = 128 = 2^7$, so the value is $7$. The exponent moves out as a coefficient only when it covers the entire argument, as in $\\log_2((2 \\cdot 4)^3) = 3\\log_2(8) = 9$.` },
      { id: 'coefficient-as-factor', name: `Turning a coefficient into a factor`,
        what: `When condensing, a coefficient in front of a logarithm is moved into the argument as a multiplier instead of as an exponent.`,
        wrong: [`$$2\\log(x) + \\log(y) = \\log(2x) + \\log(y) = \\log(2xy)$$`],
        truth: `$$2\\log(x) + \\log(y) = \\log(x^2) + \\log(y)$$
$$= \\log(x^2 y)$$`,
        right: [`The power rule turns the coefficient into an exponent, then the product rule combines the two logarithms.`],
        why: `In ordinary algebra a coefficient multiplies, so $2x$ looks like the natural way to bring the $2$ inside.`,
        check: `Substitute numbers. With $x = y = 10$, the original is $2 \\cdot 1 + 1 = 3$. The wrong form gives $\\log(200) \\approx 2.301$; the right form gives $\\log(1000) = 3$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Rule', kind: 'name' },
      { key: 'formula', label: 'Identity', kind: 'formula' },
      { key: 'turns', label: 'What it transforms', kind: 'transform' },
    ],
    rows: [
      { name: 'Product', formula: '$\\log_a(xy) = \\log_a(x) + \\log_a(y)$', turns: ['multiplication inside', 'addition outside'],
        sub: 'For example, $\\log_2(8 \\cdot 4) = 3 + 2 = 5$; [the product rule](!#1) derives it from $a^m \\cdot a^n = a^{m+n}$.' },
      { name: 'Quotient', formula: '$\\displaystyle \\log_a\\left(\\frac{x}{y}\\right) = \\log_a(x) - \\log_a(y)$', turns: ['division inside', 'subtraction outside'],
        sub: 'For example, $\\log_3(81/9) = 4 - 2 = 2$; [the quotient rule](!#2) shows where it comes from.' },
      { name: 'Power', formula: '$\\log_a(x^n) = n \\cdot \\log_a(x)$', turns: ['exponent inside', 'coefficient outside'],
        sub: 'For example, $\\log_2(8^3) = 3 \\cdot 3 = 9$; [the power rule](!#3) shows it also holds for fractional and negative $n$.' },
      { name: 'Change of base', formula: '$\\displaystyle \\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$', turns: 'rewrites a logarithm in any new base $b$',
        sub: 'For example, $\\log_2(7) = \\log(7) / \\log(2) \\approx 2.807$, worked on a calculator as in [the change of base formula](!#4).' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the product rule" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\log_a(xy) = \\log_a(x) + \\log_a(y)$' },
    steps: [
      { math: '$\\log_a(x) = m, \\quad \\log_a(y) = n$', tag: 'name', why: 'Let the two logarithms be $m$ and $n$' },
      { math: '$x = a^m, \\quad y = a^n$', tag: 'convert', why: 'The same statements in exponential form' },
      { math: '$xy = a^m \\cdot a^n$', tag: 'multiply', why: 'The product of $x$ and $y$' },
      { math: '$= a^{m+n}$', tag: 'key step', key: true, why: 'Same base: the exponents add' },
      { math: '$\\log_a(xy) = m + n$', tag: 'take log', why: 'Taking the logarithm' },
      { math: '$= \\log_a(x) + \\log_a(y)$', tag: 'substitute', why: 'Putting back $m = \\log_a(x)$ and $n = \\log_a(y)$' },
    ],
    conclusion: { text: '$\\log_a(xy) = \\log_a(x) + \\log_a(y)$', say: 'Multiplication inside the argument becomes addition outside.' },
  };

  // ProofSteps 2026-11-08: "Deriving the quotient rule" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\log_a\\left(\\frac{x}{y}\\right) = \\log_a(x) - \\log_a(y)$' },
    steps: [
      { math: '$\\log_a(x) = m, \\quad \\log_a(y) = n$', tag: 'name', why: 'Let the two logarithms be $m$ and $n$' },
      { math: '$x = a^m, \\quad y = a^n$', tag: 'convert', why: 'The same statements in exponential form' },
      { math: '$\\frac{x}{y} = \\frac{a^m}{a^n}$', tag: 'divide', why: 'The quotient of $x$ and $y$' },
      { math: '$= a^{m-n}$', tag: 'key step', key: true, why: 'Same base: the exponents subtract' },
      { math: '$\\log_a(x/y) = m - n$', tag: 'take log', why: 'Taking the logarithm' },
      { math: '$= \\log_a(x) - \\log_a(y)$', tag: 'substitute', why: 'Putting back $m = \\log_a(x)$ and $n = \\log_a(y)$' },
    ],
    conclusion: { text: '$\\log_a\\left(\\frac{x}{y}\\right) = \\log_a(x) - \\log_a(y)$', say: 'Division inside the argument becomes subtraction outside.' },
  };

  // ProofSteps 2026-11-08: "Deriving the power rule" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\log_a(x^n) = n \\cdot \\log_a(x)$' },
    steps: [
      { math: '$\\log_a(x) = m$', tag: 'name', why: 'Let the logarithm be $m$' },
      { math: '$x = a^m$', tag: 'convert', why: 'The same statement in exponential form' },
      { math: '$x^n = (a^m)^n$', tag: 'power', why: 'Raising both sides to the power $n$' },
      { math: '$= a^{mn}$', tag: 'key step', key: true, why: 'A power of a power: the exponents multiply' },
      { math: '$\\log_a(x^n) = mn$', tag: 'take log', why: 'Taking the logarithm' },
      { math: '$= n \\cdot \\log_a(x)$', tag: 'substitute', why: 'Putting back $m = \\log_a(x)$' },
    ],
    conclusion: { text: '$\\log_a(x^n) = n \\cdot \\log_a(x)$', say: 'Exponents inside the argument become coefficients outside.' },
  };

  const condenseSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$2\\log(x) + \\log(y) - 3\\log(z)$',
      rows: [
        { step: 'Turn every coefficient into an exponent', stepSub: 'Power rule', example: '$\\log(x^2) + \\log(y) - \\log(z^3)$' },
        { step: 'Merge the sums into a product', stepSub: 'Product rule', example: '$\\log(x^2 y) - \\log(z^3)$' },
        { step: 'Merge the differences into a quotient', stepSub: 'Quotient rule', example: '$\\log\\left(\\dfrac{x^2 y}{z^3}\\right)$' },
      ],
    },
  };

   return {
  props: {
    pageTheorems,
    condenseSteps,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    logErrors,
    changeOfBaseAnatomy,
    logRuleTree,
    sectionsContent,
    introContent,
    derivationsTable,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Logarithm Rules: Product, Quotient & Power | Learn Math Class",
      description: "Master logarithm rules: product, quotient, power, and change of base. Learn to expand and condense logarithmic expressions with examples and common errors.",
      keywords: keyWords.join(", "),
      url: "/algebra/logarithms/rules",
      name: "Logarithm Rules"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

 export default function LogarithmRulesPage({ pageTheorems,  condenseSteps, proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData,changeOfBaseAnatomy, logRuleTree, logErrors,
   seoData,
   sectionsContent,
   introContent,
   derivationsTable,
   summaryTable,
   faqQuestions,
   schemas,
   demoUnits,
   conceptIntroFigures,
 }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 4 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A calculator has keys for log and ln, but none for log₂. How do you find log₂(10)?`,
        content: [
          `The answer must lie between $3$ and $4$, because $2^3 = 8$ and $2^4 = 16$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Dividing two logarithms in a base the calculator knows gives the same answer, whichever base is used.`,
        content: [
          ciTable('basesTable'),
          `Both ratios land between $3$ and $4$, and indeed $2^{3.3219} \\approx 10$.`,
        ],
      },
      {
        id: 'agree',
        lead: `Any base works, as long as the same base is used above and below the fraction bar.`,
        content: [
          `Derivation: Let $\\log_a(x) = y$, so $a^y = x$. Taking $\\log_b$ of both sides: $\\log_b(a^y) = \\log_b(x)$. By the power rule: $y \\cdot \\log_b(a) = \\log_b(x)$. Solving for $y$: $y = \\frac{\\log_b(x)}{\\log_b(a)}$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [change of base formula](!/algebra/definitions#change_of_base_formula) rewrites a logarithm in base $a$ using logarithms in any other base $b$: $\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)}$.`,
        formula: [
          `A logarithm in one base can be expressed using logarithms in any other base:`,
          <Theorem key={'thm-change-of-base'} id="change-of-base" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
          `This formula converts logarithms to a convenient base — typically $10$ or $e$ for calculator computation.`,
        ],
        footer: `So $\\log_2(10) = \\frac{\\log(10)}{\\log(2)} = \\frac{\\ln(10)}{\\ln(2)} \\approx 3.322$.`,
      },
      {
        id: 'kind',
        lead: `The formula turns any logarithm into one a calculator can evaluate.`,
        content: [
          `Common applications:
@academic[formula_callout:The Change of Base Formula
$$\\log_2(10) = \\frac{\\log(10)}{\\log(2)} = \\frac{1}{0.301} \\approx 3.322$$]@
@academic[formula_callout:The Change of Base Formula
$$\\log_5(7) = \\frac{\\ln(7)}{\\ln(5)} = \\frac{1.946}{1.609} \\approx 1.209$$]@`,
          `A useful special case: $\\log_a(b) = \\frac{1}{\\log_b(a)}$. The logarithms are reciprocals when arguments and bases swap.`,
          `Each application above follows the same pattern: two logarithms in a base the calculator knows, one divided by the other. A rough size check is always available. $\\log_2(10)$ must lie between $3$ and $4$, because $2^3 = 8$ and $2^4 = 16$, and $\\log_5(7)$ must lie between $1$ and $2$, because $5 < 7 < 25$.`,
          `The four rules above all follow the same shape: name the logarithms, convert to exponential form, apply the matching exponent law, then read the result back as a logarithm. The table below sets the four derivations side by side so the shared pattern is visible at a glance.`,
          <DiagramFrame
            key={'feature-matrix-log-rule-derivations'}
            id="log-rule-derivations-compared"
            title="The Four Derivations Side by Side"
            source="/algebra/logarithms/rules"
            related={false}
            layout="top"
          >
            <FeatureMatrix data={fm_derivationsTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj4-diagram'}
            id="change-of-base-anatomy"
            title="Change of base, part by part"
            source="/algebra/logarithms/rules"
            before={"Taking the formula apart: the logarithm you want on the left, the argument in the numerator, the old base in the denominator."}
            after={"The part most often misread is the order: the argument goes on top, the base below. The same formula gives the reciprocal rule $\\log_a(b) = \\frac{1}{\\log_b(a)}$."}
          >
            <FormulaAnatomy data={changeOfBaseAnatomy} />
          </DiagramFrame>,
        ],
      },
      {
        id: 'caveat',
        lead: `The argument goes on top and the base below.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Inverting the fraction
Writing $\\log_2(8)$ as $\\frac{\\ln(2)}{\\ln(8)}$ puts the base on top and gives $\\frac{1}{3}$. The argument goes in the numerator: $\\frac{\\ln(8)}{\\ln(2)} = 3$, and $2^3 = 8$.
[Read more](!#pitfall-inverting-the-fraction)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers expanding and condensing logarithmic expressions, common errors and a summary of the rules.`,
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
          sectionsContent.obj1.content,
          <Theorem key={'thm-logarithm-product-rule'} id="logarithm-product-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj1.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-log-product-rule-proof'}
            id="log-product-rule-proof"
            title="Deriving the product rule"
            source="/algebra/logarithms/rules"
            related={false}
            before={"The derivation above as a chain, one line per step with its reason. The gold line is the exponent law that does the work."}
            after={"The logarithm rule is the exponent law $a^m \\cdot a^n = a^{m+n}$ read back as logarithms."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj1.afterProof,
          <div key={'unit-product'} dangerouslySetInnerHTML={{ __html: demoUnits.product }} />,
          `Dividing inputs subtracts heights in the same way, which is the quotient rule.`,
          `
The graph also suggests a way to multiply without multiplying. Suppose a table lists the common logarithm of every number to several decimal places. To find $xy$, look up $\\log(x)$ and $\\log(y)$, add the two values, and then search the table for the number whose logarithm is that sum. A long multiplication becomes one addition and three look-ups.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-logarithm-quotient-rule'} id="logarithm-quotient-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-log-quotient-rule-proof'}
            id="log-quotient-rule-proof"
            title="Deriving the quotient rule"
            source="/algebra/logarithms/rules"
            related={false}
            before={"The same four moves as for the product rule, with a quotient in place of the product. The gold line is the exponent law used."}
            after={"Only the exponent law changes from the product rule: dividing powers subtracts exponents, so the logarithms subtract."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj2.afterProof,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-logarithm-power-rule'} id="logarithm-power-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <DiagramFrame
            key={'proof-steps-log-power-rule-proof'}
            id="log-power-rule-proof"
            title="Deriving the power rule"
            source="/algebra/logarithms/rules"
            related={false}
            before={"The derivation above as a chain. This time one logarithm is enough, and the gold line is the power of a power law."}
            after={"Raising a power to a power multiplies the exponents, which is why the exponent $n$ comes out in front of the logarithm."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          <ConceptIntro key={'obj4-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to expand and condense logarithms](!/algebra/methods/expand-condense-logarithms) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame key={'obj6-procedure'} id="condense-logarithms-steps" title="Condensing in three steps"
            source="/algebra/logarithms/rules" related={false}
            before={"The first example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={condenseSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to expand and condense logarithms](!/algebra/methods/expand-condense-logarithms) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-mistakes'}
            id="logarithm-rules-errors"
            title="Common errors with logarithm rules"
            source="/algebra/logarithms/rules"
            after={sectionsContent.obj7.after}
          >
            <MistakeFix data={logErrors} variant="ledger" />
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
            id="logarithm-rule-formula-summary"
            title="Logarithm rules"
            source="/algebra/logarithms/rules"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj8-diagram'}
            id="logarithm-rules-tree"
            title="The four logarithm rules"
            source="/algebra/logarithms/rules"
          >
            <TopDownTree data={logRuleTree} />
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
        title:`Logarithm Rules FAQ`,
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

  {/* TRIAL (2026-12-12): let the browser skip the layout of lesson sections that are off
      screen. This page has about 20,000 elements; with this rule a full re-layout dropped
      from 191 ms to 41 ms in a desktop measurement. Only this page has it. To end the
      trial, delete this comment and the <style> below. */}
  <style>{`.lmc-path-page section[id]{content-visibility:auto;contain-intrinsic-size:auto 2500px;}`}</style>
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Logarithms Rules</h1>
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