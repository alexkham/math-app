// trigonometry.facts.js
// Facts for /trigonometry/facts. One list: facts written here and facts placed on lesson pages.
// Field reference: app/api/db/facts/linear-algebra.facts.js

const trigonometryFacts = {
  subject: "Trigonometry",
  hubPath: '/trigonometry/facts',

  // Optional labels and order. Groups and categories used by facts but not listed here
  // are added by FactsHub with labels made from their ids.
  groups: [],
  categories: [],
  bridges: {},

  facts: [

    // ─── From lesson pages (scripts/facts-from-pages.mjs) ───
    {
      id: "tan-equation-always-solvable",
      name: "tan x = a always has solutions",
      group: "equations",
      category: "equations",
      bridges: [],
      surprise: "Since $\\sin x = 2$ has no solution, one may expect limits for $\\tan x = a$ too.",
      explanation: "Since $\\sin x = 2$ has no solution, one may expect limits for $\\tan x = a$ too. Near its asymptotes tangent goes to $\\pm\\infty$, and between them it is continuous and increasing, so on each period it takes every real value exactly once.",
      summary: "$\\tan x = a$ is solvable for every real $a$.",
      builtOn: [{"label":"Tangent","url":"/trigonometry/definitions#tangent"}],
      similar: [],
      lesson: {"url":"/trigonometry/equations#tan-equation-always-solvable","label":"Equations"},
    },
    {
      id: "sin-nx-solutions",
      name: "sin(nx) = a has up to 2n solutions",
      group: "equations",
      category: "equations",
      bridges: [],
      surprise: "An equation with one sine looks like it should have the usual two solutions per turn.",
      explanation: "An equation with one sine looks like it should have the usual two solutions per turn. $\\sin(nx)$ has period $\\frac{2\\pi}{n}$, so it runs through $n$ full cycles on $[0, 2\\pi)$, and each cycle meets the level $a$ twice when $|a| < 1$.",
      summary: "Up to $2n$ solutions on $[0, 2\\pi)$ for $|a| < 1$.",
      builtOn: [{"label":"Period","url":"/trigonometry/definitions#period"}],
      similar: [],
      lesson: {"url":"/trigonometry/equations#sin-nx-solutions","label":"Equations"},
    },
    {
      id: "everything-in-sin-cos",
      name: "Every trigonometric expression can be written with sine and cosine",
      group: "functions",
      category: "functions",
      bridges: [],
      surprise: "Six different functions seem to need six different rules.",
      explanation: "Six different functions seem to need six different rules. The other four functions are defined as quotients of $\\sin$ and $\\cos$: $\\tan = \\frac{\\sin}{\\cos}$, $\\cot = \\frac{\\cos}{\\sin}$, $\\sec = \\frac{1}{\\cos}$, $\\csc = \\frac{1}{\\sin}$. Substituting these rewrites any expression in two functions.",
      summary: "All six functions reduce to $\\sin$ and $\\cos$.",
      builtOn: [{"label":"Sine","url":"/trigonometry/definitions#sine"},{"label":"Cosine","url":"/trigonometry/definitions#cosine"}],
      similar: [],
      lesson: {"url":"/trigonometry/functions#everything-in-sin-cos","label":"Functions"},
    },
    {
      id: "asymptotes-excluded",
      name: "Asymptotes are never in the solution",
      group: "inequalities",
      category: "inequalities",
      bridges: [],
      surprise: "With $\\geq$ or $\\leq$, endpoints are usually included, so asymptote endpoints might seem included too.",
      explanation: "With $\\geq$ or $\\leq$, endpoints are usually included, so asymptote endpoints might seem included too. At an asymptote of $\\tan$, $\\cot$, $\\sec$ or $\\csc$ the function has no value, so the inequality is meaningless there, whether it is strict or not.",
      summary: "Points where the function is undefined are always excluded.",
      builtOn: [{"label":"Tangent","url":"/trigonometry/definitions#tangent"}],
      similar: [],
      lesson: {"url":"/trigonometry/inequalities#asymptotes-excluded","label":"Inequalities"},
    },
    {
      id: "strict-inequality-open-intervals",
      name: "Strict inequalities give open intervals",
      group: "inequalities",
      category: "inequalities",
      bridges: [],
      surprise: "The boundary points are found by solving an equation, so they look like solutions.",
      explanation: "The boundary points are found by solving an equation, so they look like solutions. At a boundary point the two sides are equal, so a strict inequality fails there, while it holds just inside. The solution intervals are open at those points.",
      summary: "With $>$ or $<$, the boundary points are left out.",
      builtOn: [{"label":"Sine","url":"/trigonometry/definitions#sine"}],
      similar: [],
      lesson: {"url":"/trigonometry/inequalities#strict-inequality-open-intervals","label":"Inequalities"},
    },
    {
      id: "reciprocal-parity",
      name: "Reciprocals keep even and odd",
      group: "properties",
      category: "properties",
      bridges: [],
      surprise: "Taking a reciprocal changes a function completely, so its symmetry might change too.",
      explanation: "Taking a reciprocal changes a function completely, so its symmetry might change too. If $f(-x) = f(x)$ then $\\frac{1}{f(-x)} = \\frac{1}{f(x)}$; if $f(-x) = -f(x)$ then $\\frac{1}{f(-x)} = -\\frac{1}{f(x)}$. So $\\sec = \\frac{1}{\\cos}$ is even, and $\\csc = \\frac{1}{\\sin}$ and $\\cot = \\frac{1}{\\tan}$ are odd.",
      summary: "$\\sec$ is even; $\\csc$ and $\\cot$ are odd.",
      builtOn: [{"label":"Secant","url":"/trigonometry/definitions#secant"},{"label":"Cosecant","url":"/trigonometry/definitions#cosecant"}],
      similar: [],
      lesson: {"url":"/trigonometry/properties#reciprocal-parity","label":"Properties"},
    },
  ],
};

export default trigonometryFacts;
