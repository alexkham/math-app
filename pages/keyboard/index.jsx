

import React from 'react'
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import Head from 'next/head'
import NewMultipleTypeWriter from '@/app/components/keyboards/NewMultipleTypeWriter'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import '../../pages/pages.css'

export async function getStaticProps() {
  
  const keyWords = [
    'mathematical keyboard',
    'math symbol keyboard',
    'Greek letter keyboard',
    'interactive math keyboard',
    'type math symbols',
    'mathematical notation tool',
    'subscript superscript keyboard',
    'math symbols online',
    'type Greek letters',
    'mathematical character keyboard',
    'free math keyboard',
    'type math online',
    'mathematical symbols tool',
    'special characters keyboard',
    'math typing tool'
  ]

  const sectionsContent = {
    obj1: {
      title: `Getting Started with the Mathematical Keyboard`,
      content: `Begin by selecting a category from the grid at the top. The **QWERTY Keyboard** provides standard alphanumeric keys plus numbers. Specialized categories like **Arithmetic Symbols**, **Greek Letters**, **Set Theory Symbols**, and others contain mathematical notation specific to those domains. Click any category button to load its keyboard layout in the left panel.

The mode indicator displays your current typing mode: Regular, Subscript, or Superscript. Click symbols to insert them into the text area on the right. Characters appear immediately where your cursor is positioned. You can also type directly into the text area using your physical keyboard.

Hover over any category button to see a tooltip describing what symbols it contains. Hover over mathematical symbols to see brief explanations of their meaning and usage. The interface updates in real-time as you interact with categories and modes.`,
      before: ``,
      after: ``,
      link: '',
    },
    // Has its own id, so the numbered anchors of the other sections do not move.
    howToType: {
      id: 'how-to-type-math-symbols',
      title: `How to Type Math Symbols on Your Keyboard`,
      content: ``,
      before: ``,
      after: ``,
      link: '',
    },
  obj2: {
  title: `Selecting Symbol Categories`,
  content: `Categories organize symbols by mathematical domain. Click any category button to load its keyboard layout. The active category appears highlighted with a blue background, and you can switch categories at any time without losing your typed content. Three categories sit right after the arithmetic one: **Fraction Symbols** (½, ⅓, ¾ and the other ready-made fractions), **Calculus Symbols** (∫, ∂, ∇, lim, the prime marks) and **Logic Symbols** (¬, ∧, ∨, ⇒, ∀, ∃).

**Mathematical Branch Symbols:**
- [Set Theory Symbols](!/math-symbols/set-theory) — ∈, ⊂, ∪, ∩, ∅ for working with sets
- [Trigonometry Symbols](!/math-symbols/trigonometry) — sin, cos, tan and angle notation
- [Combinatorics Symbols](!/math-symbols/combinatorics) — permutations, combinations, and counting notation
- [Probability Symbols](!/math-symbols/probability) — P(A), expected value, variance, and distribution notation
- [Logic and Binary Operators](!/math-symbols/math-logic) — ∧, ∨, ⊕, ¬ for logical expressions
- [Calculus and N-ary Operators](!/math-symbols/calculus) — ∑, ∫, ∏, limits and derivatives
- [Linear Algebra Symbols](!/math-symbols/linear-algebra) — ℝ, ℕ, ℤ and letter-like math symbols
- [Complex Number Symbols](!/math-symbols/complex-numbers) — imaginary unit, modulus, and complex plane notation

**General-Purpose Symbol Sets:**
- **Arithmetic Symbols** — basic operations: +, −, ×, ÷, =, √
- **Greek Letters** — lowercase (α, β, γ, θ, π) and uppercase (Δ, Σ, Ω) used across all fields
- **Relational Operators** — ≤, ≥, ≈, ≡ for comparisons and equivalences
- **Arrow Symbols** — →, ⇒, ↔, ⇔ for implications and mappings
- **Brackets** — parentheses, braces, floor/ceiling, and angle brackets
- **Geometry Symbols** — angles, parallel, perpendicular, and shape notation
- **Negation Symbols** — negated forms of common operators


Click a category to switch keyboards instantly. The active category appears highlighted with a blue background. You can switch categories at any time without losing your typed content.
`,
  before: ``,
  after: ``,
  link: '',
},
    obj3: {
      title: `Using Regular, Subscript, and Superscript Modes`,
      content: `Three mode buttons sit above the text area: Regular, Subscript, and Superscript. Click a mode button to activate it—the active mode shows a checkmark and blue background. The mode indicator at the top displays your current selection.

In **Regular mode**, all symbols insert at normal baseline height. This is the default mode for most mathematical notation. Switch to **Subscript mode** to type characters that appear below the baseline, like indices in $x_1$, $x_2$, or chemical formulas. Switch to **Superscript mode** for exponents and powers like $x^2$, $n^3$, or footnote markers.

The mode applies to all characters you click or type until you switch modes again. Common workflow: type a variable in Regular mode, switch to Superscript for the exponent, then return to Regular for the next term. This works with both symbol buttons and direct keyboard typing.

Numbers, letters, and many symbols have subscript and superscript variants. If a character lacks a subscript/superscript form, it inserts as regular text.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj4: {
      title: `Inserting Symbols by Clicking`,
      content: `Click any symbol button to insert that character into the text area. The symbol appears at your cursor position. If you've selected text, the symbol replaces the selection. Click multiple symbols in sequence to build expressions.

Special function keys appear as labeled buttons: **space** inserts a space character, **enter** creates a new line, **backspace** deletes the character before the cursor, **caps** toggles capitalization for letter keys (QWERTY only), **done** closes the keyboard without action.

Symbol buttons show visual feedback on hover—they scale slightly larger and change color. Function buttons (space, enter, backspace) use blue backgrounds to distinguish them from symbol keys. Each click focuses the text area automatically so typing continues smoothly.

When hovering over mathematical symbols, a tooltip may appear showing the symbol's name or meaning. This helps identify unfamiliar notation before inserting it.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj5: {
      title: `Typing in the Text Area`,
      content: `The large text area on the right accepts both clicked symbols and direct keyboard input. Click inside to focus it, then type normally using your physical keyboard. The text area supports standard text editing: select text by dragging, use arrow keys to move the cursor, hold Shift while arrowing to select, use Ctrl+A (Cmd+A on Mac) to select all. You can also type symbols without the mouse: hold **Alt** and press a letter. Alt + P types π, Alt + R types √, Alt + I types ∞, Alt + E types ∈. Press the same key again, with Alt still held, to switch to the next symbol of that key: Alt + P gives π, then Π, then ∏. The full list is under the text area, in **Keyboard shortcuts**.

Your current mode (Regular, Subscript, Superscript) affects characters typed from your keyboard just like clicked symbols. Type "x2" in Superscript mode and both characters become superscripted. Switch modes mid-typing to mix normal and superscript text.

The text area displays a monospace font for consistent character spacing, especially important when aligning subscripts and superscripts. The placeholder text "Click symbols to insert, or type directly..." disappears when you start typing.

Text wraps automatically at the right edge. Use Enter to create explicit line breaks for multi-line expressions or separate equations. The text area scrolls vertically when content exceeds visible height.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj6: {
      title: `Managing Your Content`,
      content: `Three action buttons sit below the text area. **Copy to Clipboard** copies all text area content to your system clipboard. **Save as .txt** downloads the same text as a plain text file named math-text.txt, so you can keep it or attach it to an email. After clicking, paste into any application using Ctrl+V (Cmd+V on Mac). The copied text includes all symbols and formatting from your session.

**Clear** erases all content from the text area instantly. Use this to start fresh without manually deleting text. There's no undo for Clear, so copy important content first if you want to save it.

Both buttons provide visual feedback on hover: they lift slightly and brighten their color. Copy uses a blue gradient, Clear uses red to signal destructive action. Click either button and the text area refocuses automatically for continued typing.

You can copy and clear as many times as needed during a session. Content persists while the page stays open but doesn't save between page refreshes—copy anything important before leaving.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj7: {
      title: `QWERTY Keyboard Layout`,
      content: `The **QWERTY Keyboard** category provides a familiar layout matching standard keyboards. Top row contains numbers 1-0 plus a two-column backspace button. Second row has letters Q-P. Third row starts with a two-column caps button, includes letters A-L, and ends with a two-column enter button. Fourth row has letters Z-M plus punctuation , . ?

Bottom row features a four-column space button and a done button. This layout works exactly like your physical keyboard but with clickable buttons. Use it for typing variables, words, or mixing letters with mathematical symbols from other categories.

Caps lock toggles between lowercase and uppercase for letter keys. When active, letters insert capitalized. Caps affects only letters, not numbers or punctuation. Click caps again to deactivate.

The QWERTY layout integrates with mode selection: type in Superscript mode and your letters become superscripted. Switch categories to access mathematical symbols, then return to QWERTY for more alphanumeric input.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj8: {
      title: `Working with Greek Letters`,
      content: `The **Greek Letters** category contains the full Greek alphabet in both lowercase and uppercase forms. Lowercase includes α (alpha), β (beta), γ (gamma), δ (delta), ε (epsilon), θ (theta), λ (lambda), μ (mu), π (pi), σ (sigma), φ (phi), ψ (psi), ω (omega), and more.

Uppercase variants include Δ (Delta), Σ (Sigma), Π (Pi), Ω (Omega), Φ (Phi), Ψ (Psi), Γ (Gamma), Λ (Lambda), and others. Greek letters appear frequently in mathematics, physics, and engineering for variables, constants, angles, and special functions.

Click any Greek letter to insert it into your text. Use Regular mode for standard-sized letters, Subscript for indices like $θ_1$, or Superscript for exponents. Combine Greek letters with other categories: type π from Greek Letters, switch to Arithmetic Symbols for ×, return to QWERTY for "r", then Arithmetic for "2" in superscript mode to build πr².

Greek letters integrate seamlessly with all keyboard modes and categories. Hover over unfamiliar symbols to see their names in tooltips.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj9: {
      title: `Related Mathematical Tools`,
      content: `[Math Symbols Reference](!/math-symbols) provides a comprehensive database of mathematical notation organized by category with LaTeX codes and explanations. Browse hundreds of symbols with their proper names and usage contexts.

**Mathematical Notation Guide** explains how to properly format expressions, use spacing conventions, and follow standard typesetting rules. Essential for creating professional-looking mathematical documents.

**[LaTeX Math Mode](!/latex)** documentation shows how to convert keyboard-generated text into proper LaTeX notation. Many symbols insert as Unicode that can be copied into LaTeX documents or converted using reference tables.

**[Equation Editors](!/latex/editor)** like the **Formula Builder Tool** offer WYSIWYG interfaces for complex equations. Combine with this keyboard for quick symbol insertion into longer expressions.

**Symbol Search Tools** let you find unfamiliar notation by description or appearance. Useful when you recognize a symbol but don't know its category or name.`,
      before: ``,
      after: ``,
      link: '',
    },
    obj10: {
      title: `Keyboard Features and Interface Elements`,
      content: `The interface divides into three main sections. The **category selector** at the top displays all available keyboards as clickable buttons plus a mode indicator showing current typing mode. Categories organize into a responsive grid that adjusts to screen width.

The **keyboard panel** on the left shows the active category's symbols as clickable buttons. Symbol keys appear in white with subtle borders, while function keys (space, enter, backspace) use blue backgrounds. The panel scrolls vertically if categories contain many symbols.

The **text area panel** on the right includes mode buttons, the main typing area, and action buttons. Mode buttons let you switch between Regular, Subscript, and Superscript. The text area accepts both clicks and keyboard input. Copy and Clear buttons sit at the bottom.

Hover effects provide feedback: buttons scale up and change color when your mouse moves over them. Tooltips appear above symbols showing names or descriptions. The active category highlights in blue, and the active mode shows a checkmark.

The interface maintains consistent spacing and alignment across all categories. Button sizes standardize for reliable clicking on both desktop and touch devices.`,
      before: ``,
      after: ``,
      link: '',
    },
  }

  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Interactive Mathematical Keyboard",
      "description": "Type mathematical symbols, Greek letters, and special characters with specialized keyboard layouts and subscript/superscript modes. Free online tool for students and educators.",
      "url": "https://www.learnmathclass.com/keyboard",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Multiple specialized keyboard layouts for different mathematical domains",
        "QWERTY keyboard plus 17 symbol category keyboards",
        "Regular, subscript, and superscript typing modes",
        "Real-time symbol insertion with hover tooltips",
        "Direct keyboard typing support with mode awareness",
        "Copy to clipboard functionality",
        "Save the text as a .txt file",
        "Categories include arithmetic, Greek letters, set theory, logic, calculus, and more"
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "Middle School, High School, College",
      "keywords": keyWords.join(", ")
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
          "name": "Mathematical Keyboard",
          "item": "https://www.learnmathclass.com/keyboard"
        }
      ]
    },
  }

  // Outbound links rendered inside the keyboard tool itself. Built here (not
  // in the component) so they are part of the prerendered HTML: the `main`
  // sentence renders unconditionally; `categories` drives the contextual
  // reference line under the keyboard title, `generic` is its fallback.
  const toolLinks = {
    main: {
      mathSymbols: { href: '/math-symbols', label: 'math symbols reference' },
      latexEditor: { href: '/latex/editor', label: 'LaTeX editor' },
      latex: { href: '/latex', label: 'LaTeX format guide' },
    },
    categories: {
      set_theory_symbols: { href: '/math-symbols/set-theory', label: 'set theory symbols reference' },
      trigonometry_symbols: { href: '/math-symbols/trigonometry', label: 'trigonometry symbols reference' },
      combinatorics_symbols: { href: '/math-symbols/combinatorics', label: 'combinatorics symbols reference' },
      probability_symbols: { href: '/math-symbols/probability', label: 'probability symbols reference' },
      basic_binary_operators: { href: '/math-symbols/math-logic', label: 'logic and binary operators reference' },
      advanced_binary_operators: { href: '/math-symbols/math-logic', label: 'logic and binary operators reference' },
      basic_n_ary_operators: { href: '/math-symbols/calculus', label: 'calculus and n-ary operators reference' },
      math_letter_like_symbols: { href: '/math-symbols/linear-algebra', label: 'linear algebra symbols reference' },
    },
    generic: { href: '/math-symbols', label: 'math symbols reference' },
  }

  const introContent = {
    id: "intro",
    title: "Interactive Mathematical Keyboard",
    content: `This mathematical keyboard provides instant access to hundreds of specialized symbols organized by mathematical domain. Select from 18 different keyboard layouts including standard QWERTY, Greek letters, arithmetic operators, set theory notation, calculus symbols, logic operators, and more. Each category contains symbols specific to its field, letting you quickly find and insert the notation you need.

Three typing modes—Regular, Subscript, and Superscript—work across all keyboards. Switch modes to create properly formatted mathematical expressions with indices, exponents, and standard baseline text. Click symbols to insert them, or type directly using your physical keyboard while the active mode controls formatting.

The interface combines click-based symbol insertion with direct keyboard typing. Hover over symbols for explanatory tooltips. Copy your completed text to the clipboard for use in documents, emails, or other applications. The tool requires no installation and works in any modern web browser.`
  }

  return {
    props: {
      sectionsContent,
      introContent,
      schemas,
      toolLinks,
      seoData: {
        title: "Math Keyboard Online – Type & Copy Math Symbols | Learn Math Class",
        description: "Free online math keyboard. Type and copy math symbols, Greek letters, fractions, subscripts and superscripts. 18 symbol keyboards, no install, works in any browser.",
        keywords: keyWords.join(", "),
        url: "/keyboard",
        name: "Interactive Mathematical Keyboard"
      }
    }
  }
}

