// Graph Studio — where the explorer's panel links really go
//
// The panels were written against a planned set of addresses (theory pages
// such as /functions/monotonicity and a separate calculator site). This
// table sends each planned address to the page that exists on the site, or
// to null when there is no such page yet; a link to null is not drawn.
// Addresses missing from the table are used as they are.
//
//   resolveSiteLink('/functions/even-odd')                        → '/functions/properties'
//   resolveSiteLink('https://calc.learnmathclass.com/root-finder') → '/functions/calculators/roots-of-a-function'
//   resolveSiteLink('https://calc.learnmathclass.com/bounds-calculator') → null

const CALC = 'https://calc.learnmathclass.com';

export const SITE_LINKS = {
  // theory pages
  '/functions/reading-formulas': '/functions/basics',
  '/functions/domain-range': '/functions/domain',
  '/functions/roots-factoring': '/functions/graphs',
  '/functions/sign-analysis': '/functions/analyzing',
  '/functions/graph-reading': '/functions/analyzing',
  '/functions/even-odd': '/functions/properties',
  '/functions/continuity': '/functions/properties',
  '/functions/asymptotes': '/functions/properties',
  '/functions/monotonicity': '/functions/properties',
  '/functions/concavity': '/functions/properties',
  '/functions/boundedness': '/functions/properties',
  '/functions/sup-inf-max-min': null,
  '/functions/inverse-functions': '/functions/inverse',
  '/functions/operations': '/functions/arithmetic',
  // calculus pages
  '/calculus/continuity': '/calculus/limits/continuity',
  '/calculus/critical-points': '/calculus/derivatives/graph-analysis',
  '/calculus/second-derivative': '/calculus/derivatives/higher-order',
  '/calculus/derivative': '/calculus/derivatives',
  '/calculus/power-rule': '/calculus/derivatives/rules',
  '/calculus/concavity-test': '/calculus/derivatives/graph-analysis',
  '/calculus/antiderivative': '/calculus/integrals/indefinite',
  '/calculus/definite-integral': '/calculus/integrals/definite',
  '/calculus/linearization': '/calculus/derivatives/differentials',
  // calculators that exist on the site
  [`${CALC}/root-finder`]: '/functions/calculators/roots-of-a-function',
  [`${CALC}/derivative-calculator`]: '/calculus/calculators/derivative-calculator',
  [`${CALC}/tangent-line-calculator`]: '/calculus/calculators/tangent-line-calculator',
  [`${CALC}/integral-calculator`]: '/calculus/calculators/definite-integral-calculator',
  [`${CALC}/domain-calculator`]: '/functions/calculators/domain-calculator',
  [`${CALC}/range-calculator`]: '/functions/calculators/range-calculator',
  [`${CALC}/symmetry-detector`]: '/functions/calculators/even-odd-function-calculator',
  [`${CALC}/asymptote-finder`]: '/functions/calculators/asymptote-calculator',
  [`${CALC}/inverse-calculator`]: '/functions/calculators/inverse-function-calculator',
  [`${CALC}/injectivity-tester`]: '/functions/calculators/inverse-function-calculator',
  [`${CALC}/transform-calculator`]: '/functions/calculators/function-transformation-calculator',
  [`${CALC}/composition-calculator`]: '/functions/calculators/composition-of-functions-calculator',
  [`${CALC}/continuity-checker`]: '/calculus/calculators/continuity-calculator',
  [`${CALC}/extrema-finder`]: '/calculus/calculators/critical-points-calculator',
  [`${CALC}/concavity-analyzer`]: '/calculus/calculators/inflection-point-calculator',
  [`${CALC}/inflection-finder`]: '/calculus/calculators/inflection-point-calculator',
  // calculators that do not exist yet
  [`${CALC}/sign-chart-solver`]: null,
  [`${CALC}/monotonicity-analyzer`]: null,
  [`${CALC}/bounds-calculator`]: null,
  [`${CALC}/second-derivative-calculator`]: null,
  [`${CALC}/antiderivative-calculator`]: null,
};

// The theory page for a family (/functions/cubic, /functions/rational, …)
// is the families page.
const FAMILY_PAGE = /^\/functions\/(linear|quadratic|cubic|quartic|polynomial|rational|radical|square-root|cube-root|exponential|logarithmic|trigonometric|absolute-value|step|constant|power|other|unknown|[a-z-]*-functions?)$/;

export function resolveSiteLink(href) {
  if (typeof href !== 'string') return href;
  if (Object.prototype.hasOwnProperty.call(SITE_LINKS, href)) return SITE_LINKS[href];
  if (href.startsWith(CALC)) return null;
  if (FAMILY_PAGE.test(href)) return '/functions/families';
  return href;
}
