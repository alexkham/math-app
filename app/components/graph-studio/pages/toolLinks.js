// Graph Studio — which tool pages belong together
//
// The service is built in pairs: a visual tool shows one topic on prepared
// examples, and a calculator answers the same question for whatever the
// visitor types. On top of the pairs sit the all-in-one tools, which do
// everything together. This file is the one list of those ties; the link
// block on each page (ToolLinks.jsx) is drawn from it, so that
//
//   an all-in-one tool   links to every calculator and every visual tool
//   a calculator         links to its visual tool(s) and to the all-in-one tools
//   a visual tool        links to its calculator(s) and to the all-in-one tools
//
// To add a pair: one entry in PAIRS. Nothing else has to be edited.

export const ALL_IN_ONE = [
  { href: '/functions/calculators/graphing-calculator', name: 'Graphing Calculator', note: 'Draw any functions, equations and inequalities on one graph.' },
  { href: '/functions/visual-tools/function-explorer', name: 'Function Explorer', note: 'Every property of one function, worked out together.' }
];

const F = '/functions', C = '/calculus', T = '/trigonometry', A = '/algebra', P = '/probability', Z = '/complex-numbers';

// the probability distribution explorers: one page for each distribution
const explorer = (view, name) => ({ href: `${P}/visual-tools/distributions/${view}`, name: `${name} Distribution Explorer` });

// the algebra equation and inequality calculators: one page for each kind
const cap = v => v.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
const EQUATIONS = ['linear', 'quadratic', 'polynomial', 'rational', 'radical', 'exponential', 'logarithmic', 'absolute-value', 'literal']
  .map(v => ({ href: `${A}/calculators/equations/${v}`, name: `${cap(v)} Equation Solver` }));
const INEQUALITIES = ['linear', 'quadratic', 'rational', 'radical', 'exponential', 'logarithmic', 'absolute-value']
  .map(v => ({ href: `${A}/calculators/inequalities/${v}`, name: `${cap(v)} Inequality Solver` }));

