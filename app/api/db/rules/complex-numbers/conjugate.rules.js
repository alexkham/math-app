// conjugate.rules.js
// Rules of complex numbers, topic "Conjugate and modulus". Lesson pages are directly under /complex-numbers.
// Field reference: app/api/db/rules/README.md

const rules_conjugate = {
  subject: 'complex-numbers',
  group: 'conjugate',
  label: "Conjugate and modulus",

  categories: [{"id":"absolute-value","label":"Absolute value"},{"id":"complex-conjugate","label":"Complex conjugate"}],

  rules: [
    {
      id: "conjugate-properties",
      kind: "theorem",
      name: "Properties of the conjugate",
      group: "conjugate",
      category: "complex-conjugate",
      tags: [],
      statement: "For all complex numbers $z, z_1, z_2$:\n(a) $\\overline{\\overline{z}} = z$.\n(b) $\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$.\n(c) $\\overline{z_1z_2} = \\overline{z_1}\\,\\overline{z_2}$.\n(d) $z + \\overline{z} = 2\\operatorname{Re} z$.\n(e) $z - \\overline{z} = 2i\\operatorname{Im} z$.\n(f) $z = \\overline{z}$ if and only if $z$ is real.",
      tabs: [],
      summary: "Conjugation keeps sums and products, and detects real numbers.",
      builtOn: [{"label":"Complex conjugate","url":"/complex-numbers/definitions#complex_conjugate"},{"label":"Real part","url":"/complex-numbers/definitions#real_part"}],
      similar: [],
      source: "6.4.2",
      proof: "Write $z = a + bi$, $z_1 = a + bi$, $z_2 = c + di$.\n\n**(a)** $\\overline{a + bi} = a - bi$, and $\\overline{a - bi} = a + bi$.\n\n**(b)** $\\overline{(a + c) + (b + d)i} = (a + c) - (b + d)i = (a - bi) + (c - di)$.\n\n**(c)** $\\overline{z_1z_2} = (ac - bd) - (ad + bc)i$, and $(a - bi)(c - di) = (ac - bd) + (-ad - bc)i$, the same.\n\n**(d)** $(a + bi) + (a - bi) = 2a$. **(e)** $(a + bi) - (a - bi) = 2bi$.\n\n**(f)** $a + bi = a - bi$ exactly when $2bi = 0$, that is $b = 0$. ∎",
      display: {"statements":[{"label":"(a)","text":"$\\overline{\\overline{z}} = z$.","tabs":[{"title":"Meaning","content":["Reflecting twice across the real axis brings $z$ back.",{"component":"PlaneVectors","props":{"vectors":[{"to":[3,2],"label":"z","color":"blue"},{"to":[3,-2],"label":"z̄","color":"amber"}],"dashed":[[[3,2],[3,-2]]],"lines":[{"through":[0,0],"dir":[1,0]}],"caption":"z = 3 + 2i, z̄ = 3 − 2i, and the conjugate of z̄ is z again."}}]}]},{"label":"(b)","text":"$\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$.","tabs":[{"title":"Meaning","content":["Adding and then reflecting gives the same as reflecting and then adding.",{"component":"PlaneVectors","props":{"vectors":[{"to":[4,3],"label":"z₁ + z₂","color":"green"},{"to":[1,2],"label":"z₁","color":"blue"},{"to":[4,3],"label":"z₂","color":"amber","from":[1,2]},{"to":[4,-3],"label":"z̄₁ + z̄₂","color":"green"},{"to":[1,-2],"label":"z̄₁","color":"blue"},{"to":[4,-3],"label":"z̄₂","color":"amber","from":[1,-2]}],"caption":"z₁ = 1 + 2i, z₂ = 3 + i. z₁ + z₂ = 4 + 3i, and z̄₁ + z̄₂ = 4 − 3i: its mirror image."}}]}]},{"label":"(c)","text":"$\\overline{z_1z_2} = \\overline{z_1}\\,\\overline{z_2}$.","tabs":[{"title":"Meaning","content":["Multiplying and then reflecting gives the same as reflecting and then multiplying.",{"component":"MatrixSteps","props":{"rows":[{"title":"Multiply, then take the conjugate","matrices":[{"name":"z₁z₂","data":[["(1 + i)(2 + i) = 1 + 3i"]],"size":false},{"name":"","data":[["1 − 3i"]],"size":false,"color":"result"}],"links":["conjugate"]},{"title":"Take the conjugates, then multiply","matrices":[{"name":"z̄₁z̄₂","data":[["(1 − i)(2 − i)"]],"size":false},{"name":"","data":[["1 − 3i"]],"size":false,"color":"result"}],"links":["="]}]}}]}]},{"label":"(d)","text":"$z + \\overline{z} = 2\\operatorname{Re} z$.","tabs":[{"title":"Meaning","content":["The imaginary parts cancel, and the real part is counted twice.",{"component":"PlaneVectors","props":{"vectors":[{"to":[6,0],"label":"z + z̄","color":"green"},{"to":[3,2],"label":"z","color":"blue"},{"to":[6,0],"label":"z̄","color":"amber","from":[3,2]}],"caption":"(3 + 2i) + (3 − 2i) = 6 = 2 · Re z."}}]}]},{"label":"(e)","text":"$z - \\overline{z} = 2i\\operatorname{Im} z$.","tabs":[{"title":"Meaning","content":["The real parts cancel, and the imaginary part is counted twice.",{"component":"PlaneVectors","props":{"vectors":[{"to":[3,2],"label":"z","color":"blue"},{"to":[3,-2],"label":"z̄","color":"amber"},{"to":[3,2],"label":"z − z̄","color":"green","from":[3,-2]}],"caption":"(3 + 2i) − (3 − 2i) = 4i = 2i · Im z: the arrow from z̄ up to z."}}]}]},{"label":"(f)","text":"$z = \\overline{z}$ if and only if $z$ is real.","tabs":[{"title":"Meaning","content":["Only the points on the real axis are their own mirror images.",{"component":"PlaneVectors","props":{"points":[{"at":[3,0],"label":"3 = 3̄"}],"vectors":[{"to":[1,2],"label":"1 + 2i","color":"blue"},{"to":[1,-2],"label":"1 − 2i","color":"amber"}],"lines":[{"through":[0,0],"dir":[1,0]}],"caption":"z = 3 lies on the real axis and equals its conjugate. 1 + 2i does not."}}]}]}],"lead":"For all complex numbers $z, z_1, z_2$:"},
      lesson: {"url":"/complex-numbers/complex-conjugate#conjugate-properties","label":"Complex numbers › Complex conjugate"},
    },
    {
      id: "conjugate-and-modulus",
      kind: "theorem",
      name: "Conjugate and modulus",
      group: "conjugate",
      category: "absolute-value",
      tags: [],
      statement: "For every complex number $z$:\n(a) $|z| = |\\overline{z}|$.\n(b) $z\\overline{z} = |z|^2$.",
      tabs: [],
      summary: "$|\\overline{z}| = |z|$ and $z\\overline{z} = |z|^2$.",
      builtOn: [{"label":"Complex conjugate","url":"/complex-numbers/definitions#complex_conjugate"},{"label":"Modulus","url":"/complex-numbers/definitions#modulus"}],
      similar: [],
      source: "6.4.4",
      proof: "Let $z = a + bi$.\n\n**(a)** $|\\overline{z}| = \\sqrt{a^2 + (-b)^2} = \\sqrt{a^2 + b^2} = |z|$.\n\n**(b)** $(a + bi)(a - bi) = a^2 - abi + abi - b^2i^2 = a^2 + b^2 = |z|^2$. ∎",
      display: {"statements":[{"label":"(a)","text":"$|z| = |\\overline{z}|$.","tabs":[{"title":"Meaning","content":["A number and its mirror image are equally far from $0$.",{"component":"PlaneVectors","props":{"vectors":[{"to":[3,4],"label":"z","color":"blue"},{"to":[3,-4],"label":"z̄","color":"amber"}],"caption":"z = 3 + 4i and z̄ = 3 − 4i both have length 5."}}]}]},{"label":"(b)","text":"$z\\overline{z} = |z|^2$.","tabs":[{"title":"Meaning","content":["A number times its conjugate is a non-negative real number: the square of its length. This is how a denominator is made real.",{"component":"MatrixSteps","props":{"rows":[{"title":"(3 + 4i)(3 − 4i) = 9 + 16","matrices":[{"name":"z","data":[["3 + 4i"]],"size":false},{"name":"z̄","data":[["3 − 4i"]],"size":false},{"name":"|z|²","data":[["25"]],"size":false,"color":"result"}],"links":["·","="]}]}}]}]}],"lead":"For every complex number $z$:"},
      lesson: {"url":"/complex-numbers/absolute-value#conjugate-and-modulus","label":"Complex numbers › Absolute value"},
    },
    {
      id: "modulus-properties",
      kind: "theorem",
      name: "Properties of the modulus",
      group: "conjugate",
      category: "absolute-value",
      tags: [],
      statement: "Let $z, z_1, z_2$ be complex numbers. Then:\n(a) $|z| \\geq 0$, and $|z| = 0$ if and only if $z = 0$.\n(b) $|z_1z_2| = |z_1|\\,|z_2|$.\n(c) $|z_1 + z_2| \\leq |z_1| + |z_2|$ (the triangle inequality).\n(d) $|-z| = |z|$.",
      tabs: [],
      summary: "The modulus is positive, multiplicative and satisfies the triangle inequality.",
      builtOn: [{"label":"Modulus","url":"/complex-numbers/definitions#modulus"}],
      similar: [],
      source: "6.4.5",
      proof: "**(a)** $|z| = \\sqrt{a^2 + b^2} \\geq 0$, and $a^2 + b^2 = 0$ exactly when $a = b = 0$.\n\n**(b)** $|z_1z_2|^2 = z_1z_2\\overline{z_1z_2} = z_1\\overline{z_1}\\,z_2\\overline{z_2} = |z_1|^2|z_2|^2$. Both moduli are $\\geq 0$; take square roots.\n\n**(c)** $|z_1 + z_2|^2 = (z_1 + z_2)(\\overline{z_1} + \\overline{z_2}) = |z_1|^2 + |z_2|^2 + z_1\\overline{z_2} + \\overline{z_1\\overline{z_2}} = |z_1|^2 + |z_2|^2 + 2\\operatorname{Re}(z_1\\overline{z_2})$. Since $\\operatorname{Re} w \\leq |w|$ and $|z_1\\overline{z_2}| = |z_1||z_2|$, this is at most $(|z_1| + |z_2|)^2$.\n\n**(d)** $|-z| = \\sqrt{(-a)^2 + (-b)^2} = |z|$. ∎",
      uses: ["conjugate-and-modulus","conjugate-properties"],
      display: {"statements":[{"label":"(a)","text":"$|z| \\geq 0$, and $|z| = 0$ if and only if $z = 0$.","tabs":[{"title":"Meaning","content":["The modulus is a length. Only the number $0$ has length $0$.",{"component":"PlaneVectors","props":{"vectors":[{"to":[3,4],"label":"|z| = 5","color":"blue"}],"points":[{"at":[0,0],"label":"0"}],"caption":"|3 + 4i| = 5 > 0. Only the origin has modulus 0."}}]}]},{"label":"(b)","text":"$|z_1z_2| = |z_1|\\,|z_2|$.","tabs":[{"title":"Meaning","content":["The length of a product is the product of the lengths.",{"component":"MatrixSteps","props":{"rows":[{"title":"z₁ = 1 + i, z₂ = 2 + i, z₁z₂ = 1 + 3i","matrices":[{"name":"|z₁z₂|","data":[["√10"]],"size":false},{"name":"|z₁| |z₂|","data":[["√2 · √5"]],"size":false},{"name":"","data":[["√10"]],"size":false,"color":"result"}],"links":["=","="]}]}}]}]},{"label":"(c)","text":"$|z_1 + z_2| \\leq |z_1| + |z_2|$ (the triangle inequality).","tabs":[{"title":"Meaning","content":["A side of a triangle is never longer than the other two sides together.",{"component":"PlaneVectors","props":{"vectors":[{"to":[4,4],"label":"z₁ + z₂","color":"green"},{"to":[3,1],"label":"z₁","color":"blue"},{"to":[4,4],"label":"z₂","color":"amber","from":[3,1]}],"caption":"|z₁| + |z₂| = √10 + √10 ≈ 6.32, and |z₁ + z₂| = |4 + 4i| ≈ 5.66."}}]}]},{"label":"(d)","text":"$|-z| = |z|$.","tabs":[{"title":"Meaning","content":["$-z$ is $z$ turned around the origin, with the same length.",{"component":"PlaneVectors","props":{"vectors":[{"to":[3,2],"label":"z","color":"blue"},{"to":[-3,-2],"label":"−z","color":"amber"}],"caption":"z = 3 + 2i and −z = −3 − 2i: the same length, opposite directions."}}]}]}],"lead":"Let $z, z_1, z_2$ be complex numbers. Then:"},
      lesson: {"url":"/complex-numbers/absolute-value#modulus-properties","label":"Complex numbers › Absolute value"},
    },
  ],
};

export default rules_conjugate;
