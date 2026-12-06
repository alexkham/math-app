// algebra.facts.js
// Facts for /algebra/facts. One list: facts written here and facts placed on lesson pages.
// Field reference: app/api/db/facts/linear-algebra.facts.js

const algebraFacts = {
  subject: "Algebra",
  hubPath: '/algebra/facts',

  // Optional labels and order. Groups and categories used by facts but not listed here
  // are added by FactsHub with labels made from their ids.
  groups: [],
  categories: [],
  bridges: {},

  facts: [

    // ─── From lesson pages (scripts/facts-from-pages.mjs) ───
    {
      id: "gcf-takes-lowest-power",
      name: "The GCF takes the lowest power of each variable",
      group: "polynomials",
      category: "polynomials/factoring",
      bridges: [],
      surprise: "With different exponents on a variable, it is tempting to take the highest power or an average.",
      explanation: "With different exponents on a variable, it is tempting to take the highest power or an average. Only the lowest power divides every term: in $x^5 + x^2$, the common factor is $x^2$, since $x^5$ does not divide $x^2$.",
      summary: "The GCF uses the lowest power of each variable present in all terms.",
      builtOn: [{"label":"Greatest common factor","url":"/algebra/definitions#greatest_common_factor_"}],
      similar: [],
      lesson: {"url":"/algebra/polynomials/factoring#gcf-takes-lowest-power","label":"Polynomials › Factoring"},
    },
    {
      id: "polynomial-graphs-are-smooth",
      name: "Polynomial graphs are smooth",
      group: "polynomials",
      category: "polynomials/graphing",
      bridges: [],
      surprise: "A formula built from powers of $x$ could, one might think, produce corners or jumps.",
      explanation: "A formula built from powers of $x$ could, one might think, produce corners or jumps. It never does: a polynomial is defined at every real $x$, continuous, and differentiable everywhere, so its graph has no breaks, holes or sharp corners.",
      summary: "The graph of a polynomial has no breaks, holes or corners.",
      builtOn: [{"label":"Polynomial","url":"/algebra/definitions#polynomial"}],
      similar: [],
      lesson: {"url":"/algebra/polynomials/graphing#polynomial-graphs-are-smooth","label":"Polynomials › Graphing"},
    },
    {
      id: "zero-remainder-means-factor",
      name: "A zero remainder means a factor",
      group: "polynomials",
      category: "polynomials/operations",
      bridges: [],
      surprise: "Division usually leaves something over.",
      explanation: "Division usually leaves something over. When the remainder is $0$, the division shows more than a quotient: $a(x) = q(x)b(x)$, so the divisor $b(x)$ is a factor of $a(x)$.",
      summary: "Remainder $0$ means the divisor is a factor of the dividend.",
      builtOn: [{"label":"Polynomial long division","url":"/algebra/definitions#polynomial_long_division"},{"label":"Factoring","url":"/algebra/definitions#factoring"}],
      similar: [],
      lesson: {"url":"/algebra/polynomials/operations#zero-remainder-means-factor","label":"Polynomials › Operations"},
    },
  ],
};

export default algebraFacts;
