import Head from 'next/head'
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import PermutationsVisualizer2 from '@/app/components/combinatorics/PermutationsVisualizer2'
import '../../../pages.css'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import AffiliateBlock from '@/app/components/affiliates/AffiliateBlock'
import { COURSES } from '@/app/components/affiliates/courses'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import permutationsVisualizerDiagrams from '@/app/components/combinatorics/permutationsVisualizerDiagrams'
import { processContent } from '@/app/utils/contentProcessor'

// Surfaced on the /combinatorics hub via buildSectionData extraction.
// First match wins: keep this above every other name / hubDescription.
const hubMeta = {
  name: "Permutations Visualizer",
  hubDescription: "Enter n and watch every permutation of n colored items build step by step, one position at a time, up to n = 6 (720 arrangements). Play, pause or step through the build to see how each new position multiplies the count, and why the total comes out to n!.",
  svg: `<svg width="100" height="100" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="12" r="5.5" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="40" cy="12" r="5.5" fill="#FAC775" stroke="#854F0B" stroke-width="1" opacity="0.25"/><circle cx="62" cy="12" r="5.5" fill="#97C459" stroke="#27500A" stroke-width="1" opacity="0.25"/><path d="M29 22 Q40 30 51 38" fill="none" stroke="#185FA5" stroke-width="1" stroke-dasharray="2,1.5"/><rect x="11" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><rect x="33" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><rect x="55" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><circle cx="18" cy="45" r="5.5" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="40" cy="45" r="5.5" fill="#97C459" stroke="#27500A" stroke-width="1"/><polygon points="56,64 64,68 56,72" fill="#185FA5"/><text x="34" y="71" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">play / step</text></svg>`,
}

// ── How-to block: one instruction per control, in screen order. Each ends
//    with an anchor link to its usage section (how-to mesh).
const instructions = [
  'Type the number of items, from 1 to 6, in the box. The items appear as colored circles. [Learn more about the number of items](!#entering-the-number-of-items)',
  'Read the blue note under the box. It says where you are in the build. [Learn more about the note](!#the-note-under-the-number)',
  'Flip the switch to show the letters A, B, C in place of colors. [Learn more about colors and letters](!#colors-or-letters)',
  'Read the counter on the right: the current step, the number of boxes built so far and the final total. [Learn more about the counter](!#the-step-counter)',
  'Press **Forward** to fill one more position, **Back** to undo it, or **Play** to run every step. **Reset** clears the tool. [Learn more about the buttons](!#the-step-buttons)',
  'Look at the rows of boxes. Each box is one arrangement built so far. Each row holds the boxes that start with the same item. [Learn more about the rows](!#the-rows-of-arrangements)',
  'Read the table beside the rows. Each step adds a line with the number of choices and the running total. [Learn more about the table](!#the-step-table)',
];

// ── Per-state notes shown in the tool, under the number box (prop `notes`).
const notes = {
  empty: 'Enter a number from 1 to 6 to start. [Learn more about the number of items](!#entering-the-number-of-items) · [What is a permutation](!#what-is-a-permutation)',
  ready: 'Nothing is placed yet. Press Forward to choose the first item. [Learn more about the buttons](!#the-step-buttons) · [The first choice](!#the-first-choice)',
  building: 'Each box grows by one item per step. The count is multiplied by the number of items still unused. [Learn more about the second choice](!#the-second-choice) · [Why the counts multiply](!#why-there-are-n-factorial-permutations)',
  complete: 'Every arrangement is built. Count the boxes: that number is the factorial of the number of items. [Learn more about the full set](!#all-six-arrangements-of-three-items) · [Permutation chart](!#permutation-chart-n-and-n-factorial)',
  tooLarge: 'More than 6 items would not fit: 7 items already give 5,040 arrangements. [Learn more about the limit](!#entering-the-number-of-items) · [Permutation chart](!#permutation-chart-n-and-n-factorial)',
};

