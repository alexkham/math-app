

// tables-optimized: v4 | 2026-05-24 | 3 tables (obj2 aggregation, obj5 aggregation, obj8 summary capstone)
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
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import functionDerivativeDiagrams from '@/app/components/functions/derivative/functionDerivativeDiagrams'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The core derivative library every calculus student uses. The page gives the derivatives of constants, powers and polynomials, all six trigonometric functions, exponentials e^x and a^x, and logarithms ln x and log_a x, each with how it is derived, ending with a summary table of all of them.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(x&#8319;)&#8242; = n x&#8319;&#8315;&#185;</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(sin x)&#8242; = cos x</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(e&#739;)&#8242; = e&#739;</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(ln x)&#8242; = 1/x</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Trigonometric Functions — Tangent, Cotangent, Secant, Cosecant"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Derivative","type":"text"},{"id":"c2","name":"Sign","type":"text"},{"id":"c3","name":"Where derivative is undefined","type":"text"}],"items":[{"id":"r1","name":"sin x","values":{"c1":"cos x","c2":"+","c3":"nowhere (defined on all ℝ)"}},{"id":"r2","name":"cos x","values":{"c1":"−sin x","c2":"−","c3":"nowhere (defined on all ℝ)"}},{"id":"r3","name":"tan x","values":{"c1":"sec² x","c2":"+","c3":"x = π/2 + kπ"}},{"id":"r4","name":"cot x","values":{"c1":"−csc² x","c2":"−","c3":"x = kπ"}},{"id":"r5","name":"sec x","values":{"c1":"sec x · tan x","c2":"+","c3":"x = π/2 + kπ"}},{"id":"r6","name":"csc x","values":{"c1":"−csc x · cot x","c2":"−","c3":"x = kπ"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Power Functions"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Exponent type","features":[{"id":"c1","name":"Function","type":"text"},{"id":"c2","name":"Derivative","type":"text"}],"items":[{"id":"r1","name":"Positive integer","values":{"c1":"x⁵","c2":"5x⁴"}},{"id":"r2","name":"Negative integer","values":{"c1":"x⁻³ = 1/x³","c2":"−3x⁻⁴"}},{"id":"r3","name":"Positive fraction","values":{"c1":"x$^{1/2}$ = √x","c2":"(1/2)x$^{-1/2}$ = 1/(2√x)"}},{"id":"r4","name":"Negative fraction","values":{"c1":"x$^{-1/2}$ = 1/√x","c2":"−(1/2)x$^{-3/2}$"}},{"id":"r5","name":"Irrational","values":{"c1":"x$^{π}$","c2":"π · x$^{π-1}$"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Derivative techniques", items: [
      { skill: "Differentiate exponentials and logarithms", href: "/calculus/derivatives/techniques#exp-log-derivatives", desc: "A plain $e^x$, $a^x$, $\\ln x$ or $\\log_a x$.", level: "atomic" },
      { skill: "Differentiate trig functions", href: "/calculus/derivatives/techniques#trig-derivatives", desc: "A plain $\\sin x$, $\\cos x$, $\\tan x$, $\\cot x$, $\\sec x$ or $\\csc x$.", level: "atomic" },
      { skill: "Differentiate composite functions", href: "/calculus/derivatives/techniques/composite-functions", desc: "Nested functions such as $\\sin(x^2)$ or $e^{3x+1}$, peeled layer by layer.", level: "composite" },
      { skill: "Differentiate parametric curves", href: "/calculus/derivatives/techniques/parametric-differentiation", desc: "$dy/dx$ for $x = x(t)$, $y = y(t)$.", level: "composite" },
      { skill: "Differentiate a power of x", href: "/calculus/derivatives/techniques#power-rule", desc: "A single term $x^n$ with a constant exponent, including roots and reciprocals once rewritten, like $\\sqrt{x} = x^{1/2}$.", level: "atomic" },
      { skill: "Differentiate products and quotients of composites", href: "/calculus/derivatives/techniques/products-quotients-of-composites", desc: "When the product or quotient rule has nested pieces inside it.", level: "composite" },
      { skill: "Find higher-order derivatives", href: "/calculus/derivatives/techniques/higher-order-derivatives", desc: "Second, third and $n$th derivatives, and the patterns that give $f^{(n)}$ directly.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/calculus/derivatives/common')
const keyWords = [
  "common derivatives",
  "derivative formulas",
  "power rule derivative",
  "derivative of sin cos",
  "derivative of e^x",
  "derivative of ln x",
  "trigonometric derivatives",
  "exponential derivative",
  "logarithm derivative",
  "polynomial derivative",
  "derivative of tan x",
  "derivative of sec x",
  "basic derivative formulas",
  "derivative table calculus"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj2 — aggregation: power rule across exponent types
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Exponent type</th>
      <th style="${tableHeaders.aggregation}">Function</th>
      <th style="${tableHeaders.aggregation}">Derivative</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive integer</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x⁵</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5x⁴</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative integer</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x⁻³ = 1/x³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3x⁻⁴</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>1/2</sup> = √x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1/2)x<sup>−1/2</sup> = 1/(2√x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>−1/2</sup> = 1/√x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(1/2)x<sup>−3/2</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Irrational</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>π</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">π · x<sup>π−1</sup></td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation: the six trigonometric derivatives
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function</th>
      <th style="${tableHeaders.aggregation}">Derivative</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign</th>
      <th style="${tableHeaders.aggregation}">Where derivative is undefined</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nowhere (defined on all ℝ)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nowhere (defined on all ℝ)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec² x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = π/2 + kπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−csc² x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = kπ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x · tan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = π/2 + kπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">csc x</td>
      <td style="padding: 12px 15px; color: #34495e;">−csc x · cot x</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; color: #34495e;">x = kπ</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: master reference of common derivatives
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Family</th>
      <th style="${tableHeaders.summary}">Function f(x)</th>
      <th style="${tableHeaders.summary}">Derivative f&apos;(x)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>n</sup>&nbsp;&nbsp;(n ∈ ℝ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n · x<sup>n−1</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−sin x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec² x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−csc² x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec x · tan x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">csc x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−csc x · cot x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>x</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>x</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup>&nbsp;&nbsp;(a &gt; 0, a ≠ 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup> · ln a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln x&nbsp;&nbsp;(x &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Logarithmic</td>
      <td style="padding: 12px 15px; color: #34495e;">log<sub>a</sub> x&nbsp;&nbsp;(a &gt; 0, a ≠ 1)</td>
      <td style="padding: 12px 15px; color: #34495e;">1 / (x · ln a)</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   // ─── /calculus/derivatives/common ─────────────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Derivative](!/calculus/definitions#derivative) — the formulas on this page give $f'(x)$ for standard functions
// - [Higher-Order Derivative](!/calculus/definitions#higher_order_derivative) — repeated differentiation of these standard forms`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `Constant Functions`,
//     content: `
// For any constant $c$:

// $$\\frac{d}{dx}[c] = 0$$

// The graph of a constant function is a horizontal line. Every secant line through two points on it has slope zero, so the tangent line at every point also has slope zero. From the limit definition, the difference quotient $\\frac{c - c}{h} = 0$ for all $h \\neq 0$, and the limit is $0$.

// Under differentiation, constant terms vanish. In any sum $f(x) + c$, the constant contributes nothing to the derivative: $\\frac{d}{dx}[f(x) + c] = f'(x)$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Power Functions`,
//     content: `
// For any real exponent $n$:

// $$\\frac{d}{dx}[x^n] = nx^{n-1}$$

// The rule applies uniformly across exponent types. Positive integers: $\\frac{d}{dx}[x^5] = 5x^4$. Negative integers: $\\frac{d}{dx}[x^{-3}] = -3x^{-4}$. Fractions: $\\frac{d}{dx}[x^{1/2}] = \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$. Irrational exponents: $\\frac{d}{dx}[x^\\pi] = \\pi x^{\\pi - 1}$.

// For positive integer $n$, the proof expands $(x+h)^n$ using the binomial theorem. The leading term after cancellation is $nx^{n-1}h$, and dividing by $h$ and taking the limit gives $nx^{n-1}$. All higher-order terms contain $h$ as a factor and vanish in the limit.

// Extension to negative and fractional exponents uses the quotient rule and the chain rule respectively, or alternatively [logarithmic differentiation](!/calculus/derivatives/techniques): writing $x^n = e^{n \\ln x}$ and applying the chain rule gives $\\frac{d}{dx}[x^n] = e^{n \\ln x} \\cdot \\frac{n}{x} = x^n \\cdot \\frac{n}{x} = nx^{n-1}$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Polynomials`,
//     content: `
// A polynomial $p(x) = a_n x^n + a_{n-1}x^{n-1} + \\cdots + a_1 x + a_0$ is differentiated term by term using the power rule, constant multiple rule, and sum rule:

// $$p'(x) = na_n x^{n-1} + (n-1)a_{n-1}x^{n-2} + \\cdots + a_1$$

// Each term drops its degree by one. The constant term $a_0$ disappears. A polynomial of degree $n$ has a derivative of degree $n - 1$.

// Polynomials are [differentiable](!/calculus/derivatives/differentiability) at every real number. Their derivatives are again polynomials, so the process can be repeated indefinitely. After $n$ differentiations, a degree-$n$ polynomial becomes a constant $n! \\cdot a_n$. One more differentiation yields zero, and all subsequent derivatives remain zero. This termination property distinguishes polynomials from transcendental functions, whose derivatives cycle or persist indefinitely.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Trigonometric Functions — Sine and Cosine`,
//     content: `
// The two fundamental trigonometric derivatives are:

// $$\\frac{d}{dx}[\\sin x] = \\cos x \\qquad \\qquad \\frac{d}{dx}[\\cos x] = -\\sin x$$

// The sine derivative is proved from the limit definition. Expanding $\\sin(x + h)$ using the angle addition formula gives $\\sin x \\cos h + \\cos x \\sin h$. The difference quotient becomes

// $$\\frac{\\sin x(\\cos h - 1) + \\cos x \\sin h}{h} = \\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h}$$

// The [special limits](!/calculus/limits/special) $\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1$ and $\\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = 0$ yield the result: $\\cos x$.

// The cosine derivative follows similarly, or by differentiating $\\cos x = \\sin(\\pi/2 - x)$ using the chain rule. The negative sign in $(\\cos x)' = -\\sin x$ is essential and a frequent source of error.

// Repeated differentiation cycles with period four: $\\sin x \\to \\cos x \\to -\\sin x \\to -\\cos x \\to \\sin x$. This periodicity extends to [higher-order derivatives](!/calculus/derivatives/higher-order): $\\frac{d^n}{dx^n}[\\sin x] = \\sin(x + n\\pi/2)$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Trigonometric Functions — Tangent, Cotangent, Secant, Cosecant`,
//     content: `
// The remaining four trigonometric derivatives follow from sine and cosine via the quotient rule or rewriting in terms of sine and cosine.

// $$\\frac{d}{dx}[\\tan x] = \\sec^2 x \\qquad \\qquad \\frac{d}{dx}[\\cot x] = -\\csc^2 x$$

// $$\\frac{d}{dx}[\\sec x] = \\sec x \\tan x \\qquad \\qquad \\frac{d}{dx}[\\csc x] = -\\csc x \\cot x$$

// For $\\tan x = \\frac{\\sin x}{\\cos x}$, the quotient rule gives $\\frac{\\cos x \\cdot \\cos x - \\sin x \\cdot (-\\sin x)}{\\cos^2 x} = \\frac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\frac{1}{\\cos^2 x} = \\sec^2 x$.

// A pattern runs through the six derivatives: the cofunctions—$\\cos$, $\\cot$, $\\csc$—each carry a negative sign in their derivatives, while $\\sin$, $\\tan$, $\\sec$ do not. This sign pattern is worth noting as a memory aid rather than a coincidence.

// Each derivative is valid on the domain of the original function. The derivatives of $\\tan x$ and $\\sec x$ are undefined at $x = \\pi/2 + k\\pi$ (where $\\cos x = 0$). The derivatives of $\\cot x$ and $\\csc x$ are undefined at $x = k\\pi$ (where $\\sin x = 0$).
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Exponential Functions`,
//     content: `
// The natural exponential function has the unique property of being its own derivative:

// $$\\frac{d}{dx}[e^x] = e^x$$

// No other function satisfies $f'(x) = f(x)$ except constant multiples $Ce^x$. This self-replicating property is what makes $e$ the natural base for exponential functions.

// The proof from the limit definition uses the [special limit](!/calculus/limits/special) $\\lim_{h \\to 0} \\frac{e^h - 1}{h} = 1$. The difference quotient for $e^x$ factors as $e^x \\cdot \\frac{e^h - 1}{h}$, and the limit gives $e^x \\cdot 1 = e^x$.

// For a general base $a > 0$, $a \\neq 1$:

// $$\\frac{d}{dx}[a^x] = a^x \\ln a$$

// This follows from rewriting $a^x = e^{x \\ln a}$ and applying the chain rule. The factor $\\ln a$ is constant—it scales the derivative. When $a = e$, $\\ln a = 1$ and the factor disappears, confirming the special role of base $e$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Logarithmic Functions`,
//     content: `
// The natural logarithm has derivative:

// $$\\frac{d}{dx}[\\ln x] = \\frac{1}{x} \\qquad x > 0$$

// This can be derived by [implicit differentiation](!/calculus/derivatives/techniques). If $y = \\ln x$, then $e^y = x$. Differentiating both sides: $e^y \\frac{dy}{dx} = 1$, so $\\frac{dy}{dx} = \\frac{1}{e^y} = \\frac{1}{x}$.

// Alternatively, the limit definition gives $\\lim_{h \\to 0} \\frac{\\ln(x+h) - \\ln x}{h} = \\lim_{h \\to 0} \\frac{1}{h}\\ln\\left(\\frac{x+h}{x}\\right) = \\lim_{h \\to 0} \\frac{1}{h}\\ln\\left(1 + \\frac{h}{x}\\right)$, which evaluates to $\\frac{1}{x}$ using the limit definition of $e$.

// For a general base $a > 0$, $a \\neq 1$:

// $$\\frac{d}{dx}[\\log_a x] = \\frac{1}{x \\ln a}$$

// This follows from the change of base formula $\\log_a x = \\frac{\\ln x}{\\ln a}$ and the constant multiple rule. The natural logarithm gives the simplest derivative—another reason $e$ is the preferred base.

// The function $\\ln|x|$ extends the domain to all $x \\neq 0$, and its derivative is $\\frac{1}{x}$ for both positive and negative $x$. This extended form appears frequently in [integration](!/calculus/integrals).
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Summary of Common Derivatives`,
//     content: `
// The complete set of common derivative formulas:

// $$\\frac{d}{dx}[c] = 0 \\qquad \\frac{d}{dx}[x^n] = nx^{n-1}$$

// $$\\frac{d}{dx}[\\sin x] = \\cos x \\qquad \\frac{d}{dx}[\\cos x] = -\\sin x$$

// $$\\frac{d}{dx}[\\tan x] = \\sec^2 x \\qquad \\frac{d}{dx}[\\cot x] = -\\csc^2 x$$

// $$\\frac{d}{dx}[\\sec x] = \\sec x \\tan x \\qquad \\frac{d}{dx}[\\csc x] = -\\csc x \\cot x$$

// $$\\frac{d}{dx}[e^x] = e^x \\qquad \\frac{d}{dx}[a^x] = a^x \\ln a$$

// $$\\frac{d}{dx}[\\ln x] = \\frac{1}{x} \\qquad \\frac{d}{dx}[\\log_a x] = \\frac{1}{x \\ln a}$$

// These twelve formulas, combined with the [differentiation rules](!/calculus/derivatives/rules), handle every explicit function built from powers, trigonometric functions, exponentials, and logarithms. Functions involving inverse trigonometric, hyperbolic, or piecewise definitions require the additional formulas collected in [derivatives of special functions](!/calculus/derivatives/special). The master reference card below collects everything in one place, grouped by function family for quick lookup.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// formulas-optimized: v1 | 2026-06-09 | 10 callouts (obj4, obj5, obj6, obj7)
// Concept introduction (section 1, "Constant Functions") — template A,
// definition last. Running instance: difference quotients of f(x) = 5 for
// shrinking h. Old obj1 text is kept in sectionsContent.obj1, unused; its four
// passages, formula box and link and pitfall are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciQuotTable = ciTableOpen(['h', 'f(x + h) − f(x) for f(x) = 5', 'difference quotient']) +
  ciRow(['1', '5 − 5 = 0', '0 ÷ 1 = 0']) +
  ciRow(['0.1', '5 − 5 = 0', '0 ÷ 0.1 = 0'], { shade: true }) +
  ciRow(['0.01', '5 − 5 = 0', '0 ÷ 0.01 = 0'], { last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/derivatives/common ─────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Derivative](!/calculus/definitions#derivative) — the formulas on this page give $f'(x)$ for standard functions
- [Higher-Order Derivative](!/calculus/definitions#higher_order_derivative) — repeated differentiation of these standard forms`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Constant Functions`,
    content: `
For any constant $c$:

@academic[formula_callout:Constant Rule (Derivatives)
$$\\frac{d}{dx}[c] = 0$$
/calculus/formulas#constant_rule_derivatives]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Applying the power rule to a constant
Reading $e^3$ as a power and writing $\\frac{d}{dx}[e^3] = 3e^2$ treats a number as a function of $x$. $e^3 \\approx 20.09$ is a constant, so its derivative is $0$.
[Read more](!#pitfall-applying-the-power-rule-to-a-constant)]@

The graph of a constant function is a horizontal line. Every secant line through two points on it has slope zero, so the tangent line at every point also has slope zero. From the limit definition, the difference quotient $\\frac{c - c}{h} = 0$ for all $h \\neq 0$, and the limit is $0$.

Under differentiation, constant terms vanish. In any sum $f(x) + c$, the constant contributes nothing to the derivative: $\\frac{d}{dx}[f(x) + c] = f'(x)$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Power Functions`,
    content: `
For any real exponent $n$:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

The rule applies uniformly across exponent types. Positive integers: $\\frac{d}{dx}[x^5] = 5x^4$. Negative integers: $\\frac{d}{dx}[x^{-3}] = -3x^{-4}$. Fractions: $\\frac{d}{dx}[x^{1/2}] = \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$. Irrational exponents: $\\frac{d}{dx}[x^\\pi] = \\pi x^{\\pi - 1}$.

For positive integer $n$, the proof expands $(x+h)^n$ using the binomial theorem. The leading term after cancellation is $nx^{n-1}h$, and dividing by $h$ and taking the limit gives $nx^{n-1}$. All higher-order terms contain $h$ as a factor and vanish in the limit.

@academic[pitfall,aside:true,width:35%:Lowering a negative exponent toward zero
Computing $-3 + 1$ instead of $-3 - 1$ turns $\\frac{d}{dx}[x^{-3}]$ into $-3x^{-2}$, which is $-0.75$ at $x = 2$. The rule always subtracts $1$: the derivative is $-3x^{-4}$, which is $-0.1875$ at $x = 2$.
[Read more](!#pitfall-lowering-a-negative-exponent-toward-zero)]@

Extension to negative and fractional exponents uses the quotient rule and the chain rule respectively, or alternatively [logarithmic differentiation](!/calculus/derivatives/techniques): writing $x^n = e^{n \\ln x}$ and applying the chain rule gives $\\frac{d}{dx}[x^n] = e^{n \\ln x} \\cdot \\frac{n}{x} = x^n \\cdot \\frac{n}{x} = nx^{n-1}$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Polynomials`,
    content: `
A polynomial $p(x) = a_n x^n + a_{n-1}x^{n-1} + \\cdots + a_1 x + a_0$ is differentiated term by term using the power rule, constant multiple rule, and sum rule:

@academic[formula_callout:Polynomials
$$p'(x) = na_n x^{n-1} + (n-1)a_{n-1}x^{n-2} + \\cdots + a_1$$]@

Each term drops its degree by one. The constant term $a_0$ disappears. A polynomial of degree $n$ has a derivative of degree $n - 1$.

Polynomials are [differentiable](!/calculus/derivatives/differentiability) at every real number. Their derivatives are again polynomials, so the process can be repeated indefinitely. After $n$ differentiations, a degree-$n$ polynomial becomes a constant $n! \\cdot a_n$. One more differentiation yields zero, and all subsequent derivatives remain zero. This termination property distinguishes polynomials from transcendental functions, whose derivatives cycle or persist indefinitely.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Trigonometric Functions — Sine and Cosine`,
    content: `
The two fundamental trigonometric derivatives are:`,
  contentAfterRule2: ``,
  contentAfterRule2AfterRule3: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

The sine derivative is proved from the limit definition. Expanding $\\sin(x + h)$ using the angle addition formula gives $\\sin x \\cos h + \\cos x \\sin h$. The difference quotient becomes

@academic[formula_callout:Trigonometric Functions — Sine and Cosine
$$\\frac{\\sin x(\\cos h - 1) + \\cos x \\sin h}{h} = \\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h}$$]@

The [special limits](!/calculus/limits/special) $\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1$ and $\\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = 0$ yield the result: $\\cos x$.`,
    afterProof: `
All the trigonometric formulas on this page measure $x$ in radians. On the unit circle, an angle of $h$ radians cuts off an arc of length exactly $h$, and for small $h$ the height $\\sin h$ of the arc's endpoint is almost the arc itself. That is the geometric content of $\\frac{\\sin h}{h} \\to 1$.

The cosine derivative follows similarly, or by differentiating $\\cos x = \\sin(\\pi/2 - x)$ using the chain rule. The negative sign in $(\\cos x)' = -\\sin x$ is essential and a frequent source of error.

Repeated differentiation cycles with period four: $\\sin x \\to \\cos x \\to -\\sin x \\to -\\cos x \\to \\sin x$. This periodicity extends to [higher-order derivatives](!/calculus/derivatives/higher-order): $\\frac{d^n}{dx^n}[\\sin x] = \\sin(x + n\\pi/2)$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Trigonometric Functions — Tangent, Cotangent, Secant, Cosecant`,
    content: `
The remaining four trigonometric derivatives follow from sine and cosine via the quotient rule or rewriting in terms of sine and cosine.`,
  contentAfterRule4: ``,
  contentAfterRule4AfterRule5: ``,
  contentAfterRule4AfterRule5AfterRule6: ``,
  contentAfterRule4AfterRule5AfterRule6AfterRule7: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

For $\\tan x = \\frac{\\sin x}{\\cos x}$, the quotient rule gives $\\frac{\\cos x \\cdot \\cos x - \\sin x \\cdot (-\\sin x)}{\\cos^2 x} = \\frac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\frac{1}{\\cos^2 x} = \\sec^2 x$.`,
    afterProof: `A pattern runs through the six derivatives: the cofunctions—$\\cos$, $\\cot$, $\\csc$—each carry a negative sign in their derivatives, while $\\sin$, $\\tan$, $\\sec$ do not. This sign pattern is not a coincidence, and it makes a useful memory aid.

Each derivative is valid on the domain of the original function. The derivatives of $\\tan x$ and $\\sec x$ are undefined at $x = \\pi/2 + k\\pi$ (where $\\cos x = 0$). The derivatives of $\\cot x$ and $\\csc x$ are undefined at $x = k\\pi$ (where $\\sin x = 0$).
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Exponential Functions`,
    content: `
The natural exponential function has the unique property of being its own derivative:`,
  contentAfterRule8: `
`,
  contentAfterRule8AfterRule12: `

This self-replicating property is what makes $e$ the natural base for exponential functions.

The proof from the limit definition uses the [special limit](!/calculus/limits/special) $\\lim_{h \\to 0} \\frac{e^h - 1}{h} = 1$. The difference quotient for $e^x$ factors as $e^x \\cdot \\frac{e^h - 1}{h}$, and the limit gives $e^x \\cdot 1 = e^x$.

For a general base $a > 0$, $a \\neq 1$:`,
  contentAfterRule8AfterRule9: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Using the power rule on an exponential
Bringing the exponent down turns $\\frac{d}{dx}[2^x]$ into $x \\cdot 2^{x-1}$, which is $0$ at $x = 0$. The variable is in the exponent, so the derivative is $2^x \\ln 2$, which is $\\ln 2 \\approx 0.693$ at $x = 0$.
[Read more](!#pitfall-using-the-power-rule-on-an-exponential)]@

This follows from rewriting $a^x = e^{x \\ln a}$ and applying the chain rule. The factor $\\ln a$ is constant—it scales the derivative. When $a = e$, $\\ln a = 1$ and the factor disappears, confirming the special role of base $e$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Logarithmic Functions`,
    content: `
The natural logarithm has derivative:`,
  contentAfterRule10: `
This can be derived by [implicit differentiation](!/calculus/derivatives/techniques). If $y = \\ln x$, then $e^y = x$. Differentiating both sides: $e^y \\frac{dy}{dx} = 1$, so $\\frac{dy}{dx} = \\frac{1}{e^y} = \\frac{1}{x}$.`,
    afterProof: `Alternatively, the limit definition gives $\\lim_{h \\to 0} \\frac{\\ln(x+h) - \\ln x}{h} = \\lim_{h \\to 0} \\frac{1}{h}\\ln\\left(\\frac{x+h}{x}\\right) = \\lim_{h \\to 0} \\frac{1}{h}\\ln\\left(1 + \\frac{h}{x}\\right)$, which evaluates to $\\frac{1}{x}$ using the limit definition of $e$.

For a general base $a > 0$, $a \\neq 1$:`,
  afterProofAfterRule11: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the factor ln a
Using $\\frac{1}{x}$ as the derivative of $\\log_{10} x$ gives slope $1$ at $x = 1$. The factor $\\frac{1}{\\ln 10}$ is missing: the derivative is $\\frac{1}{x \\ln 10}$, about $0.434$ at $x = 1$.
[Read more](!#pitfall-dropping-the-factor-ln-a)]@

This follows from the change of base formula $\\log_a x = \\frac{\\ln x}{\\ln a}$ and the constant multiple rule. The natural logarithm gives the simplest derivative—another reason $e$ is the preferred base.

`,
  afterProofAfterRule11AfterRule13: `

This extended form appears frequently in [integration](!/calculus/integrals).
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Summary of Common Derivatives`,
    content: `The complete set of common derivative formulas:

@academic[formula_callout:Summary of Common Derivatives
$$\\frac{d}{dx}[c] = 0 \\qquad \\frac{d}{dx}[x^n] = nx^{n-1}$$]@

@academic[formula_callout:Summary of Common Derivatives
$$\\frac{d}{dx}[\\sin x] = \\cos x \\qquad \\frac{d}{dx}[\\cos x] = -\\sin x$$]@

@academic[formula_callout:Summary of Common Derivatives
$$\\frac{d}{dx}[\\tan x] = \\sec^2 x \\qquad \\frac{d}{dx}[\\cot x] = -\\csc^2 x$$]@

@academic[formula_callout:Summary of Common Derivatives
$$\\frac{d}{dx}[\\sec x] = \\sec x \\tan x \\qquad \\frac{d}{dx}[\\csc x] = -\\csc x \\cot x$$]@

@academic[formula_callout:Summary of Common Derivatives
$$\\frac{d}{dx}[e^x] = e^x \\qquad \\frac{d}{dx}[a^x] = a^x \\ln a$$]@

@academic[formula_callout:Summary of Common Derivatives
$$\\frac{d}{dx}[\\ln x] = \\frac{1}{x} \\qquad \\frac{d}{dx}[\\log_a x] = \\frac{1}{x \\ln a}$$]@

These twelve formulas, combined with the [differentiation rules](!/calculus/derivatives/rules), handle every explicit function built from powers, trigonometric functions, exponentials, and logarithms. Functions involving inverse trigonometric, hyperbolic, or piecewise definitions require the additional formulas collected in [derivatives of special functions](!/calculus/derivatives/special). To check a derivative built from these formulas, type the function into the [Derivative Calculator](!/calculus/calculators/derivative-calculator).

The summary sorts the twelve formulas into four families, two formulas to a line, and the buttons above the cards show one family at a time. Each formula has a line on where it comes from or what to watch for, with a link to the section that derives it, and the conditions on the base or the variable are stated beside the formula they belong to.

The first family holds the constant and the power rule. The trigonometric family pairs each function with its co-function: sine with cosine, tangent with cotangent, secant with cosecant. The exponential family sets the natural exponential beside a general base, and the logarithmic family does the same for the natural and the general logarithm.`,
    formulaSheetAfter: `Each line pairs a formula with a close relative. A co-function follows its partner's rule with the co-functions swapped in and a minus sign added, and a general base follows the natural one with an extra factor, the logarithm of the base, so six formulas and two habits cover all twelve.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for most wrong answers when these formulas are applied. Four of them are marked where they happen in the sections above; the sign of the cosine derivative is the one the sine and cosine section warns against. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip uses a rule outside the functions it covers. A constant such as $e^3$ has derivative $0$, the power rule lowers $-3$ to $-4$, the derivative of $\\cos x$ is $-\\sin x$, an exponential $a^x$ has derivative $a^x \\ln a$, and $\\log_a x$ has derivative $\\frac{1}{x \\ln a}$. A difference quotient with a small step, or a look at whether the graph rises or falls, catches each slip.`,
    link: '',
  },
};


const introContent = {
  id: `intro`,
  title: `The Core Derivative Library`,
  content: `
A small collection of derivative formulas covers the vast majority of differentiation work. Polynomials, trigonometric functions, exponentials, and logarithms appear constantly, and their derivatives should be available from memory. Every more complex derivative—a composition, a product, an implicitly defined relation—ultimately reduces to these building blocks combined through [differentiation rules](!/calculus/derivatives/rules).

Each formula below is provable from the [limit definition](!/calculus/derivatives). For some, the proof is a direct algebraic manipulation of the difference quotient. For others, it requires [special limits](!/calculus/limits/special) such as $\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1$. The proofs confirm the formulas; the formulas replace the proofs in daily computation.
`
};


// FAQ pass: cut four case-A questions — constants, polynomials, sine/cosine
// and the summary each have a heading naming them; the power rule is owned by
// /calculus/derivatives/rules. This page groups formulas under category
// headings ("Exponential Functions") while people search by formula, so the
// specific formulas kept below match no heading. Two invented from the
// general-base results buried in closing paragraphs.
// FAQ pass 2026-10-31: kept all four. Added the base-10 logarithm (the
// general-logarithm formula and its pitfall) and the minus signs on the
// cofunction derivatives (one sentence under the tangent-to-cosecant
// section says the pattern is no coincidence but never says why). Radians
// left to /trigonometry/degrees-radians, which already asks it.
const faqQuestions = {
  obj1: {
    question: "What is the derivative of e^x?",
    answer: "It is e^x — the natural exponential is its own derivative. No other function has this property except constant multiples Ce^x, and that self-replication is what makes e the natural base. The proof factors the difference quotient as e^x · (e^h − 1)/h and applies the [special limit](!/calculus/limits/special) (e^h − 1)/h → 1.",
    sectionId: "6"
  },
  obj2: {
    question: "What is the derivative of ln x?",
    answer: "It is 1/x. The quickest derivation is implicit: if y = ln x then e^y = x, and differentiating gives e^y · dy/dx = 1, so dy/dx = 1/e^y = 1/x. The extended form ln|x| has the same derivative 1/x for every x ≠ 0, which is why it appears throughout [integration](!/calculus/integrals).",
    sectionId: "7"
  },
  obj3: {
    question: "What is the derivative of a^x?",
    answer: "For any base a > 0 with a ≠ 1, the derivative is a^x · ln a. It follows from rewriting a^x as e^(x ln a) and applying the chain rule, which leaves the constant factor ln a scaling the result. When a = e the factor becomes ln e = 1 and disappears — the reason base e is treated as the natural choice.",
    sectionId: "6"
  },
  obj4: {
    question: "What is the derivative of tan x?",
    answer: "It is sec²x. Writing tan x as sin x / cos x and applying the quotient rule gives (cos x · cos x − sin x · (−sin x)) / cos²x, whose numerator collapses to cos²x + sin²x = 1 by the Pythagorean identity, leaving 1/cos²x = sec²x. The companion results are cot′ = −csc²x, sec′ = sec x tan x and csc′ = −csc x cot x.",
    sectionId: "5"
  },
  obj5: {
    question: "What is the derivative of log base 10 of x?",
    answer: "It is $\\frac{1}{x \\ln 10}$, about $\\frac{0.434}{x}$. By the change of base formula $\\log_{10} x = \\frac{\\ln x}{\\ln 10}$, so it is the natural logarithm times the constant $\\frac{1}{\\ln 10}$, and its derivative is $\\frac{1}{x}$ times the same constant. Writing just $\\frac{1}{x}$ gives slope $1$ at $x = 1$ instead of $0.434$; only base $e$ has no extra factor.",
    sectionId: "7"
  },
  obj6: {
    question: "Why do the derivatives of cos, cot and csc have a minus sign?",
    answer: "Because each cofunction is its partner with the angle reflected: $\\cos x = \\sin\\left(\\frac{\\pi}{2} - x\\right)$, $\\cot x = \\tan\\left(\\frac{\\pi}{2} - x\\right)$ and $\\csc x = \\sec\\left(\\frac{\\pi}{2} - x\\right)$. The chain rule multiplies by the derivative of $\\frac{\\pi}{2} - x$, which is $-1$. So $(\\cos x)' = -\\cos\\left(\\frac{\\pi}{2} - x\\right) = -\\sin x$, and the same step turns $\\sec^2$ into $-\\csc^2$ and $\\sec \\tan$ into $-\\csc \\cot$.",
    sectionId: "5"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Common Derivatives",
    "description": "Essential derivative formulas: constants, power rule, polynomials, trigonometric functions (sin, cos, tan, sec), exponentials (e^x, a^x), and logarithms (ln x, log_a x).",
    "url": "https://www.learnmathclass.com/calculus/derivatives/common",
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
      "name": "Common Derivatives"
    },
    "teaches": [
      "Derivatives of constants and power functions",
      "Polynomial differentiation",
      "Trigonometric function derivatives",
      "Exponential function derivatives",
      "Logarithmic function derivatives",
      "Complete derivative formula table"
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
        "name": "Common Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives/common"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    quotTable: ciQuotTable,
  };

  const demoUnits = {
    power: demoUnitFrame({
      svg: functionDerivativeDiagrams.quadratic,
      caption: 'f(x) = x&#178; and f&#8242;(x) = 2x, marked at x = 1',
      text: 'The upper curve is the function, the lower one its derivative, and at x = 1 the marker reads f&#8242;(1) = 2, the slope of the parabola there. The derivative is a straight line because bringing the exponent down leaves degree one: that is the power rule drawn out. Move the marker and watch the slope of the parabola track the height of the line on the',
      href: '/calculus/visual-tools/derivative',
      linkText: 'derivative explorer',
    }),
    trig: demoUnitFrame({
      svg: functionDerivativeDiagrams.sine,
      caption: 'f(x) = sin x and f&#8242;(x) = cos x, marked at x = 1',
      text: 'The derivative curve peaks where the sine climbs fastest, at x = 0, and crosses zero where the sine tops out, at &#960;/2: the cosine is the sine&#8217;s slope read off point by point. At x = 1 the marker reads cos 1 &#8776; 0.54. Slide the marker to a peak of the sine and watch the derivative hit zero on the',
      href: '/calculus/visual-tools/derivative',
      linkText: 'derivative explorer',
    }),
    exp: demoUnitFrame({
      svg: functionDerivativeDiagrams.exponential,
      caption: 'f(x) = e&#739; and f&#8242;(x) = e&#739; coincide',
      text: 'The two curves lie exactly on top of each other: at every x the slope of e&#739; equals its height, so at x = 1 both readings are e &#8776; 2.72. No other function has this property, which is why e is the natural base. Check any point and see the two readouts agree on the',
      href: '/calculus/visual-tools/derivative',
      linkText: 'derivative explorer',
    }),
    log: demoUnitFrame({
      svg: functionDerivativeDiagrams.logarithm,
      caption: 'f(x) = ln x and f&#8242;(x) = 1/x, marked at x = 1',
      text: 'The logarithm climbs steeply near zero and flattens as x grows, and its derivative curve 1/x records exactly that: large on the left, small on the right, equal to 1 at x = 1 where the marker sits. Move the marker toward zero and watch the slope reading run away on the',
      href: '/calculus/visual-tools/derivative',
      linkText: 'derivative explorer',
    }),
  };

  const commonDerivativesOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Twelve derivatives in five families',
    preface: 'Every derivative on this page belongs to one of five families. Learn the family and the members follow.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'The building blocks',
    conclusion: 'These twelve are the starting points; the [derivative rules](!/calculus/derivatives/rules) combine them into the derivative of almost any function.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Common derivatives', children: [
        { id: 'c', name: 'Constant', children: [
          { id: 'c1', name: 'c', example: '0' },
        ] },
        { id: 'p', name: 'Power', children: [
          { id: 'p1', name: 'xⁿ', def: 'n ∈ ℝ', example: 'n · xⁿ⁻¹' },
        ] },
        { id: 't', name: 'Trigonometric', children: [
          { id: 't1', name: 'sin x', example: 'cos x' },
          { id: 't2', name: 'cos x', example: '−sin x' },
          { id: 't3', name: 'tan x', example: 'sec² x' },
          { id: 't4', name: 'cot x', example: '−csc² x' },
          { id: 't5', name: 'sec x', example: 'sec x · tan x' },
          { id: 't6', name: 'csc x', example: '−csc x · cot x' },
        ] },
        { id: 'e', name: 'Exponential', children: [
          { id: 'e1', name: 'eˣ', example: 'eˣ' },
          { id: 'e2', name: 'aˣ', def: 'a > 0, a ≠ 1', example: 'aˣ · ln a' },
        ] },
        { id: 'l', name: 'Logarithmic', children: [
          { id: 'l1', name: 'ln x', def: 'x > 0', example: '1 / x' },
          { id: 'l2', name: 'logₐ x', def: 'a > 0, a ≠ 1', example: '1 / (x · ln a)' },
        ] },
      ] },
    ],
  };

  // MistakeFix batch 13, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'applying-the-power-rule-to-a-constant', name: `Applying the power rule to a constant`, errorAt: 0,
        what: `A constant written as a power, such as $e^3$, $\\pi^2$ or $5^4$, is differentiated as if its base were the variable.`,
        wrong: [`$\\frac{d}{dx}[e^3] = 3e^2$, by the power rule.`],
        right: [`$e^3 \\approx 20.09$ is a fixed number; nothing in it depends on $x$. By the constant rule, $\\frac{d}{dx}[e^3] = 0$.`],
        why: `The expression has the shape "something to a power", and the power rule is matched by shape. The rule is about $x^n$, where the base is the variable and the exponent is fixed.`,
        check: `Look for $x$. If the expression contains no $x$, its graph is a horizontal line and the derivative is $0$.` },
      { id: 'lowering-a-negative-exponent-toward-zero', name: `Lowering a negative exponent toward zero`, errorAt: 0,
        what: `With a negative exponent, $1$ is added to it instead of subtracted, so the new exponent moves toward zero.`,
        wrong: [`$\\frac{d}{dx}[x^{-3}] = -3x^{-3 + 1} = -3x^{-2}$. At $x = 2$ this gives $-\\frac{3}{4} = -0.75$.`],
        right: [`The rule gives $n - 1$, and $-3 - 1 = -4$. So $\\frac{d}{dx}[x^{-3}] = -3x^{-4}$, and at $x = 2$ this is $-\\frac{3}{16} = -0.1875$.`],
        why: `For positive exponents, subtracting $1$ makes the exponent smaller in size, and that habit is carried over. For negative exponents, subtracting $1$ makes the exponent larger in size.`,
        check: `Compute a difference quotient. For $f(x) = x^{-3}$, $\\frac{f(2.001) - f(2)}{0.001} \\approx -0.1873$, close to $-0.1875$ and far from $-0.75$.` },
      { id: 'dropping-the-minus-sign-on-the-cosine-derivative', name: `Dropping the minus sign on the cosine derivative`, errorAt: 0,
        what: `The derivative of $\\cos x$ is written as $\\sin x$, without the minus sign, by analogy with $\\frac{d}{dx}[\\sin x] = \\cos x$.`,
        wrong: [`$\\frac{d}{dx}[\\cos x] = \\sin x$, so the slope of $\\cos x$ at $x = \\frac{\\pi}{2}$ is $\\sin \\frac{\\pi}{2} = 1$.`],
        right: [`$\\frac{d}{dx}[\\cos x] = -\\sin x$, so the slope at $x = \\frac{\\pi}{2}$ is $-1$.`],
        why: `The two formulas are learned as a pair, and the pair looks symmetric. It is not: going from sine to cosine keeps the sign, going from cosine to sine changes it.`,
        check: `Think of the graph. Between $0$ and $\\pi$ the cosine falls from $1$ to $-1$, so its slope there must be negative, and $-\\sin x$ is negative on that interval.` },
      { id: 'using-the-power-rule-on-an-exponential', name: `Using the power rule on an exponential`, errorAt: 0,
        what: `In $2^x$ the variable is the exponent, but the power rule is applied as if it were $x^n$: the exponent is brought down and lowered by one.`,
        wrong: [`$\\frac{d}{dx}[2^x] = x \\cdot 2^{x - 1}$. At $x = 0$ this gives $0$.`],
        right: [`The exponential rule applies. $\\frac{d}{dx}[2^x] = 2^x \\ln 2$, and at $x = 0$ this is $\\ln 2 \\approx 0.693$.`],
        why: `$x^2$ and $2^x$ use the same symbols, and the power rule is the first rule learned, so it is applied by habit.`,
        check: `Compute a difference quotient at $x = 0$. $\\frac{2^{0.001} - 2^0}{0.001} \\approx 0.6934$, which is not $0$. An exponential with a base above $1$ is always increasing, so its slope cannot be $0$ anywhere.` },
      { id: 'dropping-the-factor-ln-a', name: `Dropping the factor ln a`, errorAt: 0,
        what: `The derivative of $\\log_a x$ is written as $\\frac{1}{x}$, the formula for the natural logarithm, for every base.`,
        wrong: [`$\\frac{d}{dx}[\\log_{10} x] = \\frac{1}{x}$, so the slope at $x = 1$ is $1$.`],
        right: [`$\\log_{10} x = \\frac{\\ln x}{\\ln 10}$, so $\\frac{d}{dx}[\\log_{10} x] = \\frac{1}{x \\ln 10}$. At $x = 1$ this is $\\frac{1}{\\ln 10} \\approx 0.434$.`],
        why: `$\\frac{1}{x}$ is the logarithm derivative used most often, and the base is easy to overlook.`,
        check: `Compute a difference quotient at $x = 1$. $\\frac{\\log_{10} 1.001 - \\log_{10} 1}{0.001} \\approx 0.4341$, close to $0.434$ and not $1$. Only for base $e$, where $\\ln e = 1$, is the derivative exactly $\\frac{1}{x}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'power', name: 'Constant and power', sub: 'The two rules that handle every polynomial term by term.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[c] = 0$', text: 'A constant has a horizontal graph, so its slope is zero everywhere, as [constant functions](!#1) shows.' },
         { formula: '$\\displaystyle \\frac{d}{dx}[x^n] = nx^{n-1}$', text: 'Valid for every real exponent $n$; the exponent comes down and drops by one, from [power functions](!#2).' }],
      ] },
      { id: 'trig', name: 'Trigonometric', sub: 'Six functions in pairs; every co-function derivative carries a minus sign.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\sin x] = \\cos x$', text: 'The slope of the sine curve is the cosine, as [sine and cosine](!#4) proves from the limit definition.' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\cos x] = -\\sin x$', text: 'The minus sign is where most slips happen; see [sine and cosine](!#4).' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\tan x] = \\sec^2 x$', text: 'Found with the quotient rule on $\\sin x / \\cos x$ in [tangent, cotangent, secant, cosecant](!#5).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\cot x] = -\\csc^2 x$', text: 'The co-function version of the tangent rule, with a minus sign ([the same section](!#5)).' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\sec x] = \\sec x \\tan x$', text: 'Secant is $1/\\cos x$, and differentiating it gives this product, as [the tangent family](!#5) shows.' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\csc x] = -\\csc x \\cot x$', text: 'The co-function version of the secant rule, again with a minus sign ([the same section](!#5)).' }],
      ] },
      { id: 'exp', name: 'Exponential', sub: 'Bases other than $e$ pick up the constant factor $\\ln a$.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[e^x] = e^x$', text: 'The natural exponential is its own derivative, as [exponential functions](!#6) explains.' },
         { formula: '$\\displaystyle \\frac{d}{dx}[a^x] = a^x \\ln a$', text: 'For a base $a > 0$, $a \\neq 1$; rewriting $a^x = e^{x \\ln a}$ in [exponential functions](!#6) gives the factor.' }],
      ] },
      { id: 'log', name: 'Logarithmic', sub: 'Logarithms differentiate to reciprocals, not to other logarithms.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\ln x] = \\frac{1}{x}$', text: 'For $x > 0$; the natural logarithm has the simplest slope, as [logarithmic functions](!#7) shows.' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\log_a x] = \\frac{1}{x \\ln a}$', text: 'For a base $a > 0$, $a \\neq 1$; changing the base to $e$ in [logarithmic functions](!#7) brings in $\\ln a$.' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "The power rule for any real exponent" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\frac{d}{dx}[x^n] = nx^{n-1}$ for any real exponent $n$' },
    steps: [
      { math: '$x^n = e^{n \\ln x}$', tag: 'rewrite', why: 'Write the power as an exponential' },
      { math: '$\\frac{d}{dx}[x^n] = e^{n \\ln x} \\cdot \\frac{n}{x}$', tag: 'chain rule', key: true, why: 'Apply the chain rule' },
      { math: '$= x^n \\cdot \\frac{n}{x}$', tag: 'rewrite', why: '$e^{n \\ln x}$ is $x^n$ again' },
      { math: '$= nx^{n-1}$', tag: 'simplify', why: 'Divide $x^n$ by $x$' },
    ],
    conclusion: { text: '$\\frac{d}{dx}[x^n] = nx^{n-1}$' },
  };

  // ProofSteps 2026-11-08: "Proving the derivative of sine" (stepper), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\frac{d}{dx}[\\sin x] = \\cos x$' },
    steps: [
      { action: 'Expand the sine of a sum', math: '$\\sin(x + h) = \\sin x \\cos h + \\cos x \\sin h$', why: 'The angle addition formula.' },
      { action: 'Form the difference quotient', math: '$\\displaystyle\\frac{\\sin x(\\cos h - 1) + \\cos x \\sin h}{h}$', why: 'The quotient from the limit definition, with $\\sin(x + h)$ expanded.' },
      { action: 'Split into two terms', math: '$\\displaystyle= \\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h}$' },
      { action: 'Let $h \\to 0$', math: '$\\displaystyle\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1 \\qquad \\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = 0$', why: 'These two special limits yield the result: $\\cos x$.' },
    ],
    conclusion: { text: '$\\frac{d}{dx}[\\sin x] = \\cos x$' },
  };

  // ProofSteps 2026-11-08: "Differentiating tangent with the quotient rule" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\frac{d}{dx}[\\tan x] = \\sec^2 x$' },
    steps: [
      { math: '$\\tan x = \\frac{\\sin x}{\\cos x}$', tag: 'rewrite', why: 'Write tangent as a quotient' },
      { math: '$\\frac{\\cos x \\cdot \\cos x - \\sin x \\cdot (-\\sin x)}{\\cos^2 x}$', tag: 'quotient rule', why: 'The quotient rule gives this derivative' },
      { math: '$= \\dfrac{\\cos^2 x + \\sin^2 x}{\\cos^2 x}$', tag: 'simplify', why: 'Simplify the numerator' },
      { math: '$= \\dfrac{1}{\\cos^2 x}$', tag: 'identity', key: true, why: '$\\cos^2 x + \\sin^2 x = 1$' },
      { math: '$= \\sec^2 x$', tag: 'rewrite', why: '$\\sec x = \\frac{1}{\\cos x}$' },
    ],
    conclusion: { text: '$\\frac{d}{dx}[\\tan x] = \\sec^2 x$' },
  };

  // ProofSteps 2026-11-08: "Deriving the derivative of ln x" (chain), from the page's own formulas.
  const proofStepsData4 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$' },
    steps: [
      { math: '$y = \\ln x$', tag: 'let', why: 'Name the function' },
      { math: '$e^y = x$', tag: 'invert', why: 'The same relation, written with the exponential' },
      { math: '$e^y \\frac{dy}{dx} = 1$', tag: 'differentiate', key: true, why: 'Differentiate both sides (implicit differentiation)' },
      { math: '$\\frac{dy}{dx} = \\frac{1}{e^y}$', tag: 'solve', why: 'Divide by $e^y$' },
      { math: '$= \\frac{1}{x}$', tag: 'substitute', why: 'Replace $e^y$ by $x$' },
    ],
    conclusion: { text: '$\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$' },
  };

  return {
  props: {
    pageTheorems,
    proofStepsData4,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    commonDerivativesOutline,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Common Derivatives: Formulas & Examples | Learn Math Class",
      description: "Essential derivative formulas: constants, power rule, polynomials, trigonometric functions (sin, cos, tan, sec), exponentials (e^x, a^x), and logarithms (ln x, log_a x).",
      keywords: keyWords.join(", "),
      url: "/calculus/derivatives/common",
      name: "Common Derivatives"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  proofStepsData4, proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,commonDerivativesOutline, seoData, sectionsContent, introContent, obj2Table, obj5Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A quantity that never changes has no rate of change: a car parked for an hour covers 0 km per hour.`,
        content: [
          `Check this against the limit definition of the derivative for $f(x) = 5$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For f(x) = 5, every difference quotient is already 0, before any limit is taken.`,
        content: [
          ciTable('quotTable'),
          `The output never moves, so the numerator is always $0$, whatever the size of $h$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `A horizontal line has slope zero everywhere.`,
        content: [
          `The graph of a constant function is a horizontal line. Every secant line through two points on it has slope zero, so the tangent line at every point also has slope zero. From the limit definition, the difference quotient $\\frac{c - c}{h} = 0$ for all $h \\neq 0$, and the limit is $0$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Constant rule:** the derivative of any constant function is zero, $\\frac{d}{dx}[c] = 0$.`,
        formula: [
          `For any constant $c$:`,
          <Theorem key={'thm-constant-rule'} id="constant-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@`,
        ],
        footer: `So $\\frac{d}{dx}[5] = 0$ and $\\frac{d}{dx}[\\pi^2] = 0$.`,
      },
      {
        id: 'kind',
        lead: `Constant terms disappear when a sum is differentiated.`,
        content: [
          `Under differentiation, constant terms vanish. In any sum $f(x) + c$, the constant contributes nothing to the derivative: $\\frac{d}{dx}[f(x) + c] = f'(x)$.`,
          `So $x^2$ and $x^2 + 5$ have the same derivative, $2x$: their graphs differ only by a vertical shift.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A number written as a power is still a number.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Applying the power rule to a constant
Reading $e^3$ as a power and writing $\\frac{d}{dx}[e^3] = 3e^2$ treats a number as a function of $x$. $e^3 \\approx 20.09$ is a constant, so its derivative is $0$.
[Read more](!#pitfall-applying-the-power-rule-to-a-constant)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the derivatives of power functions, polynomials, the trigonometric functions, exponential and logarithmic functions, a summary and common pitfalls.`,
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
          <Theorem key={'thm-power-rule'} id="power-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-power-rule-real-exponent-proof'}
            id="power-rule-real-exponent-proof"
            title="The power rule for any real exponent"
            source="/calculus/derivatives/common"
            related={false}
            before={"The logarithmic route to the power rule, one line at a time, with the reason for each step beside it."}
            after={"The chain rule does the work: once $x^n$ is written as $e^{n \\ln x}$, the exponent $n$ is only a constant factor in $n \\ln x$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          <DiagramFrame
            key={'feature-matrix-common-power-functions-matrix'}
            id="common-power-functions-matrix"
            title="Power Functions"
            source="/calculus/derivatives/common"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
                  <div key={'unit-power'} dangerouslySetInnerHTML={{ __html: demoUnits.power }} />,
          `Every polynomial derivative is this picture repeated term by term.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-derivative-sin'} id="derivative-sin" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <Theorem key={'thm-derivative-cos'} id="derivative-cos" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2AfterRule3,
          <DiagramFrame
            key={'proof-steps-sine-derivative-proof'}
            id="sine-derivative-proof"
            title="Proving the derivative of sine"
            source="/calculus/derivatives/common"
            related={false}
            before={"The proof from the limit definition, one step per screen: use Next and Back to move through it."}
            after={"Everything rests on the two special limits; the rest is the angle addition formula and a regrouping of terms."}
          >
            <ProofSteps data={proofStepsData2} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj4.afterProof,
                  <div key={'unit-trig'} dangerouslySetInnerHTML={{ __html: demoUnits.trig }} />,
          `The quarter-period shift between a function and its derivative is the whole content of these two formulas.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-derivative-tan'} id="derivative-tan" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule4,
          <Theorem key={'thm-derivative-cot'} id="derivative-cot" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule4AfterRule5,
          <Theorem key={'thm-derivative-sec'} id="derivative-sec" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule4AfterRule5AfterRule6,
          <Theorem key={'thm-derivative-csc'} id="derivative-csc" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule4AfterRule5AfterRule6AfterRule7,
          <DiagramFrame
            key={'proof-steps-tangent-derivative-proof'}
            id="tangent-derivative-proof"
            title="Differentiating tangent with the quotient rule"
            source="/calculus/derivatives/common"
            related={false}
            before={"The quotient rule applied to $\\tan x = \\frac{\\sin x}{\\cos x}$, one equality per line."}
            after={"The identity $\\cos^2 x + \\sin^2 x = 1$ is the decisive step: it collapses the numerator to $1$."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          <DiagramFrame
            key={'feature-matrix-common-trigonometric-functions-tangent-cotangent-matrix'}
            id="common-trigonometric-functions-tangent-cotangent-matrix"
            title="Trigonometric Functions — Tangent, Cotangent, Secant, Cosecant"
            source="/calculus/derivatives/common"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:Every trigonometric derivative comes from those of sine and cosine, through the quotient rule.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-derivative-exp'} id="derivative-exp" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule8,
          <Theorem key={'thm-exp-ode-solutions'} id="exp-ode-solutions" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-zero-derivative-constant'} id="zero-derivative-constant" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule8AfterRule12,
          <Theorem key={'thm-derivative-exp-general'} id="derivative-exp-general" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule8AfterRule9,
                  <div key={'unit-exp'} dangerouslySetInnerHTML={{ __html: demoUnits.exp }} />,
          `Every other exponential differs from its derivative only by the constant factor ln a.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-derivative-ln'} id="derivative-ln" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule10,
          <DiagramFrame
            key={'proof-steps-natural-log-derivative-proof'}
            id="natural-log-derivative-proof"
            title="Deriving the derivative of ln x"
            source="/calculus/derivatives/common"
            related={false}
            before={"The implicit differentiation above, one line at a time."}
            after={"The logarithm is never differentiated directly: the work is done by $e^y$, whose derivative is known, and $e^y = x$ turns the answer back into $x$."}
          >
            <ProofSteps data={proofStepsData4} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj7.afterProof,
          <Theorem key={'thm-derivative-log-general'} id="derivative-log-general" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.afterProofAfterRule11,
          <Theorem key={'thm-derivative-ln-abs'} id="derivative-ln-abs" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.afterProofAfterRule11AfterRule13,
                  <div key={'unit-log'} dangerouslySetInnerHTML={{ __html: demoUnits.log }} />,
          `The reciprocal derivative is what makes the logarithm the antiderivative of 1/x.`,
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
            id="common-derivative-formula-summary"
            title="Common derivatives"
            source="/calculus/derivatives/common"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj8-diagram'}
            id="common-derivatives-outline"
            title="Common derivatives by family"
            source="/calculus/derivatives/common"
          >
            <TaxonomyOutline data={commonDerivativesOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
            id="common-derivative-pitfalls"
            title="Common pitfalls with common derivatives"
            source="/calculus/derivatives/common"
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
        title:`Common Derivatives FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Common Derivatives</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/derivatives/common" />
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