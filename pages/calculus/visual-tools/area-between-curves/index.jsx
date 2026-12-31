import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import ConceptShell from '@/app/components/graph-studio/shells/ConceptShell.jsx'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import areaBetweenConcept from '@/app/components/graph-studio/shells/concepts/area-between.js'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'area between curves',
    'area between two curves',
    'area between curves visualizer',
    'area between curves graph',
    'area enclosed by two curves',
    'top minus bottom integral',
    'integral of f minus g',
    'area between a line and a parabola',
    'area between sine and cosine',
    'interactive calculus tool',
  ]

  const sectionsContent = {
    obj0: {
      title: 'Key Terms',
      content: `
• **Area between curves** — the size of the region between two graphs over an interval, $\\int_a^b |f(x) - g(x)|\\,dx$
• **Gap** — the vertical distance $|f(x) - g(x)|$ between the curves at one $x$
• **Crossing** — a point where $f(x) = g(x)$; there the upper and lower curve swap
• **Signed integral** — $\\int_a^b (f - g)\\,dx$, which counts stretches where $g$ is on top as negative
• **Enclosed region** — the region closed off by the curves themselves, between two crossings
`,
      after: ``,
    },
    start: {
      title: 'Getting Started',
      content: `The tool opens on a line, $f(x) = x + 2$, and a parabola, $g(x) = x^2$, with the region between them shaded from $x = -1$ to $x = 2$, the two points where they cross.

Two numbers are shown on the graph: the **area** of the shaded region, and the integral of $f - g$ with its sign. Here they are equal, $4.5$, because the line is on top across the whole interval.

Everything follows the two sliders, **left edge** and **right edge**.`,
    },
    curves: {
      title: 'The Four Pairs of Curves',
      content: `The **Curves** menu offers four pairs:

- **Line and parabola**: $x + 2$ and $x^2$, crossing at $-1$ and $2$.
- **Two parabolas**: $4 - x^2$ and $x^2 - 4$, crossing at $-2$ and $2$ and enclosing a lens.
- **Line through the origin**: $2x$ and $x^2$, crossing at $0$ and $2$.
- **Sine and cosine**: crossing at $\\dfrac{\\pi}{4}$ and $\\dfrac{5\\pi}{4}$.

The navy dots mark the crossings. The text beside the graph names the curves and where they meet.`,
    },
    edges: {
      title: 'The Left and Right Edge',
      content: `The sliders set the interval. The shaded region always runs between the two dashed vertical lines, from the lower curve up to the upper one.

Set both edges on the navy dots to get the region **enclosed** by the two curves. Move an edge past a crossing and the shading continues on the other side, where the curves have swapped places.

It does not matter which slider holds the smaller number; the region is the same.`,
    },
    numbers: {
      title: 'Reading the Two Numbers',
      content: `- **Area** is $\\int |f - g|$: every strip counts as positive, whichever curve is on top.
- **$\\int_a^b (f - g)$** is the plain integral: a strip counts as negative where $g$ is above $f$.

With no crossing inside the interval the two have the same size. With a crossing inside, the plain integral is smaller, because positive and negative strips cancel.

The tab **Area** explains the first number for the current interval, and the tab **Signed integral** the second, as $H(b) - H(a)$ for an antiderivative $H$ of $f - g$.`,
    },
    formula: {
      title: 'The Formula',
      content: `The area of the region between the graphs of $f$ and $g$ from $x = a$ to $x = b$ is

$$A = \\int_a^b \\big|f(x) - g(x)\\big|\\,dx$$

When one curve stays on top, the absolute value can be dropped:

$$A = \\int_a^b \\big(\\text{top} - \\text{bottom}\\big)\\,dx$$

The reason is the same as for the area under one curve. A thin vertical strip between the curves has height top minus bottom and a small width; adding the strips gives the integral.`,
    },
    crossing: {
      title: 'When the Curves Cross',
      content: `If the curves cross inside the interval, the top curve changes, and one integral of $f - g$ is no longer the area.

1. Solve $f(x) = g(x)$ to find the crossings.
2. Cut the interval at each crossing that lies inside it.
3. On each piece, integrate top minus bottom.
4. Add the pieces.

For $2x$ and $x^2$ from $0$ to $3$: they cross at $x = 2$. From $0$ to $2$ the line is on top, area $\\dfrac{4}{3}$. From $2$ to $3$ the parabola is on top, area $\\dfrac{4}{3}$. Total $\\dfrac{8}{3}$, while the plain integral of $2x - x^2$ from $0$ to $3$ is $0$: the two pieces cancel exactly.`,
    },
    enclosed: {
      title: 'The Region Enclosed by Two Curves',
      content: `Often no interval is given: the question is the area of the region enclosed by two curves. Then the crossings are the limits of integration.

For $x + 2$ and $x^2$: solve $x + 2 = x^2$, so $x = -1$ or $x = 2$. Between them the line is on top:

$$A = \\int_{-1}^{2} \\big(x + 2 - x^2\\big)\\,dx = \\left[\\dfrac{x^2}{2} + 2x - \\dfrac{x^3}{3}\\right]_{-1}^{2} = \\dfrac{9}{2}$$

The area does not depend on where the $x$-axis is. A region partly below the axis is handled the same way, because only the gap between the curves matters.`,
    },
    mistakes: {
      title: 'Common Mistakes',
      content: `- **Subtracting in the wrong order.** Bottom minus top gives the right size with a minus sign. An area is never negative.
- **Ignoring a crossing.** One integral across a crossing lets the pieces cancel.
- **Using the $x$-intercepts as limits.** The limits are where the curves meet each other, not where they meet the axis.
- **Integrating each curve to the axis separately and adding.** The areas must be subtracted, and only the gap counts.
- **Assuming the same curve is on top everywhere.** Check with a test point on each piece.`,
    },
    related: {
      title: 'Related Tools and Lessons',
      content: `To work out the area between any two functions you type, with the crossings found for you, use the [Area Between Curves Calculator](!/calculus/calculators/area-between-curves-calculator).

The area under one curve is shown by the [Riemann Sum](!/calculus/visual-tools/riemann-sum) tool, and the link between area and antiderivatives by the [Fundamental Theorem of Calculus](!/calculus/visual-tools/fundamental-theorem) tool. The theory is in the lessons on [integrals](!/calculus/integrals) and [definite integrals](!/calculus/integrals/definite). The steps by hand are in [how to find the area between two curves](!/calculus/integrals/techniques/area-between-curves).`,
    },
  }

  const faq = [
    ['How do you find the area between two curves?', 'Integrate the upper curve minus the lower curve over the interval. If the curves cross inside the interval, cut it at each crossing, integrate top minus bottom on each piece, and add the pieces.'],
    ['What are the limits of integration for an enclosed region?', 'The x-values where the two curves cross, found by solving f(x) = g(x).'],
    ['Can the area between two curves be negative?', 'No. The integral of f minus g can be negative when g is on top, but the area is the integral of the absolute gap and is never negative.'],
    ['Why is the integral of f minus g sometimes smaller than the area?', 'When the curves cross, the integral counts the stretch where g is on top as negative, so the two stretches partly cancel. The area counts both as positive.'],
  ]

  const schemas = {
    webApplication: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      'name': 'Area Between Curves Visualizer',
      'description': 'Interactive tool that shades the region between two curves and shows its area beside the signed integral of their difference.',
      'url': 'https://www.learnmathclass.com/calculus/visual-tools/area-between-curves',
      'applicationCategory': 'EducationalApplication',
      'operatingSystem': 'Any',
      'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
      'author': { '@type': 'Organization', 'name': 'Learn Math Class' },
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://www.learnmathclass.com' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Calculus', 'item': 'https://www.learnmathclass.com/calculus' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Visual Tools', 'item': 'https://www.learnmathclass.com/calculus/visual-tools' },
        { '@type': 'ListItem', 'position': 4, 'name': 'Area Between Curves', 'item': 'https://www.learnmathclass.com/calculus/visual-tools/area-between-curves' },
      ],
    },
    faq: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })),
    },
  }

  const instructions = [
    'Pick two curves in the **Curves** menu at the top. [Learn more about the four pairs](!#the-four-pairs-of-curves)',
    'Drag **left edge** and **right edge**: the shaded region between the curves follows. [Learn more about the edges](!#the-left-and-right-edge)',
    'Read the two numbers on the graph: the **area**, and the integral of $f - g$ with its sign. [Learn more about the numbers](!#reading-the-two-numbers)',
    'The navy dots are the crossings. Put both edges on them for the region the curves enclose.',
    'The tabs **Area** and **Signed integral** explain each number for the current interval; **Concepts** explains the idea in general.',
  ]

  /* Demos against the Concept tool. It opens on the line and the parabola, a = -1, b = 2, tab Area.
     Range inputs on both tabs: 0 = left edge, 1 = right edge. The Curves menu is a <select>. */
  const demos = {
    'the-four-pairs-of-curves': {
      title: 'The four pairs of curves',
      script: [
        { say: `LINE AND PARABOLA\nFrom −1 to 2, crossing to crossing:\nthe area is 4.5.` },
        { wait: 2800 },
        { say: `PICK Two parabolas, DRAG the edges to −2 and 2\nA lens between the crossings:\narea 64/3 ≈ 21.33.` },
        { set: 'select', value: 'two-parabolas' },
        { slide: { range: 0 }, to: -2, ms: 1200 },
        { wait: 3200 },
        { say: `PICK Sine and cosine\nFrom −1 to 2 a crossing lies inside,\nso the two numbers differ.` },
        { set: 'select', value: 'sine-cosine' },
        { slide: { range: 0 }, to: -1, ms: 1000 },
        { wait: 3200 },
      ],
    },
    'the-left-and-right-edge': {
      title: 'Moving an edge past a crossing',
      script: [
        { say: `PICK Line through the origin\n2x and x², edges at 0 and 2:\narea 4/3 ≈ 1.3333.` },
        { set: 'select', value: 'line-parabola-2' },
        { slide: { range: 0 }, to: 0, ms: 1200 },
        { wait: 3000 },
        { say: `DRAG right edge → 3\nPast the crossing the parabola is on top.\nArea 8/3, but the signed integral is 0.` },
        { slide: { range: 1 }, to: 3, ms: 1600 },
        { wait: 3600 },
        { say: `TAP Signed integral\nH(3) − H(0) = 0:\nthe two pieces cancel exactly.` },
        { click: { button: 'Signed integral' } },
        { wait: 3200 },
      ],
    },
  }

  const size = { width: 480, height: 320, narrowWidth: 0 }
  const BLUE = '#2563EB', AMBER = '#B45309', NAVY = '#06357A'
  const strips = (f, g, lo, hi) => { const pts = []; for (let i = 0; i <= 60; i++) { const x = lo + ((hi - lo) * i) / 60; pts.push([x, f(x)]); } for (let i = 60; i >= 0; i--) { const x = lo + ((hi - lo) * i) / 60; pts.push([x, g(x)]); } return { type: 'polygon', points: pts, color: BLUE, opacity: 0.2 }; }
  const pt = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, radius: 4.5, ...(label ? { label } : {}) })
  const pictures = {
    enclosed: scenePicture({ expressions: [{ text: 'y = x + 2', color: BLUE }, { text: 'y = x^2', color: AMBER }], view: { cx: 0.5, cy: 2, ux: 0.0125, uy: 0.02 } }, { ...size, annotations: [strips(x => x + 2, x => x * x, -1, 2), pt(-1, 1, '(−1, 1)'), pt(2, 4, '(2, 4)')] }),
    crossing: scenePicture({ expressions: [{ text: 'y = 2x', color: BLUE }, { text: 'y = x^2', color: AMBER }], view: { cx: 1.5, cy: 4, ux: 0.01, uy: 0.035 } }, { ...size, annotations: [strips(x => 2 * x, x => x * x, 0, 2), { ...strips(x => x * x, x => 2 * x, 2, 3), color: AMBER }, pt(2, 4, 'top curve changes')] }),
  }

  return {
    props: {
      instructions,
      demos,
      sectionsContent,
      pictures,
      schemas,
      seoData: {
        title: 'Area Between Curves Visualizer | Learn Math Class',
        description: 'See the area between two curves shaded on the graph. Move the edges, watch the area and the signed integral change, and learn why crossings matter.',
        keywords: keyWords.join(', '),
        url: '/calculus/visual-tools/area-between-curves',
        name: 'Area Between Curves Visualizer',
        hubDescription: 'Shade the region between two curves and move its left and right edge. The tool shows the area beside the plain integral of f minus g, so you can see the two agree while one curve stays on top and part ways as soon as the curves cross.',
        category: 'Integrals',
        subCategory: '',
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="6" y1="64" x2="76" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><line x1="9" y1="8" x2="9" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 54 L 68 22 Q 42 74 16 54 Z" fill="#97C459" fill-opacity="0.45" stroke="none"/><path d="M 10 57.7 L 74 18.3" fill="none" stroke="#85B7EB" stroke-width="1.9"/><path d="M 12 50 Q 42 78 72 14" fill="none" stroke="#FAC775" stroke-width="1.9"/><circle cx="16" cy="54" r="2.4" fill="#E6F1FB"/><circle cx="68" cy="22" r="2.4" fill="#E6F1FB"/></svg>`,
      },
    },
  }
}

