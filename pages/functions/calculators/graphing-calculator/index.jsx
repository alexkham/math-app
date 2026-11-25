import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import Head from 'next/head'
import '@/pages/pages.css'
import { CalculatorShell } from '@/app/components/graph-studio'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'
import { savedScenesForTools } from '@/app/components/graph-studio/saved-scenes'


const STARTER = {
  expressions: [
    { text: 'a = 2', slider: { min: -5, max: 5 } },
    { text: 'f(x) = a sin(x)' },
    { text: 'y = x^2/4 - 2' }
  ]
}

export async function getStaticProps() {

  const keyWords = [
    'graphing calculator',
    'online graphing calculator',
    'free graphing calculator',
    'graph functions',
    'function plotter',
    'plot equations online',
    'graph inequalities',
    'sliders',
    'parametric curves',
    'polar graphs',
  ]

  // ---------------- pictures for the sections without a demo ----------------
  const size = { width: 560, height: 300 }
  const pictures = {
    named: scenePicture({ expressions: ['f(x) = x^3/4 - x', { text: "y = f'(x)", color: '#B45309' }, { text: 'y = f(x - 2) + 1', color: '#06357A' }], view: { cx: 1, cy: 0, ux: 0.022, uy: 0.022 } }, size),
    implicit: scenePicture({ expressions: ['x^2 + y^2 = 9', { text: 'x = y^2 - 2', color: '#B45309' }, { text: 'x^3 + y^3 = 6 x y', color: '#06357A' }], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } }, size),
    regions: scenePicture({ expressions: ['y > x^2 - 4', { text: 'y < 2 - x', color: '#B45309' }, { text: 'y = sqrt(x) {1 < x < 4}', color: '#06357A' }], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } }, size),
    param: scenePicture({ expressions: ['(2 cos(t), sin(t))', { text: 'r = 1 + cos(theta)', color: '#B45309' }], view: { cx: 0.5, cy: 0, ux: 0.012, uy: 0.012 } }, size)
  }

  const instructions = [
    'Type in a row of the list on the left. Each row is drawn at once: a function such as $y = x^2 - 3$, a named function such as $f(x) = \\sin(x)$, an equation in $x$ and $y$, an inequality, a point $(2, 1)$, or a parametric curve $(\\cos t, \\sin t)$. [Learn more about what you can type](!#what-you-can-type)',
    'Press **Enter** for a new row. The coloured dot on the left of a row hides or shows it; the × deletes it.',
    'A row such as $a = 2$ is a slider. Move it, type its limits, or press ▶ to let it run. [Learn more about sliders](!#sliders-and-animation)',
    'Drag the graph to move it, scroll or pinch to zoom, and use the buttons above it. [Learn more about moving and zooming](!#moving-and-zooming)',
    'Click a curve to show its roots, highest and lowest points, and where it meets other curves. [Learn more about special points](!#special-points)',
    '**Undo** and **Redo** step through your changes. **Copy link** copies an address that opens the same graph; **Export** saves it as a picture. [Learn more about saving and sharing](!#saving-and-sharing)',
  ]

  // ---------------- recorded demos (ToolDemoPlayer v3) ----------------
  // Each demo is its own calculator with plain-text rows (input="text"),
  // no draft kept and no link read, so it never touches the reader's graph.
  const row = n => `input[aria-label="Expression ${n}"]`
  const demos = {
    'what-you-can-type': {
      title: 'Four kinds of row',
      scene: { expressions: [], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } },
      script: [
        { say: 'TYPE y = x^2 - 3\nA function of x.\nDrawn as you type.' },
        { click: { button: '+ add expression' } },
        { set: row(1), value: 'y = x^2 - 3' },
        { wait: 1600 },
        { say: 'NEW ROW: x^2 + y^2 = 9\nAn equation in x and y.\nA circle of radius 3.' },
        { click: { button: '+ add expression' } },
        { set: row(2), value: 'x^2 + y^2 = 9' },
        { wait: 1600 },
        { say: 'NEW ROW: y < x\nAn inequality.\nThe region below the line is shaded.' },
        { click: { button: '+ add expression' } },
        { set: row(3), value: 'y < x' },
        { wait: 1600 },
        { say: 'NEW ROW: (2, 1)\nA point.\nMarked on the graph.' },
        { click: { button: '+ add expression' } },
        { set: row(4), value: '(2, 1)' },
        { wait: 1800 },
      ],
    },
    'sliders-and-animation': {
      title: 'A slider in action',
      scene: { expressions: [{ text: 'a = 1', slider: { min: -3, max: 3 } }, 'y = a x^2'], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } },
      script: [
        { say: 'DRAG a → 3\ny = 3x² rises faster.\nThe parabola is narrower.' },
        { slide: { range: 0 }, to: 3, ms: 1400 },
        { wait: 1400 },
        { say: 'DRAG a → −1\nA negative a flips it.\nThe parabola opens downward.' },
        { slide: { range: 0 }, to: -1, ms: 1600 },
        { wait: 1400 },
        { say: 'TYPE the upper limit 6\nThe slider now runs from −3 to 6.' },
        { set: 'input[aria-label="Slider upper limit"]', value: '6' },
        { wait: 1200 },
        { say: 'PRESS ▶\na runs back and forth by itself.\nThe curve follows.' },
        { click: 'button[aria-label="Animate"]' },
        { wait: 3000 },
        { click: 'button[aria-label="Pause"]' },
        { wait: 600 },
      ],
    },
    'moving-and-zooming': {
      title: 'Move and zoom',
      scene: { expressions: ['y = sin(x)', 'y = x/4'], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } },
      script: [
        { say: 'PRESS + twice\nZoom in around the middle.\nThe grid gets finer.' },
        { click: 'button[aria-label="Zoom in"]' },
        { wait: 500 },
        { click: 'button[aria-label="Zoom in"]' },
        { wait: 1400 },
        { say: 'DRAG the graph left\nThe view moves with the pointer.' },
        { drag: 'canvas', at: [0.6, 0.5], to: [0.3, 0.5], ms: 1300 },
        { wait: 1200 },
        { say: 'PRESS −\nZoom back out.' },
        { click: 'button[aria-label="Zoom out"]' },
        { wait: 1300 },
        { say: 'PRESS the house\nBack to the starting view.' },
        { click: 'button[aria-label="Back to the starting view"]' },
        { wait: 1600 },
      ],
    },
    'special-points': {
      title: 'Special points of a curve',
      scene: { expressions: ['y = x^3/4 - x', 'y = 1'], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } },
      script: [
        { say: 'SELECT the curve\nPress its row.\nIts special points appear.' },
        { drag: { css: '.katex', nth: 0 }, dx: 0, dy: 0, ms: 120 },
        { wait: 2000 },
        { say: 'READ the dots\nRoots on the x-axis,\nthe highest and lowest points.' },
        { wait: 2400 },
        { say: 'AND the crossings\nWhere it meets y = 1\nare marked too.' },
        { wait: 2400 },
        { say: 'SELECT the line\nIts own special points:\nwhere it meets the curve.' },
        { drag: { css: '.katex', nth: 1 }, dx: 0, dy: 0, ms: 120 },
        { wait: 1800 },
      ],
    },
    'points-on-curves': {
      title: 'A point that moves along a curve',
      scene: { expressions: ['f(x) = x^2/2 - 1', { text: 'p = -2', slider: { min: -3, max: 3 } }, '(p, f(p))'], view: { cx: 0, cy: 0, ux: 0.022, uy: 0.022 } },
      script: [
        { say: 'THE POINT (p, f(p))\nIts x is the slider p,\nits y is f at p.' },
        { wait: 1800 },
        { say: 'DRAG p → 0\nThe point slides along the curve\nto its lowest point.' },
        { slide: { range: 0 }, to: 0, ms: 1800 },
        { wait: 1400 },
        { say: 'DRAG p → 2.5\nIt keeps to the curve\nall the way up.' },
        { slide: { range: 0 }, to: 2.5, ms: 1800 },
        { wait: 1400 },
        { say: 'PRESS ▶\np runs by itself.\nThe point rides the curve.' },
        { click: 'button[aria-label="Animate"]' },
        { wait: 3000 },
        { click: 'button[aria-label="Pause"]' },
        { wait: 600 },
      ],
    },
    'saving-and-sharing': {
      title: 'Undo, redo, copy link',
      scene: { expressions: ['y = x^2 - 3'], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } },
      script: [
        { say: 'ADD a row: y = 2x + 1\nThe line is drawn.' },
        { click: { button: '+ add expression' } },
        { set: row(2), value: 'y = 2x + 1' },
        { wait: 1500 },
        { say: 'PRESS Undo\nThe change is taken back.' },
        { click: 'button[aria-label="Undo"]' },
        { wait: 1500 },
        { say: 'PRESS Redo\nAnd put back again.' },
        { click: 'button[aria-label="Redo"]' },
        { wait: 1500 },
        { say: 'PRESS Copy link\nThe address of this graph\nis ready to paste and send.' },
        { click: { button: 'Copy link' } },
        { wait: 2000 },
      ],
    },
  }

  // ---------------- the sections ----------------
  const sectionsContent = {
    type: {
      title: 'What you can type',
      content: `Every row of the list is one thing on the graph. The calculator decides what it is from how it is written:

- **A function of $x$**: $y = x^2 - 3$, or simply $x^2 - 3$.
- **A named function**: $f(x) = x^3 - 2x$, which other rows can then use.
- **An equation in $x$ and $y$**: $x^2 + y^2 = 9$ draws a circle.
- **An inequality**: $y < x$ shades the region below the line.
- **A point**: $(2, 1)$.
- **A parametric or polar curve**: $(\\cos t, \\sin t)$ or $r = 1 + \\cos\\theta$.

Math is typed the way it is written: a fraction is built as a fraction, a power sits above the line, and on phones and tablets an on-screen keyboard with the usual math keys appears. A row that cannot be read yet shows a short message saying what is missing, and the graph keeps the rest.`,
    },
    named: {
      title: 'Named functions and derivatives',
      content: `Give a function a name and you can use it again. After $f(x) = x^3/4 - x$, a later row may say $y = f(x - 2) + 1$ to draw the same curve moved two units right and one up, or $g(x) = 2f(x)$ to define a new function from it.

A prime gives the derivative: $f'(x)$ is the slope of $f$ at every $x$, and $f''(x)$ its second derivative. Drawn together, they show the familiar link: $f'$ is zero exactly where $f$ has its highest and lowest points, and negative where $f$ falls.

Names are single letters, with an optional subscript such as $f_1$ or $a_2$. The letters $x$, $y$, $t$, $r$ and $\\theta$ are kept for the variables of the graph.`,
    },
    implicit: {
      title: 'Equations in x and y',
      content: `Not every curve is a function of $x$. A circle, a parabola lying on its side, or a curve that loops back on itself is written as an equation linking $x$ and $y$:

- $x^2 + y^2 = 9$: the circle of radius 3 around the origin.
- $x = y^2 - 2$: a parabola opening to the right.
- $x^3 + y^3 = 6xy$: the folium of Descartes, with a loop and a tail.

The calculator finds every point where the two sides are equal and draws them, whichever side $y$ is on. Equations whose two sides only touch, such as $(x^2 + y^2 - 1)^2 = 0$, are drawn too.`,
    },
    regions: {
      title: 'Inequalities and restrictions',
      content: `Write $<$, $>$, $\\le$ or $\\ge$ instead of $=$ and the calculator shades every point that satisfies the inequality. A dashed edge means the edge itself is not included ($<$, $>$); a solid edge means it is ($\\le$, $\\ge$). Two or more inequality rows overlap, and the area where they all hold is where the shadings meet.

To draw only part of a curve, add a restriction in braces after it: $y = \\sqrt{x}\\ \\{1 < x < 4\\}$ draws the root only between $x = 1$ and $x = 4$. Restrictions can use $\\ne$ to leave out a single value, as in $y = x^2\\ \\{x \\ne 1\\}$, and $\\infty$ for no upper end.`,
    },
    sliders: {
      title: 'Sliders and animation',
      content: `A letter other than $x$ and $y$ is a number you can change. Write $y = a x^2$ and the row offers to add a slider for $a$; a row such as $a = 2$ is a slider straight away.

Each slider has its own lower and upper limit, which you can type in. Press ▶ to let it run back and forth on its own; every curve that uses the letter follows it. This is the quickest way to see what a number in a formula does: the height of a wave, the steepness of a line, the width of a parabola.`,
    },
    points: {
      title: 'Points on curves',
      content: `A point can be tied to a slider. With $f(x) = x^2/2 - 1$, a slider $p$ and the point $(p, f(p))$, the point always sits on the curve: its $x$ is $p$ and its $y$ is $f(p)$. Move the slider, or drag the point itself on the graph, and it travels along the curve.

This is how a tangent line, a secant or a moving label is built: make the point first, then write the line through it.`,
    },
    param: {
      title: 'Parametric and polar curves',
      content: `A curve can also be traced by a moving point. A **parametric curve** gives both coordinates in terms of $t$: $(2\\cos t, \\sin t)$ is an ellipse twice as wide as it is tall. Unless you set another range, $t$ runs from $0$ to $2\\pi$, so curves made of sine and cosine come out whole; the range can be changed under the row.

A **polar curve** gives the distance from the origin in terms of the angle: $r = 1 + \\cos\\theta$ is a cardioid, and $r = \\theta$ a spiral.`,
    },
    moving: {
      title: 'Moving and zooming',
      content: `Drag anywhere on the graph to move it. Scroll with the mouse wheel, or pinch on a touch screen, to zoom in and out around the pointer. The buttons above the graph zoom in and out by steps, the house button returns to the starting view, and **1 : 1** makes both axes use the same scale, so that a circle looks round.

The grid and the numbers on the axes adjust to the zoom, and the theme menu switches between a plain, a dark and a large-print look. The button in the top corner of the graph hides the list to give the graph the whole width.`,
    },
    special: {
      title: 'Special points',
      content: `Click a curve to select it. Its special points appear as small dots: where it crosses the axes, its highest and lowest points, and the points where it meets the other curves on the graph. Click a dot to keep its coordinates on screen.

This works for functions of $x$, for curves written as $x$ in terms of $y$, for parametric and polar curves, and for equations in $x$ and $y$.`,
    },
    reading: {
      title: 'How the calculator reads what you type',
      content: `A few rules decide how a row is read. They follow the usual conventions of textbooks and of other graphing calculators:

- **Multiplication can be left out**: $2x$, $xy$ and $a\\sin(bx)$ mean $2\\cdot x$, $x\\cdot y$ and $a\\cdot\\sin(b\\cdot x)$.
- **A function takes the term after it**: $\\sin x^2$ is $\\sin(x^2)$, while $\\sin^2 x$ is $(\\sin x)^2$, and $\\sin^{-1} x$ is $\\arcsin x$.
- **Logarithms**: $\\ln x$ is the natural logarithm, $\\log x$ is base 10, and $\\log_b(x)$ any other base.
- **Powers with a negative base**: $x^{1/3}$ is the real cube root, so it is drawn for negative $x$ as well.
- **Constants**: $\\pi$, $e$ and $\\tau = 2\\pi$ are known by name.

When a row cannot be read, it says why — a missing bracket, a sign with nothing beside it, or a letter that has no value yet — and offers a slider for an unknown letter.`,
    },
    sharing: {
      title: 'Saving and sharing',
      content: `The calculator keeps your last graph in this browser, so it is still there when you come back. **New** starts an empty graph and **Open** brings back one of the examples. **Undo** and **Redo** step back and forward through every change.

**Copy link** copies an address that holds the whole graph — rows, sliders and view. Whoever opens it sees exactly what you see, and can carry on from there. **Export** saves the graph as a PNG picture, as an SVG drawing that stays sharp at any size, or as the scene itself.

To study one function in depth — its domain, range, derivative and more — press **Explore**, which opens the selected function in the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
    examples: {
      title: 'Examples to try',
      content: `Type these, one per row, and watch what each one does:

- $y = |x - 2| - 1$: a V shape with its corner at $(2, -1)$.
- $y = 2^x$ and $y = \\log_2(x)$: two curves that mirror each other in the line $y = x$.
- $y = \\dfrac{1}{x - 1}$: a curve with a break at $x = 1$ that never touches its asymptotes.
- $y = \\lfloor x \\rfloor$: a staircase.
- $y = a(x - h)^2 + k$ with sliders for $a$, $h$ and $k$: every parabola there is.
- $y = \\sin(1000x)$: a wave far too fast to see, drawn as the band it fills.
- $x^2/9 + y^2/4 \\le 1$: a shaded ellipse.`,
    },
  }

  const seoData = {
    title: 'Graphing Calculator | Free Online Function Plotter | Learn Math Class',
    description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/graphing-calculator',
    name: 'Graphing Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`,
    hubDescription: "Draw any number of functions, equations, inequalities, points, parametric and polar curves on one graph. Sliders for parameters, special points marked on the curves, and a link that reopens the same graph.",
    category: 'All-in-One Tools',
    subCategory: '',
  }

  return {
    props: {
      seoData,
      instructions,
      sectionsContent,
      pictures,
      demos,
      savedScenes: savedScenesForTools(),
    },
  }
}


