import Head from 'next/head'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import PermutationsVisualizer2 from '@/app/components/combinatorics/PermutationsVisualizer2'
import '../../../pages.css'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import AffiliateBlock from '@/app/components/affiliates/AffiliateBlock'
import { COURSES } from '@/app/components/affiliates/courses'

// Surfaced on the /combinatorics hub via buildSectionData extraction.
// First match wins: keep this above every other name / hubDescription.
const hubMeta = {
  name: "Permutations Visualizer",
  hubDescription: "Enter n and watch every permutation of n colored items build step by step, one position at a time, up to n = 6 (720 arrangements). Play, pause or step through the build to see how each new position multiplies the count, and why the total comes out to n!.",
  svg: `<svg width="100" height="100" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="12" r="5.5" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="40" cy="12" r="5.5" fill="#FAC775" stroke="#854F0B" stroke-width="1" opacity="0.25"/><circle cx="62" cy="12" r="5.5" fill="#97C459" stroke="#27500A" stroke-width="1" opacity="0.25"/><path d="M29 22 Q40 30 51 38" fill="none" stroke="#185FA5" stroke-width="1" stroke-dasharray="2,1.5"/><rect x="11" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><rect x="33" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><rect x="55" y="38" width="14" height="14" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><circle cx="18" cy="45" r="5.5" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="40" cy="45" r="5.5" fill="#97C459" stroke="#27500A" stroke-width="1"/><polygon points="56,64 64,68 56,72" fill="#185FA5"/><text x="34" y="71" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">play / step</text></svg>`,
}

export default function PermutationsVisualizerPage() {
  return (
   <>
   <Head>
     <title>Permutations Visualizer: See All n! Arrangements | Learn Math Class</title>
     <meta name="description" content="Enter n and watch every permutation of n colored items build step by step, up to 6! = 720 arrangements. Play, pause or step through to see why there are n! orders." />
     <meta name="viewport" content="width=device-width, initial-scale=1" />
     <link rel="canonical" href="https://www.learnmathclass.com/combinatorics/permutations/permutations-visualizer" />
     <meta name="robots" content="index, follow" />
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
   {/* <ScrollUpButton></ScrollUpButton> */}
   
   </>
  )
}