// ── Frozen states of the tool, framed (Line 1). No link: this is the tool's own page.
const stateUnits = {
  firstChoice: demoUnitFrame({ svg: permutationsVisualizerDiagrams.firstChoice, caption: '3 items, step 1 of 3, frozen',
    text: 'Three boxes, one per row, each holding a single item. The first position has been filled in every possible way: 3 choices, 3 boxes.' }),
  secondChoice: demoUnitFrame({ svg: permutationsVisualizerDiagrams.secondChoice, caption: '3 items, step 2 of 3, frozen',
    text: 'Each row now holds two boxes. Both start with the row&#8217;s item and end with one of the two items that were left: 3 &#215; 2 = 6 boxes.' }),
  completeThree: demoUnitFrame({ svg: permutationsVisualizerDiagrams.completeThree, caption: '3 items, step 3 of 3, letters, frozen',
    text: 'The six finished arrangements, read row by row: ABC, ACB, BAC, BCA, CAB, CBA. Every row has two boxes, and every box uses each letter once.' }),
  completeFour: demoUnitFrame({ svg: permutationsVisualizerDiagrams.completeFour, caption: '4 items, step 4 of 4, frozen',
    text: 'Four rows of six boxes: 24 arrangements. Each row is the full set of arrangements of the other three items, with the row&#8217;s item put in front.' }),
};

/* Animated demos (ToolDemoPlayer v3) against the real PermutationsVisualizer2.
   The demo copies get no initialN, so they open empty and show the build from
   the first keystroke (the tool at the top of the page opens on 3 items). Targets: '#n-input' = the number box, the four buttons by
   their text, 'input[type="checkbox"]' = the colors/letters switch.
   Play advances one step every 2 seconds, so the Play step waits for it. */
const demos = {
  'entering-the-number-of-items': {
    title: 'Building the arrangements of 3 items',
    script: [
      { say: `TYPE 3
Three colored items appear.
Step 0 of 3. Nothing placed yet.` },
      { set: '#n-input', value: '3' },
      { wait: 2400 },
      { say: `TAP Forward
3 boxes, one item each.
3 choices for the first position.` },
      { click: { button: 'Forward', exact: true } },
      { wait: 2600 },
      { say: `TAP Forward
6 boxes of two.
Each box split by its 2 unused items.` },
      { click: { button: 'Forward', exact: true } },
      { wait: 2600 },
      { say: `TAP Forward
6 full arrangements.
One item left, one choice. Count stays 6.` },
      { click: { button: 'Forward', exact: true } },
      { wait: 2600 },
      { say: `FLIP the switch
Letters replace colors.
ABC, ACB, BAC, BCA, CAB, CBA.` },
      { set: 'input[type="checkbox"]', value: false },
      { wait: 2800 },
    ],
  },
  'the-step-table': {
    title: 'Counting with the table',
    script: [
      { say: `TYPE 4
Four items.
Total shown at once: 24.` },
      { set: '#n-input', value: '4' },
      { wait: 2400 },
      { say: `TAP Forward
Table line 1: 4 possibilities.
4 boxes.` },
      { click: { button: 'Forward', exact: true } },
      { wait: 2600 },
      { say: `TAP Forward
Line 2: 3 possibilities.
4 × 3 = 12 boxes.` },
      { click: { button: 'Forward', exact: true } },
      { wait: 2600 },
      { say: `TAP Play
Steps run alone, 2 seconds each.
12, then 24, then 24 again.` },
      { click: { button: 'Play', exact: true } },
      { wait: 5600 },
      { say: `TAP Reset
Number, rows and table cleared.
Ready for a new number.` },
      { click: { button: 'Reset', exact: true } },
      { wait: 2200 },
    ],
  },
};

