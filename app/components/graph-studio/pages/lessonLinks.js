// Graph Studio — which lesson pages go with which calculators and visual tools
//
// toolLinks.js ties a calculator to its visual tool. This file ties both to
// the lesson pages where the topic is taught, so that the three kinds of page
// form one network:
//
//   a lesson page          links to its calculators and visual tools (LessonLinks.jsx)
//   a calculator or tool   links back to its lessons (the "Read the theory" group of ToolLinks.jsx)
//
// One entry for each lesson page: its address, its name as a link text, the
// pages it goes with (addresses that appear in toolLinks.js), and `allInOne`:
// whether the Graphing Calculator and the Function Explorer are offered too
// (yes where the lesson is about functions of a real variable).
//
// To tie a lesson: one entry here and one <LessonLinks url="…" /> line on the page.

import { ALL_IN_ONE, PAIRS } from './toolLinks.js';

const F = '/functions', C = '/calculus', T = '/trigonometry', A = '/algebra', P = '/probability', Z = '/complex-numbers';
const fc = s => `${F}/calculators/${s}`, ft = s => `${F}/visual-tools/${s}`;
const cc = s => `${C}/calculators/${s}`, ct = s => `${C}/visual-tools/${s}`;
const tc = s => `${T}/calculators/${s}`, tt = s => `${T}/visual-tools/${s}`;
const eq = s => `${A}/calculators/equations/${s}`, iq = s => `${A}/calculators/inequalities/${s}`, at = s => `${A}/visual-tools/${s}`;
const pc = s => `${P}/calculators/${s}`, pt = s => `${P}/visual-tools/${s}`;
const zc = s => `${Z}/calculators/${s}`, zt = s => `${Z}/visual-tools/${s}`;

const LIMIT = [cc('limit-calculator'), ct('limit')];
const DERIVATIVE = [cc('derivative-calculator'), ct('derivative')];
const INTEGRAL = [cc('definite-integral-calculator'), ct('riemann-sum'), ct('fundamental-theorem')];
const DISCRETE = [pc('discrete-distributions'), pt('probability-function/discrete'), pt('cdf/discrete')];
const CONTINUOUS = [pc('continuous-distributions'), pt('probability-function/continuous'), pt('cdf/continuous')];

