
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import SiblingsNav from '@/app/components/SiblingsNav'

import SquareOfSum from '@/app/components/algebra/identities/SquareOfSum'
import SquareOfDifference from '@/app/components/algebra/identities/SquareOfDifference'
import SquareOfTrinomial from '@/app/components/algebra/identities/SquareOfTrinomial'
import DifferenceOfSquares from '@/app/components/algebra/identities/DifferenceOfSquares'
import CubeOfSum from '@/app/components/algebra/identities/CubeOfSum'
import ProductOfBinomials from '@/app/components/algebra/identities/ProductOfBinomials'
import SquareOfMultinomial from '@/app/components/algebra/identities/SquareOfMultinomial'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import identityDiagrams from '@/app/components/algebra/identities/identityDiagrams'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'


export async function getStaticPaths() {
  const paths = [
    { params: { view: 'square-of-sum' } },
    { params: { view: 'square-of-difference' } },
    { params: { view: 'square-of-trinomial' } },
    { params: { view: 'difference-of-squares' } },
    { params: { view: 'cube-of-sum' } },
    { params: { view: 'product-of-binomials' } },
    { params: { view: 'square-of-multinomial' } },
  ]

  return { paths, fallback: false }
}


export async function getStaticProps({ params }) {

  const viewConfig = {

    'square-of-sum': {
      hubDescription: "An animated visual proof of (a + b)² = a² + 2ab + b². A square of side a + b is cut into a square a², a square b² and two a × b rectangles, so you can see where the middle term 2ab comes from. Change a and b to watch the pieces resize while the identity holds.",
      component: 'SquareOfSum',
      title: "Square of a Sum (a+b)² - Visual Proof | Learn Math Class",
      description: "Interactive visual proof of (a+b)² = a² + 2ab + b² through animated geometric dissection.",
      name: "Square of a Sum Visualization",
      url: "/algebra/visual-tools/identities/square-of-sum",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="44" height="44" fill="#85B7EB" stroke="#0C447C" stroke-width="1.2"/><rect x="52" y="8" width="20" height="44" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><rect x="8" y="52" width="44" height="20" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><rect x="52" y="52" width="20" height="20" fill="#F4C0D1" stroke="#72243E" stroke-width="1.2"/><text x="30" y="34" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">a²</text><text x="62" y="33" font-family="Georgia,serif" font-size="9" fill="#412402" text-anchor="middle" font-style="italic">ab</text><text x="30" y="66" font-family="Georgia,serif" font-size="9" fill="#412402" text-anchor="middle" font-style="italic">ab</text><text x="62" y="65" font-family="Georgia,serif" font-size="9" fill="#4B1528" text-anchor="middle" font-style="italic">b²</text></svg>`,
      h1: "Square of a Sum  (a+b)²",
      introTitle: `Visualizing (a+b)² as Four Pieces of a Square`,
      introContent: `This visualizer turns the identity $(a+b)^2 = a^2 + 2ab + b^2$ into a geometric proof you can step through. A square of side $a+b$ is built, its sides split into $a$ and $b$, internal lines extend the splits across the square, and the resulting four rectangles colour in to show exactly where each term comes from. The two $ab$ rectangles are visibly identical pieces — the source of the $2ab$ middle term that students often memorize without ever seeing.`,
      keywords: [
        "(a+b)^2",
        "square of a sum",
        "square of sum proof",
        "(a+b)^2 = a^2 + 2ab + b^2",
        "binomial square",
        "geometric proof of (a+b)^2",
        "visual algebra",
        "algebraic identity proof",
        "square of binomial",
        "expand (a+b)^2",
        "perfect square trinomial",
        "(a+b) squared",
        "FOIL visualization",
        "interactive algebra",
        "binomial expansion"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the square of a sum identity?",
          answer: "The square of a sum identity states that (a+b)^2 = a^2 + 2ab + b^2. Squaring a sum produces three terms: the squares of each part, plus twice the product of the two parts. The identity holds for any real numbers a and b."
        },
        obj2: {
          question: "Why does (a+b)^2 have a 2ab term and not just ab?",
          answer: "When a square of side a+b is divided by extending the side splits across, two equal ab rectangles appear in the layout. They sit at opposite corners of the cross. Their combined area is 2ab, not ab. The geometric proof makes this duplication visible as two identical pieces."
        },
        obj3: {
          question: "How is (a+b)^2 different from a^2 + b^2?",
          answer: "Squaring a sum is not the same as summing squares. (a+b)^2 includes an extra 2ab term that a^2 + b^2 lacks. For example, (3+4)^2 = 49 while 3^2 + 4^2 = 25; the missing 2ab = 24 accounts for the difference."
        },
        obj4: {
          question: "How do I use the square of sum identity to expand expressions?",
          answer: "Identify the two terms being squared, then apply the pattern: first term squared, plus twice the product of the two terms, plus second term squared. For example, (2x+3)^2 = (2x)^2 + 2(2x)(3) + 3^2 = 4x^2 + 12x + 9."
        },
        obj5: {
          question: "What controls does the visualizer offer?",
          answer: "Play runs the full proof animation. Step Forward and Step Back move through the four steps one at a time. Reset returns to the beginning. The Speed selector ranges from 0.5x to 2x for slowing down or speeding up the animation."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The (a+b)² Identity at a Glance`,
          content: `The [square of a sum](!/algebra/polynomials/operations#4) [identity](!/algebra/equations) is one of the foundational results of **algebra**:

$$(a+b)^2 = a^2 + 2ab + b^2$$

Squaring a sum produces a square term for each part plus a cross term that captures their interaction. The cross term is $2ab$, not just $ab$ — and that doubling is exactly what the geometric proof makes visible.

The identity appears constantly: expanding [binomials](!/algebra/polynomials#2), [completing the square](!/algebra/equations/quadratic#3), simplifying calculus [expressions](!/algebra/equations), and shortcuts for mental arithmetic. Memorising the formula is one path; seeing why it must hold turns it into something you can reconstruct anytime.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting square](!#reading-the-starting-square), [splitting each side into a and b](!#splitting-each-side-into-a-and-b), [drawing the grid cuts](!#drawing-the-grid-cuts), and [colouring the four pieces](!#colouring-the-four-pieces-in-sequence).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Square`,
          content: `Step 1 of the animation shows the object whose area we want to understand: a square with side length $a+b$. Inside the square the label $(a+b)^2$ floats in the centre, and dimension marks along the top and left edges read "$a+b$". Both edges are the same length because the figure is a square — that is the only fact we will use throughout the proof.

The square's area is $(a+b) \\times (a+b) = (a+b)^2$. That is one expression for the area. The proof's whole task is to find a second expression for the same area, broken into pieces, and conclude that the two expressions must be equal.

Nothing has been cut, marked, or rearranged yet. The starting state is the cleanest possible illustration of the identity's left-hand side.`,
          before: ``,
          after: `The frozen frame shows the visualizer's concrete choice of numbers: the square is drawn with $a = 5$ and $b = 3$ grid units, so every later piece will have honest proportions — the $a^2$ block really will be about three times the area of $b^2$. Working with a specific-but-unlabeled scale is the quiet trick of all dissection proofs: the picture is one example, but nothing in the argument uses the numbers, so the conclusion holds for every $a$ and $b$.

From here the proof is three moves long: [split the sides](!#splitting-each-side-into-a-and-b), cut, and add up the pieces.`,
          link: '',
        },

        obj3: {
          title: `Splitting Each Side into a and b`,
          content: `Step 2 marks the split point on each side. Two amber tick marks appear on the top edge and the left edge, dividing each side into a segment of length $a$ followed by a segment of length $b$. The dimension labels reorganise: the original "$a+b$" stays, but new labels "$a$" and "$b$" appear closer to the edge to show the split clearly.

This step is purely organisational. No area has been added, removed, or moved — the square is identical to step 1. What has changed is how we describe its boundary. Each edge is now seen as two segments of known length rather than one segment of length $a+b$.

The split is the only setup the proof needs. From here, dropping perpendiculars from the tick marks will partition the interior into pieces with sides we can compute.`,
          before: ``,
          after: `Note the deliberate bookkeeping in the frozen frame: the combined "$a + b$" dimension slides outward rather than disappearing, so both descriptions of each edge — one segment or two — stay on screen simultaneously. That redundancy **is** the proof's engine: the left-hand side of the identity lives in the outer label, the right-hand side will live in the inner ones.

The amber tick marks are the only new geometry. Everything else in [the next step](!#drawing-the-grid-cuts) is determined by them.`,
          link: '',
        },

        obj4: {
          title: `Drawing the Grid Cuts`,
          content: `Step 3 extends the splits across the square. A vertical line drops from the top tick mark, and a horizontal line extends from the left tick mark. The two cuts meet inside the square and divide it into exactly four rectangles arranged as a 2×2 grid.

The four pieces are not yet coloured — they exist only as outlines. This emphasises that the dissection itself, not the final colours, is what proves the identity. Total area is unchanged: the four rectangles together still make up the original $(a+b)^2$ square.

Now each piece has known side lengths. The top-left piece has dimensions $a \\times a$. The bottom-right piece has dimensions $b \\times b$. The top-right and bottom-left pieces each have dimensions $a \\times b$ — and they are the same dimensions, just in different orientations.`,
          before: ``,
          after: `The uncolored outlines in the frozen frame are the proof at its most honest: four rectangles whose dimensions can be read off the edge labels, and nothing else. This is also the frame that connects the geometry to FOIL — each of the four cells is one of the four products in $(a+b)(a+b)$, laid out as a multiplication grid.

The colours arrive in [the final step](!#colouring-the-four-pieces-in-sequence), but the identity is already decided here; colouring only announces it.`,
          link: '',
        },

        obj5: {
          title: `Colouring the Four Pieces in Sequence`,
          content: `Step 4 fills the four rectangles with colour and labels in a deliberate order, so each term of the right-hand side enters the picture one at a time:

• The top-left rectangle fills blue and is labelled $a^2$ — its sides are both $a$, so its area is $a \\times a = a^2$.

• The bottom-right rectangle fills pink and is labelled $b^2$ — its sides are both $b$, area $b^2$.

• The top-right and bottom-left rectangles fill amber simultaneously and are both labelled $ab$ — each has sides $a$ and $b$, area $ab$. Two identical pieces, each contributing $ab$, are added at the same time on purpose: this is where the $2ab$ comes from.

Adding the four areas: $a^2 + ab + ab + b^2 = a^2 + 2ab + b^2$. The same square that has area $(a+b)^2$ also has area $a^2 + 2ab + b^2$. The identity follows by area conservation.`,
          before: ``,
          after: `The frozen frame is the completed proof and the page's best answer to the classic error of writing $a^2 + b^2$: the two amber rectangles are simply **there**, occupying real area that any expansion must account for. Cover them with a thumb and you are looking at the wrong identity.

The simultaneous colouring of the two $ab$ pieces — deliberately staged as one event in the animation — is what earns the coefficient: they are one term because they are one kind of piece, counted twice.`,
          link: '',
        },

        obj6: {
          title: `Why the Middle Term is 2ab, Not ab`,
          content: `The most common error in expanding $(a+b)^2$ is writing $a^2 + b^2$ — dropping the $2ab$ middle term entirely. The visualizer prevents this error by making the source of the doubling spatially obvious. Two amber rectangles, identical in shape and size, sit at diagonally opposite corners of the dissected square. Their areas are added together to produce $2ab$.

The same fact emerges from algebraic expansion. Multiplying $(a+b)(a+b)$ via FOIL gives $a \\cdot a + a \\cdot b + b \\cdot a + b \\cdot b$. The middle two products $ab$ and $ba$ are equal, so they combine into $2ab$. The geometry corresponds exactly: each FOIL cross product matches one of the two amber rectangles.

Whichever path you take — area dissection or symbol expansion — the doubling is unavoidable. The $2$ is not a memorisation trick; it is the count of identical pieces.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Five controls drive the animation:

• **Play** runs the full proof end-to-end. Each step animates, then briefly pauses before the next begins. When the final step finishes the playback stops automatically.

• **Pause** halts whatever animation is currently in progress without losing position.

• **Step Forward** and **Step Back** advance or reverse one step at a time, useful for studying a specific transition closely or pointing out details in a classroom setting.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** controls animation speed across all transitions, from 0.5× (slow, good for first viewing) to 2× (fast, good for review). The default 1× is calibrated so the algebra and the geometry move at a comfortable reading pace.

The right panel shows the four written steps. Each step is greyed out until reached and highlighted as the animation enters it.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers including this one.

[Square of a Multinomial](!/algebra/visual-tools/identities/square-of-multinomial) — Visual proof of $(a+b+c+d)^2$ for any number of terms, drawn for 2 to 10: an n × n grid of squares and twin pairs.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — Visual proof of $(a+b)(c+d) = ac + ad + bc + bd$: a rectangle cut into four pieces.

[Cube of a Sum](!/algebra/visual-tools/identities/cube-of-sum) — Visual proof of $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: a cube cut into eight blocks.

[Square of a Difference](!/algebra/visual-tools/identities/square-of-difference) — Visual proof of $(a-b)^2 = a^2 - 2ab + b^2$. Same identity family with a sign flip.

[Square of a Trinomial](!/algebra/visual-tools/identities/square-of-trinomial) — Extension to three terms: $(a+b+c)^2$ as a 3×3 grid.

[Difference of Squares](!/algebra/visual-tools/identities/difference-of-squares) — Factors $a^2 - b^2$ into $(a+b)(a-b)$ via slice and rearrange.

[Powers Table](!/algebra/visual-tools/powers-table) — Reference table of integer [powers](!/algebra/powers), useful for computing $(a+b)^2$ at specific values.

**Polynomials** — Theory of polynomial expansion and [standard form](!/algebra/equations), in which the square of a sum identity plays a constant role.`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

    'square-of-difference': {
      hubDescription: "An animated visual proof of (a − b)² = a² − 2ab + b². Starting from a square of side a, the tool removes two a × b strips and adds back the overlap b², so you can see why b² is added at the end. Change a and b to watch the pieces resize while the identity holds.",
      component: 'SquareOfDifference',
      title: "Square of a Difference (a-b)² - Visual Proof | Learn Math Class",
      description: "Interactive visual proof of (a-b)² = a² - 2ab + b² through animated geometric dissection.",
      name: "Square of a Difference Visualization",
      url: "/algebra/visual-tools/identities/square-of-difference",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="64" height="20" fill="#FAC775" fill-opacity="0.75" stroke="#854F0B" stroke-width="1"/><rect x="52" y="8" width="20" height="64" fill="#FAC775" fill-opacity="0.75" stroke="#854F0B" stroke-width="1"/><rect x="52" y="8" width="20" height="20" fill="#ED93B1" stroke="#72243E" stroke-width="1.2"/><text x="62" y="22" font-family="Georgia,serif" font-size="9" fill="#4B1528" text-anchor="middle" font-style="italic" font-weight="bold">b²</text><text x="30" y="55" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">(a−b)²</text></svg>`,
      h1: "Square of a Difference  (a-b)²",
      introTitle: `Visualizing (a-b)² as a Sum-Minus-Overlap`,
      introContent: `This visualizer turns the identity $(a-b)^2 = a^2 - 2ab + b^2$ into a geometric argument you can step through. Starting from a square of side $a$, two $ab$ strips are laid down to cover most of it. The strips overlap on a small $b^2$ corner, which has been counted twice and must be subtracted. What remains uncovered is the $(a-b)^2$ square — and the equation falls out of summing the pieces correctly.`,
      keywords: [
        "(a-b)^2",
        "square of a difference",
        "square of difference proof",
        "(a-b)^2 = a^2 - 2ab + b^2",
        "binomial square",
        "geometric proof of (a-b)^2",
        "visual algebra",
        "algebraic identity proof",
        "square of binomial difference",
        "expand (a-b)^2",
        "perfect square trinomial",
        "(a-b) squared",
        "subtraction binomial square",
        "interactive algebra",
        "binomial expansion"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the square of a difference identity?",
          answer: "The square of a difference identity states that (a-b)^2 = a^2 - 2ab + b^2. The middle term is negative, but the b^2 term remains positive because squaring any real number produces a non-negative result. The identity holds for all real a and b."
        },
        obj2: {
          question: "Why is the middle term negative but b^2 is positive?",
          answer: "The negative middle term comes from the cross products in the FOIL expansion: (a-b)(a-b) yields one a-times-a, two a-times-negative-b, and one negative-b-times-negative-b. The two cross products give -2ab, while the final product of two negatives gives positive b^2."
        },
        obj3: {
          question: "How does the geometric proof handle the negative term?",
          answer: "The proof lays down two ab strips that cover an a-square. The strips overlap on a b-by-b corner, so b^2 has been covered twice. The empty part of the corner is the (a-b)^2 region. Solving the area equation a^2 = 2ab - b^2 + (a-b)^2 gives (a-b)^2 = a^2 - 2ab + b^2."
        },
        obj4: {
          question: "How do I expand expressions like (3x-5)^2?",
          answer: "Apply the pattern: first term squared, minus twice the product, plus second term squared. So (3x-5)^2 = (3x)^2 - 2(3x)(5) + 5^2 = 9x^2 - 30x + 25. Always check the sign: only the middle term is negative; both squared terms stay positive."
        },
        obj5: {
          question: "What is the relationship between (a+b)^2 and (a-b)^2?",
          answer: "Both identities have the same outer terms a^2 and b^2 but differ in the middle: (a+b)^2 has +2ab while (a-b)^2 has -2ab. Adding the two identities gives 2a^2 + 2b^2; subtracting them gives 4ab. These relationships are useful in algebraic manipulations."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The (a-b)² Identity at a Glance`,
          content: `The [square of a difference](!/algebra/polynomials/operations#4) [identity](!/algebra/equations) reads:

$$(a-b)^2 = a^2 - 2ab + b^2$$

The right-hand side has the same outer terms $a^2$ and $b^2$ as the square-of-a-sum identity, but the middle term is negative. The minus sign is the only difference, and tracking where it comes from is exactly what the visual proof clarifies.

Forgetting the minus sign or mishandling it is a frequent source of error. Seeing the geometry behind it — overlapping strips that cover the same patch twice — turns a sign rule into a counting argument that is hard to misremember.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting square](!#reading-the-starting-square), [marking the b² corner](!#marking-the-b-squared-corner), [the two overlapping strips](!#two-ab-strips-with-an-overlap), and [the discard step](!#the-discard-step).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Square`,
          content: `Step 1 of the animation shows a square of side $a$, labelled $a^2$ in the centre. Dimension marks on the top and left edges read "$a$". The visual is identical to the starting frame of the difference-of-squares proof, and that is intentional: many algebraic identities begin from the same plain square and then take it apart in different ways.

The square's area is $a \\times a = a^2$. This is the quantity we will decompose. Unlike the square-of-a-sum proof, where the goal was to expand $(a+b)^2$ into pieces, here we begin from $a^2$ and work toward an [expression](!/algebra/equations) involving $(a-b)^2$.`,
          before: ``,
          after: `The direction of the argument is the thing to fix in mind at this frame: the target quantity $(a-b)^2$ is **smaller** than what is on screen, so the proof will proceed by covering and correcting rather than by cutting cleanly. The visualizer draws the square with $a = 7$ and $b = 3$ units, leaving a $4 \\times 4$ target square comfortably visible inside.

The next frame, [marking the b² corner](!#marking-the-b-squared-corner), sets the split that everything else references.`,
          link: '',
        },

        obj3: {
          title: `Marking the b² Corner`,
          content: `Step 2 marks a small pink square of side $b$ in the upper-right corner. The dimension labels on the top edge and left edge update to show the split: the top edge becomes "$a-b$" then "$b$"; the left edge becomes "$b$" then "$a-b$". The original "$a$" labels remain, slid further out to indicate the total side length.

The marked $b^2$ corner is not yet doing any work in the proof — it is a reference. The point of marking it is to label the split in a way that lets the upcoming strips be described precisely. Each side of the square is now seen as two segments: one of length $a-b$ and one of length $b$.

The $b^2$ patch will reappear in the next step as the place where two strips overlap. Its role is structural, not decorative.`,
          before: ``,
          after: `The frozen frame is worth comparing against the same step in the difference-of-squares proof: an identical pink corner in an identical position, about to play a completely different role. There the corner is **removed**; here it stays put and becomes the overlap witness. Two proofs, one marked square, two destinies — a good reminder that a diagram's meaning lives in the argument, not the picture.

The double edge-labelling ($b$ and $a-b$ inside, $a$ slid outside) carries both descriptions of the side at once, exactly as [the strips step](!#two-ab-strips-with-an-overlap) will require.`,
          link: '',
        },

        obj4: {
          title: `Two ab Strips with an Overlap`,
          content: `Step 3 lays down two $ab$ strips that together cover most of the square:

• A horizontal strip of dimensions $a \\times b$ runs along the top of the square (sides $a$ and $b$, area $ab$).

• A vertical strip of dimensions $b \\times a$ runs down the right side (sides $b$ and $a$, area $ab$).

The two strips overlap exactly on the upper-right $b \\times b$ corner. The pink $b^2$ patch is the overlap region — a single $b \\times b$ square covered by both strips at once. The remaining uncovered region is a square of side $a-b$ in the lower-left, with area $(a-b)^2$.

Counting areas naively gives $ab + ab = 2ab$, but this double-counts the overlap. The corrected total of the covered region is $2ab - b^2$. The whole $a \\times a$ square equals the covered region plus the uncovered $(a-b)^2$:

$$a^2 = (2ab - b^2) + (a-b)^2$$`,
          before: ``,
          after: `In the frozen frame the $(a-b)^2$ square in the lower-left already announces itself with its own label and a dashed outline — the proof's destination visible before the algebra arrives. Both strips sit in place, and the pink $b^2$ patch is doing double duty exactly where they cross.

This is the identity's entire content in one still image; [the discard step](!#the-discard-step) only pulls the strips apart so the double-counting can be **seen** instead of asserted.`,
          link: '',
        },

        obj5: {
          title: `The Discard Step`,
          content: `Step 4 makes the overlap correction explicit. The top strip lifts upward off the square and the right strip slides outward to the right, so each strip can be inspected on its own. A red X mark appears on one copy of the $b^2$ overlap with a "discard" label, indicating that this piece of area was counted by both strips and needs to be subtracted out. The animation then oscillates back and forth — strips together, strips apart — driving home the relationship.

Solving the area [equation](!/algebra/equations) $a^2 = 2ab - b^2 + (a-b)^2$ for $(a-b)^2$:

$$(a-b)^2 = a^2 - 2ab + b^2$$

The minus sign in front of $2ab$ is the strip-overlap correction. The plus sign in front of $b^2$ is the rebate that compensates for double-subtracting the overlap when we wrote $-2ab$. Both signs are forced by the geometry; neither is a memorisation rule.`,
          before: ``,
          after: `The frozen frame captures the exploded extreme of the oscillation: the top strip lifted clear (carrying its copy of the $b^2$ corner), the right strip slid out with its overlap copy already discarded, and the $(a-b)^2$ square holding its ground. Read the separated inventory left to right and the equation assembles itself: one $(a-b)^2$, two $ab$ strips, one $b^2$ counted once too often.

In the live tool the pieces breathe apart and together continuously — freezing at maximum separation trades the motion for the clearest single reading of the count.`,
          link: '',
        },

        obj6: {
          title: `Why the Signs Land Where They Do`,
          content: `The identity has three terms with three different sign behaviours, each tied directly to the geometric construction:

• **$a^2$ is positive** — this is the area of the square we started with.

• **$-2ab$ is negative** — the two strips together have area $2ab$, but this is too much because of the overlap; subtracting accounts for the fact that the strips don't really tile the square cleanly.

• **$+b^2$ is positive** — the overlap region was counted twice in $2ab$, so when we subtract $2ab$ we have removed it once too many; adding $b^2$ back compensates.

This three-term structure is the simplest case of inclusion-exclusion: when two regions overlap, the size of their union is "size of A + size of B − size of overlap." The square-of-a-difference identity is exactly that principle dressed in algebra.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Five controls drive the animation:

• **Play** runs the full proof. After step 4 finishes, the strips oscillate apart-and-together to keep the discard idea visible without freezing the screen.

• **Pause** stops the current animation, including the stage-4 oscillation, in place.

• **Step Forward** and **Step Back** move through steps 1–4 one at a time. Use these to study the marking and overlap separately from the discard correction.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** ranges from 0.5× to 2×. The default 1× lets the strip motion read clearly while still keeping the proof brisk.

The right panel shows the four written steps with the current step highlighted as the animation progresses.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers.

[Algebraic Identities](!/algebra/identities) — The lesson that states and proves all of the identities, this one included.

[Square of a Multinomial](!/algebra/visual-tools/identities/square-of-multinomial) — Visual proof of $(a+b+c+d)^2$ for any number of terms, drawn for 2 to 10: an n × n grid of squares and twin pairs.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — Visual proof of $(a+b)(c+d) = ac + ad + bc + bd$: a rectangle cut into four pieces.

[Cube of a Sum](!/algebra/visual-tools/identities/cube-of-sum) — Visual proof of $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: a cube cut into eight blocks.

[Square of a Sum](!/algebra/visual-tools/identities/square-of-sum) — Companion proof of $(a+b)^2 = a^2 + 2ab + b^2$. Same form, opposite sign on the middle term.

[Difference of Squares](!/algebra/visual-tools/identities/difference-of-squares) — Factors $a^2 - b^2$ into $(a+b)(a-b)$. Useful next step after this identity.

[Square of a Trinomial](!/algebra/visual-tools/identities/square-of-trinomial) — Extension to three terms: $(a+b+c)^2$.

**Polynomials** — Theory of polynomial expansion, where this identity is one of the standard tools.

**Factoring** — Recognising [perfect square trinomials](!/algebra/polynomials/factoring#7) of the form $a^2 - 2ab + b^2$ allows them to be re-factored as $(a-b)^2$.`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

    'square-of-trinomial': {
      hubDescription: "An animated visual proof of (a + b + c)² = a² + b² + c² + 2ab + 2ac + 2bc. A square of side a + b + c is split into a 3 × 3 grid of pieces: three squares on the diagonal and three matching pairs of rectangles, which give the doubled terms.",
      component: 'SquareOfTrinomial',
      title: "Square of a Trinomial (a+b+c)² - Visual Proof | Learn Math Class",
      description: "Interactive visual proof of (a+b+c)² expansion through a 3x3 grid of pieces.",
      name: "Square of a Trinomial Visualization",
      url: "/algebra/visual-tools/identities/square-of-trinomial",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="22" height="22" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><rect x="30" y="8" width="18" height="22" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><rect x="48" y="8" width="24" height="22" fill="#F0997B" stroke="#712B13" stroke-width="1"/><rect x="8" y="30" width="22" height="18" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><rect x="30" y="30" width="18" height="18" fill="#97C459" stroke="#27500A" stroke-width="1"/><rect x="48" y="30" width="24" height="18" fill="#AFA9EC" stroke="#3C3489" stroke-width="1"/><rect x="8" y="48" width="22" height="24" fill="#F0997B" stroke="#712B13" stroke-width="1"/><rect x="30" y="48" width="18" height="24" fill="#AFA9EC" stroke="#3C3489" stroke-width="1"/><rect x="48" y="48" width="24" height="24" fill="#F4C0D1" stroke="#72243E" stroke-width="1"/><text x="19" y="22" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">a²</text><text x="39" y="42" font-family="Georgia,serif" font-size="8" fill="#173404" text-anchor="middle" font-style="italic">b²</text><text x="60" y="64" font-family="Georgia,serif" font-size="8" fill="#4B1528" text-anchor="middle" font-style="italic">c²</text></svg>`,
      h1: "Square of a Trinomial  (a+b+c)²",
      introTitle: `Visualizing (a+b+c)² as a 3×3 Grid`,
      introContent: `This visualizer extends the square-of-a-sum dissection to three terms. A square of side $a+b+c$ is split into nine rectangles arranged as a 3×3 grid: three squared terms on the diagonal and six cross-product rectangles in three matched pairs. The full identity $(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ falls out of summing the nine pieces — and the explosion view at the end separates them so each one can be seen on its own.`,
      keywords: [
        "(a+b+c)^2",
        "square of trinomial",
        "trinomial squared",
        "(a+b+c)^2 expansion",
        "a^2+b^2+c^2+2ab+2ac+2bc",
        "trinomial square proof",
        "visual algebra",
        "algebraic identity proof",
        "3x3 grid algebra",
        "geometric proof of trinomial square",
        "interactive algebra",
        "polynomial expansion",
        "trinomial expansion",
        "perfect square trinomial",
        "expand (a+b+c)^2"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the square of a trinomial identity?",
          answer: "The square of a trinomial identity states that (a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc. Squaring a sum of three terms produces six terms: three squared terms and three doubled cross products, one for each pair of original terms."
        },
        obj2: {
          question: "Why are there exactly six terms in the expansion?",
          answer: "A 3x3 grid has nine cells, but the three off-diagonal cross-product pairs are equal: ab equals ba, ac equals ca, and bc equals cb. So the nine cells collapse to six distinct values: three diagonal squared terms and three doubled cross products."
        },
        obj3: {
          question: "How does this generalize the (a+b)^2 identity?",
          answer: "The square-of-a-sum builds a 2x2 grid: two squares (a^2, b^2) and two equal ab rectangles producing 2ab. The trinomial extends this to a 3x3 grid: three squares on the diagonal and three doubled cross products. The pattern continues: squaring a sum of n terms produces an n-by-n grid with n diagonal squares and n(n-1)/2 doubled cross products."
        },
        obj4: {
          question: "How do I expand expressions like (x+2y+3)^2?",
          answer: "Apply the pattern: square each term, then add twice the product of every pair. So (x+2y+3)^2 = x^2 + (2y)^2 + 3^2 + 2(x)(2y) + 2(x)(3) + 2(2y)(3) = x^2 + 4y^2 + 9 + 4xy + 6x + 12y."
        },
        obj5: {
          question: "What does the explosion view at the end show?",
          answer: "After step 3, the nine grid pieces oscillate outward from the center and back. Pulled apart, you can see each of the nine cells as a distinct piece and verify that the pairs ab, ac, and bc each appear twice. The motion makes the symmetry of the 3x3 layout visible without the cells being crowded together."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The (a+b+c)² Identity at a Glance`,
          content: `The square of a [trinomial](!/algebra/polynomials#2) [identity](!/algebra/equations) expands the square of a three-term sum:

$$(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$$

Three squared terms cover the diagonal of the expansion. Three cross-product terms cover the off-diagonal pairs, each appearing with a [coefficient](!/algebra/equations) of $2$. Six terms total — fewer than the nine you might initially expect, because cross products like $ab$ and $ba$ are equal and combine.

This identity is the natural step beyond $(a+b)^2$. The same dissection logic that proves the [binomial](!/algebra/polynomials#2) case extends with no modification: more terms, more pieces, same area-conservation argument.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting square](!#reading-the-starting-square), [splitting each side into three segments](!#splitting-each-side-into-three-segments), [building the 3×3 grid](!#building-the-3x3-grid), and [the explosion view](!#the-explosion-view).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Square`,
          content: `Step 1 of the animation shows a square of side $a+b+c$, with $(a+b+c)^2$ floating as a centred label and dimension marks "$a+b+c$" along the top and left edges. The square's area is $(a+b+c) \\times (a+b+c) = (a+b+c)^2$ — the quantity to be decomposed.

The starting frame is intentionally similar to the $(a+b)^2$ frame, just with one more term in the side length. The next steps will show that the structural argument is identical to the binomial case, only with a 3×3 grid replacing the 2×2 grid.`,
          before: ``,
          after: `The visualizer picks $a = 4$, $b = 2$, $c = 3$ — three visibly different segment lengths, so the nine future cells will all have distinct, readable proportions. Deliberately unequal segments matter here more than in the binomial case: with nine cells coming, equal splits would make the grid look like a tic-tac-toe board and hide which cell is which product.

One extra term costs nothing structurally, and that is this frame's real message: the side is longer, the square is bigger, and the argument ahead — [split](!#splitting-each-side-into-three-segments), cut, add — is unchanged.`,
          link: '',
        },

        obj3: {
          title: `Splitting Each Side into Three Segments`,
          content: `Step 2 splits each side of the square into three labelled segments: $a$, then $b$, then $c$. Both the top and left edges show this three-way split, and the dimension labels rearrange to display each segment separately while still showing the full "$a+b+c$" total.

The labels on the top and left edges read $a$, $b$, $c$ in the same order. This consistent labelling is essential for the next step: when the grid lines are drawn, the cell at row $i$, column $j$ will have dimensions equal to the $i$th segment by the $j$th segment — and the labelling makes those dimensions immediately readable.

No area has been added or removed. The square is still the same square; only its boundary description has been refined.`,
          before: ``,
          after: `The frozen frame shows six small dimension labels — $a$, $b$, $c$ twice over — plus the two combined "$a+b+c$" labels slid outward, all coexisting. That is the same double-bookkeeping the binomial proof used, scaled up: the outer labels hold the left-hand side of the identity, the inner ones are about to generate the right.

Row-and-column indexing starts paying off in [the next frame](!#building-the-3x3-grid): cell $(i, j)$ will have the $i$th segment for height and the $j$th for width, no further thought required.`,
          link: '',
        },

        obj4: {
          title: `Building the 3×3 Grid`,
          content: `Step 3 fills in the dissection. Two vertical lines drop from the $a$/$b$ and $b$/$c$ tick marks on the top edge. Two horizontal lines extend from the $a$/$b$ and $b$/$c$ tick marks on the left edge. Together they partition the square into nine rectangles arranged as a 3×3 grid.

Each cell takes a colour and a label according to its dimensions:

• **Diagonal cells** (top-left, centre, bottom-right) are squares with sides $a$, $b$, $c$ respectively. They are labelled $a^2$, $b^2$, $c^2$, each in a unique colour.

• **Off-diagonal cells** are rectangles. The top-middle and middle-left both have dimensions $a$ and $b$ and are labelled $ab$. The top-right and bottom-left both have dimensions $a$ and $c$ and are labelled $ac$. The middle-right and bottom-middle both have dimensions $b$ and $c$ and are labelled $bc$. Each off-diagonal pair shares a colour to emphasise that the two cells in a pair are equal.`,
          before: ``,
          after: `The frozen grid rewards a minute of deliberate reading: find the diagonal ($a^2$, $b^2$, $c^2$ in blue, pink, green), then verify each off-diagonal colour appears exactly twice, mirrored across the diagonal. That mirror symmetry **is** the commutativity of multiplication drawn as geometry — cell $(i,j)$ and cell $(j,i)$ are the same rectangle rotated.

The six colours for six distinct products also preview the answer's shape: six terms, three of them doubled. [The explosion view](!#the-explosion-view) pulls the nine pieces apart so the count can be made piece by piece.`,
          link: '',
        },

        obj5: {
          title: `The Explosion View`,
          content: `Step 4 visually separates the nine pieces with an oscillating explosion. Every cell drifts outward from the centre of the square, gaps opening between rows and columns, then drifts back together. The motion repeats so the layout can be read in either configuration.

Pulled apart, the nine cells become individually inspectable. The three diagonal squares stand out: $a^2$, $b^2$, $c^2$ in their distinct colours. The three off-diagonal pairs now read clearly as twin pieces: two $ab$ rectangles, two $ac$ rectangles, two $bc$ rectangles, each pair sharing a colour. Adding all nine areas:

$$a^2 + b^2 + c^2 + ab + ab + ac + ac + bc + bc$$

$$= a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$$

The total area equals $(a+b+c)^2$ from the original square, so:

$$(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$$`,
          before: ``,
          after: `The frozen frame holds the explosion at full separation — each cell pushed outward along its own line from the centre, gaps open, every label readable. This is the counting configuration: nine separate pieces, and the tally $3 + 3 \\times 2$ terms performable by pointing.

A generalization is visible from here at no extra cost: an $n$-term sum squared would give an $n \\times n$ grid — $n$ diagonal squares and $\\binom{n}{2}$ mirrored pairs. The trinomial is simply the first case where the grid is big enough to make that pattern unmistakable.`,
          link: '',
        },

        obj6: {
          title: `Why Each Cross Product is Doubled`,
          content: `The 3×3 grid has nine cells but produces only six distinct [expression](!/algebra/equations) values. The reason is symmetry: the cell at row $i$, column $j$ has dimensions equal to the $i$th and $j$th segments, but the cell at row $j$, column $i$ has the same dimensions in the opposite orientation. They are different geometric pieces in different positions, but they have the same area.

Specifically:

• Top-middle cell has dimensions $a \\times b$. Middle-left cell has dimensions $b \\times a$. Same area $ab$.

• Top-right has dimensions $a \\times c$. Bottom-left has dimensions $c \\times a$. Same area $ac$.

• Middle-right has dimensions $b \\times c$. Bottom-middle has dimensions $c \\times b$. Same area $bc$.

Three pairs of equal cells produce the three doubled cross products. The symmetry is purely geometric — it follows from the commutativity of multiplication, $xy = yx$, manifested as area-preserving rotation of a rectangle.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Five controls drive the animation:

• **Play** runs the full proof. After step 3 fills the grid, step 4 starts the perpetual explode-and-reform oscillation that reveals the nine pieces individually.

• **Pause** stops the current animation, including the stage-4 oscillation, in place.

• **Step Forward** and **Step Back** move through the four steps. Forward from step 3 starts the oscillation; Back from step 3 returns to the unfilled grid.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** controls all transitions and the explosion oscillation, from 0.5× to 2×. The grid is more readable at slower speeds; the oscillation is more dramatic at faster speeds.

The right panel lists the four written steps with the current step highlighted.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers.

[Algebraic Identities](!/algebra/identities) — The lesson that states and proves all of the identities, this one included.

[Square of a Multinomial](!/algebra/visual-tools/identities/square-of-multinomial) — Visual proof of $(a+b+c+d)^2$ for any number of terms, drawn for 2 to 10: an n × n grid of squares and twin pairs.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — Visual proof of $(a+b)(c+d) = ac + ad + bc + bd$: a rectangle cut into four pieces.

[Cube of a Sum](!/algebra/visual-tools/identities/cube-of-sum) — Visual proof of $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: a cube cut into eight blocks.

[Square of a Sum](!/algebra/visual-tools/identities/square-of-sum) — The 2×2 case of the same dissection logic. Recommended starting point if the trinomial proof feels dense.

[Square of a Difference](!/algebra/visual-tools/identities/square-of-difference) — The signed companion: $(a-b)^2 = a^2 - 2ab + b^2$.

[Difference of Squares](!/algebra/visual-tools/identities/difference-of-squares) — Factors $a^2 - b^2$. Same family of two-term identities.

**Polynomials** — Theory of polynomial expansion, in which the trinomial square is a standard tool for higher-degree manipulations.

[Powers Table](!/algebra/visual-tools/powers-table) — Reference for integer [powers](!/algebra/powers), useful when checking trinomial expansions at specific values.`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

    'difference-of-squares': {
      hubDescription: "An animated visual proof of a² − b² = (a + b)(a − b). A small square b² is cut out of a large square a², and the remaining L-shape is sliced and rearranged into a single rectangle with sides a + b and a − b.",
      component: 'DifferenceOfSquares',
      title: "Difference of Squares a² - b² - Visual Proof | Learn Math Class",
      description: "Interactive visual proof of a² - b² = (a+b)(a-b) through geometric slice and rearrange.",
      name: "Difference of Squares Visualization",
      url: "/algebra/visual-tools/identities/difference-of-squares",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M 8 8 L 72 8 L 72 28 L 52 28 L 52 72 L 8 72 Z" fill="#85B7EB" stroke="#0C447C" stroke-width="1.2"/><rect x="52" y="8" width="20" height="20" fill="none" stroke="#993556" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="52" y1="8" x2="72" y2="28" stroke="#993556" stroke-width="1" opacity="0.6"/><line x1="72" y1="8" x2="52" y2="28" stroke="#993556" stroke-width="1" opacity="0.6"/><text x="30" y="48" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">a²−b²</text><text x="62" y="22" font-family="Georgia,serif" font-size="8" fill="#4B1528" text-anchor="middle" font-style="italic">b²</text></svg>`,
      h1: "Difference of Squares  a² − b²",
      introTitle: `Visualizing a² − b² as a Cut-and-Rearrange Rectangle`,
      introContent: `This visualizer turns the factoring identity $a^2 - b^2 = (a+b)(a-b)$ into a slice-and-rearrange proof. A small square of side $b$ is removed from a square of side $a$, leaving an L-shape. The L is split horizontally into two rectangles; the upper strip lifts, rotates 90°, and drops next to the lower rectangle. The result is a rectangle of dimensions $(a+b)$ by $(a-b)$, exactly the factored form.`,
      keywords: [
        "a^2 - b^2",
        "difference of squares",
        "difference of squares proof",
        "a^2 - b^2 = (a+b)(a-b)",
        "factoring difference of squares",
        "geometric proof difference of squares",
        "visual algebra",
        "algebraic identity proof",
        "factor a^2 - b^2",
        "interactive algebra",
        "polynomial factoring",
        "binomial factoring",
        "(a+b)(a-b)",
        "slice and rearrange proof",
        "algebraic factoring"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the difference of squares identity?",
          answer: "The difference of squares identity states that a^2 - b^2 = (a+b)(a-b). Any expression of the form one square minus another square factors into the sum of the two roots times the difference of the two roots. The identity holds for all real a and b."
        },
        obj2: {
          question: "Why does the slice-and-rearrange proof work?",
          answer: "Cutting a small b^2 square from a large a^2 square leaves an L-shape with area a^2 - b^2. Slicing the L into two rectangles and rearranging them into a single rectangle preserves total area but creates a new shape with sides (a+b) and (a-b). The resulting rectangle's area equals the original L's area, giving (a+b)(a-b) = a^2 - b^2."
        },
        obj3: {
          question: "How do I factor an expression like x^2 - 25?",
          answer: "Recognize that x^2 - 25 is a difference of two squares: x^2 - 5^2. Apply the identity directly: x^2 - 25 = (x+5)(x-5). The pattern works whenever both terms are perfect squares and one is subtracted from the other."
        },
        obj4: {
          question: "Why is there no a^2 + b^2 factoring identity over real numbers?",
          answer: "Sums of squares like x^2 + 25 do not factor over the real numbers because the geometric construction does not have a real analogue: removing a positive area from another positive area is fine, but adding two positive squares produces a shape that cannot be cut and rearranged into a rectangle with real-valued sides. Sums of squares only factor when complex numbers are allowed."
        },
        obj5: {
          question: "What can I use the difference of squares identity for?",
          answer: "Common applications include: factoring polynomials to find roots; simplifying fractions where the difference of squares appears; mental arithmetic shortcuts (such as 99 times 101 equals 100^2 - 1^2 equals 9999); and rationalizing denominators that contain a difference of square roots."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The a² − b² Identity at a Glance`,
          content: `The [difference of squares](!/algebra/polynomials/factoring#6) [identity](!/algebra/equations) is a [factoring](!/algebra/polynomials/factoring) rule:

$$a^2 - b^2 = (a+b)(a-b)$$

The left side is one square minus another. The right side is a product of two [binomials](!/algebra/polynomials#2) — the sum and the difference of the two original quantities. Recognising a difference of squares immediately yields a factorisation, which is one of the most useful single moves in elementary algebra.

The visual proof works backwards from the geometry: instead of multiplying $(a+b)(a-b)$ by FOIL and watching the cross terms cancel, we start with the area $a^2 - b^2$ and physically rearrange it into a rectangle of dimensions $(a+b)$ by $(a-b)$. The factorisation is then read directly off the rearranged shape.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting square](!#reading-the-starting-square), [marking the b² removal](!#marking-the-b-squared-removal), [splitting the L-shape](!#splitting-the-l-shape-into-two-rectangles), and [lift, rotate, and place](!#lift-rotate-and-place).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Square`,
          content: `Step 1 of the animation shows a square of side $a$, with the central label $a^2$ and dimension labels along the top and left. This is the larger of the two squares whose difference we want to compute. Its area is the quantity $a^2$ that appears as the first term of the identity.

Nothing has been cut or removed. The starting state simply establishes the larger square. The proof's first move will be to mark a small square inside it that we plan to remove.`,
          before: ``,
          after: `Like its sibling proofs, the frame runs on concrete proportions — $a = 7$, $b = 3$ — chosen so the pieces to come stay chunky and readable: the L-shape will keep most of the square's area, and the final rectangle will be a satisfying $10 \\times 4$.

This proof is the family's only **factoring** argument: instead of expanding a square into pieces, it will reshape a difference into a product. The direction shows immediately in [the next frame](!#marking-the-b-squared-removal), where area is marked for removal rather than for labelling.`,
          link: '',
        },

        obj3: {
          title: `Marking the b² Removal`,
          content: `Step 2 marks an amber $b^2$ square in the upper-right corner of the larger square. The corner square has side $b$, area $b^2$. Dimension labels update: the top edge now reads "$a-b$" then "$b$"; the right edge reads "$b$" then "$a-b$". The marked corner is the piece we intend to subtract.

Notice the corner square is fully drawn but visually distinct — it has its own colour and outline so it stands apart from the main square it sits inside. Once removed, the L-shape that remains will have area $a^2 - b^2$. That L-shape is the quantity we want to factor.

A small text label "(removed)" appears with the $b^2$ patch to make the operation unambiguous: this corner is being taken out, not added.`,
          before: ``,
          after: `The frozen frame carries dimension labels on **both** sides of the corner — "$a-b$ then $b$" along the top, "$b$ then $a-b$" down the right — and those four little labels are quietly the entire factorisation: every side of every future piece is already named here.

Subtraction as geometry deserves a pause: $a^2 - b^2$ is not an abstract difference but a literal hole about to be punched at the corner. What shape remains, and what can be built from it, is the business of [the L-shape step](!#splitting-the-l-shape-into-two-rectangles).`,
          link: '',
        },

        obj4: {
          title: `Splitting the L-Shape into Two Rectangles`,
          content: `Step 3 removes the $b^2$ corner. The L-shaped region that remains has total area $a^2 - b^2$ — the quantity we want to factor. A horizontal dashed line splits the L into two rectangles with dimensions we can compute:

• The **top strip** sits in the upper-left of the original square. Its width is $a - b$ (the remaining length of the top edge after removing $b$), and its height is $b$. Area: $(a-b) \\cdot b$.

• The **bottom rectangle** is wider — it spans the full width $a$ of the square — and its height is $a - b$. Area: $a \\cdot (a-b)$.

The two pieces are still in their original positions inside the L. Adding them gives $(a-b) \\cdot b + a \\cdot (a-b) = (a-b)(a+b)$ by direct factoring of $(a-b)$ — but the visualizer takes the more striking route of physically combining the pieces into a single rectangle in the next step.`,
          before: ``,
          after: `In the frozen frame the corner is genuinely gone — background shows through, and the outline follows the L — while a faint "$b^2$ (removed)" ghost marks what was subtracted. The dashed split line and the two piece labels, $(a-b) \\cdot b$ and $a \\cdot (a-b)$, prepare the inventory.

The shared factor $(a-b)$ in both labels is the algebraic version of a geometric fact the eye can check: both pieces have the same height once one of them is turned — which is precisely why [the rotation step](!#lift-rotate-and-place) will make them dock into a single clean rectangle.`,
          link: '',
        },

        obj5: {
          title: `Lift, Rotate, and Place`,
          content: `Step 4 performs the rearrangement. The top strip lifts upward off the L, rotates 90° counterclockwise so its long side becomes vertical, and translates rightward to land snugly against the right edge of the bottom rectangle. The two pieces now sit side by side and merge into a single rectangle.

Reading the new rectangle's dimensions from the dimension marks:

• **Width** (bottom edge): $a + b$ — the original full width $a$ of the bottom piece, plus the rotated strip's height $b$ added to its right.

• **Height** (right edge): $a - b$ — both pieces have height $a - b$ in the new orientation, so the combined rectangle's height equals that.

The rectangle's area is $(a+b)(a-b)$. But total area was preserved through cutting and rotating — the only change was geometric arrangement, not size. So:

$$(a+b)(a-b) = a^2 - b^2$$

The factorisation is now a literal description of the rearranged rectangle's sides.`,
          before: ``,
          after: `The frozen frame shows the journey's end: the strip settled in its rotated position, the merged rectangle traced with a single dark outline, and the dimension marks reading "$a + b$" along the bottom and "$a - b$" up the side. The factors of the identity are now physical edge lengths — the rare case where a formula can be measured with a ruler.

Note the whole scene has shifted left compared with the earlier frames: the visualizer moves the layout to make room for the docked strip on the right, a small honest detail of the rearrangement being real rather than notational.`,
          link: '',
        },

        obj6: {
          title: `Why This Identity is So Useful`,
          content: `The difference of squares is the single most useful factoring identity in elementary algebra, for three reasons:

• **Recognition is fast.** Any expression of the form $X^2 - Y^2$ — where $X$ and $Y$ can be [variables](!/algebra/equations), numbers, or compound [expressions](!/algebra/equations) — factors instantly into $(X+Y)(X-Y)$. Examples: $x^2 - 9 = (x+3)(x-3)$; $4y^2 - 25 = (2y+5)(2y-5)$; $(p+q)^2 - r^2 = (p+q+r)(p+q-r)$.

• **It enables simplification.** Many algebraic fractions and [equations](!/algebra/equations) simplify dramatically when a difference of squares can be factored and a common factor cancelled.

• **It yields arithmetic shortcuts.** Numerical computations such as $99 \\times 101 = 100^2 - 1^2 = 9999$ or $48 \\times 52 = 50^2 - 2^2 = 2500 - 4 = 2496$ become trivial once the identity is recognised.

The geometric proof is what makes the identity memorable: the lift-rotate-place rearrangement is hard to forget, and the formula reads directly off the final rectangle.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Five controls drive the animation:

• **Play** runs the full proof from start to finish. The slowest single transition is the lift-rotate-place sequence in step 4, where the top strip's motion has three phases: lift, rotate, translate.

• **Pause** stops the current animation in place, including mid-rotation if needed.

• **Step Forward** and **Step Back** move through the four steps one at a time. Stepping forward from step 3 starts the lift-rotate motion; stepping back from step 4 reverses the motion through the rotation.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** ranges from 0.5× to 2×. Slower speeds (0.5× or 0.75×) are recommended for the first viewing, since the rotation animation in step 4 contains the most information per second.

The right panel lists the four written steps with the current step highlighted as the animation progresses.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers.

[Square of a Multinomial](!/algebra/visual-tools/identities/square-of-multinomial) — Visual proof of $(a+b+c+d)^2$ for any number of terms, drawn for 2 to 10: an n × n grid of squares and twin pairs.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — Visual proof of $(a+b)(c+d) = ac + ad + bc + bd$: a rectangle cut into four pieces.

[Cube of a Sum](!/algebra/visual-tools/identities/cube-of-sum) — Visual proof of $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: a cube cut into eight blocks.

[Square of a Sum](!/algebra/visual-tools/identities/square-of-sum) — Visual proof of $(a+b)^2 = a^2 + 2ab + b^2$. Companion identity in the same family.

[Square of a Difference](!/algebra/visual-tools/identities/square-of-difference) — Visual proof of $(a-b)^2 = a^2 - 2ab + b^2$. The minus-sign companion to [square of a sum](!/algebra/polynomials/operations#4).

[Square of a Trinomial](!/algebra/visual-tools/identities/square-of-trinomial) — Extension to three terms.

**Factoring** — Theory of polynomial factoring, where the difference of squares is one of the standard patterns to recognise.

**Polynomials** — Polynomial structure and operations.

[Powers Table](!/algebra/visual-tools/powers-table) — Reference table of integer [powers](!/algebra/powers), useful for spotting [perfect squares](!/algebra/roots/simplifying) like $144 = 12^2$ or $625 = 25^2$ that make difference-of-squares factoring possible.`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

    'cube-of-sum': {
      hubDescription: "An animated visual proof of (a + b)³ = a³ + 3a²b + 3ab² + b³. A cube of edge a + b is cut by three planes into eight blocks: one cube a³, three slabs a²b, three bars ab² and one cube b³, so you can see where both coefficients 3 come from. Change a and b to watch the blocks resize while the identity holds.",
      component: 'CubeOfSum',
      title: "Cube of a Sum (a+b)³ - Visual Proof | Learn Math Class",
      description: "Interactive 3D visual proof of (a+b)³ = a³ + 3a²b + 3ab² + b³. A cube is cut into eight blocks and sorted by shape.",
      name: "Cube of a Sum Visualization",
      url: "/algebra/visual-tools/identities/cube-of-sum",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="32.9,23.4 55.7,29.2 41.4,38.4 18.6,32.6" fill="#e6effa" stroke="#2c5d99" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,53.7 41.4,63 41.4,38.4 55.7,29.2" fill="#cfdff3" stroke="#2c5d99" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,57.2 41.4,63 41.4,38.4 18.6,32.6" fill="#b4cbe9" stroke="#2c5d99" stroke-width="1" stroke-linejoin="round"/><polygon points="32.9,7 55.7,12.8 41.4,22.1 18.6,16.3" fill="#fef3df" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,29.2 41.4,38.4 41.4,22.1 55.7,12.8" fill="#fbe2b9" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,32.6 41.4,38.4 41.4,22.1 18.6,16.3" fill="#f5cf92" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,32.6 41.4,38.4 31.9,44.6 9.2,38.8" fill="#fef3df" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,63 31.9,69.1 31.9,44.6 41.4,38.4" fill="#fbe2b9" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="9.2,63.3 31.9,69.1 31.9,44.6 9.2,38.8" fill="#f5cf92" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,16.3 41.4,22.1 31.9,28.2 9.2,22.4" fill="#e4f3ea" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,38.4 31.9,44.6 31.9,28.2 41.4,22.1" fill="#c9e6d6" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="9.2,38.8 31.9,44.6 31.9,28.2 9.2,22.4" fill="#a9d5bd" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,29.2 70.8,33 56.6,42.3 41.4,38.4" fill="#fef3df" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="70.8,57.6 56.6,66.8 56.6,42.3 70.8,33" fill="#fbe2b9" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,63 56.6,66.8 56.6,42.3 41.4,38.4" fill="#f5cf92" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,12.8 70.8,16.7 56.6,25.9 41.4,22.1" fill="#e4f3ea" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="70.8,33 56.6,42.3 56.6,25.9 70.8,16.7" fill="#c9e6d6" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,38.4 56.6,42.3 56.6,25.9 41.4,22.1" fill="#a9d5bd" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,38.4 56.6,42.3 47.1,48.5 31.9,44.6" fill="#e4f3ea" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="56.6,66.8 47.1,73 47.1,48.5 56.6,42.3" fill="#c9e6d6" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="31.9,69.1 47.1,73 47.1,48.5 31.9,44.6" fill="#a9d5bd" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,22.1 56.6,25.9 47.1,32.1 31.9,28.2" fill="#fbe9f1" stroke="#992c5d" stroke-width="1" stroke-linejoin="round"/><polygon points="56.6,42.3 47.1,48.5 47.1,32.1 56.6,25.9" fill="#f3d0e0" stroke="#992c5d" stroke-width="1" stroke-linejoin="round"/><polygon points="31.9,44.6 47.1,48.5 47.1,32.1 31.9,28.2" fill="#e9b3cb" stroke="#992c5d" stroke-width="1" stroke-linejoin="round"/></svg>`,
      h1: "Cube of a Sum  (a+b)³",
      introTitle: `Visualizing (a+b)³ as Eight Blocks of a Cube`,
      introContent: `This visualizer turns the identity $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ into a geometric proof you can step through. A cube of edge $a+b$ is built, each edge is split into $a$ and $b$, three cuts divide the cube into eight blocks, and the blocks colour in and move apart so you can count them by shape. The three $a^2b$ slabs and the three $ab^2$ bars are visibly identical pieces — the source of the two coefficients $3$ that are usually memorized without ever being seen.`,
      keywords: [
        "(a+b)^3",
        "cube of a sum",
        "cube of sum proof",
        "(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3",
        "binomial cube",
        "geometric proof of (a+b)^3",
        "visual proof cube of binomial",
        "expand (a+b)^3",
        "(a+b) cubed",
        "a plus b whole cube",
        "cube of binomial",
        "binomial expansion",
        "3D algebra visualization",
        "algebraic identity proof",
        "interactive algebra"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the cube of a sum identity?",
          answer: "The cube of a sum identity states that (a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3. Cubing a sum produces four kinds of term: the cube of each part, three copies of a^2b and three copies of ab^2. The identity holds for any real numbers a and b."
        },
        obj2: {
          question: "Why are the middle coefficients of (a+b)^3 equal to 3?",
          answer: "When a cube of edge a+b is cut along each of its three directions, eight blocks appear. Three of them are slabs with dimensions a by a by b, and three are bars with dimensions a by b by b. Each shape appears three times because its odd edge can point along the width, the depth or the height. The coefficients 3 count those identical blocks."
        },
        obj3: {
          question: "How is (a+b)^3 different from a^3 + b^3?",
          answer: "Cubing a sum is not the same as summing cubes. (a+b)^3 includes the extra terms 3a^2b + 3ab^2 that a^3 + b^3 lacks. For example, (3+2)^3 = 125 while 3^3 + 2^3 = 35; the missing 3a^2b + 3ab^2 = 54 + 36 = 90 accounts for the difference."
        },
        obj4: {
          question: "How do I use the cube of a sum identity to expand expressions?",
          answer: "Identify the two terms being cubed, then apply the pattern: first term cubed, plus three times the first squared times the second, plus three times the first times the second squared, plus second term cubed. For example, (x+2)^3 = x^3 + 3(x^2)(2) + 3(x)(2^2) + 2^3 = x^3 + 6x^2 + 12x + 8."
        },
        obj5: {
          question: "What controls does the visualizer offer?",
          answer: "Play runs the full proof animation. Step Forward and Step Back move through the four steps one at a time. Reset returns to the beginning. The Speed selector ranges from 0.5x to 2x. Two sliders set the lengths a and b, and four buttons highlight the blocks of one shape after the final step."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The (a+b)³ Identity at a Glance`,
          content: `The cube of a sum [identity](!/algebra/identities) expands the third [power](!/algebra/powers) of a [binomial](!/algebra/polynomials#2):

$$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$

Cubing a sum produces four kinds of term: the cube of each part, and two mixed terms that each appear three times. The coefficients $1, 3, 3, 1$ form a row of Pascal's triangle, and the [binomial theorem](!/combinatorics/binomial-theorem) extends the same pattern to every power.

The geometric proof replaces area with volume. A [square of side $a+b$](!/algebra/visual-tools/identities/square-of-sum) splits into four rectangles; a cube of edge $a+b$ splits into eight blocks. Counting the blocks by shape gives the identity, and both coefficients $3$ show up as three identical pieces.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting cube](!#reading-the-starting-cube), [splitting each edge into a and b](!#splitting-each-edge-into-a-and-b), [making the three cuts](!#making-the-three-cuts), and [sorting the eight blocks](!#sorting-the-eight-blocks).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Cube`,
          content: `Step 1 of the animation shows the object whose volume we want to understand: a cube with edge length $a+b$. The label $(a+b)^3$ sits above the cube, and dimension marks along three edges — width, depth and height — each read "$a+b$". All three are the same length because the figure is a cube, and that is the only fact the proof uses.

The cube's volume is $(a+b) \\times (a+b) \\times (a+b) = (a+b)^3$. That is one expression for the volume. The proof's whole task is to find a second expression for the same volume, broken into blocks, and conclude that the two expressions must be equal.

Three faces of the cube are visible: the top and the two front faces. Nothing has been cut, marked, or moved yet.`,
          before: ``,
          after: `The frozen frame shows the visualizer's starting numbers: the cube is drawn with $a = 3$ and $b = 2$, so its edge is $5$ and its volume is $125$. The two sliders under the visualizer change $a$ and $b$, and every block resizes to match. The picture is one example, but nothing in the argument uses the numbers, so the conclusion holds for every $a$ and $b$.

From here the proof is three moves long: [split the edges](!#splitting-each-edge-into-a-and-b), cut, and count the blocks.`,
          link: '',
        },

        obj3: {
          title: `Splitting Each Edge into a and b`,
          content: `Step 2 marks a split point on each of the three labelled edges. An amber tick divides each edge into a segment of length $a$ followed by a segment of length $b$, and the label "$a+b$" is replaced by the two labels "$a$" and "$b$".

In the drawing, the $a$ segment always lies toward the back and the bottom, and the $b$ segment toward the front and the top. That choice decides where the blocks will sit later: the large cube $a^3$ ends up in the back bottom corner and the small cube $b^3$ in the front top corner.

This step is purely organisational. No volume has been added, removed, or moved. A square needs marks in two directions; a cube needs them in three. That third direction is the reason this expansion has four kinds of term where the square of a sum has three.`,
          before: ``,
          after: `Each direction now offers two choices, $a$ or $b$. Every block of the dissection will be named by one choice per direction, so there are $2 \\times 2 \\times 2 = 8$ blocks to come — before any cut is drawn, the frozen frame already fixes how many there will be.

The three amber ticks are the only new geometry. Everything in [the next step](!#making-the-three-cuts) is determined by them.`,
          link: '',
        },

        obj4: {
          title: `Making the Three Cuts`,
          content: `Step 3 extends each mark into a cut. Two lines grow across each visible face, six lines in all. They are the traces of three flat cuts, one for each direction, each passing through the whole cube parallel to a pair of faces.

The three cuts divide the cube into $2 \\times 2 \\times 2 = 8$ blocks. The blocks are not yet coloured. Total volume is unchanged: the eight blocks together still make up the original $(a+b)^3$ cube.

Every block takes either $a$ or $b$ from each direction, so its dimensions can be read off the edge labels:

• One block takes $a$ three times: $a \\times a \\times a$.

• Three blocks take $a$ twice and $b$ once: $a \\times a \\times b$. There are three because the $b$ edge can lie along the width, the depth, or the height.

• Three blocks take $a$ once and $b$ twice: $a \\times b \\times b$.

• One block takes $b$ three times: $b \\times b \\times b$.`,
          before: ``,
          after: `The uncoloured frame is the three-dimensional form of a multiplication grid. Each block is one of the eight products you get by multiplying out $(a+b)(a+b)(a+b)$ without collecting like terms. Seven of the eight blocks reach the three visible faces in the frozen frame. The eighth, $a^3$, sits in the back bottom corner behind them and appears in [the final step](!#sorting-the-eight-blocks).`,
          link: '',
        },

        obj5: {
          title: `Sorting the Eight Blocks`,
          content: `Step 4 colours the blocks by shape, one shape at a time, and then moves them apart:

• The cube in the back bottom corner fills blue and is labelled $a^3$. All three of its edges are $a$.

• Three slabs fill amber and are labelled $a^2b$. Each has two edges $a$ and one edge $b$, so its volume is $a \\times a \\times b$. One lies on top of $a^3$ and the other two stand against its front faces.

• Three bars fill green and are labelled $ab^2$. Each has one edge $a$ and two edges $b$. They run along the three edges of $a^3$ that meet at its front top corner.

• The small cube in the front top corner fills pink and is labelled $b^3$.

Once the colours are in, the top layer lifts and gaps open between the blocks, so each of the eight is seen whole. The view pulls back a little to keep everything in frame.

Adding the eight volumes: $a^3 + a^2b + a^2b + a^2b + ab^2 + ab^2 + ab^2 + b^3 = a^3 + 3a^2b + 3ab^2 + b^3$. The same cube that has volume $(a+b)^3$ also has this volume. The identity follows because no volume was added or removed.`,
          before: ``,
          after: `In the frozen frame the top layer holds one slab, two bars and $b^3$; the bottom layer holds $a^3$, two slabs and one bar. Count by colour: $1 + 3 + 3 + 1 = 8$. With the starting numbers $a = 3$, $b = 2$ the volumes are $27 + 54 + 36 + 8 = 125 = 5^3$.

After this step, the four buttons under the sliders highlight one shape each and fade the others, which makes the three slabs or the three bars easy to pick out.`,
          link: '',
        },

        obj6: {
          title: `Why the Coefficients Are 3`,
          content: `The most common error in expanding $(a+b)^3$ is writing $a^3 + b^3$ and dropping the six mixed blocks. With $a = 3$ and $b = 2$ the true volume is $125$, while $a^3 + b^3 = 35$. The missing $90$ is exactly the three slabs ($54$) plus the three bars ($36$).

Each coefficient counts positions. A slab $a^2b$ has one $b$ edge, and that edge can point in any of three directions, so there are three slabs. A bar $ab^2$ has one $a$ edge, and the same count applies. In general, the number of blocks with exactly $k$ edges equal to $b$ is the [binomial coefficient](!/combinatorics/binomial-coefficient) $\\binom{3}{k}$, which gives $1, 3, 3, 1$.

The same result comes from algebra. Multiply the [square of a sum](!/algebra/visual-tools/identities/square-of-sum) by one more factor:

$$(a+b)^3 = (a+b)(a^2 + 2ab + b^2) = a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3$$

Collecting like terms gives $a^3 + 3a^2b + 3ab^2 + b^3$. The geometry matches this step too. The bottom layer of the cube, of height $a$, is the square-of-a-sum picture made into blocks: $a^3$, two slabs $a^2b$ and one bar $ab^2$. The top layer, of height $b$, is the same picture again: one slab $a^2b$, two bars $ab^2$ and $b^3$.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Seven controls drive the visualizer:

• **Play** runs the full proof end-to-end. Each step animates, then briefly pauses before the next begins. When the final step finishes the playback stops automatically.

• **Pause** halts whatever animation is currently in progress without losing position.

• **Step Forward** and **Step Back** advance or reverse one step at a time. The buttons keep their place and size, so you can click through all four steps without moving the mouse.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** controls animation speed across all transitions, from 0.5× (slow, good for first viewing) to 2× (fast, good for review).

• The **a** and **b** sliders set the two lengths from 1 to 5. The blocks, the block volumes and the numeric line under the buttons update at once, at any step.

• The four **block buttons** show the volume of each kind of block: $a^3$, $3a^2b$, $3ab^2$ and $b^3$. After step 4, clicking one highlights its blocks and fades the rest; clicking it again shows all eight.

The right panel shows the four written steps. Each step is added when the animation reaches it, and the current one is highlighted.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers including this one.

[Square of a Multinomial](!/algebra/visual-tools/identities/square-of-multinomial) — Visual proof of $(a+b+c+d)^2$ for any number of terms, drawn for 2 to 10: an n × n grid of squares and twin pairs.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — Visual proof of $(a+b)(c+d) = ac + ad + bc + bd$: a rectangle cut into four pieces.

[Square of a Sum](!/algebra/visual-tools/identities/square-of-sum) — Visual proof of $(a+b)^2 = a^2 + 2ab + b^2$. The two-dimensional version of this proof, and the best one to see first.

[Square of a Difference](!/algebra/visual-tools/identities/square-of-difference) — Visual proof of $(a-b)^2 = a^2 - 2ab + b^2$.

[Square of a Trinomial](!/algebra/visual-tools/identities/square-of-trinomial) — Extension to three terms: $(a+b+c)^2$ as a 3×3 grid.

[Difference of Squares](!/algebra/visual-tools/identities/difference-of-squares) — Factors $a^2 - b^2$ into $(a+b)(a-b)$ via slice and rearrange.

[Powers Table](!/algebra/visual-tools/powers-table) — Reference table of integer [powers](!/algebra/powers), useful for checking $(a+b)^3$ at specific values.

[Binomial Theorem](!/combinatorics/binomial-theorem) — The general expansion of $(a+b)^n$, of which this identity is the case $n = 3$.

**Polynomials** — Theory of polynomial expansion and [factoring](!/algebra/polynomials/factoring), where the cube of a sum is one of the standard special products.`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

    'product-of-binomials': {
      hubDescription: "An animated visual proof of (a + b)(c + d) = ac + ad + bc + bd. A rectangle with sides a + b and c + d is cut into four smaller rectangles, one for each product, so you can see why every term of the first bracket multiplies every term of the second. Change a, b, c and d to watch the pieces resize while the identity holds.",
      component: 'ProductOfBinomials',
      title: "Product of Two Binomials (a+b)(c+d) - Visual Proof | Learn Math Class",
      description: "Interactive visual proof of (a+b)(c+d) = ac + ad + bc + bd. A rectangle is cut into four pieces, one for each product. FOIL shown as area.",
      name: "Product of Two Binomials Visualization",
      url: "/algebra/visual-tools/identities/product-of-binomials",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="15.7" width="38.6" height="30.9" fill="#dde9f7" stroke="#2c5d99" stroke-width="1.2"/><rect x="8" y="48.8" width="38.6" height="15.4" fill="#fdecd0" stroke="#d4881a" stroke-width="1.2"/><rect x="48.8" y="15.7" width="23.2" height="30.9" fill="#dcefe4" stroke="#2e8b6a" stroke-width="1.2"/><rect x="48.8" y="48.8" width="23.2" height="15.4" fill="#f7dde9" stroke="#992c5d" stroke-width="1.2"/><text x="27.3" y="34" font-family="Georgia,serif" font-size="9" fill="#143a66" text-anchor="middle" font-style="italic">ac</text><text x="27.3" y="59.4" font-family="Georgia,serif" font-size="9" fill="#7a4a08" text-anchor="middle" font-style="italic">ad</text><text x="60.4" y="34" font-family="Georgia,serif" font-size="9" fill="#14503a" text-anchor="middle" font-style="italic">bc</text><text x="60.4" y="59.4" font-family="Georgia,serif" font-size="9" fill="#66143a" text-anchor="middle" font-style="italic">bd</text></svg>`,
      h1: "Product of Two Binomials  (a+b)(c+d)",
      introTitle: `Visualizing (a+b)(c+d) as Four Pieces of a Rectangle`,
      introContent: `This visualizer turns the identity $(a+b)(c+d) = ac + ad + bc + bd$ into a geometric proof you can step through. A rectangle with sides $a+b$ and $c+d$ is built, each side is split in two, two cuts divide the rectangle into four pieces, and the pieces colour in one at a time and move apart. Each piece is one product of the expansion, so the rule "multiply every term by every term" becomes something you can see and count.`,
      keywords: [
        "(a+b)(c+d)",
        "product of two binomials",
        "multiplying binomials",
        "(a+b)(c+d) = ac + ad + bc + bd",
        "FOIL method visual",
        "FOIL area model",
        "area model multiplication",
        "geometric proof of FOIL",
        "expand (a+b)(c+d)",
        "binomial multiplication",
        "distributive property area model",
        "double distribution",
        "visual algebra",
        "algebraic identity proof",
        "interactive algebra"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the product of two binomials?",
          answer: "The product of two binomials is (a+b)(c+d) = ac + ad + bc + bd. Each term of the first binomial multiplies each term of the second, which gives four products. The identity holds for any real numbers a, b, c and d."
        },
        obj2: {
          question: "Why does (a+b)(c+d) have four terms?",
          answer: "A rectangle with sides a+b and c+d can be cut by one vertical and one horizontal line into four smaller rectangles. Their areas are ac, ad, bc and bd. The four pieces fill the whole rectangle without overlap, so the total area (a+b)(c+d) equals the sum of the four products."
        },
        obj3: {
          question: "How does this relate to the FOIL method?",
          answer: "FOIL names the four products in order: First (ac), Outer (ad), Inner (bc) and Last (bd). Each one is the area of one piece of the rectangle. The visualizer colours the pieces in the same order, so FOIL can be read directly off the picture."
        },
        obj4: {
          question: "How is (a+b)(c+d) related to the square of a sum?",
          answer: "The square of a sum is the special case c = a and d = b. The rectangle becomes a square, the pieces ad and bc become two equal ab rectangles, and the four terms collect into a^2 + 2ab + b^2."
        },
        obj5: {
          question: "What controls does the visualizer offer?",
          answer: "Play runs the full proof animation. Step Forward and Step Back move through the four steps one at a time. Reset returns to the beginning. The Speed selector ranges from 0.5x to 2x. Four sliders set the lengths a, b, c and d, and four buttons highlight one piece each after the final step."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The (a+b)(c+d) Identity at a Glance`,
          content: `The product of two [binomials](!/algebra/polynomials#2) is the most basic [identity](!/algebra/identities) of polynomial multiplication:

$$(a+b)(c+d) = ac + ad + bc + bd$$

Each term of the first bracket multiplies each term of the second, so two terms times two terms gives four products. Nothing collects, because the four products are all different. This is the rule taught as the [FOIL method](!/algebra/polynomials/operations#5), and it is the [distributive property](!/arithmetic/properties#5) applied twice.

The geometric proof uses the area of a rectangle. One side has length $a+b$ and the other $c+d$, so the area is the product. Cutting the rectangle along the splits gives four pieces, and each piece is one of the four products.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting rectangle](!#reading-the-starting-rectangle), [splitting the two sides](!#splitting-the-two-sides), [drawing the two cuts](!#drawing-the-two-cuts), and [colouring the four pieces](!#colouring-the-four-pieces).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Rectangle`,
          content: `Step 1 of the animation shows the object whose area we want to understand: a rectangle. The label $(a+b)(c+d)$ sits inside it, the dimension mark above the top side reads "$a+b$", and the mark beside the left side reads "$c+d$".

The area of a rectangle is width times height, so this area is $(a+b)(c+d)$. That is one expression for the area. The proof's whole task is to find a second expression for the same area, broken into pieces, and conclude that the two expressions must be equal.

Unlike the [square of a sum](!/algebra/visual-tools/identities/square-of-sum), the two sides here are different lengths and are split in different ways. Nothing has been cut, marked, or rearranged yet.`,
          before: ``,
          after: `The frozen frame shows the visualizer's starting numbers: $a = 5$, $b = 3$, $c = 4$ and $d = 2$, so the rectangle is $8$ wide, $6$ tall and has area $48$. The four sliders under the visualizer change the lengths, and the rectangle is redrawn to scale. The picture is one example, but nothing in the argument uses the numbers, so the conclusion holds for all positive lengths.

From here the proof is three moves long: [split the sides](!#splitting-the-two-sides), cut, and add up the pieces.`,
          link: '',
        },

        obj3: {
          title: `Splitting the Two Sides`,
          content: `Step 2 marks a split point on each labelled side. An amber tick divides the top side into a segment of length $a$ followed by a segment of length $b$. A second tick divides the left side into $c$ on top and $d$ below. New labels "$a$", "$b$", "$c$" and "$d$" appear next to the sides, and the labels "$a+b$" and "$c+d$" slide outward to make room.

This step is purely organisational. No area has been added, removed, or moved — the rectangle is identical to step 1. What has changed is how we describe its boundary: each side is now seen as two segments of known length.

The two splits are independent. The top is cut at $a$ and the left at $c$, and neither choice affects the other. That independence is why every length on the top will meet every length on the left.`,
          before: ``,
          after: `Both descriptions of each side stay on screen in the frozen frame: one segment or two. The left-hand side of the identity lives in the outer labels, and the right-hand side will be built from the inner ones.

The two amber ticks are the only new geometry. Everything in [the next step](!#drawing-the-two-cuts) is determined by them.`,
          link: '',
        },

        obj4: {
          title: `Drawing the Two Cuts`,
          content: `Step 3 extends the splits across the rectangle. A vertical line drops from the top tick, and a horizontal line runs from the left tick. The two cuts cross inside the rectangle and divide it into four smaller rectangles arranged as a 2×2 grid.

The four pieces are not yet coloured. Total area is unchanged: together they still make up the original rectangle of area $(a+b)(c+d)$.

Each piece takes its width from the top side and its height from the left side:

• Top left: width $a$, height $c$.

• Bottom left: width $a$, height $d$.

• Top right: width $b$, height $c$.

• Bottom right: width $b$, height $d$.`,
          before: ``,
          after: `The uncoloured frame is a multiplication grid. The columns are the terms of the first bracket, the rows are the terms of the second, and each cell is one product. The [Polynomial Multiplication Visualizer](!/algebra/visual-tools/polynomial-multiplication) uses the same grid for polynomials of any length.

The colours arrive in [the final step](!#colouring-the-four-pieces), but the identity is already decided here.`,
          link: '',
        },

        obj5: {
          title: `Colouring the Four Pieces`,
          content: `Step 4 fills the four pieces with colour and labels, one at a time, so each term of the right-hand side enters the picture separately:

• The top-left piece fills blue and is labelled $ac$. Its sides are $a$ and $c$, so its area is $a \\times c$.

• The bottom-left piece fills amber and is labelled $ad$.

• The top-right piece fills green and is labelled $bc$.

• The bottom-right piece fills pink and is labelled $bd$.

Once all four are coloured, the pieces move a little apart so each one is seen as a separate rectangle, and the outer labels fade.

Adding the four areas gives $ac + ad + bc + bd$. The same rectangle that has area $(a+b)(c+d)$ also has this area. The identity follows because no area was added or removed.`,
          before: ``,
          after: `With the starting numbers the four areas are $20 + 10 + 12 + 6 = 48 = 8 \\times 6$. The buttons under the sliders show these four areas for the current lengths.

After this step, each button highlights its piece and fades the other three, which makes it easy to match a term of the expansion to its place in the rectangle.`,
          link: '',
        },

        obj6: {
          title: `How This Connects to FOIL`,
          content: `FOIL is a way to remember the four products of $(a+b)(c+d)$ in order:

• **First**: the first terms of each bracket, $a \\cdot c$. This is the top-left piece.

• **Outer**: the outer terms, $a \\cdot d$. This is the bottom-left piece.

• **Inner**: the inner terms, $b \\cdot c$. This is the top-right piece.

• **Last**: the last terms of each bracket, $b \\cdot d$. This is the bottom-right piece.

The visualizer colours the pieces in exactly this order. The picture also shows what FOIL hides: the order does not matter, and no product can be skipped, because every piece is part of the rectangle.

The same result comes from distributing twice:

$$(a+b)(c+d) = a(c+d) + b(c+d) = ac + ad + bc + bd$$

In the picture, $a(c+d)$ is the whole left column and $b(c+d)$ is the whole right column.

Two familiar identities are special cases. Setting $c = a$ and $d = b$ turns the rectangle into a square and gives the square of a sum, $a^2 + 2ab + b^2$, because $ad$ and $bc$ become two equal pieces. Setting both first terms to $x$ gives $(x+a)(x+b) = x^2 + (a+b)x + ab$, where the two middle pieces collect into one term.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Seven controls drive the visualizer:

• **Play** runs the full proof end-to-end. Each step animates, then briefly pauses before the next begins. When the final step finishes the playback stops automatically.

• **Pause** halts whatever animation is currently in progress without losing position.

• **Step Forward** and **Step Back** advance or reverse one step at a time. The buttons keep their place and size, so you can click through all four steps without moving the mouse.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** controls animation speed across all transitions, from 0.5× (slow, good for first viewing) to 2× (fast, good for review).

• The **a**, **b**, **c** and **d** sliders set the four lengths from 1 to 6. The rectangle, the piece areas and the numeric line under the buttons update at once, at any step.

• The four **piece buttons** show the area of each piece: $ac$, $ad$, $bc$ and $bd$. After step 4, clicking one highlights its piece and fades the rest; clicking it again shows all four.

The right panel shows the four written steps. Each step is added when the animation reaches it, and the current one is highlighted.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers including this one.

[Square of a Multinomial](!/algebra/visual-tools/identities/square-of-multinomial) — Visual proof of $(a+b+c+d)^2$ for any number of terms, drawn for 2 to 10: an n × n grid of squares and twin pairs.

[Square of a Sum](!/algebra/visual-tools/identities/square-of-sum) — Visual proof of $(a+b)^2 = a^2 + 2ab + b^2$. The special case of this identity where both brackets are the same.

[Square of a Difference](!/algebra/visual-tools/identities/square-of-difference) — Visual proof of $(a-b)^2 = a^2 - 2ab + b^2$.

[Square of a Trinomial](!/algebra/visual-tools/identities/square-of-trinomial) — Three terms times three terms: $(a+b+c)^2$ as a 3×3 grid.

[Difference of Squares](!/algebra/visual-tools/identities/difference-of-squares) — Factors $a^2 - b^2$ into $(a+b)(a-b)$ via slice and rearrange.

[Cube of a Sum](!/algebra/visual-tools/identities/cube-of-sum) — Visual proof of $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: a cube cut into eight blocks.

[Polynomial Multiplication Visualizer](!/algebra/visual-tools/polynomial-multiplication) — The same grid method for two polynomials of any length, with like terms collected.

[Powers Table](!/algebra/visual-tools/powers-table) — Reference table of integer [powers](!/algebra/powers).

**Polynomials** — Theory of polynomial expansion and [factoring](!/algebra/polynomials/factoring), which reverses this identity.`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

    'square-of-multinomial': {
      hubDescription: "An animated visual proof of the square of a sum with any number of terms, such as (a + b + c + d)². A square is cut into an n × n grid: the cells on the diagonal are the squares a², b², c², … and every other cell has an equal twin across the diagonal, which gives the doubled products 2ab, 2ac, … Change the number of terms from 2 to 10 and fold the grid to lay each cell on its twin.",
      component: 'SquareOfMultinomial',
      title: "Square of a Multinomial (a+b+c+d)², Any Number of Terms | Learn Math Class",
      description: "Interactive visual proof of (a+b+c+d)² for any number of terms: an n × n grid with the squares on the diagonal and each doubled product as twin cells.",
      name: "Square of a Multinomial Visualization",
      url: "/algebra/visual-tools/identities/square-of-multinomial",
      category: "Algebraic Identities",
      subCategory: "",
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="22.9" height="22.9" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="30.9" y="30.9" width="13.7" height="13.7" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="44.6" y="44.6" width="18.3" height="18.3" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="62.9" y="62.9" width="9.1" height="9.1" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="8" y="30.9" width="22.9" height="13.7" fill="#fdecd0" stroke="#d4881a" stroke-width="1"/><rect x="8" y="44.6" width="22.9" height="18.3" fill="#dcefe4" stroke="#2e8b6a" stroke-width="1"/><rect x="8" y="62.9" width="22.9" height="9.1" fill="#f7dde9" stroke="#992c5d" stroke-width="1"/><rect x="30.9" y="44.6" width="13.7" height="18.3" fill="#e6e1f7" stroke="#5b4bb0" stroke-width="1"/><rect x="30.9" y="62.9" width="13.7" height="9.1" fill="#fbe3da" stroke="#c2552d" stroke-width="1"/><rect x="44.6" y="62.9" width="18.3" height="9.1" fill="#e9f2d5" stroke="#5f8f1f" stroke-width="1"/><rect x="30.9" y="8" width="13.7" height="22.9" fill="#fdecd0" stroke="#d4881a" stroke-width="1"/><rect x="44.6" y="8" width="18.3" height="22.9" fill="#dcefe4" stroke="#2e8b6a" stroke-width="1"/><rect x="62.9" y="8" width="9.1" height="22.9" fill="#f7dde9" stroke="#992c5d" stroke-width="1"/><rect x="44.6" y="30.9" width="18.3" height="13.7" fill="#e6e1f7" stroke="#5b4bb0" stroke-width="1"/><rect x="62.9" y="30.9" width="9.1" height="13.7" fill="#fbe3da" stroke="#c2552d" stroke-width="1"/><rect x="62.9" y="44.6" width="9.1" height="18.3" fill="#e9f2d5" stroke="#5f8f1f" stroke-width="1"/></svg>`,
      h1: "Square of a Multinomial  (a+b+c+d)²  (any number of terms)",
      subtitle: "Shown with 4 terms, but the rule holds for any number of terms. Choose any number from 2 to 10 above the picture.",
      introTitle: `Visualizing the Square of Any Sum as an n × n Grid`,
      introContent: `This visualizer proves the rule for squaring a sum with any number of terms. It opens on four terms, $(a+b+c+d)^2$, but four is only an example: the number of terms can be anything. The panel above the picture sets any number of terms from 2 to 10: buttons for 2 to 6, and a number field for 2 to 10. A square is built, both sides are split into the same segments, the cuts make a grid, and the cells colour in: first the squares on the diagonal, then each pair of equal cells on opposite sides of it. The result is the same for every number of terms: the sum of the squares, plus twice every product of two different terms.`,
      keywords: [
        "(a+b+c+d)^2",
        "square of a multinomial",
        "square of a polynomial",
        "square of a sum of n terms",
        "(a+b+c+d)^2 formula",
        "(a+b+c+d)^2 expansion",
        "square of four terms",
        "square of any sum",
        "multinomial square visual proof",
        "geometric proof square of sum",
        "sum of squares plus twice products",
        "expand (a+b+c+d)^2",
        "visual algebra",
        "algebraic identity proof",
        "interactive algebra"
      ],
      faqQuestions: {
        obj1: {
          question: "What is the formula for the square of a sum of several terms?",
          answer: "The square of a sum equals the sum of the squares of all terms plus twice the product of every pair of different terms. For four terms, (a+b+c+d)^2 = a^2 + b^2 + c^2 + d^2 + 2ab + 2ac + 2ad + 2bc + 2bd + 2cd. The same rule holds for any number of terms."
        },
        obj2: {
          question: "Why is every product of two different terms doubled?",
          answer: "When a square is cut into a grid, the cell in row a and column b has the same area as the cell in row b and column a. The two cells sit on opposite sides of the diagonal. Each product therefore appears exactly twice, which gives the coefficient 2."
        },
        obj3: {
          question: "How many terms does the expansion have?",
          answer: "A sum of n terms squared gives n squares and n(n-1)/2 doubled products. For 2 terms that is 2 squares and 1 product, for 3 terms 3 squares and 3 products, for 4 terms 4 squares and 6 products, for 6 terms 6 squares and 15 products, and for 10 terms 10 squares and 45 products. The grid always has n times n cells."
        },
        obj4: {
          question: "How does this relate to (a+b)^2 and (a+b+c)^2?",
          answer: "They are the cases of two and three terms. With two terms the grid is 2 by 2 and gives a^2 + 2ab + b^2. With three terms it is 3 by 3 and gives a^2 + b^2 + c^2 + 2ab + 2ac + 2bc. Each new term adds an L-shaped border to the grid: one new square and two equal strips."
        },
        obj5: {
          question: "What controls does the visualizer offer?",
          answer: "Play runs the full proof animation. Step Forward and Step Back move through the four steps one at a time. Reset returns to the beginning. The Speed selector ranges from 0.5x to 2x. The number of terms can be set from 2 to 10, with buttons for 2 to 6 and a number field for 2 to 10, and another button folds the grid along its diagonal after the final step."
        }
      },
      sectionsContent: {
        obj1: {
          title: `The Square of Any Sum at a Glance`,
          content: `Squaring a sum of several terms follows one rule, whatever the number of terms — two, four, ten or a hundred: add the square of every term, then add twice the product of every pair of different terms. For four terms the [identity](!/algebra/identities) reads:

$$(a+b+c+d)^2 = a^2 + b^2 + c^2 + d^2 + 2ab + 2ac + 2ad + 2bc + 2bd + 2cd$$

A sum of several terms is called a multinomial, so this is the square of a multinomial. The [square of a sum](!/algebra/visual-tools/identities/square-of-sum) $(a+b)^2$ and the [square of a trinomial](!/algebra/visual-tools/identities/square-of-trinomial) $(a+b+c)^2$ are its first two cases.

The geometric proof uses one picture for all cases. A square whose side is the whole sum is cut into a grid. The cells on the diagonal are the squares, and all the other cells come in equal pairs.`,
          before: ``,
          after: `The proof unfolds in four frozen frames below: [reading the starting square](!#reading-the-starting-square), [splitting each side into n segments](!#splitting-each-side-into-n-segments), [building the n by n grid](!#building-the-n-by-n-grid), and [colouring squares and twin pairs](!#colouring-squares-and-twin-pairs).`,
          link: '',
        },

        obj2: {
          title: `Reading the Starting Square`,
          content: `Step 1 of the animation shows a square whose side is a sum of terms. With the starting setting of four terms, the label inside reads $(a+b+c+d)^2$ and the dimension mark above the square reads "$a+b+c+d$". The left side has the same length, because the figure is a square.

The area of the square is side times side, so it is $(a+b+c+d)^2$. That is one expression for the area. The proof's whole task is to find a second expression for the same area, broken into cells, and conclude that the two expressions must be equal.

Nothing has been cut, marked, or rearranged yet.`,
          before: ``,
          after: `The frozen frame is drawn with the lengths $a = 5$, $b = 3$, $c = 4$ and $d = 2$, so the side is $14$ and the area is $196$. The lengths are fixed; the buttons and the number field above the picture change how many terms there are, from 2 to 10. Four terms is just the starting example. Nothing in the argument uses the numbers, so the conclusion holds for all positive lengths.

From here the proof is three moves long: [split the sides](!#splitting-each-side-into-n-segments), cut, and colour.`,
          link: '',
        },

        obj3: {
          title: `Splitting Each Side into n Segments`,
          content: `Step 2 marks the split points on the top side and the left side. Amber ticks divide each side into one segment per term, and a label names each segment. The combined label slides outward to make room.

The key detail is that both sides are split in the same order. The top reads $a, b, c, d$ from left to right, and the left side reads $a, b, c, d$ from top to bottom. That is what will place the squares on the diagonal and make the other cells come in pairs.

This step is purely organisational. No area has been added, removed, or moved.`,
          before: ``,
          after: `With $n$ terms there are $n - 1$ ticks on each side. The frozen frame shows three on the top and three on the left.

The ticks are the only new geometry. Everything in [the next step](!#building-the-n-by-n-grid) is determined by them.`,
          link: '',
        },

        obj4: {
          title: `Building the n by n Grid`,
          content: `Step 3 extends every mark into a cut. Vertical lines drop from the top ticks and horizontal lines run from the left ticks. With four terms, three cuts each way divide the square into $4 \\times 4 = 16$ cells.

The cells are not yet coloured. Total area is unchanged: together they still make up the original square.

Each cell takes its width from one term on the top and its height from one term on the left. The cell in the column of $b$ and the row of $c$ has width $b$ and height $c$, so its area is $bc$. In general there is one cell for every ordered choice of two terms, which is why a sum of $n$ terms gives $n \\times n$ cells.`,
          before: ``,
          after: `The uncoloured frame is a multiplication table of the sum with itself. The [Polynomial Multiplication Visualizer](!/algebra/visual-tools/polynomial-multiplication) uses the same kind of grid for two different polynomials; here both factors are the same, and that is what creates the symmetry used in [the final step](!#colouring-squares-and-twin-pairs).`,
          link: '',
        },

        obj5: {
          title: `Colouring Squares and Twin Pairs`,
          content: `Step 4 colours the cells in two stages.

First, the cells on the diagonal fill blue. Each of them has the same term for its width and its height, so they are the squares $a^2$, $b^2$, $c^2$ and $d^2$. There is one for each term.

Then the remaining cells colour in two at a time. The cell in column $b$, row $a$ and the cell in column $a$, row $b$ fill together in the same colour and are both labelled $ab$. They are twins: one is $b$ wide and $a$ tall, the other $a$ wide and $b$ tall, so their areas are equal. The same happens for $ac$, $ad$, $bc$, $bd$ and $cd$, each pair in its own colour.

When everything is coloured, a dashed line marks the diagonal. Every twin pair has one cell above it and one below it.

Adding all the cells gives the squares once and every product twice:

$$a^2 + b^2 + c^2 + d^2 + 2ab + 2ac + 2ad + 2bc + 2bd + 2cd$$`,
          before: ``,
          after: `With the starting lengths the squares add up to $25 + 9 + 16 + 4 = 54$ and the six products to $15 + 20 + 10 + 12 + 6 + 8 = 71$, so the total is $54 + 2 \\times 71 = 196 = 14^2$.

After this step, the **Fold the pairs** button flips the cells above the diagonal onto their twins below it. Each pair then lies in one place, and its label changes to $2ab$, $2ac$ and so on.`,
          link: '',
        },

        obj6: {
          title: `Why It Works for Any Number of Terms`,
          content: `Nothing in the argument depends on having four terms. Three facts hold for every $n$:

• Both sides are split in the same order, so the cell in row $i$ and column $i$ is always a square. That gives $n$ squares.

• The cell in row $i$, column $j$ and the cell in row $j$, column $i$ always have the same two side lengths. So every product of two different terms appears exactly twice.

• The number of pairs is the number of ways to choose two different terms out of $n$, which is $\\frac{n(n-1)}{2}$. See [combinations](!/combinatorics/combinations) for this count.

So a sum of $n$ terms squared has $n$ squares and $\\frac{n(n-1)}{2}$ doubled products, and $n + 2 \\cdot \\frac{n(n-1)}{2} = n^2$ accounts for every cell of the grid.

Adding one term with the buttons or the number field shows the same thing step by step. The grid grows by an L-shaped border, which the visualizer outlines for a moment. The border holds one new square and two equal strips. For the fourth term $d$, the strips each have area $d(a+b+c)$, so the border adds $d^2 + 2d(a+b+c)$:

$$(a+b+c+d)^2 = (a+b+c)^2 + 2d(a+b+c) + d^2$$

This is the [square of a sum](!/algebra/visual-tools/identities/square-of-sum) with $a+b+c$ in the place of the first term. Each new term repeats that step, which is why the rule never changes.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj7: {
          title: `Using the Controls`,
          content: `Seven controls drive the visualizer:

• **Play** runs the full proof end-to-end. Each step animates, then briefly pauses before the next begins. When the final step finishes the playback stops automatically.

• **Pause** halts whatever animation is currently in progress without losing position.

• **Step Forward** and **Step Back** advance or reverse one step at a time. The buttons keep their place and size, so you can click through all four steps without moving the mouse.

• **Reset** returns to step 1 and replays the intro fade-in.

• **Speed** controls animation speed across all transitions, from 0.5× (slow, good for first viewing) to 2× (fast, good for review).

• The **Number of terms** panel sits above the picture and works at any step. It sets any number of terms from 2 to 10. Five buttons choose 2, 3, 4, 5 or 6 terms in one click, and the number field next to them accepts any whole number from 2 to 10. With 10 terms the grid has 100 cells: 10 squares and 45 pairs. The rule is the same for every number of terms. The picture stops at 10 so the cells stay readable, and pointing at a cell shows its two sides. When a term is added, the new L-shaped border is outlined for a moment.

• **Fold the pairs** is available after step 4. It flips the cells above the diagonal onto their twins; pressing it again unfolds them.

Under the controls, one line shows the expansion for the current number of terms; past 6 terms it is shortened with an ellipsis. The line below it counts the squares and pairs and checks the result with the drawn lengths.

The right panel shows the four written steps. Each step is added when the animation reaches it, and the current one is highlighted.`,
          before: ``,
          after: ``,
          link: '',
        },

        obj8: {
          title: `Related Concepts and Tools`,
          content: `**Algebraic Identities** — Hub for all seven identity visualizers including this one.

[Square of a Sum](!/algebra/visual-tools/identities/square-of-sum) — Visual proof of $(a+b)^2 = a^2 + 2ab + b^2$. The case of two terms.

[Square of a Trinomial](!/algebra/visual-tools/identities/square-of-trinomial) — The case of three terms, with a view that moves the nine pieces apart.

[Square of a Difference](!/algebra/visual-tools/identities/square-of-difference) — Visual proof of $(a-b)^2 = a^2 - 2ab + b^2$.

[Difference of Squares](!/algebra/visual-tools/identities/difference-of-squares) — Factors $a^2 - b^2$ into $(a+b)(a-b)$ via slice and rearrange.

[Cube of a Sum](!/algebra/visual-tools/identities/cube-of-sum) — Visual proof of $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: a cube cut into eight blocks.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — Visual proof of $(a+b)(c+d) = ac + ad + bc + bd$: a rectangle cut into four pieces.

[Polynomial Multiplication Visualizer](!/algebra/visual-tools/polynomial-multiplication) — The grid method for two different polynomials of any length.

[Powers Table](!/algebra/visual-tools/powers-table) — Reference table of integer [powers](!/algebra/powers).`,
          before: ``,
          after: ``,
          link: '',
        },
      }
    },

  }

  const currentConfig = viewConfig[params.view]

  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": currentConfig.name,
      "description": currentConfig.description,
      "url": `https://www.learnmathclass.com${currentConfig.url}`,
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": getFeatureList(params.view),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "keywords": currentConfig.keywords.join(", ")
    },

    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.learnmathclass.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Algebra",
          "item": "https://www.learnmathclass.com/algebra"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/algebra/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Identities",
          "item": "https://www.learnmathclass.com/algebra/visual-tools/identities"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": currentConfig.name,
          "item": `https://www.learnmathclass.com${currentConfig.url}`
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(currentConfig.faqQuestions).map(key => ({
        "@type": "Question",
        "name": currentConfig.faqQuestions[key].question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": currentConfig.faqQuestions[key].answer
        }
      }))
    }
  }

  const introContent = {
    id: "intro",
    title: currentConfig.introTitle,
    content: currentConfig.introContent
  }

  // ---- Line 1: frozen-step framed units + per-step panel explanations ----
  // Diagram keys are <prefix>-1..4 per view; explanations key by step-1..4
  // (the components' stepNumber) and render under each visualizer's Steps
  // list through processContent — $math$ and same-page !# anchors work.
  const DIAGRAM_PREFIX = {
    'square-of-sum': 'sum',
    'square-of-difference': 'diff',
    'square-of-trinomial': 'tri',
    'difference-of-squares': 'dos',
    'cube-of-sum': 'cub',
    'product-of-binomials': 'pob',
    'square-of-multinomial': 'mul',
  };
  const UNIT_TEXTS = {
    'square-of-sum': [
      ['Step 1: the (a+b) square, frozen', 'One square, one label, two identical edges &#8212; the left-hand side of the identity, drawn at a = 5, b = 3.'],
      ['Step 2: the side split, frozen', 'Amber ticks divide each edge into a then b; the combined a + b label slides outward. Two descriptions of one boundary.'],
      ['Step 3: the grid cuts, frozen', 'Two perpendiculars from the ticks make four outlined rectangles &#8212; the multiplication grid of (a+b)(a+b), uncolored.'],
      ['Step 4: the four pieces, frozen', 'Blue a&#178;, pink b&#178;, and the two amber ab twins at opposite corners &#8212; the 2ab made of two visible pieces.'],
    ],
    'square-of-difference': [
      ['Step 1: the a&#178; square, frozen', 'The plain a-square (a = 7, b = 3): the quantity about to be covered and corrected rather than cut cleanly.'],
      ['Step 2: the b&#178; corner, frozen', 'The pink reference corner with the split labels b and a &#8722; b on both edges &#8212; the same marked square two proofs share.'],
      ['Step 3: the overlapping strips, frozen', 'Two ab strips in place, crossing exactly on the b&#178; patch, with the (a&#8722;b)&#178; target outlined dashed in the lower left.'],
      ['Step 4: the discard, frozen at full separation', 'Strips lifted and slid apart, the double-counted b&#178; removed &#8212; the inventory a&#178; = 2ab &#8722; b&#178; + (a&#8722;b)&#178;, readable piece by piece.'],
    ],
    'square-of-trinomial': [
      ['Step 1: the (a+b+c) square, frozen', 'One more term in the side (a = 4, b = 2, c = 3), same opening move: a single area with a compound name.'],
      ['Step 2: the three-way split, frozen', 'Each edge divided a, b, c with the totals slid outward &#8212; the bookkeeping that will name all nine cells.'],
      ['Step 3: the 3&#215;3 grid, frozen', 'Nine cells in six colours: three squares on the diagonal, three mirrored pairs off it. Commutativity as symmetry.'],
      ['Step 4: the explosion, frozen at full separation', 'The nine pieces pushed apart along their own rays &#8212; count them: a&#178; + b&#178; + c&#178; and three doubled cross products.'],
    ],
    'difference-of-squares': [
      ['Step 1: the a&#178; square, frozen', 'The larger square (a = 7, b = 3) whose area supplies the first term of a&#178; &#8722; b&#178;.'],
      ['Step 2: the removal mark, frozen', 'The amber b&#178; corner labelled for subtraction, with a &#8722; b and b named on both edges.'],
      ['Step 3: the L-shape, frozen', 'The corner gone &#8212; background showing through &#8212; and the dashed line splitting the L into (a&#8722;b)&#183;b and a&#183;(a&#8722;b).'],
      ['Step 4: the rectangle, frozen settled', 'The strip rotated and docked: one dark outline, sides reading a + b and a &#8722; b &#8212; the factorisation as edge lengths.'],
    ],
    'cube-of-sum': [
      ['Step 1: the (a+b) cube, frozen', 'One cube, one label, three equal edges &#8212; the left-hand side of the identity, drawn at a = 3, b = 2.'],
      ['Step 2: the edge split, frozen', 'An amber tick divides each of the three edges into a then b. Two choices in each of three directions.'],
      ['Step 3: the three cuts, frozen', 'Six lines on three faces: the traces of three cuts that make 2 &#215; 2 &#215; 2 = 8 uncoloured blocks.'],
      ['Step 4: the eight blocks, frozen fully separated', 'Blue a&#179;, three amber a&#178;b slabs, three green ab&#178; bars and pink b&#179; &#8212; count them: 1 + 3 + 3 + 1.'],
    ],
    'product-of-binomials': [
      ['Step 1: the rectangle, frozen', 'One rectangle with sides a + b and c + d &#8212; the left-hand side of the identity, drawn at a = 5, b = 3, c = 4, d = 2.'],
      ['Step 2: the two splits, frozen', 'One amber tick on the top side, one on the left. The a + b and c + d labels have moved outward to make room.'],
      ['Step 3: the two cuts, frozen', 'A vertical and a horizontal cut make four outlined rectangles &#8212; a multiplication grid, uncoloured.'],
      ['Step 4: the four pieces, frozen apart', 'Blue ac, amber ad, green bc and pink bd &#8212; four different products, one piece each.'],
    ],
    'square-of-multinomial': [
      ['Step 1: the square, frozen', 'One square whose side is a + b + c + d &#8212; the left-hand side of the identity, drawn at a = 5, b = 3, c = 4, d = 2.'],
      ['Step 2: the side splits, frozen', 'Three amber ticks on the top and three on the left, in the same order. The combined label has moved outward.'],
      ['Step 3: the 4 &#215; 4 grid, frozen', 'Three cuts each way make sixteen uncoloured cells &#8212; one for every ordered choice of two terms.'],
      ['Step 4: squares and twin pairs, frozen', 'Four blue squares on the dashed diagonal, and six pairs of twins, each pair in its own colour.'],
    ],
  };
  const EXPLANATIONS = {
    'square-of-sum': {
      'step-1': `One area, two future descriptions: the outer label $(a+b)^2$ is the identity's left side, and the proof only ever rearranges. [Learn more about the starting square](!#reading-the-starting-square) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `The split is pure bookkeeping — no area moves — but it hands every future piece its dimensions. [Learn more about the side split](!#splitting-each-side-into-a-and-b) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `Four outlined cells, and FOIL appears as geometry: each cell is one product of $(a+b)(a+b)$. [Learn more about the grid cuts](!#drawing-the-grid-cuts) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `[Learn more about the four pieces](!#colouring-the-four-pieces-in-sequence) · [The identity at a glance](!#identity-at-a-glance)`,
    },
    'square-of-difference': {
      'step-1': `The target $(a-b)^2$ is smaller than what is on screen — this proof covers and corrects instead of cutting. [Learn more about the starting square](!#reading-the-starting-square) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `The marked corner is a reference, not a removal — it will become the witness where two strips overlap. [Learn more about the b² corner](!#marking-the-b-squared-corner) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `Two $ab$ strips cover everything but the target, overlapping once: $a^2 = (2ab - b^2) + (a-b)^2$ in one picture. [Learn more about the strips](!#two-ab-strips-with-an-overlap) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `Pulling the strips apart shows the double count: subtract $2ab$, rebate $b^2$ — both signs forced by geometry. [Learn more about the discard step](!#the-discard-step) · [The identity at a glance](!#identity-at-a-glance)`,
    },
    'square-of-trinomial': {
      'step-1': `One more term costs nothing structurally — the argument stays split, cut, add. [Learn more about the starting square](!#reading-the-starting-square) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `Three labelled segments per edge: cell $(i, j)$ will measure segment $i$ by segment $j$, no further thought needed. [Learn more about the three-way split](!#splitting-each-side-into-three-segments) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `Nine cells, six colours: the diagonal holds the squares, and each off-diagonal colour appears twice, mirrored — $xy = yx$ drawn. [Learn more about the 3×3 grid](!#building-the-3x3-grid) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `Exploded, the pieces count themselves: three squares plus three doubled pairs — six terms, not nine. [Learn more about the explosion view](!#the-explosion-view) · [The identity at a glance](!#identity-at-a-glance)`,
    },
    'difference-of-squares': {
      'step-1': `The family's only factoring proof: a difference will be reshaped into a product rather than a square into pieces. [Learn more about the starting square](!#reading-the-starting-square) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `Subtraction as geometry: the corner is a literal hole about to be punched, its edges already labelled $b$ and $a-b$. [Learn more about the removal mark](!#marking-the-b-squared-removal) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `The L-shape splits into two pieces sharing the factor $(a-b)$ — the algebraic hint that they can dock into one rectangle. [Learn more about the L-shape](!#splitting-the-l-shape-into-two-rectangles) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `The settled rectangle has sides $a+b$ and $a-b$: the factorisation is now a measurement, not a formula. [Learn more about lift, rotate, and place](!#lift-rotate-and-place) · [The identity at a glance](!#identity-at-a-glance)`,
    },
    'cube-of-sum': {
      'step-1': `One volume, two future descriptions: the label $(a+b)^3$ is the identity's left side, and the proof only ever cuts and moves. [Learn more about the starting cube](!#reading-the-starting-cube) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `Three edges, each split into $a$ and $b$: two choices in each of three directions, so $2 \\times 2 \\times 2 = 8$ blocks are coming. [Learn more about the edge split](!#splitting-each-edge-into-a-and-b) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `Eight uncoloured blocks: each one is a product of the expansion $(a+b)(a+b)(a+b)$. [Learn more about the three cuts](!#making-the-three-cuts) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `Use the four block buttons to highlight one shape at a time. [Learn more about the eight blocks](!#sorting-the-eight-blocks) · [Why the coefficients are 3](!#why-the-coefficients-are-3)`,
    },
    'product-of-binomials': {
      'step-1': `One area, two future descriptions: the label $(a+b)(c+d)$ is the identity's left side, and the proof only ever cuts. [Learn more about the starting rectangle](!#reading-the-starting-rectangle) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `The two sides are split independently, so every length on top will meet every length on the left. [Learn more about the splits](!#splitting-the-two-sides) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `Four outlined cells: a multiplication grid with one cell for each product. [Learn more about the two cuts](!#drawing-the-two-cuts) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `The pieces colour in FOIL order: first, outer, inner, last. [Learn more about the four pieces](!#colouring-the-four-pieces) · [How this connects to FOIL](!#how-this-connects-to-foil)`,
    },
    'square-of-multinomial': {
      'step-1': `One area, two future descriptions: the label is the identity's left side, and the proof only ever cuts. [Learn more about the starting square](!#reading-the-starting-square) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-2': `Both sides are split in the same order. That is what will put the squares on the diagonal. [Learn more about the splits](!#splitting-each-side-into-n-segments) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-3': `A sum of $n$ terms gives $n \\times n$ cells, one for every ordered choice of two terms. [Learn more about the grid](!#building-the-n-by-n-grid) · [The identity at a glance](!#identity-at-a-glance)`,
      'step-4': `Press **Fold the pairs** to lay each cell on its twin, or use the number panel to add a term. [Learn more about the twin pairs](!#colouring-squares-and-twin-pairs) · [Why it works for any number of terms](!#why-it-works-for-any-number-of-terms)`,
    },
  };
  const prefix = DIAGRAM_PREFIX[params.view];
  const stateUnits = {};
  UNIT_TEXTS[params.view].forEach(([caption, text], i) => {
    stateUnits[`step-${i + 1}`] = demoUnitFrame({
      svg: identityDiagrams[`${prefix}-${i + 1}`], caption, text,
    });
  });
  const explanations = EXPLANATIONS[params.view];

  // How-to instructions and animated demos (ToolDemoPlayer v3), keyed by view.
  // The tools step through animated transitions; every Forward / Back / Play /
  // Reset is followed by an `until` on the Steps panel's card count (the panel
  // shows one card per step reached), so instant replay lands on the same step.
  const INSTRUCTIONS = {
    'square-of-sum': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws one square of side $a + b$: area $(a+b)^2$. [Learn more about the starting square](!#reading-the-starting-square)',
      'Step 2 marks each side as $a$ then $b$; no area moves. [Learn more about the side split](!#splitting-each-side-into-a-and-b)',
      'Step 3 drops a cut from each mark: four outlined rectangles. [Learn more about the grid cuts](!#drawing-the-grid-cuts)',
      'Step 4 colours the pieces $a^2$, $b^2$ and two $ab$ rectangles: $(a+b)^2 = a^2 + 2ab + b^2$. [Learn more about the four pieces](!#colouring-the-four-pieces-in-sequence)',
      'The note under the **Steps** panel explains the current step and links to its section. [Learn more about the identity at a glance](!#identity-at-a-glance)',
    ],
    'square-of-difference': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws a square of side $a$: area $a^2$. [Learn more about the starting square](!#reading-the-starting-square)',
      'Step 2 marks $b^2$ in the corner; the side splits into $a - b$ and $b$. [Learn more about the b² corner](!#marking-the-b-squared-corner)',
      'Step 3 lays two $ab$ strips over the rest, overlapping on $b^2$; the $(a-b)^2$ square remains. [Learn more about the two strips](!#two-ab-strips-with-an-overlap)',
      'Step 4 pulls the strips apart: $a^2 = ab + ab - b^2 + (a-b)^2$, so $(a-b)^2 = a^2 - 2ab + b^2$. [Learn more about the discard step](!#the-discard-step)',
      'The note under the **Steps** panel explains the current step and links to its section. [Learn more about the identity at a glance](!#identity-at-a-glance)',
    ],
    'square-of-trinomial': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws one square of side $a + b + c$: area $(a+b+c)^2$. [Learn more about the starting square](!#reading-the-starting-square)',
      'Step 2 splits each side into segments $a$, $b$, $c$. [Learn more about the three-way split](!#splitting-each-side-into-three-segments)',
      'Step 3 cuts the square into 9 rectangles: $a^2$, $b^2$, $c^2$ on the diagonal, matching pairs off it. [Learn more about the 3×3 grid](!#building-the-3x3-grid)',
      'Step 4 pushes the 9 pieces apart and back: $(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$. [Learn more about the explosion view](!#the-explosion-view)',
      'The note under the **Steps** panel explains the current step and links to its section. [Learn more about the identity at a glance](!#identity-at-a-glance)',
    ],
    'difference-of-squares': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws a square of side $a$: area $a^2$. [Learn more about the starting square](!#reading-the-starting-square)',
      'Step 2 marks the $b^2$ corner to be removed. [Learn more about the removal mark](!#marking-the-b-squared-removal)',
      'Step 3 removes $b^2$; the L-shape left splits into $(a-b) \\cdot b$ and $a(a-b)$. [Learn more about the L-shape](!#splitting-the-l-shape-into-two-rectangles)',
      'Step 4 lifts the top strip, rotates it 90° and docks it: one rectangle $(a+b) \\times (a-b)$. [Learn more about lift, rotate, and place](!#lift-rotate-and-place)',
      'The note under the **Steps** panel explains the current step and links to its section. [Learn more about the identity at a glance](!#identity-at-a-glance)',
    ],
    'cube-of-sum': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws one cube of edge $a + b$: volume $(a+b)^3$. [Learn more about the starting cube](!#reading-the-starting-cube)',
      'Step 2 marks each of three edges as $a$ then $b$; no volume moves. [Learn more about the edge split](!#splitting-each-edge-into-a-and-b)',
      'Step 3 cuts through each mark: eight uncoloured blocks. [Learn more about the three cuts](!#making-the-three-cuts)',
      'Step 4 colours and separates the blocks $a^3$, three $a^2b$, three $ab^2$ and $b^3$: $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. [Learn more about the eight blocks](!#sorting-the-eight-blocks)',
      'The **a** and **b** sliders resize the blocks, and after Step 4 the four block buttons highlight one shape each. [Learn more about the controls](!#using-the-controls)',
    ],
    'product-of-binomials': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws one rectangle with sides $a + b$ and $c + d$: area $(a+b)(c+d)$. [Learn more about the starting rectangle](!#reading-the-starting-rectangle)',
      'Step 2 marks the top side as $a$ then $b$ and the left side as $c$ then $d$; no area moves. [Learn more about the splits](!#splitting-the-two-sides)',
      'Step 3 drops a cut from each mark: four outlined rectangles. [Learn more about the two cuts](!#drawing-the-two-cuts)',
      'Step 4 colours the pieces $ac$, $ad$, $bc$ and $bd$ and moves them apart: $(a+b)(c+d) = ac + ad + bc + bd$. [Learn more about the four pieces](!#colouring-the-four-pieces)',
      'The **a**, **b**, **c**, **d** sliders resize the rectangle, and after Step 4 the four piece buttons highlight one piece each. [Learn more about the controls](!#using-the-controls)',
    ],
    'square-of-multinomial': [
      '**Forward ▶▶** animates the proof one step ahead and **◀◀ Back** one step back; the **Steps** panel on the right adds a card for each step reached. [Learn more about the controls](!#using-the-controls)',
      '**▶ Play** runs the proof through to Step 4, **⏸ Pause** stops it in place, **↺ Reset** returns to Step 1, and **Speed** sets 0.5× to 2×. [Learn more about the controls](!#using-the-controls)',
      'The **Number of terms** panel above the picture sets the number of terms from 2 to 10 at any step: buttons for 2 to 6, a number field for 2 to 10. 4 is only the starting example. [Learn more about the controls](!#using-the-controls)',
      'Step 1 draws one square whose side is the whole sum; step 2 marks both sides into the same segments. [Learn more about the splits](!#splitting-each-side-into-n-segments)',
      'Step 3 cuts through every mark: an $n \\times n$ grid of uncoloured cells. [Learn more about the grid](!#building-the-n-by-n-grid)',
      'Step 4 colours the squares on the diagonal, then each pair of twin cells together: squares once, every product twice. [Learn more about the twin pairs](!#colouring-squares-and-twin-pairs)',
      'After Step 4, **Fold the pairs** flips the cells above the diagonal onto their twins. [Learn more about why it works for any number of terms](!#why-it-works-for-any-number-of-terms)',
    ],
  };
  const DEMOS = {
    "square-of-sum": {
      "reading-the-starting-square": {
        "title": "Stepping through the proof",
        "script": [
          {
            "say": "TAP Forward ▶▶\nStep 2: each side marked a, then b.\nNo area moves."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nStep 3: a cut from each mark.\nFour rectangles, not yet coloured."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4: a², b² and two ab pieces colour in.\n(a+b)² = a² + 2ab + b²."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nColour gone: four outlined rectangles."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 3200
          }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nStops on Step 4."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2200
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1. Intro replays."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, each side marked a, then b."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2200
          },
          {
            "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nStops on Step 4."
          },
          {
            "set": "select",
            "value": "1"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2400
          }
        ]
      },
      "colouring-the-four-pieces-in-sequence": {
        "title": "Step 4 and back",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: a², b² and two ab pieces colour in.\n(a+b)² = a² + 2ab + b²."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nColour gone: four outlined rectangles."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4 again: a², then b², then both ab.\nThe two ab pieces are the 2 in 2ab."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1: the starting square."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          }
        ]
      }
    },
    "square-of-difference": {
      "reading-the-starting-square": {
        "title": "Stepping through the proof",
        "script": [
          {
            "say": "TAP Forward ▶▶\nStep 2: b² marked in the corner.\nSide splits into a − b and b."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nStep 3: two ab strips cover the rest.\nOverlap on b². (a − b)² remains."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4: strips slide apart and back.\na² = ab + ab − b² + (a − b)²."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nStrips in place, overlapping on b²."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 3200
          }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nEnds on Step 4; strips keep moving."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2200
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1. Intro replays."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, b² marked in the corner."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2200
          },
          {
            "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nEnds on Step 4; strips keep moving."
          },
          {
            "set": "select",
            "value": "1"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2400
          }
        ]
      },
      "the-discard-step": {
        "title": "Step 4 and back",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: strips slide apart and back.\na² = ab + ab − b² + (a − b)²."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nStrips in place, overlapping on b²."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4 again: b² was covered twice.\n(a − b)² = a² − 2ab + b²."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1: the starting square."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          }
        ]
      }
    },
    "square-of-trinomial": {
      "reading-the-starting-square": {
        "title": "Stepping through the proof",
        "script": [
          {
            "say": "TAP Forward ▶▶\nStep 2: each side split into a, b, c."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nStep 3: grid of 9 rectangles.\nDiagonal a², b², c². Off-diagonal pairs match."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4: pieces explode apart and re-form.\n(a+b+c)² = a² + b² + c² + 2ab + 2ac + 2bc."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nNine cells together, no explosion."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 3200
          }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nEnds on Step 4; pieces keep exploding."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2200
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1. Intro replays."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, each side split into a, b, c."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2200
          },
          {
            "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nEnds on Step 4; pieces keep exploding."
          },
          {
            "set": "select",
            "value": "1"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2400
          }
        ]
      },
      "the-explosion-view": {
        "title": "Step 4 and back",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: pieces explode apart and re-form.\n(a+b+c)² = a² + b² + c² + 2ab + 2ac + 2bc."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nNine cells together, no explosion."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4 again: count the pieces.\n3 squares + 3 matching pairs = 6 terms."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1: the starting square."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          }
        ]
      }
    },
    "difference-of-squares": {
      "reading-the-starting-square": {
        "title": "Stepping through the proof",
        "script": [
          {
            "say": "TAP Forward ▶▶\nStep 2: b² corner marked for removal."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nStep 3: b² removed.\nThe L splits into (a−b)·b and a·(a−b)."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4: top strip lifts, rotates 90°, docks.\nOne rectangle: (a+b) × (a−b)."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nStrip back on top of the L."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 3200
          }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nStops on Step 4."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2200
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1. Intro replays."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          },
          {
            "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, b² corner marked for removal."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(2):last-child"
          },
          {
            "wait": 2200
          },
          {
            "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nStops on Step 4."
          },
          {
            "set": "select",
            "value": "1"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2400
          }
        ]
      },
      "lift-rotate-and-place": {
        "title": "Step 4 and back",
        "script": [
          {
            "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: top strip lifts, rotates 90°, docks.\nOne rectangle: (a+b) × (a−b)."
          },
          {
            "set": "select",
            "value": "0.5"
          },
          {
            "wait": 400
          },
          {
            "click": {
              "button": "▶ Play",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child",
            "ms": 15000
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP ◀◀ Back\nBack to Step 3.\nStrip back on top of the L."
          },
          {
            "click": {
              "button": "◀◀ Back",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(3):last-child"
          },
          {
            "wait": 2600
          },
          {
            "say": "TAP Forward ▶▶\nStep 4 again: lift, rotate, place.\na² − b² = (a+b)(a−b)."
          },
          {
            "click": {
              "button": "Forward ▶▶",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(4):last-child"
          },
          {
            "wait": 3000
          },
          {
            "say": "TAP ↺ Reset\nBack to Step 1: the starting square."
          },
          {
            "click": {
              "button": "↺ Reset",
              "exact": true
            }
          },
          {
            "until": "aside ol > li:nth-child(1):last-child"
          },
          {
            "wait": 2400
          }
        ]
      }
    },
    "cube-of-sum": {
      "reading-the-starting-cube": {
        "title": "Stepping through the proof",
        "script": [
          { "say": "TAP Forward ▶▶\nStep 2: each edge marked a, then b.\nNo volume moves." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(2):last-child" },
          { "wait": 2400 },
          { "say": "TAP Forward ▶▶\nStep 3: a cut through each mark.\nEight blocks, not yet coloured." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child" },
          { "wait": 2600 },
          { "say": "TAP Forward ▶▶\nStep 4: the blocks colour in and move apart.\n(a+b)³ = a³ + 3a²b + 3ab² + b³." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 12000 },
          { "wait": 3400 },
          { "say": "TAP ◀◀ Back\nBack to Step 3.\nBlocks together again, colour gone." },
          { "click": { "button": "◀◀ Back", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child", "ms": 12000 },
          { "wait": 3200 }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          { "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nStops on Step 4." },
          { "set": "select", "value": "0.5" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2200 },
          { "say": "TAP ↺ Reset\nBack to Step 1. Intro replays." },
          { "click": { "button": "↺ Reset", "exact": true } },
          { "until": "aside ol > li:nth-child(1):last-child" },
          { "wait": 2400 },
          { "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, each edge marked a, then b." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(2):last-child" },
          { "wait": 2200 },
          { "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nStops on Step 4." },
          { "set": "select", "value": "1" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2400 }
        ]
      },
      "sorting-the-eight-blocks": {
        "title": "Step 4 and back",
        "script": [
          { "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: eight blocks, coloured by shape.\n(a+b)³ = a³ + 3a²b + 3ab² + b³." },
          { "set": "select", "value": "0.5" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2600 },
          { "say": "TAP ◀◀ Back\nBack to Step 3.\nBlocks together again, colour gone." },
          { "click": { "button": "◀◀ Back", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child", "ms": 12000 },
          { "wait": 2600 },
          { "say": "TAP Forward ▶▶\nStep 4 again: a³, three a²b, three ab², b³.\nThree slabs and three bars: the two 3s." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 12000 },
          { "wait": 3000 },
          { "say": "TAP ↺ Reset\nBack to Step 1: the starting cube." },
          { "click": { "button": "↺ Reset", "exact": true } },
          { "until": "aside ol > li:nth-child(1):last-child" },
          { "wait": 2400 }
        ]
      }
    },
    "product-of-binomials": {
      "reading-the-starting-rectangle": {
        "title": "Stepping through the proof",
        "script": [
          { "say": "TAP Forward ▶▶\nStep 2: top marked a, then b. Left marked c, then d.\nNo area moves." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(2):last-child" },
          { "wait": 2400 },
          { "say": "TAP Forward ▶▶\nStep 3: a cut from each mark.\nFour rectangles, not yet coloured." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child" },
          { "wait": 2600 },
          { "say": "TAP Forward ▶▶\nStep 4: ac, ad, bc, bd colour in and move apart.\n(a+b)(c+d) = ac + ad + bc + bd." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 12000 },
          { "wait": 3200 },
          { "say": "TAP ◀◀ Back\nBack to Step 3.\nColour gone: four outlined rectangles." },
          { "click": { "button": "◀◀ Back", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child", "ms": 12000 },
          { "wait": 3200 }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          { "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nStops on Step 4." },
          { "set": "select", "value": "0.5" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2200 },
          { "say": "TAP ↺ Reset\nBack to Step 1. Intro replays." },
          { "click": { "button": "↺ Reset", "exact": true } },
          { "until": "aside ol > li:nth-child(1):last-child" },
          { "wait": 2400 },
          { "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, both sides marked." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(2):last-child" },
          { "wait": 2200 },
          { "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nStops on Step 4." },
          { "set": "select", "value": "1" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2400 }
        ]
      },
      "colouring-the-four-pieces": {
        "title": "Step 4 and back",
        "script": [
          { "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: four pieces, one for each product.\n(a+b)(c+d) = ac + ad + bc + bd." },
          { "set": "select", "value": "0.5" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2600 },
          { "say": "TAP ◀◀ Back\nBack to Step 3.\nColour gone: four outlined rectangles." },
          { "click": { "button": "◀◀ Back", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child", "ms": 12000 },
          { "wait": 2600 },
          { "say": "TAP Forward ▶▶\nStep 4 again: ac, then ad, then bc, then bd.\nFirst, outer, inner, last." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 12000 },
          { "wait": 3000 },
          { "say": "TAP ↺ Reset\nBack to Step 1: the starting rectangle." },
          { "click": { "button": "↺ Reset", "exact": true } },
          { "until": "aside ol > li:nth-child(1):last-child" },
          { "wait": 2400 }
        ]
      }
    },
    "square-of-multinomial": {
      "reading-the-starting-square": {
        "title": "Stepping through the proof",
        "script": [
          { "say": "TAP Forward ▶▶\nStep 2: both sides marked a, b, c, d.\nNo area moves." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(2):last-child" },
          { "wait": 2400 },
          { "say": "TAP Forward ▶▶\nStep 3: a cut through every mark.\nSixteen cells, not yet coloured." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child" },
          { "wait": 2600 },
          { "say": "TAP Forward ▶▶\nStep 4: squares on the diagonal, then the twin pairs.\nSquares once, every product twice." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 14000 },
          { "wait": 3200 },
          { "say": "TAP ◀◀ Back\nBack to Step 3.\nColour gone: sixteen outlined cells." },
          { "click": { "button": "◀◀ Back", "exact": true } },
          { "until": "aside ol > li:nth-child(3):last-child", "ms": 14000 },
          { "wait": 3200 }
        ]
      },
      "using-the-controls": {
        "title": "Play, speed and reset",
        "script": [
          { "say": "SELECT Speed 2×, TAP ▶ Play\nWhole proof at double speed.\nStops on Step 4." },
          { "set": "select", "value": "0.5" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2200 },
          { "say": "TAP ↺ Reset\nBack to Step 1. Intro replays." },
          { "click": { "button": "↺ Reset", "exact": true } },
          { "until": "aside ol > li:nth-child(1):last-child" },
          { "wait": 2400 },
          { "say": "TAP Forward ▶▶\nOne step at 2×: Step 2, both sides marked." },
          { "click": { "button": "Forward ▶▶", "exact": true } },
          { "until": "aside ol > li:nth-child(2):last-child" },
          { "wait": 2200 },
          { "say": "SELECT Speed 1×, TAP ▶ Play\nRuns on from Step 2 at normal speed.\nStops on Step 4." },
          { "set": "select", "value": "1" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2400 }
        ]
      },
      "colouring-squares-and-twin-pairs": {
        "title": "Step 4 and the fold",
        "script": [
          { "say": "SELECT Speed 2×, TAP ▶ Play\nStep 4: four squares, six pairs of twins." },
          { "set": "select", "value": "0.5" },
          { "wait": 400 },
          { "click": { "button": "▶ Play", "exact": true } },
          { "until": "aside ol > li:nth-child(4):last-child", "ms": 20000 },
          { "wait": 2400 },
          { "say": "TAP Fold the pairs\nEach cell above the diagonal lands on its twin.\nLabels become 2ab, 2ac, …" },
          { "click": { "button": "Fold the pairs", "exact": true } },
          { "wait": 3200 },
          { "say": "TAP Unfold the pairs\nThe cells flip back: sixteen cells again." },
          { "click": { "button": "Unfold the pairs", "exact": true } },
          { "wait": 2800 },
          { "say": "TAP ↺ Reset\nBack to Step 1: the starting square." },
          { "click": { "button": "↺ Reset", "exact": true } },
          { "until": "aside ol > li:nth-child(1):last-child" },
          { "wait": 2400 }
        ]
      }
    }
  };
  const instructions = INSTRUCTIONS[params.view];
  const demos = DEMOS[params.view];

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools(`algebra-identities-${params.view}`),
      sectionsContent: currentConfig.sectionsContent,
      introContent,
      faqQuestions: currentConfig.faqQuestions,
      schemas,
      stateUnits,
      explanations,
      seoData: {
        title: currentConfig.title,
        description: currentConfig.description,
        keywords: currentConfig.keywords.join(", "),
        url: currentConfig.url,
        name: currentConfig.name,
        category: currentConfig.category,
        subCategory: currentConfig.subCategory
      },
      currentView: params.view,
      componentName: currentConfig.component,
      h1Title: currentConfig.h1,
      h1Subtitle: currentConfig.subtitle || null
    }
  }
}


function getFeatureList(view) {
  const features = {
    'square-of-sum': [
      "Animated geometric dissection of (a+b)²",
      "Interactive step-by-step proof",
      "Adjustable animation speed",
      "Step navigation controls",
      "Visual area decomposition"
    ],
    'square-of-difference': [
      "Animated geometric dissection of (a-b)²",
      "Interactive step-by-step proof",
      "Adjustable animation speed",
      "Step navigation controls",
      "Visual area decomposition"
    ],
    'square-of-trinomial': [
      "Animated 3x3 grid dissection of (a+b+c)²",
      "Interactive step-by-step proof",
      "Adjustable animation speed",
      "Step navigation controls",
      "Visual area decomposition into 9 pieces"
    ],
    'difference-of-squares': [
      "Animated slice-and-rearrange proof of a² - b²",
      "Interactive step-by-step factoring",
      "Adjustable animation speed",
      "Step navigation controls",
      "Visual rearrangement to (a+b)(a-b)"
    ],
    'cube-of-sum': [
      "Animated 3D dissection of (a+b)³ into eight blocks",
      "Interactive step-by-step proof",
      "Adjustable animation speed",
      "Step navigation controls",
      "Sliders for a and b",
      "Highlight blocks by shape"
    ],
    'product-of-binomials': [
      "Animated area dissection of (a+b)(c+d) into four pieces",
      "Interactive step-by-step proof",
      "Adjustable animation speed",
      "Step navigation controls",
      "Sliders for a, b, c and d",
      "Highlight each piece"
    ],
    'square-of-multinomial': [
      "Animated grid dissection of the square of a sum of 2 to 10 terms",
      "Interactive step-by-step proof",
      "Adjustable animation speed",
      "Step navigation controls",
      "Buttons and a number field for the number of terms, 2 to 10",
      "Fold the grid along its diagonal"
    ]
  }
  return features[view] || []
}


export default function AlgebraicIdentityViewPage({
  relatedTools, seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  currentView,
  componentName,
  h1Title,
  h1Subtitle,
  stateUnits,
  explanations,
  instructions,
  demos
}) {

  const TOOLS = { SquareOfSum, SquareOfDifference, SquareOfTrinomial, DifferenceOfSquares, CubeOfSum, ProductOfBinomials, SquareOfMultinomial }
  const Tool = TOOLS[componentName]
  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <Tool explanations={explanations} />
    </ToolDemoPlayer>
  )

  // Line 1: per-view section slugs. The slots are shared across views —
  // obj1 = identity overview (group), obj2..obj5 = the four proof steps
  // (each carries its frozen unit), obj6 = the view's deeper why-section,
  // obj7 = controls, obj8 = related.
  const VIEW_SLUGS = {
    'square-of-sum': ['identity-at-a-glance', 'reading-the-starting-square',
      'splitting-each-side-into-a-and-b', 'drawing-the-grid-cuts',
      'colouring-the-four-pieces-in-sequence', 'why-the-middle-term-is-2ab',
      'using-the-controls', 'related-concepts-and-tools'],
    'square-of-difference': ['identity-at-a-glance', 'reading-the-starting-square',
      'marking-the-b-squared-corner', 'two-ab-strips-with-an-overlap',
      'the-discard-step', 'why-the-signs-land-where-they-do',
      'using-the-controls', 'related-concepts-and-tools'],
    'square-of-trinomial': ['identity-at-a-glance', 'reading-the-starting-square',
      'splitting-each-side-into-three-segments', 'building-the-3x3-grid',
      'the-explosion-view', 'why-each-cross-product-is-doubled',
      'using-the-controls', 'related-concepts-and-tools'],
    'difference-of-squares': ['identity-at-a-glance', 'reading-the-starting-square',
      'marking-the-b-squared-removal', 'splitting-the-l-shape-into-two-rectangles',
      'lift-rotate-and-place', 'why-this-identity-is-so-useful',
      'using-the-controls', 'related-concepts-and-tools'],
    'cube-of-sum': ['identity-at-a-glance', 'reading-the-starting-cube',
      'splitting-each-edge-into-a-and-b', 'making-the-three-cuts',
      'sorting-the-eight-blocks', 'why-the-coefficients-are-3',
      'using-the-controls', 'related-concepts-and-tools'],
    'product-of-binomials': ['identity-at-a-glance', 'reading-the-starting-rectangle',
      'splitting-the-two-sides', 'drawing-the-two-cuts',
      'colouring-the-four-pieces', 'how-this-connects-to-foil',
      'using-the-controls', 'related-concepts-and-tools'],
    'square-of-multinomial': ['identity-at-a-glance', 'reading-the-starting-square',
      'splitting-each-side-into-n-segments', 'building-the-n-by-n-grid',
      'colouring-squares-and-twin-pairs', 'why-it-works-for-any-number-of-terms',
      'using-the-controls', 'related-concepts-and-tools'],
  }
  const slugs = VIEW_SLUGS[currentView] || []

  const genericSections = Object.keys(sectionsContent).length > 0
    ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
        const obj = sectionsContent[`obj${n}`] || {}
        const row = {
          id: slugs[n - 1] || String(n),
          title: obj.title || '',
          link: '',
          content: [obj.content || ''],
        }
        // obj1 carries its member-link after-text; obj2..obj5 carry their
        // frozen-step units as [content, unit, after].
        if (n === 1 && obj.after) row.content.push(obj.after)
        if (n >= 2 && n <= 5 && stateUnits && stateUnits[`step-${n - 1}`]) {
          row.content.push(
            <div key={`u-step-${n - 1}`}
                 dangerouslySetInnerHTML={{ __html: stateUnits[`step-${n - 1}`] }} />
          )
          if (obj.after) row.content.push(obj.after)
        }
        if (demos && demos[row.id] && Tool) row.content.unshift(demo(row.id))
        return row
      }).filter(section => section.title)
    : []

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Learn Math Class" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />

        <meta name="robots" content="index, follow" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.webApplication)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.breadcrumb)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.faq)
          }}
        />
      </Head>
      <br />
      <br />
      <br />
      <br />
      <OperaSidebar
        side='right'
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb />
      <br />
      <br />
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>{h1Title}</h1>
      {h1Subtitle && (
        <p style={{textAlign:'center', maxWidth:'760px', margin:'0 auto 14px', padding:'0 16px', fontSize:'17px', lineHeight:1.5, color:'#3a4a5e'}}>
          {h1Subtitle}
        </p>
      )}
      <div style={{width:'80%', margin:'auto'}}>
        <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
      </div>
      <br/>

      <SiblingsNav
       bg="#fafaf7"
  color="#2c5d99"
  activeColor="#143a66"
  activeBg="#dde9f7"
      >
        {componentName === 'SquareOfSum' && (
          <div style={{ zoom: 0.9 }}>
            <SquareOfSum explanations={explanations} />
          </div>
        )}

        {componentName === 'SquareOfDifference' && (
          <div style={{ zoom: 0.9 }}>
            <MobileFit>
            <SquareOfDifference explanations={explanations} />
            </MobileFit>
          </div>
        )}

        {componentName === 'SquareOfTrinomial' && (
          <div style={{ zoom: 0.9 }}>
            <MobileFit>
            <SquareOfTrinomial explanations={explanations} />
            </MobileFit>
          </div>
        )}

        {componentName === 'DifferenceOfSquares' && (
          <div style={{ zoom: 0.9 }}>
            <DifferenceOfSquares explanations={explanations} />
          </div>
        )}

        {componentName === 'CubeOfSum' && (
          <div style={{ zoom: 0.9 }}>
            <CubeOfSum explanations={explanations} />
          </div>
        )}

        {componentName === 'ProductOfBinomials' && (
          <div style={{ zoom: 0.9 }}>
            <ProductOfBinomials explanations={explanations} />
          </div>
        )}

        {componentName === 'SquareOfMultinomial' && (
          <div style={{ zoom: 0.9 }}>
            <SquareOfMultinomial explanations={explanations} />
          </div>
        )}
      </SiblingsNav>

      <br />
      {genericSections.length > 0 && (
        <>
          <SectionTableOfContents sections={genericSections} />
          <br />
          <br />
          <br />
          <IntroSection
            id={introContent.id}
            title={introContent.title}
            content={introContent.content}
            backgroundColor='#f9fafb'
            textColor="#06357a"
          />
          <br />
          <br />
          <RelatedTools tools={relatedTools}/>
          <Sections sections={genericSections} />
        </>
      )}
      <br />
      <br />
      <br />
    </>
  )
}