export default function AreaBetweenCurvesVisualizer({ instructions, demos, seoData, sectionsContent, pictures, schemas }) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={areaBetweenConcept} height={560} />
    </ToolDemoPlayer>
  )
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const c = sectionsContent
  const row = (id, obj, extra = [], first = []) => ({ id, title: c[obj].title, link: '', content: [...first, c[obj].content, ...extra] })

  const genericSections = [
    row('0', 'obj0'),
    row('getting-started', 'start'),
    row('the-four-pairs-of-curves', 'curves', [], [demo('the-four-pairs-of-curves')]),
    row('the-left-and-right-edge', 'edges', [], [demo('the-left-and-right-edge')]),
    row('reading-the-two-numbers', 'numbers'),
    row('the-formula', 'formula'),
    row('when-the-curves-cross', 'crossing', [picture('crossing', 'Between $0$ and $2$ the line is on top (blue region); from $2$ to $3$ the parabola is (amber region).')]),
    row('the-enclosed-region', 'enclosed', [picture('enclosed', 'The region enclosed by $y = x + 2$ and $y = x^2$, of area $\\dfrac{9}{2}$.')]),
    row('common-mistakes', 'mistakes'),
    row('related-tools', 'related'),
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
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Learn Math Class" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />

        <meta name="robots" content="index, follow" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      </Head>
      <br/>
      <br/>
      <br/>
      <br/>
      <OperaSidebar
        side='right'
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb/>
      <br/>
      <br/>
      <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Area Between Curves</h1>
      <div style={{width:'80%', margin:'auto'}}>
        <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
      </div>
      <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={areaBetweenConcept} height={660} />
        <ToolLinks url="/calculus/visual-tools/area-between-curves" />
      </div>
      <SectionTableOfContents sections={genericSections}
        showSecondaryNav={true}
        secondaryNavMode="siblings"
        secondaryNavTitle="More in this Section"
      />
      <br/>
      <br/>
      <br/>
      <br/>
      <KeyTermsCard
        id="0"
        title={sectionsContent.obj0.title}
        content={sectionsContent.obj0.content}
        after={sectionsContent.obj0.after}
        variant="light"
      />
      <br/>
      <Sections sections={genericSections.slice(1)}/>
      <br/>
      <br/>
      <br/>
    </>
  )
}
