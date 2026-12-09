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
import GenericTable from '@/app/components/generic-table/GenericTable'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import discreteCdfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/CDFs/discreteCdfDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="6" y1="56" x2="74" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="8" x2="8" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="12.0" y="48" width="5" height="8" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="20.5" y="34" width="5" height="22" rx="0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.7"/><rect x="29.0" y="22" width="5" height="34" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="37.5" y="26" width="5" height="30" rx="0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.7"/><rect x="46.0" y="38" width="5" height="18" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="54.5" y="48" width="5" height="8" rx="0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.7"/><rect x="63.0" y="53" width="5" height="3" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><text x="40" y="72" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">binomial, Poisson, geometric</text></svg>`,
}

// FormulaSheet (grouped) 2026-11-19: replaces the table uniformTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const uniformDiscreteProfileSheet = {
  header: { kicker: 'Discrete distribution', title: 'Uniform Discrete Distribution', lede: 'Models experiments where each outcome is equally likely (e.g., rolling a fair die, random selection from a finite set).' },
  groups: [
    { id: 'where', name: 'Where it lives', sub: 'Parameters: $a$ (minimum value), $b$ (maximum value).', pairs: [
      [{ formula: '$X \\in \\{a, a+1, a+2, \\ldots, b\\}$', text: 'Support (domain)' },
       { formula: '$[a, b]$', text: 'Bounds / range: where $a$, $b$ are integers and $a \\leq b$' }],
      [{ formula: 'Finite', text: 'Finite or infinite?' },
       { formula: 'Not applicable', text: 'Number of trials known / fixed beforehand? Single selection' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'All selections are equal: no outcome has special meaning.', pairs: [
      [{ formula: '$P(X = k) = \\dfrac{1}{b - a + 1}$', text: 'PMF (probability mass function): for $k \\in \\{a, a+1, \\ldots, b\\}$' },
       { formula: '$P(X \\leq k) = \\dfrac{k - a + 1}{b - a + 1}$', text: 'CDF (cumulative distribution function): for $k \\in \\{a, a+1, \\ldots, b\\}$' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\dfrac{a + b}{2}$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\dfrac{(b - a + 1)^2 - 1}{12}$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\sqrt{\\dfrac{(b - a + 1)^2 - 1}{12}}$', text: 'Standard deviation' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table binomialTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const binomialProfileSheet = {
  header: { kicker: 'Discrete distribution', title: 'Binomial Distribution', lede: 'Models the number of successes in a fixed number of independent trials, each with the same probability of success (e.g., number of heads in 10 coin flips).' },
  groups: [
    { id: 'where', name: 'Where it lives', sub: 'Parameters: $n$ (number of trials), $p$ (probability of success on each trial), where $0 \\leq p \\leq 1$.', pairs: [
      [{ formula: '$X \\in \\{0, 1, 2, \\ldots, n\\}$', text: 'Support (domain)' },
       { formula: '$[0, n]$', text: 'Bounds / range: where $n$ is a positive integer' }],
      [{ formula: 'Finite', text: 'Finite or infinite?' },
       { formula: 'Yes', text: 'Number of trials known / fixed beforehand? $n$ is fixed before the experiment' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Fixed number of independent trials; counting total number of successes; each trial has binary outcome (success/failure).', pairs: [
      [{ formula: '$P(X = k) =$ $\\dbinom{n}{k} p^k (1-p)^{n-k}$', text: 'PMF (probability mass function): for $k \\in \\{0, 1, \\ldots, n\\}$' },
       { formula: '$P(X \\leq k) =$ $\\sum_{i=0}^{k} \\binom{n}{i} p^i (1-p)^{n-i}$', text: 'CDF (cumulative distribution function)' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = np$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = np(1-p)$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\sqrt{np(1-p)}$', text: 'Standard deviation' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table geometricTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const geometricProfileSheet = {
  header: { kicker: 'Discrete distribution', title: 'Geometric Distribution', lede: 'Models the number of trials until the first success in a sequence of independent trials, each with the same probability of success (e.g., number of coin flips until first heads).' },
  groups: [
    { id: 'where', name: 'Where it lives', sub: 'Parameters: $p$ (probability of success on each trial), where $0 < p \\leq 1$.', pairs: [
      [{ formula: '$X \\in \\{1, 2, 3, \\ldots\\}$', text: 'Support (domain)' },
       { formula: '$[1, \\infty)$', text: 'Bounds / range' }],
      [{ formula: 'Infinite', text: 'Finite or infinite?' },
       { formula: 'No', text: 'Number of trials known / fixed beforehand? Trials continue until the first success occurs' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Variable number of independent trials; counting trials until first success; each trial has binary outcome (success/failure); memoryless property.', pairs: [
      [{ formula: '$P(X = k) = (1-p)^{k-1} p$', text: 'PMF (probability mass function): for $k \\in \\{1, 2, 3, \\ldots\\}$' },
       { formula: '$P(X \\leq k) = 1 - (1-p)^k$', text: 'CDF (cumulative distribution function): for $k \\in \\{1, 2, 3, \\ldots\\}$' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\dfrac{1}{p}$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\dfrac{1-p}{p^2}$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\sqrt{\\dfrac{1-p}{p^2}} = \\dfrac{\\sqrt{1-p}}{p}$', text: 'Standard deviation' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table negativeBinomialTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const negativeBinomialProfileSheet = {
  header: { kicker: 'Discrete distribution', title: 'Negative Binomial Distribution', lede: 'Models the number of trials until r successes occur in a sequence of independent trials, each with the same probability of success (e.g., number of coin flips until 5th heads).' },
  groups: [
    { id: 'where', name: 'Where it lives', sub: 'Parameters: $r$ (number of successes desired), $p$ (probability of success on each trial), where $0 < p \\leq 1$ and $r$ is a positive integer.', pairs: [
      [{ formula: '$X \\in \\{r, r+1, r+2, \\ldots\\}$', text: 'Support (domain)' },
       { formula: '$[r, \\infty)$', text: 'Bounds / range: where $r$ is a positive integer' }],
      [{ formula: 'Infinite', text: 'Finite or infinite?' },
       { formula: 'No', text: 'Number of trials known / fixed beforehand? Trials continue until $r$ successes occur' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Variable number of independent trials; counting trials until $r^{\\text{th}}$ success; each trial has binary outcome (success/failure); generalization of geometric distribution.', pairs: [
      [{ formula: '$P(X = k) =$ $\\dbinom{k-1}{r-1} p^r (1-p)^{k-r}$', text: 'PMF (probability mass function): for $k \\in \\{r, r+1, r+2, \\ldots\\}$' },
       { formula: '$P(X \\leq k) =$ $\\sum_{i=r}^{k} \\binom{i-1}{r-1} p^r (1-p)^{i-r}$', text: 'CDF (cumulative distribution function)' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\dfrac{r}{p}$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\dfrac{r(1-p)}{p^2}$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\dfrac{\\sqrt{r(1-p)}}{p}$', text: 'Standard deviation' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table hypergeometricTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const hypergeometricProfileSheet = {
  header: { kicker: 'Discrete distribution', title: 'Hypergeometric Distribution', lede: 'Models the number of successes in a sample drawn without replacement from a finite population containing both successes and failures (e.g., drawing red balls from an urn without replacing them).' },
  groups: [
    { id: 'where', name: 'Where it lives', sub: 'Parameters: $N$ (population size), $K$ (number of success states in population), $n$ (number of draws), where $N$, $K$, $n$ are positive integers with $K \\leq N$ and $n \\leq N$.', pairs: [
      [{ formula: '$X \\in \\{\\max(0, n-N+K),$ $\\ldots, \\min(n, K)\\}$', text: 'Support (domain)' },
       { formula: '$[\\max(0, n-N+K),$ $\\min(n, K)]$', text: 'Bounds / range' }],
      [{ formula: 'Finite', text: 'Finite or infinite?' },
       { formula: 'Yes', text: 'Number of trials known / fixed beforehand? $n$ is fixed before the experiment' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Sampling without replacement from finite population; fixed number of draws; counting successes in sample; each item can only be selected once.', pairs: [
      [{ formula: '$P(X = k) =$ $\\dfrac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}}$', text: 'PMF (probability mass function)' },
       { formula: '$P(X \\leq k) =$ $\\sum_{i=0}^{k} \\dfrac{\\binom{K}{i} \\binom{N-K}{n-i}}{\\binom{N}{n}}$', text: 'CDF (cumulative distribution function)' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = n \\cdot \\dfrac{K}{N}$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) =$ $n \\cdot \\frac{K}{N} \\left(1 - \\frac{K}{N}\\right) \\frac{N-n}{N-1}$', text: 'Variance' }],
      [{ formula: '$\\sigma =$ $\\sqrt{n \\cdot \\frac{K}{N} \\left(1 - \\frac{K}{N}\\right) \\frac{N-n}{N-1}}$', text: 'Standard deviation' }],
    ] },
  ],
}

// FormulaSheet (grouped) 2026-11-19: replaces the table poissonTable (profile of the distribution); every row comes from the table, same form as the Normal distribution sheet.
const poissonProfileSheet = {
  header: { kicker: 'Discrete distribution', title: 'Poisson Distribution', lede: 'Models the number of events occurring in a fixed interval of time or space when events occur independently at a constant average rate (e.g., number of phone calls received per hour).' },
  groups: [
    { id: 'where', name: 'Where it lives', sub: 'Parameters: $\\lambda$ (lambda, the average rate of events), where $\\lambda > 0$.', pairs: [
      [{ formula: '$X \\in \\{0, 1, 2, 3, \\ldots\\}$', text: 'Support (domain)' },
       { formula: '$[0, \\infty)$', text: 'Bounds / range' }],
      [{ formula: 'Infinite', text: 'Finite or infinite?' },
       { formula: 'No fixed number', text: 'Number of trials known / fixed beforehand? Counts events in a fixed interval' }],
    ] },
    { id: 'functions', name: 'Its functions', sub: 'Events occur independently; constant average rate; events in non-overlapping intervals are independent; useful for rare events.', pairs: [
      [{ formula: '$P(X = k) = \\dfrac{\\lambda^k e^{-\\lambda}}{k!}$', text: 'PMF (probability mass function): for $k \\in \\{0, 1, 2, \\ldots\\}$' },
       { formula: '$P(X \\leq k) =$ $\\sum_{i=0}^{k} \\frac{\\lambda^i e^{-\\lambda}}{i!}$ $= e^{-\\lambda} \\sum_{i=0}^{k} \\frac{\\lambda^i}{i!}$', text: 'CDF (cumulative distribution function)' }],
    ] },
    { id: 'numbers', name: 'Its summary numbers', pairs: [
      [{ formula: '$E[X] = \\lambda$', text: 'Mean' },
       { formula: '$\\operatorname{Var}(X) = \\lambda$', text: 'Variance' }],
      [{ formula: '$\\sigma = \\sqrt{\\lambda}$', text: 'Standard deviation' }],
    ] },
  ],
}
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'

// FeatureMatrix 2026-11-14: replaces the table occurenceMatrix ("Identifying the Distribution Type"); converted from the table's own cells.
const fm_occurenceMatrix = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Distribution","features":[{"id":"c1","name":"Equal Probabilities","type":"verdict"},{"id":"c2","name":"Fixed n, Independent Trials","type":"verdict"},{"id":"c3","name":"Without Replacement","type":"verdict"},{"id":"c4","name":"Infinite Trials","type":"verdict"},{"id":"c5","name":"Until First Success","type":"verdict"},{"id":"c6","name":"Until r-th Success","type":"verdict"},{"id":"c7","name":"Constant Rate (λ)","type":"verdict"}],"items":[{"id":"r1","name":"Discrete Uniform","values":{"c1":"yes","c2":"no","c3":"no","c4":"no","c5":"no","c6":"no","c7":"no"}},{"id":"r2","name":"Binomial","values":{"c1":"no","c2":"yes","c3":"no","c4":"no","c5":"no","c6":"no","c7":"no"}},{"id":"r3","name":"Hypergeometric","values":{"c1":"no","c2":"no","c3":"yes","c4":"no","c5":"no","c6":"no","c7":"no"}},{"id":"r4","name":"Geometric","values":{"c1":"no","c2":"no","c3":"no","c4":"yes","c5":"yes","c6":"no","c7":"no"}},{"id":"r5","name":"Negative Binomial","values":{"c1":"no","c2":"no","c3":"no","c4":"yes","c5":"no","c6":"yes","c7":"no"}},{"id":"r6","name":"Poisson","values":{"c1":"no","c2":"no","c3":"no","c4":"yes","c5":"no","c6":"no","c7":"yes"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Choose the right probability distribution", href: "/probability/distributions/methods/which-distribution", desc: "A decision tree: equally likely values, then counted or measured, then what produces the count or the measurement.", level: "strategy", here: "#decide" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete')

  const keyWords=['bernoulli trial','bernoulli experiment','discrete distributions','binomial distribution',
    'uniform discrete distribution']


  const uniformTable=`
  <!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Uniform Discrete Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
    <table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
        <thead>
            <tr>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
                <th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Uniform Discrete Distribution</th>
            </tr>
        </thead>
        <tbody>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models experiments where each outcome is equally likely (e.g., rolling a fair die, random selection from a finite set)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ {a, a+1, a+2, ..., b}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Finite</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] where a, b are integers and a ≤ b</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a (minimum value), b (maximum value)</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Number of trials known/fixed beforehand?</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Not applicable (single selection)</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Selection Property/Mechanism</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">All selections are equal - no outcome has special meaning</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PMF (Probability Mass Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = 1/(b - a + 1) for k ∈ {a, a+1, ..., b}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≤ k) = (k - a + 1)/(b - a + 1) for k ∈ {a, a+1, ..., b}</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = (a + b)/2</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = ((b - a + 1)² - 1)/12</td>
            </tr>
            <tr>
                <td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
                <td style="padding: 12px 15px; color: #34495e;">σ = √(((b - a + 1)² - 1)/12)</td>
            </tr>
        </tbody>
    </table>
</body>
</html>
  `

  const binomialTable=`
  <!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Binomial Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
<table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
<thead>
<tr>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Binomial Distribution</th>
</tr>
</thead>
<tbody>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models the number of successes in a fixed number of independent trials, each with the same probability of success (e.g., number of heads in 10 coin flips)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ {0, 1, 2, ..., n}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Finite</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, n] where n is a positive integer</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (number of trials), p (probability of success on each trial), where 0 ≤ p ≤ 1</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Number of trials known/fixed beforehand?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Yes, n is fixed before the experiment</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Selection Property/Mechanism</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Fixed number of independent trials; counting total number of successes; each trial has binary outcome (success/failure)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PMF (Probability Mass Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = C(n,k) · pᵏ · (1-p)ⁿ⁻ᵏ for k ∈ {0, 1, ..., n}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≤ k) = Σ(i=0 to k) C(n,i) · pⁱ · (1-p)ⁿ⁻ⁱ</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = np</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = np(1-p)</td>
</tr>
<tr>
<td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
<td style="padding: 12px 15px; color: #34495e;">σ = √(np(1-p))</td>
</tr>
</tbody>
</table>
</body>
</html>
  `
const geometricTable=`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Geometric Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
<table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
<thead>
<tr>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Geometric Distribution</th>
</tr>
</thead>
<tbody>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models the number of trials until the first success in a sequence of independent trials, each with the same probability of success (e.g., number of coin flips until first heads)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ {1, 2, 3, ...}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Infinite</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1, ∞)</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p (probability of success on each trial), where 0 < p ≤ 1</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Number of trials known/fixed beforehand?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">No, trials continue until the first success occurs</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Selection Property/Mechanism</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Variable number of independent trials; counting trials until first success; each trial has binary outcome (success/failure); memoryless property</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PMF (Probability Mass Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = (1-p)<sup>k-1</sup> × p for k ∈ {1, 2, 3, ...}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≤ k) = 1 - (1-p)<sup>k</sup> for k ∈ {1, 2, 3, ...}</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = 1/p</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = (1-p)/p<sup>2</sup></td>
</tr>
<tr>
<td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
<td style="padding: 12px 15px; color: #34495e;">σ = √((1-p)/p<sup>2</sup>) = √(1-p)/p</td>
</tr>
</tbody>
</table>
</body>
</html>
`

const negativeBinomialTable=`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Negative Binomial Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
<table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
<thead>
<tr>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Negative Binomial Distribution</th>
</tr>
</thead>
<tbody>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models the number of trials until r successes occur in a sequence of independent trials, each with the same probability of success (e.g., number of coin flips until 5th heads)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ {r, r+1, r+2, ...}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Infinite</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[r, ∞) where r is a positive integer</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r (number of successes desired), p (probability of success on each trial), where 0 < p ≤ 1 and r is a positive integer</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Number of trials known/fixed beforehand?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">No, trials continue until r successes occur</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Selection Property/Mechanism</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Variable number of independent trials; counting trials until r<sup>th</sup> success; each trial has binary outcome (success/failure); generalization of geometric distribution</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PMF (Probability Mass Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = C(k-1, r-1) × p<sup>r</sup> × (1-p)<sup>k-r</sup> for k ∈ {r, r+1, r+2, ...}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≤ k) = Σ(i=r to k) C(i-1, r-1) × p<sup>r</sup> × (1-p)<sup>i-r</sup></td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = r/p</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = r(1-p)/p<sup>2</sup></td>
</tr>
<tr>
<td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
<td style="padding: 12px 15px; color: #34495e;">σ = √(r(1-p))/p</td>
</tr>
</tbody>
</table>
</body>
</html>
`

const hypergeometricTable=`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Hypergeometric Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
<table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
<thead>
<tr>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Hypergeometric Distribution</th>
</tr>
</thead>
<tbody>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models the number of successes in a sample drawn without replacement from a finite population containing both successes and failures (e.g., drawing red balls from an urn without replacing them)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ {max(0, n-N+K), ..., min(n, K)}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Finite</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[max(0, n-N+K), min(n, K)]</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">N (population size), K (number of success states in population), n (number of draws), where N, K, n are positive integers with K ≤ N and n ≤ N</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Number of trials known/fixed beforehand?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Yes, n is fixed before the experiment</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Selection Property/Mechanism</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Sampling without replacement from finite population; fixed number of draws; counting successes in sample; each item can only be selected once</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PMF (Probability Mass Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = [C(K, k) × C(N-K, n-k)] / C(N, n)</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≤ k) = Σ(i=0 to k) [C(K, i) × C(N-K, n-i)] / C(N, n)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = n × (K/N)</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = n × (K/N) × (1 - K/N) × [(N-n)/(N-1)]</td>
</tr>
<tr>
<td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
<td style="padding: 12px 15px; color: #34495e;">σ = √[n × (K/N) × (1 - K/N) × (N-n)/(N-1)]</td>
</tr>
</tbody>
</table>
</body>
</html>
`
const poissonTable=`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Poisson Distribution</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
<table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
<thead>
<tr>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Property</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Poisson Distribution</th>
</tr>
</thead>
<tbody>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Description</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Models the number of events occurring in a fixed interval of time or space when events occur independently at a constant average rate (e.g., number of phone calls received per hour)</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Support (Domain)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X ∈ {0, 1, 2, 3, ...}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Finite or Infinite?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Infinite</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Bounds/Range</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Parameters</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ (lambda, the average rate of events), where λ > 0</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Number of trials known/fixed beforehand?</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">No fixed number of trials; counts events in a fixed interval</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Selection Property/Mechanism</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Events occur independently; constant average rate; events in non-overlapping intervals are independent; useful for rare events</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">PMF (Probability Mass Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = (λ<sup>k</sup> × e<sup>-λ</sup>) / k! for k ∈ {0, 1, 2, ...}</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">CDF (Cumulative Distribution Function)</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≤ k) = Σ(i=0 to k) (λ<sup>i</sup> × e<sup>-λ</sup>) / i! = e<sup>-λ</sup> × Σ(i=0 to k) λ<sup>i</sup> / i!</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Mean</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = λ</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Variance</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = λ</td>
</tr>
<tr>
<td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Standard Deviation</td>
<td style="padding: 12px 15px; color: #34495e;">σ = √λ</td>
</tr>
</tbody>
</table>
</body>
</html>
`
const occurenceMatrix=`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Discrete Distributions Occurrence Matrix</title>
</head>
<body style="margin: 20px; background-color: #f5f5f5; font-family: Arial, sans-serif;">
<table style="border-collapse: collapse; width: 100%; background-color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden;">
<thead>
<tr>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: left; font-weight: bold;">Distribution</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Equal Probabilities</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Fixed n, Independent Trials</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Without Replacement</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Infinite Trials</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Until First Success</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Until r-th Success</th>
<th style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-weight: bold;">Constant Rate (λ)</th>
</tr>
</thead>
<tbody>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Discrete Uniform</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Binomial</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Hypergeometric</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
</tr>
<tr>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Geometric</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
</tr>
<tr style="background-color: #f8f9fa;">
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #2c3e50;">Negative Binomial</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
</tr>
<tr>
<td style="padding: 12px 15px; font-weight: bold; color: #2c3e50;">Poisson</td>
<td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
<td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
<td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
</tr>
</tbody>
</table>
</body>
</html>
`





    // Concept introduction (section "what", "What Makes a Distribution
    // Discrete") — template A, definition last. Running instance: the number
    // of heads in three coin tosses. Old what text is kept in
    // sectionsContent.what, unused; its five passages, the fact aside, the
    // u_what_0 demo frame and its line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciHeadsTable = ciTableOpen(['number of heads', 'tosses that give it', 'probability']) +
      ciRow(['0', 'TTT', '1/8']) +
      ciRow(['1', 'HTT, THT, TTH', '3/8'], { shade: true }) +
      ciRow(['2', 'HHT, HTH, THH', '3/8']) +
      ciRow(['3', 'HHH', '1/8'], { shade: true }) +
      ciRow(['total', '8 equally likely tosses', '1'], { last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
- [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — a two-outcome experiment: success or failure
- [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — repeated independent Bernoulli experiments with constant $p$
- [Bernoulli Distribution](!/probability/definitions#bernoulli_distribution) — distribution for a single success/failure trial
- [Binomial Distribution](!/probability/definitions#binomial_distribution) — counts successes in $n$ independent Bernoulli trials
- [Geometric Distribution](!/probability/definitions#geometric_distribution) — number of trials until first success
- [Negative Binomial Distribution](!/probability/definitions#negative_binomial_distribution) — trials needed to achieve $r$ successes
- [Poisson Distribution](!/probability/definitions#poisson_distribution) — counts events in a fixed interval at constant rate $\\lambda$
- [Discrete Uniform Distribution](!/probability/definitions#uniform_distribution_discrete) — equal probability across a finite set of values
- [Hypergeometric Distribution](!/probability/definitions#hypergeometric_distribution) — successes in $n$ draws without replacement
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — the type all these distributions describe
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — the function defining each discrete distribution`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    uniform:{
      title:`Uniform Discrete Distribution`,
      content:``,
      before:``,
      link:'/probability/distributions/discrete/uniform',
      after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use distributions calculator](!/probability/calculators/discrete-distributions?tab=1) →@`,
      checklist:`<h2 style="color: #3b82f6;"> Checklist for Identifying a Discrete Uniform Distribution</h2>
✔ All values in the range are equally likely.  
✔ The variable takes on a finite set of integer values.  
✔ $X$ is defined over a fixed range from a to b (inclusive).  
✔ No value is favored over another.

`,

how:`

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,
notation :`**Notations Used:**

$X \\sim \\text{Unif}(a, b)$ or $X \\sim \\text{DU}(a, b)$ — **distribution of the random variable**.

$\\text{DiscreteUniform}(a, b)$ — **used to denote the distribution itself (not the random variable)**.

$U(a, b)$ — **also used, though it can refer to either discrete or continuous; context is important**.

$P(X = k) = \\frac{1}{b - a + 1}, \\quad \\text{for } k = a, a+1, \\dots, b$ — probability mass function

Full account of these marks, including the $U(a,b)$ name collision with the continuous family: [discrete uniform notation](!/probability/distributions/discrete/uniform#15).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
`,
parameters:`
 ** Parameters of Uniform Discrete Distribution **

   $a$  : the smallest integer in the range  
   $b$  : the largest integer in the range

The uniform discrete distribution assigns equal probability to each integer between $a$ and $b$, inclusive. The values must be equally spaced and finite in number. The parameters define the range — once $a$ and $b$ are set, every integer in that closed interval has probability $\\frac{1}{b - a + 1}$.
This distribution is used when there's no reason to favor any outcome over another — every value is equally likely by design.

`,
pmf:`
The **probability mass function (PMF)** of a **discrete uniform distribution** is given by:

$P(X = x) = \\frac{1}{b - a + 1} = \\frac{1}{n}, \\quad x \\in \\{x_1, x_2, \\dots, x_n\\}$

Where :
$a$ = lower bound (integer)
$b$ = upper bound (integer)
$n=b−a+1$ is total number of possible values 

### Intuition Behind the Formula

**Uniformity**: The term "uniform" implies that each outcome is equally likely. That is, no single value of the random variable is preferred over another. This is the key feature of a uniform distribution.

**Support (Range of the Random Variable)**:
  * The random variable $X$ can take on $n = b - a + 1$ distinct values: $x_1, x_2, \\ldots, x_n$.
  * These values could be consecutive integers (like $1, 2, 3, \\ldots, n$) or any set of $n$ distinct values.
  * The **range** or **support** is thus a finite, countable set.

**Logic Behind the Formula**:
 
 The total probability must sum to 1:
  
  $\\sum_{i=1}^n P(X = x_i) = 1$
  
Since all probabilities are equal:
  
  $n \\cdot \\frac{1}{n} = (b - a + 1) \\cdot \\frac{1}{b - a + 1} = 1$
  
  This makes the individual probability of each outcome $\\frac{1}{n} = \\frac{1}{b - a + 1}$.

### Practical Example
Suppose you roll a fair six-sided die. The possible outcomes are $\\{1, 2, 3, 4, 5, 6\\}$, and the probability of each face is:

$P(X = x) = \\frac{1}{6} = \\frac{1}{6 - 1 + 1}, \\quad x = 1, 2, 3, 4, 5, 6$

Each face has an equal and independent chance of appearing.

`
  
    },
    binomial:{
      title:`Binomial Distribution`,
      content:``,
      before:``,
       link:'/probability/distributions/discrete/binomial',
      pitfall:`@academic[pitfall,aside:true,width:35%:Forgetting the binomial coefficient
Using $p^k (1-p)^{n-k}$ alone gives the probability of one particular order of successes and failures. For $n = 5$, $p = 0.5$, $k = 3$ that is $0.5^5 = 0.03125$; counting all $\\binom{5}{3} = 10$ orders, $P(X = 3) = 0.3125$.
[Read more](!#pitfall-forgetting-the-binomial-coefficient)]@

A binomial probability is read straight from the PMF in the table: fix $n$ and $p$, choose the number of successes $k$, and evaluate. With $n = 5$ flips of a fair coin, for instance, the event of exactly $3$ heads covers every sequence of five flips that contains three heads, wherever in the sequence they fall.`,
      after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use distributions calculator](!/probability/calculators/discrete-distributions?tab=2) →@

      @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use binomial distributions cummulative table](!/tables/binomial-distribution) →@
      `,
      checklist:`
<h2 style="color: #3b82f6;"> Checklist for Identifying a Binomial Distribution</h2>
✔ Repeating the same [Bernoulli](!/probability/distributions/discrete#bernoulli) trial independently (each trial does not depend on the others).  
✔ The trial is repeated exactly n times.  
✔ $X$ is defined as the number of successes out of the total trials.

`,

how:`

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,
parameters:`

**Parameters of Binomial Distribution** 

$n$ : fixed number of independent trials;

$p$ : probability of success in each trial;

This distribution models the number of successes when repeating the same binary experiment $n$ times under identical conditions. The two parameters fully describe the setup: 
$n$ gives the structure — how many attempts, and $p$ defines the behavior of each — what chance success has.
It’s useful to compare with the negative binomial, where instead of fixing how many trials you run, you fix how many successes you want and ask: how many trials will it take? Both deal with repeated binary outcomes, but what’s held constant — trials vs. successes — flips.
`,
notation:`

**Notations Used:**

$X \\sim \\text{Bin}(n, p)$ or $X \\sim \\text{B}(n, p)$ — **distribution of the random variable**.  

$\\text{Binomial}(n, p)$ — **used to denote the distribution itself (not the random variable)**.

$B(n,p)$ — **occasionally used in theoretical or formal contexts (less common)**.

$P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$ — probability mass function

Full account of these marks, including the $q$ abbreviation and the semicolon parameter separator: [binomial notation](!/probability/distributions/discrete/binomial#15).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
`,
  pmf:`
  The **probability mass function (PMF)** of a **binomial distribution** is given by:

$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\quad k = 0, 1, 2, \\ldots, n$

where $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ is the binomial coefficient.

### Intuition Behind the Formula

* **Fixed Number of Trials**: The binomial distribution models the number of successes in $n$ independent trials, where each trial has only two possible outcomes: success or failure.

* **Parameters**:
  * $n$: The number of independent trials
  * $p$: The probability of success on each trial
  * $1-p$: The probability of failure on each trial (often denoted as $q$)

* **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values from $0$ to $n$ (inclusive).
  * These represent the possible number of successes: $0, 1, 2, \\ldots, n$.
  * The **support** is thus a finite set of $n+1$ non-negative integers.

* **Logic Behind the Formula**:
  * $\\binom{n}{k}$: The number of ways to choose $k$ successes from $n$ trials
  * $p^k$: The probability of getting exactly $k$ successes
  * $(1-p)^{n-k}$: The probability of getting exactly $n-k$ failures
  * The total probability sums to 1:
  
  $\\sum_{k=0}^{n} P(X = k) = \\sum_{k=0}^{n} \\binom{n}{k} p^k (1-p)^{n-k} = 1$
  
  * This follows from the binomial theorem: $(p + (1-p))^n = 1^n = 1$

### Practical Example

Suppose you flip a fair coin $n = 5$ times, where the probability of heads (success) is $p = 0.5$. The probability of getting exactly $k = 3$ heads is:

$P(X = 3) = \\binom{5}{3} (0.5)^3 (0.5)^{5-3} = 10 \\cdot 0.125 \\cdot 0.25 = 0.3125$

This means there's a 31.25% chance of getting exactly 3 heads in 5 coin flips.

The possible outcomes range from $k = 0$ (no heads) to $k = 5$ (all heads), with probabilities determined by the formula above.
  `,
    },
  
    geometric:{
  
      title:`Geometric Distribution`,
      content:``,
      before:``,
       link:'/probability/distributions/discrete/geometric',
      pitfall:`@academic[pitfall,aside:true,width:35%:Counting failures instead of trials
Using $(1-p)^k p$ for $P(X = k)$ puts $k$ failures before the success, which is $k + 1$ trials. Rolling until the first $6$, it gives $P(X = 4) = \\left(\\frac{5}{6}\\right)^4 \\cdot \\frac{1}{6} \\approx 0.080$; with $X$ counting trials, $P(X = 4) = \\left(\\frac{5}{6}\\right)^3 \\cdot \\frac{1}{6} \\approx 0.096$.
[Read more](!#pitfall-counting-failures-instead-of-trials)]@

The geometric variable measures how long one waits for the first success. Rolling a die until the first $6$ appears is the standard picture: the success probability is $p = \\frac{1}{6}$ on every roll, and there is no upper limit on the number of rolls. In the table, $X$ is the number of the roll on which that first $6$ appears.`,
      after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use distributions calculator](!/probability/calculators/discrete-distributions?tab=3) →@`,
     checklist:`     
<h2 style="color: #3b82f6;"> Checklist for Identifying a Geometric Distribution</h2>
✔   Repeating [Bernoulli](!/probability/distributions/discrete#bernoulli) trials independently with constant probability.  
✔   No limit on the number of trials — keep repeating until success.  
✔   $X$ is defined as the total number of trials up to and including the first success.

     `,

     how:`

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,

     parameters:`
**Parameters of Geometric Distribution **

$p$: probability of success on a single trial, with $0<p≤1$

The geometric distribution models the number of trials needed to get the first success in a sequence of independent Bernoulli trials. 
There's only one parameter — $p$, the chance of success each time — which completely determines the shape of the distribution. 
The outcomes are positive integers: $1,2,3,…$ where each value represents the trial number on which success first occurs.
     `,

     notation:`
     **Notations Used:**

$X \\sim \\text{Geom}(p)$ or $X \\sim \\text{Geometric}(p)$ — **distribution of the random variable**.

$\\text{Geom}(p)$ — **used to denote the distribution itself (not the random variable)**.

$G(p)$ — **less common shorthand in some texts or software contexts**.

$P(X = k) = (1 - p)^{k - 1} p, \\quad \\text{for } k = 1, 2, 3, \\dots$ — probability mass function

Full account of these marks, including the two rival definitions and how to tell them apart: [geometric notation](!/probability/distributions/discrete/geometric#15).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

     `,
     pmf:`
     The **probability mass function (PMF)** of a **geometric distribution** is given by:

$P(X = k) = (1-p)^{k-1} p, \\quad k = 1, 2, 3, \\ldots$

### Intuition Behind the Formula

* **First Success**: The geometric distribution models the number of trials needed to get the first success in a sequence of independent Bernoulli trials.

* **Parameters**:
  * $p$: The probability of success on each trial
  * $1-p$: The probability of failure on each trial (often denoted as $q$)

* **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values $1, 2, 3, \\ldots$ (all positive integers).
  * $X = k$ means the first success occurs on the $k$-th trial.
  * The **support** is thus a countably infinite set.

* **Logic Behind the Formula**:
  * $(1-p)^{k-1}$: The probability of getting $k-1$ failures before the first success
  * $p$: The probability of success on the $k$-th trial
  * The total probability sums to 1:
  
  $\\sum_{k=1}^{\\infty} P(X = k) = \\sum_{k=1}^{\\infty} (1-p)^{k-1} p = p \\sum_{k=1}^{\\infty} (1-p)^{k-1} = p \\cdot \\frac{1}{1-(1-p)} = p \\cdot \\frac{1}{p} = 1$
  
  * This uses the geometric series formula: $\\sum_{k=0}^{\\infty} r^k = \\frac{1}{1-r}$ for $|r| < 1$

### Practical Example

Suppose you're rolling a fair six-sided die until you get a 6. The probability of rolling a 6 is $p = \\frac{1}{6}$. The probability that you need exactly $k = 4$ rolls to get your first 6 is:

$P(X = 4) = \\left(\\frac{5}{6}\\right)^{4-1} \\cdot \\frac{1}{6} = \\left(\\frac{5}{6}\\right)^{3} \\cdot \\frac{1}{6} \\approx 0.096$

This means there's about a 9.6% chance that you'll need exactly 4 rolls to get your first 6.
     `,
    },
    negative:{
      title:`Negative Binomial Distribution`,
      content:``,
      before:``,
       link:'/probability/distributions/discrete/negative-binomial',
      pitfall:`@academic[pitfall,aside:true,width:35%:Leaving the last trial free
Using $\\binom{k}{r}$ instead of $\\binom{k-1}{r-1}$ also counts sequences whose $r$-th success comes before trial $k$. For $r = 3$, $p = 0.5$, $k = 6$ it gives $20 \\cdot 0.5^6 = 0.3125$; with trial $6$ fixed as the third success, $P(X = 6) = \\binom{5}{2} \\cdot 0.5^6 = 0.15625$.
[Read more](!#pitfall-leaving-the-last-trial-free)]@

To use the PMF from the table, fix the target number of successes $r$, the success probability $p$, and the trial $k$ on which the target is reached. Flipping a fair coin until the third head is a typical case: $r = 3$, $p = 0.5$, and $X = 6$ means that the third head comes on the sixth flip.`,
      after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use distributions calculator](!/probability/calculators/discrete-distributions?tab=4) →@`,
      checklist:`<h2 style="color: #3b82f6;"> Checklist for Identifying a Negative Binomial Distribution</h2>
✔ Repeating the same [Bernoulli](!/probability/distributions/discrete#bernoulli) trial independently.  
✔ Success probability remains constant across trials.  
✔ X is defined as the number of trials until the r-th success (inclusive).

`,
how:`

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,
notation:`
**Notations Used:**

$X \\sim \\text{NegBin}(r, p)$ or $X \\sim \\text{NB}(r, p)$ — **distribution of the random variable**.

$\\text{NegativeBinomial}(r, p)$ — **used to denote the distribution itself (not the random variable)**.

$NB(r, p)$ — **common shorthand, especially in statistical software**.

$P(X = k) = \\binom{k - 1}{r - 1} p^r (1 - p)^{k - r}, \\quad \\text{for } k = r, r+1, r+2, \\dots$ — probability mass function (trials until $r$-th success)

Full account of these marks, including why the coefficient carries a shift in both slots: [negative binomial notation](!/probability/distributions/discrete/negative-binomial#15).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

`,

parameters:`
**Parameters of Negative Binomial Distribution **

$r$: number of successes to achieve (a positive integer)

$p$: probability of success in each trial, with $0<p≤1$

This distribution models the number of trials needed to observe $r$ successes, assuming each trial is independent and has the same probability $p$ of success. 
The outcomes are integers $r$, $r+1$ ,$r+2$ ,…, since at least $r$ trials are needed. 
$r$ controls the target (how many successes), and $p$ controls the chance of achieving each one — together, they define how spread out or concentrated the distribution is.
`,
pmf:`
The **probability mass function (PMF)** of a **negative binomial distribution** is given by:

$P(X = k) = \\binom{k-1}{r-1} p^r (1-p)^{k-r}, \\quad k = r, r+1, r+2, \\ldots$

where $\\binom{k-1}{r-1} = \\frac{(k-1)!}{(r-1)!(k-r)!}$ is the binomial coefficient.

### Intuition Behind the Formula

* **Fixed Number of Successes**: The negative binomial distribution models the number of trials needed to achieve exactly $r$ successes in a sequence of independent Bernoulli trials.

* **Parameters**:
  * $r$: The number of successes we want to achieve (a positive integer)
  * $p$: The probability of success on each trial
  * $1-p$: The probability of failure on each trial (often denoted as $q$)

* **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values $r, r+1, r+2, \\ldots$ (integers starting from $r$).
  * $X = k$ means the $r$-th success occurs on the $k$-th trial.
  * The **support** is thus a countably infinite set.

* **Logic Behind the Formula**:
  * $\\binom{k-1}{r-1}$: The number of ways to arrange $r-1$ successes in the first $k-1$ trials (the $k$-th trial must be the $r$-th success)
  * $p^r$: The probability of getting exactly $r$ successes
  * $(1-p)^{k-r}$: The probability of getting exactly $k-r$ failures
  * The total probability sums to 1:
  
  $\\sum_{k=r}^{\\infty} P(X = k) = \\sum_{k=r}^{\\infty} \\binom{k-1}{r-1} p^r (1-p)^{k-r} = 1$
  
  * This follows from the negative binomial series expansion.

### Practical Example

Suppose you're flipping a coin until you get $r = 3$ heads, where the probability of heads is $p = 0.5$. The probability that you need exactly $k = 6$ flips to get your third head is:

$P(X = 6) = \\binom{6-1}{3-1} (0.5)^3 (0.5)^{6-3} = \\binom{5}{2} (0.5)^3 (0.5)^3 = 10 \\cdot 0.125 \\cdot 0.125 = 0.15625$

This means there's a 15.625% chance that you'll need exactly 6 flips to get your third head.

Note: The geometric distribution is a special case of the negative binomial distribution where $r = 1$.
`,

// <h2 style="color: #3b82f6;">Checklist for Identifying a Negative Binomial Distribution</h2>
    },


    hypergeometric:{
  
      title:`Hypergeometric Distribution`,
      content:``,
      before:``,
       link:'/probability/distributions/discrete/hypergeometric',
      pitfall:`@academic[pitfall,aside:true,width:35%:Treating the draws as independent
Using the binomial with $p = \\frac{K}{N}$ ignores that each draw changes what is left. For $2$ cards from a deck, it puts $P(\\text{both aces}) = \\left(\\frac{4}{52}\\right)^2 = \\frac{1}{169} \\approx 0.0059$; without replacement, $\\frac{\\binom{4}{2}}{\\binom{52}{2}} = \\frac{6}{1326} = \\frac{1}{221} \\approx 0.0045$.
[Read more](!#pitfall-treating-the-draws-as-independent)]@

The PMF in the table counts possible samples: the ways to pick $k$ successes from the $K$ in the population, times the ways to pick the other $n - k$ items from the $N - K$ failures, divided by all ways to pick $n$ items. A typical case is a hand of cards dealt from a standard deck of $N = 52$ cards, with the $K = 4$ aces counted as successes.`,
      after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use distributions calculator](!/probability/calculators/discrete-distributions?tab=5) →@`,
      checklist:`<h2 style="color: #3b82f6;"> Checklist for Identifying a Hypergeometric Distribution</h2>
✔ Sampling is done without replacement from a finite population.  
✔ The population has a fixed number of successes and failures.  
✔ The number of draws is fixed in advance.  
✔ $X$ is defined as the number of successes in the sample.

`,
how:`

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,
notation:`
**Notations Used:**

$X \\sim \\text{Hypergeometric}(N, K, n)$ or $X \\sim \\text{Hyp}(N, K, n)$ — **distribution of the random variable**.

$\\text{Hypergeometric}(N, K, n)$ — **used to denote the distribution itself (not the random variable)**.

$H(N, K, n)$ — **occasionally used in compact form, especially in software or formulas**.

$P(X = k) = \\frac{\\binom{K}{k} \\binom{N - K}{n - k}}{\\binom{N}{n}}, \\quad \\text{for valid } k$ — probability mass function

Full account of these marks, including the capitals-population/lowercase-sample case system: [hypergeometric notation](!/probability/distributions/discrete/hypergeometric#15).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

`,
parameters:`
**Parameters of Hypergeometric Distribution** 

$N$: total population size

$K$: number of successes in the population

$n$: number of draws (without replacement), where $n≤N$

The hypergeometric distribution models the number of successes in $n$ draws from a finite population of size $N$ that contains exactly $K$ successes, without replacement. Unlike the binomial, where each trial is independent, here each draw changes the probabilities — once an item is drawn, it doesn't go back. This dependency is what defines the distribution’s behavior.
`,
pmf:`
The **probability mass function (PMF)** of a **hypergeometric distribution** is given by:

$P(X = k) = \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}}, \\quad k = \\max(0, n-N+K), \\ldots, \\min(n, K)$

where $\\binom{a}{b} = \\frac{a!}{b!(a-b)!}$ is the binomial coefficient.

### Intuition Behind the Formula

* **Sampling Without Replacement**: The hypergeometric distribution models the number of successes when drawing $n$ items without replacement from a finite population of size $N$ containing exactly $K$ success items.

* **Parameters**:
  * $N$: Total population size
  * $K$: Number of success items in the population
  * $n$: Number of draws (sample size)
  * $N-K$: Number of failure items in the population

* **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values from $\\max(0, n-N+K)$ to $\\min(n, K)$.
  * $X = k$ means exactly $k$ successes are drawn in the sample of size $n$.
  * The lower bound ensures we don't draw more failures than available: $n-k \\leq N-K$
  * The upper bound ensures we don't draw more successes than available: $k \\leq K$ and $k \\leq n$
  * The **support** is thus a finite set of non-negative integers.

* **Logic Behind the Formula**:
  * $\\binom{K}{k}$: The number of ways to choose $k$ successes from $K$ available successes
  * $\\binom{N-K}{n-k}$: The number of ways to choose $n-k$ failures from $N-K$ available failures
  * $\\binom{N}{n}$: The total number of ways to choose $n$ items from $N$ items
  * The total probability sums to 1:
  
  $\\sum_{k=\\max(0,n-N+K)}^{\\min(n,K)} P(X = k) = \\sum_{k=\\max(0,n-N+K)}^{\\min(n,K)} \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}} = 1$
  
  * This follows from Vandermonde's identity.

### Practical Example

Suppose you have a deck of $N = 52$ cards containing $K = 13$ hearts. You draw $n = 5$ cards without replacement. The probability of getting exactly $k = 2$ hearts is:

$$P(X = 2) = \\frac{\\binom{13}{2} \\binom{52-13}{5-2}}{\\binom{52}{5}} = \\frac{\\binom{13}{2} \\binom{39}{3}}{\\binom{52}{5}} = \\frac{78 \\cdot 9139}{2598960} \\approx 0.274$$

This means there's about a 27.4% chance of getting exactly 2 hearts when drawing 5 cards from a standard deck.

Note: When $N$ is very large relative to $n$, the hypergeometric distribution approximates the binomial distribution with $p = \\frac{K}{N}$.
`,
    },
  
    poisson:{
  
      title:`Poisson Distribution`,
      content:``,
      before:``,
       link:'/probability/distributions/discrete/poisson',
      pitfall:`@academic[pitfall,aside:true,width:35%:Keeping the rate of another interval
Using $\\lambda = 4$ for a 30-minute window when calls arrive at $4$ per hour gives $P(X = 0) = e^{-4} \\approx 0.018$. Scaled to the window, $\\lambda = 4 \\cdot \\frac{1}{2} = 2$ and $P(X = 0) = e^{-2} \\approx 0.135$.
[Read more](!#pitfall-keeping-the-rate-of-another-interval)]@

The parameter $\\lambda$ is the average number of events in the interval being counted, so it belongs to that interval. A call center that averages $4$ calls per hour is a typical case, and questions about it may concern one hour, a few minutes, or a whole shift.`,
      after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Use distributions calculator](!/probability/calculators/discrete-distributions?tab=6) →@`,
      checklist:`<h2 style="color: #3b82f6;">Checklist for Identifying a Poisson Distribution</h2>
✔ Events occur independently over time or space.  
✔ Events happen at a constant average rate (λ).  
✔ The probability of more than one event in an infinitesimal interval is negligible.  
✔ $X$ is defined as the number of events in a fixed interval.


`,
how:`

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,
notation:`
**Notations Used:**

$X \\sim \\text{Poisson}(\\lambda)$ or $X \\sim \\mathcal{P}(\\lambda)$ — **distribution of the random variable**.

$\\text{Poisson}(\\lambda)$ — **used to denote the distribution itself (not the random variable)**.

$P(\\lambda)$ — **sometimes used informally, especially in compact notation**.

$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad \\text{for } k = 0, 1, 2, \\dots$ — probability mass function

Full account of these marks, including $\\lambda$'s double duty as mean and variance: [Poisson notation](!/probability/distributions/discrete/poisson#15).

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

`,
parameters:`
**Parameters of Poisson Distribution** 

$\\lambda$: the average rate (mean number of events), with $\\lambda >0$
The Poisson distribution models the number of events occurring in a fixed interval of time or space, assuming events happen independently and at a constant average rate $\\lambda$. 
It describes counts: 0, 1, 2, ..., with probabilities determined by how large or small $\\lambda$ is. 
The single parameter $\\lambda$ controls both the mean and the variance of the distribution.
`,
pmf:`
The **probability mass function (PMF)** of a **Poisson distribution** is given by:

$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k = 0, 1, 2, \\ldots$

### Intuition Behind the Formula

* **Counting Rare Events**: The Poisson distribution models the number of events occurring in a fixed interval of time or space when events occur independently at a constant average rate.

* **Parameters**:
  * $\\lambda$: The average rate (mean number of events) in the given interval
  * $\\lambda > 0$

* **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values $0, 1, 2, 3, \\ldots$ (all non-negative integers).
  * $X = k$ means exactly $k$ events occur in the interval.
  * The **support** is thus a countably infinite set.

* **Logic Behind the Formula**:
  * $\\lambda^k$: Represents the rate parameter raised to the power of the number of events
  * $e^{-\\lambda}$: The exponential decay factor ensuring probabilities sum to 1
  * $k!$: Accounts for the number of ways $k$ events can be ordered
  * The total probability sums to 1:
  
  $$\\sum_{k=0}^{\\infty} P(X = k) = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!} = e^{-\\lambda} \\cdot e^{\\lambda} = 1$$
  
  * This uses the Taylor series expansion: $e^{\\lambda} = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!}$

### Practical Example

Suppose a call center receives an average of $\\lambda = 4$ calls per hour. The probability of receiving exactly $k = 6$ calls in a given hour is:

$P(X = 6) = \\frac{4^6 e^{-4}}{6!} = \\frac{4096 \\cdot 0.0183}{720} \\approx 0.104$

This means there's about a 10.4% chance of receiving exactly 6 calls in an hour.

Note: The Poisson distribution is often used as an approximation to the binomial distribution when $n$ is large and $p$ is small, with $\\lambda = np$.

`,
    },
  
    bernoulli:{
  
      title:`Bernoulli Trial `,
      content:`
## Understanding the Bernoulli Trial: Two Perspectives

There are **two ways to view a Bernoulli trial**:

1. As a **single experiment**
2. As a **distribution**

In this section, we will focus on the **Bernoulli trial as a concept**, not as a standalone probability distribution. We won’t be analyzing Bernoulli as a separate type of distribution, but rather clarifying how it fits into the broader picture.

###  **Bernoulli Trial** → **Single Experiment**

A **Bernoulli trial** is a **single random experiment** with exactly **two possible outcomes**:

* **Success (1)** with probability ( $p$ )
* **Failure (0)** with probability ( $1 - p$ )

This setup makes it the most basic probabilistic experiment. A classic example is a **single coin flip**, where heads is defined as success. The outcome is binary, and the probabilities are fixed.


`,
      before:`
## Understanding the Bernoulli Trial: Two Perspectives

There are **two ways to view a Bernoulli trial**:

1. As a **single experiment**
2. As a **distribution**

In this section, we will focus on the **Bernoulli trial as a concept**, not as a standalone probability distribution. We won’t be analyzing Bernoulli as a separate type of distribution, but rather clarifying how it fits into the broader picture.

###  **Bernoulli Trial** → **Single Experiment**

A **Bernoulli trial** is a **single random experiment** with exactly **two possible outcomes**:

* **Success (1)** with probability ( $p$ )
* **Failure (0)** with probability ( $1 - p$ )

This setup makes it the most basic probabilistic experiment. A classic example is a **single coin flip**, where heads is defined as success. The outcome is binary, and the probabilities are fixed.

The Bernoulli distribution of a single trial with success probability $p$ has:

@academic[formula_callout:Bernoulli PMF
$$P(X = k) = p^k(1-p)^{1-k}, \\quad k \\in \\{0, 1\\}$$
/probability/formulas#bernoulli_pmf]@`,
  beforeAfterRule1: ``,
  beforeAfterRule1AfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
      `,
      after:`
###  Bernoulli Trial as a Building Block for Discrete Distributions Models

What makes the Bernoulli trial so fundamental is that it **forms the core mechanism behind many important discrete probability distributions**. Once you understand the behavior of a single Bernoulli trial, you can extend it to more complex models by simply **repeating the trial under certain rules**.

Here’s how it builds into larger structures:

* [Binomial distribution](!/probability/distributions/discrete#binomial): Repeats the Bernoulli trial ( n ) times independently and counts how many successes occur.
* [Geometric distribution](!/probability/distributions/discrete#geometric): Repeats the trial until the **first success**.
* [Negative binomial distribution](!/probability/distributions/discrete#negative_binomial): Repeats until the **r-th success**.
* Even the [hypergeometric](!/probability/distributions/discrete#hypergeometric) and some **Markov models** borrow the concept of binary outcomes, though with modified assumptions (like dependence or sampling without replacement).

This modularity makes the Bernoulli trial a **conceptual building block** — much like a “unit of randomness” — that helps us understand how randomness scales when we repeat simple actions under defined conditions.

The power of the Bernoulli trial is not in its complexity — it is in its ability to **scale up into powerful probabilistic models** that describe everything from coin tosses to quality control in manufacturing.
      `,
  
    },
  
    decide:{
  
      title:`Identifying the Distribution Type`,
      content:`
When we encounter a probability problem, often times we need to identify which discrete distribution type is behind it by examining the problem's structure and mechanism.
Each distribution corresponds to a specific data-generating process, and our task is to match the problem's structure to the correct model. This identification depends on several key characteristics of how outcomes are produced.
The first question to ask is whether **the number of possible outcomes is finite or infinite**. This fundamental distinction splits the six distributions into two major branches.

**If outcomes are finite**, begin by checking whether **all outcomes are equally likely**. If every value in the set has the same probability — like rolling a fair die or randomly selecting from a deck — you have a [discrete uniform](!/probability/distributions/discrete#uniform) distribution. This is the simplest case, characterized entirely by equal probability across all outcomes.

If probabilities are not equal within a finite set, ask whether you're **counting successes in a fixed number of independent trials** with constant probability p. If you perform exactly n trials and count how many successes occur, use the [binomial distribution](!/probability/distributions/discrete#binomial). This is the classic "perform n trials, count successes" scenario.

If neither uniform nor binomial fits, consider whether you're **sampling without replacement from a finite population** containing two types of items. If each draw changes the composition and thus affects probabilities for subsequent draws — like drawing cards without returning them — you have a [hypergeometric distribution](!/probability/distributions/discrete#hypergeometric).

**If outcomes are infinite**, the next question is whether you're **counting trials until the first success** occurs. If you repeat independent trials with constant probability p until success happens, and you want to know how many trials that takes, use the geometric distribution.

If you're not stopping at the first success but instead **counting trials until the r-th success** (where r > 1), use the [negative binomial](!/probability/distributions/discrete#negative_binomial) distribution. This generalizes the [geometric](!/probability/distributions/discrete#geometric) case by asking how many trials are needed to achieve multiple successes rather than just one.

Finally, if you're not counting discrete trials at all but rather **counting rare events occurring at a constant rate λ** over time or space — like phone calls arriving per hour, equipment failures per month, or typos per page — the [Poisson distribution](!/probability/distributions/discrete#poisson) applies. Events happen independently at an average rate in a continuous interval.

This diagram illustrates the decision process we described here so far.

`,
      before:``,
      after:`      
And the table below summarizes these distinguishing features across all six distributions.
      `,
  
    },
    what:{
  
      title:`What Makes a Distribution Discrete`,
      content:`
A distribution is **discrete** when the [random variable](!/probability/random-variables) can only take on **countable values** — typically integers or a finite set of distinct outcomes. Unlike measurements that flow [continuously](!/probability/distributions/continuous) (like height or temperature), discrete [random variables](!/probability/random-variables) represent things you can count: the number of defective items in a batch, the number of customers arriving per hour, or the result of [rolling a die](!/probability/models/dice-roll).

The mathematical signature of a discrete distribution is the [probability mass function (PMF)](!/probability/probability-function#pdf_pmf), denoted $P(X = k)$, which assigns a probability to each specific value $k$ in the support. These probabilities must satisfy two conditions:

1. **Non-negativity**: $P(X = k) \\geq 0$ for all $k$
2. **Normalization**: $\\sum_{\\text{all } k} P(X = k) = 1$


The support of a discrete distribution — the set of values where $P(X = k) > 0$ — can be **finite** (like rolling a die: $\\{1, 2, 3, 4, 5, 6\\}$) or **countably infinite** (like counting trials until success: $\\{1, 2, 3, \\ldots\\}$). What matters is that you can list the outcomes, even if that list never ends.

This discreteness fundamentally shapes how we calculate probabilities: summing over points rather than integrating over intervals.`,
      before:``,
      after:``,
  
    },
    vs:{
  
      title:`Discrete vs Continuous Distributions`,
      content:`
Probability [distributions](!/probability/distributions) — whether discrete or [continuous](!/probability/distributions/continuous) — share certain fundamental features and properties: they have support (the set of possible values), a method for assigning probabilities, and a [cumulative distribution function](!/probability/cdf). However, these features behave differently depending on whether the distribution is discrete or [continuous](!/probability/distributions/continuous), and it is precisely these differences in how we define and calculate these shared aspects that create the fundamental distinction between the two types.

The most fundamental difference lies in the **support structure**, or the set of values the underlying random variable can be equal to. Discrete distributions have countable values, usually with gaps — $\\{0, 1, 2, \\ldots\\}$ or $\\{1, 2, 3, 4, 5, 6\\}$. You can enumerate every possible outcome, even if the list is infinite. [Continuous distributions](!/probability/distributions/continuous), on the other hand, have uncountable intervals where every point in $(a, b)$ is reachable, with no gaps between values.

This structural difference directly affects how **probability is assigned at specific points**.

@academic[fact,id:discrete-point-probabilities:Discrete values carry positive probability
Single values seem to have probability $0$ in every case. A discrete variable puts its probability on separate values, so a single value can have positive probability, like $P(\\text{die} = 3) = \\frac{1}{6}$. For a continuous variable every single value has probability $0$.
---
builton: PMF | /probability/definitions#probability_mass_function
summary: $P(X = k) > 0$ is possible.]@

This happens because there are uncountably many points in any interval, so the probability must be spread infinitely thin across them. If every single point had the same positive probability, the total probability would exceed 1. Only intervals have positive probability in the continuous case.

The mathematical tools used to describe probabilities also differ. Discrete distributions use the [probability mass function (PMF)](!/probability/probability-function), denoted $P(X = k)$, which directly gives the probability at each point. Continuous distributions use the [probability density function (PDF)](!/probability/probability-function), denoted $f(x)$, where $f(x) \\geq 0$ but importantly, $f(x)$ itself is not a probability — it's a density that must be integrated over an interval to yield probability.

The [cumulative distribution function (CDF)](!/probability/cdf) behaves differently in each case. For discrete distributions, the CDF is a step function with jumps at each value in the support, calculated as $F(x) = P(X \\leq x) = \\sum_{k \\leq x} P(X = k)$. For continuous distributions, the CDF is a smooth, continuous curve given by $F(x) = \\int_{-\\infty}^x f(t) \\, dt$, with no jumps or discontinuities.

@academic[pitfall,aside:true,width:35%:Treating strict and non-strict inequalities alike
Reading $P(X < 4)$ for a fair die as $F(4)$ gives $\\frac{4}{6}$, which counts the face $4$ that the strict inequality leaves out. The correct value is $P(X < 4) = F(3) = \\frac{3}{6} = \\frac{1}{2}$.
[Read more](!#pitfall-treating-strict-and-non-strict-inequalities-alike)]@

These differences manifest in how we **calculate probabilities**. Discrete distributions require summation: $P(X \\in A) = \\sum_{k \\in A} P(X = k)$, adding up the probabilities of individual points in the set $A$. Continuous distributions require integration: $P(X \\in A) = \\int_A f(x) \\, dx$, measuring the area under the density curve over the region $A$.

**Visual representation** reflects these distinctions. Discrete distributions are typically shown as bar charts or stick diagrams, with vertical lines or bars showing the probability mass concentrated at specific points. [Continuous distributions](!/probability/distributions/continuous) appear as smooth curves representing the [density function](!/probability/probability-function), where probability corresponds to area under the curve.

Finally, the **nature of what the** [random variable](!/probability/random-variables) **represents** differs conceptually. Discrete random variables describe counts, outcomes, and selections — the number of successes in trials, customer arrivals, or defective items. Continuous [random variables](!/probability/random-variables) describe measurements on a scale — height, weight, time, or temperature — quantities that can theoretically take any value within a range.

`,
      before:``,
      after:``,
  
    },
    types:{
  
      title:`Types of Discrete Distributions`,
      content:`
While all discrete distributions share the common feature of countable support, they model fundamentally different probabilistic mechanisms. This page examines six essential discrete distributions, each arising from a distinct experimental setup and serving specific analytical purposes.

The [discrete uniform distribution](!/probability/distributions/discrete#uniform) models situations where all outcomes in a finite set are equally likely, such as rolling a fair die or randomly selecting from a fixed collection. The [binomial distribution](!/probability/distributions/discrete#binomial) counts the number of successes in a fixed number of independent trials, each with the same probability of success — like counting heads in ten coin flips. The [geometric distribution](!/probability/distributions/discrete#geometric) asks how many trials are needed until the first success occurs, assuming independent trials with constant success probability. The [negative binomial distribution](!/probability/distributions/discrete#negative_binomial) generalizes this by counting trials until a specified number of successes, not just the first. The [hypergeometric distribution](!/probability/distributions/discrete#hypergeometric) models sampling without replacement from a finite population containing two types of items, where each draw changes the probabilities for subsequent draws. Finally, the [Poisson distribution](!/probability/distributions/discrete#poisson) counts events occurring randomly over time or space at a constant average rate, useful for modeling rare events like customer arrivals or equipment failures.

Each distribution has unique parameters, [probability mass functions](!/probability/probability-function), and applications that make it the natural choice for particular types of problems.`,
      before:``,
      after:``,
  
    },
    shared:{
  
      title:`Shared Properties Across Discrete Distributions`,
      content:`
Although the six main discrete distributions model different scenarios, they share an underlying mathematical framework that makes them recognizable as members of the same family.

At the core of every discrete distribution sits the [probability mass function (PMF)](!/probability/probability-function#pmf), denoted 

@academic[formula_callout:Shared Properties Across Discrete Distributions
$$P(X = k)$$]@

This function answers the question: what's the chance of observing exactly value $k$? 

Two rules always hold: [non-negativity](!/probability/axioms#axiom1):

@academic[formula_callout:Shared Properties Across Discrete Distributions
$$P(X = k) \\geq 0$$ ]@

for all $k$, and [normalization](!/probability/axioms#axiom2):

@academic[formula_callout:Shared Properties Across Discrete Distributions
$$\\sum_{\\text{all } k} P(X = k) = 1$$]@

No probability can be negative, and when you add up all probabilities across the support, you must get exactly 1.

Beyond the PMF, each distribution provides the [cumulative distribution function (CDF)](!/probability/cdf), defined as:

@academic[formula_callout:Shared Properties Across Discrete Distributions
$$F(x) = P(X \\leq x)$$]@

This gives the probability of observing a value up to and including some threshold $x$. Unlike [continuous distributions](!/probability/distributions/continuous) where the CDF forms a smooth curve, discrete [CDFs](!/probability/cdf) climb in distinct jumps — flat between values, then leaping upward by $P(X = k)$ at each point $k$ in the support.

Every discrete distribution has an [expected value (mean)](!/probability/expected-value) and [variance](!/probability/variance). The [expected value](!/probability/expected-value) for discrete distributions is calculated as 

@academic[formula_callout:Shared Properties Across Discrete Distributions
$$E[X] = \\sum_k k \\cdot P(X = k)$$]@

representing where the distribution balances — the long-run average if you repeated the experiment infinitely. 

The [variance](!/probability/variance) is 

@academic[formula_callout:Variance Computational Formula
$$\\text{Var}(X) = E[X^2] - (E[X])^2$$
/probability/formulas#variance_computational_formula]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

quantifying how tightly or loosely probability concentrates around the mean. Different distributions yield different formulas when you compute these sums, but the definitions apply universally.

The **support** — the set of values where outcomes can occur — is always countable. You might have finitely many options or infinitely many that you could list in sequence, but never an uncountable continuum. Finally, each distribution is fully specified by a small set of **parameters**: the uniform needs its endpoints $a$ and $b$, the binomial needs $n$ and $p$, the Poisson needs $\\lambda$.

`,
      before:``,
      after:``,
  
    },
    attributes:{
  
      title:`Common Attributes of Discrete Probability Distributions`,
      content:`
     Discrete probability distributions arise whenever a random process produces outcomes that can be **counted** rather than measured. Although different discrete distributions model very different scenarios—such as fixed numbers of trials, waiting times for events, or sampling from finite populations—they are all built from the same underlying structural components. These shared elements determine how probabilities are assigned, how outcomes are constrained, and how central tendency and variability are described.

Every **discrete probability distribution** is characterized by the following **common attributes**:

• **Parameters**
  Quantities that define the distribution and determine its behavior, such as the number of trials, success probability, or event rate.

• [Probability Mass Function and Support](!/probability/probability-function)
  A rule that assigns probability to each possible outcome, together with the set of discrete values for which those probabilities are non-zero.

• [Cumulative Distribution Function (CDF)](!/probability/cdf)
  A function that accumulates probability across outcomes up to a given value.

• [Expected Value (Mean)](!/probability/expected-value)
  A numerical summary representing the long-run average outcome of the distribution.

• [Variance and Standard Deviation](!/probability/variance)
  Measures that describe how spread out the possible outcomes are around the mean.

•[Mode](!/probability/mode)
The [mode](!/probability/mode) tells you where probability concentrates most heavily. Look at the PMF values—the mode is simply the outcome with the tallest bar. Sometimes one value dominates, sometimes several tie for the top, and occasionally everything sits at equal height with no clear winner.

•[Median](!/probability/median)
The [median](!/probability/median) splits the distribution's total probability in half. Start from zero and accumulate probability mass by summing the PMF—the median is where you cross the 50% threshold. Because discrete values jump rather than flow smoothly, you might hit exactly 0.5 or land somewhere between valid outcomes, creating ambiguity absent in continuous settings.  

Although discrete distributions vary significantly in their interpretation and behavior, they all possess this same set of attributes. This common structure allows different distributions to be analyzed, compared, and applied using a unified probabilistic language.

      `,
      before:``,
      after:``,
  
    },
    properties:{
  
      title:`Distribution-Specific Properties`,
      content:`
Beyond their shared structural attributes, discrete probability distributions may exhibit **special mathematical properties** that distinguish one distribution from another. These properties are not universal: some apply only to specific distributions, while others hold only under particular conditions. They describe **how** a distribution behaves, not merely **what** quantities can be computed from it.

Unlike attributes—which every discrete distribution possesses—properties capture unique behaviors that often explain **why a particular distribution is chosen** in a given modeling context.

Common examples of **distribution-specific properties** include:

* **Memoryless Property**
  The outcome of future trials is independent of past outcomes, even when conditioning on how much has already occurred.

* **Additivity**
  The sum of independent random variables from the same distribution belongs to the same distributional family.

* **Closure Under Operations**
  Certain distributions remain within the same family when combined through addition, scaling, or other transformations.

* **Symmetry**
  Probabilities are balanced around a central value, producing a mirror-image distribution.

* **Limiting Behavior**
  One distribution emerges as an approximation or limit of another under specific conditions.

Not all discrete distributions possess these properties, and no single distribution exhibits all of them. Instead, each distribution is characterized by a distinct combination of properties that determine its mathematical behavior and practical usefulness. Recognizing these properties helps clarify both the strengths and limitations of different discrete models.

      `,
      before:``,
      after:``,
  
    },

    mode: {
  title: `Mode`,
  content: `
The **mode** of a discrete distribution is the value (or values) where the [PMF](!/probability/probability-function/pmf) reaches its maximum. It identifies the most probable outcome—the value most likely to appear in a single draw from the distribution.

## Finding the Mode

Unlike [expected value](!/probability/expected-value) or [variance](!/probability/variance), there is no universal formula for the mode. You find it by direct comparison:

1. Evaluate $P(X = k)$ across all values in the support
2. Identify which $k$ produces the largest probability
3. If multiple values tie for maximum probability, all are modes

## Distribution-Specific Results

Some distributions have analytical expressions for their mode:

**Binomial:** The mode is $\\lfloor (n+1)p \\rfloor$ when $(n+1)p$ is not an integer. When $(n+1)p$ is an integer, both $(n+1)p - 1$ and $(n+1)p$ are modes.

**Geometric:** The mode is always 1 (the first trial is most likely to succeed).

**Poisson:** The mode is $\\lfloor \\lambda \\rfloor$ when $\\lambda$ is not an integer. When $\\lambda$ is an integer, both $\\lambda - 1$ and $\\lambda$ are modes.

**Discrete Uniform:** All values in the support are modes (every outcome equally likely).

## Characteristics

- **Unimodal:** One clear maximum (most common case)
- **Bimodal:** Two values tied for maximum probability
- **Multimodal:** Three or more values sharing the maximum
- **No unique mode:** All probabilities equal, so every value is a mode (like discrete uniform)

The mode provides intuition about where probability concentrates, but unlike the mean, it doesn't account for the distribution's overall shape or spread.
  `,
  before: ``,
  after: ``,
  link: '',
},

median: {
  title: `Median`,
  content: `
The **median** of a discrete distribution is the value that divides the probability mass in half. It marks the center point where cumulative probability reaches or crosses 50%.

## Finding the Median

There is no closed-form formula applicable to all discrete distributions. Instead, find the median through the [CDF](!/probability/cdf):

1. Compute $F(k) = P(X \\leq k)$ for values in the support
2. Find the smallest $k$ such that $F(k) \\geq 0.5$
3. Verify that $P(X \\geq k) \\geq 0.5$ also holds

The median $m$ satisfies:

@academic[formula_callout:Median
$$P(X \\leq m) \\geq 0.5 \\quad \\text{and} \\quad P(X \\geq m) \\geq 0.5$$]@

## Distribution-Specific Results

Some distributions allow analytical solutions:

**Geometric:** The median is $\\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\rceil$

**Binomial:** No simple formula; typically requires numerical computation or tables

**Poisson:** Approximately $\\lambda + \\frac{1}{3} - \\frac{0.02}{\\lambda}$ for large $\\lambda$; otherwise compute numerically

**Discrete Uniform on** $\\{a, a+1, \\ldots, b\\}$: The median is $\\frac{a+b}{2}$ when $b-a$ is even; when odd, any value between $\\frac{a+b-1}{2}$ and $\\frac{a+b+1}{2}$ qualifies

## Discrete vs Continuous

Unlike continuous distributions where the median is the unique point where $F(m) = 0.5$, discrete distributions present complications:

• Probability mass concentrates at isolated points
• The CDF jumps rather than rising smoothly
• Multiple adjacent values may satisfy the median criterion
• Some distributions have intervals of valid medians rather than a single value

## Median vs Mean

The median measures central tendency differently than the [expected value](!/probability/expected-value):

• **Median:** Splits probability in half; robust to extreme values
• **Mean:** Weighted average of all outcomes; sensitive to tail behavior

For symmetric distributions, median and mean coincide. For skewed distributions, they diverge—the mean shifts toward the tail while the median stays near the probability center.
  `,
  before: ``,
  after: ``,
  link: '',
},
    general:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      how:`
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:16px]:[Learn More About How to Distinguish between Different Types of Discrete Distributions](!/probability/distributions/discrete#decide) →@

`,
  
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
      content:`Each of the six mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip miscounts which values or sequences belong to the event. Strict and non-strict inequalities differ for a discrete variable; the binomial counts every arrangement with $\\binom{n}{k}$; the geometric variable here counts trials, not failures; the negative binomial fixes the last trial as the $r$-th success; draws without replacement are hypergeometric; and a rate is rescaled to the interval asked about. Listing the values allowed, putting $k = 1$ into the PMF, or checking that the probabilities add up to $1$ catches each slip.`,
    },
  
  }


  const discreteDistributionsOverviewData = {
  tableTitle: 'Types of Discrete Distributions',
  rows: [
    {
      distribution: '[Discrete Uniform](!/probability/distributions/discrete#uniform)',
      description: 'Models situations where all outcomes in a finite set are equally likely, such as rolling a fair die or randomly selecting from a fixed collection.'
    },
    {
      distribution: '[Binomial](!/probability/distributions/discrete#binomial)',
      description: 'Counts the number of successes in a fixed number of independent trials, each with the same probability of success—like counting heads in ten coin flips.'
    },
    {
      distribution: '[Geometric](!/probability/distributions/discrete#geometric)',
      description: 'Measures how many trials are needed until the first success occurs, assuming independent trials with constant success probability.'
    },
    {
      distribution: '[Negative Binomial](!/probability/distributions/discrete#negative_binomial)',
      description: 'Generalizes the geometric distribution by counting trials until a specified number of successes, not just the first.'
    },
    {
      distribution: '[Hypergeometric](!/probability/distributions/discrete#hypergeometric)',
      description: 'Models sampling without replacement from a finite population containing two types of items, where each draw changes the probabilities for subsequent draws.'
    },
    {
      distribution: '[Poisson](!/probability/distributions/discrete#poisson)',
      description: 'Counts events occurring randomly over time or space at a constant average rate, useful for modeling rare events like customer arrivals or equipment failures.'
    }
  ]
};

// const discreteDistributionsAttributesData = {
//   tableTitle: 'Common Attributes of Discrete Distributions',
//   rows: [
//     {
//       distribution: '[Discrete Uniform](!/probability/distributions/discrete#uniform)',
//       parameters: '$a$ = minimum value, $b$ = maximum value (integers)',
//       support: '$\\{a,a+1,\\dots,b\\}$',
//       pmf: '$P(X=k)$\n$=\\frac{1}{b-a+1}$',
//       cdf: '$F(k)=\\frac{k-a+1}{b-a+1}\\; (a\\le k\\le b)$',
//       expectedValue: '$E[X]=\\frac{a+b}{2}$',
//       variance: '$\\mathrm{Var}(X)=\\frac{(b-a+1)^2-1}{12}$'
//     },
//     {
//       distribution: '[Binomial](!/probability/distributions/discrete#binomial)',
//       parameters: '$n$ = number of trials, $p$ = success probability per trial',
//       support: '$\\{0,1,\\dots,n\\}$',
//       pmf: '$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$',
//       cdf: '$F(k)=\\sum_{i=0}^{k}\\binom{n}{i}p^i(1-p)^{n-i}$',
//       expectedValue: '$E[X]=np$',
//       variance: '$\\mathrm{Var}(X)=np(1-p)$'
//     },
//     {
//       distribution: '[Geometric](!/probability/distributions/discrete#geometric)',
//       parameters: '$p$ = success probability per trial',
//       support: '$\\{1,2,3,\\dots\\}$',
//       pmf: '$P(X=k)=(1-p)^{k-1}p$',
//       cdf: '$F(k)=1-(1-p)^k$',
//       expectedValue: '$E[X]=\\frac{1}{p}$',
//       variance: '$\\mathrm{Var}(X)=\\frac{1-p}{p^2}$'
//     },
//     {
//       distribution: '[Negative Binomial](!/probability/distributions/discrete#negative_binomial)',
//       parameters: '$r$ = number of successes, $p$ = success probability',
//       support: '$\\{r,r+1,\\dots\\}$',
//       pmf: '$P(X=k)=\\binom{k-1}{r-1}p^r(1-p)^{k-r}$',
//       cdf: '$F(k)=\\sum_{i=r}^{k}\\binom{i-1}{r-1}p^r(1-p)^{i-r}$',
//       expectedValue: '$E[X]=\\frac{r}{p}$',
//       variance: '$\\mathrm{Var}(X)=\\frac{r(1-p)}{p^2}$'
//     },
//     {
//       distribution: '[Hypergeometric](!/probability/distributions/discrete#hypergeometric)',
//       parameters: '$N$ = population size, $K$ = successes in population, $n$ = draws',
//       support: '$\\max(0,n-N+K)\\le k\\le \\min(n,K)$',
//       pmf: '$P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$',
//       cdf: '$F(k)=\\sum_{i=\\max(0,n-N+K)}^{k}\\frac{\\binom{K}{i}\\binom{N-K}{n-i}}{\\binom{N}{n}}$',
//       expectedValue: '$E[X]=n\\frac{K}{N}$',
//       variance: '$\\mathrm{Var}(X)=n\\frac{K}{N}\\left(1-\\frac{K}{N}\\right)\\frac{N-n}{N-1}$'
//     },
//     {
//       distribution: '[Poisson](!/probability/distributions/discrete#poisson)',
//       parameters: '$\\lambda$ = average event rate',
//       support: '$\\{0,1,2,\\dots\\}$',
//       pmf: '$P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}$',
//       cdf: '$F(k)=\\sum_{i=0}^{k}\\frac{\\lambda^i e^{-\\lambda}}{i!}$',
//       expectedValue: '$E[X]=\\lambda$',
//       variance: '$\\mathrm{Var}(X)=\\lambda$'
//     }
//   ]
// };


const discreteDistributionsAttributesData = {
  tableTitle: 'Common Attributes of Discrete Distributions',
  rows: [
    // {
    //   attribute: 'Distribution',
    //   discreteUniform: '[Discrete Uniform](!/probability/distributions/discrete#uniform)',
    //   binomial: '[Binomial](!/probability/distributions/discrete#binomial)',
    //   geometric: '[Geometric](!/probability/distributions/discrete#geometric)',
    //   negativeBinomial: '[Negative Binomial](!/probability/distributions/discrete#negative_binomial)',
    //   hypergeometric: '[Hypergeometric](!/probability/distributions/discrete#hypergeometric)',
    //   poisson: '[Poisson](!/probability/distributions/discrete#poisson)'
    // },
    {
      attribute: 'Parameters',
      discreteUniform: '$a$ = minimum value, $b$ = maximum value (integers)',
      binomial: '$n$ = number of trials, $p$ = success probability per trial',
      geometric: '$p$ = success probability per trial',
      negativeBinomial: '$r$ = number of successes, $p$ = success probability',
      hypergeometric: '$N$ = population size, $K$ = successes in population, $n$ = draws',
      poisson: '$\\lambda$ = average event rate'
    },
    {
      attribute: 'Support',
      discreteUniform: '$\\{a,a+1,\\dots,b\\}$',
      binomial: '$\\{0,1,\\dots,n\\}$',
      geometric: '$\\{1,2,3,\\dots\\}$',
      negativeBinomial: '$\\{r,r+1,\\dots\\}$',
      hypergeometric: '$\\{\\max(0,n-N+K),\\dots,\\min(n,K)\\}$',
      poisson: '$\\{0,1,2,\\dots\\}$'
    },
    {
      attribute: 'PMF',
      discreteUniform: '$P(X=k)=\\frac{1}{b-a+1}$',
      binomial: '$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$',
      geometric: '$P(X=k)=(1-p)^{k-1}p$',
      negativeBinomial: '$P(X=k)=\\binom{k-1}{r-1}p^r(1-p)^{k-r}$',
      hypergeometric: '$P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$',
      poisson: '$P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}$'
    },
    {
      attribute: 'CDF',
      discreteUniform: '$F(k)=\\frac{k-a+1}{b-a+1}$ for $a\\le k\\le b$',
      binomial: '$F(k)=\\sum_{i=0}^{k}\\binom{n}{i}p^i(1-p)^{n-i}$',
      geometric: '$F(k)=1-(1-p)^k$',
      negativeBinomial: '$F(k)=\\sum_{i=r}^{k}\\binom{i-1}{r-1}p^r(1-p)^{i-r}$',
      hypergeometric: '$F(k)=\\sum_{i=\\max(0,n-N+K)}^{k}\\frac{\\binom{K}{i}\\binom{N-K}{n-i}}{\\binom{N}{n}}$',
      poisson: '$F(k)=\\sum_{i=0}^{k}\\frac{\\lambda^i e^{-\\lambda}}{i!}$'
    },
    {
      attribute: 'Expected Value',
      discreteUniform: '$E[X]=\\frac{a+b}{2}$',
      binomial: '$E[X]=np$',
      geometric: '$E[X]=\\frac{1}{p}$',
      negativeBinomial: '$E[X]=\\frac{r}{p}$',
      hypergeometric: '$E[X]=n\\frac{K}{N}$',
      poisson: '$E[X]=\\lambda$'
    },
    {
      attribute: 'Variance',
      discreteUniform: '$\\mathrm{Var}(X)=\\frac{(b-a+1)^2-1}{12}$',
      binomial: '$\\mathrm{Var}(X)=np(1-p)$',
      geometric: '$\\mathrm{Var}(X)=\\frac{1-p}{p^2}$',
      negativeBinomial: '$\\mathrm{Var}(X)=\\frac{r(1-p)}{p^2}$',
      hypergeometric: '$\\mathrm{Var}(X)=n\\frac{K}{N}\\left(1-\\frac{K}{N}\\right)\\frac{N-n}{N-1}$',
      poisson: '$\\mathrm{Var}(X)=\\lambda$'
    },
    {
      attribute: 'Mode',
      discreteUniform: 'All values in $\\{a,\\dots,b\\}$ (uniform)',
      binomial: '$\\lfloor(n+1)p\\rfloor$ (bimodal if $(n+1)p$ is integer)',
      geometric: '$1$ (always)',
      negativeBinomial: '$r + \\lfloor\\frac{(r-1)(1-p)}{p}\\rfloor$ if $r>1$; otherwise $r$',
      hypergeometric: '$\\lfloor\\frac{(n+1)(K+1)}{N+2}\\rfloor$',
      poisson: '$\\lfloor\\lambda\\rfloor$ (bimodal if $\\lambda$ is integer)'
    },
    {
      attribute: 'Median',
      discreteUniform: '$\\frac{a+b}{2}$ (if $b-a$ even); any value in $\\{\\frac{a+b-1}{2},\\frac{a+b+1}{2}\\}$ (if odd)',
      binomial: 'No closed form (numerical)',
      geometric: '$\\lceil\\frac{-\\ln(2)}{\\ln(1-p)}\\rceil$',
      negativeBinomial: 'No closed form (numerical)',
      hypergeometric: 'No closed form (numerical)',
      poisson: '$\\approx\\lambda+\\frac{1}{3}-\\frac{0.02}{\\lambda}$ (large $\\lambda$); otherwise numerical'
    }
  ]
};

  const introContent = {
  id: "intro",
  title: "**Discrete Distributions**",
  content: `
Discrete distributions are probability models for random variables that can take on a countable set of values—typically integers or a finite set of outcomes. Unlike continuous distributions, which describe phenomena like heights or temperatures that can take any value within a range, discrete distributions characterize scenarios with distinct, separable outcomes: the number of successes in a series of trials, the count of events in a time interval, or selections from a finite population.

Understanding discrete distributions is fundamental to probability theory and problem-solving. Each distribution arises from a specific probabilistic mechanism—whether sampling with or without replacement, counting trials until an event occurs, or modeling rare occurrences. Recognizing these underlying structures allows you to match problems to their appropriate models.

The distinctions matter mathematically. The simplest case—the [discrete uniform distribution](!/probability/distributions/discrete#uniform)—assigns equal probability to each outcome in a finite set, serving as the foundation for understanding more complex models. At the other end, the [negative binomial](!/probability/distributions/discrete#negative_binomial) distribution generalizes the [geometric](!/probability/distributions/discrete#geometric) case by counting trials until a specified number of successes rather than just the first. A [binomial](!/probability/distributions/discrete#binomial) distribution assumes a fixed number of independent trials, while a [geometric](!/probability/distributions/discrete#geometric) distribution counts trials until the first success—superficially similar setups that yield entirely different probability mass functions, moments, and analytical properties. Misidentifying the mechanism leads to incorrect calculations and invalid conclusions.
The [Poisson](!/probability/distributions/discrete#poisson) distribution, meanwhile, models the occurrence of rare events over a continuous interval—time, space, or volume—making it distinct from the trial-based counting distributions.

This page systematically presents six fundamental discrete distributions, detailing their support, parameters, probability functions, and key statistical properties. Mastering these models equips you to tackle a wide range of probabilistic questions with precision and confidence.
  `
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    headsTable: ciHeadsTable,
  };

  const demoUnits = {
    u_what_0: demoUnitFrame({
      svg: discretePmfDiagrams.discreteUniform,
      caption: 'Discrete uniform PMF, values 1 to 6',
      text: 'A discrete distribution lives on separate values: six bars stand at 1 through 6, each of height 1/6, and there is nothing in between because the variable cannot land there. The bars are probabilities and add to 1. Switch to another family and see how the heights vary while the values stay separate on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_vs_1: demoUnitFrame({
      svg: discreteCdfDiagrams.binomial,
      caption: 'Binomial CDF, n = 10, p = 0.5',
      text: 'Accumulating a discrete distribution gives a staircase: the CDF jumps by P(X = k) at each value k and is flat in between, whereas a continuous CDF would climb smoothly. The riser heights are the PMF and the final step reaches 1. Compare the staircases of six families on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
  };

  const discreteFamilyTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Six discrete families',
    preface: 'Each discrete distribution models one kind of counting situation. Match the situation to the family.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Read the story, pick the family',
    conclusion: 'Fixed trials point to the binomial, waiting for successes to the geometric or negative binomial, sampling without replacement to the hypergeometric, and events at a steady rate to the Poisson.',
    root: { name: 'Discrete distributions', sub: '6 families' },
    children: [
      { id: 'unif', name: '[Uniform](!/probability/distributions/discrete/uniform)', items: [ { label: 'Models', text: 'equally likely values, finitely many' } ] },
      { id: 'bin', name: '[Binomial](!/probability/distributions/discrete/binomial)', items: [ { label: 'Models', text: 'successes in $n$ trials' } ] },
      { id: 'geo', name: '[Geometric](!/probability/distributions/discrete/geometric)', items: [ { label: 'Models', text: 'trials until the first success' } ] },
      { id: 'nb', name: '[Negative binomial](!/probability/distributions/discrete/negative-binomial)', items: [ { label: 'Models', text: 'trials until the $r$-th success' } ] },
      { id: 'hyp', name: '[Hypergeometric](!/probability/distributions/discrete/hypergeometric)', items: [ { label: 'Models', text: 'drawing without replacement' } ] },
      { id: 'poi', name: '[Poisson](!/probability/distributions/discrete/poisson)', items: [ { label: 'Models', text: 'events at a constant rate' } ] },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Questions come
  // from material no heading asks: the no-gaps fact box (What Makes a
  // Distribution Discrete), the treating-the-draws-as-independent pitfall
  // (Hypergeometric), the Mode row of the attributes table, and the building-
  // block list under Bernoulli Trial.
  const faqQuestions = {
    obj1: {
      question: "Can a discrete distribution have no gaps between its values?",
      answer: "Yes. Discrete means the values can be listed, not that they are spaced apart. List the fractions between $0$ and $1$ as $q_1, q_2, q_3, \\ldots$ and give $q_n$ probability $\\frac{1}{2^n}$. The masses add up to $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots = 1$, so this is a discrete distribution, yet between any two of its possible values lie infinitely many more.",
      sectionId: "what"
    },
    obj2: {
      question: "What is the difference between the binomial and the hypergeometric distribution?",
      answer: "Whether a drawn item goes back. The binomial counts successes in $n$ independent trials with the same $p$ each time; the hypergeometric counts successes in $n$ draws without replacement, where each draw changes what is left. For two cards from a deck with the aces as successes, the binomial gives $\\left(\\frac{4}{52}\\right)^2 = \\frac{1}{169} \\approx 0.0059$, while the true value is $\\frac{\\binom{4}{2}}{\\binom{52}{2}} = \\frac{1}{221} \\approx 0.0045$. The binomial is a fair stand-in only when $n$ is a small fraction of $N$.",
      sectionId: "hypergeometric"
    },
    obj3: {
      question: "When does a binomial or Poisson distribution have two modes?",
      answer: "When the formula for the mode lands on a whole number. The binomial mode is $\\lfloor (n+1)p \\rfloor$, and if $(n+1)p$ is a whole number, the values $(n+1)p$ and $(n+1)p - 1$ tie: for $n = 5$, $p = 0.5$, $P(X = 2) = P(X = 3) = \\frac{10}{32}$. The Poisson mode is $\\lfloor \\lambda \\rfloor$, and if $\\lambda$ is a whole number, $\\lambda - 1$ and $\\lambda$ tie: for $\\lambda = 2$, $P(X = 1) = P(X = 2) = 2e^{-2} \\approx 0.271$. The geometric mode is always $1$.",
      sectionId: "attributes"
    },
    obj4: {
      question: "How are the binomial, geometric and negative binomial distributions related?",
      answer: "All three repeat the same Bernoulli trial independently, with a constant success probability $p$; they differ in when the trials stop. The binomial runs a fixed number $n$ of trials and counts the successes. The geometric runs until the first success and counts the trials, and the negative binomial runs until the $r$-th success. So the binomial fixes the number of trials and lets the successes vary, while the other two fix the successes and let the number of trials vary.",
      sectionId: "bernoulli"
    }
  }

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-strict-and-non-strict-inequalities-alike', name: `Treating strict and non-strict inequalities alike`, errorAt: 0,
        what: `For a discrete variable, a probability with a strict inequality such as $P(X < k)$ is read off the CDF as $F(k)$, or $P(X \\ge k)$ is computed as $1 - F(k)$. Both treat the value $k$ as if it carried no probability.`,
        wrong: [`For a fair die,
$$P(X < 4) = F(4) = \\frac{4}{6} = \\frac{2}{3}$$`],
        right: [`The strict inequality leaves out the face $4$, so the CDF is read at the last value below it.`, `$$P(X < 4) = P(X \\le 3)$$
$$= F(3)$$
$$= \\frac{3}{6} = \\frac{1}{2}$$`],
        why: `For a continuous variable single points have probability $0$, so $<$ and $\\le$ give the same answer, and the habit carries over to discrete variables.`,
        check: `List the values the inequality allows. $X < 4$ allows $1$, $2$ and $3$, three of six equally likely faces.` },
      { id: 'forgetting-the-binomial-coefficient', name: `Forgetting the binomial coefficient`, errorAt: 1,
        what: `The probability of exactly $k$ successes in $n$ trials is computed as $p^k (1-p)^{n-k}$. That is the probability of one particular sequence, such as all successes first and all failures after.`,
        wrong: [`For $n = 5$, $p = 0.5$, $k = 3$,`, `$$P(X = 3) = 0.5^3 \\cdot 0.5^2$$
$$= 0.03125$$`],
        right: [`For $n = 5$, $p = 0.5$, $k = 3$,`, `Every arrangement of $3$ successes among $5$ trials has this same probability, and there are $\\binom{5}{3} = 10$ arrangements.`, `$$P(X = 3) = \\binom{5}{3} \\cdot 0.5^3 \\cdot 0.5^2$$
$$= 10 \\cdot 0.03125 = 0.3125$$`],
        why: `The product rule for independent trials gives the probability of a sequence, and the event of exactly $k$ successes is easily pictured as a single sequence.`,
        check: `The probabilities $P(X = 0), \\dots, P(X = n)$ must add up to $1$. Without the coefficients, for $n = 5$ and $p = 0.5$ the six values add up to only $6 \\cdot 0.03125 = 0.1875$.` },
      { id: 'counting-failures-instead-of-trials', name: `Counting failures instead of trials`, errorAt: 0,
        what: `On this page the geometric $X$ counts the trials up to and including the first success. Some books define it as the number of failures before the first success instead, and the PMF $(1-p)^k p$ from that version is combined with the trial-counting $X$.`,
        wrong: [`Rolling a die until the first $6$, with $p = \\frac{1}{6}$,
$$P(X = 4) = \\left(\\frac{5}{6}\\right)^4 \\cdot \\frac{1}{6} = \\frac{625}{7776}$$
$$\\approx 0.080$$`],
        right: [`$X = 4$ means three rolls without a $6$, then a $6$.`, `$$P(X = 4) = \\left(\\frac{5}{6}\\right)^3 \\cdot \\frac{1}{6}$$
$$= \\frac{125}{1296}$$
$$\\approx 0.096$$`],
        why: `Both definitions are in common use, and a formula from one source is easily combined with the definition of $X$ from another.`,
        check: `Put $k = 1$ into the PMF. The first roll is a $6$ with probability $\\frac{1}{6}$, so $P(X = 1)$ must equal $p$; the failures version gives $\\frac{5}{6} \\cdot \\frac{1}{6} = \\frac{5}{36}$ instead.` },
      { id: 'leaving-the-last-trial-free', name: `Leaving the last trial free`, errorAt: 1,
        what: `The number of ways to place $r$ successes among $k$ trials is counted as $\\binom{k}{r}$. That count includes sequences in which the $r$-th success comes earlier and trial $k$ is a failure, but $X = k$ requires the $r$-th success to come exactly on trial $k$.`,
        wrong: [`For $r = 3$, $p = 0.5$, $k = 6$,`, `$$P(X = 6) = \\binom{6}{3} \\cdot 0.5^3 \\cdot 0.5^3$$
$$= 20 \\cdot \\frac{1}{64} = 0.3125$$`],
        right: [`For $r = 3$, $p = 0.5$, $k = 6$,`, `Trial $6$ is the third success, so only the other $2$ successes are placed among the first $5$ trials.`, `$$P(X = 6) = \\binom{5}{2} \\cdot 0.5^3 \\cdot 0.5^3$$
$$= 10 \\cdot \\frac{1}{64} = 0.15625$$`],
        why: `Three successes in six trials sounds like a binomial question, and the binomial coefficient is the familiar one.`,
        check: `Write out one sequence the count includes. HHHTTT has three heads in six flips, but its third head comes on flip $3$, so it belongs to $X = 3$, not to $X = 6$.` },
      { id: 'treating-the-draws-as-independent', name: `Treating the draws as independent`, errorAt: 0,
        what: `Successes in a sample drawn without replacement are counted with the binomial PMF, using $p = \\frac{K}{N}$ on every draw. Without replacement the population changes after each draw, so the draws are not independent.`,
        wrong: [`Two cards are drawn from a standard deck, with the aces as successes.`, `$$P(X = 2) = \\left(\\frac{4}{52}\\right)^2 = \\frac{1}{169}$$
$$\\approx 0.0059$$`],
        right: [`With $N = 52$, $K = 4$, $n = 2$,
$$P(X = 2) = \\frac{\\binom{4}{2}\\binom{48}{0}}{\\binom{52}{2}}$$
$$= \\frac{6}{1326} = \\frac{1}{221} \\approx 0.0045$$`, `The same as $\\frac{4}{52} \\cdot \\frac{3}{51}$ worked out draw by draw.`],
        why: `Both models count successes in a fixed number of draws, and the binomial is usually learned first.`,
        check: `Ask whether a drawn item goes back. If not, the second draw sees $51$ cards with only $3$ aces, and its probability must change. The binomial is close only when $n$ is a small fraction of $N$.` },
      { id: 'keeping-the-rate-of-another-interval', name: `Keeping the rate of another interval`, errorAt: 1,
        what: `The rate is given for one interval, such as calls per hour, and the question is about a different interval, but $\\lambda$ is used unchanged.`,
        wrong: [`Calls arrive at an average of $4$ per hour.`, `For no call in the next $30$ minutes,
$$P(X = 0) = e^{-4} \\approx 0.018$$`],
        right: [`Calls arrive at an average of $4$ per hour.`, `In half an hour the average number of calls is $\\lambda = 4 \\cdot \\frac{1}{2} = 2$.`, `$$P(X = 0) = e^{-2} \\approx 0.135$$`],
        why: `$\\lambda$ is stated once together with its unit, and the unit is lost when the number is put into the formula.`,
        check: `Compare the mean with the window. $E[X] = \\lambda$, and an average of $4$ calls in half an hour would mean $8$ calls per hour, twice the stated rate.` },
    ],
  };

   return {
      props:{
        pageTheorems,
    pitfallData,
    faqQuestions,
    discreteFamilyTree,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
          seoData: {
        title: "Discrete Distributions: Binomial, Geometric, Poisson & More | Learn Math Class",
        description: "Learn the six fundamental discrete distributions: uniform, binomial, geometric, negative binomial, hypergeometric and Poisson. Compare their support, parameters, probability mass functions and key properties.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete",
         name: "Discrete Distributions"
      },
      uniformTable,
      binomialTable,
      geometricTable,
      negativeBinomialTable,
      hypergeometricTable,
      poissonTable,
      occurenceMatrix,
      discreteDistributionsOverviewData,
      discreteDistributionsAttributesData,
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function DiscreteDistributionsPage({ pageTheorems,  pitfallData,discreteFamilyTree, seoData,sectionsContent , introContent,
      uniformTable,
      binomialTable,
      geometricTable,
      negativeBinomialTable,
      hypergeometricTable,
      poissonTable,
    occurenceMatrix,
    discreteDistributionsOverviewData,
    discreteDistributionsAttributesData, demoUnits, conceptIntroFigures, faqQuestions
  }) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "what" concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Toss a coin three times and count the heads: the answer is 0, 1, 2 or 3 — nothing in between.`,
        content: [
          `A count jumps from one whole number to the next. A measurement such as a height can land anywhere in a range.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each of the four possible counts gets its own probability.`,
        content: [
          ciTable('headsTable'),
          `The four probabilities add up to $1$. A question such as "at least two heads" is answered by adding rows: $\\frac{3}{8} + \\frac{1}{8} = \\frac{1}{2}$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The probability sits on separate points, and every question is answered by adding up points.`,
        content: [
          `This discreteness fundamentally shapes how we calculate probabilities: summing over points rather than integrating over intervals.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A distribution is **discrete** when it belongs to a [discrete random variable](!/probability/definitions#discrete_random_variable): one that takes countably many values, each with its own probability $P(X = k)$.`,
        formula: [
          `A distribution is **discrete** when the [random variable](!/probability/random-variables) can only take on **countable values** — typically integers or a finite set of distinct outcomes. Unlike measurements that flow [continuously](!/probability/distributions/continuous) (like height or temperature), discrete [random variables](!/probability/random-variables) represent things you can count: the number of defective items in a batch, the number of customers arriving per hour, or the result of [rolling a die](!/probability/models/dice-roll).`,
          `The mathematical signature of a discrete distribution is the [probability mass function (PMF)](!/probability/probability-function#pdf_pmf), denoted $P(X = k)$, which assigns a probability to each specific value $k$ in the support. These probabilities must satisfy two conditions:`,
          `1. **Non-negativity**: $P(X = k) \\geq 0$ for all $k$
2. **Normalization**: $\\sum_{\\text{all } k} P(X = k) = 1$`,
        ],
        footer: `So the number of heads in three tosses has a discrete distribution: $P(X = k)$ is $\\frac{1}{8}, \\frac{3}{8}, \\frac{3}{8}, \\frac{1}{8}$ for $k = 0, 1, 2, 3$.`,
      },
      {
        id: 'kind',
        lead: `A discrete distribution is fully described by its list of values and their probabilities.`,
        content: [
          <div key={'unit-u_what_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_what_0 }} />,
        ],
      },
      {
        id: 'caveat',
        lead: `Countable does not mean finite, and it does not mean spaced apart.`,
        content: [
          `The support of a discrete distribution — the set of values where $P(X = k) > 0$ — can be **finite** (like rolling a die: $\\{1, 2, 3, 4, 5, 6\\}$) or **countably infinite** (like counting trials until success: $\\{1, 2, 3, \\ldots\\}$). What matters is that you can list the outcomes, even if that list never ends.`,
          `The contrast with continuous distributions makes this explicit.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers discrete against continuous distributions, the main discrete families from Bernoulli to Poisson, how to identify which one fits, their shared attributes and properties, and common pitfalls.`,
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
                  <div key={'unit-u_vs_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_vs_1 }} />,
          `The families themselves are surveyed next.`,
          `@academic[punchline:Discrete and continuous distributions share the same features; whether the values can be listed decides how each one works.]@`,
        ]
    },
    {
        id:'types',
        title:sectionsContent.types.title,
        link:'',
        content:[
          sectionsContent.types.content,
          <div key={'types'} style={{width:'80%',margin:'auto'}}>
           <GenericTable  tableData={discreteDistributionsOverviewData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          </div>,
          <DiagramFrame
            key={'types-diagram'}
            id="discrete-families-tree"
            title="Six discrete distribution families"
            source="/probability/distributions/discrete"
          >
            <TopDownTree data={discreteFamilyTree} />
          </DiagramFrame>,
        ]
    },

 
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
     {
        id:'bernoulli',
        title:sectionsContent.bernoulli.title,
        link:'',
        content:[
          sectionsContent.bernoulli.before,
          <Theorem key={'thm-bernoulli-mean'} id="bernoulli-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.bernoulli.beforeAfterRule1,
          <Theorem key={'thm-bernoulli-variance'} id="bernoulli-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.bernoulli.beforeAfterRule1AfterRule2,
           <div style={{margin:'auto',width:'100%',transform:'scale(0.85)'}} dangerouslySetInnerHTML={{ __html: distributionsDiagramsData["bernoulli experiment"].svg }} key="table" />,
          sectionsContent.bernoulli.after,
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
    data={distributionsDiagramsData['discrete uniform distribution']}
    />,
     <div key={'checklist-uniform'} style={{backgroundColor:'#f2f2f2', textAlign:'center',padding:'30px',
    borderRadius:'30px',paddingBottom:'50px',display:'flex',alignItems:'flex-start',
    flexDirection:'column',margin:'0 auto',paddingLeft:'200px',fontWeight:'bold',border:'solid 1px #f2f2f2'}}>
   { processContent(sectionsContent.uniform.checklist)}
    </div>,
    sectionsContent.general.how,
    // sectionsContent.uniform.notation,
    // sectionsContent.uniform.parameters,
    // sectionsContent.uniform.pmf,

            // <div style={{margin:'auto',width:'100%',transform:'scale(0.85)'}} dangerouslySetInnerHTML={{ __html: distributionsDiagramsData["discrete uniform distribution"].svg }} key="table" />,
            <DiagramFrame
              key={'formula-sheet-uniform-discrete-distribution-profile'}
              id="uniform-discrete-distribution-profile"
              title="Uniform Discrete Distribution at a Glance"
              source="/probability/distributions/discrete"
              related={false}
              layout="top"
            >
              <FormulaSheet data={uniformDiscreteProfileSheet} variant="grouped" />
            </DiagramFrame>,
            sectionsContent.uniform.after,
        ]
    },
    {
        id:'binomial',
        title:sectionsContent.binomial.title,
        link:sectionsContent.binomial.link,
        content:[
             <SvgDiagram
            key={'binomial'}
    layout='horizontal'
   
    data={distributionsDiagramsData['binomial distribution']}
    />,
      <div key={'checklist-binomial'} style={{backgroundColor:'#f2f2f2', textAlign:'center',padding:'30px',
    borderRadius:'30px',paddingBottom:'50px',display:'flex',alignItems:'flex-start',
    flexDirection:'column',margin:'0 auto',paddingLeft:'200px',fontWeight:'bold',border:'solid 1px #f2f2f2'}}>
   { processContent(sectionsContent.binomial.checklist,)}
    </div>,
     sectionsContent.general.how,
    // sectionsContent.binomial.notation,
    // sectionsContent.binomial.parameters,
    // sectionsContent.binomial.pmf,
    
              // <div style={{margin:'auto',width:'100%',transform:'scale(0.85)'}} dangerouslySetInnerHTML={{ __html: distributionsDiagramsData["binomial distribution"].svg }} key="table" />,
              <DiagramFrame
                key={'formula-sheet-binomial-distribution-profile'}
                id="binomial-distribution-profile"
                title="Binomial Distribution at a Glance"
                source="/probability/distributions/discrete"
                related={false}
                layout="top"
              >
                <FormulaSheet data={binomialProfileSheet} variant="grouped" />
              </DiagramFrame>,
               sectionsContent.binomial.pitfall,
               sectionsContent.binomial.after,
        
            ]    

    },
    {
        id:'geometric',
        title:sectionsContent.geometric.title,
        link:sectionsContent.geometric.link,
        content:[
            <SvgDiagram
     key={'geometric'}
    layout='horizontal'
    data={distributionsDiagramsData['geometric distribution']}
    />,
    <div key={'checklist-geometric'} style={{backgroundColor:'#f2f2f2', textAlign:'center',padding:'30px',
    borderRadius:'30px',paddingBottom:'50px',display:'flex',alignItems:'flex-start',
    flexDirection:'column',margin:'0 auto',paddingLeft:'200px',fontWeight:'bold',border:'solid 1px #f2f2f2'}}>
   { processContent(sectionsContent.geometric.checklist)}
    </div>,

     sectionsContent.general.how,
    // sectionsContent.geometric.notation,
    // sectionsContent.geometric.parameters,
    // sectionsContent.geometric.pmf,
              // <div style={{margin:'auto',width:'100%',transform:'scale(0.85)'}} dangerouslySetInnerHTML={{ __html: distributionsDiagramsData["geometric distribution"].svg }} key="table" />,
              <DiagramFrame
                key={'formula-sheet-geometric-distribution-profile'}
                id="geometric-distribution-profile"
                title="Geometric Distribution at a Glance"
                source="/probability/distributions/discrete"
                related={false}
                layout="top"
              >
                <FormulaSheet data={geometricProfileSheet} variant="grouped" />
              </DiagramFrame>,
              sectionsContent.geometric.pitfall,
              sectionsContent.geometric.after,
            ]
    },
    {
        id:'negative_binomial',
        title:sectionsContent.negative.title,
        link:sectionsContent.negative.link,
        content:[

           <SvgDiagram
     key={'negative-binomial'}
    layout='horizontal'
    data={distributionsDiagramsData['negative binomial distribution']}
    />,
     <div key={'checklist-negative'} style={{backgroundColor:'#f2f2f2', textAlign:'center',padding:'30px',
    borderRadius:'30px',paddingBottom:'50px',display:'flex',alignItems:'flex-start',
    flexDirection:'column',margin:'0 auto',paddingLeft:'200px',fontWeight:'bold',border:'solid 1px #f2f2f2'}}>
   { processContent(sectionsContent.negative.checklist)}
    </div>,

     sectionsContent.general.how,
    // sectionsContent.negative.notation,
    // sectionsContent.negative.parameters,
    // sectionsContent.negative.pmf,
   
              // <div style={{margin:'auto',width:'100%',transform:'scale(0.85)'}} dangerouslySetInnerHTML={{ __html:distributionsDiagramsData["negative binomial distribution"].svg }} key="table" />,
              <DiagramFrame
                key={'formula-sheet-negative-binomial-distribution-profile'}
                id="negative-binomial-distribution-profile"
                title="Negative Binomial Distribution at a Glance"
                source="/probability/distributions/discrete"
                related={false}
                layout="top"
              >
                <FormulaSheet data={negativeBinomialProfileSheet} variant="grouped" />
              </DiagramFrame>,
               sectionsContent.negative.pitfall,
               sectionsContent.negative.after,
            ]
    },
    {
        id:'hypergeometric',
        title:sectionsContent.hypergeometric.title,
        link:sectionsContent.hypergeometric.link,
        content:[

            <SvgDiagram
     key={'hypergeometric'}
    layout='horizontal'
    data={distributionsDiagramsData['hypergeometric distribution']}
    />,
     <div key={'checklist-hypergeometric'} style={{backgroundColor:'#f2f2f2', textAlign:'center',padding:'30px',
    borderRadius:'30px',paddingBottom:'50px',display:'flex',alignItems:'flex-start',
    flexDirection:'column',margin:'0 auto',paddingLeft:'200px',fontWeight:'bold',border:'solid 1px #f2f2f2'}}>
   { processContent(sectionsContent.hypergeometric.checklist)}
    </div>,

     sectionsContent.general.how,
    // sectionsContent.hypergeometric.notation,
    // sectionsContent.hypergeometric.parameters,
    // sectionsContent.hypergeometric.pmf,
              <DiagramFrame
                key={'formula-sheet-hypergeometric-distribution-profile'}
                id="hypergeometric-distribution-profile"
                title="Hypergeometric Distribution at a Glance"
                source="/probability/distributions/discrete"
                related={false}
                layout="top"
              >
                <FormulaSheet data={hypergeometricProfileSheet} variant="grouped" />
              </DiagramFrame>,
              sectionsContent.hypergeometric.pitfall,
              sectionsContent.hypergeometric.after,
            ]
    },
    {
        id:'poisson',
        title:sectionsContent.poisson.title,
        link:sectionsContent.poisson.link,
        content:[
           <SvgDiagram
           
     key={'poisson'}
    layout='horizontal'
    data={distributionsDiagramsData['poisson distribution']}
    />,
      <div key={'checklist-poisson'} style={{backgroundColor:'#f2f2f2', textAlign:'center',padding:'30px',
    borderRadius:'30px',paddingBottom:'50px',display:'flex',alignItems:'flex-start',
    flexDirection:'column',margin:'0 auto',paddingLeft:'200px',fontWeight:'bold',border:'solid 1px #f2f2f2'}}>
   { processContent(sectionsContent.poisson.checklist)}
    </div>,

     sectionsContent.general.how,
    // sectionsContent.poisson.notation,
    // sectionsContent.poisson.parameters,
    // sectionsContent.poisson.pmf,
    
              // <div style={{margin:'auto',width:'100%',transform:'scale(0.85)'}} dangerouslySetInnerHTML={{ __html: distributionsDiagramsData["poisson distribution"].svg }} key="table" />,
              <DiagramFrame
                key={'formula-sheet-poisson-distribution-profile'}
                id="poisson-distribution-profile"
                title="Poisson Distribution at a Glance"
                source="/probability/distributions/discrete"
                related={false}
                layout="top"
              >
                <FormulaSheet data={poissonProfileSheet} variant="grouped" />
              </DiagramFrame>,
               sectionsContent.poisson.pitfall,
               sectionsContent.poisson.after,
            ]
    },

    {
        id:'decide',
        title:sectionsContent.decide.title,
        link:'',
        content:[
          sectionsContent.decide.content,
         
    <div  key={'decide'}  style={{width:'100%',marginBottom:'-50px'}}>
           <SvgDiagram
            scale={'0.95'}
    layout='vertical'
   
    data={distributionsDiagramsData['distribution desicion making flowchart']}
    />
    </div>,
     sectionsContent.decide.after,
      <DiagramFrame
        key={'feature-matrix-discrete-identifying-distribution-type-matrix'}
        id="discrete-identifying-distribution-type-matrix"
        title="Identifying the Distribution Type"
        source="/probability/distributions/discrete"
        related={false}
      >
        <FeatureMatrix data={fm_occurenceMatrix} />
      </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which probability distribution should I use?](!/probability/distributions/methods/which-distribution) →@`,
        ]
    },




     {
        id:'attributes',
        title:sectionsContent.attributes.title,
        link:'',
        content:[
          sectionsContent.attributes.content,
            <div key={'attributes'} style={{width:'1200px'}}>
           <GenericTable  tableData={discreteDistributionsAttributesData} theme='lightBlueCards'
          cellFontSize={'13px'}
          headerFontSize={'18px'}/>,
          </div>
        ]
    },
//      {
//     id: 'mode',
//     title: sectionsContent.mode.title,
//     link: '',
//     content: [
//       sectionsContent.mode.content,
//     ]
// },
// {
//     id: 'median',
//     title: sectionsContent.median.title,
//     link: '',
//     content: [
//       sectionsContent.median.content,
//     ]
// },
     {
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
          sectionsContent.properties.content,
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
            id="discrete-distribution-pitfalls"
            title="Common pitfalls with discrete distributions"
            source="/probability/distributions/discrete"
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
        title:`Discrete Distributions FAQ`,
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
    //     id:'shared',
    //     title:sectionsContent.shared.title,
    //     link:'',
    //     content:[
    //       sectionsContent.shared.content,
    //     ]
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },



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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Discrete Distributions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   />
   <LessonLinks url="/probability/distributions/discrete" />
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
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
