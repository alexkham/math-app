// complex-numbers.facts.js
// Facts for /complex-numbers/facts. One list: facts written here and facts placed on lesson pages.
// Field reference: app/api/db/facts/linear-algebra.facts.js

const complexNumbersFacts = {
  subject: "Complex numbers",
  hubPath: '/complex-numbers/facts',

  // Optional labels and order. Groups and categories used by facts but not listed here
  // are added by FactsHub with labels made from their ids.
  groups: [],
  categories: [],
  bridges: {},

  facts: [

    // ─── From lesson pages (scripts/facts-from-pages.mjs) ───
    {
      id: "additive-inverse-reflects-through-origin",
      name: "The additive inverse is a reflection through the origin",
      group: "additive-inverse",
      category: "additive-inverse",
      bridges: [],
      surprise: "Changing the sign of a complex number looks like an algebraic step only.",
      explanation: "Changing the sign of a complex number looks like an algebraic step only. In the plane it is a half turn: $-z$ lies on the other side of the origin, at the same distance as $z$.",
      summary: "$-z$ is the reflection of $z$ through the origin.",
      builtOn: [{"label":"Additive inverse","url":"/complex-numbers/definitions#additive_inverse"},{"label":"Complex plane","url":"/complex-numbers/definitions#complex_plane"}],
      similar: [],
      lesson: {"url":"/complex-numbers/additive-inverse#additive-inverse-reflects-through-origin","label":"Additive inverse"},
    },
    {
      id: "roots-of-unity-on-unit-circle",
      name: "The roots of unity lie on the unit circle",
      group: "demoivre-theorem",
      category: "demoivre-theorem",
      bridges: [],
      surprise: "The equation $z^n = 1$ allows any complex $z$.",
      explanation: "The equation $z^n = 1$ allows any complex $z$. Still, every solution has length $1$: from $|z|^n = |z^n| = 1$ and $|z| \\geq 0$ it follows that $|z| = 1$.",
      summary: "Every $n$-th root of unity has modulus $1$.",
      builtOn: [{"label":"Roots of unity","url":"/complex-numbers/definitions#roots_of_unity"},{"label":"Modulus","url":"/complex-numbers/definitions#modulus"}],
      similar: [],
      lesson: {"url":"/complex-numbers/demoivre-theorem#roots-of-unity-on-unit-circle","label":"Demoivre theorem"},
    },
    {
      id: "complex-numbers-are-points",
      name: "Complex numbers and points of the plane match one to one",
      group: "geometric-representation",
      category: "geometric-representation",
      bridges: [],
      surprise: "A complex number is one object, a point needs two coordinates.",
      explanation: "A complex number is one object, a point needs two coordinates. The match is exact: $a + bi$ goes to the point $(a, b)$, and every point $(a, b)$ comes from exactly one number, $a + bi$.",
      summary: "$a + bi \\leftrightarrow (a, b)$ is a one-to-one match of $\\mathbb{C}$ with the plane.",
      builtOn: [{"label":"Complex plane","url":"/complex-numbers/definitions#complex_plane"},{"label":"Complex number","url":"/complex-numbers/definitions#complex_number"}],
      similar: [],
      lesson: {"url":"/complex-numbers/geometric-representation#complex-numbers-are-points","label":"Geometric representation"},
    },
    {
      id: "imaginary-part-is-real",
      name: "The imaginary part is a real number",
      group: "imaginary-numbers",
      category: "imaginary-numbers",
      bridges: [],
      surprise: "The name suggests that the imaginary part of $z$ is imaginary.",
      explanation: "The name suggests that the imaginary part of $z$ is imaginary. It is not: for $z = a + bi$, $\\operatorname{Im} z = b$, a real number, just like $\\operatorname{Re} z = a$. The $i$ is not part of it.",
      summary: "$\\operatorname{Re} z$ and $\\operatorname{Im} z$ are real numbers.",
      builtOn: [{"label":"Real part","url":"/complex-numbers/definitions#real_part"},{"label":"Imaginary part","url":"/complex-numbers/definitions#imaginary_part"}],
      similar: [],
      lesson: {"url":"/complex-numbers/imaginary-numbers#imaginary-part-is-real","label":"Imaginary numbers"},
    },
    {
      id: "argument-up-to-full-turns",
      name: "An argument is only fixed up to full turns",
      group: "trigonometric-form",
      category: "trigonometric-form",
      bridges: [],
      surprise: "An argument looks like the angle of $z$, so one expects a single value.",
      explanation: "An argument looks like the angle of $z$, so one expects a single value. There are infinitely many: turning once more around the origin brings the arrow back to the same place.",
      summary: "With $\\theta$, every $\\theta + 2\\pi k$ is an argument of $z$.",
      builtOn: [{"label":"Argument","url":"/complex-numbers/definitions#argument"}],
      similar: [],
      lesson: {"url":"/complex-numbers/trigonometric-form#argument-up-to-full-turns","label":"Trigonometric form"},
    },
  ],
};

export default complexNumbersFacts;
