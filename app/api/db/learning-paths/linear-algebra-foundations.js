// Learning path: Linear algebra foundations. Texts approved by the owner 2026-11-24.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the linear-algebra lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.

const linearAlgebraFoundations = {
  id: 'linear-algebra-foundations',
  version: 1,
  title: 'Linear algebra foundations',
  subject: 'linear-algebra',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn linear algebra from zero',
  audience: 'Students starting linear algebra',
  description:
    'Ten steps from a single vector to eigenvalues. You first learn vectors and what can be built from them, then matrices and how to multiply them, then how to solve a linear system, and finish with determinants and eigenvectors.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'vectors',
      title: 'Vectors',
      route: '/linear-algebra/vectors',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Linear algebra is built from one object: a list of numbers that is also an arrow with a length and a direction.',
      keyIdea: '$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\dots + v_n^2}$',
      outcome: 'Read the components of a vector and find its length.',
      tasks: [
        { id: 'read-vector', label: 'Read what a vector is', type: 'read', anchor: '1' },
        { id: 'read-notation', label: 'Read the notation', type: 'read', anchor: '2' },
        { id: 'read-magnitude', label: 'Read magnitude and the norm', type: 'read', anchor: '6' },
      ],
    },
    {
      id: 'vector-operations',
      title: 'Vector operations',
      route: '/linear-algebra/vectors/basic-operations',
      minutes: 9,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'Two operations do all the work on vectors: adding them and scaling them.',
      keyIdea: '$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1, \\ a_2 + b_2)$',
      outcome: 'Add two vectors and multiply a vector by a number.',
      tasks: [
        { id: 'read-addition', label: 'Read vector addition', type: 'read', anchor: '1' },
        { id: 'read-scalar', label: 'Read scalar multiplication', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find $(2, -1) + (3, 4)$.',
            options: ['$(6, -4)$', '$(5, 3)$', '$(5, 5)$', '$(1, 5)$'],
            answer: 1,
            explain: 'Add component by component: $(2 + 3, \\ -1 + 4) = (5, 3)$.',
          },
          {
            id: 'q2',
            prompt: 'Find $3 \\cdot (2, -1)$.',
            options: ['$(5, 2)$', '$(6, -1)$', '$(6, -3)$', '$(2, -3)$'],
            answer: 2,
            explain: 'The number multiplies every component: $(3 \\cdot 2, \\ 3 \\cdot (-1)) = (6, -3)$.',
          },
        ],
        onFail: {
          review: { title: 'Review: what a vector is', route: '/linear-algebra/vectors', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'dot-product',
      title: 'The dot product',
      route: '/linear-algebra/vectors/dot-product',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'The dot product turns two vectors into one number that tells how they sit relative to each other.',
      keyIdea: '$\\mathbf{a} \\cdot \\mathbf{b} = a_1 b_1 + a_2 b_2 + \\dots + a_n b_n$',
      outcome: 'Compute a dot product and test whether two vectors are perpendicular.',
      tasks: [
        { id: 'read-definition', label: 'Read the algebraic definition', type: 'read', anchor: '1' },
        { id: 'read-orthogonality', label: 'Read orthogonality', type: 'read', anchor: '7' },
        { id: 'tool', label: 'Try the dot product tool', type: 'tool', route: '/linear-algebra/visual-tools/vectors-inner-product' },
      ],
    },
    {
      id: 'linear-combinations',
      title: 'Linear combinations',
      route: '/linear-algebra/vectors/linear-combinations',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Scale some vectors and add them: that is a linear combination. Everything you can reach this way is their span.',
      keyIdea: '$c_1 \\mathbf{v}_1 + c_2 \\mathbf{v}_2 + \\dots + c_k \\mathbf{v}_k$',
      outcome: 'Build a linear combination and describe the span of two vectors.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: '1' },
        { id: 'read-span', label: 'Read the span', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the linear combination tool', type: 'tool', route: '/linear-algebra/visual-tools/vector-linear-combination' },
      ],
    },
    {
      id: 'matrices',
      title: 'Matrices',
      route: '/linear-algebra/matrix',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A matrix is a table of numbers, and also a row of column vectors standing side by side.',
      keyIdea: '$A \\in \\mathbb{R}^{m \\times n}$',
      outcome: 'State the size of a matrix and read it as columns or as rows.',
      tasks: [
        { id: 'read-matrix', label: 'Read what a matrix is', type: 'read', anchor: '1' },
        { id: 'read-dimensions', label: 'Read dimensions, rows and columns', type: 'read', anchor: '2' },
        { id: 'read-vectors', label: 'Read matrices as collections of vectors', type: 'read', anchor: '4' },
      ],
    },
    {
      id: 'matrix-multiplication',
      title: 'Matrix multiplication',
      route: '/linear-algebra/matrix/operations',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Each entry of a product is a dot product of a row with a column. The sizes must fit.',
      keyIdea: '$(AB)_{ij} = \\sum_k a_{ik} b_{kj}$',
      outcome: 'Multiply two small matrices and tell when a product is defined.',
      tasks: [
        { id: 'read-multiplication', label: 'Read how matrices are multiplied', type: 'read', anchor: '5' },
        { id: 'tool', label: 'Try the multiplication tool', type: 'tool', route: '/linear-algebra/visual-tools/matrix-multiplication-rows' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt:
              '$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$. What is the top-left entry of $AB$?',
            options: ['$5$', '$12$', '$19$', '$23$'],
            answer: 2,
            explain: 'Row 1 of $A$ times column 1 of $B$: $1 \\cdot 5 + 2 \\cdot 7 = 19$.',
          },
          {
            id: 'q2',
            prompt: '$A$ is $2 \\times 3$ and $B$ is $3 \\times 4$. What size is $AB$?',
            options: ['$3 \\times 3$', '$2 \\times 4$', '$4 \\times 2$', 'It is not defined'],
            answer: 1,
            explain: 'The inner sizes match ($3$ and $3$), so the product exists and takes the outer sizes: $2 \\times 4$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the dot product', route: '/linear-algebra/vectors/dot-product', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'linear-systems',
      title: 'Linear systems',
      route: '/linear-algebra/linear-systems',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A set of linear equations is one matrix equation, and it has no solution, exactly one, or infinitely many.',
      keyIdea: '$A\\mathbf{x} = \\mathbf{b}$',
      outcome: 'Write a system in matrix form and name its three possible outcomes.',
      tasks: [
        { id: 'read-matrix-form', label: 'Read the matrix form of a system', type: 'read', anchor: '2' },
        { id: 'read-outcomes', label: 'Read the three possible outcomes', type: 'read', anchor: '4' },
        { id: 'tool', label: 'Try the system solutions tool', type: 'tool', route: '/linear-algebra/visual-tools/linear-system-solutions' },
      ],
    },
    {
      id: 'gaussian-elimination',
      title: 'Gaussian elimination',
      route: '/linear-algebra/linear-systems/gaussian-elimination',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'One routine solves every system: make zeros below the pivots, then solve from the bottom row up.',
      keyIdea: '$R_i + c R_j \\to R_i$',
      outcome: 'Solve a small system by elimination and back substitution.',
      tasks: [
        { id: 'read-forward', label: 'Read forward elimination', type: 'read', anchor: '3' },
        { id: 'read-back', label: 'Read back substitution', type: 'read', anchor: '5' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Solve $x + y = 5$, $2x + 3y = 13$.',
            options: ['$x = 1, \\ y = 4$', '$x = 2, \\ y = 3$', '$x = 3, \\ y = 2$', '$x = 4, \\ y = 1$'],
            answer: 1,
            explain: 'Subtract twice the first equation from the second: $y = 3$. Then $x + 3 = 5$ gives $x = 2$.',
          },
          {
            id: 'q2',
            prompt:
              'In $\\left(\\begin{smallmatrix} 1 & 1 & 5 \\\\ 2 & 3 & 13 \\end{smallmatrix}\\right)$, what is row 2 after $R_2 - 2R_1 \\to R_2$?',
            options: ['$(0, 1, 8)$', '$(0, 1, 3)$', '$(1, 2, 8)$', '$(0, 5, 23)$'],
            answer: 1,
            explain: 'Entry by entry: $2 - 2 = 0$, $3 - 2 = 1$, $13 - 10 = 3$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the elementary row operations', route: '/linear-algebra/linear-systems', anchor: '6', minutes: 4 },
        },
      },
    },
    {
      id: 'determinants',
      title: 'Determinants',
      route: '/linear-algebra/determinants',
      minutes: 9,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'One number computed from a square matrix says whether it can be inverted.',
      keyIdea: '$\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$',
      outcome: 'Compute a 2×2 determinant and say whether the matrix is singular.',
      tasks: [
        { id: 'read-formula', label: 'Read the 2×2 formula', type: 'read', anchor: '2' },
        { id: 'read-singular', label: 'Read singular and nonsingular matrices', type: 'read', anchor: '5' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find $\\det \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$.',
            options: ['$14$', '$10$', '$5$', '$-10$'],
            answer: 1,
            explain: '$ad - bc = 3 \\cdot 4 - 1 \\cdot 2 = 10$.',
          },
          {
            id: 'q2',
            prompt: 'Which matrix is singular?',
            options: [
              '$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$',
              '$\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$',
              '$\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$',
              '$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$',
            ],
            answer: 2,
            explain: 'Its determinant is $1 \\cdot 4 - 2 \\cdot 2 = 0$: the second row is twice the first. The others give $-2$, $6$ and $-1$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the inverse of a matrix', route: '/linear-algebra/matrix', anchor: '7', minutes: 4 },
        },
      },
    },
    {
      id: 'eigenvalues',
      title: 'Eigenvalues and eigenvectors',
      route: '/linear-algebra/eigen',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'A matrix turns most vectors. The few it only stretches are its eigenvectors, and the stretch factors are its eigenvalues.',
      keyIdea: '$A\\mathbf{v} = \\lambda \\mathbf{v}$',
      outcome: 'Check whether a vector is an eigenvector and read off its eigenvalue.',
      tasks: [
        { id: 'read-idea', label: 'Read the core idea', type: 'read', anchor: '1' },
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt:
              '$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ and $\\mathbf{v} = (1, 1)$ is an eigenvector. What is its eigenvalue?',
            options: ['$1$', '$2$', '$3$', '$4$'],
            answer: 2,
            explain: '$A\\mathbf{v} = (2 + 1, \\ 1 + 2) = (3, 3) = 3\\mathbf{v}$, so the eigenvalue is $3$.',
          },
          {
            id: 'q2',
            prompt: 'Which vector is never counted as an eigenvector?',
            options: ['$(1, 0)$', '$(1, 1)$', 'The zero vector', '$(0, 1)$'],
            answer: 2,
            explain: 'The zero vector satisfies $A\\mathbf{v} = \\lambda \\mathbf{v}$ for every $\\lambda$, so it tells nothing and is excluded by definition.',
          },
        ],
        onFail: {
          review: { title: 'Review: how matrices are multiplied', route: '/linear-algebra/matrix/operations', anchor: '5', minutes: 4 },
        },
      },
    },
  ],
};

export default linearAlgebraFoundations;
