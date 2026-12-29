import Head from 'next/head'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import PermutationsVisualizer2 from '@/app/components/combinatorics/PermutationsVisualizer2'
import '../../../pages.css'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import AffiliateBlock from '@/app/components/affiliates/AffiliateBlock'
import { COURSES } from '@/app/components/affiliates/courses'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'

// Surfaced on the /combinatorics hub via buildSectionData extraction.
// First match wins: keep this above every other name / hubDescription.
const hubMeta = {
  name: "Permutations Visualizer",
  hubDescription: "Enter n and watch every permutation of n colored items build step by step, one position at a time, up to n = 6 (720 arrangements). Play, pause or step through the build to see how each new position multiplies the count, and why the total comes out to n!.",
  svg: `<svg width="100" height="100" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="12" r="5.5" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="40" cy="12" r="5.5" fill="#FAC775" stroke="#854F0B" stroke-width="1" opacity="0.25"/><circle cx="62" cy="12" r="5.5" fill="#97C459" stroke="#27500A" stroke-width="1" opacity="0.25"/><path d="M29 22 Q40 30 51 38" fill="none" stroke="#185FA5" stroke-width="1" stroke-dasharray="2,1.5"/><rect x="11" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><rect x="33" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><rect x="55" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><circle cx="18" cy="45" r="5.5" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="40" cy="45" r="5.5" fill="#97C459" stroke="#27500A" stroke-width="1"/><polygon points="56,64 64,68 56,72" fill="#185FA5"/><text x="34" y="71" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">play / step</text></svg>`,
}

// Sections under the tool. Static, so the text is part of the server HTML.
const sectionsContent = {
  obj1: {
    title: `How to Use the Permutations Visualizer`,
    content: `Enter the number of items, from 1 to 6. Each item gets its own color. Use the switch to show letters instead of colors.

Press **Forward** to fill one more position, or **Play** to run all the steps. **Back** goes one step back and **Reset** starts again.

Each step fills one position in every arrangement built so far. The counter shows the number of partial arrangements at the current step and the final total. The table under the tool records, for every step, how many choices were left and how the total grew.`,
  },
  obj2: {
    title: `What Is a Permutation`,
    content: `A permutation is an arrangement of items in a definite order. The same items in a different order make a different permutation.

Three items A, B and C have six permutations: ABC, ACB, BAC, BCA, CAB and CBA. Each one uses every item exactly once.

Order is the whole point. ABC and CBA contain the same letters, but they count as two permutations. Read the full lesson on [permutations](!/combinatorics/permutations).`,
  },
  obj3: {
    title: `Why There Are n! Permutations`,
    content: `Build an arrangement one position at a time, the way the tool does.

- The first position can take any of the $n$ items.
- The second position can take any of the $n - 1$ items that are left.
- The third position has $n - 2$ choices, and so on.
- The last position has 1 choice.

Each choice combines with every choice made before it, so the counts multiply:

$$n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1 = n!$$

For 4 items: $4 \\times 3 \\times 2 \\times 1 = 24$. In the tool the count of partial arrangements goes 4, 12, 24, 24. The last step adds nothing, because only one item is left.

Multiplying the choices at each step is the [multiplication principle](!/combinatorics/counting-principles).`,
  },
  obj4: {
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

This is why the tool stops at 6 items. Seven items would need 5,040 arrangements on the screen. For larger values use the [factorial calculator](!/calculators/factorial-calculator).`,
  },
  obj5: {
    title: `Permutations and Combinations`,
    content: `A permutation counts arrangements, so order matters. A [combination](!/combinatorics/combinations) counts selections, so order does not matter.

Take 3 items and use all of them. There are 6 permutations, but only 1 combination, because every arrangement holds the same three items.

A quick test: if swapping two items gives a result you would count as new, you are counting permutations.`,
  },
  obj6: {
    title: `Other Kinds of Permutations`,
    content: `This tool arranges all $n$ items, and all of them are different. Two common cases change the count.

**Arranging only some of the items.** Choosing and ordering $k$ items out of $n$ stops the product early: $n \\times (n-1) \\times \\cdots \\times (n-k+1)$. See the [partial permutation visualizer](!/combinatorics/visual-tools/partial-permutation).

**Some items are identical.** Swapping two identical items changes nothing, so the count drops. See the [visualizer for permutations with identical items](!/combinatorics/visual-tools/permutation-with-identical).

The [full permutation visualizer](!/combinatorics/visual-tools/full-permutation) groups the same arrangements by their first item, which shows why $n! = n \\times (n-1)!$.`,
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
  const genericSections = Object.keys(sectionsContent).map((key, index) => ({
    id: `${index + 1}`,
    title: sectionsContent[key].title,
    link: '',
    content: [sectionsContent[key].content]
  }))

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
   <PermutationsVisualizer2></PermutationsVisualizer2>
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