// Sections under the tool. Static, so the text is part of the server HTML.
const sectionsContent = {
  // ── usage sections, in screen order ──
  obj1: {
    title: `Entering the Number of Items`,
    content: `The tool opens on 3 items with two positions already filled, so there is a build to look at straight away. To start your own, type a number from 1 to 6 in the box **Number of items (n)**. That many colored circles appear under the switch. They are the items to arrange.

Changing the number starts the build again from step 0. Clearing the box empties the tool.

The limit is 6 items. With 7 items there are 5,040 arrangements, far more than a screen can show, so the tool shows a yellow warning and builds no boxes. The [permutation chart](!#permutation-chart-n-and-n-factorial) lists how fast the count grows.

With 1 item there is one step and one box. With 2 items there are two boxes: the items in one order and in the other.`,
  },
  obj2: {
    title: `The Note Under the Number`,
    content: `A blue note under the number box tells you where you are. It has five versions.

- **Before a number is entered.** It asks for a number from 1 to 6.
- **Step 0.** The items are shown and nothing is placed.
- **During the build.** Boxes are growing, one item per step.
- **At the last step.** Every arrangement is complete.
- **More than 6 items.** The number is too large to draw.

Each note links to the section that explains its stage: [the first choice](!#the-first-choice), [the second choice](!#the-second-choice) and [all six arrangements of three items](!#all-six-arrangements-of-three-items).`,
  },
  obj3: {
    title: `Colors or Letters`,
    content: `The switch at the top left changes how the items look. With the switch on, each item is a colored circle. With it off, each item is a grey circle with a letter: A, B, C and so on.

The switch changes only the picture. The step, the boxes and the counts stay as they are, so you can flip it at any point of the build.

Colors make the pattern easy to see: each row is tinted with the color of its first item. Letters make the result easy to write down. The six arrangements of three items read ABC, ACB, BAC, BCA, CAB and CBA.

The colors are picked fresh each time you enter a number, so two visits will not look the same. The order of the items does not change.`,
  },
  obj4: {
    title: `The Step Counter`,
    content: `Three lines at the top right report the state of the build.

- **Step** shows how many positions are filled, out of the number of items.
- **Number of partial permutations** counts the boxes on screen now.
- **Total number of permutations** is the final count, shown from the start.

Watch the middle line. For 4 items it reads 1, 4, 12, 24, 24 as you step forward. It reaches the total one step early, because the last item has only one place to go. The [step table](!#the-step-table) shows the multiplication behind each number.`,
  },
  obj5: {
    title: `The Step Buttons`,
    content: `Four buttons under the counter drive the build.

- **Forward** fills the next position in every box. Each box is replaced by one box for each item it has not used yet.
- **Back** removes the last position again.
- **Play** steps forward by itself, one step every 2 seconds, until the build is complete. The button reads **Pause** while it runs.
- **Reset** clears everything, including the number of items.

Forward is disabled at the last step and Back at step 0.

Use Forward and Back to compare two stages. Go from step 1 to step 2 and back a few times: you can see each box split and merge again. That split is the [multiplication principle](!/combinatorics/counting-principles) at work.`,
  },
  obj6: {
    title: `The Rows of Arrangements`,
    content: `The left side of the tool shows the arrangements built so far. Each white box is one partial arrangement, read from left to right.

Boxes are sorted into rows by their first item. All boxes that start with the first item are in the top row, and the row is tinted with that item's color. With 3 items there are 3 rows. With 4 items there are 4.

Every row always holds the same number of boxes. At the end, each row of a 4-item build holds 6 boxes. Those are the 6 arrangements of the other three items, each with the same item in front. So the total is 4 rows of 6: $4 \\times 3! = 4!$.

The [full permutation visualizer](!/combinatorics/visual-tools/full-permutation) builds on this row structure.`,
  },
  obj7: {
    title: `The Step Table`,
    content: `The table on the right grows by one line per step. It has five columns.

- **Step**: the position being filled.
- **Action**: which choice is made, first, second, third.
- **Possibilities**: how many items are still unused. It drops by 1 each step.
- **Total Permutations**: the number of boxes after the step, with the multiplication in brackets.
- **Explanation**: the same step in a sentence.

For 4 items the Possibilities column reads 4, 3, 2, 1 and the totals read 4, 12, 24, 24. Multiply down the Possibilities column and you get the last total. That product is the factorial: see [why there are n! permutations](!#why-there-are-n-factorial-permutations).`,
  },
  // ── state sections: one frozen picture each ──
  obj8: {
    title: `The First Choice`,
    content: `Enter 3 and press Forward once. The first position is filled.`,
    after: `Any of the three items can go first, so there are three boxes. Each one opens its own row, and that row keeps every arrangement that starts this way.

Nothing has been multiplied yet. The count equals the number of items. The [step buttons](!#the-step-buttons) section explains what Forward does to each box.`,
  },
  obj9: {
    title: `The Second Choice`,
    content: `Press Forward again. Every box gets a second item.`,
    after: `A box that starts with the first item can continue with either of the other two. So each box becomes two boxes, and 3 boxes become 6.

This is the step where the count multiplies. The second position has one choice fewer than the first, because one item is used. See the same step in numbers in the [step table](!#the-step-table).`,
  },
  obj10: {
    title: `All Six Arrangements of Three Items`,
    content: `Press Forward a third time, then flip the switch to letters.`,
    after: `Each box had only one unused item left, so the last step adds one item to each box and no new boxes. The count stays at 6.

These six boxes are all the permutations of A, B and C. Check the list: no box repeats a letter, and no two boxes are the same. The definition is in [what is a permutation](!#what-is-a-permutation).`,
  },
  obj11: {
    title: `Twenty-Four Arrangements of Four Items`,
    content: `Enter 4 and step to the end, or press Play.`,
    after: `The picture is four times the three-item picture. Fix the item in front, and the other three items can be arranged in 6 ways. There are 4 items that can stand in front, so there are $4 \\times 6 = 24$ arrangements.

The same step works for any number: $n! = n \\times (n-1)!$. Five items give 5 rows of 24, which is 120. The [rows of arrangements](!#the-rows-of-arrangements) section describes the grouping.`,
  },
  // ── theory ──
  obj12: {
    title: `What Is a Permutation`,
    content: `A permutation is an arrangement of items in a definite order. The same items in a different order make a different permutation.

Three items A, B and C have six permutations: ABC, ACB, BAC, BCA, CAB and CBA. Each one uses every item exactly once.

Order is the whole point. ABC and CBA contain the same letters, but they count as two permutations. Read the full lesson on [permutations](!/combinatorics/permutations). To count them by hand, follow [how to count permutations](!/combinatorics/methods/permutations).`,
  },
  obj13: {
    title: `Why There Are n! Permutations`,
    content: `Build an arrangement one position at a time, the way the tool does.

- The first position can take any of the $n$ items.
- The second position can take any of the $n - 1$ items that are left.
- The third position has $n - 2$ choices, and so on.
- The last position has 1 choice.

Each choice combines with every choice made before it, so the counts multiply:

$$n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1 = n!$$

For 4 items: $4 \\times 3 \\times 2 \\times 1 = 24$. In the tool the count of boxes goes 4, 12, 24, 24. The last step adds nothing, because only one item is left. See it frozen in [twenty-four arrangements of four items](!#twenty-four-arrangements-of-four-items).`,
  },
  obj14: {
    title: `Permutation Chart: n and n!`,
    content: `The number of permutations grows very fast. Each new item multiplies the total by the new number of items.

- 1 item: 1 permutation
- 2 items: 2 permutations
- 3 items: 6 permutations
- 4 items: 24 permutations
- 5 items: 120 permutations
- 6 items: 720 permutations
- 7 items: 5,040 permutations
- 8 items: 40,320 permutations
- 9 items: 362,880 permutations
- 10 items: 3,628,800 permutations

This is why the tool stops at 6 items. For larger values use the [factorial calculator](!/calculators/factorial-calculator).`,
  },
  obj15: {
    title: `Permutations and Combinations`,
    content: `A permutation counts arrangements, so order matters. A [combination](!/combinatorics/combinations) counts selections, so order does not matter.

Take 3 items and use all of them. There are 6 permutations, but only 1 combination, because every arrangement holds the same three items.

A quick test: if swapping two items gives a result you would count as new, you are counting permutations.`,
  },
  obj16: {
    title: `Other Kinds of Permutations`,
    content: `This tool arranges all $n$ items, and all of them are different. Three common cases change the count.

**Arranging only some of the items.** Choosing and ordering $k$ items out of $n$ stops the product early: $n \\times (n-1) \\times \\cdots \\times (n-k+1)$. See the [partial permutation visualizer](!/combinatorics/visual-tools/partial-permutation).

**Some items are identical.** Swapping two identical items changes nothing, so the count drops. See the [visualizer for permutations with identical items](!/combinatorics/visual-tools/permutation-with-identical).

**Items may repeat.** If an item can be used again, every position has all $n$ choices. See the [visualizer for permutations with repetition](!/combinatorics/visual-tools/permutation-with-repetition).`,
  },
  obj17: {
    title: `Related Lessons and Tools`,
    content: `**Lessons**

- [Combinatorics basics](!/combinatorics/basics): what counting problems ask.
- [Combinatorics formulas](!/combinatorics/formulas): every counting formula in one place.
- [Binomial coefficient](!/combinatorics/binomial-coefficient): the count of combinations, built from factorials.
- [Counting in probability](!/probability/combinatorics): using these counts to find probabilities.

**Tools**

- [Circular permutation visualizer](!/combinatorics/visual-tools/circular-permutation): arrangements around a table.
- [Combinatorics calculator](!/combinatorics/calculator): permutations and combinations for any numbers.`,
  },
}