export const LESSONS = [
  // ---------- functions ----------
  { href: `${F}/domain`, name: 'Domain of a function', allInOne: true, pages: [fc('domain-calculator'), ft('domain')] },
  { href: `${F}/range`, name: 'Range of a function', allInOne: true, pages: [fc('range-calculator'), ft('range'), fc('bounded-function-calculator')] },
  { href: `${F}/inverse`, name: 'Inverse functions', allInOne: true, pages: [fc('inverse-function-calculator'), ft('inverse-function')] },
  { href: `${F}/composition`, name: 'Composition of functions', allInOne: true, pages: [fc('composition-of-functions-calculator'), ft('composition')] },
  { href: `${F}/piecewise`, name: 'Piecewise functions', allInOne: true, pages: [fc('piecewise-function-calculator'), ft('piecewise')] },
  { href: `${F}/transformations`, name: 'Transformations of functions', allInOne: true, pages: [fc('function-transformation-calculator'), ft('transformations'), ft('reflections')] },
  { href: `${F}/properties`, name: 'Properties of functions', allInOne: true, pages: [fc('even-odd-function-calculator'), ft('symmetry'), fc('roots-of-a-function'), fc('bounded-function-calculator'), fc('positive-negative-intervals-calculator')] },
  { href: `${F}/graphs`, name: 'Graphs of functions', allInOne: true, pages: [fc('asymptote-calculator'), ft('asymptotes'), fc('roots-of-a-function')] },
  { href: `${F}/analyzing`, name: 'Analyzing functions', allInOne: true, pages: [fc('roots-of-a-function'), fc('asymptote-calculator'), cc('critical-points-calculator')] },
  { href: `${F}/basics`, name: 'Functions: the basics', allInOne: true, pages: [fc('domain-calculator'), fc('range-calculator')] },
  { href: `${F}/families`, name: 'Families of functions', allInOne: true, pages: [] },
  { href: `${F}/arithmetic`, name: 'Arithmetic of functions', allInOne: true, pages: [fc('composition-of-functions-calculator')] },

  // ---------- calculus ----------
  { href: `${C}/limits`, name: 'Limits', allInOne: true, pages: [...LIMIT, cc('continuity-calculator')] },
  { href: `${C}/limits/one-sided`, name: 'One-sided limits', allInOne: true, pages: LIMIT },
  { href: `${C}/limits/two-sided`, name: 'Two-sided limits', allInOne: true, pages: LIMIT },
  { href: `${C}/limits/evaluating`, name: 'Evaluating limits', allInOne: true, pages: LIMIT },
  { href: `${C}/limits/rules`, name: 'Limit rules', allInOne: true, pages: LIMIT },
  { href: `${C}/limits/special`, name: 'Special limits', allInOne: true, pages: LIMIT },
  { href: `${C}/limits/infinity`, name: 'Limits at infinity', allInOne: true, pages: [...LIMIT, fc('asymptote-calculator'), ft('asymptotes')] },
  { href: `${C}/limits/continuity`, name: 'Continuity', allInOne: true, pages: [cc('continuity-calculator'), ct('continuity'), fc('piecewise-function-calculator')] },
  { href: `${C}/derivatives`, name: 'Derivatives', allInOne: true, pages: [...DERIVATIVE, cc('tangent-line-calculator'), cc('average-rate-of-change-calculator')] },
  { href: `${C}/derivatives/function`, name: 'The derivative as a function', allInOne: true, pages: [...DERIVATIVE, cc('average-rate-of-change-calculator'), ct('average-rate-of-change')] },
  { href: `${C}/derivatives/rules`, name: 'Derivative rules', allInOne: true, pages: DERIVATIVE },
  { href: `${C}/derivatives/common`, name: 'Common derivatives', allInOne: true, pages: DERIVATIVE },
  { href: `${C}/derivatives/special`, name: 'Special derivatives', allInOne: true, pages: DERIVATIVE },
  { href: `${C}/derivatives/differentiability`, name: 'Differentiability', allInOne: true, pages: [...DERIVATIVE, cc('continuity-calculator'), cc('tangent-line-calculator')] },
  { href: `${C}/derivatives/differentials`, name: 'Differentials', allInOne: true, pages: [cc('tangent-line-calculator'), ct('tangent-line')] },
  { href: `${C}/derivatives/higher-order`, name: 'Higher-order derivatives', allInOne: true, pages: [cc('second-derivative-calculator'), cc('inflection-point-calculator'), ct('inflection-points'), cc('derivative-calculator')] },
  { href: `${C}/derivatives/graph-analysis`, name: 'Graph analysis with derivatives', allInOne: true, pages: [cc('increasing-decreasing-intervals-calculator'), cc('critical-points-calculator'), ct('optimization'), cc('inflection-point-calculator'), ct('inflection-points'), cc('mean-value-theorem-calculator')] },
  { href: `${C}/integrals`, name: 'Integrals', allInOne: true, pages: [...INTEGRAL, cc('antiderivative-calculator'), cc('area-between-curves-calculator'), ct('area-between-curves')] },
  { href: `${C}/integrals/definite`, name: 'Definite integrals', allInOne: true, pages: [...INTEGRAL, cc('area-between-curves-calculator'), ct('area-between-curves')] },
  { href: `${C}/integrals/evaluating`, name: 'Evaluating integrals', allInOne: true, pages: INTEGRAL },
  { href: `${C}/integrals/indefinite`, name: 'Indefinite integrals', allInOne: true, pages: [cc('antiderivative-calculator'), ct('fundamental-theorem')] },

  // ---------- trigonometry ----------
  { href: `${T}/functions`, name: 'Trigonometric functions', allInOne: true, pages: [tc('trigonometric-functions-calculator'), tt('functions-signs'), tt('functions-graphs')] },
  { href: `${T}/unit-circle`, name: 'The unit circle', allInOne: false, pages: [tc('trigonometric-functions-calculator'), tt('functions-signs'), tc('reference-angle-calculator'), tt('angle-explorer')] },
  { href: `${T}/degrees-radians`, name: 'Degrees and radians', allInOne: false, pages: [tc('arc-length-sector-area-calculator'), tt('arc-sector'), tc('reference-angle-calculator'), tc('complementary-supplementary-angle-calculator')] },
  { href: `${T}/identities`, name: 'Trigonometric identities', allInOne: false, pages: [tc('trig-identities-calculator'), tc('double-angle-calculator'), tc('half-angle-calculator'), tc('triple-angle-calculator'), tt('pythagorean-identities'), tt('double-angle-identities')] },
  { href: `${T}/sines-cosines-law`, name: 'Law of sines and cosines', allInOne: false, pages: [tc('triangle-calculator'), tt('triangle-explorer')] },
  { href: `${T}/right-triangle`, name: 'The right triangle', allInOne: false, pages: [tc('triangle-calculator'), tt('triangle-explorer'), tc('complementary-supplementary-angle-calculator')] },
  { href: `${T}/graphs`, name: 'Graphs of trigonometric functions', allInOne: true, pages: [tc('amplitude-period-phase-shift-calculator'), tt('function-parameters'), tt('functions-graphs')] },
  { href: `${T}/inverse-functions`, name: 'Inverse trigonometric functions', allInOne: true, pages: [tc('inverse-trig-calculator'), tt('inverse-functions')] },
  { href: `${T}/properties`, name: 'Properties of trigonometric functions', allInOne: true, pages: [tc('amplitude-period-phase-shift-calculator'), tc('trigonometric-functions-calculator')] },

  // ---------- algebra ----------
  { href: `${A}/equations`, name: 'Equations', allInOne: true, pages: [at('equation'), eq('linear'), eq('quadratic'), eq('polynomial'), eq('rational')] },
  { href: `${A}/equations/linear`, name: 'Linear equations', allInOne: true, pages: [eq('linear'), at('equation')] },
  { href: `${A}/equations/quadratic`, name: 'Quadratic equations', allInOne: true, pages: [eq('quadratic'), at('equation'), at('completing-square')] },
  { href: `${A}/equations/polynomial`, name: 'Polynomial equations', allInOne: true, pages: [eq('polynomial'), at('equation'), fc('roots-of-a-function')] },
  { href: `${A}/equations/rational`, name: 'Rational equations', allInOne: true, pages: [eq('rational'), at('equation')] },
  { href: `${A}/equations/absolute-value`, name: 'Absolute value equations', allInOne: true, pages: [eq('absolute-value'), at('equation')] },
  { href: `${A}/inequalities`, name: 'Inequalities', allInOne: true, pages: [at('inequality'), iq('linear'), iq('quadratic'), iq('rational'), fc('positive-negative-intervals-calculator')] },
  { href: `${A}/inequalities/linear`, name: 'Linear inequalities', allInOne: true, pages: [iq('linear'), at('inequality')] },
  { href: `${A}/inequalities/quadratic`, name: 'Quadratic inequalities', allInOne: true, pages: [iq('quadratic'), at('inequality')] },
  { href: `${A}/inequalities/rational`, name: 'Rational inequalities', allInOne: true, pages: [iq('rational'), at('inequality')] },
  { href: `${A}/inequalities/absolute-value`, name: 'Absolute value inequalities', allInOne: true, pages: [iq('absolute-value'), at('inequality')] },
  { href: `${A}/absolute-value`, name: 'Absolute value', allInOne: true, pages: [eq('absolute-value'), iq('absolute-value')] },
  { href: `${A}/logarithms/equations`, name: 'Logarithmic equations', allInOne: true, pages: [eq('logarithmic'), at('equation')] },
  { href: `${A}/logarithms/inequalities`, name: 'Logarithmic inequalities', allInOne: true, pages: [iq('logarithmic'), at('inequality')] },
  { href: `${A}/logarithms/graphs`, name: 'Graphs of logarithms', allInOne: true, pages: [fc('domain-calculator'), fc('asymptote-calculator')] },
  { href: `${A}/powers/exponential-equations`, name: 'Exponential equations', allInOne: true, pages: [eq('exponential'), at('equation')] },
  { href: `${A}/powers/exponential-inequalities`, name: 'Exponential inequalities', allInOne: true, pages: [iq('exponential'), at('inequality')] },
  { href: `${A}/powers/exponential-functions`, name: 'Exponential functions', allInOne: true, pages: [fc('asymptote-calculator'), fc('range-calculator')] },
  { href: `${A}/roots/equations`, name: 'Radical equations', allInOne: true, pages: [eq('radical'), at('equation')] },
  { href: `${A}/roots/functions`, name: 'Root functions', allInOne: true, pages: [fc('domain-calculator'), fc('range-calculator')] },
  { href: `${A}/polynomials`, name: 'Polynomials', allInOne: true, pages: [`${A}/calculators/polynomial`, at('polynomial-multiplication'), eq('polynomial')] },
  { href: `${A}/polynomials/operations`, name: 'Operations with polynomials', allInOne: false, pages: [`${A}/calculators/polynomial`, at('polynomial-multiplication')] },
  { href: `${A}/polynomials/roots`, name: 'Roots of polynomials', allInOne: true, pages: [eq('polynomial'), fc('roots-of-a-function'), at('equation')] },
  { href: `${A}/polynomials/graphing`, name: 'Graphing polynomials', allInOne: true, pages: [fc('roots-of-a-function'), cc('critical-points-calculator')] },

  // ---------- probability ----------
  { href: `${P}/distributions`, name: 'Probability distributions', allInOne: false, pages: [pc('discrete-distributions'), pc('continuous-distributions')] },
  { href: `${P}/distributions/discrete`, name: 'Discrete distributions', allInOne: false, pages: DISCRETE },
  { href: `${P}/distributions/continuous`, name: 'Continuous distributions', allInOne: false, pages: CONTINUOUS },
  { href: `${P}/probability-function`, name: 'Probability functions', allInOne: false, pages: [pt('probability-function/discrete'), pt('probability-function/continuous'), pc('discrete-distributions'), pc('continuous-distributions')] },
  { href: `${P}/probability-function/pmf`, name: 'Probability mass function', allInOne: false, pages: [pc('discrete-distributions'), pt('probability-function/discrete')] },
  { href: `${P}/probability-function/pdf`, name: 'Probability density function', allInOne: true, pages: [pc('continuous-distributions'), pt('probability-function/continuous')] },
  { href: `${P}/cdf`, name: 'Cumulative distribution function', allInOne: false, pages: [pt('cdf/discrete'), pt('cdf/continuous'), pc('discrete-distributions'), pc('continuous-distributions')] },

  { href: `${P}/variance`, name: 'Variance', allInOne: false, pages: [pc('variance-calculator'), pt('variance'), pc('chebyshev-markov-inequality-calculator')] },
  { href: `${P}/expected-value`, name: 'Expected value', allInOne: false, pages: [pc('expected-value'), pt('expected-value/discrete'), pt('expected-value/weighted'), pc('variance-calculator')] },
  { href: `${P}/inequalities`, name: 'Probability inequalities', allInOne: false, pages: [pc('chebyshev-markov-inequality-calculator'), pt('inequalities/markov'), pt('inequalities/chebyshev')] },
  { href: `${P}/inequalities/markov`, name: "Markov's inequality", allInOne: false, pages: [pc('chebyshev-markov-inequality-calculator'), pt('inequalities/markov')] },
  { href: `${P}/inequalities/chebyshev`, name: "Chebyshev's inequality", allInOne: false, pages: [pc('chebyshev-markov-inequality-calculator'), pt('inequalities/chebyshev'), pc('variance-calculator')] },
  { href: `${P}/conditional-probability`, name: 'Conditional probability', allInOne: false, pages: [pc('conditional-probability'), pt('conditional-probability/tree-diagram'), pt('conditional-probability/venn-diagram'), pt('conditional-probability/contingency-table')] },
  { href: `${P}/joint-probability`, name: 'Joint probability', allInOne: false, pages: [pc('joint-probability'), pt('contingency-tables')] },
  { href: `${P}/total-probability`, name: 'Law of total probability', allInOne: false, pages: [pc('bayes-calculator'), pt('total-probability')] },
  { href: `${P}/bayes-theorem`, name: "Bayes' theorem", allInOne: false, pages: [pc('bayes-calculator'), pt('total-probability'), pc('conditional-probability')] },
  { href: `${P}/models/coin-toss`, name: 'Coin toss model', allInOne: false, pages: [pc('basic'), pt('coin-toss')] },
  { href: `${P}/models/dice-roll`, name: 'Dice roll model', allInOne: false, pages: [pc('basic'), pt('dice-roll')] },
  { href: `${P}/events`, name: 'Events', allInOne: false, pages: [pc('two-events'), pc('three-events'), pt('venn-diagrams/two-sets'), pt('venn-diagrams/three-sets')] },

  // ---------- complex numbers ----------
  { href: `${Z}/operations`, name: 'Operations with complex numbers', allInOne: false, pages: [zc('adding-subtracting-complex-numbers-calculator'), zc('multiplying-complex-numbers-calculator'), zc('dividing-complex-numbers-calculator'), zt('addition-subtraction'), zt('multiplication'), zt('division')] },
  { href: `${Z}/complex-conjugate`, name: 'The complex conjugate', allInOne: false, pages: [zc('complex-conjugate-calculator'), zt('complex-conjugate'), zc('dividing-complex-numbers-calculator')] },
  { href: `${Z}/absolute-value`, name: 'Absolute value of a complex number', allInOne: false, pages: [zc('complex-conjugate-calculator'), zt('complex-conjugate'), zc('distance-between-complex-numbers-calculator'), zt('distance-midpoint')] },
  { href: `${Z}/geometric-representation`, name: 'Geometric representation', allInOne: false, pages: [zt('complex-explorer'), zc('polar-form-calculator'), zc('distance-between-complex-numbers-calculator'), zt('distance-midpoint')] },
  { href: `${Z}/algebraic-form`, name: 'Algebraic form', allInOne: false, pages: [zt('complex-explorer'), zc('adding-subtracting-complex-numbers-calculator'), zc('polar-form-calculator')] },
  { href: `${Z}/trigonometric-form`, name: 'Trigonometric form', allInOne: false, pages: [zc('polar-form-calculator'), zt('polar-rectangular'), zc('multiplying-complex-numbers-calculator')] },
  { href: `${Z}/exponential-form`, name: 'Exponential form', allInOne: false, pages: [zc('eulers-formula-calculator'), zt('euler-formula'), zc('polar-form-calculator')] },
  { href: `${Z}/demoivre-theorem`, name: "De Moivre's theorem", allInOne: false, pages: [zc('de-moivres-theorem-calculator'), zt('demoivre-visualizer')] },
  { href: `${Z}/imaginary-numbers`, name: 'Imaginary numbers', allInOne: false, pages: [zc('powers-of-i-calculator'), zt('i-powers')] },
  { href: `${Z}/multiplicative-inverse`, name: 'Multiplicative inverse', allInOne: false, pages: [zc('dividing-complex-numbers-calculator'), zt('division'), zc('complex-conjugate-calculator')] },
  { href: `${Z}/additive-inverse`, name: 'Additive inverse', allInOne: false, pages: [zc('adding-subtracting-complex-numbers-calculator'), zt('addition-subtraction')] }
];