export const PAIRS = [
  { topic: 'Domain',
    calculators: [{ href: `${F}/calculators/domain-calculator`, name: 'Domain Calculator' }],
    tools: [{ href: `${F}/visual-tools/domain`, name: 'Domain of a Function' }] },
  { topic: 'Range',
    calculators: [{ href: `${F}/calculators/range-calculator`, name: 'Range Calculator' }],
    tools: [{ href: `${F}/visual-tools/range`, name: 'Range of a Function' }] },
  { topic: 'Asymptotes',
    calculators: [{ href: `${F}/calculators/asymptote-calculator`, name: 'Asymptote Calculator' }],
    tools: [{ href: `${F}/visual-tools/asymptotes`, name: 'Asymptotes' }] },
  { topic: 'Even and odd functions',
    calculators: [{ href: `${F}/calculators/even-odd-function-calculator`, name: 'Even or Odd Function Calculator' }],
    tools: [{ href: `${F}/visual-tools/symmetry`, name: 'Function Symmetry' }] },
  { topic: 'Roots',
    calculators: [{ href: `${F}/calculators/roots-of-a-function`, name: 'Roots of a Function Calculator' }],
    tools: [{ href: `${A}/visual-tools/equation`, name: 'Equation Visual Explorer' }] },
  { topic: 'Equations',
    calculators: EQUATIONS,
    tools: [{ href: `${A}/visual-tools/equation`, name: 'Equation Visual Explorer' }] },
  { topic: 'Inequalities',
    calculators: INEQUALITIES,
    tools: [{ href: `${A}/visual-tools/inequality`, name: 'Inequality Visual Explorer' }] },
  { topic: 'Completing the square',
    calculators: [{ href: `${A}/calculators/equations/quadratic`, name: 'Quadratic Equation Solver' }],
    tools: [{ href: `${A}/visual-tools/completing-square`, name: 'Completing the Square' }] },
  { topic: 'Polynomials',
    calculators: [{ href: `${A}/calculators/polynomial`, name: 'Polynomial Calculator' }],
    tools: [{ href: `${A}/visual-tools/polynomial-multiplication`, name: 'Polynomial Multiplication' }] },
  { topic: 'Transformations',
    calculators: [{ href: `${F}/calculators/function-transformation-calculator`, name: 'Function Transformation Calculator' }],
    tools: [{ href: `${F}/visual-tools/transformations`, name: 'Transformations of Functions' },
            { href: `${F}/visual-tools/reflections`, name: 'Function Reflections' }] },
  { topic: 'Inverse function',
    calculators: [{ href: `${F}/calculators/inverse-function-calculator`, name: 'Inverse Function Calculator' }],
    tools: [{ href: `${F}/visual-tools/inverse-function`, name: 'Inverse Functions' }] },
  { topic: 'Composition',
    calculators: [{ href: `${F}/calculators/composition-of-functions-calculator`, name: 'Composition of Functions Calculator' }],
    tools: [{ href: `${F}/visual-tools/composition`, name: 'Function Composition' }] },
  { topic: 'Piecewise functions',
    calculators: [{ href: `${F}/calculators/piecewise-function-calculator`, name: 'Piecewise Function Calculator' }],
    tools: [{ href: `${F}/visual-tools/piecewise`, name: 'Piecewise Functions' }] },
  { topic: 'Graphs of trigonometric functions',
    calculators: [{ href: `${F}/calculators/graphing-calculator`, name: 'Graphing Calculator' }],
    tools: [{ href: `${T}/visual-tools/functions-graphs`, name: 'Trigonometric Functions Graphs' }] },
  { topic: 'Amplitude, period and phase shift',
    calculators: [{ href: `${T}/calculators/amplitude-period-phase-shift-calculator`, name: 'Amplitude, Period and Phase Shift Calculator' }],
    tools: [{ href: `${T}/visual-tools/function-parameters`, name: 'Trigonometric Function Parameters' }] },
  { topic: 'Trigonometric functions of an angle',
    calculators: [{ href: `${T}/calculators/trigonometric-functions-calculator`, name: 'Trigonometric Functions Calculator' }],
    tools: [{ href: `${T}/visual-tools/functions-signs`, name: 'Signs by Quadrant' }] },
  { topic: 'Inverse trigonometric functions',
    calculators: [{ href: `${T}/calculators/inverse-trig-calculator`, name: 'Inverse Trig Calculator' }],
    tools: [{ href: `${T}/visual-tools/inverse-functions`, name: 'Inverse Trigonometric Functions' }] },
  { topic: 'Discrete probability distributions',
    calculators: [{ href: `${P}/calculators/discrete-distributions`, name: 'Discrete Distributions Calculator' }],
    tools: [{ href: `${P}/visual-tools/probability-function/discrete`, name: 'Probability Mass Function (PMF)' },
            { href: `${P}/visual-tools/cdf/discrete`, name: 'Discrete CDF' },
            explorer('binomial', 'Binomial'), explorer('geometric', 'Geometric'), explorer('negative-binomial', 'Negative Binomial'),
            explorer('poisson', 'Poisson'), explorer('hypergeometric', 'Hypergeometric'), explorer('uniform-discrete', 'Discrete Uniform')] },
  { topic: 'Continuous probability distributions',
    calculators: [{ href: `${P}/calculators/continuous-distributions`, name: 'Continuous Distributions Calculator' }],
    tools: [{ href: `${P}/visual-tools/probability-function/continuous`, name: 'Probability Density Function (PDF)' },
            { href: `${P}/visual-tools/cdf/continuous`, name: 'Continuous CDF' },
            explorer('normal', 'Normal'), explorer('exponential', 'Exponential'), explorer('uniform-continuous', 'Continuous Uniform')] },
  { topic: 'Polar form of a complex number',
    calculators: [{ href: `${Z}/calculators/polar-form-calculator`, name: 'Polar Form Calculator' }],
    tools: [{ href: `${Z}/visual-tools/polar-rectangular`, name: 'Polar-Rectangular Converter' },
            { href: `${Z}/visual-tools/complex-explorer`, name: 'Complex Number Explorer' }] },
  { topic: 'Adding and subtracting complex numbers',
    calculators: [{ href: `${Z}/calculators/adding-subtracting-complex-numbers-calculator`, name: 'Adding and Subtracting Complex Numbers Calculator' }],
    tools: [{ href: `${Z}/visual-tools/addition-subtraction`, name: 'Complex Addition and Subtraction' }] },
  { topic: 'Multiplying complex numbers',
    calculators: [{ href: `${Z}/calculators/multiplying-complex-numbers-calculator`, name: 'Multiplying Complex Numbers Calculator' }],
    tools: [{ href: `${Z}/visual-tools/multiplication`, name: 'Complex Multiplication' }] },
  { topic: 'Dividing complex numbers',
    calculators: [{ href: `${Z}/calculators/dividing-complex-numbers-calculator`, name: 'Dividing Complex Numbers Calculator' }],
    tools: [{ href: `${Z}/visual-tools/division`, name: 'Complex Division' }] },
  { topic: 'Conjugate and modulus',
    calculators: [{ href: `${Z}/calculators/complex-conjugate-calculator`, name: 'Complex Conjugate Calculator' }],
    tools: [{ href: `${Z}/visual-tools/complex-conjugate`, name: 'Complex Conjugate and Modulus' }] },
  { topic: 'Distance and midpoint of complex numbers',
    calculators: [{ href: `${Z}/calculators/distance-between-complex-numbers-calculator`, name: 'Distance Between Complex Numbers Calculator' }],
    tools: [{ href: `${Z}/visual-tools/distance-midpoint`, name: 'Complex Distance and Midpoint' }] },
  { topic: "De Moivre's theorem",
    calculators: [{ href: `${Z}/calculators/de-moivres-theorem-calculator`, name: "De Moivre's Theorem Calculator" }],
    tools: [{ href: `${Z}/visual-tools/demoivre-visualizer`, name: "De Moivre's Theorem Visualizer" }] },
  { topic: 'Powers of i',
    calculators: [{ href: `${Z}/calculators/powers-of-i-calculator`, name: 'Powers of i Calculator' }],
    tools: [{ href: `${Z}/visual-tools/i-powers`, name: 'Powers of i' }] },
  { topic: "Euler's formula",
    calculators: [{ href: `${Z}/calculators/eulers-formula-calculator`, name: "Euler's Formula Calculator" }],
    tools: [{ href: `${Z}/visual-tools/euler-formula`, name: "Euler's Formula Explorer" }] },
  { topic: 'Limits',
    calculators: [{ href: `${C}/calculators/limit-calculator`, name: 'Limit Calculator' }],
    tools: [{ href: `${C}/visual-tools/limit`, name: 'Limit Explorer' }] },
  { topic: 'Continuity',
    calculators: [{ href: `${C}/calculators/continuity-calculator`, name: 'Continuity Calculator' }],
    tools: [{ href: `${C}/visual-tools/continuity`, name: 'Continuity Checker' }] },
  { topic: 'Average rate of change',
    calculators: [{ href: `${C}/calculators/average-rate-of-change-calculator`, name: 'Average Rate of Change Calculator' }],
    tools: [{ href: `${C}/visual-tools/average-rate-of-change`, name: 'Average Rate of Change' }] },
  { topic: 'Tangent line',
    calculators: [{ href: `${C}/calculators/tangent-line-calculator`, name: 'Tangent Line Calculator' }],
    tools: [{ href: `${F}/visual-tools/tangent-line`, name: 'Tangent Line (Functions)' },
            { href: `${C}/visual-tools/tangent-line`, name: 'Tangent Line (Calculus)' }] },
  { topic: 'Derivative',
    calculators: [{ href: `${C}/calculators/derivative-calculator`, name: 'Derivative Calculator' }],
    tools: [{ href: `${C}/visual-tools/derivative`, name: 'Derivative' }] },
  { topic: 'Mean Value Theorem',
    calculators: [{ href: `${C}/calculators/mean-value-theorem-calculator`, name: 'Mean Value Theorem Calculator' }],
    tools: [{ href: `${C}/visual-tools/mean-value-theorem`, name: 'Mean Value Theorem' }] },
  { topic: 'Critical points',
    calculators: [{ href: `${C}/calculators/critical-points-calculator`, name: 'Critical Points Calculator' }],
    tools: [{ href: `${C}/visual-tools/optimization`, name: 'Optimization' }] },
  { topic: 'Inflection points and concavity',
    calculators: [{ href: `${C}/calculators/inflection-point-calculator`, name: 'Inflection Point Calculator' }],
    tools: [{ href: `${C}/visual-tools/inflection-points`, name: 'Inflection Points and Concavity' }] },
  { topic: "Newton's method",
    calculators: [{ href: `${C}/calculators/newtons-method-calculator`, name: "Newton's Method Calculator" }],
    tools: [{ href: `${C}/visual-tools/newtons-method`, name: "Newton's Method" }] },
  { topic: 'Definite integral',
    calculators: [{ href: `${C}/calculators/definite-integral-calculator`, name: 'Definite Integral Calculator' }],
    tools: [{ href: `${C}/visual-tools/riemann-sum`, name: 'Riemann Sum' },
            { href: `${C}/visual-tools/fundamental-theorem`, name: 'Fundamental Theorem of Calculus' }] },
  { topic: 'Area between curves',
    calculators: [{ href: `${C}/calculators/area-between-curves-calculator`, name: 'Area Between Curves Calculator' }],
    tools: [] }
];