// Structured data. Static, so it is part of the server HTML.
const permutationsSchemas = {
  "webApplication": {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Permutations Visualizer",
    "url": "https://www.learnmathclass.com/combinatorics/permutations/permutations-visualizer",
    "description": "Enter n and watch every permutation of n colored items build step by step, up to 6! = 720 arrangements. Play, pause or step through to see why there are n! orders.",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Shows every permutation of n items, up to n = 6",
      "Builds the arrangements one position at a time",
      "Play, pause and step controls",
      "Shows why the total is n!"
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
        "name": "Combinatorics",
        "item": "https://www.learnmathclass.com/combinatorics"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Permutations",
        "item": "https://www.learnmathclass.com/combinatorics/permutations"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Permutations Visualizer",
        "item": "https://www.learnmathclass.com/combinatorics/permutations/permutations-visualizer"
      }
    ]
  }
}

export default function PermutationsVisualizerPage() {

  // Animated demo of the real tool, placed at the top of a usage section.
  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      minHeight={558}
      renderText={processContent}
    >
      {/* Fixed minimum height, so the demo frame does not move between steps. */}
      <div style={{ minHeight: '930px' }}>
        <PermutationsVisualizer2 notes={notes}></PermutationsVisualizer2>
      </div>
    </ToolDemoPlayer>
  )

  // usage or theory section: prose only
  const plain = (key, id) => ({
    id,
    title: sectionsContent[key].title,
    link: '',
    content: [sectionsContent[key].content],
  })
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })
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
  })

  const genericSections = [
    withDemo(plain('obj1', 'entering-the-number-of-items')),
    plain('obj2', 'the-note-under-the-number'),
    plain('obj3', 'colors-or-letters'),
    plain('obj4', 'the-step-counter'),
    plain('obj5', 'the-step-buttons'),
    plain('obj6', 'the-rows-of-arrangements'),
    withDemo(plain('obj7', 'the-step-table')),
    stateRow('obj8', 'the-first-choice', 'firstChoice'),
    stateRow('obj9', 'the-second-choice', 'secondChoice'),
    stateRow('obj10', 'all-six-arrangements-of-three-items', 'completeThree'),
    stateRow('obj11', 'twenty-four-arrangements-of-four-items', 'completeFour'),
    plain('obj12', 'what-is-a-permutation'),
    plain('obj13', 'why-there-are-n-factorial-permutations'),
    plain('obj14', 'permutation-chart-n-and-n-factorial'),
    plain('obj15', 'permutations-and-combinations'),
    plain('obj16', 'other-kinds-of-permutations'),
    plain('obj17', 'related-lessons-and-tools'),
  ]

  return (
   <>
   <Head>
     <title>Permutations Visualizer: See All n! Arrangements | Learn Math Class</title>
     <meta name="description" content="Enter n and watch every permutation of n colored items build step by step, up to 6! = 720 arrangements. Play, pause or step through to see why there are n! orders." />
     <meta name="viewport" content="width=device-width, initial-scale=1" />
     <link rel="canonical" href="https://www.learnmathclass.com/combinatorics/permutations/permutations-visualizer" />
     <meta name="robots" content="index, follow" />
     <script
       type="application/ld+json"
       dangerouslySetInnerHTML={{ __html: JSON.stringify(permutationsSchemas.webApplication) }}
     />
     <script
       type="application/ld+json"
       dangerouslySetInnerHTML={{ __html: JSON.stringify(permutationsSchemas.breadcrumb) }}
     />
   </Head>
   <br></br>
   <br></br>
   <br></br>
   <br></br>
   <OperaSidebar 
      side='right'
      topOffset='65px' 
      sidebarWidth='45px'
      panelWidth='200px'
      
      iconColor='white'
      panelBackgroundColor='#f2f2f2'/> 
   <Breadcrumb></Breadcrumb>
   <h1 className='title'  style={{marginBottom:'10px'}}>Permutations Visualizer</h1>
   <div style={{width:'80%', margin:'24px auto 20px'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   {/* opens on 3 items with two positions filled, so the page never shows an empty tool */}
   <MobileFit>
   <PermutationsVisualizer2 notes={notes} initialN={3} initialStep={2}></PermutationsVisualizer2>
   </MobileFit>
   <div style={{maxWidth:'1000px',margin:'0 auto',padding:'0 20px'}}>
     <AffiliateBlock variant="strip" {...COURSES.probability} headline="From counting arrangements to computing probabilities" />
   </div>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <br/>
   <br/>
   <Sections sections={genericSections}/>
   {/* <ScrollUpButton></ScrollUpButton> */}
   
   </>
  )
}