export default function GraphingCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos, savedScenes }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorShell defaultScene={demos[id].scene} height={460} storageKey={null} linkParam={null} input="text" />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'what-you-can-type', title: c.type.title, link: '', content: [demo('what-you-can-type'), c.type.content] },
    { id: 'named-functions-and-derivatives', title: c.named.title, link: '', content: [c.named.content, picture('named', "$f(x) = \\frac{x^3}{4} - x$, its derivative $f'(x)$ and the moved copy $f(x - 2) + 1$.")] },
    { id: 'equations-in-x-and-y', title: c.implicit.title, link: '', content: [c.implicit.content, picture('implicit', 'A circle, a parabola on its side, and the folium of Descartes.')] },
    { id: 'inequalities-and-restrictions', title: c.regions.title, link: '', content: [c.regions.content, picture('regions', 'Two inequalities overlapping, and a root drawn only between 1 and 4.')] },
    { id: 'sliders-and-animation', title: c.sliders.title, link: '', content: [demo('sliders-and-animation'), c.sliders.content] },
    { id: 'points-on-curves', title: c.points.title, link: '', content: [demo('points-on-curves'), c.points.content] },
    { id: 'parametric-and-polar-curves', title: c.param.title, link: '', content: [c.param.content, picture('param', 'The ellipse $(2\\cos t, \\sin t)$ and the cardioid $r = 1 + \\cos\\theta$.')] },
    { id: 'moving-and-zooming', title: c.moving.title, link: '', content: [demo('moving-and-zooming'), c.moving.content] },
    { id: 'special-points', title: c.special.title, link: '', content: [demo('special-points'), c.special.content] },
    { id: 'how-the-calculator-reads-what-you-type', title: c.reading.title, link: '', content: [c.reading.content] },
    { id: 'saving-and-sharing', title: c.sharing.title, link: '', content: [demo('saving-and-sharing'), c.sharing.content] },
    { id: 'examples-to-try', title: c.examples.title, link: '', content: [c.examples.content] },
  ]

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          'name': seoData.name,
          'description': seoData.description,
          'url': `https://www.learnmathclass.com${seoData.url}`,
          'applicationCategory': 'EducationalApplication',
          'operatingSystem': 'Any',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
          'inLanguage': 'en-US'
        }) }} />
      </Head>
      <br/>
      <br/>
      <br/>
      <br/>
      <OperaSidebar side='right' sidebarWidth='45px' panelWidth='200px' iconColor='white' panelBackgroundColor='#f2f2f2' />
      <Breadcrumb/>
      <br/>
      <h1 className='title' style={{ marginTop: '0px', marginBottom: '30px' }}>Graphing Calculator</h1>
      <div style={{ width: '80%', margin: 'auto' }}>
        <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
      </div>
      <br/>
      <div style={{ width: '94%', maxWidth: 1400, margin: '0 auto 300px' }}>
        <CalculatorShell
          defaultScene={STARTER}
          height={660}
          storageKey="graph-studio:calculator"
          explorerHref="/functions/visual-tools/function-explorer"
          savedScenes={savedScenes}
        />
        <ToolLinks url="/functions/calculators/graphing-calculator" />
      </div>
      <SectionTableOfContents sections={sections} showSecondaryNav={true} secondaryNavMode="siblings" secondaryNavTitle="More in this Section" />
      <br/>
      <Sections sections={sections} />
      <br/>
      <br/>
    </>
  )
}