const clean = url => String(url || '').replace(/[#?].*$/, '').replace(/\/$/, '');

// What the page at `url` links to:
//   { role: 'all-in-one' | 'calculator' | 'tool' | null, topic, partners, allInOne, calculators, tools }
// partners — the other side of the pair(s) this page is in;
// calculators / tools — the full lists (drawn on the all-in-one pages only).
export function linksFor(url) {
  const here = clean(url);
  const allInOne = ALL_IN_ONE.filter(t => t.href !== here);
  const mother = t => ALL_IN_ONE.some(a => a.href === t.href);
  // (an all-in-one tool can itself be the calculator of a pair: it is never listed twice, nor to itself)
  const every = side => PAIRS.flatMap(p => p[side]).filter((t, i, list) => !mother(t) && list.findIndex(o => o.href === t.href) === i);
  if (ALL_IN_ONE.some(t => t.href === here)) {
    return { role: 'all-in-one', topic: null, partners: [], allInOne, calculators: every('calculators'), tools: every('tools') };
  }
  const asCalculator = PAIRS.filter(p => p.calculators.some(t => t.href === here));
  if (asCalculator.length) {
    const once = (t, i, list) => list.findIndex(o => o.href === t.href) === i;
    return { role: 'calculator', topic: asCalculator[0].topic, partners: asCalculator.flatMap(p => p.tools).filter(once), allInOne, calculators: [], tools: [] };
  }
  const asTool = PAIRS.filter(p => p.tools.some(t => t.href === here));
  if (asTool.length) {
    const partners = asTool.flatMap(p => p.calculators).filter((t, i, list) => list.findIndex(o => o.href === t.href) === i);
    return { role: 'tool', topic: asTool[0].topic, partners, allInOne: allInOne.filter(a => !partners.some(t => t.href === a.href)), calculators: [], tools: [] };
  }
  return { role: null, topic: null, partners: [], allInOne: [], calculators: [], tools: [] };
}
