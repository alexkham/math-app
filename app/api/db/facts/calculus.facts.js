// calculus.facts.js
// Facts for /calculus/facts. One list: facts written here and facts placed on lesson pages.
// Field reference: app/api/db/facts/linear-algebra.facts.js

const calculusFacts = {
  subject: "Calculus",
  hubPath: '/calculus/facts',

  // Optional labels and order. Groups and categories used by facts but not listed here
  // are added by FactsHub with labels made from their ids.
  groups: [],
  categories: [],
  bridges: {},

  facts: [

    // ─── From lesson pages (scripts/facts-from-pages.mjs) ───
    {
      id: "linear-differential-exact",
      name: "For a line, the differential is exact",
      group: "derivatives",
      category: "derivatives/differentials",
      bridges: [],
      surprise: "The differential is called an approximation, so one expects some error.",
      explanation: "The differential is called an approximation, so one expects some error. The differential follows the tangent line, and the tangent line of a line is the line itself. So $\\Delta y = m\\,dx = dy$ for every step.",
      summary: "For $mx + b$, $dy = \\Delta y$.",
      builtOn: [{"label":"Differential","url":"/calculus/definitions#differential"}],
      similar: [],
      lesson: {"url":"/calculus/derivatives/differentials#linear-differential-exact","label":"Derivatives › Differentials"},
    },
    {
      id: "vertical-shift-same-derivative",
      name: "Shifting a graph up does not change its derivative",
      group: "derivatives",
      category: "derivatives/function",
      bridges: [],
      surprise: "Moving a graph seems like it should change something about it.",
      explanation: "Moving a graph seems like it should change something about it. The derivative measures slope, and moving a graph up or down by $C$ changes no slope: $(f + C)' = f' + 0$.",
      summary: "$f$ and $f + C$ have the same derivative.",
      builtOn: [{"label":"Derivative","url":"/calculus/definitions#derivative"}],
      similar: [],
      lesson: {"url":"/calculus/derivatives/function#vertical-shift-same-derivative","label":"Derivatives › Function"},
    },
    {
      id: "derivative-domain-inside-domain",
      name: "The derivative lives inside the function's domain",
      group: "derivatives",
      category: "derivatives/function",
      bridges: [],
      surprise: "A formula for $f'$ may look defined at points where $f$ is not.",
      explanation: "A formula for $f'$ may look defined at points where $f$ is not. Wherever $f'(x)$ exists, the difference quotient uses $f(x)$, so $f$ must be defined there. The domain can shrink: $|x|$ is defined at $0$, but its derivative is not.",
      summary: "$f'$ is defined only where $f$ is.",
      builtOn: [{"label":"Derivative","url":"/calculus/definitions#derivative"}],
      similar: [],
      lesson: {"url":"/calculus/derivatives/function#derivative-domain-inside-domain","label":"Derivatives › Function"},
    },
    {
      id: "higher-derivative-needs-lower",
      name: "A higher derivative needs the lower ones",
      group: "derivatives",
      category: "derivatives/higher-order",
      bridges: [],
      surprise: "It might seem that $f''(a)$ only needs $f'(a)$.",
      explanation: "It might seem that $f''(a)$ only needs $f'(a)$. $f^{(n)}(a)$ is the derivative of $f^{(n-1)}$ at $a$, and a derivative at $a$ uses values near $a$. So $f^{(n-1)}$ must exist on a whole neighbourhood of $a$, not only at $a$.",
      summary: "$f^{(n)}(a)$ needs $f^{(n-1)}$ near $a$.",
      builtOn: [{"label":"Higher-order derivative","url":"/calculus/definitions#higher_order_derivative"}],
      similar: [],
      lesson: {"url":"/calculus/derivatives/higher-order#higher-derivative-needs-lower","label":"Derivatives › Higher order"},
    },
    {
      id: "piecewise-derivative-conditions",
      name: "A piecewise function needs matching pieces to have a derivative",
      group: "derivatives",
      category: "derivatives/special",
      bridges: [],
      surprise: "Differentiating each piece separately seems to give the derivative everywhere.",
      explanation: "Differentiating each piece separately seems to give the derivative everywhere. A derivative at $c$ forces continuity at $c$, and it is the common value of the two one-sided derivatives. So the pieces must meet, and their slopes at $c$ must agree.",
      summary: "At a break point, continuity and equal one-sided derivatives are both needed.",
      builtOn: [{"label":"Differentiability","url":"/calculus/definitions#differentiability"}],
      similar: [],
      lesson: {"url":"/calculus/derivatives/special#piecewise-derivative-conditions","label":"Derivatives › Special"},
    },
    {
      id: "sample-points-do-not-matter",
      name: "The sample points do not change the integral",
      group: "integrals",
      category: "integrals/definite",
      bridges: [],
      surprise: "Left sums and right sums give different numbers, so the choice seems to matter.",
      explanation: "Left sums and right sums give different numbers, so the choice seems to matter. An integrable function is one whose Riemann sums approach one number however the sample points are chosen, as the subintervals shrink. So left, right and midpoint sums all tend to the same integral, even though each finite sum differs.",
      summary: "Left, right or midpoint: same limit for an integrable $f$.",
      builtOn: [{"label":"Riemann sum","url":"/calculus/definitions#riemann_sum"},{"label":"Definite integral","url":"/calculus/definitions#definite_integral"}],
      similar: [],
      lesson: {"url":"/calculus/integrals/definite#sample-points-do-not-matter","label":"Integrals › Definite"},
    },
    {
      id: "constant-cancels-in-definite",
      name: "Any antiderivative gives the same definite integral",
      group: "integrals",
      category: "integrals/indefinite",
      bridges: [],
      surprise: "Every antiderivative carries an unknown $+C$, so the answer might seem uncertain.",
      explanation: "Every antiderivative carries an unknown $+C$, so the answer might seem uncertain. Two antiderivatives differ by a constant $C$, and $\\big(F(b) + C\\big) - \\big(F(a) + C\\big) = F(b) - F(a)$. So the choice of $C$ never matters for a definite integral.",
      summary: "$C$ cancels in $F(b) - F(a)$.",
      builtOn: [{"label":"Antiderivative","url":"/calculus/definitions#antiderivative"},{"label":"Definite integral","url":"/calculus/definitions#definite_integral"}],
      similar: [],
      lesson: {"url":"/calculus/integrals/indefinite#constant-cancels-in-definite","label":"Integrals › Indefinite"},
    },
  ],
};

export default calculusFacts;
