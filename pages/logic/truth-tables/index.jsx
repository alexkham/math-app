

import Head from 'next/head';
import LogicCalculator from '@/app/components/logic-calculator/LogicCalculator';
import styles from './TruthTablesPage.module.css';
import ReactMarkdown from 'react-markdown';
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar';
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb';
import VerticalButtonGroup from '@/app/components/vertical-buttons/VerticalButtonGroup'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Generate the truth table of any logical expression with the interactive calculator. Four focused pages cover implications, biconditionals, tautologies and contradictions, each with its key patterns, so you can check equivalences and the validity of arguments row by row.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="62" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><rect x="10.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="20.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">p</text><rect x="30.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="40.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">q</text><rect x="50.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="60.0" y="14" font-family="Georgia,serif" font-size="5.6" fill="#ffffff" text-anchor="middle" font-weight="700">p&#8743;q</text><rect x="10.0" y="17.0" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="17.0" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="17.0" width="20.0" height="12.8" fill="#E9F3DD" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-weight="700">T</text><rect x="10.0" y="29.8" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="29.8" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="29.8" width="20.0" height="12.8" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><rect x="10.0" y="42.5" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="42.5" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="42.5" width="20.0" height="12.8" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><rect x="10.0" y="55.2" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="55.2" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="55.2" width="20.0" height="12.8" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">truth table generator</text></svg>`,
}



export const getStaticProps = async () => {
  const operatorDescriptions = await import('@/app/components/logic-calculator/operatorDescriptions');
  
  const keyWords = ['truth table', 'logic calculator', 'Boolean algebra', 'propositional logic', 'logical operators', 'AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR'];

const menuItems = [
  {
    title: "Implications",
    link: "/logic/truth-tables/implications"
  },
  {
    title: "Biconditionals",
    link: "/logic/truth-tables/biconditionals"
  },
  {
    title: "Tautologies",
    link: "/logic/truth-tables/tautologies"
  },
  {
    title: "Contradictions",
    link: "/logic/truth-tables/contradictions"
  },
]


  return {
    props: {
      seoData: {
        title: "Dynamic Truth Table Generator | Logic Calculator | Learn Math Class",
        description: "Generate dynamic truth tables for logical expressions with our interactive Logic Calculator. Learn about logical operators, Boolean algebra, and propositional logic.",
        keywords: keyWords.join(", "),
        url: "/logic/truth-tables",
        name: "Dynamic Truth Table Generator"
      },
      operatorDescriptions: operatorDescriptions.default,
      keyWords,
      menuItems,
    },
  };
};




const TruthTablesPage = ({ operatorDescriptions,menuItems }) => {
  return (
    <>
     
       <Head>
        <title>Dynamic Truth Table Generator | Logic Calculator | LearnMathClass</title>
        <meta name="description" content="Generate dynamic truth tables for logical expressions with our interactive Logic Calculator. Learn about logical operators, Boolean algebra, and propositional logic." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="keywords" content="truth table, logic calculator, Boolean algebra, propositional logic, logical operators, AND, OR, NOT, XOR, NAND, NOR" />
        <meta name="author" content="LearnMathClass" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.learnmathclass.com/logic/truth-tables" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.learnmathclass.com/logic/truth-tables" />
        <meta property="og:title" content="Dynamic Truth Table Generator | Logic Calculator" />
        <meta property="og:description" content="Generate dynamic truth tables for logical expressions. Learn about logical operators and Boolean algebra with our interactive tool." />
        <meta property="og:image" content="https://learnmathclass.com/images/truth-table-generator.jpg" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://learnmathclass.com/logic/truth-tables" />
        <meta name="twitter:title" content="Dynamic Truth Table Generator | Logic Calculator" />
        <meta name="twitter:description" content="Generate dynamic truth tables for logical expressions. Learn about logical operators and Boolean algebra with our interactive tool." />
        <meta name="twitter:image" content="https://learnmathclass.com/images/truth-table-generator.jpg" />
      </Head>
     {/* <GenericNavbar/> */}
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <OperaSidebar 
      side='right'
      topOffset='55px' 
      sidebarWidth='45px'
      panelWidth='200px'
      
      iconColor='white'
      panelBackgroundColor='#f2f2f2'/> 
      <Breadcrumb/>
      <main className={styles.main}>
        <h1 className={styles.title}>Dynamic Truth Table Generator</h1>
        {/* <div style={{transform:'scale(0.9)'}}>
        <LogicCalculator />
        </div> */}
        <div style={{display: 'grid', gridTemplateColumns: '200px 1fr', gap: '20px', alignItems: 'start', paddingTop: '30px',width:'100%'}}>
          <div style={{marginTop: '-40px'}}>
            <h2>Explore by Category</h2>
            <VerticalButtonGroup items={menuItems} width="200px"/>
          </div>
          <LogicCalculator />
        </div>
        <div id="operator-explanations" className={styles.explanations}>
          {Object.entries(operatorDescriptions).map(([symbol, data]) => (
            <>
            <br id={symbol}></br>
            <section key={symbol}  className={styles.explanation}>
              <h2 className={styles.operatorTitle}>{symbol} Operator ({data.name})</h2>
              <div className={styles.markdownContent}>
                <ReactMarkdown>{data.description}</ReactMarkdown>
              </div>
              {data.links && data.links.length > 0 && (
                <a href={data.links[0]} target="_blank" rel="noopener noreferrer" className={styles.readMore}>
                  Read More
                </a>
              )}
              <br></br>
              {/* {<a href={'/logic/truth-tables'}  className={styles.readMore}>Check Truth Tables for Basic Logical Operators</a>} */}
              <br></br>
              <a href="#top" className={styles.backToTop}>Back to Top</a>
            </section>
            </>
          ))}
        </div>
        
      </main>
      {/* <ScrollUpButton /> */}
    </>
  );
};

export default TruthTablesPage;