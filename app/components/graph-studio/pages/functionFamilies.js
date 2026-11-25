// Graph Studio — where each family of functions is at home on the site
//
// The Graphing Calculator and the Function Explorer live in /functions and
// accept any function. Each family of functions is taught, and has its own
// tools and calculators, in another section: sin and cos in Trigonometry,
// quadratics and logarithms in Algebra. This file is the one list of those
// homes. The two all-in-one tools read it and, for the function that was
// typed, show the pages of its home section.
//
//   familyHome('Trigonometric')   →  { word, section, sectionHref, lesson, tools, calculators }
//   familyHome('Polynomial (deg 5)') → the polynomial entry
//   familyHome('General')         →  null
//
// The argument is the family name given by the engine (analyzeFunction().family
// or functionFamily(text)).
//
// To add a page: one line in the entry of its family. `lesson` is the theory
// page; it is kept here but not shown yet (lesson links come in a later stage).
// Sections with no functions of their own have no entry.

const T = '/trigonometry', A = '/algebra';

const equation = { href: `${A}/visual-tools/equation`, name: 'Equation Visual Explorer' };
const inequality = { href: `${A}/visual-tools/inequality`, name: 'Inequality Visual Explorer' };
const solve = (view, word) => ({ href: `${A}/calculators/equations/${view}`, name: `${word} equation solver` });
const compare = (view, word) => ({ href: `${A}/calculators/inequalities/${view}`, name: `${word} inequality solver` });

export const FAMILIES = [
  { id: 'trigonometric', match: ['Trigonometric'], word: 'a trigonometric function', section: 'Trigonometry', sectionHref: T,
    lesson: `${T}/functions`,
    tools: [
      { href: `${T}/visual-tools/functions-graphs`, name: 'Trigonometric functions graphs' },
      { href: `${T}/visual-tools/function-parameters`, name: 'Amplitude, period and shift' },
      { href: `${T}/visual-tools/functions-signs`, name: 'Signs by quadrant' },
      { href: `${T}/visual-tools/inverse-functions`, name: 'Inverse trigonometric functions' }
    ],
    calculators: [
      { href: `${T}/calculators/amplitude-period-phase-shift-calculator`, name: 'Amplitude, period and phase shift calculator' },
      { href: `${T}/calculators/trigonometric-functions-calculator`, name: 'Trigonometric functions calculator' },
      { href: `${T}/calculators/inverse-trig-calculator`, name: 'Inverse trig calculator' }
    ] },
  { id: 'linear', match: ['Linear'], word: 'a linear function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/equations`,
    tools: [equation, inequality],
    calculators: [solve('linear', 'Linear'), compare('linear', 'Linear')] },
  { id: 'quadratic', match: ['Quadratic'], word: 'a quadratic function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/polynomials`,
    tools: [{ href: `${A}/visual-tools/completing-square`, name: 'Completing the square' }, equation, inequality],
    calculators: [solve('quadratic', 'Quadratic'), compare('quadratic', 'Quadratic')] },
  { id: 'polynomial', match: ['Cubic', 'Polynomial'], word: 'a polynomial', section: 'Algebra', sectionHref: A,
    lesson: `${A}/polynomials`,
    tools: [equation, inequality],
    calculators: [solve('polynomial', 'Polynomial'), { href: `${A}/calculators/polynomial`, name: 'Polynomial calculator' }] },
  { id: 'rational', match: ['Rational'], word: 'a rational function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/equations`,
    tools: [equation, inequality],
    calculators: [solve('rational', 'Rational'), compare('rational', 'Rational')] },
  { id: 'radical', match: ['Radical'], word: 'a radical function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/roots`,
    tools: [equation, inequality],
    calculators: [solve('radical', 'Radical'), compare('radical', 'Radical')] },
  { id: 'exponential', match: ['Exponential'], word: 'an exponential function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/powers`,
    tools: [equation, inequality],
    calculators: [solve('exponential', 'Exponential'), compare('exponential', 'Exponential')] },
  { id: 'logarithmic', match: ['Logarithmic'], word: 'a logarithmic function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/logarithms`,
    tools: [equation, inequality],
    calculators: [solve('logarithmic', 'Logarithmic'), compare('logarithmic', 'Logarithmic')] },
  { id: 'absolute-value', match: ['Absolute value'], word: 'an absolute value function', section: 'Algebra', sectionHref: A,
    lesson: `${A}/absolute-value`,
    tools: [equation, inequality],
    calculators: [solve('absolute-value', 'Absolute value'), compare('absolute-value', 'Absolute value')] }
];

// The home of a family, by the name the engine gives it; null when it has none.
export function familyHome(family) {
  if (typeof family !== 'string') return null;
  return FAMILIES.find(f => f.match.some(m => family === m || family.startsWith(m + ' '))) || null;
}

// every page the table points to (for checks)
export function familyPages() {
  return [...new Set(FAMILIES.flatMap(f => [...f.tools, ...f.calculators]).map(t => t.href))];
}