const clean = url => String(url || '').replace(/[#?].*$/, '').replace(/\/$/, '');
const CALCULATORS = new Map(PAIRS.flatMap(p => p.calculators).map(t => [t.href, t]));
const TOOLS = new Map(PAIRS.flatMap(p => p.tools).map(t => [t.href, t]));

// What the lesson page at `url` links to: { lesson, calculators, tools, allInOne } (null when the page is not in the table)
export function lessonLinksFor(url) {
  const lesson = LESSONS.find(l => l.href === clean(url));
  if (!lesson) return null;
  return {
    lesson,
    calculators: lesson.pages.filter(h => CALCULATORS.has(h)).map(h => CALCULATORS.get(h)),
    tools: lesson.pages.filter(h => TOOLS.has(h) && !CALCULATORS.has(h)).map(h => TOOLS.get(h)),
    allInOne: lesson.allInOne ? ALL_IN_ONE : []
  };
}

// The lessons of a calculator or visual tool page; for an all-in-one tool there are too many to list, so none
export function lessonsOf(url) {
  const here = clean(url);
  if (ALL_IN_ONE.some(t => t.href === here)) return [];
  return LESSONS.filter(l => l.pages.includes(here)).map(l => ({ href: l.href, name: l.name }));
}

// addresses in the table that toolLinks.js does not know (for checks: should be empty)
export function unknownLessonPages() {
  return [...new Set(LESSONS.flatMap(l => l.pages))].filter(h => !CALCULATORS.has(h) && !TOOLS.has(h));
}
