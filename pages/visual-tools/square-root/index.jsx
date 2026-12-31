


import React from 'react';
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import Head from 'next/head';
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb';
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar';
import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar';
import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton';
import SquareRootVisualizer from '@/app/components/visualizations/SquareRootVisualizer';
import Sections from '@/app/components/page-components/section/Sections';
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents';
import ExplanationDetails from '@/app/components/ExplanationDetails';
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer';
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame';
import squareRootDiagrams from '@/app/components/visualizations/squareRootDiagrams';
import { processContent } from '@/app/utils/contentProcessor';
import '../../pages.css';

// Structured data. Static, so it is part of the server HTML.
const squareRootSchemas = {
  "webApplication": {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Square Root Visualizer",
    "url": "https://www.learnmathclass.com/visual-tools/square-root",
    "description": "Interactive visualization tool for understanding square roots, perfect squares, and irrational numbers through visual grid representation. Free educational math resource.",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Enter a number from 0 to 100 or use the slider",
      "A frame on the grid shows the square root",
      "Perfect squares marked along the diagonal",
      "Shows where an irrational root falls between two perfect squares"
    ],
    "author": {
      "@type": "Organization",
      "name": "Learn Math Class"
    },
    "inLanguage": "en-US",
    "isAccessibleForFree": true
  },
  "breadcrumb": {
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
        "name": "Visual Tools",
        "item": "https://www.learnmathclass.com/visual-tools"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Square Root Visualizer",
        "item": "https://www.learnmathclass.com/visual-tools/square-root"
      }
    ]
  }
}


export default function SquareRootVisualizerPage({ explanationsRoots, keyWords, sectionsContent, instructions, notes, stateUnits, demos }) {

  // Animated demo of the real tool, placed at the top of a usage section.
  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      minHeight={744}
      renderText={processContent}
    >
      {/* Fixed minimum height, so the demo frame does not move between steps. */}
      <div style={{ minHeight: '1240px' }}>
        <SquareRootVisualizer explanations={explanationsRoots} notes={notes}/>
      </div>
    </ToolDemoPlayer>
  );

  // usage or theory section: prose only
  const plain = (key, id) => ({
    id,
    title: sectionsContent[key].title,
    link: '',
    content: [sectionsContent[key].content],
  });
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] });
  // state section: prose, frozen picture, closing prose (a picture never closes a section)
  const stateRow = (key, id, unitKey) => ({
    id,
    title: sectionsContent[key].title,
    link: '',
    content: [
      sectionsContent[key].content,
      <div key={`u-${unitKey}`} dangerouslySetInnerHTML={{ __html: stateUnits[unitKey] }} />,
      sectionsContent[key].after,
    ],
  });

  const genericSections = [
    withDemo(plain('obj1', 'typing-a-number')),
    plain('obj2', 'moving-the-slider'),
    plain('obj3', 'reading-the-root'),
    plain('obj4', 'the-note-under-the-slider'),
    plain('obj5', 'the-red-frame'),
    withDemo(plain('obj6', 'the-blue-grid-of-perfect-squares')),
    plain('obj7', 'the-three-tabs'),
    stateRow('obj8', 'a-perfect-square-9', 'perfectSquare'),
    stateRow('obj9', 'between-two-perfect-squares-7', 'betweenSquares'),
    stateRow('obj10', 'just-past-a-perfect-square-50', 'justPastASquare'),
    stateRow('obj11', 'an-exact-decimal-root-2-25', 'decimalSquare'),
    stateRow('obj12', 'the-edges-0-and-100', 'full'),
    plain('obj13', 'a-square-root-is-the-side-of-a-square'),
    plain('obj14', 'how-to-estimate-a-square-root-by-hand'),
    plain('obj15', 'why-most-square-roots-are-irrational'),
    plain('obj16', 'related-lessons-and-tools'),
  ];

  return (
    <>
      <Head>
        <title>Square Root Visualizer | Interactive Math Learning Tool | Learn Math Class</title>
        <meta name="description" content="Interactive visualization tool for understanding square roots, perfect squares, and irrational numbers through visual grid representation. Free educational math resource." />
        <meta name="keywords" content={keyWords.join(', ')} />
        <link rel="canonical" href="https://www.learnmathclass.com/visual-tools/square-root" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Square Root Visualizer - Interactive Math Learning Tool" />
        <meta property="og:description" content="Visualize and understand square roots with our interactive grid-based learning tool. Perfect for students and educators." />
        <meta property="og:url" content="https://www.learnmathclass.com/visual-tools/square-root" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Learn Math Class" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Square Root Visualizer - Interactive Math Learning Tool" />
        <meta name="twitter:description" content="Visualize and understand square roots with our interactive grid-based learning tool." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(squareRootSchemas.webApplication) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(squareRootSchemas.breadcrumb) }}
        />
      </Head>

      {/* <GenericNavbar/> */}
      <br/>
      <br/>
      <br/>
      <br/>
      <Breadcrumb/>
      <OperaSidebar
        side='right'
        // topOffset='65px'
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
        Square Root Visualizer
      </h1>
      {/* zoom, not transform: scale keeps the full layout height and leaves empty space above and below the tool */}
      <div style={{width:'80%', margin:'24px auto 0'}}>
        <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
      </div>
      <div style={{ zoom: 0.85, marginTop: '28px' }}>
        <MobileFit>
        <SquareRootVisualizer explanations={explanationsRoots} notes={notes}/>
        </MobileFit>
      </div>
      <br/>
      <SectionTableOfContents sections={genericSections}/>
      <br/>
      <br/>
      <Sections sections={genericSections}/>
      <br/>
      <br/>
      <br/>
      {/* <ScrollUpButton/> */}
    </>
  );
}