// Tables for the section "How to Type Math Symbols on Your Keyboard".
const typingTables = {
  windows: [['×', 'Alt + 0215'], ['÷', 'Alt + 0247'], ['±', 'Alt + 0177'], ['°', 'Alt + 0176']],
  mac: [['π', 'Option + P'], ['√', 'Option + V'], ['≠', 'Option + ='], ['±', 'Option + Shift + ='], ['÷', 'Option + /'], ['≤', 'Option + ,'], ['≥', 'Option + .'], ['∞', 'Option + 5']],
  word: [['≤', '2264'], ['≥', '2265'], ['≠', '2260'], ['√', '221A'], ['∞', '221E'], ['π', '03C0']],
}

const typingCellStyle = { border: '1px solid #cbd5e1', padding: '6px 14px', textAlign: 'left' }

function TypingTable({ head, rows }) {
  return (
    <table style={{ borderCollapse: 'collapse', margin: '10px 0 22px', fontSize: '16px' }}>
      <thead>
        <tr>
          <th style={{ ...typingCellStyle, backgroundColor: '#f1f5f9' }}>Symbol</th>
          <th style={{ ...typingCellStyle, backgroundColor: '#f1f5f9' }}>{head}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([symbol, keys]) => (
          <tr key={symbol}>
            <td style={{ ...typingCellStyle, fontSize: '18px' }}>{symbol}</td>
            <td style={typingCellStyle}>{keys}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function HowToTypeSymbols() {
  return (
    <div>
      <p>The fastest way is to click the symbol above and copy it. You can also type common symbols directly.</p>
      <p><strong>Windows.</strong> Hold Alt and type the code on the number pad, then release Alt.</p>
      <TypingTable head='Code' rows={typingTables.windows} />
      <p><strong>Mac (US keyboard layout).</strong></p>
      <TypingTable head='Keys' rows={typingTables.mac} />
      <p><strong>Microsoft Word on Windows.</strong> Type the code, then press Alt + X.</p>
      <TypingTable head='Code' rows={typingTables.word} />
      <p>For a full equation in Word, press Alt + =.</p>
    </div>
  )
}

export default function KeyboardPage({ seoData, sectionsContent, introContent, schemas, toolLinks }) {
  
  let sectionNumber = 0
  const genericSections = Object.keys(sectionsContent).map((key) => {
    const section = sectionsContent[key]
    return {
      id: section.id || `${++sectionNumber}`,
      title: section.title,
      link: section.link,
      content: key === 'howToType' ? [<HowToTypeSymbols key='how-to-type' />] : [section.content]
    }
  })

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta charSet="utf-8" />
        <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
        
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
        <meta property="og:site_name" content="Learn Math Class" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        
        <meta name="robots" content="index, follow" />
        
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }}
        />
        
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
        />
        
      </Head>

      <br/>
      <br/>
      
      
      <OperaSidebar 
        side='right'
        topOffset='55px' 
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      /> 
      
      <Breadcrumb/>
      
     
      
      
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Math Keyboard</h1>
       <div style={{transform:'scale(0.95)',margin:'auto',width:'80%'}}>
        <MobileFit>
        <NewMultipleTypeWriter toolLinks={toolLinks}/>
        </MobileFit>
      </div>
      <br/>
      
      <SectionTableOfContents sections={genericSections}/>
      
      <br/>
      <br/>
      
      {/* <IntroSection 
        id={introContent.id}
        title={introContent.title}
        content={introContent.content}
        backgroundColor='#f9fafb'
        textColor="#06357a"
      /> */}
      
      <br/>
      <br/>
      
     
      
      <br/>
      <br/>
      
      <Sections sections={genericSections}/>
      
      <br/>
      <br/>
      <br/>
    </>
  )
}