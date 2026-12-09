import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import { distributionsDiagramsData } from '@/app/api/db/diagrams/probability/distributions'
import SvgDiagram from '@/app/components/diagrams/render-svg/SvgDiagram'
import { processContent } from '@/app/utils/contentProcessor'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import continuousPdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/continuousPdfDiagrams'
import distributionExplorerDiagrams from '@/app/components/probability/explorers/distributions/distributionExplorerDiagrams'
import continuousCdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/CDF/continuousCdfDiagrams'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The main continuous distributions: normal, exponential and continuous uniform. The page explains what makes a distribution continuous, compares the density functions, parameters, CDFs and key properties of the three, shows how they relate to each other, and helps you choose the right model.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M10.0 55.8 L10.8 55.7 L11.6 55.6 L12.3 55.5 L13.1 55.3 L13.9 55.2 L14.6 55.0 L15.4 54.7 L16.2 54.4 L17.0 54.1 L17.8 53.7 L18.5 53.2 L19.3 52.6 L20.1 51.9 L20.9 51.2 L21.6 50.3 L22.4 49.4 L23.2 48.3 L23.9 47.1 L24.7 45.8 L25.5 44.4 L26.3 42.8 L27.1 41.2 L27.8 39.4 L28.6 37.6 L29.4 35.6 L30.2 33.7 L30.9 31.7 L31.7 29.6 L32.5 27.6 L33.2 25.6 L34.0 23.7 L34.8 21.9 L35.6 20.3 L36.3 18.7 L37.1 17.4 L37.9 16.3 L38.7 15.4 L39.5 14.7 L40.2 14.3 L41.0 14.2 L41.8 14.3 L42.6 14.7 L43.3 15.4 L44.1 16.3 L44.9 17.4 L45.7 18.7 L46.4 20.3 L47.2 21.9 L48.0 23.7 L48.8 25.6 L49.5 27.6 L50.3 29.6 L51.1 31.7 L51.9 33.7 L52.6 35.6 L53.4 37.6 L54.2 39.4 L55.0 41.2 L55.7 42.8 L56.5 44.4 L57.3 45.8 L58.0 47.1 L58.8 48.3 L59.6 49.4 L60.4 50.3 L61.1 51.2 L61.9 51.9 L62.7 52.6 L63.5 53.2 L64.2 53.7 L65.0 54.1 L65.8 54.4 L66.6 54.7 L67.3 55.0 L68.1 55.2 L68.9 55.3 L69.7 55.5 L70.4 55.6 L71.2 55.7 L72.0 55.8" fill="none" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.0 18.4 L13.7 20.0 L14.4 21.6 L15.2 23.1 L15.9 24.6 L16.6 25.9 L17.4 27.3 L18.1 28.5 L18.9 29.7 L19.6 30.9 L20.3 32.0 L21.1 33.1 L21.8 34.1 L22.5 35.0 L23.3 36.0 L24.0 36.8 L24.8 37.7 L25.5 38.5 L26.2 39.3 L27.0 40.0 L27.7 40.7 L28.5 41.4 L29.2 42.0 L29.9 42.6 L30.7 43.2 L31.4 43.8 L32.1 44.3 L32.9 44.8 L33.6 45.3 L34.4 45.8 L35.1 46.2 L35.8 46.7 L36.6 47.1 L37.3 47.5 L38.0 47.9 L38.8 48.2 L39.5 48.6 L40.3 48.9 L41.0 49.2 L41.7 49.5 L42.5 49.8 L43.2 50.1 L44.0 50.3 L44.7 50.6 L45.4 50.8 L46.2 51.0 L46.9 51.3 L47.6 51.5 L48.4 51.7 L49.1 51.9 L49.9 52.0 L50.6 52.2 L51.3 52.4 L52.1 52.5 L52.8 52.7 L53.5 52.8 L54.3 53.0 L55.0 53.1 L55.8 53.2 L56.5 53.4 L57.2 53.5 L58.0 53.6 L58.7 53.7 L59.5 53.8 L60.2 53.9 L60.9 54.0 L61.7 54.1 L62.4 54.2 L63.1 54.2 L63.9 54.3 L64.6 54.4 L65.4 54.5 L66.1 54.5 L66.8 54.6 L67.6 54.7 L68.3 54.7 L69.0 54.8 L69.8 54.8 L70.5 54.9 L71.3 54.9 L72.0 55.0" fill="none" stroke="#854F0B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><line x1="14" y1="36" x2="30" y2="36" stroke="#27500A" stroke-width="1.4" stroke-linecap="round"/><text x="40" y="72" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">normal, exponential, uniform</text></svg>`,
}