export async function getStaticProps() {
  const explanationsRoots = {
    general: {
      content: `This interactive visualization helps you understand square roots through a visual grid representation.
        The blue squares show perfect squares (1, 4, 9, 16, etc.), growing darker as the numbers get smaller. The red frame shows any square root you select - both perfect and irrational.
        To use:
        1. Enter a number (0-100) or use the slider
        2. Watch the red frame adjust to show the square root
        3. Look at where it falls between perfect squares
        4. The tooltips show the exact square root value`,
      links: [
        { text: "Root Calculator", url: "/calculators/root-calculator" },
        { text: "Perfect Squares and Roots Table", url: "/tables/perfect-squares" }
      ],
      externalLinks: [
        { text: "Root Calculator", url: "/calculators/root-calculator" },
        { text: "Perfect Squares and Roots Table", url: "/tables/perfect-squares" }
      ]
    },
    perfect: {
      content: `A perfect square is a number that has an integer (whole number) square root. For example:
        • 1 is a perfect square (√1 = 1)
        • 4 is a perfect square (√4 = 2)
        • 9 is a perfect square (√9 = 3)
        • 16 is a perfect square (√16 = 4)
        
        In our visualization, perfect squares appear along the diagonal of the grid, marked with their values. The blue shading shows the area of each perfect square, making it easy to see how they grow.`,
      links: [
        { text: "Root Calculator", url: "/calculators/root-calculator" },
        { text: "Perfect Squares and Roots Table", url: "/tables/perfect-squares" }
      ],
    },
    irrational: {
      content: `Most numbers are not perfect squares and have irrational square roots. The red frame helps visualize these:
        
        For example, √7:
        • Lies between √4 = 2 and √9 = 3
        • The red frame shows exactly where it falls
        • You can see it's closer to √9 than to √4
        
        This helps understand why √7 ≈ 2.646:
        • It's more than 2.5 (halfway between 2 and 3)
        • The frame's position shows the exact decimal value`,
      links: [
        { text: "Root Calculator", url: "/calculators/root-calculator" },
        { text: "Perfect Squares and Roots Table", url: "/tables/perfect-squares" }
      ],
    }
  };

  // ── How-to block: one instruction per control, in screen order. Each ends
  //    with an anchor link to its usage section (how-to mesh).
  const instructions = [
    'Type a number from 0 to 100 in the box. The red frame and the readout change as you type. The **×** clears the box. [Learn more about typing a number](!#typing-a-number)',
    'Drag the slider to move through every number from 0 to 100 in steps of 0.1. [Learn more about the slider](!#moving-the-slider)',
    'Read the square root to the right of the slider, to three decimals. [Learn more about the readout](!#reading-the-root)',
    'Read the blue note under the slider. It names the kind of number you entered. [Learn more about the note](!#the-note-under-the-slider)',
    'Look at the red frame on the grid. Its area is your number and its side is the square root. The two small boxes on its edges show the side length. [Learn more about the red frame](!#the-red-frame)',
    'Compare the frame with the blue squares. The numbers on the diagonal are the perfect squares 1 to 100. [Learn more about the blue grid](!#the-blue-grid-of-perfect-squares)',
    'Open the three tabs on the right for short notes on the tool, perfect squares and irrational roots. [Learn more about the tabs](!#the-three-tabs)',
  ];

  // ── Per-state notes shown in the tool, under the slider (prop `notes`).
  //    Keys match squareRootStateKey in the component.
  const notes = {
    zero: 'Zero: the frame has no size, and $\\sqrt{0} = 0$. [Learn more about 0 and 100](!#the-edges-0-and-100) · [The red frame](!#the-red-frame)',
    full: '100 fills the whole grid. Its root is 10, the largest this tool shows. [Learn more about 0 and 100](!#the-edges-0-and-100) · [The blue grid](!#the-blue-grid-of-perfect-squares)',
    perfectSquare: 'A perfect square: the frame ends exactly on a grid line, so the root is a whole number. [Learn more about perfect squares](!#a-perfect-square-9) · [The blue grid](!#the-blue-grid-of-perfect-squares)',
    decimalSquare: 'Not a whole-number root, but an exact one: the decimal ends. [Learn more about exact decimal roots](!#an-exact-decimal-root-2-25) · [Irrational roots](!#why-most-square-roots-are-irrational)',
    betweenSquares: 'The frame stops between two grid lines, so the root lies between two whole numbers. [Learn more about roots between squares](!#between-two-perfect-squares-7) · [Estimating by hand](!#how-to-estimate-a-square-root-by-hand)',
  };

  // ── Frozen states of the tool, framed (Line 1). No link: this is the tool's own page.
  const stateUnits = {
    perfectSquare: demoUnitFrame({ svg: squareRootDiagrams.perfectSquare, caption: '&#8730;9, frozen',
      text: 'The red frame lies exactly on the third blue shade. Both edge labels read 3.00, and each edge sits on the grid line marked 3.' }),
    betweenSquares: demoUnitFrame({ svg: squareRootDiagrams.betweenSquares, caption: '&#8730;7, frozen',
      text: 'The frame has left the 2 by 2 square and stops short of the 3 by 3 square. The labels read 2.65, past the half-way point between the lines 2 and 3.' }),
    justPastASquare: demoUnitFrame({ svg: squareRootDiagrams.justPastASquare, caption: '&#8730;50, frozen',
      text: 'The frame covers the 7 by 7 square and a strip almost too thin to see. The labels read 7.07: one more unit of area moved the side by only 0.07.' }),
    decimalSquare: demoUnitFrame({ svg: squareRootDiagrams.decimalSquare, caption: '&#8730;2.25, frozen',
      text: 'The frame ends in the middle of the second cell, at 1.50 on both edges. It holds one whole cell, two half cells and one quarter cell: 1 + 0.5 + 0.5 + 0.25 = 2.25.' }),
    full: demoUnitFrame({ svg: squareRootDiagrams.full, caption: '&#8730;100, frozen',
      text: 'The frame covers all 100 cells. The labels read 10.00, the full width and the full height of the grid.' }),
  };

  /* Animated demos (ToolDemoPlayer v3) against the real SquareRootVisualizer,
     which opens on 1. Targets: 'input.number-input' = the number box,
     'button.reset-button' = the × inside it, { range: 0 } = the slider,
     tab buttons by their text. */
  const demos = {
    'typing-a-number': {
      title: 'Typing a number',
      script: [
        { say: `TYPE 9
Red frame = blue 3 by 3 square.
Root 3.000. A perfect square.`, at: 'br' },
        { set: 'input.number-input', value: '9' },
        { wait: 2600 },
        { say: `TYPE 7
Frame stops between lines 2 and 3.
Root 2.646.`, at: 'br' },
        { set: 'input.number-input', value: '7' },
        { wait: 2600 },
        { say: `TYPE 2.25
Frame ends in mid-cell.
Root 1.500. Exact, not whole.`, at: 'br' },
        { set: 'input.number-input', value: '2.25' },
        { wait: 2600 },
        { say: `TYPE -4
Red message: cannot be negative.
Picture keeps 2.25.`, at: 'br' },
        { set: 'input.number-input', value: '-4' },
        { wait: 2600 },
        { say: `TAP ×
Box cleared. Number is 0.
Frame has no size.`, at: 'br' },
        { click: 'button.reset-button' },
        { wait: 2400 },
      ],
    },
    'the-blue-grid-of-perfect-squares': {
      title: 'Sliding through the perfect squares',
      script: [
        { say: `DRAG slider → 16
Frame = blue 4 by 4 square.
16 on the diagonal, in its corner.`, at: 'br' },
        { slide: { range: 0 }, to: 16, ms: 1400 },
        { wait: 2400 },
        { say: `DRAG slider → 25
One more shade. 9 more cells.
Root 5.000.`, at: 'br' },
        { slide: { range: 0 }, to: 25, ms: 1200 },
        { wait: 2400 },
        { say: `DRAG slider → 30
Past 25, short of 36.
Root between 5 and 6: 5.477.`, at: 'br' },
        { slide: { range: 0 }, to: 30, ms: 1200 },
        { wait: 2600 },
        { say: `DRAG slider → 100
Frame fills the grid.
Root 10.000.`, at: 'bl' },
        { slide: { range: 0 }, to: 100, ms: 1800 },
        { wait: 2400 },
        { say: `TAP Perfect Squares
Tab text changes.
Frame stays where it is.`, at: 'bl' },
        { click: { button: 'Perfect Squares', exact: true } },
        { wait: 2600 },
      ],
    },
  };

  const sectionsContent = {
    // ── usage sections, in screen order ──
    obj1: {
      title: `Typing a Number`,
      content: `The box at the top left takes any number from 0 to 100. Decimals work: type 2.25 or 0.5. The tool redraws on every keystroke, so there is no button to press.

The small **×** inside the box clears it and sets the number to 0.

The box checks what you type. An empty box, text that is not a number, a negative number and a number above 100 each show a red message under the box. The picture keeps the last valid number until you fix the entry.

Negative numbers are refused because no square has a negative area. Their roots are not real numbers. They belong to the [complex numbers](!/complex-numbers).`,
    },
    obj2: {
      title: `Moving the Slider`,
      content: `The slider covers the same range as the box, 0 to 100, in steps of 0.1. Dragging it changes the number in the box, the readout and the red frame together.

Use the slider to watch the frame grow. Move slowly from 4 to 9: the frame leaves the blue 2 by 2 square and reaches the blue 3 by 3 square. The side grows by 1 while the area grows by 5.

Further right the same thing takes longer. From 81 to 100 the area grows by 19, and the side still grows by only 1. Equal steps of the slider make smaller and smaller steps of the root. This is why the graph of the [square root function](!/algebra/roots/functions) flattens as it goes right.`,
    },
    obj3: {
      title: `Reading the Root`,
      content: `The line to the right of the slider gives the square root of your number, rounded to three decimals. For 7 it shows 2.646.

The two small boxes on the red frame show the same root rounded to two decimals, 2.65. They mark the length of the frame's side, once on the left edge and once on the top edge.

Three decimals are a rounding, not the full value. For a perfect square such as 49 the readout 7.000 is exact. For 7 the digits continue without end: 2.6457513 and so on. The section on [irrational roots](!#why-most-square-roots-are-irrational) explains why.

For more digits, or for cube roots and higher roots, use the [root calculator](!/calculators/root-calculator).`,
    },
    obj4: {
      title: `The Note Under the Slider`,
      content: `A blue note under the slider names the kind of number you entered. It has five versions.

- **Zero.** The frame has no size.
- **A perfect square.** The frame ends on a grid line and the root is a whole number.
- **An exact decimal root.** The root is not whole, but its decimal ends, as with 2.25.
- **Between two squares.** The frame stops between grid lines.
- **100.** The frame fills the grid.

Each note links to the section that treats its case: [0 and 100](!#the-edges-0-and-100), [a perfect square](!#a-perfect-square-9), [an exact decimal root](!#an-exact-decimal-root-2-25) and [between two squares](!#between-two-perfect-squares-7).`,
    },
    obj5: {
      title: `The Red Frame`,
      content: `The red frame is a square that starts at the top left corner of the grid. Its area is the number you entered. Its side is the square root.

One cell of the grid is 1 unit wide. So the frame for 16 covers exactly 4 cells across and 4 cells down, 16 cells in all. The frame for 7 covers a little more than 2.6 cells each way. Add up its whole cells and part cells and you get 7.

The numbers along the top and the left edge mark the grid lines. Read the side of the frame against them, as on a ruler. The small boxes on the frame give the same length in digits.

Every number from 0 to 100 gets a frame. A root does not have to be a whole number to be the side of a square. See [a square root is the side of a square](!#a-square-root-is-the-side-of-a-square).`,
    },
    obj6: {
      title: `The Blue Grid of Perfect Squares`,
      content: `The grid is 10 cells by 10. The cells are shaded in ten steps of blue, darkest at the top left. Each shade is one layer: the darkest cell is the 1 by 1 square, the next shade wraps around it to make the 2 by 2 square, and so on up to 10 by 10.

The numbers on the diagonal are the areas of those squares: 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100. These are the perfect squares. Each one sits in the bottom right corner cell of its square.

Each layer has two more cells than the one before: 3, 5, 7, 9 and so on. So the gaps between perfect squares are the odd numbers. Read more in [square numbers](!/algebra/sequences/square-numbers) and in the [perfect squares and roots table](!/tables/perfect-squares).

When the red frame ends on the border between two shades, your number is a perfect square. See [a perfect square: 9](!#a-perfect-square-9).`,
    },
    obj7: {
      title: `The Three Tabs`,
      content: `The card on the right has three tabs.

- **How to Use** lists the steps in short form.
- **Perfect Squares** explains which numbers have whole roots and where they sit on the grid.
- **Irrational Roots** walks through the root of 7: between which squares it falls and why it is about 2.646.

Under each tab are links to the root calculator and to the table of perfect squares.

The tabs do not change the picture. Switch between them while a number is set and the frame stays where it is. The fuller treatment of each topic is lower on this page: [the blue grid](!#the-blue-grid-of-perfect-squares) for perfect squares and [why most square roots are irrational](!#why-most-square-roots-are-irrational) for the rest.`,
    },
    // ── state sections: one frozen picture each ──
    obj8: {
      title: `A Perfect Square: 9`,
      content: `Enter 9. The red frame covers 3 cells across and 3 cells down, and its edges lie on grid lines. The readout shows 3.000.`,
      after: `The frame matches the third blue shade exactly, and the 9 on the diagonal sits in its corner cell. This happens for ten numbers only: 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100. For each of them the side is a whole number of cells, so the root is a whole number. The section on [the blue grid](!#the-blue-grid-of-perfect-squares) explains the shading.`,
    },
    obj9: {
      title: `Between Two Perfect Squares: 7`,
      content: `Enter 7. It lies between the perfect squares 4 and 9, so its root lies between 2 and 3.`,
      after: `The frame has passed the 2 by 2 square and has not reached the 3 by 3 square. It has gone more than half way: 7 is closer to 9 than to 4, so $\\sqrt{7}$ is closer to 3 than to 2. The readout confirms it: 2.646.

Reading the two neighbours first is the start of [estimating a square root by hand](!#how-to-estimate-a-square-root-by-hand).`,
    },
    obj10: {
      title: `Just Past a Perfect Square: 50`,
      content: `Enter 50. The nearest perfect square is 49, one unit below.`,
      after: `The frame barely clears the 7 by 7 square. One extra unit of area is spread along two sides of length 7, so it adds a strip only about $\\frac{1}{14}$ of a cell wide. That gives $\\sqrt{50} \\approx 7 + \\frac{1}{14} \\approx 7.071$.

The same picture works next to any perfect square. A small change in the area moves the side by about that change divided by twice the side. The [red frame](!#the-red-frame) section shows how to read the side.`,
    },
    obj11: {
      title: `An Exact Decimal Root: 2.25`,
      content: `Type 2.25. It is not a whole number, and it is not one of the ten perfect squares on the grid. Its root is still exact: 1.5.`,
      after: `The frame ends half way through the second cell, because $1.5 \\times 1.5 = 2.25$. A number like this is the square of a fraction: $2.25 = \\frac{9}{4}$, and $\\sqrt{\\frac{9}{4}} = \\frac{3}{2}$. Its root is rational, so the decimal ends.

Other examples are 0.25, 6.25 and 12.25, with roots 0.5, 2.5 and 3.5. The rule behind them is $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$, one of the [radical rules](!/algebra/roots/radical-rules).`,
    },
    obj12: {
      title: `The Edges: 0 and 100`,
      content: `The tool runs from 0 to 100. At 100 the frame fills the whole grid.`,
      after: `The root of 100 is 10, the full width of the grid and the last number on the diagonal. At the other end, 0 gives a frame with no size: $\\sqrt{0} = 0$.

The tool stops at 100 because the grid has 10 cells each way. Square roots do not stop there: $\\sqrt{144} = 12$ and $\\sqrt{10000} = 100$. The [note under the slider](!#the-note-under-the-slider) marks both edges.`,
    },
    // ── theory ──
    obj13: {
      title: `A Square Root Is the Side of a Square`,
      content: `A square with side $s$ has area $s^2$. The square root runs this backwards: start from the area and ask for the side.

A square with area 9 has side 3, because $3 \\times 3 = 9$. So $\\sqrt{9} = 3$.

A square with area 7 also has a side. Its length is $\\sqrt{7} \\approx 2.646$. No whole number works, but the square still exists, and the red frame draws it.

This picture also explains the name. Squaring a number means building a square on it. Taking the square root means finding the side the square grew from. The full lesson is [roots and radicals](!/algebra/roots).`,
    },
    obj14: {
      title: `How to Estimate a Square Root by Hand`,
      content: `The grid gives a quick method. Find the perfect square just below your number, then measure how far you are into the gap.

For a number $n$ with $a^2 \\le n < (a+1)^2$:

$$\\sqrt{n} \\approx a + \\frac{n - a^2}{2a + 1}$$

The gap between $a^2$ and $(a+1)^2$ is $2a + 1$, so the fraction is the share of the gap that $n$ has covered.

**Example.** For 7: the square below is 4, so $a = 2$ and the gap is 5. Then $\\sqrt{7} \\approx 2 + \\frac{3}{5} = 2.6$. The true value is 2.646.

**Example.** For 40: the square below is 36, so $a = 6$ and the gap is 13. Then $\\sqrt{40} \\approx 6 + \\frac{4}{13} \\approx 6.31$. The true value is 6.325.

The estimate is always a little low. Check it against the tool: [between two perfect squares](!#between-two-perfect-squares-7).`,
    },
    obj15: {
      title: `Why Most Square Roots Are Irrational`,
      content: `If a whole number is not a perfect square, its square root is irrational. It cannot be written as a fraction of two whole numbers, and its decimal never ends and never repeats.

So $\\sqrt{2}$, $\\sqrt{3}$, $\\sqrt{5}$ and $\\sqrt{7}$ are all irrational, while $\\sqrt{4} = 2$ and $\\sqrt{9} = 3$ are not.

Between 1 and 100 there are only 10 perfect squares. The other 90 whole numbers have irrational roots. The red frame still draws each of them exactly, because a length does not need a finite decimal to exist.

Decimals are a different case. Some of them have exact roots: see [an exact decimal root](!#an-exact-decimal-root-2-25).`,
    },
    obj16: {
      title: `Related Lessons and Tools`,
      content: `**Lessons**

- [Roots and radicals](!/algebra/roots): the definition, notation and properties of roots.
- [Simplifying radicals](!/algebra/roots/simplifying): writing a root such as $\\sqrt{50}$ as $5\\sqrt{2}$.
- [Operations with roots](!/algebra/roots/operations): adding, multiplying and dividing radicals.
- [Rational exponents](!/algebra/roots/rational-exponents): the square root as the power $\\frac{1}{2}$.
- [Powers](!/algebra/powers): squaring, the operation a square root undoes.

**Tools**

- [Exponent calculator](!/calculators/exponent-calculator): squares and higher powers.
- [Fraction visualizer](!/visual-tools/fractions-visualizer): another picture-first tool, for parts of a whole.`,
    },
  };

  const keyWords = [
    'square root visualizer',
    'square visualizer',
    'square root',
    'rational root',
    'irrational root',
    'perfect squares',
    'non perfect square',
    'imperfect square',
  ];

  return {
    props: {
      explanationsRoots,
      keyWords,
      sectionsContent,
      instructions,
      notes,
      stateUnits,
      demos
    },
    // Revalidate every 24 hours
    revalidate: 86400
  };
}