
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Head from 'next/head'
import FormulasTOC from '@/app/components/examples/FormulaTOC'
import '../../../pages/pages.css'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">(a + b)&#178; = a&#178; + 2ab + b&#178;</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">x = (&#8722;b &#177; &#8730;&#916;)/2a</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">log(xy) = log x + log y</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">a&#7504;a&#8319; = a&#7504;&#8314;&#8319;</text></svg>`,
}

export async function getStaticProps() {
  const { default: algebraFormulasList } = await import('@/app/api/db/formulas/algebra/algebraFormulas')

  const keyWords = [
    'algebra formulas',
    'algebra formulas list',
    'algebraic identities',
    'quadratic formula',
    'exponent rules',
    'logarithm rules',
    'factoring formulas',
    'difference of squares formula',
    'binomial theorem',
    'radical rules',
    'polynomial theorems',
    'completing the square',
    'algebra formula reference',
    'algebra equations and identities'
  ]

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Algebra Formulas and Identities",
      "description": "Complete reference of algebra formulas with derivations and examples. Covers equations, logarithms, exponents, radicals, factoring, and polynomial theorems.",
      "url": "https://www.learnmathclass.com/algebra/formulas",
      "inLanguage": "en-US",
      "learningResourceType": "Reference",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Algebra Formulas"
      },
      "teaches": [
        "Quadratic formula, discriminant, and completing the square",
        "Logarithm rules: product, quotient, power, and change of base",
        "Exponent rules: product, quotient, power, zero, and negative",
        "Factoring identities: squares, cubes, and general powers",
        "Radical rules: product, quotient, power, and nested radicals",
        "Polynomial theorems: remainder, factor, rational root, Vieta's, and binomial"
      ],
      "keywords": keyWords.join(", "),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString()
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
          "name": "Algebra Formulas",
          "item": "https://www.learnmathclass.com/algebra/formulas"
        }
      ]
    },
  }

  return {
    props: {
      algebraFormulasList,
      schemas,
      seoData: {
        title: "Algebra Formulas & Identities | Learn Math Class",
        description: "Complete reference of algebra formulas with derivations and examples. Covers equations, logarithms, exponents, radicals, factoring, and polynomial theorems.",
        hubDescription: "Formulas are the working tools of algebra -- each one encodes a pattern that appears across hundreds of problems. This reference collects every major formula with its conditions, derivations, and connections to related results, so you can find the right identity quickly and understand why it works. Use it while solving homework, preparing for exams, or building fluency with algebraic manipulation. Formulas are organized into six searchable categories: [Equations](!/algebra/formulas#category_equations) (quadratic formula, discriminant, completing the square, square root property, absolute value equations and inequalities), [Logarithm Rules](!/algebra/formulas#category_logarithm_rules) (product rule, quotient rule, power rule, change of base, log of base, log of one, inverse cancellation properties), [Identities & Factoring](!/algebra/formulas#category_identities_&_factoring) (difference of squares, squares and cubes of sums and differences, sum and difference of cubes, trinomial factoring, general power factorizations), [Exponent Rules](!/algebra/formulas#category_exponent_rules) (product rule, quotient rule, power of a power, power of a product, power of a quotient, zero and negative exponents), [Radical Rules](!/algebra/formulas#category_radical_rules) (radical-to-exponent conversion, product rule, quotient rule, power rule, nested radicals, even and odd root identities), and [Polynomial Theorems](!/algebra/formulas#category_polynomial_theorems) (remainder theorem, factor theorem, rational root theorem, Vieta's formulas, binomial theorem, binomial coefficient, Pascal's rule). Each entry includes step-by-step derivations where applicable and links to the lesson page where the formula is developed in full.",
        keywords: keyWords.join(", "),
        url: "/algebra/formulas",
        name: "Algebra Formulas and Identities"
      }
    }
  }
}

export default function AlgebraFormulasPage({
  algebraFormulasList,
  schemas,
  seoData
}) {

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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
        />

      </Head>
      {/* <GenericNavbar/> */}
      <br />
      <br />
      <br />
      <br />
      <OperaSidebar
        side='right'
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb />
      <main>
        <h1 className='title' style={{marginTop:'0px', marginBottom:'10px'}}>
          Algebra Formulas
        </h1>
        <FormulasTOC data={algebraFormulasList} />
        <br />
      </main>
    </>
  )
}