// FormulaSheet (grouped) 2026-11-19: replaces the table continuousUniformTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const continuousUniformProfileSheet = {
  header: { kicker: 'Continuous distribution', title: 'Continuous Uniform Distribution', lede: 'Models situations where all values in a continuous interval are equally likely (e.g., random arrival time within an hour, random point selection on a line segment).' },
  groups: [
    { id: 'where', name: 'Where it lives', pairs: [
      [{ formula: '$X \\in [a, b]$', text: 'Support (domain)' },
       { formula: '$[a, b]$', text: 'Bounds / range: where $a < b$ (finite interval)' }],
      [{ formula: 'Finite (continuous)', text: 'Finite or infinite?' },
       { formula: '$a$, $b$', text: 'Parameters: $a$ (minimum value), $b$ (maximum value), where $a < b$' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Constant probability density over the interval; all subintervals of equal length are equally probable; simplest continuous distribution.', pairs: [
      [{ formula: '$f(x) = \\dfrac{1}{b - a}$', text: 'PDF (probability density function): for $a \\leq x \\leq b$; $f(x) = 0$ otherwise' },
       { formula: '$F(x) = \\dfrac{x - a}{b - a}$', text: 'CDF (cumulative distribution function): for $a \\leq x \\leq b$; $F(x) = 0$ for $x < a$; $F(x) = 1$ for $x > b$' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\dfrac{a + b}{2}$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\dfrac{(b - a)^2}{12}$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\dfrac{b - a}{\\sqrt{12}}$', text: 'Standard deviation' },
       { formula: 'any value in $[a, b]$', text: 'Mode (all values equally probable)' }],
      [{ formula: '$\\dfrac{a + b}{2}$', text: 'Median' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table exponentialTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const exponentialProfileSheet = {
  header: { kicker: 'Continuous distribution', title: 'Exponential Distribution', lede: 'Models the time between events in a process where events occur continuously and independently at a constant average rate (e.g., time until next phone call, equipment failure time, radioactive decay).' },
  groups: [
    { id: 'where', name: 'Where it lives', pairs: [
      [{ formula: '$X \\in [0, \\infty)$', text: 'Support (domain)' },
       { formula: '$[0, \\infty)$', text: 'Bounds / range: non-negative real numbers' }],
      [{ formula: 'Infinite (continuous)', text: 'Finite or infinite?' },
       { formula: '$\\lambda$', text: 'Parameters: $\\lambda$ (lambda, the rate parameter), where $\\lambda > 0$' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Memoryless property; continuous analog of geometric distribution; models waiting times for Poisson processes; probabilities decay exponentially.', pairs: [
      [{ formula: '$f(x) = \\lambda e^{-\\lambda x}$', text: 'PDF (probability density function): for $x \\geq 0$' },
       { formula: '$F(x) = 1 - e^{-\\lambda x}$', text: 'CDF (cumulative distribution function): for $x \\geq 0$' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\dfrac{1}{\\lambda}$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\dfrac{1}{\\lambda^2}$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\dfrac{1}{\\lambda}$', text: 'Standard deviation' },
       { formula: '$0$', text: 'Mode (always)' }],
      [{ formula: '$\\dfrac{\\ln 2}{\\lambda} \\approx \\dfrac{0.693}{\\lambda}$', text: 'Median' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table normalTable (profile of the normal distribution: 13 property rows); every row's content comes from the table, grouped into three families, with the description as the heading line.
const normalProfileSheet = {
  header: {
    kicker: 'Continuous distribution',
    title: 'Normal Distribution',
    lede: 'Models measurements that cluster symmetrically around a central value with characteristic bell-shaped curve (e.g., heights, test scores, measurement errors).',
  },
  groups: [
    { id: 'where', name: 'Where it lives', pairs: [
      [{ formula: '$X \\in (-\\infty, \\infty)$', text: 'Support (domain)' },
       { formula: '$(-\\infty, \\infty)$', text: 'Bounds / range: all real numbers' }],
      [{ formula: 'Infinite (continuous)', text: 'Finite or infinite?' },
       { formula: '$\\mu$, $\\sigma$', text: 'Parameters: $\\mu$ (mu, the mean or center), $\\sigma$ (sigma, the standard deviation), where $\\sigma > 0$' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Symmetric around the mean; values closer to $\\mu$ are more likely; describes aggregated effects of many independent random factors.', pairs: [
      [{ formula: '$f(x) = \\dfrac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}$', text: 'PDF (probability density function)' },
       { formula: '$F(x) = \\Phi\\left(\\dfrac{x - \\mu}{\\sigma}\\right)$', text: 'CDF (cumulative distribution function): $\\Phi$ is the standard normal CDF (no closed form, requires numerical methods or tables)' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\mu$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\sigma^2$', text: 'Variance' }],
      [{ formula: '$\\sigma$', text: 'Standard deviation' },
       { formula: '$\\mu$', text: 'Mode (the mean)' }],
      [{ formula: '$\\mu$', text: 'Median (the mean)' }],
    ] },
  ],
}
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

const tx_howContinuousDiffer = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  facets: [
    { label: 'Support', criterion: 'Where values can exist', types: [
      { id: 'sup-line', name: 'Entire real line', example: '$(-\\infty, +\\infty)$', condition: 'Normal: measurements that can be positive or negative.' },
      { id: 'sup-nonneg', name: 'Non-negative values', example: '$[0, \\infty)$', condition: 'Exponential: waiting times that cannot be negative.' },
      { id: 'sup-finite', name: 'Finite support', example: '$[a, b]$, $[0, 1]$', condition: 'Uniform and beta: bounded measurements like proportions or percentages.' }
    ] },
    { label: 'Shape', criterion: 'Symmetry and skewness', types: [
      { id: 'sh-sym', name: 'Symmetric', condition: 'Normal and uniform: balanced phenomena.' },
      { id: 'sh-right', name: 'Right-skewed', condition: 'Exponential: most probability near zero.' },
      { id: 'sh-var', name: 'Depends on its parameters', condition: 'Beta: symmetric, left-skewed, right-skewed or U-shaped.' }
    ] },
    { label: 'Modeling intent', criterion: 'What they represent', types: [
      { id: 'mi-add', name: 'Additive processes', condition: 'Normal: also measurement errors.' },
      { id: 'mi-time', name: 'Time between random events', condition: 'Exponential.' },
      { id: 'mi-mult', name: 'Multiplicative processes', condition: 'Lognormal: income or stock prices.' },
      { id: 'mi-fail', name: 'Failure rates that change over time', condition: 'Weibull.' }
    ] },
    { label: 'Parameter roles', criterion: 'Control and flexibility', types: [
      { id: 'pr-loc', name: 'Location', example: '$\\mu$', condition: 'Shifts the distribution horizontally.' },
      { id: 'pr-scale', name: 'Scale', example: '$\\sigma$', condition: 'Controls spread.' },
      { id: 'pr-shape', name: 'Shape', condition: 'Fundamentally alters the form of the curve, as in beta or Weibull.' }
    ] }
  ]
};

import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_continuousRelations = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"kinds":{"special":{"label":"special case","color":"#06357A","dash":""},"transform":{"label":"transformation","color":"#2563EB","dash":"6 4"},"limit":{"label":"limit","color":"#B45309","dash":"2 4"},"link":{"label":"connected","color":"#64748b","dash":""}},"graph":{"cols":4,"rows":4,"height":440,"nodeWidth":130,"hint":"Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.","bands":[{"from":0,"to":1,"label":"Discrete","color":"#f1f5f9"},{"from":1,"to":4,"label":"Continuous","color":"#eff6ff"}],"nodes":[{"id":"bin","name":"Binomial","x":0,"y":0.25,"href":"/probability/distributions/discrete/binomial"},{"id":"poi","name":"Poisson","x":0,"y":2,"href":"/probability/distributions/discrete/poisson"},{"id":"norm","name":"Normal","x":1,"y":0.25,"href":"/probability/distributions/continuous/normal"},{"id":"logn","name":"Lognormal","x":1,"y":1.35},{"id":"exp","name":"Exponential","x":1,"y":2,"href":"/probability/distributions/continuous/exponential"},{"id":"uni","name":"Uniform","x":1,"y":3,"href":"/probability/distributions/continuous/uniform"},{"id":"chi","name":"Chi-squared","x":2,"y":1.35},{"id":"gam","name":"Gamma","x":2,"y":2},{"id":"beta","name":"Beta","x":2,"y":3},{"id":"t","name":"Student's t","x":3,"y":0.25},{"id":"f","name":"F","x":3,"y":1.35}],"edges":[{"from":"exp","to":"gam","kind":"special","label":"shape $1$","text":"the gamma distribution generalizes the exponential: with shape parameter $1$ you get the exponential back"},{"from":"chi","to":"gam","kind":"special","text":"the chi-squared distribution is a special case of the gamma distribution"},{"from":"uni","to":"beta","kind":"special","label":"$(1, 1)$","text":"the beta distribution with parameters $(1, 1)$ becomes the uniform distribution on $[0, 1]$"},{"from":"norm","to":"logn","kind":"transform","label":"$e^X$","text":"if $X$ is normal, then $e^X$ is lognormal"},{"from":"norm","to":"chi","kind":"transform","label":"sum of squares","text":"the chi-squared distribution emerges when you sum squared standard normal variables"},{"from":"chi","to":"f","kind":"transform","label":"ratio of two","text":"the ratio of two chi-squared variables, each divided by its degrees of freedom, yields an F-distribution"},{"from":"chi","to":"t","kind":"transform","text":"a standard normal divided by the square root of a scaled chi-squared variable yields a Student's t-distribution"},{"from":"t","to":"norm","kind":"limit","label":"more degrees of freedom","text":"Student's t approaches the normal as degrees of freedom increase"},{"from":"bin","to":"norm","kind":"limit","text":"the binomial approaches the normal under certain conditions, bridging the discrete-continuous divide"},{"from":"poi","to":"exp","kind":"link","label":"waiting times","text":"the Poisson process generates exponential waiting times"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ComparisonTable2 from '@/app/components/infographics/comparison-table/ComparisonTable2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'

// FeatureMatrix 2026-11-10: "Matching the data to a distribution", from the page's own text.
const featureMatrixData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
    features: [
      { id: 'support', name: 'Support', sub: 'what values it allows', type: 'tag', tags: {
        all: { label: 'either direction', color: '#06357A', bg: '#dbeafe' },
        pos: { label: '[0, ∞)', color: '#2563EB', bg: '#eff6ff' },
        bounded: { label: 'bounded', color: '#B45309', bg: '#fef3c7' } } },
      { id: 'process', name: 'What generated the data', type: 'text' },
      { id: 'shape', name: 'Shape', type: 'tag', tags: {
        sym: { label: 'symmetric, bell-shaped', color: '#06357A', bg: '#dbeafe' },
        right: { label: 'right-skewed', color: '#B45309', bg: '#fef3c7' } } },
    ],
    items: [
      { id: 'normal', name: 'Normal', values: { support: 'all', process: 'errors or natural variations', shape: 'sym' } },
      { id: 't', name: 't‑distribution', values: { support: null, process: null, shape: 'sym' } },
      { id: 'exp', name: 'Exponential', values: { support: 'pos', process: 'time between events', shape: 'right' } },
      { id: 'gamma', name: 'Gamma', values: { support: 'pos', process: null, shape: 'right' } },
      { id: 'lognormal', name: 'Lognormal', values: { support: null, process: 'products of random effects, growth processes', shape: 'right' } },
      { id: 'weibull', name: 'Weibull', values: { support: null, process: 'lifetimes where failure rates change', shape: null } },
      { id: 'beta', name: 'Beta', values: { support: 'bounded', process: null, shape: null } },
      { id: 'uniform', name: 'Uniform', values: { support: 'bounded', process: null, shape: null } },
    ],
  };
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Choose the right probability distribution", href: "/probability/distributions/methods/which-distribution", desc: "A decision tree: equally likely values, then counted or measured, then what produces the count or the measurement.", level: "strategy", here: "#decision" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find a binomial probability", href: "/probability/distributions/methods/binomial-probability", desc: "Count successes in $n$ independent trials: name $n$, $p$ and the values of $k$, then add PMF terms or use the complement.", level: "composite" },
      { skill: "Find a Poisson probability", href: "/probability/distributions/methods/poisson-probability", desc: "Events at an average rate: scale $\\lambda$ to the interval asked about, then use $e^{-\\lambda}\\lambda^k / k!$ or its complement.", level: "composite" },
      { skill: "Find a normal probability", href: "/probability/distributions/methods/normal-probability", desc: "Standardize with $z = (x - \\mu)/\\sigma$, then read the area from $\\Phi$: left tails, right tails and intervals.", level: "composite" },
      { skill: "Find a continuous uniform probability", href: "/probability/distributions/methods/continuous-uniform-probability", desc: "Equally likely anywhere on $[a, b]$: the probability of an interval is its length over $b - a$, after clipping to the support.", level: "composite" },
      { skill: "Find a discrete uniform probability", href: "/probability/distributions/methods/discrete-uniform-probability", desc: "Equally likely whole numbers from $a$ to $b$: count the values in the event and divide by $b - a + 1$.", level: "composite" },
      { skill: "Find a geometric probability", href: "/probability/distributions/methods/geometric-probability", desc: "Repeat a trial until the first success: $k - 1$ failures then one success, and a short tail formula for \"more than $k$ trials\".", level: "composite" },
      { skill: "Find a negative binomial probability", href: "/probability/distributions/methods/negative-binomial-probability", desc: "The trial of the $r$th success: $r - 1$ successes somewhere in the first $k - 1$ trials, then a success on trial $k$.", level: "composite" },
      { skill: "Find an exponential probability", href: "/probability/distributions/methods/exponential-probability", desc: "Waiting times at a constant rate: get $\\lambda$ from the mean, then use $1 - e^{-\\lambda x}$ or the tail $e^{-\\lambda x}$.", level: "composite" },
      { skill: "Find a normal percentile", href: "/probability/distributions/methods/normal-percentiles", desc: "Go backwards from an area to a value: find $z$ with $\\Phi(z) = p$, then $x = \\mu + z\\sigma$; also solve for $\\mu$ or $\\sigma$.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/distributions/methods", label: "All distribution methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/distributions/continuous')

  const keyWords=['continuous distribution','probability','probability distribution',
    'random variable','continuous distribution function',
    'continuous uniform','continuous uniform distribution',
    'probability density function uniform distribution','']



    const normalTable = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Normal Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
    <table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
        <thead>
            <tr>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Normal Distribution</th>
            </tr>
        </thead>
        <tbody>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models measurements that cluster symmetrically around a central value with characteristic bell-shaped curve (e.g., heights, test scores, measurement errors)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ (-∞, ∞)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Infinite (continuous)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(-∞, ∞) - all real numbers</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">μ (mu, the mean or center), σ (sigma, the standard deviation), where σ > 0</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Distribution Property/Mechanism</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Symmetric around the mean; values closer to μ are more likely; describes aggregated effects of many independent random factors</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PDF (Probability Density Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = (1/(σ√(2π))) × e<sup>-((x-μ)²/(2σ²))</sup></td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = Φ((x-μ)/σ) where Φ is the standard normal CDF (no closed form, requires numerical methods or tables)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = μ</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = σ²</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">σ</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mode</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">μ (the mean)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Median</td>
                <td style="padding: 12px 15px; color: #34495e;">μ (the mean)</td>
            </tr>
        </tbody>
    </table>
</body>
</html>
`;

const exponentialTable = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exponential Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
    <table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
        <thead>
            <tr>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Exponential Distribution</th>
            </tr>
        </thead>
        <tbody>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models the time between events in a process where events occur continuously and independently at a constant average rate (e.g., time until next phone call, equipment failure time, radioactive decay)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ [0, ∞)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Infinite (continuous)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞) - non-negative real numbers</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ (lambda, the rate parameter), where λ > 0</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Distribution Property/Mechanism</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Memoryless property; continuous analog of geometric distribution; models waiting times for Poisson processes; probabilities decay exponentially</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PDF (Probability Density Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = λe<sup>-λx</sup> for x ≥ 0</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = 1 - e<sup>-λx</sup> for x ≥ 0</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = 1/λ</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = 1/λ²</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">σ = 1/λ</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mode</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 (always)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Median</td>
                <td style="padding: 12px 15px; color: #34495e;">(ln 2)/λ ≈ 0.693/λ</td>
            </tr>
        </tbody>
    </table>
</body>
</html>
`;

const continuousUniformTable = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Continuous Uniform Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
    <table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
        <thead>
            <tr>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Continuous Uniform Distribution</th>
            </tr>
        </thead>
        <tbody>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models situations where all values in a continuous interval are equally likely (e.g., random arrival time within an hour, random point selection on a line segment)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ [a, b]</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Finite (continuous)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] where a < b (finite interval)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a (minimum value), b (maximum value), where a < b</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Distribution Property/Mechanism</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Constant probability density over the interval; all subintervals of equal length are equally probable; simplest continuous distribution</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PDF (Probability Density Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1/(b - a) for a ≤ x ≤ b; f(x) = 0 otherwise</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = 0 for x < a; F(x) = (x - a)/(b - a) for a ≤ x ≤ b; F(x) = 1 for x > b</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = (a + b)/2</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = (b - a)²/12</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">σ = (b - a)/√12</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mode</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Any value in [a, b] (all values equally probable)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Median</td>
                <td style="padding: 12px 15px; color: #34495e;">(a + b)/2</td>
            </tr>
        </tbody>
    </table>
</body>
</html>
`;

    // Concept introduction (section "what", "What Makes a Distribution
    // Continuous") — template C, failure first. Running instance: a bus
    // waiting time spread evenly over 0 to 10 minutes. Old what text is kept
    // in sectionsContent.what, unused; its four passages are carried in
    // unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciWaitTable = ciTableOpen(['question about the wait X', 'probability']) +
      ciRow(['between 4 and 5 minutes', '1/10']) +
      ciRow(['between 4 and 4.1 minutes', '1/100'], { shade: true }) +
      ciRow(['between 4 and 4.01 minutes', '1/1000']) +
      ciRow(['exactly 4 minutes', '0'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — the type all continuous distributions describe
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$, defines every continuous distribution
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$
- [Normal Distribution](!/probability/definitions#normal_distribution) — symmetric bell-shaped distribution with parameters $\\mu$, $\\sigma^2$
- [Exponential Distribution](!/probability/definitions#exponential_distribution) — waiting time between events at constant rate $\\lambda$
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, a key summary of any distribution
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$, the spread of any distribution`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},


normal:{
  title:`Normal Distribution`,
  content:``,
  before:``,
  after:``,
  
checklist:`<h2 style="color: #52525b;"> Checklist for Identifying a Normal Distribution</h2>
✔ Data clusters symmetrically around a central value (the mean).
✔ Most values fall near the mean, with frequency decreasing as you move away.
✔ The distribution is bell-shaped and symmetric.
✔ [Random variable](!/probability/random-variables) X represents continuous measurements that can be positive or negative.
✔ Applicable to natural phenomena, measurement errors, and sums of random variables (Central Limit Theorem).
`,
 

parameters:`<h3 style="color: #475569;">Parameters of Normal Distribution</h3>
**μ** (mu): mean or center of the distribution, where $\\mu \\in \\mathbb{R}$

**σ** (sigma): standard deviation, measuring spread around the mean, where $\\sigma > 0$

The normal distribution is fully characterized by these two parameters. **μ** determines the location (where the peak sits on the number line), while **σ** controls the spread (how wide or narrow the bell curve is). [Variance](!/probability/variance) is $\\sigma^2$, but we typically use $\\sigma$ as the primary parameter since it's in the same units as the data.`,


 notation:`<h3 style="color: #334155;">Notations Used</h3>
$X \\sim N(\\mu, \\sigma^2)$ — distribution of the [random variable](!/probability/random-variables) ([variance](!/probability/variance) notation).

$X \\sim \\text{Normal}(\\mu, \\sigma^2)$ — alternative explicit form.

$N(\\mu, \\sigma^2)$ — used to denote the distribution itself (not the [random variable](!/probability/random-variables)
).

$N(0, 1)$ — the standard normal distribution ($\\mu = 0, \\sigma = 1$).

$Z \\sim N(0, 1)$ — conventional notation for a standard normal [random variable](!/probability/random-variables)
.

**Note:** Some texts use $N(\\mu, \\sigma)$ with standard deviation instead of variance. Always check which convention is being used. Statistical software often takes the standard deviation instead.

Full account of these marks, including the reserved letters $Z$, $\\varphi$ and $\\Phi$: [normal distribution notation](!/probability/distributions/continuous/normal#2).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,



pdf:`<h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
The **probability density function (PDF)** of a **normal distribution** is given by:

$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}, \\quad -\\infty < x < \\infty$$

### Intuition Behind the Formula

* **Bell-Shaped Curve**: The normal distribution creates a symmetric, bell-shaped curve centered at $\\mu$.

* **Parameters**:
  * $\\mu$: The mean determines where the center of the bell sits
  * $\\sigma$: The standard deviation controls the width of the bell
  * $\\sigma^2$: The [variance](!/probability/variance) ($\\sigma$ squared) appears in the exponent

* **Support** (Range of the [Random Variable](!/probability/random-variables)):
  * The [random variable](!/probability/random-variables) $X$ can take any real value: $(-\\infty, +\\infty)$
  * While theoretically unbounded, approximately 99.7% of values fall within $\\mu \\pm 3\\sigma$
  * The **support** is the entire real line

* **Logic Behind the Formula**:
  * $\\frac{1}{\\sigma\\sqrt{2\\pi}}$: Normalization constant ensuring total area equals 1
  * $(x-\\mu)^2$: Squared distance from the mean (makes curve symmetric)
  * $e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$: Exponential decay as you move away from $\\mu$
  * The total area under the curve equals 1:
  
  $$\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$

**Practical Example:** Human heights follow approximately a normal distribution. If adult male heights have $\\mu = 175$ cm and $\\sigma = 7$ cm, then $X \\sim N(175, 49)$. The PDF tells us the relative likelihood of observing different heights, with the peak at 175 cm and decreasing probability as we move toward very short or very tall individuals.`,

cdf:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

$$F(x) = P(X \\leq x) = \\int_{-\\infty}^{x} \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(t-\\mu)^2}{2\\sigma^2}}\\,dt$$

**Standard Normal CDF**: For the standard normal distribution $N(0, 1)$, the CDF is traditionally denoted by $\\Phi(z)$:

$$\\Phi(z) = P(Z \\leq z) = \\int_{-\\infty}^{z} \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{t^2}{2}}\\,dt$$

**Key Properties**:
* $F(-\\infty) = 0$ and $F(+\\infty) = 1$
* $F(\\mu) = 0.5$ (the mean is the 50th percentile)
* The CDF is strictly increasing and S-shaped
* Any normal CDF can be expressed using the standard normal: $F(x) = \\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$

**Practical Use:** The normal CDF has no closed-form expression, so we use tables, calculators, or software. To find $P(X \\leq 180)$ when $X \\sim N(175, 49)$, convert to standard normal: $Z = (180-175)/7 \\approx 0.714$, then look up $\\Phi(0.714) \\approx 0.762$, meaning about 76.2% of values fall below 180.`,

meanVariance:`<h3 style="color: #1e3a8a;">Mean and Variance</h3>
**Expected Value (Mean)**:

$$E[X] = \\mu$$

The mean of a normal distribution is simply the parameter $\\mu$. This is also the median and mode—all three measures of center coincide for the normal distribution due to its symmetry.

**Variance**:

$$\\text{Var}(X) = \\sigma^2$$

The variance equals the parameter $\\sigma^2$. This measures the average squared deviation from the mean.

**Standard Deviation**:

$$\\text{SD}(X) = \\sigma$$

Standard deviation $\\sigma$ is more interpretable than variance because it's in the same units as the original data. It represents the typical distance of observations from the mean.

**Empirical Rule (68-95-99.7)**:
• Approximately 68% of data falls within $\\mu \\pm \\sigma$
• Approximately 95% of data falls within $\\mu \\pm 2\\sigma$
• Approximately 99.7% of data falls within $\\mu \\pm 3\\sigma$`,

link:'/probability/distributions/continuous/normal',

keyProperties:`<h3 style="color: #1e3a8a;">Key Properties and Special Characteristics</h3>
**Symmetry**: The normal distribution is perfectly symmetric about its mean. This means $P(X \\leq \\mu - a) = P(X \\geq \\mu + a)$ for any value $a$.

**Unimodal**: The distribution has a single peak (mode) at $x = \\mu$, where the probability density is highest.

**Asymptotic**: The tails approach (but never touch) the horizontal axis as $x \\to \\pm\\infty$. Theoretically, any value is possible, though extreme values are increasingly unlikely.

**Central Limit Theorem**: Perhaps the most important property—the sum or average of independent random variables tends toward a normal distribution as sample size increases, regardless of the original distribution (with some conditions).

**Linear Transformations**: If $X \\sim N(\\mu, \\sigma^2)$, then $aX + b \\sim N(a\\mu + b, a^2\\sigma^2)$. This property preserves normality under scaling and shifting.

**Standardization**: Any normal [random variable](!/probability/random-variables) can be standardized: $Z = \\frac{X - \\mu}{\\sigma}$ gives $Z \\sim N(0, 1)$, the standard normal distribution.

**Sums of Normals**: If $X_1 \\sim N(\\mu_1, \\sigma_1^2)$ and $X_2 \\sim N(\\mu_2, \\sigma_2^2)$ are independent, then $X_1 + X_2 \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)$.

**Maximum Entropy**: Among all distributions with specified mean and variance, the normal distribution has the maximum entropy (it's the "least informative" or "most random" distribution given those constraints).

**Why It Matters:** The normal distribution appears throughout statistics because of the Central Limit Theorem. Many statistical methods (t-tests, ANOVA, regression) assume normality or rely on it through the CLT. Understanding these properties helps you recognize when normal approximations are appropriate and when they break down.`,
},


// uniform:{
//       title:`Uniform Continuous Distribution`,
//       content:``,
//       before:``,
//       after:``,
  
//     },
uniform:{
  title:`Continuous Uniform Distribution`,
  content:``,
  before:``,
  after:``,
  link:'/probability/distributions/continuous/uniform',
  
  checklist:`<h2 style="color: #52525b;"> Checklist for Identifying a Continuous Uniform Distribution</h2>
✔ All values in a continuous interval are equally likely.
✔ The probability density is constant across the entire range.
✔ The distribution has a rectangular shape when graphed.
✔ Random variable X can take any value within a finite interval [a, b].
✔ Often models situations with complete uncertainty within known bounds.`,


  parameters:`<h3 style="color: #475569;">Parameters of Continuous Uniform Distribution</h3>
**a**: lower bound of the interval, where $a \\in \\mathbb{R}$

**b**: upper bound of the interval, where $b \\in \\mathbb{R}$ and $b > a$

The continuous uniform distribution is fully characterized by these two parameters. **a** and **b** define the endpoints of the interval where the random variable can take values. The distribution assigns equal probability density to every point in this interval, making it the simplest continuous distribution.`,

  notation:`<h3 style="color: #334155;">Notations Used</h3>
$X \\sim U(a, b)$ — distribution of the [random variable](!/probability/random-variables).

$X \\sim \\text{Uniform}(a, b)$ — alternative explicit form.

$U(a, b)$ or $\\text{Unif}(a, b)$ — used to denote the distribution itself (not the [random variable](!/probability/random-variables)).

$U(0, 1)$ — the standard uniform distribution on the unit interval.

**Note:** The continuous uniform distribution is distinct from the discrete uniform distribution. The continuous version has a probability density function, while the discrete version has a probability mass function.

Full account of these marks, including why $[a,b]$ and $(a,b)$ describe the same distribution here: [continuous uniform notation](!/probability/distributions/continuous/uniform#2).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,

  pdf:`<h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
The **probability density function (PDF)** of a **continuous uniform distribution** is given by:

$$f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$$

### Intuition Behind the Formula

* **Constant Density**: The uniform distribution has a flat, rectangular shape. The probability density is the same at every point within the interval [a, b].

* **Parameters**:
  * $a$: The minimum value the [random variable](!/probability/random-variables) can take
  * $b$: The maximum value the [random variable](!/probability/random-variables) can take
  * The width of the interval is $b - a$

* **Support (Range of the Random Variable)**:
  * The [random variable](!/probability/random-variables) $X$ can take any value in the closed interval: $[a, b]$
  * Outside this interval, the probability density is zero
  * The **support** is the finite interval [a, b]

* **Logic Behind the Formula**:
  * $\\frac{1}{b-a}$: The constant density ensures the total area under the curve equals 1
  * The height of the rectangle is $\\frac{1}{b-a}$ and the width is $b-a$, so area = height × width = 1
  * All subintervals of the same length have equal probability
  * The total area under the curve equals 1:
  
  $$\\int_{a}^{b} \\frac{1}{b-a}\\,dx = \\frac{1}{b-a} \\cdot (b-a) = 1$$

**Practical Example:** A bus arrives at a stop every 10 minutes. If you arrive at a random time, your wait time $X$ follows $U(0, 10)$. The PDF is $f(x) = \\frac{1}{10} = 0.1$ for $0 \\leq x \\leq 10$. Any 2-minute interval within this range has the same probability: $P(3 \\leq X \\leq 5) = P(7 \\leq X \\leq 9) = 0.1 \\times 2 = 0.2$.`,

  cdf:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

$$F(x) = \\begin{cases} 0 & \\text{if } x < a \\\\ \\frac{x-a}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 1 & \\text{if } x > b \\end{cases}$$

**Key Properties**:
* $F(a) = 0$ (no probability mass below the lower bound)
* $F(b) = 1$ (all probability mass is within [a, b])
* The [CDF(Cumulative Distribution Function)](!/probability/cdf) increases linearly from 0 to 1 within the interval [a, b]
* For any $x$ in [a, b], $F(x)$ represents the fraction of the interval covered from $a$ to $x$

**Practical Use:** The [CDF(Cumulative Distribution Function)](!/probability/cdf) for the uniform distribution is particularly simple. To find $P(X \\leq x)$ when $X \\sim U(0, 10)$ and $x = 3$: $F(3) = \\frac{3-0}{10-0} = 0.3$, meaning 30% of values fall below 3. For any probability calculation: $P(c \\leq X \\leq d) = F(d) - F(c) = \\frac{d-a}{b-a} - \\frac{c-a}{b-a} = \\frac{d-c}{b-a}$.`,

  meanVariance:`<h3 style="color: #1e3a8a;">Mean and Variance</h3>
**Expected Value (Mean)**:

$$E[X] = \\frac{a+b}{2}$$

The [expected value](!/probability/expected-value) of a uniform distribution is simply the midpoint of the interval. This reflects the distribution's perfect symmetry—the expected value lies exactly halfway between the bounds.

**Variance**:

$$\\text{Var}(X) = \\frac{(b-a)^2}{12}$$

The [variance](!/probability/variance) measures spread around the [mean](!/probability/expected-value). It depends on the square of the interval width. A wider interval means more variability in possible values.

**Standard Deviation**:

$$\\text{SD}(X) = \\frac{b-a}{\\sqrt{12}} = \\frac{b-a}{2\\sqrt{3}}$$

Standard deviation is approximately 28.9% of the interval width. For a uniform distribution on [0, 10], the standard deviation is about 2.89.

**Properties**:
• The median equals the mean: both are $(a+b)/2$
• Any value has equal density, but the distribution still has a well-defined center and spread
• Approximately 57.7% of values fall within one standard deviation of the mean (compared to 68% for normal)`,

  keyProperties:`<h3 style="color: #1e3a8a;">Key Properties and Special Characteristics</h3>
**Perfect Symmetry**: The uniform distribution is symmetric about its mean $(a+b)/2$. The probability density is identical at equal distances from the center: $f(\\mu - d) = f(\\mu + d)$ for any $d$.

**Memoryless in Relative Terms**: While not memoryless in the exponential sense, the uniform distribution has no "preferred" region—every subinterval of equal length has equal probability.

**Bounded Support**: Unlike the normal or [exponential distributions](!/probability/distributions/continuous/exponential), the uniform distribution has strict bounds. Values outside [a, b] have zero probability, making it ideal for modeling quantities with known limits.

**Maximum Entropy**: Among all continuous distributions with bounded support [a, b], the uniform distribution has maximum entropy. It represents complete uncertainty about where the value will fall within the interval—no region is favored over any other.

**Linear CDF**: The [CDF](!/probability/cdf) increases at a constant rate within [a, b]. This linearity makes probability calculations particularly straightforward and intuitive.

**Transformation Properties**: Linear transformations preserve uniformity. If $X \\sim U(a, b)$, then $cX + d \\sim U(ca + d, cb + d)$ for $c > 0$. This includes the important case that $\\frac{X-a}{b-a} \\sim U(0, 1)$, the standard uniform.

**Relation to Other Distributions**: The standard uniform $U(0, 1)$ is fundamental in probability theory and simulation. Most random number generators produce uniform random numbers, which can then be transformed to generate samples from any other distribution using the inverse transform method.

**Order Statistics**: For a sample from $U(0, 1)$, the order statistics have well-known beta distributions, making the uniform distribution central to the study of order statistics.

**Why It Matters:** The uniform distribution represents the principle of indifference—when all outcomes in an interval are equally likely. It's essential for modeling complete uncertainty within known bounds, serves as the foundation for random number generation, and appears in numerous statistical procedures and simulation methods.`,
},  
 



    

exponential:{
  title:`Exponential Distribution`,
  content:``,
  before:``,
  link:'/probability/distributions/continuous/exponential',
  after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use continuous distributions calculator](!/probability/calculators/continuous-distributions?tab=2) →@`,
  
  checklist:`<h2 style="color: #52525b;"> Checklist for Identifying an Exponential Distribution</h2>
✔ Models the time until an event occurs in a continuous process.
✔ Events occur independently at a constant average rate.
✔ The distribution is memoryless: past waiting time doesn't affect future waiting time.
✔ Random variable X represents waiting time, which is always non-negative.
✔ Commonly used for modeling lifetimes, time between arrivals, and decay processes.`,

  parameters:`<h3 style="color: #475569;">Parameters of Exponential Distribution</h3>
**λ** (lambda): rate parameter, where $\\lambda > 0$

The exponential distribution is fully characterized by a single parameter. **λ** represents the average rate at which events occur per unit time. Alternatively, the distribution is sometimes parameterized by $\\beta = 1/\\lambda$, the scale parameter, which represents the mean waiting time. Higher λ means events occur more frequently (shorter waiting times), while lower λ means events are rarer (longer waiting times).`,

  notation:`<h3 style="color: #334155;">Notations Used</h3>
$X \\sim \\text{Exp}(\\lambda)$ — distribution of the [random variable](!/probability/random-variables) (rate parameterization).

$X \\sim \\text{Exponential}(\\lambda)$ — alternative explicit form.

$\\text{Exp}(\\lambda)$ — used to denote the distribution itself (not the [random variable](!/probability/random-variables)).

$X \\sim \\text{Exp}(\\beta)$ — scale parameterization where $\\beta = 1/\\lambda$ is the mean.

**Note:** Always check whether the parameter represents the rate (λ) or the scale (β = 1/λ). Statistical software may use either convention. The rate parameterization is more common in probability theory.

Full account of these marks, including the mean fingerprint that reveals which convention a source uses: [exponential distribution notation](!/probability/distributions/continuous/exponential#2).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,

  pdf:`<h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
The **probability density function (PDF)** of an **exponential distribution** is given by:

$$f(x) = \\begin{cases} \\lambda e^{-\\lambda x} & \\text{if } x \\geq 0 \\\\ 0 & \\text{if } x < 0 \\end{cases}$$

### Intuition Behind the Formula

* **Decreasing Density**: The exponential distribution has its highest density at x = 0 and decreases exponentially as x increases. This reflects that shorter waiting times are more likely than longer ones.

* **Parameters**:
  * $\\lambda$: The rate parameter controls how quickly the density decreases
  * Higher $\\lambda$ means steeper decline (events happen more frequently)
  * Lower $\\lambda$ means gentler decline (events happen less frequently)

* **Support (Range of the Random Variable)**:
  * The [random variable](!/probability/random-variables) $X$ can take any non-negative value: $[0, \\infty)$
  * Time cannot be negative, so the support starts at zero
  * Theoretically unbounded above, though very large values have low probability
  * The **support** is the half-infinite interval $[0, \\infty)$

* **Logic Behind the Formula**:
  * $\\lambda$: The rate parameter also serves as the initial density at x = 0
  * $e^{-\\lambda x}$: Exponential decay function ensuring rapid decrease for larger x
  * The decay rate is proportional to λ: faster decay for larger λ
  * The total area under the curve equals 1:
  
  $$\\int_{0}^{\\infty} \\lambda e^{-\\lambda x}\\,dx = \\lambda \\left[-\\frac{1}{\\lambda}e^{-\\lambda x}\\right]_{0}^{\\infty} = 1$$

**Practical Example:** Customer service calls arrive at a help desk at an average rate of 5 per hour, so $\\lambda = 5$. The time $X$ (in hours) until the next call follows $\\text{Exp}(5)$. The PDF is $f(x) = 5e^{-5x}$ for $x \\geq 0$. The probability of waiting less than 6 minutes (0.1 hours) is $P(X \\leq 0.1) = 1 - e^{-5(0.1)} \\approx 0.393$, or about 39.3%.`,

  cdf:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

$$F(x) = \\begin{cases} 0 & \\text{if } x < 0 \\\\ 1 - e^{-\\lambda x} & \\text{if } x \\geq 0 \\end{cases}$$

**Key Properties**:
* $F(0) = 0$ (no probability mass below zero)
* $F(x) \\to 1$ as $x \\to \\infty$ (all probability is non-negative)
* The CDF increases from 0 to 1, rising fastest at the start and approaching 1 asymptotically
* For any $x \\geq 0$, $P(X > x) = 1 - F(x) = e^{-\\lambda x}$ (survival function)

**Memoryless Property**: The exponential distribution is the only continuous distribution with the memoryless property: $P(X > s + t \\mid X > s) = P(X > t)$. In terms of the CDF: knowing that $X > s$ doesn't change the probability that $X > s + t$ relative to waiting an additional time $t$ from the start.

**Practical Use:** The exponential CDF is one of the simplest to work with. To find $P(X \\leq x)$ when $X \\sim \\text{Exp}(3)$ and $x = 2$: $F(2) = 1 - e^{-3(2)} = 1 - e^{-6} \\approx 0.9975$, meaning about 99.75% of values fall below 2. The complementary probability $P(X > 2) = e^{-6} \\approx 0.0025$.`,

  meanVariance:`<h3 style="color: #1e3a8a;">Mean and Variance</h3>
**Expected Value (Mean)**:

$$E[X] = \\frac{1}{\\lambda}$$

The mean of an exponential distribution is the reciprocal of the rate parameter. If events occur at rate λ per unit time, the average waiting time is 1/λ. For example, if λ = 5 events per hour, the mean wait time is 1/5 = 0.2 hours (12 minutes).

**Variance**:

$$\\text{Var}(X) = \\frac{1}{\\lambda^2}$$

The variance equals the square of the mean. This unique relationship means that knowing the mean completely determines the variance, and vice versa. Higher variability accompanies longer average wait times.

**Standard Deviation**:

$$\\text{SD}(X) = \\frac{1}{\\lambda}$$

Remarkably, the standard deviation equals the mean for the exponential distribution. This means the typical deviation from the mean is as large as the mean itself, reflecting the distribution's high skewness and long right tail.

**Properties**:
• The median is $\\ln(2)/\\lambda \\approx 0.693/\\lambda$, which is always less than the mean (reflecting right skewness)
• The mode is 0 (the most likely value is the shortest possible wait time)
• The coefficient of variation is always 1, regardless of λ`,

  keyProperties:`<h3 style="color: #1e3a8a;">Key Properties and Special Characteristics</h3>
**Memoryless Property**: The exponential distribution's most distinctive feature. If $X \\sim \\text{Exp}(\\lambda)$, then $P(X > s + t \\mid X > s) = P(X > t)$ for all $s, t \\geq 0$. The amount of time already waited doesn't affect the distribution of remaining waiting time. This is the continuous analog of the geometric distribution's memoryless property.

**Long Right Tail**: The distribution is strongly right-skewed with a long tail extending toward infinity. While most values cluster near zero, there's always some probability of observing very large values. The skewness coefficient is exactly 2 for all exponential distributions.

**Constant Hazard Rate**: The hazard rate (instantaneous failure rate) is constant and equal to λ. This means the risk of an event occurring in the next instant remains the same regardless of how much time has passed. This property is equivalent to memorylessness.

**Relation to Poisson Process**: If events occur according to a Poisson process with rate λ, the time between consecutive events follows an exponential distribution with parameter λ. Conversely, if inter-arrival times are exponential with rate λ, the counting process is Poisson with rate λ.

**Minimum of Exponentials**: If $X_1, X_2, \\ldots, X_n$ are independent exponential random variables with rates $\\lambda_1, \\lambda_2, \\ldots, \\lambda_n$, then $\\min(X_1, X_2, \\ldots, X_n) \\sim \\text{Exp}(\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n)$. The minimum of exponentials is exponential with rate equal to the sum of rates.

**Sum of Exponentials**: The sum of $n$ independent $\\text{Exp}(\\lambda)$ random variables follows a gamma distribution with shape parameter $n$ and rate parameter λ. This connects the exponential to the broader gamma family.

**Lack of Memory in Reliability**: In reliability engineering, the memoryless property implies that a component with exponential lifetime doesn't age—its probability of failure in the next time unit is the same whether it's new or has been functioning for years. This makes exponential distributions suitable for modeling random failures but not wear-out failures.

**Transformation Properties**: If $X \\sim \\text{Exp}(\\lambda)$, then $cX \\sim \\text{Exp}(\\lambda/c)$ for $c > 0$. Scaling time scales the rate inversely.

**Why It Matters:** The exponential distribution is fundamental in queuing theory, reliability analysis, and survival analysis. Its memoryless property makes it mathematically tractable while providing reasonable models for many random arrival and failure processes. It's the continuous-time analog of the geometric distribution and serves as the building block for more complex models like the gamma and Weibull distributions.`,
},

what:{
      title:`What Makes a Distribution Continuous`,
      content:`A continuous probability distribution describes the behavior of a continuous [random variable](!/probability/random-variables)—one that can take any value within a given range, rather than being limited to distinct, separate values. Unlike [discrete distributions](!/probability/distributions/discrete) where you can list individual outcomes (like rolling a 1, 2, 3, 4, 5, or 6 on a die), continuous distributions involve measurements that flow seamlessly along a continuum.

The key characteristic is that the probability of any single exact value is actually zero. This might seem counterintuitive, but consider measuring someone's height: the probability of someone being exactly 170.00000... centimeters tall (with infinite precision) is essentially zero. Instead, we calculate probabilities over intervals—like the probability of someone being between 170 and 171 cm tall.

Mathematically, these distributions are described by a probability density function (PDF), where the area under the curve represents probability. The total area under the PDF always equals 1, representing certainty that some outcome will occur. To find the probability of a value falling within a specific range, we integrate the PDF over that interval—a process closely related to finding expected values and other moments of the distribution.

Common examples include the normal distribution (describing heights, test scores, measurement errors), the exponential distribution (modeling time between events), and the uniform distribution (representing equally likely outcomes across a range). These distributions are fundamental tools for modeling real-world phenomena involving measurements, time, distance, and other continuous variables.
`,
      before:``,
      after:``,
  
    },


    vs:{
  
      title:`Continuous vs Discrete Distributions`,
      content:`
Understanding whether your [random variable](!/probability/random-variables) is continuous or discrete determines which distribution family to use and how to calculate probabilities. The distinction fundamentally changes your mathematical approach.

[Discrete distributions](!/probability/distributions/discrete) deal with countable outcomes—things you can list individually. When you [roll dice](!/probability/models/dice-roll), count defective items, or track the number of customers arriving, you're working with discrete random variables. Here, each specific outcome has a non-zero probability, and you calculate probabilities by summing values from a probability mass function (PMF). On a graph, discrete distributions appear as distinct bars or points.

**Continuous distributions** handle measurements that flow along a continuum—height, time, temperature, distance. The underlying [random variable](!/probability/random-variables) can assume infinitely many values within any interval. Since individual points have probability zero, you must calculate probabilities over ranges by integrating the probability density function (PDF). Graphs show smooth curves where area represents probability.

**Choosing the right type:**
• Can you count the possible outcomes? Use discrete (binomial, Poisson, geometric)
• Are you measuring something? Use continuous (normal, exponential, uniform)
• Does your data come in whole numbers from counting? Discrete
• Does your data involve decimals from measurement? Continuous

**In practice, this means:**
• A) Discrete: work with individual probabilities; Continuous: work with probability densities
• B) Discrete: sum probabilities; Continuous: integrate over intervals
• C) Discrete: bars on graphs; Continuous: smooth curves where area matters

@academic[pitfall,aside:true,width:35%:Treating the density as a point probability
Writing $P(X < 3) = F(3) - f(3)$ for $X \\sim U(0, 10)$ gives $0.3 - 0.1 = 0.2$. A single point has probability $0$, so $P(X < 3) = P(X \\leq 3) = 0.3$.
[Read more](!#pitfall-treating-the-density-as-a-point-probability)]@

The switch from sums to areas also changes the role of the ends of an interval. In a discrete model, a strict or non-strict inequality decides whether the boundary value is counted. In a continuous model, the boundary is a single point on the axis, and the probability comes from the area between the ends.

`,
      before:``,
      after:``,
  
    },
    types:{
  
      title:`Types of Continuous Distributions`,
      content:`
Different continuous distributions model different types of real-world phenomena. Here are the most commonly encountered distributions and their typical applications:

[Normal (Gaussian) Distribution](!/probability/distributions/continuous#normal)
The bell-shaped curve that appears everywhere in nature and statistics. Models heights, test scores, measurement errors, and countless natural phenomena. Central to the Central Limit Theorem.

[Uniform Distribution](!/probability/distributions/continuous#uniform)
All values in a range are equally likely. Models random selection, rounding errors, or situations with no preference for any particular value within bounds.

[Exponential Distribution](!/probability/distributions/continuous#exponential)
Models waiting times between events in a Poisson process. Used for time until failure, time between arrivals, or radioactive decay. Memoryless property makes it unique.

**Beta Distribution**
Bounded between 0 and 1, perfect for modeling probabilities, proportions, and percentages. Highly flexible shape based on two parameters.

**Gamma Distribution**
Generalizes the exponential distribution to model waiting time for multiple events. Common in queuing theory and rainfall modeling.

**Chi-Squared Distribution**
Sum of squared independent standard normal variables. Fundamental in hypothesis testing, confidence intervals, and goodness-of-fit tests.

**Student's t-Distribution**
Similar to normal but with heavier tails. Used when sample sizes are small or population variance is unknown.

**Weibull Distribution**
Models lifetime and failure rates in reliability engineering. Shape parameter determines whether failure rate increases, decreases, or remains constant.

**Lognormal Distribution**
When the logarithm of a variable is normally distributed. Models income, particle sizes, stock prices, and anything involving multiplicative processes.

Classifying distributions into types helps you match real-world problems to the right mathematical model—whether you're analyzing lifetimes, measurements, or proportions. While all continuous distributions share common features like probability density functions and integration-based calculations(like [expected value](!/probability/expected-value), [variance](!/probability/variance) , standard deviation etc), they differ in shape, support, parameters, and the specific phenomena they best represent.

To compute probabilities for the normal, exponential or uniform distribution, use the [continuous distributions calculator](!/probability/calculators/continuous-distributions).

`,
      before:``,
      after:``,
  
    },
    shared:{
  
      title:`Shared Properties Across Continuous Distributions`,
      content:`
Despite their different shapes and applications, all continuous distributions share a fundamental mathematical structure. Understanding these common properties allows you to work with any continuous distribution using the same conceptual framework.

**Probability Density Function (PDF)**
Every continuous distribution has a PDF, $f(x)$, that describes the relative likelihood of values. While the formula changes between distributions, the PDF always integrates to 1 over the entire support.

**Cumulative Distribution Function (CDF)**
The [CDF](!/probability/cdf), $F(x)$, gives the probability that the [random variable](!/probability/random-variables) is less than or equal to x. Calculated by integrating the PDF from negative infinity to x, it always ranges from 0 to 1 and is non-decreasing.

**Mean (Expected Value)**
[Expected Value](!/probability/expected-value) is the center of mass of the distribution, calculated as the integral of x·f(x). Different distributions have different formulas, but the concept remains constant—it's where the distribution "balances."

**Variance and Standard Deviation**
Measures of spread around the mean. [Variance](!/probability/variance) is the expected value of squared deviations from the mean, while standard deviation is its square root, providing a measure in the original units.

**Quantiles and Percentiles**
The inverse of the CDF, quantiles identify values below which a given percentage of the distribution falls. The median (50th percentile) and quartiles work the same way across all continuous distributions.

These shared properties mean that once you understand how to work with one continuous distribution, you have the tools to work with any of them—only the specific formulas change.

`,
      before:``,
      after:``,
  
    },
    differ:{
  
      title:`How Continuous Distributions Differ`,
      content:`
While all continuous distributions share common mathematical properties, each type serves a distinct purpose. Understanding what makes them different helps you select the right distribution for your specific problem.

**Support: Where Values Can Exist**
Distributions differ fundamentally in their domain. The [normal](!/probability/distributions/continuous#normal) distribution spans the entire real line (-∞, +∞), suitable for measurements that can be positive or negative. The exponential distribution is restricted to non-negative values [0, ∞), perfect for waiting times that cannot be negative. The uniform and beta distributions have finite support [a, b] and [0, 1] respectively, ideal for bounded measurements like proportions or percentages.

**Shape: Symmetry and Skewness**
Some distributions are perfectly symmetric ([normal](!/probability/distributions/continuous#normal), [uniform](!/probability/distributions/continuous#uniform)), while others exhibit skewness. The exponential distribution is heavily right-skewed with most probability near zero. The beta distribution can be symmetric, left-skewed, right-skewed, or U-shaped depending on its parameters. Shape matters because it reflects the underlying process—symmetric for balanced phenomena, skewed for processes with natural boundaries or accumulation patterns.

**Modeling Intent: What They Represent**
Each distribution evolved to model specific phenomena. The [normal](!/probability/distributions/continuous#normal) distribution captures additive processes and measurement errors. The exponential models time between random events. The lognormal describes multiplicative processes like income or stock prices. The Weibull handles failure rates that change over time. Choosing correctly means matching your data's generation process to the distribution's assumptions.

**Parameter Roles: Control and Flexibility**
Parameters serve different purposes across distributions. Location parameters (μ) shift the distribution horizontally. Scale parameters (σ) control spread. Shape parameters (like those in beta or Weibull) fundamentally alter the curve's form. Some distributions need just one parameter (exponential), while others require two or more (normal, beta) for adequate flexibility.

This diversity exists because real-world phenomena are diverse—no single distribution can model waiting times, proportions, measurements, and failure rates equally well.`,
      before:``,
      after:``,
  
    },
    relations:{
  
      title:`Relationships Between Distributions`,
      content:`
Continuous distributions aren't isolated mathematical objects—they're interconnected through special cases, generalizations, and limiting behaviors. Understanding these relationships reveals deeper structure in probability theory and helps you navigate between distributions efficiently.

**Hierarchical Relationships**
Some distributions are generalizations of others. The gamma distribution generalizes the exponential: when the shape parameter equals 1, you get the exponential distribution back. Similarly, the chi-squared distribution is a special case of the gamma distribution. The beta distribution with parameters (1,1) becomes the uniform distribution on [0,1]. These hierarchies mean mastering one distribution gives you insight into several others.

**Transformations and Derived Distributions**
New distributions arise from transforming existing ones. If X follows a [normal](!/probability/distributions/continuous#normal) distribution, then e^X follows a lognormal distribution—the transformation creates a fundamentally different shape. The chi-squared distribution emerges when you sum squared standard normal variables. Taking the ratio of two chi-squared variables (each divided by its degrees of freedom) yields an F-distribution, and a standard normal divided by the square root of a scaled chi-squared variable yields a Student's t-distribution. These connections explain why certain distributions appear in statistical testing.


**Limiting Behaviors**
As parameters change, distributions can converge to others. The Student's t-distribution approaches the [normal](!/probability/distributions/continuous#normal) distribution as degrees of freedom increase—its heavier tails gradually thin out. The binomial distribution (discrete) approaches the normal distribution under certain conditions, bridging the discrete-continuous divide. The Poisson process generates exponential waiting times, linking discrete event counts to continuous time intervals.

**Why This Matters**
Recognizing relationships helps you choose distributions more strategically, understand why certain distributions appear in formulas, and see probability theory as a unified system rather than a collection of unrelated formulas. When you know the normal and understand transformations, the lognormal becomes intuitive rather than arbitrary.

`,
      before:``,
      after:``,
  
    },
    decision:{
  
      title:`Choosing the Right Distribution`,
      content:`
Selecting the appropriate continuous distribution is crucial for accurate modeling and analysis. Rather than memorizing formulas, focus on understanding the data-generating process and key characteristics of your measurements.

**Ask These Key Questions**

**What is the support?** Can your variable be negative, or only positive? If measuring time, distance, or counts, you need distributions with support [0, ∞) like exponential or gamma. For measurements that can go either direction (temperature changes, financial returns), consider the normal distribution. For bounded quantities like proportions or percentages, use beta or uniform distributions.

**What generated this data?** Understanding the underlying process is more important than fitting curves. Are you measuring time between events? Use exponential. Modeling lifetimes where failure rates change? Try Weibull. Dealing with products of random effects or growth processes? Consider lognormal. Measuring errors or natural variations? Normal distribution is likely appropriate.

**Is the data symmetric or skewed?** Plot your data first. Symmetric, bell-shaped data suggests normal or t-distributions. Right-skewed data (long tail toward higher values) points to exponential, lognormal, or gamma. Left-skewed data is rarer but might indicate a reflected distribution or beta with certain parameters.`,
      afterMatrix: `**Common Mistakes to Avoid**

Don't choose distributions solely by visual fit without considering the process. A skewed dataset might look exponential but actually be lognormal—the difference matters for predictions. Avoid using normal distributions for strictly positive data just because it's familiar. Don't ignore natural boundaries—modeling proportions with a normal distribution can predict impossible values below 0 or above 1.

When uncertain, let the data's origin guide you: what physical or logical process created these numbers? Match that process to the distribution's assumptions.

`,
      before:``,
      after:``,
  
    },
    working:{
  
      title:`Working with PDFs and CDFs`,
      content:`
Understanding probability density functions and cumulative distribution functions conceptually is one thing—knowing how to use them for actual calculations is another. Here's how these tools work in practice.

**The PDF: Density, Not Probability**

The probability density function f(x) tells you the relative likelihood of values, but f(x) itself is not a probability. In fact, f(x) can exceed 1, which would be impossible for a probability. Think of the PDF as describing the "concentration" of probability at different points. To find actual probabilities, you must integrate the PDF over an interval: P(a ≤ X ≤ b) = ∫[a to b] f(x)dx. This integral gives you the area under the curve between a and b.

**The CDF: Your Probability Calculator**

The cumulative distribution function F(x) = P(X ≤ x) answers the question "what's the probability the [random variable](!/probability/random-variables) is at most x?" This is directly usable. If you need P(X ≤ 5), just evaluate F(5). For P(X > 5), use 1 - F(5). For P(3 < X ≤ 7), calculate F(7) - F(3). The CDF eliminates the need for integration in many practical problems.

@academic[pitfall,aside:true,width:35%:Reading F(x) as the right tail
Taking $F(2)$ as $P(X > 2)$ for an exponential with $\\lambda = 1$ gives $1 - e^{-2} \\approx 0.865$, which is $P(X \\leq 2)$. The right tail is $P(X > 2) = 1 - F(2) = e^{-2} \\approx 0.135$.
[Read more](!#pitfall-reading-f-x-as-the-right-tail)]@

F always measures the area to the left of its argument. An event that lies to the right of a point, or between two points, is therefore built from left-hand areas and the total area of 1.

**The Fundamental Relationship**

The PDF and CDF are intimately connected: F(x) = ∫[-∞ to x] f(t)dt, and conversely, f(x) = dF(x)/dx.

`,
  contentAfterRule1: `

This means if you have one, you can find the other through calculus.

**Practical Workflow**

For hand calculations with standard distributions, use CDF tables or software rather than integrating PDFs manually. For non-standard problems, numerical integration works. Most statistical software provides both PDF values (for plotting) and CDF values (for probability calculations).

`,
      before:``,
      after:``,
  
    },
    parameters:{
  
      title:`Parameter Estimation`,
      content:`
When you have real-world data and believe it follows a particular distribution type, you still need to determine the specific parameter values that best fit your observations. Parameter estimation is the bridge between theoretical distributions and practical data analysis.

**Why Parameters Matter**

A [normal](!/probability/distributions/continuous#normal) distribution isn't useful until you know its mean μ and standard deviation σ. An exponential distribution requires its rate parameter λ. These parameters shape the distribution to match your specific dataset. Poor parameter estimates lead to inaccurate predictions and flawed decision-making.

**Method of Moments**

The simplest approach matches theoretical moments to sample moments. For a [normal](!/probability/distributions/continuous#normal) distribution, estimate μ with the sample mean x̄ and σ² with the sample variance s². For an exponential distribution, estimate λ as 1/x̄ since the theoretical mean equals 1/λ. This method is intuitive and computationally straightforward, though not always the most efficient.

@academic[pitfall,aside:true,width:35%:Using the sample mean as the rate
Taking $\\hat{\\lambda} = \\bar{x}$ for waiting times with sample mean $\\bar{x} = 4$ minutes gives a rate of 4 events per minute. Matching $E[X] = \\frac{1}{\\lambda}$ to $\\bar{x}$ gives $\\hat{\\lambda} = \\frac{1}{4} = 0.25$ per minute.
[Read more](!#pitfall-using-the-sample-mean-as-the-rate)]@

Each match runs through the formula that ties the parameter to the moment. For the normal distribution, μ is itself the mean. For the exponential, λ is a rate, counted in events per unit of time, while the sample mean x̄ is measured in units of time.

**Maximum Likelihood Estimation (MLE)**

MLE finds parameter values that make the observed data most probable. You construct a likelihood function—the probability of seeing your data given certain parameters—and maximize it. For many standard distributions, MLE formulas are well-established. For the normal distribution, MLE actually gives the same estimates as the method of moments. For others like the Weibull distribution, MLE requires numerical optimization but provides more accurate estimates, especially with smaller samples.

**Choosing Your Method**


Method of moments is quick and works well for simple distributions and large samples. MLE is preferred when you need optimal estimates, work with complex distributions, or have limited data. Modern statistical software handles both methods automatically, but understanding the principles helps you interpret results and recognize when estimates might be unreliable.`,
      before:``,
      after:``,
  
    },
    transformations:{
  
      title:`Transformations and Standardization`,
      content:`
Transforming [random variables](!/probability/random-variables) is a powerful technique that simplifies calculations, enables comparisons across different scales, and reveals relationships between distributions. Understanding how transformations affect continuous distributions is essential for practical statistical work.

**The Standard Normal Distribution**

The most important transformation in statistics converts any normal distribution to the standard normal with mean 0 and variance 1. Using the transformation Z = (X - μ)/σ, you standardize your variable. This Z-score tells you how many standard deviations a value is from the mean. Why standardize? Because we have extensive tables and software for the standard normal, and all normal distribution problems reduce to this single reference distribution.

@academic[pitfall,aside:true,width:35%:Dividing by the variance
Standardizing $x = 7$ from $X \\sim N(5, 2^2)$ with the variance gives $z = \\frac{7 - 5}{4} = 0.5$. With the standard deviation $\\sigma = 2$, $z = \\frac{7 - 5}{2} = 1$: the value is one standard deviation above the mean.
[Read more](!#pitfall-dividing-by-the-variance)]@

A z-score counts standard deviations, so it carries no units. A height and a test score can both have z = 1, which means each lies one standard deviation above its own mean.

**Linear Transformations**

When you transform X to Y = aX + b, the distribution shifts and scales predictably. Adding b shifts the distribution's location—if X ~ N(μ, σ²), then X + b ~ N(μ + b, σ²). Multiplying by a scales both location and spread—if X ~ N(μ, σ²), then aX ~ N(aμ, a²σ²). The normal and uniform families are preserved by every such transformation with a ≠ 0, which only changes the parameters. Not every family is: an exponential variable stays exponential when multiplied by a positive a, but not after a shift or a sign change.

**Nonlinear Transformations**

Nonlinear transformations create entirely new distributions. Taking e^X when X is normal produces a lognormal distribution. Squaring a standard normal variable gives a chi-squared distribution with 1 degree of freedom. Taking the logarithm of a lognormal variable returns you to the normal distribution. These transformations explain why certain distributions appear in specific contexts and provide tools for normalizing skewed data.

**Practical Applications**

Standardization enables fair comparisons—comparing test scores from different exams, or measurements in different units. Transformations can stabilize variance, meet statistical assumptions, or reveal linear relationships hidden in raw data. Understanding transformations means recognizing that the same underlying randomness can manifest in multiple distributional forms depending on how you measure or scale it.`,
      before:``,
      after:``,
  
    },
    visualization:{
  
      title:`Visualization and Interpretation`,
      content:`
Visual representation transforms abstract mathematical concepts into intuitive understanding. Learning to read and interpret distribution graphs is essential for working effectively with continuous probability.

**Density Curves as Shapes**

The probability density function appears as a smooth curve when plotted. The shape tells a story: a normal distribution's symmetric bell curve shows values clustering symmetrically around the mean. An exponential distribution's steep decline from the origin reveals that small values are most likely, with probability dropping off rapidly. A uniform distribution's flat horizontal line indicates all values are equally probable. Shape recognition helps you identify distributions in real data and understand their behavior at a glance.

**Probability as Area**

`,
  contentAfterRule2: `

To find P(2 ≤ X ≤ 5), locate 2 and 5 on the horizontal axis and measure the area between them under the curve. A wider interval captures more area, hence higher probability. The total area under any PDF always equals 1, representing certainty that some outcome will occur. This visual interpretation makes integration meaningful—you're literally measuring regions under curves.

**Parameter Effects on Shape and Spread**

Changing parameters reshapes the distribution dynamically. For the normal distribution, increasing σ flattens and widens the curve (more spread), while decreasing σ makes it taller and narrower (less spread). The mean μ slides the entire curve left or right without changing its shape. For the [exponential distribution](!/probability/distributions/continuous/exponential), increasing λ compresses probability toward zero (faster decay), while decreasing λ stretches it out (slower decay). Interactive visualizers let you manipulate parameters and immediately see these effects, building intuition about how distributions behave.

`,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj6:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip reads a continuous distribution with a rule from somewhere else. A single point has probability $0$, so strict and non-strict inequalities give the same answer; $F(x)$ is the area to the left, so the right tail is $1 - F(x)$; the method of moments estimates the rate as $\\frac{1}{\\bar{x}}$; and a z-score divides by $\\sigma$, not by $\\sigma^2$. Shrinking the interval, comparing with the shape of the density, or checking the units catches each slip.`,

    },
  
  }


  const introContent = {
  id: "intro",
  title: "Continuous Probability Models",
  content: `
Continuous probability distributions model random variables whose possible values lie on intervals rather than isolated points.
In these models, probabilities are assigned to ranges of values using density functions, and individual points have probability zero.
This section organizes continuous distributions, highlights their shared structure, and provides access to individual distribution models.`
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const dcNorm = (m, s) => (x) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
  const fpThreeShapes = { kind: 'pieces', svgTitle: 'Normal(2, 1), uniform on [1, 4] and exponential with rate 1: different supports and shapes, each with total area 1', xRange: [-1.5, 6], yRange: [0, 1.1],
    pieces: [
      { fn: dcNorm(2, 1), from: -1.5, to: 6, ends: [null, null], color: 'f' },
      { fn: () => 1 / 3, from: 1, to: 4, ends: ['closed', 'closed'], color: 'g' },
      { fn: (x) => Math.exp(-x), from: 0, to: 6, ends: ['closed', null], color: 'r' },
    ],
    notes: [{ x: 2.6, y: 1.0, text: 'normal: whole line, symmetric', pos: 'e', color: 'f' }, { x: 2.6, y: 0.9, text: 'uniform: [1, 4], flat', pos: 'e', color: 'g' }, { x: 2.6, y: 0.8, text: 'exponential: [0, ∞), skewed', pos: 'e', color: 'r' }, { x: 2.6, y: 0.68, text: 'each has total area 1', pos: 'e' }],
    caption: 'Same rule (area 1), different support and shape' };
  const fpStandardize = { kind: 'pieces', svgTitle: 'X ~ N(5, 2^2) and Z = (X - 5)/2 ~ N(0, 1): subtracting 5 moves the bell to 0, dividing by 2 makes it narrower and taller', xRange: [-4, 11], yRange: [0, 0.45],
    pieces: [
      { fn: dcNorm(5, 2), from: -1.5, to: 11, ends: [null, null], color: 'f', label: { text: 'X ~ N(5, 2²)', x: 5.3, y: dcNorm(5, 2)(5.3), pos: 'ne' } },
      { fn: dcNorm(0, 1), from: -4, to: 4, ends: [null, null], color: 'r', label: { text: 'Z ~ N(0, 1)', x: -1.2, y: dcNorm(0, 1)(-1.2), pos: 'nw' } },
    ],
    points: [{ x: 7, y: dcNorm(5, 2)(7), label: 'x = 7', pos: 'se' }, { x: 1, y: dcNorm(0, 1)(1), label: 'z = 1', pos: 'se' }],
    notes: [{ x: 5.6, y: 0.43, text: 'Z = (X − 5)/2', pos: 'e', color: 'r' }, { x: 5.6, y: 0.39, text: 'x = 7 is one σ above: z = 1', pos: 'e' }],
    caption: 'Standardizing: shift to mean 0, rescale to spread 1' };
  const conceptIntroFigures = {
    waitTable: ciWaitTable,
  };

  const demoUnits = {
    u_vs_0: demoUnitFrame({
      svg: continuousPdfDiagrams['uniform-pdf'],
      caption: 'Continuous uniform density, a = 0, b = 10',
      text: 'A continuous distribution has a density instead of probabilities at points: the flat line at height 1/10 is not a probability, and the probability of an interval is the area above it. A discrete variable would show separate bars whose heights are probabilities. Toggle to the CDF view and see the ramp that the area produces on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
    u_types_1: demoUnitFrame({
      svg: distributionExplorerDiagrams['normal-pdf'],
      caption: 'Standard normal density',
      text: 'The bell curve is the most used continuous family: symmetric about its mean, with a spread set by the standard deviation and tails that fall off quickly. The exponential and uniform families in the same explorer show a skewed and a flat alternative. Change the parameters and watch the bell move and widen on the',
      href: '/probability/visual-tools/distributions/normal',
      linkText: 'distribution explorer',
    }),
    u_working_2: demoUnitFrame({
      svg: continuousCdfDiagrams.exponential,
      caption: 'Exponential CDF, lambda = 1',
      text: 'Calculations with a continuous distribution go through the CDF: the probability of an interval is F at its right end minus F at its left end, so the area under the density never has to be integrated by hand once F is known. For the exponential family F(x) equals 1 minus e to the minus lambda x, which the curve traces. Pick an interval and read the difference on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    threeShapes: demoUnitFrame({
      svg: renderFunctionPlotV4(fpThreeShapes),
      caption: 'Three continuous families side by side',
      text: 'A normal curve with mean 2 and standard deviation 1, a uniform density on [1, 4] and an exponential density with rate 1, on one axis. The normal spreads over the whole line and is symmetric; the uniform is flat on its interval and zero outside it; the exponential starts at its highest point at 0 and decays to the right. Each encloses total area 1. What differs is where the probability can sit and how it is spread.',
    }),
    standardize: demoUnitFrame({
      svg: renderFunctionPlotV4(fpStandardize),
      caption: 'From X to the standard normal',
      text: 'X follows a normal distribution with mean 5 and standard deviation 2. Subtracting 5 slides the bell to centre 0; dividing by 2 squeezes it to spread 1, and the curve becomes taller so that its area stays 1. The result Z = (X &#8722; 5)/2 is standard normal. The value x = 7, one standard deviation above the mean, lands at z = 1: positions are kept, only the scale changes.',
    }),
  };

  const continuousFamilyOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Nine continuous families',
    preface: 'Different continuous distributions model different kinds of real-world quantities. Match the phenomenon to the family.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Same tools, different shapes',
    conclusion: 'All continuous distributions share densities and integration-based calculations like [expected value](!/probability/expected-value) and [variance](!/probability/variance); they differ in shape, support, parameters and the phenomena they fit.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Continuous distributions', example: 'f(x)', children: [
        { id: 'normal', name: '[Normal](!/probability/distributions/continuous/normal)', def: 'heights, test scores, measurement errors', example: 'bell curve' },
        { id: 'uniform', name: '[Uniform](!/probability/distributions/continuous/uniform)', def: 'every value in a range equally likely', example: 'rounding errors' },
        { id: 'exp', name: '[Exponential](!/probability/distributions/continuous/exponential)', def: 'waiting times between events', example: 'memoryless' },
        { id: 'beta', name: 'Beta', def: 'probabilities, proportions, percentages', example: 'on [0, 1]' },
        { id: 'gamma', name: 'Gamma', def: 'waiting time for several events', example: 'generalizes exponential' },
        { id: 'chi', name: 'Chi-squared', def: 'hypothesis tests, goodness of fit', example: 'sum of squared normals' },
        { id: 't', name: 'Student\'s t', def: 'small samples, unknown variance', example: 'heavier tails' },
        { id: 'weibull', name: 'Weibull', def: 'lifetimes and failure rates', example: 'reliability' },
        { id: 'lognormal', name: 'Lognormal', def: 'income, particle sizes, stock prices', example: 'log is normal' },
      ] },
    ],
  };

  // ComparisonTable2 (vs): discrete-continuous-comparison
  const discreteContinuousComparison = {
    kicker: 'distributions',
    title: 'Discrete and continuous, side by side',
    intro: 'Counting or measuring decides the type, and the type decides how probabilities are computed.',
    tallyLabel: 'compared',
    subjects: [
      { name: 'Discrete', anchor: '/probability/distributions/discrete', anchorLabel: 'discrete page' },
      { name: 'Continuous' },
    ],
    features: [
      { label: 'Outcomes', values: ['countable: things you can list one by one', 'a continuum: infinitely many values in any interval'] },
      { label: 'Data look like', values: ['whole numbers from counting', 'decimals from measuring'] },
      { label: 'A single value', values: ['has a non-zero probability', 'has probability $0$'] },
      { label: 'Described by', values: ['a probability mass function (PMF)', 'a probability density function (PDF)'] },
      { label: 'Probabilities by', values: ['summing probabilities', 'integrating over intervals'],
        note: 'For $X \\sim U(0, 10)$, $P(X < 3) = P(X \\leq 3) = 0.3$: in a continuous model the boundary point adds nothing.' },
      { label: 'On a graph', values: ['distinct bars or points', 'a smooth curve where area is probability'] },
      { label: 'Families', values: ['binomial, Poisson, geometric', 'normal, exponential, uniform'] },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Questions come
  // from material no heading asks: the moment-estimate fact box (Parameter
  // Estimation), the special cases and the t-distribution notes with their fact
  // box (Relationships Between Distributions, Types), and the warning about
  // natural boundaries under Choosing the Right Distribution.
  const faqQuestions = {
    obj1: {
      question: "Can a method-of-moments estimate contradict the data?",
      answer: "Yes. Fit $U(0, b)$ to the data $1, 2, 9$ by matching the mean $\\frac{b}{2}$ to $\\bar{x} = 4$: the estimate is $\\hat{b} = 8$, an upper bound below the observed $9$, so the fitted model calls a value that was seen impossible. Maximum likelihood takes $\\hat{b} = 9$, the largest value, which never contradicts the data. The method of moments is quick and works well for simple models and large samples; maximum likelihood is preferred with little data or complex models.",
      sectionId: "parameters"
    },
    obj2: {
      question: "Which continuous distributions are special cases of others?",
      answer: "Several. The gamma distribution with shape parameter $1$ is the exponential, and the sum of $n$ independent $\\text{Exp}(\\lambda)$ variables is gamma with shape $n$ and rate $\\lambda$. The chi-squared distribution with $\\nu$ degrees of freedom is the gamma with shape $\\frac{\\nu}{2}$ and rate $\\frac{1}{2}$. The beta distribution with parameters $(1, 1)$ is the uniform on $[0, 1]$.",
      sectionId: "relations"
    },
    obj3: {
      question: "Why shouldn't you model a proportion with a normal distribution?",
      answer: "Because the normal spreads over the whole real line, so it gives positive probability to values below $0$ and above $1$, which a proportion cannot take. Bounded quantities call for a distribution with bounded support, such as the beta on $[0, 1]$ or a uniform. The same check applies to strictly positive data such as waiting times: there the support $[0, \\infty)$ of the exponential or gamma fits, or a lognormal when the data come from multiplied effects.",
      sectionId: "decision"
    },
    obj4: {
      question: "When should you use Student's t instead of the normal distribution?",
      answer: "When the sample is small or the population variance is unknown. The t-distribution is a standard normal divided by the square root of a chi-squared variable scaled by its degrees of freedom, and the extra uncertainty shows as heavier tails. As the degrees of freedom grow, the tails thin out and t approaches the normal. At the other end, with one degree of freedom the density is $\\frac{1}{\\pi(1 + x^2)}$, and its tails are so heavy that it has no mean.",
      sectionId: "relations"
    }
  }

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-the-density-as-a-point-probability', name: `Treating the density as a point probability`, errorAt: 1,
        what: `A probability with a strict inequality is computed by taking the non-strict one and removing the boundary value, as for a discrete variable. The density at the boundary is used as the probability of that value.`,
        wrong: [`For $X \\sim U(0, 10)$,`, `With $F(3) = \\frac{3}{10} = 0.3$ and $f(3) = \\frac{1}{10} = 0.1$,
$$P(X < 3)$$
$$= P(X \\leq 3) - P(X = 3)$$
$$= F(3) - f(3) = 0.3 - 0.1$$
$$= 0.2$$`],
        right: [`For $X \\sim U(0, 10)$,`, `A single point has probability $0$ for a continuous variable, so nothing is removed.`, `$$P(X < 3) = P(X \\leq 3) - 0$$
$$= F(3)$$
$$= \\frac{3 - 0}{10 - 0} = 0.3$$`],
        why: `For a discrete variable, $P(X < 3)$ and $P(X \\leq 3)$ differ by the probability of the value $3$, and that habit is carried over. The density $f(3)$ looks like the natural stand-in for $P(X = 3)$, but it is a height, not an area.`,
        check: `Shrink the interval. $P(3 \\leq X \\leq 3 + h) = 0.1h$ for $X \\sim U(0, 10)$, which goes to $0$ as $h$ goes to $0$; whatever the density, the area above one point is $0$.` },
      { id: 'reading-f-x-as-the-right-tail', name: `Reading F(x) as the right tail`, errorAt: 0,
        what: `A question asks for the probability that $X$ exceeds a value, and $F$ at that value is given as the answer. $F$ is the area to the left.`,
        wrong: [`For an exponential variable with $\\lambda = 1$,
$$P(X > 2) = F(2) = 1 - e^{-2}$$
$$\\approx 0.865$$`],
        right: [`The right tail is what remains of the total area after the left part.`, `$$P(X > 2) = 1 - F(2)$$
$$= 1 - (1 - e^{-2})$$
$$= e^{-2} \\approx 0.135$$`],
        why: `The CDF is the number that tables and software return, and it is easy to report it without asking which side of the point it covers. For the exponential, $F(x) = 1 - e^{-\\lambda x}$ already contains a "$1 -$", which makes it look like a complement.`,
        check: `Compare with the shape. The exponential density with $\\lambda = 1$ is highest at $0$ and falls quickly, so most of the area lies below $2$, and the probability of exceeding $2$ must be small.` },
      { id: 'using-the-sample-mean-as-the-rate', name: `Using the sample mean as the rate`, errorAt: 0,
        what: `In the method of moments for the exponential distribution, the sample mean is used directly as the estimate of $\\lambda$. But $\\lambda$ is a rate, and the mean of the distribution is $\\frac{1}{\\lambda}$.`,
        wrong: [`Waiting times between arrivals have sample mean $\\bar{x} = 4$ minutes, so
$$\\hat{\\lambda} = \\bar{x} = 4 \\text{ per minute}$$`],
        right: [`The theoretical mean $\\frac{1}{\\lambda}$ is matched to the sample mean, and the equation is solved for $\\lambda$.`, `$$\\frac{1}{\\hat{\\lambda}} = \\bar{x} = 4$$
$$\\Rightarrow$$
$$\\hat{\\lambda} = \\frac{1}{4} = 0.25 \\text{ per minute}$$`],
        why: `For the normal distribution the parameter $\\mu$ is the mean, so the sample mean is the estimate directly; the same shortcut is carried over to a distribution whose parameter is not the mean.`,
        check: `Look at the units. A mean of 4 minutes between arrivals means one arrival every 4 minutes, which is a quarter of an arrival per minute; a rate of 4 per minute would mean an arrival every 15 seconds.` },
      { id: 'dividing-by-the-variance', name: `Dividing by the variance`, errorAt: 1,
        what: `A normal value is standardized with $\\sigma^2$ in the denominator instead of $\\sigma$, often because the distribution is written as $N(\\mu, \\sigma^2)$ and the second number is copied straight into the formula.`,
        wrong: [`For $X \\sim N(5, 2^2)$,`, `Written $N(5, 4)$, and $x = 7$,
$$z = \\frac{7 - 5}{4} = 0.5$$`],
        right: [`For $X \\sim N(5, 2^2)$,`, `The denominator is the standard deviation $\\sigma = \\sqrt{4} = 2$.`, `$$z = \\frac{x - \\mu}{\\sigma} = \\frac{7 - 5}{2} = 1$$`],
        why: `The usual notation $N(\\mu, \\sigma^2)$ puts the variance in the second place, while the z-score formula needs its square root.`,
        check: `$7$ is exactly one step of $\\sigma = 2$ above the mean $5$, so its z-score must be $1$. A z-score is a count of standard deviations, and it has to agree with that count on simple values.` },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    normalCurve: scenePicture({"expressions":[{"text":"m = 0","slider":{"min":-3,"max":3,"step":0}},{"text":"s = 1","slider":{"min":0.7,"max":3,"step":0}},{"text":"y = e^(-(x - m)^2/(2*s^2))/(s*sqrt(2*pi))","color":"#2563EB","width":2.5}],"view":{"cx":0,"cy":0.25,"ux":0.02,"uy":0.0022}}, {"width":560,"height":320}),
  }
   return {
      props:{
        pageTheorems,
    gsFigures,
    pitfallData,
    faqQuestions,
    discreteContinuousComparison,
    continuousFamilyOutline,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         normalTable,
         exponentialTable,
         continuousUniformTable,
          seoData: {
        title: "Continuous Distributions: Normal, Exponential, Uniform & More | Learn Math Class",
        description: "Learn the main continuous probability distributions: normal, exponential and uniform. Compare their density functions, parameters, CDFs and key properties, and see how to choose the right model.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/continuous",
         name: "Continuous Distributions"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ContinuousDistributionsPage({ pageTheorems,  gsFigures, pitfallData,discreteContinuousComparison, continuousFamilyOutline, seoData,sectionsContent , introContent,
    normalTable,
         exponentialTable,
         continuousUniformTable, demoUnits, conceptIntroFigures, faqQuestions
}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "what" concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `For a die, a distribution lists each value with its probability. Try the same for a waiting time.`,
        content: [
          `A bus arrives at a random moment in the next $10$ minutes, every moment equally likely. What is the probability of waiting exactly $4$ minutes?`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Every exact waiting time gets probability 0 — yet some wait always happens.`,
        content: [
          ciTable('waitTable'),
          `Each narrower interval holds a tenth as much probability. Squeezed down to the single value $4$, nothing is left, and the same is true of every other value. A list of values and probabilities would be all zeros.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Probability lives on intervals, not on single points.`,
        content: [
          `The key characteristic is that the probability of any single exact value is actually zero. This might seem counterintuitive, but consider measuring someone's height: the probability of someone being exactly 170.00000... centimeters tall (with infinite precision) is essentially zero. Instead, we calculate probabilities over intervals—like the probability of someone being between 170 and 171 cm tall.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A distribution is **continuous** when it belongs to a [continuous random variable](!/probability/definitions#continuous_random_variable): one that can take any value in a range, with every single value having probability $0$ and probabilities given by areas under a density curve.`,
        formula: [
          `A continuous probability distribution describes the behavior of a continuous [random variable](!/probability/random-variables)—one that can take any value within a given range, rather than being limited to distinct, separate values. Unlike [discrete distributions](!/probability/distributions/discrete) where you can list individual outcomes (like rolling a 1, 2, 3, 4, 5, or 6 on a die), continuous distributions involve measurements that flow seamlessly along a continuum.`,
          `Mathematically, these distributions are described by a probability density function (PDF), where the area under the curve represents probability. The total area under the PDF always equals 1, representing certainty that some outcome will occur. To find the probability of a value falling within a specific range, we integrate the PDF over that interval—a process closely related to finding expected values and other moments of the distribution.`,
        ],
        footer: `So for the bus, the density is $\\frac{1}{10}$ on $[0, 10]$, and $P(4 \\le X \\le 5)$ is the area $1 \\times \\frac{1}{10} = \\frac{1}{10}$.`,
      },
      {
        id: 'kind',
        lead: `Continuous distributions model measurements: time, length, weight, error.`,
        content: [
          `Common examples include the normal distribution (describing heights, test scores, measurement errors), the exponential distribution (modeling time between events), and the uniform distribution (representing equally likely outcomes across a range). These distributions are fundamental tools for modeling real-world phenomena involving measurements, time, distance, and other continuous variables.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Probability 0 does not mean impossible.`,
        content: [
          `Some waiting time does happen, and whatever it turns out to be had probability $0$ beforehand. For a continuous variable, an impossible outcome and an outcome of probability $0$ are not the same thing. The contrast with [discrete distributions](!/probability/distributions/discrete) is set out next.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers continuous against discrete distributions, the main continuous families, their shared and differing properties, how to choose and work with them, and how to estimate, transform and read them.`,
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
          sectionsContent.obj0.after,
        ]
    },

    {
        id:'what',
        title:sectionsContent.what.title,
        link:'',
        content:[
          <ConceptIntro key={'what-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'vs',
        title:sectionsContent.vs.title,
        link:'',
        content:[
          sectionsContent.vs.content,
                  <div key={'unit-u_vs_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_vs_0 }} />,
          `The named families differ in the shape of that density.`,
          `The practical differences above, row by row.`,
          <DiagramFrame
            key={'vs-comparison'}
            id="discrete-continuous-comparison"
            title="Discrete and continuous, side by side"
            source="/probability/distributions/continuous"
          >
            <ComparisonTable2 data={discreteContinuousComparison} />
          </DiagramFrame>,
          `Most rows follow from the third one. Once a single value has probability $0$, probabilities have to come from intervals, sums become integrals, and bars become a curve whose area is the probability.`,
        ]
    },
    {
        id:'types',
        title:sectionsContent.types.title,
        link:'',
        content:[
          sectionsContent.types.content,
                  <div key={'unit-u_types_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_types_1 }} />,
          `All these families share the properties listed next.`,
          <DiagramFrame
            key={'types-diagram'}
            id="continuous-families-outline"
            title="Nine continuous distribution families"
            source="/probability/distributions/continuous"
          >
            <TaxonomyOutline data={continuousFamilyOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },
     {
        id:'decision',
        title:sectionsContent.decision.title,
        link:'',
        content:[
          sectionsContent.decision.content,
          <DiagramFrame
            key={'feature-matrix-choosing-continuous-distribution-matrix'}
            id="choosing-continuous-distribution-matrix"
            title="Matching the data to a distribution"
            source="/probability/distributions/continuous"
            related={false}
            before={"The three questions above as columns, one row per distribution the section names. A dash means the section does not say."}
            after={"No single column decides: the support narrows the field, and the process behind the data picks between what is left."}
          >
            <FeatureMatrix data={featureMatrixData} />
          </DiagramFrame>,
          sectionsContent.decision.afterMatrix,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which probability distribution should I use?](!/probability/distributions/methods/which-distribution) →@`,
        ]
    },
    // {
    //     id:'normal',
    //     title:sectionsContent.normal.title,
    //     link:'',
    //     content:[

       
    //          <SvgDiagram
    //         key={'normal'}
    // layout='horizontal'
   
    // data={distributionsDiagramsData['normal distribution']}
    // />,

    //    sectionsContent.normal.checklist,
    //     sectionsContent.normal.parameters,
    //     sectionsContent.normal.notation,
    //     sectionsContent.normal.pdf,
    //     sectionsContent.normal.cdf,
    //     sectionsContent.normal.meanVariance,
    //     sectionsContent.normal.keyProperties,


    //     ]
    // },

    {
    id:'normal',
    title:sectionsContent.normal.title,
    link:sectionsContent.normal.link,
    content:[
        <SvgDiagram
            key={'normal'}
            layout='horizontal'
            data={distributionsDiagramsData['normal distribution']}
        />,
        
       <div key={'checklist-normal'} style={{background: 'linear-gradient(to right, #fafafa 0%, #f5f5f5 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #e5e7eb',transform:'scale(0.9)'}}>
            {processContent(sectionsContent.normal.checklist)}
        </div>,
        // <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1'}}>
        //     {processContent(sectionsContent.normal.parameters)}
        // </div>,
//         <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//     {processContent(sectionsContent.normal.parameters)}
// </div>,
        // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.notation)}
        // </div>,
        
        // <div key={'pdf-normal'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.pdf)}
        // </div>,
        
        // <div key={'cdf-normal'} style={{background: 'linear-gradient(to right, #dbeafe 0%, #bfdbfe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #3b82f6',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.cdf)}
        // </div>,
        
        // <div key={'meanVariance-normal'} style={{background: 'linear-gradient(to right, #bfdbfe 0%, #93c5fd 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #2563eb',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.meanVariance)}
        // </div>,
        
        <div key={'keyProperties-normal'} style={{background: 'linear-gradient(to right, #93c5fd 0%, #60a5fa 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #1d4ed8',transform:'scale(0.9)'}}>
            {processContent(sectionsContent.normal.keyProperties)}
        </div>,
        <DiagramFrame
          key={'formula-sheet-normal-profile'}
          id="normal-distribution-profile"
          title="Normal Distribution at a Glance"
          source="/probability/distributions/continuous"
          related={false}
          layout="top"
        >
          <FormulaSheet data={normalProfileSheet} variant="grouped" />
        </DiagramFrame>,
    ]
},


{
    id:'uniform',
    title:sectionsContent.uniform.title,
    link:sectionsContent.uniform.link,
    content:[
        <SvgDiagram
            key={'uniform'}
            layout='horizontal'
            data={distributionsDiagramsData['continuous uniform distribution']}
        />,
        
        <div key={'checklist-uniform'} style={{background: 'linear-gradient(to right, #fafafa 0%, #f5f5f5 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #e5e7eb',transform:'scale(0.9)'}}>
            {processContent(sectionsContent.uniform.checklist)}
        </div>,
        
        // <div key={'parameters-uniform'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.uniform.parameters)}
        // </div>,
        
        // <div key={'notation-uniform'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.uniform.notation)}
        // </div>,
        
        // <div key={'pdf-uniform'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.uniform.pdf)}
        // </div>,
        
        // <div key={'cdf-uniform'} style={{background: 'linear-gradient(to right, #dbeafe 0%, #bfdbfe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #3b82f6',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.uniform.cdf)}
        // </div>,
        
        // <div key={'meanVariance-uniform'} style={{background: 'linear-gradient(to right, #bfdbfe 0%, #93c5fd 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #2563eb',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.uniform.meanVariance)}
        // </div>,
        
        <div key={'keyProperties-uniform'} style={{background: 'linear-gradient(to right, #93c5fd 0%, #60a5fa 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #1d4ed8',transform:'scale(0.9)'}}>
            {processContent(sectionsContent.uniform.keyProperties)}
        </div>,
        <DiagramFrame
          key={'formula-sheet-continuous-uniform-distribution-profile'}
          id="continuous-uniform-distribution-profile"
          title="Continuous Uniform Distribution at a Glance"
          source="/probability/distributions/continuous"
          related={false}
          layout="top"
        >
          <FormulaSheet data={continuousUniformProfileSheet} variant="grouped" />
        </DiagramFrame>
    ]
},
    // {
    //     id:'uniform',
    //     title:sectionsContent.uniform.title,
    //     link:'',
    //     content:[
          
    //          <SvgDiagram
    //         key={'uniform'}
    // layout='horizontal'
   
    // data={distributionsDiagramsData['continuous uniform distribution']}
    // />,
          
    //     ]
    // },

    {
    id:'exponential',
    title:sectionsContent.exponential.title,
    link:sectionsContent.exponential.link,
    content:[
        <SvgDiagram
            key={'exponential'}
            layout='horizontal'
            data={distributionsDiagramsData['exponential distribution']}
        />,
        
        <div key={'checklist-exponential'} style={{background: 'linear-gradient(to right, #fafafa 0%, #f5f5f5 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #e5e7eb',transform:'scale(0.9)'}}>
            {processContent(sectionsContent.exponential.checklist)}
        </div>,
        
        // <div key={'parameters-exponential'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.exponential.parameters)}
        // </div>,
        
        // <div key={'notation-exponential'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.exponential.notation)}
        // </div>,
        
        // <div key={'pdf-exponential'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.exponential.pdf)}
        // </div>,
        
        // <div key={'cdf-exponential'} style={{background: 'linear-gradient(to right, #dbeafe 0%, #bfdbfe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #3b82f6',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.exponential.cdf)}
        // </div>,
        
        // <div key={'meanVariance-exponential'} style={{background: 'linear-gradient(to right, #bfdbfe 0%, #93c5fd 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #2563eb',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.exponential.meanVariance)}
        // </div>,
        
        <div key={'keyProperties-exponential'} style={{background: 'linear-gradient(to right, #93c5fd 0%, #60a5fa 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #1d4ed8',transform:'scale(0.9)'}}>
            {processContent(sectionsContent.exponential.keyProperties)}
        </div>,
        <DiagramFrame
          key={'formula-sheet-exponential-distribution-profile'}
          id="exponential-distribution-profile"
          title="Exponential Distribution at a Glance"
          source="/probability/distributions/continuous"
          related={false}
          layout="top"
        >
          <FormulaSheet data={exponentialProfileSheet} variant="grouped" />
        </DiagramFrame>,
    ]
},
    // {
    //     id:'exponential',
    //     title:sectionsContent.exponential.title,
    //     link:'',
    //     content:[
    //          <SvgDiagram
    //         key={'exponential'}
    // layout='horizontal'
   
    // data={distributionsDiagramsData['exponential distribution']}
    // />,
    //     ]
    // },
     {
        id:'shared',
        title:sectionsContent.shared.title,
        link:'',
        content:[
          sectionsContent.shared.content,
        ]
    },
    {
        id:'differ',
        title:sectionsContent.differ.title,
        link:'',
        content:[
          sectionsContent.differ.content,
                  <div key={'unit-threeShapes'} dangerouslySetInnerHTML={{ __html: demoUnits.threeShapes }} />,
          `The exponential's density reaches 1 at 0, yet no single value has positive probability.`,
          <DiagramFrame
            key={'taxonomy-continuous-distributions-how-they-differ'}
            id="continuous-distributions-how-they-differ"
            title="How Continuous Distributions Differ"
            source="/probability/distributions/continuous"
            related={false}
          >
            <Taxonomy data={tx_howContinuousDiffer} variant="facets" />
          </DiagramFrame>,
        ]
    },
    {
        id:'relations',
        title:sectionsContent.relations.title,
        link:'',
        content:[
          sectionsContent.relations.content,
          <DiagramFrame
            key={'concept-map-continuous-distributions-relationships'}
            id="continuous-distributions-relationships"
            title="Relationships Between Distributions"
            source="/probability/distributions/continuous"
            related={false}
          >
            <ConceptMap data={cm_continuousRelations} variant="graph" />
          </DiagramFrame>,
        ]
    },
    {
        id:'working',
        title:sectionsContent.working.title,
        link:'',
        content:[
          sectionsContent.working.content,
          <Theorem key={'thm-cdf-pdf-relation'} id="cdf-pdf-relation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.working.contentAfterRule1,
                  <div key={'unit-u_working_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_working_2 }} />,
          `Fitting the parameters to data comes next.`,
          `@academic[punchline:A density value is never a probability; probabilities are areas, and the CDF delivers them by subtraction.]@`,
        ]
    },
    {
        id:'parameters',
        title:sectionsContent.parameters.title,
        link:'',
        content:[
          sectionsContent.parameters.content,
        ]
    },
    {
        id:'transformations',
        title:sectionsContent.transformations.title,
        link:'',
        content:[
          sectionsContent.transformations.content,
                  <div key={'unit-standardize'} dangerouslySetInnerHTML={{ __html: demoUnits.standardize }} />,
          `Every normal curve standardizes to the same Z, which is why one table serves them all.`,
        ]
    },
    {
        id:'visualization',
        title:sectionsContent.visualization.title,
        link:'',
        content:[
          sectionsContent.visualization.content,
          <Theorem key={'thm-pdf-interval-probability'} id="pdf-interval-probability" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.visualization.contentAfterRule2,
          <GraphSliders key={'gs-normalCurve'} picture={gsFigures.normalCurve} caption={"The normal density with mean $m$ and standard deviation $s$. Move $m$ and the bell slides along the axis; move $s$ and it narrows and rises or widens and sinks, while the area under it stays $1$."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "The shape is always the same bell; only its place and its width change. Two numbers are enough to describe the whole distribution.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj6.title,
        link:'',
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-mistakes'}
            id="continuous-distribution-pitfalls"
            title="Common pitfalls with continuous distributions"
            source="/probability/distributions/continuous"
            after={sectionsContent.obj6.after}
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
        title:`Continuous Distributions FAQ`,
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
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // }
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
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": seoData.name,
        "description": seoData.description,
        "keywords": seoData.keywords,
        "url": `https://www.learnmathclass.com${seoData.url}`,
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "mainEntity": {
          "@type": "Article",
          "name": seoData.name,
          "dateModified": new Date().toISOString(),
          "author": {
            "@type": "Organization",
            "name": "Learn Math Class"
          }
        }
      })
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Continuous Distributions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   />
   <LessonLinks url="/probability/distributions/continuous" />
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
