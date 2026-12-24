
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../../pages/pages.css'
import Head from 'next/head'
import Link from 'next/link'
import fs from 'fs'
import path from 'path'
import identityDiagrams from '@/app/components/algebra/identities/identityDiagrams'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Seven animated visual proofs of the basic algebraic identities: (a + b)², (a − b)², (a + b + c)², a² − b², (a + b)³, (a + b)(c + d) and (a + b + c + d)². Each one cuts a square or a cube into pieces and rearranges them, so you can see where every term of the identity comes from.",
}


export async function getStaticProps(){

  const pageFile = path.join(process.cwd(), 'pages/algebra/visual-tools/identities/index.jsx')
  const dateModified = fs.statSync(pageFile).mtime.toISOString()

  const keyWords = [
    "algebraic identities",
    "visual algebra proofs",
    "geometric proofs of identities",
    "square of sum visualization",
    "square of difference visualization",
    "square of trinomial visualization",
    "difference of squares visualization",
    "cube of sum visualization",
    "product of two binomials visualization",
    "FOIL area model",
    "square of a multinomial visualization",
    "(a+b+c+d)^2 proof",
    "(a+b)^2 proof",
    "(a-b)^2 proof",
    "(a+b+c)^2 proof",
    "a^2 - b^2 proof",
    "(a+b)^3 proof",
    "interactive algebra tools",
    "visual mathematics",
    "algebra geometric dissection",
    "animated algebraic identities"
  ]

  const sectionsContent = {

    obj1: {
      title: `What These Visualizers Do`,
      content: `Each visualizer in this collection turns one algebraic identity into an animated geometric proof. A square is built, marked, cut, and rearranged step by step. At the end, the same area is described two ways — and that double description is the identity. The cube of a sum works the same way one dimension up: a cube takes the place of the square, and volume takes the place of area.

Every tool follows the same four-step rhythm: a **starting square** that represents the identity's left-hand side, a **labelling step** that splits sides into named segments, a **dissection or rearrangement** that physically reorganises the area, and a **summing step** that adds up the pieces to produce the right-hand side. Across the seven identities the specifics differ — what gets cut, what overlaps, what rotates — but the underlying argument is always the same: total area is preserved, only its arrangement changes.

The animation is paired with a written step panel that updates as you move forward. By the time you reach the final step, the equation has been built piece by piece, and you can read it directly off the diagram instead of recalling it from memory.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Learning by Watching Areas Move`,
      content: `Algebraic identities are usually presented as formulas to memorise. The [algebraic identities table](!/tables/algebra-identities) lists them that way, by family. The visual approach replaces memorisation with a physical argument that you can watch happen. Two ideas do most of the work:

• **Area is conserved under cutting and rearranging.** Slice a square into pieces and slide them around — the total area never changes. So if a shape can be described two different ways before and after, those two descriptions must be equal as numbers.

• **Each term in the expansion corresponds to a specific piece.** Instead of $2ab$ being "a coefficient with a 2 in front", it becomes two visibly identical rectangles sitting at opposite corners. Instead of $-2ab$ being a sign rule, it becomes two strips that overlap on a patch counted twice. The sign and the coefficient stop being arbitrary — they are forced by what you see.

This is why the visual proofs tend to stick. You are not remembering a formula; you are remembering a picture, and the formula is what the picture says.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Step Through at Your Own Pace`,
      content: `Every visualizer ships with the same set of controls so you can watch the proof in whatever way suits you best:

• **Play** runs the entire animation end to end. Useful for a first overview before going deeper.

• **Step Forward / Step Back** advance or reverse one transition at a time. Useful when you want to study a specific move — a rotation, a colour fill, an overlap — without it slipping past.

• **Pause** halts whatever is moving without losing position, so you can stop on a frame that matters.

• **Speed** ranges from 0.5× to 2×. Slower for first viewings; faster for review.

• **Reset** returns to step 1 and replays the intro fade-in.

This is why the visualizers reward repeated viewing. The first pass at default speed gives you the overall shape of the proof. A second pass stepping through manually lets you stop on each transition and ask "where did that piece come from? where did it go?" By the third pass the proof has stopped being a sequence of moves and started being a single object you understand all at once.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Pick a Visualizer`,
      content: `Each visualizer has its own dedicated page with a deeper write-up of how the proof works, what the controls do, and why the geometry matches the algebra. Use the brief descriptions below to pick a starting point.

<span id="sum"></span>**Square of a Sum** — $(a+b)^2 = a^2 + 2ab + b^2$. The cleanest entry point: a square is sliced by a 2×2 grid into four rectangles, and the four areas are read off. Best place to start if you have not seen this style of proof before. **[Open Square of a Sum visualizer](!/algebra/visual-tools/identities/square-of-sum)**.

<span id="difference"></span>**Square of a Difference** — $(a-b)^2 = a^2 - 2ab + b^2$. Two strips cover the square but overlap on a small corner; the discard step explains why the middle term is negative and the last term is positive. Best for understanding sign behaviour. **[Open Square of a Difference visualizer](!/algebra/visual-tools/identities/square-of-difference)**.

<span id="trinomial"></span>**Square of a Trinomial** — $(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$. Extends the binomial-square argument to three terms with a 3×3 grid. The final explosion view separates the nine pieces. Best after you are comfortable with the binomial case. **[Open Square of a Trinomial visualizer](!/algebra/visual-tools/identities/square-of-trinomial)**.

<span id="diff-of-squares"></span>**Difference of Squares** — $a^2 - b^2 = (a+b)(a-b)$. A small square is removed from a larger one; the resulting L-shape is sliced and rotated into a rectangle whose sides are exactly the two factors. Best for understanding factoring geometrically. **[Open Difference of Squares visualizer](!/algebra/visual-tools/identities/difference-of-squares)**.

<span id="cube"></span>**Cube of a Sum** — $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. The same argument in three dimensions: a cube is cut into eight blocks, which are coloured by shape and moved apart. Sliders change $a$ and $b$. Best after Square of a Sum, to see where the two coefficients 3 come from. **[Open Cube of a Sum visualizer](!/algebra/visual-tools/identities/cube-of-sum)**.

<span id="product"></span>**Product of Two Binomials** — $(a+b)(c+d) = ac + ad + bc + bd$. A rectangle with two different sides is cut into four pieces, one for each product. Four sliders change the lengths. Best for seeing why FOIL works, and a good second step after Square of a Sum. **[Open Product of Two Binomials visualizer](!/algebra/visual-tools/identities/product-of-binomials)**.

<span id="multinomial"></span>**Square of a Multinomial** — $(a+b+c+d)^2$ and beyond. The number of terms can be anything; the tool draws any number from 2 to 10. The grid shows the squares on the diagonal and every doubled product as a pair of twin cells. A fold button lays each cell on its twin. Best after Square of a Trinomial, to see that the rule is the same for any number of terms. **[Open Square of a Multinomial visualizer](!/algebra/visual-tools/identities/square-of-multinomial)**.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `Related Concepts and Tools`,
      content: `These visualization tools connect to broader algebra concepts and resources:

**Theoretical Foundations:**

• **[Polynomials](!/algebra/polynomials)** — Polynomial structure, terms, degrees, and standard operations.

• **[Factoring](!/algebra/polynomials/factoring)** — Common polynomial factorings including the difference of squares and perfect square trinomials.

• **[Exponents and Powers](!/algebra/powers)** — Power rules and the laws of exponents that underlie squaring and higher powers.

**Reference Tools:**

• **[Powers Table](!/algebra/visual-tools/powers-table)** — Searchable reference of integer powers, useful for spotting perfect squares and computing $(a+b)^2$ for specific values.

**More Visual Tools:**

• **[Algebra Visual Tools](!/algebra/visual-tools)** — Index of all interactive algebra visualizations and proofs, including this identity collection.`,
      before: ``,
      after: ``,
      link: '',
    },

  }

  // Card thumbnails. Same SVGs as the `svg` field of each view in [view].jsx.
  const cardSvgs = {
    'square-of-sum': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="44" height="44" fill="#85B7EB" stroke="#0C447C" stroke-width="1.2"/><rect x="52" y="8" width="20" height="44" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><rect x="8" y="52" width="44" height="20" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><rect x="52" y="52" width="20" height="20" fill="#F4C0D1" stroke="#72243E" stroke-width="1.2"/><text x="30" y="34" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">a²</text><text x="62" y="33" font-family="Georgia,serif" font-size="9" fill="#412402" text-anchor="middle" font-style="italic">ab</text><text x="30" y="66" font-family="Georgia,serif" font-size="9" fill="#412402" text-anchor="middle" font-style="italic">ab</text><text x="62" y="65" font-family="Georgia,serif" font-size="9" fill="#4B1528" text-anchor="middle" font-style="italic">b²</text></svg>`,
    'square-of-difference': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="64" height="20" fill="#FAC775" fill-opacity="0.75" stroke="#854F0B" stroke-width="1"/><rect x="52" y="8" width="20" height="64" fill="#FAC775" fill-opacity="0.75" stroke="#854F0B" stroke-width="1"/><rect x="52" y="8" width="20" height="20" fill="#ED93B1" stroke="#72243E" stroke-width="1.2"/><text x="62" y="22" font-family="Georgia,serif" font-size="9" fill="#4B1528" text-anchor="middle" font-style="italic" font-weight="bold">b²</text><text x="30" y="55" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">(a−b)²</text></svg>`,
    'square-of-trinomial': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="22" height="22" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><rect x="30" y="8" width="18" height="22" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><rect x="48" y="8" width="24" height="22" fill="#F0997B" stroke="#712B13" stroke-width="1"/><rect x="8" y="30" width="22" height="18" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><rect x="30" y="30" width="18" height="18" fill="#97C459" stroke="#27500A" stroke-width="1"/><rect x="48" y="30" width="24" height="18" fill="#AFA9EC" stroke="#3C3489" stroke-width="1"/><rect x="8" y="48" width="22" height="24" fill="#F0997B" stroke="#712B13" stroke-width="1"/><rect x="30" y="48" width="18" height="24" fill="#AFA9EC" stroke="#3C3489" stroke-width="1"/><rect x="48" y="48" width="24" height="24" fill="#F4C0D1" stroke="#72243E" stroke-width="1"/><text x="19" y="22" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">a²</text><text x="39" y="42" font-family="Georgia,serif" font-size="8" fill="#173404" text-anchor="middle" font-style="italic">b²</text><text x="60" y="64" font-family="Georgia,serif" font-size="8" fill="#4B1528" text-anchor="middle" font-style="italic">c²</text></svg>`,
    'difference-of-squares': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M 8 8 L 72 8 L 72 28 L 52 28 L 52 72 L 8 72 Z" fill="#85B7EB" stroke="#0C447C" stroke-width="1.2"/><rect x="52" y="8" width="20" height="20" fill="none" stroke="#993556" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="52" y1="8" x2="72" y2="28" stroke="#993556" stroke-width="1" opacity="0.6"/><line x1="72" y1="8" x2="52" y2="28" stroke="#993556" stroke-width="1" opacity="0.6"/><text x="30" y="48" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">a²−b²</text><text x="62" y="22" font-family="Georgia,serif" font-size="8" fill="#4B1528" text-anchor="middle" font-style="italic">b²</text></svg>`,
    'cube-of-sum': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="32.9,23.4 55.7,29.2 41.4,38.4 18.6,32.6" fill="#e6effa" stroke="#2c5d99" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,53.7 41.4,63 41.4,38.4 55.7,29.2" fill="#cfdff3" stroke="#2c5d99" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,57.2 41.4,63 41.4,38.4 18.6,32.6" fill="#b4cbe9" stroke="#2c5d99" stroke-width="1" stroke-linejoin="round"/><polygon points="32.9,7 55.7,12.8 41.4,22.1 18.6,16.3" fill="#fef3df" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,29.2 41.4,38.4 41.4,22.1 55.7,12.8" fill="#fbe2b9" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,32.6 41.4,38.4 41.4,22.1 18.6,16.3" fill="#f5cf92" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,32.6 41.4,38.4 31.9,44.6 9.2,38.8" fill="#fef3df" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,63 31.9,69.1 31.9,44.6 41.4,38.4" fill="#fbe2b9" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="9.2,63.3 31.9,69.1 31.9,44.6 9.2,38.8" fill="#f5cf92" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="18.6,16.3 41.4,22.1 31.9,28.2 9.2,22.4" fill="#e4f3ea" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,38.4 31.9,44.6 31.9,28.2 41.4,22.1" fill="#c9e6d6" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="9.2,38.8 31.9,44.6 31.9,28.2 9.2,22.4" fill="#a9d5bd" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,29.2 70.8,33 56.6,42.3 41.4,38.4" fill="#fef3df" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="70.8,57.6 56.6,66.8 56.6,42.3 70.8,33" fill="#fbe2b9" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,63 56.6,66.8 56.6,42.3 41.4,38.4" fill="#f5cf92" stroke="#d4881a" stroke-width="1" stroke-linejoin="round"/><polygon points="55.7,12.8 70.8,16.7 56.6,25.9 41.4,22.1" fill="#e4f3ea" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="70.8,33 56.6,42.3 56.6,25.9 70.8,16.7" fill="#c9e6d6" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,38.4 56.6,42.3 56.6,25.9 41.4,22.1" fill="#a9d5bd" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,38.4 56.6,42.3 47.1,48.5 31.9,44.6" fill="#e4f3ea" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="56.6,66.8 47.1,73 47.1,48.5 56.6,42.3" fill="#c9e6d6" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="31.9,69.1 47.1,73 47.1,48.5 31.9,44.6" fill="#a9d5bd" stroke="#2e8b6a" stroke-width="1" stroke-linejoin="round"/><polygon points="41.4,22.1 56.6,25.9 47.1,32.1 31.9,28.2" fill="#fbe9f1" stroke="#992c5d" stroke-width="1" stroke-linejoin="round"/><polygon points="56.6,42.3 47.1,48.5 47.1,32.1 56.6,25.9" fill="#f3d0e0" stroke="#992c5d" stroke-width="1" stroke-linejoin="round"/><polygon points="31.9,44.6 47.1,48.5 47.1,32.1 31.9,28.2" fill="#e9b3cb" stroke="#992c5d" stroke-width="1" stroke-linejoin="round"/></svg>`,
    'product-of-binomials': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="15.7" width="38.6" height="30.9" fill="#dde9f7" stroke="#2c5d99" stroke-width="1.2"/><rect x="8" y="48.8" width="38.6" height="15.4" fill="#fdecd0" stroke="#d4881a" stroke-width="1.2"/><rect x="48.8" y="15.7" width="23.2" height="30.9" fill="#dcefe4" stroke="#2e8b6a" stroke-width="1.2"/><rect x="48.8" y="48.8" width="23.2" height="15.4" fill="#f7dde9" stroke="#992c5d" stroke-width="1.2"/><text x="27.3" y="34" font-family="Georgia,serif" font-size="9" fill="#143a66" text-anchor="middle" font-style="italic">ac</text><text x="27.3" y="59.4" font-family="Georgia,serif" font-size="9" fill="#7a4a08" text-anchor="middle" font-style="italic">ad</text><text x="60.4" y="34" font-family="Georgia,serif" font-size="9" fill="#14503a" text-anchor="middle" font-style="italic">bc</text><text x="60.4" y="59.4" font-family="Georgia,serif" font-size="9" fill="#66143a" text-anchor="middle" font-style="italic">bd</text></svg>`,
    'square-of-multinomial': `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="22.9" height="22.9" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="30.9" y="30.9" width="13.7" height="13.7" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="44.6" y="44.6" width="18.3" height="18.3" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="62.9" y="62.9" width="9.1" height="9.1" fill="#dde9f7" stroke="#2c5d99" stroke-width="1"/><rect x="8" y="30.9" width="22.9" height="13.7" fill="#fdecd0" stroke="#d4881a" stroke-width="1"/><rect x="8" y="44.6" width="22.9" height="18.3" fill="#dcefe4" stroke="#2e8b6a" stroke-width="1"/><rect x="8" y="62.9" width="22.9" height="9.1" fill="#f7dde9" stroke="#992c5d" stroke-width="1"/><rect x="30.9" y="44.6" width="13.7" height="18.3" fill="#e6e1f7" stroke="#5b4bb0" stroke-width="1"/><rect x="30.9" y="62.9" width="13.7" height="9.1" fill="#fbe3da" stroke="#c2552d" stroke-width="1"/><rect x="44.6" y="62.9" width="18.3" height="9.1" fill="#e9f2d5" stroke="#5f8f1f" stroke-width="1"/><rect x="30.9" y="8" width="13.7" height="22.9" fill="#fdecd0" stroke="#d4881a" stroke-width="1"/><rect x="44.6" y="8" width="18.3" height="22.9" fill="#dcefe4" stroke="#2e8b6a" stroke-width="1"/><rect x="62.9" y="8" width="9.1" height="22.9" fill="#f7dde9" stroke="#992c5d" stroke-width="1"/><rect x="44.6" y="30.9" width="18.3" height="13.7" fill="#e6e1f7" stroke="#5b4bb0" stroke-width="1"/><rect x="62.9" y="30.9" width="9.1" height="13.7" fill="#fbe3da" stroke="#c2552d" stroke-width="1"/><rect x="62.9" y="44.6" width="9.1" height="18.3" fill="#e9f2d5" stroke="#5f8f1f" stroke-width="1"/></svg>`,
  }

  // Frozen step frames from the four visualizers, shown inside the content sections.
  // Only the frames used on this page are passed as props.
  const diagramKeys = ['sum-1', 'sum-2', 'sum-3', 'sum-4', 'diff-3', 'tri-3', 'dos-3', 'dos-4', 'cub-4', 'pob-4', 'mul-4']
  const diagrams = Object.fromEntries(diagramKeys.map(key => [key, identityDiagrams[key]]))

  const faqQuestions = {
    obj1: {
      question: "What is an algebraic identity?",
      answer: "An algebraic identity is an equation that holds true for every value of its variables. For example, (a+b)² = a² + 2ab + b² is true for any numbers a and b. Identities differ from regular equations because they describe a permanent algebraic relationship rather than a problem to solve for a specific value."
    },
    obj2: {
      question: "Why prove algebraic identities geometrically?",
      answer: "Geometric proofs replace symbol manipulation with area arguments. A square is cut into pieces and rearranged; the total area is preserved, so the algebraic equation follows from comparing the before and after configurations. This builds intuition through spatial reasoning and makes each term in the expansion visible as a specific piece of the diagram."
    },
    obj3: {
      question: "Which identity visualizer should I use?",
      answer: "Use Square of a Sum for (a+b)² expansions and to see the source of the 2ab middle term. Use Square of a Difference for (a-b)² and to understand why the middle term is negative. Use Square of a Trinomial for (a+b+c)² to extend binomial intuition to three terms. Use Difference of Squares for factoring a² - b² into (a+b)(a-b). Use Cube of a Sum for (a+b)³ and to see why a²b and ab² each appear three times. Use Product of Two Binomials for (a+b)(c+d) and to see FOIL as four pieces of a rectangle. Use Square of a Multinomial for (a+b+c+d)² and for the square of any sum; it draws 2 to 10 terms."
    },
    obj4: {
      question: "Are these geometric proofs rigorous?",
      answer: "Yes. Each animated dissection is a valid mathematical proof: every piece is accounted for, total area is preserved through the rearrangement, and the final equation follows from comparing area expressions before and after. The visual matches the algebra exactly, which is the standard for a geometric proof."
    },
    obj5: {
      question: "Are these tools free to use?",
      answer: "Yes, all algebraic identity visualizers are completely free with no registration required. They run directly in your browser with interactive controls including animation playback, step navigation, and adjustable speed."
    }
  }

  const schemas = {
    collectionPage: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Algebraic Identities Visualizations",
      "description": "Interactive visual proofs of fundamental algebraic identities through geometric dissection.",
      "url": "https://www.learnmathclass.com/algebra/visual-tools/identities",
      "inLanguage": "en-US",
      "about": {
        "@type": "Thing",
        "name": "Algebraic Identities"
      },
      "keywords": keyWords.join(", "),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "dateModified": dateModified,
      "hasPart": [
        {
          "@type": "WebPage",
          "name": "Square of a Sum (a+b)²",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-sum",
          "description": "Interactive visual proof of (a+b)² = a² + 2ab + b² by geometric dissection."
        },
        {
          "@type": "WebPage",
          "name": "Square of a Difference (a-b)²",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-difference",
          "description": "Interactive visual proof of (a-b)² = a² - 2ab + b² by geometric dissection."
        },
        {
          "@type": "WebPage",
          "name": "Square of a Trinomial (a+b+c)²",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-trinomial",
          "description": "Interactive visual proof of (a+b+c)² expansion through a 3x3 grid of pieces."
        },
        {
          "@type": "WebPage",
          "name": "Difference of Squares a² - b²",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/difference-of-squares",
          "description": "Interactive visual proof of a² - b² = (a+b)(a-b) by slice and rearrange."
        },
        {
          "@type": "WebPage",
          "name": "Cube of a Sum (a+b)³",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/cube-of-sum",
          "description": "Interactive 3D visual proof of (a+b)³ = a³ + 3a²b + 3ab² + b³ by cutting a cube into eight blocks."
        },
        {
          "@type": "WebPage",
          "name": "Product of Two Binomials (a+b)(c+d)",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/product-of-binomials",
          "description": "Interactive visual proof of (a+b)(c+d) = ac + ad + bc + bd by cutting a rectangle into four pieces."
        },
        {
          "@type": "WebPage",
          "name": "Square of a Multinomial (a+b+c+d)²",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-multinomial",
          "description": "Interactive visual proof of the square of a sum of any number of terms, drawn for 2 to 10, with an n × n grid."
        }
      ]
    },

    itemList: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Square of a Sum Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-sum",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive visual proof of (a+b)² = a² + 2ab + b²"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Square of a Difference Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-difference",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive visual proof of (a-b)² = a² - 2ab + b²"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Square of a Trinomial Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-trinomial",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive visual proof of (a+b+c)² expansion"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Difference of Squares Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/difference-of-squares",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive visual proof of a² - b² = (a+b)(a-b)"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Cube of a Sum Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/cube-of-sum",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive 3D visual proof of (a+b)³ = a³ + 3a²b + 3ab² + b³"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Product of Two Binomials Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/product-of-binomials",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive visual proof of (a+b)(c+d) = ac + ad + bc + bd"
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Square of a Multinomial Visualization",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities/square-of-multinomial",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive visual proof of (a+b+c+d)² for any number of terms, drawn for 2 to 10"
          }
        }
      ]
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
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(faqQuestions).map(key => ({
        "@type": "Question",
        "name": faqQuestions[key].question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faqQuestions[key].answer
        }
      }))
    }
  }

  return {
    props: {
      sectionsContent,
      cardSvgs,
      diagrams,
      faqQuestions,
      schemas,
      seoData: {
        title: "Algebraic Identities - Interactive Visual Proofs | Learn Math Class",
        description: "Explore fundamental algebraic identities through interactive geometric dissection. Visual proofs for (a+b)², (a-b)², (a+b+c)², a²-b², (a+b)³, (a+b)(c+d) and (a+b+c+d)².",
        keywords: keyWords.join(", "),
        url: "/algebra/visual-tools/identities",
        image: "/images/og-algebraic-identities.png",
        imageAlt: "Four geometric dissections proving (a+b)², (a−b)², (a+b+c)² and a²−b²",
        name: "Algebraic Identities Visualizations"
      },
    }
  }
}

export default function AlgebraicIdentitiesLanding({seoData, sectionsContent, cardSvgs, diagrams, faqQuestions, schemas}) {

  const base = '/algebra/visual-tools/identities'

  // One row of diagrams with captions. A diagram with an href links to its visualizer.
  const renderFigures = (key, items, minWidth, maxWidth) => (
    <div
      key={key}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}, 1fr))`,
        gap: '16px',
        maxWidth: maxWidth,
        margin: '24px auto',
      }}
    >
      {items.map((item) => (
        <figure key={item.frame} style={{margin: 0}}>
          {item.href ? (
            <Link href={item.href} aria-label={item.alt} style={{display: 'block'}}>
              <span style={{display: 'block'}} dangerouslySetInnerHTML={{ __html: diagrams[item.frame] }} />
            </Link>
          ) : (
            <div role='img' aria-label={item.alt} dangerouslySetInnerHTML={{ __html: diagrams[item.frame] }} />
          )}
          <figcaption
            style={{
              textAlign: 'center',
              fontSize: '14px',
              color: '#3a4a5e',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              lineHeight: 1.4,
            }}
          >
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )

  // Section texts split into paragraphs so diagrams can sit between them.
  const whatParts = sectionsContent.obj1.content.split('\n\n')
  const learnParts = sectionsContent.obj2.content.split('\n\n')
  const pickParts = sectionsContent.obj4.content.split('\n\n')

  const fourStepFigures = renderFigures('four-steps', [
    { frame: 'sum-1', caption: '1. Starting square', alt: 'A square of side a + b labelled (a+b)²' },
    { frame: 'sum-2', caption: '2. Label the sides', alt: 'The sides of the square split into segments a and b' },
    { frame: 'sum-3', caption: '3. Cut', alt: 'The square cut by one vertical and one horizontal line' },
    { frame: 'sum-4', caption: '4. Sum the pieces', alt: 'Four pieces labelled a², ab, ab and b²' },
  ], '200px', '1000px')

  const rearrangeFigures = renderFigures('rearrange', [
    { frame: 'dos-3', caption: 'Before: an L-shape of area a² − b²', alt: 'A square of side a with a b² corner removed, split into two rectangles' },
    { frame: 'dos-4', caption: 'After: the same area as a rectangle with sides a + b and a − b', alt: 'The two rectangles joined into one rectangle with sides a + b and a − b' },
  ], '260px', '860px')

  const pickFigure = (frame, slug, name) => renderFigures(`pick-${slug}`, [
    { frame, href: `${base}/${slug}`, caption: `${name}: open the visualizer`, alt: `Open ${name} visualizer` },
  ], '260px', '480px')

  const genericSections = [
    {
      id: '1',
      title: sectionsContent.obj1.title,
      link: '',
      content: [whatParts[0], whatParts[1], fourStepFigures, whatParts[2]]
    },
    {
      id: '2',
      title: sectionsContent.obj2.title,
      link: '',
      content: [learnParts.slice(0, 3).join('\n\n'), rearrangeFigures, learnParts[3]]
    },
    {
      id: '3',
      title: sectionsContent.obj3.title,
      link: '',
      content: sectionsContent.obj3.content
    },
    {
      id: '4',
      title: sectionsContent.obj4.title,
      link: '',
      content: [
        pickParts[0],
        pickParts[1],
        pickFigure('sum-4', 'square-of-sum', 'Square of a Sum'),
        pickParts[2],
        pickFigure('diff-3', 'square-of-difference', 'Square of a Difference'),
        pickParts[3],
        pickFigure('tri-3', 'square-of-trinomial', 'Square of a Trinomial'),
        pickParts[4],
        pickFigure('dos-4', 'difference-of-squares', 'Difference of Squares'),
        pickParts[5],
        pickFigure('cub-4', 'cube-of-sum', 'Cube of a Sum'),
        pickParts[6],
        pickFigure('pob-4', 'product-of-binomials', 'Product of Two Binomials'),
        pickParts[7],
        pickFigure('mul-4', 'square-of-multinomial', 'Square of a Multinomial'),
      ]
    },
    {
      id: '5',
      title: sectionsContent.obj5.title,
      link: '',
      content: sectionsContent.obj5.content
    },
    {
      id: '6',
      title: 'Frequently Asked Questions',
      link: '',
      content: Object.keys(faqQuestions)
        .map(key => `**${faqQuestions[key].question}**\n\n${faqQuestions[key].answer}`)
        .join('\n\n')
    }
  ]

  const cards = [
    {
      formula: '(a + b)²',
      label: 'Square of a Sum',
      expansion: 'a² + 2ab + b²',
      blurb: 'A square of side a + b splits into four pieces: a², b² and two ab rectangles.',
      slug: 'square-of-sum',
      viewHref: '/algebra/visual-tools/identities/square-of-sum',
      readMoreHref: '#sum'
    },
    {
      formula: '(a − b)²',
      label: 'Square of a Difference',
      expansion: 'a² − 2ab + b²',
      blurb: 'Remove two ab strips from a square of side a. They overlap on a b² corner, so b² is added back.',
      slug: 'square-of-difference',
      viewHref: '/algebra/visual-tools/identities/square-of-difference',
      readMoreHref: '#difference'
    },
    {
      formula: '(a + b + c)²',
      label: 'Square of a Trinomial',
      expansion: 'a² + b² + c² + 2ab + 2ac + 2bc',
      blurb: 'A 3×3 grid gives nine pieces: three squares on the diagonal and three pairs of equal rectangles.',
      slug: 'square-of-trinomial',
      viewHref: '/algebra/visual-tools/identities/square-of-trinomial',
      readMoreHref: '#trinomial'
    },
    {
      formula: 'a² − b²',
      label: 'Difference of Squares',
      expansion: '(a + b)(a − b)',
      blurb: 'Cut a b-square from an a-square, then slice and rotate the L-shape into a rectangle with sides a + b and a − b.',
      slug: 'difference-of-squares',
      viewHref: '/algebra/visual-tools/identities/difference-of-squares',
      readMoreHref: '#diff-of-squares'
    },
    {
      formula: '(a + b)³',
      label: 'Cube of a Sum',
      expansion: 'a³ + 3a²b + 3ab² + b³',
      blurb: 'A cube of edge a + b is cut into eight blocks: a³, b³, three a²b slabs and three ab² bars.',
      slug: 'cube-of-sum',
      viewHref: '/algebra/visual-tools/identities/cube-of-sum',
      readMoreHref: '#cube'
    },
    {
      formula: '(a + b)(c + d)',
      label: 'Product of Two Binomials',
      expansion: 'ac + ad + bc + bd',
      blurb: 'A rectangle with sides a + b and c + d is cut into four pieces, one for each product. FOIL shown as area.',
      slug: 'product-of-binomials',
      viewHref: '/algebra/visual-tools/identities/product-of-binomials',
      readMoreHref: '#product'
    },
    {
      formula: '(a + b + c + d)²',
      label: 'Square of a Multinomial (any number of terms)',
      expansion: 'a² + b² + c² + d² + 2ab + 2ac + …',
      blurb: 'Shown with four terms, but it works for any number. An n × n grid: squares on the diagonal, and every doubled product as a pair of twin cells.',
      slug: 'square-of-multinomial',
      viewHref: '/algebra/visual-tools/identities/square-of-multinomial',
      readMoreHref: '#multinomial'
    }
  ]

  const cardStyles = {
    container: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '24px',
      margin: '40px auto',
      maxWidth: '1200px',
      padding: '0 20px',
    },
    card: {
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid #d8e1ec',
      borderRadius: '10px',
      padding: '28px 26px',
      backgroundColor: '#ffffff',
      boxShadow: '0 1px 3px rgba(20, 58, 102, 0.06), 0 4px 12px rgba(20, 58, 102, 0.04)',
      transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
      fontFamily: "Georgia, 'Times New Roman', serif",
    },
    thumb: {
      display: 'block',
      width: '130px',
      margin: '0 auto 20px',
      lineHeight: 0,
    },
    label: {
      fontSize: '13px',
      letterSpacing: '0.8px',
      textTransform: 'uppercase',
      color: '#6b7a8f',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      fontWeight: 600,
      marginBottom: '10px',
    },
    formula: {
      fontSize: '32px',
      fontWeight: 500,
      fontStyle: 'italic',
      color: '#143a66',
      fontFamily: "Georgia, 'Times New Roman', serif",
      marginBottom: '6px',
      lineHeight: 1.1,
    },
    expansion: {
      fontSize: '17px',
      fontStyle: 'italic',
      color: '#2c5d99',
      fontFamily: "Georgia, 'Times New Roman', serif",
      marginBottom: '18px',
      paddingBottom: '16px',
      borderBottom: '1px solid #ecf1f7',
    },
    blurb: {
      fontSize: '15px',
      color: '#3a4a5e',
      lineHeight: 1.55,
      marginBottom: '22px',
      flex: '1 1 auto',
      fontFamily: "Georgia, 'Times New Roman', serif",
    },
    actions: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      marginTop: 'auto',
    },
    primaryAction: {
      display: 'inline-block',
      padding: '10px 16px',
      background: '#2c5d99',
      color: '#ffffff',
      borderRadius: '6px',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: 600,
      textAlign: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      letterSpacing: '0.3px',
      transition: 'background 0.15s ease',
    },
    secondaryAction: {
      display: 'inline-block',
      padding: '8px 16px',
      color: '#2c5d99',
      borderRadius: '6px',
      textDecoration: 'none',
      fontSize: '13px',
      fontWeight: 500,
      textAlign: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      letterSpacing: '0.3px',
      border: '1px solid transparent',
    },
  }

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
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta property="og:image" content={`https://www.learnmathclass.com${seoData.image}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seoData.imageAlt} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="twitter:image" content={`https://www.learnmathclass.com${seoData.image}`} />
        <meta name="twitter:image:alt" content={seoData.imageAlt} />

        <meta name="robots" content="index, follow" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.collectionPage)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.itemList)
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
      <div style={{height:'80px'}} aria-hidden='true' />
      <OperaSidebar
        side='right'
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb/>
      <div style={{height:'40px'}} aria-hidden='true' />
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Algebraic Identities</h1>
      <div style={{height:'40px'}} aria-hidden='true' />

      <div style={cardStyles.container}>
        {cards.map((c) => (
          <div key={c.viewHref} style={cardStyles.card}>
            <Link
              href={c.viewHref}
              style={cardStyles.thumb}
              aria-label={`Open ${c.label} visualizer`}
            >
              <span
                style={{display:'block'}}
                dangerouslySetInnerHTML={{ __html: cardSvgs[c.slug] }}
              />
            </Link>
            <div style={cardStyles.label}>{c.label}</div>
            <div style={cardStyles.formula}>{c.formula}</div>
            <div style={cardStyles.expansion}>= {c.expansion}</div>
            <div style={cardStyles.blurb}>{c.blurb}</div>
            <div style={cardStyles.actions}>
              <Link href={c.viewHref} style={cardStyles.primaryAction}>
                Open visualizer →
              </Link>
              <a href={c.readMoreHref} style={cardStyles.secondaryAction}>
                Read more ↓
              </a>
            </div>
          </div>
        ))}
      </div>

      <div style={{height:'40px'}} aria-hidden='true' />
      <SectionTableOfContents sections={genericSections}/>
      <div style={{height:'60px'}} aria-hidden='true' />
      <Sections sections={genericSections}/>
      <div style={{height:'60px'}} aria-hidden='true' />
    </>
  )
}