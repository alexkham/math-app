// arithmetic.facts.js
// Facts for /arithmetic/facts. One list: facts written here and facts placed on lesson pages.
// Field reference: app/api/db/facts/linear-algebra.facts.js

const arithmeticFacts = {
  subject: "Arithmetic",
  hubPath: '/arithmetic/facts',

  // Optional labels and order. Groups and categories used by facts but not listed here
  // are added by FactsHub with labels made from their ids.
  groups: [],
  categories: [],
  bridges: {},

  facts: [

    // ─── From lesson pages (scripts/facts-from-pages.mjs) ───
    {
      id: "last-digit-is-remainder-mod-10",
      name: "The last digit is the remainder mod 10",
      group: "modulo",
      category: "modulo/operations",
      bridges: [],
      surprise: "Reading off the last digit looks like a matter of writing, not of arithmetic.",
      explanation: "Reading off the last digit looks like a matter of writing, not of arithmetic. It is a remainder: a whole number $a \\geq 0$ is $10q + d$, where $d$ is its last digit and $0 \\leq d \\leq 9$, so $d = a \\bmod 10$.",
      summary: "For $a \\geq 0$, the last digit of $a$ is $a \\bmod 10$.",
      builtOn: [{"label":"Remainder","url":"/arithmetic/definitions#remainder"},{"label":"Modulus","url":"/arithmetic/definitions#modulus"}],
      similar: [],
      lesson: {"url":"/arithmetic/modulo/operations#last-digit-is-remainder-mod-10","label":"Modulo › Operations"},
    },
    {
      id: "finitely-many-factors-infinitely-many-multiples",
      name: "Finitely many factors, infinitely many multiples",
      group: "divisibility",
      category: "divisibility/factors",
      bridges: [],
      surprise: "Factors and multiples sound like two sides of one relation, so one might expect lists of the same size.",
      explanation: "Factors and multiples sound like two sides of one relation, so one might expect lists of the same size. They are not: a positive integer $n$ has at most $n$ factors, all between $1$ and $n$, but its multiples $n, 2n, 3n, \\ldots$ never end.",
      summary: "A positive integer has finitely many factors and infinitely many multiples.",
      builtOn: [{"label":"Multiple","url":"/arithmetic/definitions#multiple"},{"label":"Divisor","url":"/arithmetic/definitions#divisor"}],
      similar: [],
      lesson: {"url":"/arithmetic/divisibility/factors#finitely-many-factors-infinitely-many-multiples","label":"Divisibility › Factors"},
    },
  ],
};

export default arithmeticFacts;
