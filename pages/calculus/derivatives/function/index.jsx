// tables-optimized: v4 | 2026-05-24 | 3 tables (obj6 aggregation, obj7 aggregation, obj8 summary capstone)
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
import functionDerivativeDiagrams from '@/app/components/functions/derivative/functionDerivativeDiagrams'
import NestedContainment from '@/app/components/infographics/NestedContainment/NestedContainment'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import derivativesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-derivatives'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "From the slope at one point to the derivative as a whole function f'(x). The page computes f' from the definition, shows how to sketch f' from the graph of f and back, reads the derivative as a rate of change, and explains what can and cannot be said about the continuity of f', including Darboux's theorem.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="6" width="72" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="6" y1="21" x2="74" y2="21" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="8" x2="8" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M6.0 21.0 L6.8 20.2 L7.7 19.4 L8.6 18.7 L9.4 17.9 L10.2 17.2 L11.1 16.4 L11.9 15.8 L12.8 15.1 L13.7 14.5 L14.5 13.9 L15.4 13.4 L16.2 12.9 L17.1 12.5 L17.9 12.1 L18.8 11.7 L19.6 11.5 L20.4 11.3 L21.3 11.1 L22.2 11.0 L23.0 11.0 L23.8 11.0 L24.7 11.1 L25.6 11.3 L26.4 11.5 L27.2 11.8 L28.1 12.1 L28.9 12.5 L29.8 12.9 L30.6 13.4 L31.5 14.0 L32.3 14.6 L33.2 15.2 L34.0 15.8 L34.9 16.5 L35.8 17.2 L36.6 18.0 L37.5 18.7 L38.3 19.5 L39.2 20.3 L40.0 21.1 L40.9 21.9 L41.7 22.7 L42.5 23.4 L43.4 24.2 L44.2 24.9 L45.1 25.6 L45.9 26.3 L46.8 27.0 L47.6 27.6 L48.5 28.1 L49.4 28.7 L50.2 29.2 L51.0 29.6 L51.9 30.0 L52.8 30.3 L53.6 30.5 L54.4 30.8 L55.3 30.9 L56.2 31.0 L57.0 31.0 L57.9 31.0 L58.7 30.9 L59.5 30.7 L60.4 30.5 L61.3 30.2 L62.1 29.8 L62.9 29.5 L63.8 29.0 L64.7 28.5 L65.5 28.0 L66.3 27.4 L67.2 26.8 L68.0 26.1 L68.9 25.4 L69.8 24.7 L70.6 23.9 L71.5 23.2 L72.3 22.4 L73.1 21.6 L74.0 20.8" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="70" y="14" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">f</text><rect x="4" y="40" width="72" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="6" y1="55" x2="74" y2="55" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="42" x2="8" y2="68" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M6.0 45.0 L6.8 45.0 L7.7 45.1 L8.6 45.3 L9.4 45.5 L10.2 45.8 L11.1 46.1 L11.9 46.5 L12.8 46.9 L13.7 47.4 L14.5 47.9 L15.4 48.5 L16.2 49.1 L17.1 49.8 L17.9 50.5 L18.8 51.2 L19.6 51.9 L20.4 52.7 L21.3 53.5 L22.2 54.3 L23.0 55.0 L23.8 55.8 L24.7 56.6 L25.6 57.4 L26.4 58.1 L27.2 58.9 L28.1 59.6 L28.9 60.3 L29.8 60.9 L30.6 61.5 L31.5 62.1 L32.3 62.6 L33.2 63.1 L34.0 63.6 L34.9 63.9 L35.8 64.3 L36.6 64.5 L37.5 64.7 L38.3 64.9 L39.2 65.0 L40.0 65.0 L40.9 65.0 L41.7 64.9 L42.5 64.7 L43.4 64.5 L44.2 64.2 L45.1 63.9 L45.9 63.5 L46.8 63.0 L47.6 62.5 L48.5 62.0 L49.4 61.4 L50.2 60.8 L51.0 60.1 L51.9 59.4 L52.8 58.7 L53.6 58.0 L54.4 57.2 L55.3 56.4 L56.2 55.7 L57.0 54.9 L57.9 54.1 L58.7 53.3 L59.5 52.5 L60.4 51.8 L61.3 51.0 L62.1 50.3 L62.9 49.7 L63.8 49.0 L64.7 48.4 L65.5 47.8 L66.3 47.3 L67.2 46.8 L68.0 46.4 L68.9 46.0 L69.8 45.7 L70.6 45.4 L71.5 45.2 L72.3 45.1 L73.1 45.0 L74.0 45.0" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="70" y="48" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">f&#8242;</text><text x="40" y="78" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">f&#8242; is a function too</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("The Derivative as Rate of Change"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Context","features":[{"id":"c1","name":"Quantity f","type":"text"},{"id":"c2","name":"Derivative f'","type":"text"},{"id":"c3","name":"What f' reveals","type":"text"}],"items":[{"id":"r1","name":"General","values":{"c1":"quantity as a function of x","c2":"instantaneous rate of change at each x","c3":"where the quantity accelerates, plateaus, or reverses"}},{"id":"r2","name":"Kinematics","values":{"c1":"position s(t)","c2":"velocity s'(t)","c3":"stops (zeros), reversals (sign changes), maximum speed (extrema)"}},{"id":"r3","name":"Economics","values":{"c1":"total cost C(x)","c2":"marginal cost C'(x)","c3":"whether production costs are accelerating or stabilizing"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSteps } from '@/app/components/graph-studio/lesson'
import { sceneSteps } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: How f and f' Correspond"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Behavior of f","features":[{"id":"c1","name":"Corresponding behavior of f'","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"f is increasing","values":{"c1":"f'(x) ≥ 0","c2":"graph of f' lies on or above the x-axis"}},{"id":"r2","name":"f is decreasing","values":{"c1":"f'(x) ≤ 0","c2":"graph of f' lies on or below the x-axis"}},{"id":"r3","name":"f has a local extremum at a","values":{"c1":"f'(a) = 0, or f' undefined at a","c2":"horizontal tangent on f when f'(a) = 0 (corner or cusp when f' is undefined)"}},{"id":"r4","name":"f has a local maximum","values":{"c1":"f' changes sign + → − (sufficient, not necessary)","c2":"f' crosses zero from above, or jumps from + to − at a corner or cusp"}},{"id":"r5","name":"f has a local minimum","values":{"c1":"f' changes sign − → + (sufficient, not necessary)","c2":"f' crosses zero from below, or jumps from − to + at a corner or cusp"}},{"id":"r6","name":"f is steep at a","values":{"c1":"|f'(a)| is large","c2":"f' graph far from the x-axis"}},{"id":"r7","name":"f is nearly flat at a","values":{"c1":"f'(a) ≈ 0","c2":"f' graph near the x-axis"}},{"id":"r8","name":"f is linear on an interval","values":{"c1":"f' is constant on that interval","c2":"horizontal segment on the graph of f'"}},{"id":"r9","name":"f is concave up","values":{"c1":"f' is increasing","c2":"slope of f is rising"}},{"id":"r10","name":"f is concave down","values":{"c1":"f' is decreasing","c2":"slope of f is falling"}},{"id":"r11","name":"f has an inflection point at a","values":{"c1":"f' has a local extremum at a","c2":"concavity of f flips"}},{"id":"r12","name":"f shifted vertically by C","values":{"c1":"f' is unchanged","c2":"vertical translation is invisible to the derivative"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Continuity of the Derivative"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Class","features":[{"id":"c1","name":"Definition","type":"text"},{"id":"c2","name":"Behavior of f'","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Continuous (C⁰)","values":{"c1":"f continuous on its domain","c2":"may not exist at every point","c3":"|x| — continuous, not differentiable at 0"}},{"id":"r2","name":"[Differentiable](!/calculus/derivatives/differentiability)","values":{"c1":"f' exists at every point of the domain","c2":"exists, but may itself be discontinuous","c3":"x² sin(1/x) extended by f(0)=0"}},{"id":"r3","name":"Continuously differentiable (C¹)","values":{"c1":"f differentiable and f' continuous","c2":"continuous on the whole domain","c3":"polynomials, sin x, eˣ"}},{"id":"r4","name":"Smooth (C∞)","values":{"c1":"all higher derivatives exist and are continuous","c2":"itself C∞ — infinitely differentiable","c3":"polynomials, eˣ, sin x, cos x"}}]};


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/derivatives/function')
const keyWords = [
  "derivative function",
  "derivative as a function",
  "graphing derivatives",
  "graph f prime from f",
  "derivative function definition",
  "rate of change function",
  "domain of derivative",
  "continuity of derivative",
  "Darboux theorem",
  "derivative graph relationship",
  "f and f prime",
  "derivative from limit",
  "slope function calculus",
  "derivative function examples"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj6 — aggregation: derivative as rate of change across domains
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Context</th>
      <th style="${tableHeaders.aggregation}">Quantity f</th>
      <th style="${tableHeaders.aggregation}">Derivative f&apos;</th>
      <th style="${tableHeaders.aggregation}">What f&apos; reveals</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quantity as a function of x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">instantaneous rate of change at each x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">where the quantity accelerates, plateaus, or reverses</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Kinematics</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">position s(t)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">velocity s&apos;(t)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stops (zeros), reversals (sign changes), maximum speed (extrema)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Economics</td>
      <td style="padding: 12px 15px; color: #34495e;">total cost C(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">marginal cost C&apos;(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">whether production costs are accelerating or stabilizing</td>
    </tr>
  </tbody>
</table>
`

// obj7 — aggregation: smoothness hierarchy and behavior of f'
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Class</th>
      <th style="${tableHeaders.aggregation}">Definition</th>
      <th style="${tableHeaders.aggregation}">Behavior of f&apos;</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous (C⁰)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f continuous on its domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may not exist at every point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x| — continuous, not differentiable at 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/differentiability" style="${linkStyle}">Differentiable</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; exists at every point of the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exists, but may itself be discontinuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² sin(1/x) extended by f(0)=0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuously differentiable (C¹)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f differentiable and f&apos; continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous on the whole domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">polynomials, sin x, eˣ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Smooth (C∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">all higher derivatives exist and are continuous</td>
      <td style="padding: 12px 15px; color: #34495e;">itself C∞ — infinitely differentiable</td>
      <td style="padding: 12px 15px; color: #34495e;">polynomials, eˣ, sin x, cos x</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: the f ↔ f' dictionary
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Behavior of f</th>
      <th style="${tableHeaders.summary}">Corresponding behavior of f&apos;</th>
      <th style="${tableHeaders.summary}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(x) ≥ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph of f&apos; lies on or above the x-axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is decreasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(x) ≤ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph of f&apos; lies on or below the x-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f has a local extremum at a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(a) = 0, or f&apos; undefined at a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal tangent on f when f&apos;(a) = 0 (corner or cusp when f&apos; is undefined)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f has a local maximum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; changes sign + → − (sufficient, not necessary)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; crosses zero from above, or jumps from + to − at a corner or cusp</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f has a local minimum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; changes sign − → + (sufficient, not necessary)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; crosses zero from below, or jumps from − to + at a corner or cusp</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is steep at a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|f&apos;(a)| is large</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; graph far from the x-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is nearly flat at a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(a) ≈ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; graph near the x-axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is linear on an interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; is constant on that interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal segment on the graph of f&apos;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is concave up</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; is increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slope of f is rising</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f is concave down</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; is decreasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slope of f is falling</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f has an inflection point at a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos; has a local extremum at a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">concavity of f flips</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">f shifted vertically by C</td>
      <td style="padding: 12px 15px; color: #34495e;">f&apos; is unchanged</td>
      <td style="padding: 12px 15px; color: #34495e;">vertical translation is invisible to the derivative</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   // ─── /calculus/derivatives/function ───────────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Derivative](!/calculus/definitions#derivative) — the limit of the difference quotient, producing a slope at each point
// - [Instantaneous Rate of Change](!/calculus/definitions#instantaneous_rate_of_change) — the derivative interpreted as a rate
// - [Average Rate of Change](!/calculus/definitions#average_rate_of_change) — secant slope over an interval
// - [Differentiability](!/calculus/definitions#differentiability) — determines the domain of the derivative function
// - [Monotonic Function](!/calculus/definitions#monotonic_function) — sign of $f'$ determines where $f$ rises or falls`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `The Derivative Function Defined`,
//     content: `
// Fix a function $f$ and consider the limit

// $$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$

// evaluated not at a single point $a$ but at a variable $x$. Wherever this limit produces a finite value, $f'(x)$ is defined. The result is a function $f'$ whose input is $x$ and whose output is the slope of $f$ at $x$.

// The domain of $f'$ is a subset of the domain of $f$. Every point where $f$ is [differentiable](!/calculus/derivatives/differentiability) belongs to the domain of $f'$; every point where the limit fails—corners, cusps, vertical tangents, discontinuities—is excluded. For a polynomial, the domains of $f$ and $f'$ coincide. For $f(x) = |x|$, the domain of $f$ is all reals, but $x = 0$ is missing from the domain of $f'$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Computing the Derivative Function from the Definition`,
//     content: `
// Applying the limit definition with $x$ as a free variable produces an expression in $x$—the derivative function in closed form.

// For $f(x) = x^2$:

// $$f'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h} = \\lim_{h \\to 0} \\frac{2xh + h^2}{h} = \\lim_{h \\to 0} (2x + h) = 2x$$

// The result $f'(x) = 2x$ is a function: input $x$, output the slope of the parabola at that $x$. At $x = 3$, the slope is $6$. At $x = -1$, the slope is $-2$.

// Once [differentiation rules](!/calculus/derivatives/rules) are established, this limit computation becomes unnecessary for standard functions. But the limit definition remains the foundation—every rule is proven from it, and nonstandard functions may require returning to it directly.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Graphing f' from f`,
//     content: `
// The graph of $f'$ can be read directly from the graph of $f$ without computing any formula.

// Where $f$ is increasing, $f'$ is positive—the graph of $f'$ lies above the $x$-axis. Where $f$ is decreasing, $f'$ is negative—the graph of $f'$ lies below the $x$-axis. Where $f$ has a local extremum, $f'$ crosses zero (or is undefined).

// Steep sections of $f$ correspond to large values of $|f'|$. Flat sections of $f$ correspond to $f'$ near zero. A straight segment of $f$ with constant slope corresponds to $f'$ being constant—a horizontal segment on the graph of $f'$.

// Where $f$ is concave up, the slope is increasing, so $f'$ is an increasing function on that interval. Where $f$ is concave down, $f'$ is decreasing. Inflection points of $f$—where concavity changes—correspond to local extrema of $f'$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Graphing f from f'`,
//     content: `
// The reverse problem—reconstructing $f$ from $f'$—is possible up to a vertical shift.

// Where $f'$ is positive, $f$ is rising. Where $f'$ is negative, $f$ is falling. Where $f'$ crosses zero from positive to negative, $f$ has a local maximum. Where $f'$ crosses zero from negative to positive, $f$ has a local minimum.

// The magnitude of $f'$ controls steepness: large positive values of $f'$ mean $f$ is climbing steeply; values of $f'$ near zero mean $f$ is nearly flat. Where $f'$ is increasing, $f$ is concave up. Where $f'$ is decreasing, $f$ is concave down.

// The one piece of information $f'$ does not determine is the vertical position. The derivative of $f(x) = x^2$ and the derivative of $g(x) = x^2 + 5$ are identical: both equal $2x$. The graph of $f$ can be shifted vertically by any constant without changing $f'$. This ambiguity is resolved only when a specific function value is known—an initial condition.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `The Relationship Between f and f'`,
//     content: `
// The derivative function $f'$ encodes the shape of $f$ completely, up to vertical translation. The correspondence runs in both directions:

// Zeros of $f'$ correspond to horizontal tangents on $f$—local extrema or plateaus. Sign changes of $f'$ correspond to direction changes of $f$. Extrema of $f'$ correspond to inflection points of $f$, where the bending direction reverses.

// If $f'$ is itself a smooth, well-behaved function, then $f$ is smooth as well. If $f'$ has jumps or singularities, those indicate abrupt changes in the slope of $f$—corners, cusps, or worse.

// This relationship extends to [higher-order derivatives](!/calculus/derivatives/higher-order). The function $f''$ relates to $f'$ in the same way that $f'$ relates to $f$: the second derivative is the derivative of the derivative, and the correspondence between zeros, sign changes, and extrema repeats at each level.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `The Derivative as Rate of Change`,
//     content: `
// When $f$ models a quantity that varies with input $x$, the derivative function $f'(x)$ models how fast that quantity changes at each value of $x$.

// In kinematics, if $s(t)$ is position as a function of time, then $s'(t)$ is velocity—a function that gives the speed and direction of motion at every instant. The velocity function can be graphed, analyzed for zeros (stops), sign changes (reversals), and extrema (maximum speed). Differentiating again yields $s''(t)$, acceleration, which is itself a function of time.

// In economics, if $C(x)$ is the cost of producing $x$ units, then $C'(x)$ is the marginal cost—the rate at which cost changes per additional unit. The marginal cost function reveals whether production costs are accelerating or stabilizing.

// In each context, the derivative function provides a running commentary on how the original quantity evolves—not at a single frozen moment, but across the entire domain.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Continuity of the Derivative`,
//     content: `
// A natural question: if $f$ is differentiable everywhere, must $f'$ be continuous?

// The answer is no. Consider $f(x) = x^2 \\sin(1/x)$ for $x \\neq 0$ and $f(0) = 0$. This function is differentiable at every real number, including $x = 0$, yet $f'$ oscillates near the origin and is discontinuous there. Differentiability of $f$ does not guarantee continuity of $f'$.

// However, derivatives satisfy a strong structural constraint. Darboux's theorem states that $f'$ always has the intermediate value property: if $f'$ takes values $A$ and $B$ on an interval, it takes every value between $A$ and $B$ somewhere on that interval. This means $f'$ cannot have jump discontinuities. The only discontinuities possible for a derivative are oscillatory ones—the kind seen in the example above.

// Functions whose derivatives are continuous everywhere form the class $C^1$. Most functions encountered in standard calculus belong to $C^1$ or higher smoothness classes, but the distinction matters in theoretical work and in the study of [differentiability](!/calculus/derivatives/differentiability).
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Summary: How f and f' Correspond`,
//     content: `
// The two graphical translations covered above—reading $f'$ from $f$, and reconstructing $f$ from $f'$—are two views of a single dictionary connecting features of one function to features of the other. The table below collects this correspondence in compact form, organized by behavior of $f$ with the parallel behavior of $f'$ alongside; reading the columns in reverse order recovers the $f' \\to f$ mapping. Together with the vertical-translation ambiguity in the final row, this is everything the derivative function knows about the shape of $f$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };

// formulas-optimized: v1 | 2026-06-09 | 1 callout (obj1)



// Concept introduction (section 1, "The Derivative Function Defined") —
// template E, widening. Running instance: f(x) = x², the derivative tool's
// quadratic state. Old obj1 text is kept in sectionsContent.obj1, unused; its
// formula box with link, corollary box and three passages are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPointsTable = ciTableOpen(['point a', 'limit worked out at a', 'slope f′(a)']) +
  ciRow(['−1', '((−1 + h)² − 1) / h → −2', '−2']) +
  ciRow(['1', '((1 + h)² − 1) / h → 2', '2'], { shade: true }) +
  ciRow(['2', '((2 + h)² − 4) / h → 4', '4']) +
  ciRow(['3', '((3 + h)² − 9) / h → 6', '6'], { shade: true }) +
  ciRow(['every other a', 'one more limit each time', '…'], { last: true, color: '#a4243b', cols: [1, 2] }) +
  '</tbody></table>'
const ciKeepTable = ciTableOpen(['a', 'from the function f′(x) = 2x', 'from the limit at a']) +
  ciRow(['−1', '2 · (−1) = −2', '−2']) +
  ciRow(['3', '2 · 3 = 6', '6'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/derivatives/function ───────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Derivative](!/calculus/definitions#derivative) — the limit of the difference quotient, producing a slope at each point
- [Instantaneous Rate of Change](!/calculus/definitions#instantaneous_rate_of_change) — the derivative interpreted as a rate
- [Average Rate of Change](!/calculus/definitions#average_rate_of_change) — secant slope over an interval
- [Differentiability](!/calculus/definitions#differentiability) — determines the domain of the derivative function
- [Monotonic Function](!/calculus/definitions#monotonic_function) — sign of $f'$ determines where $f$ rises or falls`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `The Derivative Function Defined`,
    content: `
Fix a function $f$ and consider the limit

@academic[formula_callout:Derivative Limit Definition
$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$$
/calculus/formulas#derivative_limit_definition]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

evaluated not at a single point $a$ but at a variable $x$. Wherever this limit produces a finite value, $f'(x)$ is defined. The result is a function $f'$ whose input is $x$ and whose output is the slope of $f$ at $x$.

Every point where $f$ is [differentiable](!/calculus/derivatives/differentiability) belongs to the domain of $f'$; every point where the limit fails—corners, cusps, vertical tangents, discontinuities—is excluded. For a polynomial, the domains of $f$ and $f'$ coincide. For $f(x) = |x|$, the domain of $f$ is all reals, but $x = 0$ is missing from the domain of $f'$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Computing the Derivative Function from the Definition`,
    content: `
Applying the limit definition with $x$ as a free variable produces an expression in $x$—the derivative function in closed form.

For $f(x) = x^2$:

@academic[formula_callout:Computing the Derivative Function from the Definition
$$f'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h} = \\lim_{h \\to 0} \\frac{2xh + h^2}{h} = \\lim_{h \\to 0} (2x + h) = 2x$$]@`,
    afterProof: `@academic[pitfall,aside:true,width:35%:Squaring a sum term by term
Writing $(x + h)^2$ as $x^2 + h^2$ leaves $\\frac{h^2}{h} = h$, which tends to $0$, so $f'(x) = 0$ for every $x$. With $(x + h)^2 = x^2 + 2xh + h^2$ the quotient is $2x + h$, and $f'(x) = 2x$.
[Read more](!#pitfall-squaring-a-sum-term-by-term)]@

The result $f'(x) = 2x$ is a function: input $x$, output the slope of the parabola at that $x$. At $x = 3$, the slope is $6$. At $x = -1$, the slope is $-2$.

Once [differentiation rules](!/calculus/derivatives/rules) are established, this limit computation becomes unnecessary for standard functions. But the limit definition remains the foundation—every rule is proven from it, and nonstandard functions may require returning to it directly.
`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Derivative Notation: Function vs Point`,
    lead: `The prime mark, the quotient it is built from, and the two ways to say “now evaluate at $a$” — the distinction this whole page turns on.`,
    inherited: `$\\lim$ and its arrow — [two-sided limits](!/calculus/limits/two-sided); the four systems for higher orders — [higher-order derivatives](!/calculus/derivatives/higher-order#notation); the quotient reading of $\\frac{dy}{dx}$ — [differentials](!/calculus/derivatives/differentials#notation).`,
    entries: [
      {
        id: 'difference-quotient',
        tex: `$\\frac{f(x+h) - f(x)}{h}$`,
        read: `The difference quotient`,
        means: `Average slope over the step from $x$ to $x+h$ — the object whose limit **is** the derivative. $h$ is a free increment, the same role $\\Delta x$ plays on [differentials](!/calculus/derivatives/differentials#notation).`,
        cases: `The $h$-form for computation; the $t$-form $\\frac{f(t)-f(x)}{t-x}$ in proofs, where the moving point has a name. Numerical work adds the symmetric form $\\frac{f(x+h)-f(x-h)}{2h}$, accurate to one order higher.`,
        alsoWritten: `$\\frac{\\Delta y}{\\Delta x}$ — the increment form, standard in physics-flavoured texts.`,
        confusedWith: `A fraction you can evaluate at $h = 0$. There it is the [indeterminate form](!/calculus/limits/evaluating#notation) $0/0$ — the limit is the entire content of the definition.`,
      },
      {
        id: 'prime-function',
        tex: `$f'(x)$`,
        read: `f prime of x`,
        means: `One mark turns a function into its slope function. Binding order matters: $f'(x)$ is $(f')(x)$ — differentiate first, then feed in $x$.`,
        cases: `$f'(a)$ — the same function evaluated at a point: one number, one slope. The domain shrinks where [differentiability](!/calculus/derivatives/differentiability) fails — $f(x) = |x|$ loses $x = 0$ on the way from $f$ to $f'$.`,
        alsoWritten: `$\\frac{dy}{dx}$, $\\dot{y}$, $Df$ — Leibniz, Newton, Euler; all four systems compared on [higher-order derivatives](!/calculus/derivatives/higher-order#notation).`,
        confusedWith: `“$f'(a)$ = differentiate $f(a)$.” Substituting first leaves a constant, and its derivative is $0$ — evaluation always comes **after** the prime.`,
        sameGlyphElsewhere: `The prime marks a [set complement](!/set-theory/operations) $A'$ and a transformed point in geometry — labels, not rates.`,
      },
      {
        id: 'evaluation-bar',
        tex: `$\\left.\\frac{dy}{dx}\\right|_{x=a}$`,
        read: `d y by d x, evaluated at x equals a`,
        means: `The evaluation bar. Prime notation evaluates by ordinary substitution — $f'(a)$ — but $\\frac{dy}{dx}$ names no input slot, so Leibniz notation needs an explicit “now substitute” mark. The [LaTeX reference](!/latex) builds it with @[\\left.\\frac{dy}{dx}\\right|_{x=a}]@.`,
        cases: `Attaches to any operator expression, not only $\\frac{dy}{dx}$. When the function has a name, $f'(a)$ says the same thing shorter — the bar earns its keep when the derivative exists only as an expression.`,
        alsoWritten: `$\\frac{dy}{dx}(a)$ in some texts — compact but easy to misread as multiplication.`,
        confusedWith: `An absolute value or a divider. The bar is an instruction, not an operation — and it must sit outside a **finished** derivative; substituting $a$ before differentiating repeats the constant-trap above.`,
      },
    ],
    symbolsHref: `/math-symbols/calculus`,
    symbolsLabel: `All calculus symbols`,
    parentHref: `/calculus/derivatives`,
    parentLabel: `Derivatives`,
  },
  obj3: {
    title: `Graphing f' from f`,
    content: `
The graph of $f'$ can be read directly from the graph of $f$ without computing any formula.

Where $f$ is increasing, $f' \\geq 0$—the graph of $f'$ lies on or above the $x$-axis (as for $x^3$ at $x = 0$). Where $f$ is decreasing, $f' \\leq 0$—the graph of $f'$ lies on or below the $x$-axis. Where $f$ has a local extremum, $f'$ crosses zero (or is undefined).

@academic[pitfall,aside:true,width:35%:Reading the slope from the height
Taking the sign of $f'$ from the height of $f$: $f(x) = x^2$ is positive at $x = -1$, which suggests $f'(-1) > 0$. But $f$ is falling there, and $f'(-1) = 2(-1) = -2$.
[Read more](!#pitfall-reading-the-slope-from-the-height)]@

Steep sections of $f$ correspond to large values of $|f'|$. Flat sections of $f$ correspond to $f'$ near zero. A straight segment of $f$ with constant slope corresponds to $f'$ being constant—a horizontal segment on the graph of $f'$.

Where $f$ is concave up, the slope is increasing, so $f'$ is an increasing function on that interval. Where $f$ is concave down, $f'$ is decreasing. Inflection points of $f$—where concavity changes—correspond to local extrema of $f'$.

@academic[punchline:Each feature of $f'$ reports on the slope of $f$: sign gives direction, size gives steepness, trend gives bending.]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Graphing f from f'`,
    content: `
The reverse problem—reconstructing $f$ from $f'$—is possible up to a vertical shift.

Where $f'$ is positive, $f$ is rising. Where $f'$ is negative, $f$ is falling. Where $f'$ crosses zero from positive to negative, $f$ has a local maximum. Where $f'$ crosses zero from negative to positive, $f$ has a local minimum.

@academic[pitfall,aside:true,width:35%:Taking every zero of the derivative as an extremum
Reading $f'(a) = 0$ alone as a maximum or minimum fails for $f(x) = x^3$: $f'(0) = 0$, yet $f$ rises on both sides of $0$. Since $f'(x) = 3x^2$ does not change sign at $0$, there is no extremum there.
[Read more](!#pitfall-taking-every-zero-of-the-derivative-as-an-extremum)]@

The magnitude of $f'$ controls steepness: large positive values of $f'$ mean $f$ is climbing steeply; values of $f'$ near zero mean $f$ is nearly flat. Where $f'$ is increasing, $f$ is concave up. Where $f'$ is decreasing, $f$ is concave down.

The one piece of information $f'$ does not determine is the vertical position. The derivative of $f(x) = x^2$ and the derivative of $g(x) = x^2 + 5$ are identical: both equal $2x$.

@academic[fact,id:vertical-shift-same-derivative:Shifting a graph up does not change its derivative
Moving a graph seems like it should change something about it. The derivative measures slope, and moving a graph up or down by $C$ changes no slope: $(f + C)' = f' + 0$.
---
builton: Derivative | /calculus/definitions#derivative
summary: $f$ and $f + C$ have the same derivative.]@

This ambiguity is resolved only when a specific function value is known—an initial condition.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `The Relationship Between f and f'`,
    content: `
The derivative function $f'$ encodes the shape of $f$ completely, up to vertical translation. The correspondence runs in both directions:


Zeros of $f'$ correspond to horizontal tangents on $f$—local extrema or plateaus. Sign changes of $f'$ correspond to direction changes of $f$. Extrema of $f'$ correspond to inflection points of $f$, where the bending direction reverses.

If $f'$ is itself a smooth, well-behaved function, then $f$ is smooth as well. If $f'$ has jumps or singularities, those indicate abrupt changes in the slope of $f$—corners, cusps, or worse.

This relationship extends to [higher-order derivatives](!/calculus/derivatives/higher-order). The function $f''$ relates to $f'$ in the same way that $f'$ relates to $f$: the second derivative is the derivative of the derivative, and the correspondence between zeros, sign changes, and extrema repeats at each level.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `The Derivative as Rate of Change`,
    content: `
When $f$ models a quantity that varies with input $x$, the derivative function $f'(x)$ models how fast that quantity changes at each value of $x$.

In kinematics, if $s(t)$ is position as a function of time, then $s'(t)$ is velocity—a function that gives the speed and direction of motion at every instant. The velocity function can be graphed, analyzed for zeros (stops), sign changes (reversals), and extrema (maximum speed). Differentiating again yields $s''(t)$, acceleration, which is itself a function of time.

In economics, if $C(x)$ is the cost of producing $x$ units, then $C'(x)$ is the marginal cost—the rate at which cost changes per additional unit. The marginal cost function reveals whether production costs are accelerating or stabilizing.

In each context, the derivative function provides a running commentary on how the original quantity evolves—not at a single frozen moment, but across the entire domain.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Continuity of the Derivative`,
    content: `
A natural question: if $f$ is differentiable everywhere, must $f'$ be continuous?

The answer is no. Consider $f(x) = x^2 \\sin(1/x)$ for $x \\neq 0$ and $f(0) = 0$. This function is differentiable at every real number, including $x = 0$, yet $f'$ oscillates near the origin and is discontinuous there. Differentiability of $f$ does not guarantee continuity of $f'$.

However, derivatives satisfy a strong structural constraint.

`,
  contentAfterRule1: `


This means $f'$ cannot have jump discontinuities. The only discontinuities possible for a derivative are oscillatory ones—the kind seen in the example above.

Functions whose derivatives are continuous everywhere form the class $C^1$. Most functions encountered in standard calculus belong to $C^1$ or higher smoothness classes, but the distinction matters in theoretical work and in the study of [differentiability](!/calculus/derivatives/differentiability).

Discontinuities of $f'$ matter again when the derivative is integrated. Integration is meant to undo differentiation: integrating $f'$ from $a$ to $b$ should give back $f(b) - f(a)$. When $f'$ is continuous this always works, and it still works for $x^2 \\sin(1/x)$, whose derivative stays bounded near $0$ and misbehaves at only one point.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Summary: How f and f' Correspond`,
    content: `
The two graphical translations covered above—reading $f'$ from $f$, and reconstructing $f$ from $f'$—are two views of a single dictionary connecting features of one function to features of the other. The table below collects this correspondence in compact form, organized by behavior of $f$ with the parallel behavior of $f'$ alongside; reading the columns in reverse order recovers the $f' \\to f$ mapping. Together with the vertical-translation ambiguity in the final row, this is everything the derivative function knows about the shape of $f$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Three mistakes cause most wrong answers when the derivative function is computed from the definition or read from a graph. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip confuses the function with its derivative. $(x + h)^2$ has the middle term $2xh$, the sign of $f'$ shows whether $f$ rises or falls and not whether it lies above the axis, and a zero of $f'$ is an extremum only when $f'$ changes sign there. A difference quotient with a small $h$, or the sign of $f'$ on both sides of the point, catches each slip.`,
    link: '',
  },
};


const introContent = {
  id: `intro`,
  title: `From a Single Slope to an Entire Function`,
  content: `
The derivative at a point $f'(a)$ is a number—one slope at one location. But the definition works at every point where the limit exists, and letting the input vary produces a new function $f'(x)$ that maps each $x$ to the slope of $f$ at that $x$.

This shift in perspective is fundamental. The derivative function $f'$ has its own domain, its own graph, its own behavior. It can be continuous or discontinuous, positive or negative, increasing or decreasing. It can itself be differentiated, producing [higher-order derivatives](!/calculus/derivatives/higher-order).

Understanding $f'$ as a function—not just a computation applied at isolated points—connects the local information encoded in slopes to global information about the shape of $f$.
`
};



// FAQ pass: all seven originals restated their own h2 — the definition,
// computing from the definition, graphing f' from f, graphing f from f',
// the f/f' relationship, rate of change, and continuity of f' (whose
// section opens with that exact question). Replaced with three traps from
// the notation section and the one buried consequence of Darboux's theorem.
// FAQ pass 2026-10-31: kept all four. Added the smaller domain of f' (the
// corollary under "The Derivative Function Defined"), positive slope at a
// point without increase (fact box under "The Relationship Between f and f'")
// and Volterra's non-integrable derivative (fact box under "Continuity of
// the Derivative").
const faqQuestions = {
  obj1: {
    question: "What does the vertical bar in dy/dx|ₓ₌ₐ mean?",
    answer: "It means evaluate the derivative at x = a, after differentiating. Prime notation has an input slot, so f′(a) substitutes directly, but dy/dx names no slot — the bar supplies the missing “now substitute” instruction. It is not an absolute value or a divider, and it must sit outside a finished derivative: substituting a first leaves a constant, whose derivative is 0.",
    sectionId: "notation"
  },
  obj2: {
    question: "What is the difference between f′(a) and the derivative of f(a)?",
    answer: "f′(a) means differentiate f first, then substitute a — the prime binds to the function, not to the value. The derivative of f(a) is something else entirely: f(a) is a fixed number, and the derivative of a constant is 0. Evaluation always comes after differentiation, which is why the prime is attached to f rather than to f(a).",
    sectionId: "notation"
  },
  obj3: {
    question: "What is the symmetric difference quotient?",
    answer: "It is the two-sided version of the difference quotient, [f(x+h) − f(x−h)]/(2h), which steps forward and backward by h instead of forward only. Its limit is the same derivative, but for a fixed h it approximates the slope one order more accurately, so numerical differentiation almost always uses it. It can also return a value where no derivative exists.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can a derivative have a jump discontinuity?",
    answer: "No. Darboux's theorem says every derivative has the intermediate value property: if f′ takes two values on an interval, it takes every value between them, and a jump would skip values. Derivatives can still be discontinuous — x²sin(1/x) is [differentiable](!/calculus/derivatives/differentiability) everywhere yet its derivative oscillates at 0 — but only oscillatory discontinuities are possible.",
    sectionId: "7"
  },
  obj5: {
    question: "Can the derivative have a smaller domain than the function?",
    answer: "Yes. The domain of $f'$ is always a subset of the domain of $f$: every point where the limit fails, at a corner, cusp, vertical tangent or discontinuity, drops out. For $f(x) = |x|$ the function is defined for all reals, but $x = 0$ is missing from the domain of $f'$. For a polynomial nothing is lost, and the two domains coincide.",
    sectionId: "1"
  },
  obj6: {
    question: "If f′(a) > 0, is f increasing near a?",
    answer: "Not necessarily. A positive derivative at a single point does not make $f$ increasing on any interval. For $g(x) = \\frac{x}{2} + x^2 \\sin(1/x)$ with $g(0) = 0$, the slope at $0$ is $g'(0) = \\frac{1}{2}$, yet near $0$ the derivative keeps swinging between about $-\\frac{1}{2}$ and $\\frac{3}{2}$, so $g$ falls again and again on every interval around $0$. A positive derivative throughout an interval is what guarantees increase.",
    sectionId: "5"
  },
  obj7: {
    question: "Can every derivative be integrated?",
    answer: "Not in the Riemann sense. In 1881 Vito Volterra glued copies of $x^2 \\sin(1/x)$ onto a Cantor-like set of positive length. His function is differentiable everywhere with a bounded derivative, yet that derivative is discontinuous on too large a set to have a Riemann integral. When $f'$ is continuous, integrating it from $a$ to $b$ always gives back $f(b) - f(a)$.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Derivatives as Functions",
    "description": "Understand the derivative as a function f'(x): definition, graphing f' from f and vice versa, rate of change interpretation, and continuity properties including Darboux's theorem.",
    "url": "https://www.learnmathclass.com/calculus/derivatives/function",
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
      "name": "Derivatives as Functions"
    },
    "teaches": [
      "Definition of the derivative function",
      "Computing derivatives from the limit definition",
      "Graphing f' from f and f from f'",
      "Relationship between function and derivative",
      "Derivative as rate of change",
      "Continuity and Darboux's theorem"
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
        "name": "Derivatives as Functions",
        "item": "https://www.learnmathclass.com/calculus/derivatives/function"
      }
    ]
  }
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fnTan = (c) => (x) => 2.25 + c + 3 * (x - 1.5);
  const fpShiftFamily = { kind: 'pieces', svgTitle: 'x^2 + 3, x^2 and x^2 - 2 have the same derivative 2x: at x = 1.5 all three tangents have slope 3', xRange: [-3, 3], yRange: [-3, 9],
    pieces: [
      { fn: fnTan(3), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.6, 2.4]] },
      { fn: fnTan(0), from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[0.6, 2.4]] },
      { fn: fnTan(-2), from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[0.6, 2.4]] },
      { fn: (x) => x * x + 3, from: -2.4, to: 2.4, ends: [null, null], color: 'g' },
      { fn: (x) => x * x, from: -2.9, to: 2.9, ends: [null, null], color: 'f' },
      { fn: (x) => x * x - 2, from: -3, to: 3, ends: [null, null], color: 'r' },
    ],
    points: [{ x: 1.5, y: 5.25 }, { x: 1.5, y: 2.25 }, { x: 1.5, y: 0.25 }],
    notes: [{ x: 0.08, y: 2.45, text: 'x² + 3', pos: 'e', color: 'g' }, { x: 0.08, y: -0.6, text: 'x²', pos: 'e', color: 'f' }, { x: 0.08, y: -2.6, text: 'x² − 2', pos: 'e', color: 'r' }, { x: 0.95, y: -2.0, text: 'same slope 3 at x = 1.5', pos: 'e', color: 'r' }],
    caption: 'f′ fixes every slope but not the height: f is known only up to + C' };
  const conceptIntroFigures = {
    quadratic: functionDerivativeDiagrams.quadratic,
    pointsTable: ciPointsTable,
    keepTable: ciKeepTable,
  };

  const demoUnits = {
    fAndFp: demoUnitFrame({
      svg: functionDerivativeDiagrams.cubic,
      caption: 'f(x) = x&#179; above, f&#8242;(x) = 3x&#178; below',
      text: 'Wherever the cubic rises its derivative sits above the axis, and at x = 0, where the cubic flattens for an instant, the derivative touches zero without crossing: the graph of f&#8242; is read off the slopes of f. At the marker, x = 1, the cubic has slope 3 and the parabola has height 3. Slide the marker and watch height below follow slope above on the',
      href: '/calculus/visual-tools/derivative',
      linkText: 'derivative explorer',
    }),
    shiftFamily: demoUnitFrame({
      svg: renderFunctionPlotV4(fpShiftFamily),
      caption: 'One derivative, many functions',
      text: 'The section&#8217;s x&#178; and x&#178; + 5 idea with three curves: x&#178; + 3, x&#178; and x&#178; &#8722; 2. Each is the others moved up or down, so at any x they all have the same slope. At x = 1.5 the three dashed tangents are parallel, each with slope 3, and everywhere the derivative is 2x. Reading f from f&#8242; recovers this shape, but which of the curves is f needs one known value.',
    }),
  };

  const smoothNest = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'How smooth is the derivative?',
    preface: 'Functions sort into classes by how well their derivatives behave. Each class sits inside the one around it.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Differentiable is not the same as C¹',
    conclusion: 'A derivative can exist everywhere and still be discontinuous, as $x^2 \\sin(1/x)$ shows; by Darboux\'s theorem it can never have a jump.',
    levels: [
      { id: 'cinf', symbol: 'C∞', name: '[Smooth](!/calculus/derivatives/higher-order)', note: 'all higher derivatives exist and are continuous' },
      { id: 'c1', symbol: 'C¹', name: 'Continuously differentiable', note: '$f\'$ exists and is continuous', example: 'polynomials, sin x, eˣ' },
      { id: 'd', symbol: 'D', name: '[Differentiable](!/calculus/derivatives/differentiability)', note: '$f\'$ exists everywhere but may be discontinuous', example: 'x² sin(1/x), f(0) = 0' },
      { id: 'c0', symbol: 'C⁰', name: '[Continuous](!/calculus/limits/continuity)', note: '$f\'$ may not exist', example: '|x|' },
    ],
  };
  // TheoremCard data (darboux-theorem-converse); every fact is from the section text
  const darbouxConverse = {
    header: { kicker: 'The derivative as a function', title: 'Darboux’s Theorem', lede: 'A derivative has the intermediate value property, even when it is not continuous.' },
    theorem: {
      says: 'If $f$ is differentiable on an interval and $f\'$ takes the values $A$ and $B$ there, then $f\'$ takes every value between $A$ and $B$ somewhere on that interval.',
      not: 'If $f$ is differentiable everywhere, then $f\'$ is continuous.',
      counter: {
        label: 'A derivative that is not continuous',
        wrong: '$f$ is differentiable at every real number, so $f\'$ must be continuous.',
        right: '$f(x) = x^2 \\sin(1/x)$ for $x \\neq 0$, $f(0) = 0$, is differentiable everywhere, yet $f\'$ oscillates near the origin and is discontinuous there.',
      },
      scope: '**No jumps:** the only discontinuities a derivative can have are oscillatory ones. Functions whose derivative is continuous everywhere form the class $C^1$.',
    },
  };


  // MistakeFix batch 13, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'squaring-a-sum-term-by-term', name: `Squaring a sum term by term`, errorAt: 0,
        what: `In the limit definition for $f(x) = x^2$, the term $f(x + h) = (x + h)^2$ is expanded as if a square could be taken one term at a time, and the cross term $2xh$ is lost.`,
        wrong: [`$\\dfrac{(x + h)^2 - x^2}{h} = \\dfrac{x^2 + h^2 - x^2}{h} = \\dfrac{h^2}{h} = h$, and as $h \\to 0$ this gives $f'(x) = 0$ for every $x$.`],
        right: [`$(x + h)^2 = x^2 + 2xh + h^2$, so $\\dfrac{(x + h)^2 - x^2}{h} = \\dfrac{2xh + h^2}{h} = 2x + h$, which tends to $2x$. So $f'(x) = 2x$.`],
        why: `Multiplication spreads over a sum, $3(x + h) = 3x + 3h$, and squaring is treated as if it did the same. It does not: $(x + h)^2 = (x + h)(x + h)$, and multiplying out produces the cross term $2xh$.`,
        check: `A derivative equal to $0$ everywhere belongs to a flat graph, and the parabola is not flat. Numerically, at $x = 3$ with $h = 0.01$ the quotient is $\\dfrac{3.01^2 - 9}{0.01} = 6.01$, close to $6$ and far from $0$.` },
      { id: 'reading-the-slope-from-the-height', name: `Reading the slope from the height`, errorAt: 0,
        what: `When the graph of $f'$ is sketched from the graph of $f$, the sign of $f'$ is taken from where $f$ sits, above or below the $x$-axis, instead of from whether $f$ is rising or falling.`,
        wrong: [`$f(x) = x^2$ lies above the $x$-axis for every $x \\neq 0$, so $f'$ is drawn positive everywhere, and $f'(-1) > 0$.`],
        right: [`For $x < 0$ the parabola falls, so $f'$ is negative there. With $f'(x) = 2x$, $f'(-1) = -2$; the graph of $f'$ is below the axis to the left of $0$ and above it to the right.`],
        why: `Both graphs are drawn on the same kind of axes, and copying the shape of $f$ is easier than reading its slope point by point.`,
        check: `Follow the tangent at a sample point. At $x = -1$ the tangent to $x^2$ goes down to the right, so its slope, which is the value of $f'$ there, is negative.` },
      { id: 'taking-every-zero-of-the-derivative-as-an-extremum', name: `Taking every zero of the derivative as an extremum`, errorAt: 1,
        what: `When $f$ is reconstructed from $f'$, every point where $f'$ equals $0$ is marked as a maximum or a minimum, without checking whether $f'$ changes sign there.`,
        wrong: [`For $f(x) = x^3$,`, `$f'(x) = 3x^2$ is $0$ at $x = 0$, so $f$ is said to have a local extremum at $0$.`],
        right: [`For $f(x) = x^3$,`, `$3x^2 > 0$ on both sides of $0$, so $f$ rises before $0$ and after it. The tangent at $0$ is horizontal, but there is no extremum: $f(-0.1) = -0.001$ is below $f(0) = 0$, and $f(0.1) = 0.001$ is above it.`],
        why: `At a smooth maximum or minimum the tangent is always horizontal, and the statement is read backwards: horizontal tangent, therefore extremum.`,
        check: `Look at the sign of $f'$ just left and just right of the zero. An extremum needs a change of sign, from positive to negative for a maximum and from negative to positive for a minimum.` },
    ],
  };

  // ProofSteps pilot 2026-11-08: the stepper layout of the section "The derivative of x squared from the definition", from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: "For $f(x) = x^2$: $f'(x) = 2x$" },
    steps: [
      { action: 'Write the definition', math: "$\\displaystyle f'(x) = \\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h}$", why: 'The limit definition, with $x$ left free so that the answer is a function of $x$.' },
      { action: 'Expand the square', math: '$\\displaystyle = \\lim_{h \\to 0} \\frac{2xh + h^2}{h}$', why: 'Since $(x + h)^2 = x^2 + 2xh + h^2$, the two $x^2$ terms cancel.' },
      { action: 'Divide by $h$', math: '$\\displaystyle = \\lim_{h \\to 0} (2x + h)$', why: 'Every term in the numerator has a factor $h$.' },
      { action: 'Let $h \\to 0$', math: '$= 2x$', why: 'The result is a function: at $x = 3$ the slope is $6$, at $x = -1$ it is $-2$.' },
    ],
    conclusion: { text: "$f'(x) = 2x$", say: 'Input $x$, output the slope of the parabola at that $x$.' },
  };

  // a small step-by-step graph for the section "Graphing f' from f" (Graph Studio lesson figure)
  const gsFigures = {
    slopeSteps: sceneSteps(
      { expressions: [{ text: 'y = x^3 - 3x', color: '#2563EB', width: 2.5 }, { text: 'y = 3x^2 - 3', color: '#B45309', width: 2.25 }], view: { cx: 0, cy: 0, ux: 0.0125, uy: 0.025 } },
      [
        { text: 'Start with $f(x) = x^3 - 3x$ (blue). It rises, falls between $x = -1$ and $x = 1$, then rises again.', show: [0],
          annotations: [{ type: 'point', x: -1, y: 2, style: 'solid', color: '#06357A', label: 'top' }, { type: 'point', x: 1, y: -2, style: 'solid', color: '#06357A', label: 'bottom' }] },
        { text: 'Add $f\'(x) = 3x^2 - 3$ (amber). Where $f$ falls, between $-1$ and $1$, the graph of $f\'$ is below the axis; where $f$ rises, it is above.',
          annotations: [{ type: 'xBand', from: -1, to: 1, color: '#B45309', opacity: 0.08 }] },
        { text: 'At the top and at the bottom of $f$ the slope is $0$, so $f\'$ crosses the axis exactly there: at $x = -1$ and $x = 1$.',
          annotations: [{ type: 'vline', x: -1, dashed: true, color: '#94a3b8', width: 1 }, { type: 'vline', x: 1, dashed: true, color: '#94a3b8', width: 1 }, { type: 'point', x: -1, y: 2, style: 'solid', color: '#06357A' }, { type: 'point', x: 1, y: -2, style: 'solid', color: '#06357A' }, { type: 'point', x: -1, y: 0, style: 'solid', color: '#B45309', label: 'slope 0' }, { type: 'point', x: 1, y: 0, style: 'solid', color: '#B45309', label: 'slope 0' }] },
        { text: 'At $x = 0$ the bending of $f$ changes direction. There $f\'$ reaches its lowest point: the steepest fall of $f$.',
          annotations: [{ type: 'vline', x: 0, dashed: true, color: '#94a3b8', width: 1 }, { type: 'point', x: 0, y: 0, style: 'solid', color: '#06357A', label: 'inflection' }, { type: 'point', x: 0, y: -3, style: 'solid', color: '#B45309', label: 'lowest slope' }] },
      ],
      { width: 560, height: 320 }
    ),
  }
  return {
  props: {
    pageTheorems,
    gsFigures,
    proofStepsData,
    pitfallData,
      darbouxConverse,
    smoothNest,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj6Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Derivatives as Functions: Graphing & Properties | Learn Math Class",
      description: "Understand the derivative as a function f'(x): definition, graphing f' from f and vice versa, rate of change interpretation, and continuity properties including Darboux's theorem.",
      keywords: keyWords.join(", "),
      url: "/calculus/derivatives/function",
      name: "Derivatives as Functions"
    },
  }
}
   }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  gsFigures, proofStepsData, pitfallData,darbouxConverse, smoothNest, seoData, sectionsContent, introContent, obj6Table, obj7Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The derivative at a point already gives the slope of a graph at one chosen place.`,
        content: [
          `For $f(x) = x^2$ at $a = 3$, the difference quotient $\\frac{(3 + h)^2 - 9}{h} = 6 + h$ tends to $6$, so the tangent at $x = 3$ has slope $6$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `To know the slope everywhere, that limit would have to be worked out again at every single point.`,
        content: [
          `Each point needs its own calculation, and there are infinitely many points. Doing them one by one never finishes, and the answers sit in a list rather than in one rule.`,
          ciTable('pointsTable'),
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [derivative](!/calculus/definitions#derivative) of $f$ as a function, $f'$, takes the limit at a variable point $x$ instead of a fixed $a$: its input is $x$ and its output is the slope of $f$ there.`,
        formula: [
          `Fix a function $f$ and consider the limit`,
          `@academic[formula_callout:Derivative Limit Definition
$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$$
/calculus/formulas#derivative_limit_definition]@`,
          `@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@`,
          `evaluated not at a single point $a$ but at a variable $x$. Wherever this limit produces a finite value, $f'(x)$ is defined. The result is a function $f'$ whose input is $x$ and whose output is the slope of $f$ at $x$.`,
        ],
        footer: `So for $f(x) = x^2$, one calculation with $x$ in place of $a$ gives $f'(x) = 2x$ — every row of the table at once, like a speedometer that shows the speed at every moment instead of one reading taken by hand.`,
      },
      {
        id: 'kind',
        lead: `f′ is a function in its own right, with its own graph drawn beside the graph of f.`,
        content: [
          `Where $x^2$ falls, the slope is negative and $2x$ lies below the axis; at the bottom of the parabola the slope is $0$; where $x^2$ rises, $2x$ is positive.`,
        ],
        visual: ciSvg('quadratic'),
        caption: `$f(x) = x^2$ and its derivative $f'(x) = 2x$. The same state is on the [derivative visualizer](!/calculus/visual-tools/derivative).`,
      },
      {
        id: 'survives',
        lead: `Nothing is lost: each slope at a point is still there, as a value of f′.`,
        content: [
          `To get the slope at $a$, evaluate the new function at $a$. The numbers agree with the limits worked out one point at a time.`,
          ciTable('keepTable'),
        ],
      },
      {
        id: 'caveat',
        lead: `What can be lost: f′ may be defined at fewer points than f.`,
        content: [
          `@academic[fact,id:derivative-domain-inside-domain:The derivative lives inside the function's domain
A formula for $f'$ may look defined at points where $f$ is not. Wherever $f'(x)$ exists, the difference quotient uses $f(x)$, so $f$ must be defined there. The domain can shrink: $|x|$ is defined at $0$, but its derivative is not.
---
builton: Derivative | /calculus/definitions#derivative
summary: $f'$ is defined only where $f$ is.]@`,
          `Every point where $f$ is [differentiable](!/calculus/derivatives/differentiability) belongs to the domain of $f'$; every point where the limit fails—corners, cusps, vertical tangents, discontinuities—is excluded. For a polynomial, the domains of $f$ and $f'$ coincide. For $f(x) = |x|$, the domain of $f$ is all reals, but $x = 0$ is missing from the domain of $f'$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page computes derivative functions from the definition, compares the notation for functions and points, graphs f′ from f and back, and reads f′ as a rate of change.`,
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
          <DiagramFrame
            key={'proof-steps'}
            id="derivative-from-definition-steps"
            title="The derivative of x squared from the definition"
            source="/calculus/derivatives/function"
            related={false}
            before={"The same computation one step at a time. Use Next and Back, or click a segment of the bar, to move through it."}
            after={"Every step before the last keeps $h \\neq 0$; only the final step lets $h$ go to zero, once the quotient no longer divides by it."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj2.afterProof,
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
            current={'/calculus/derivatives/function'}
          />,
                  <div key={'unit-fAndFp'} dangerouslySetInnerHTML={{ __html: demoUnits.fAndFp }} />,
          `The reverse reading, from f&#8242; back to f, uses the same dictionary in the other direction.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <GraphSteps key={'gs-slope-steps'} steps={gsFigures.slopeSteps} caption="Reading $f'$ from the graph of $f$, one feature at a time." explorerHref="/functions/visual-tools/function-explorer" />,
          "Nothing was computed here; everything was read off the shape of $f$. Rising, falling and bending are enough to sketch $f'$.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-shiftFamily'} dangerouslySetInnerHTML={{ __html: demoUnits.shiftFamily }} />,
          `Knowing f(0) = 3 would single out x² + 3 from the whole family.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-function-derivative-as-rate-change-matrix'}
            id="function-derivative-as-rate-change-matrix"
            title="The Derivative as Rate of Change"
            source="/calculus/derivatives/function"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-darboux-theorem'} id="darboux-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-function-continuity-derivative-matrix'}
            id="function-continuity-derivative-matrix"
            title="Continuity of the Derivative"
            source="/calculus/derivatives/function"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj7-diagram'}
            id="derivative-continuity-nesting"
            title="Classes of functions by their derivative"
            source="/calculus/derivatives/function"
          >
            <NestedContainment data={smoothNest} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj7-theorem'}
            id="darboux-theorem-converse"
            title="Darboux’s theorem: what differentiability does and does not give"
            source="/calculus/derivatives/function"
            before={`Differentiability of $f$ constrains $f'$ without making it continuous. The card separates the guarantee from the tempting overstatement.`}
            after={`A derivative can oscillate its way to a discontinuity, but it can never jump.`}
          >
            <TheoremCard data={darbouxConverse} variant="converse" theme={theoremTheme} />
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
            key={'feature-matrix-function-summary-how-f-f-matrix'}
            id="function-summary-how-f-f-matrix"
            title="Summary: How f and f' Correspond"
            source="/calculus/derivatives/function"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
            id="derivative-function-pitfalls"
            title="Common pitfalls with the derivative function"
            source="/calculus/derivatives/function"
            after={sectionsContent.obj9.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Derivative Function FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Derivatives as Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/derivatives/function" />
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