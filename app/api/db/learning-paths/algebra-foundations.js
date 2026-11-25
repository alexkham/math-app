// Learning path: Algebra foundations. Texts approved by the owner 2026-11-23.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the algebra lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.

const algebraFoundations = {
  id: 'algebra-foundations',
  version: 1,
  title: 'Algebra foundations',
  subject: 'algebra',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn algebra from zero',
  audience: 'Students starting algebra',
  description:
    'Nine steps from powers to solving equations and inequalities. You first learn to write and reshape expressions (powers, roots, polynomials, factoring), then use those skills to solve linear and quadratic equations and linear inequalities.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'powers',
      title: 'Powers',
      route: '/algebra/powers',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Algebra is arithmetic with letters, and powers are its shorthand for repeated multiplication. Every later step writes its expressions with them.',
      keyIdea: '$a^m \\cdot a^n = a^{m+n}$',
      outcome: 'Simplify a product or quotient of powers with the laws of exponents.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: '1' },
        { id: 'read-laws', label: 'Read the laws of exponents', type: 'read', anchor: '8' },
        { id: 'tool', label: 'Try the powers table', type: 'tool', route: '/algebra/visual-tools/powers-table' },
      ],
    },
    {
      id: 'roots',
      title: 'Roots',
      route: '/algebra/roots',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A root undoes a power. You need it the moment an equation has a squared unknown, which happens in step 8.',
      keyIdea: '$\\sqrt[n]{a} = b \\ \\text{ means } \\ b^n = a$',
      outcome: 'Find a principal root and simplify a product of radicals.',
      tasks: [
        { id: 'read-root', label: 'Read what a root is', type: 'read', anchor: '1' },
        { id: 'read-principal', label: 'Read the principal root', type: 'read', anchor: '3' },
        { id: 'read-rules', label: 'Read the rules for radicals', type: 'read', anchor: '5' },
      ],
    },
    {
      id: 'polynomials',
      title: 'Polynomials',
      route: '/algebra/polynomials',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Add powers of $x$ with number coefficients and you get a polynomial, the main object of this path.',
      keyIdea: '$a_n x^n + \\dots + a_1 x + a_0$',
      outcome: 'Name the degree and the terms of a polynomial and find its value at a given $x$.',
      tasks: [
        { id: 'read-definition', label: 'Read what a polynomial is', type: 'read', anchor: '1' },
        { id: 'read-degree', label: 'Read the degree', type: 'read', anchor: '3' },
        { id: 'read-evaluating', label: 'Read how to evaluate one', type: 'read', anchor: '6' },
      ],
    },
    {
      id: 'polynomial-operations',
      title: 'Polynomial operations',
      route: '/algebra/polynomials/operations',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Polynomials add, subtract and multiply like numbers. Multiplying is the one to practise, because factoring later runs it backwards.',
      keyIdea: '$(a + b)(c + d) = ac + ad + bc + bd$',
      outcome: 'Add, subtract and multiply two polynomials.',
      tasks: [
        { id: 'read-multiplying', label: 'Read how to multiply', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the multiplication visualizer', type: 'tool', route: '/algebra/visual-tools/polynomial-multiplication' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Expand $(2x + 3)(x - 4)$.',
            options: ['$2x^2 - 12$', '$2x^2 - 5x - 12$', '$2x^2 + 5x - 12$', '$2x^2 - 8x - 12$'],
            answer: 1,
            explain: 'Multiply every term by every term: $2x^2 - 8x + 3x - 12$, and $-8x + 3x = -5x$.',
          },
          {
            id: 'q2',
            prompt: 'Simplify $(3x^2 - x + 5) - (x^2 + 2x - 1)$.',
            options: ['$2x^2 + x + 4$', '$2x^2 - 3x + 4$', '$2x^2 - 3x + 6$', '$4x^2 + x + 6$'],
            answer: 2,
            explain: 'The minus sign changes every sign in the second bracket: $3x^2 - x + 5 - x^2 - 2x + 1 = 2x^2 - 3x + 6$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the laws of exponents', route: '/algebra/powers', anchor: '8', minutes: 4 },
        },
      },
    },
    {
      id: 'algebraic-identities',
      title: 'Algebraic identities',
      route: '/algebra/identities',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A few products come up so often that they are worth knowing by sight. They save work now and are the patterns you look for when factoring.',
      keyIdea: '$(a + b)^2 = a^2 + 2ab + b^2$',
      outcome: 'Expand the square of a sum or difference and recognise a difference of squares.',
      tasks: [
        { id: 'read-squares', label: 'Read the squares of binomials', type: 'read', anchor: '1' },
        { id: 'tool', label: 'Try the visual proofs', type: 'tool', route: '/algebra/visual-tools/identities' },
      ],
    },
    {
      id: 'factoring',
      title: 'Factoring',
      route: '/algebra/polynomials/factoring',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Factoring turns a sum back into a product. It is the first real method for solving equations of degree two.',
      keyIdea: '$x^2 + (p + q)x + pq = (x + p)(x + q)$',
      outcome: 'Take out a common factor and factor a simple trinomial.',
      tasks: [
        { id: 'read-gcf', label: 'Read the greatest common factor', type: 'read', anchor: '2' },
        { id: 'read-trinomials', label: 'Read simple trinomials', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Which is the complete factorization of $6x^2 + 9x$?',
            options: ['$3(2x^2 + 3x)$', '$3x(2x + 3)$', '$x(6x + 9)$', '$6x(x + 9)$'],
            answer: 1,
            explain: 'The greatest common factor of $6x^2$ and $9x$ is $3x$. Taking out only $3$ or only $x$ leaves a common factor inside.',
          },
          {
            id: 'q2',
            prompt: 'Factor $x^2 + 5x + 6$.',
            options: ['$(x + 1)(x + 6)$', '$(x + 2)(x + 3)$', '$(x - 2)(x - 3)$', '$(x + 5)(x + 1)$'],
            answer: 1,
            explain: 'You need two numbers with product $6$ and sum $5$: they are $2$ and $3$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the squares of binomials', route: '/algebra/identities', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'linear-equations',
      title: 'Linear equations',
      route: '/algebra/equations/linear',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'An equation asks which value of $x$ makes two sides equal. With degree one, two rules about keeping the balance are enough.',
      keyIdea: '$ax + b = 0 \\ \\Rightarrow \\ x = -\\dfrac{b}{a}$',
      outcome: 'Solve a linear equation, including one with parentheses.',
      tasks: [
        { id: 'read-solving', label: 'Read how to solve step by step', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the equation explorer', type: 'tool', route: '/algebra/visual-tools/equation' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Solve $3x - 7 = 11$.',
            options: ['$x = \\tfrac{4}{3}$', '$x = 6$', '$x = 18$', '$x = -6$'],
            answer: 1,
            explain: 'Add $7$ to both sides: $3x = 18$. Divide both sides by $3$: $x = 6$.',
          },
          {
            id: 'q2',
            prompt: 'Solve $2(x + 3) = x - 4$.',
            options: ['$x = -10$', '$x = -7$', '$x = -1$', '$x = 2$'],
            answer: 0,
            explain: 'Open the bracket first: $2x + 6 = x - 4$. Subtract $x$ and $6$ from both sides: $x = -10$.',
          },
        ],
        onFail: {
          review: { title: 'Review: equivalent equations', route: '/algebra/equations', anchor: '4', minutes: 4 },
        },
      },
    },
    {
      id: 'quadratic-equations',
      title: 'Quadratic equations',
      route: '/algebra/equations/quadratic',
      minutes: 12,
      kind: 'milestone',
      optional: false,
      track: 'core',
      essence:
        'With $x$ squared, balancing is no longer enough. Factoring from step 6 and roots from step 2 each give a way through.',
      keyIdea: '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$',
      outcome: 'Solve a quadratic equation by factoring or with the quadratic formula.',
      tasks: [
        { id: 'read-factoring', label: 'Read solving by factoring', type: 'read', anchor: '2' },
        { id: 'read-formula', label: 'Read the quadratic formula', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Solve $x^2 - 5x + 6 = 0$.',
            options: ['$x = -2$ or $x = -3$', '$x = 2$ or $x = 3$', '$x = 1$ or $x = 6$', '$x = -1$ or $x = 6$'],
            answer: 1,
            explain: 'The left side factors as $(x - 2)(x - 3)$. A product is zero when one factor is zero, so $x = 2$ or $x = 3$.',
          },
          {
            id: 'q2',
            prompt: 'Solve $x^2 - 2x - 1 = 0$.',
            options: ['$x = 1 \\pm \\sqrt{2}$', '$x = -1 \\pm \\sqrt{2}$', '$x = 2 \\pm \\sqrt{2}$', '$x = 1 \\pm 2\\sqrt{2}$'],
            answer: 0,
            explain: 'With $a = 1$, $b = -2$, $c = -1$ the formula gives $x = \\dfrac{2 \\pm \\sqrt{8}}{2}$, and $\\sqrt{8} = 2\\sqrt{2}$, so $x = 1 \\pm \\sqrt{2}$.',
          },
        ],
        onFail: {
          review: { title: 'Review: factoring simple trinomials', route: '/algebra/polynomials/factoring', anchor: '4', minutes: 5 },
        },
      },
    },
    {
      id: 'linear-inequalities',
      title: 'Linear inequalities',
      route: '/algebra/inequalities/linear',
      minutes: 10,
      kind: 'milestone',
      optional: false,
      track: 'core',
      essence:
        'Replace the equals sign with "less than" and the answer becomes a range, not a number. One new rule about negative multipliers is all that changes.',
      keyIdea: '$-ax > b \\ \\Rightarrow \\ x < -\\dfrac{b}{a} \\quad (a > 0)$',
      outcome: 'Solve a linear inequality and show the answer on a number line.',
      tasks: [
        { id: 'read-solving', label: 'Read how to solve', type: 'read', anchor: '2' },
        { id: 'tool', label: 'Try the inequality explorer', type: 'tool', route: '/algebra/visual-tools/inequality' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Solve $-2x > 6$.',
            options: ['$x > -3$', '$x < -3$', '$x > 3$', '$x < 3$'],
            answer: 1,
            explain: 'Dividing both sides by a negative number turns the sign around: $x < -3$.',
          },
          {
            id: 'q2',
            prompt: 'Solve $3x + 1 \\le 10$.',
            options: ['$x \\le 3$', '$x \\ge 3$', '$x \\le \\tfrac{11}{3}$', '$x < 3$'],
            answer: 0,
            explain: 'Subtract $1$: $3x \\le 9$. Divide by $3$, a positive number, so the sign stays: $x \\le 3$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the properties of inequalities', route: '/algebra/inequalities', anchor: '5', minutes: 4 },
        },
      },
    },
  ],
};

export default algebraFoundations;
