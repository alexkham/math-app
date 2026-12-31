import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import React from 'react'
import '../../pages.css'
import FractionCircleApp from '@/app/components/fractions/FractionCircle'
import Head from 'next/head'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import fractionCircleDiagrams from '@/app/components/fractions/fractionCircleDiagrams'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'

// Archive: the first version of getStaticProps, kept commented as before.
// export async function getStaticProps(){
// const explanationContent = `
// # Understanding Fractions

// ## What You're Seeing
// The [circle](!/combinatorics) shows parts of a whole. Blue sections represent the numerator, total sections represent the denominator.

// ## Fraction in Math
// A fraction shows part of something whole:
// Top number = parts you have
// Bottom number = total equal parts

// ## Decimal and Percentage Forms
// Fractions can be written as decimals or percentages by dividing top by bottom.

// ## Equivalent Fractions
// Different fractions can represent the same amount. Multiply or divide both numbers by the same amount.

// ## Converting Fractions to Decimals
// Divide the top number by the bottom number.
// `;
//    return {
//       props:{
//          explanationContent,
        
//        }
//     }
//    }

// Rebuilt 2026-12-27 to the arithmetic visual-tools standard:
// how-to block (each instruction links to its usage section), state-aware
// explanation panel fed through `explanations`, frozen-state units from
// fractionCircleDiagrams.js (Line 1), three ToolDemoPlayer demos, in-text links
// to the fraction lessons (Line 2), related tools from the registry (Line 3), FAQ.

export async function getStaticProps(){

  const keyWords = ['fraction visualizer','visual fractions','fraction circles','fraction circle tool',
    'fraction in math','fractions','fraction to decimal','fraction to percentage','equivalent fractions',
    'simplest form','improper fractions','mixed numbers','unit fractions','comparing fractions'];

  const seoData = {
    title: "Fraction Visualizer: Interactive Fraction Circles | Learn Math Class",
    description: "See any fraction as a circle. Enter a numerator and denominator to get the picture, the simplest form, the decimal and the percentage. Free, no signup.",
    keywords: keyWords.join(", "),
    url: "/visual-tools/fractions-visualizer",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="31" r="25" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><path d="M 40 31 L 40 6 A 25 25 0 0 1 65 31 Z" fill="#85B7EB" stroke="#185FA5" stroke-width="1"/><path d="M 40 31 L 65 31 A 25 25 0 0 1 40 56 Z" fill="#85B7EB" stroke="#185FA5" stroke-width="1"/><path d="M 40 31 L 40 56 A 25 25 0 0 1 15 31 Z" fill="#85B7EB" stroke="#185FA5" stroke-width="1"/><text x="40" y="72" font-family="Georgia,serif" font-size="10" fill="#FAC775" text-anchor="middle" font-style="italic">3/4 = 0.75</text></svg>`
  };

  const sectionsContent = {

    obj1: {
      title: `How to Use the Fraction Visualizer`,
      content: `The tool has three parts. On the left, the **Input Values Here** box holds a Numerator field, a Denominator field and seven ready fractions. Under it, the circle shows the fraction, and the results table gives the same fraction as a reduced fraction, a decimal and a percentage. On the right, the explanation panel describes what is on screen and gives the numbers again with links to the sections of this page.

Everything updates while you type. There is no button to press: change a number and the circle, the table and the panel follow at once. The tool opens on $\\frac{3}{4}$: a circle cut into four equal parts with three of them shaded blue.

A good first round takes a minute. Press **1/2** and look at the half-shaded circle. Press **1/5** and see how much smaller one part becomes. Then type your own fraction, for example 5 over 8, and check that five of the eight parts are blue. Finally type a numerator bigger than the denominator, such as 7 over 4, and watch the tool draw a full circle plus a part.

The [fraction](!/arithmetic/fractions#1) the tool shows is always one amount: the shaded area of one whole circle, or of more than one whole when the fraction is bigger than 1. The sections below go through each control, then through each kind of fraction the tool can show.`,
      link: '',
    },

    obj2: {
      title: `Entering a Numerator and a Denominator`,
      content: `Type whole numbers into the two fields. The **Numerator** is the top number: how many parts are taken. The **Denominator** is the bottom number: into how many equal parts one whole is cut. The lesson on [numerator and denominator](!/arithmetic/fractions#2) explains the two roles in detail.

The tool accepts any whole number from 0 up in the Numerator field and from 1 up in the Denominator field. Large values work, but past a few dozen parts the labels get small; see [large denominators](!#large-denominators).

Two inputs are refused, and a red message appears above the fields:
- **A denominator of 0.** The message reads "Denominator cannot be zero". A whole cannot be cut into zero parts, so $\\frac{5}{0}$ has no value.
- **A number that is not whole**, such as 2.5. The message reads "Both numerator and denominator must be integers". A fraction of a part is not a count of parts.

While the message shows, the circle and the table keep the last valid fraction, so the picture never shows a wrong value. Fix the field and the message disappears.

Clearing a field also leaves the last picture in place. This lets you replace a number by deleting it and typing a new one without the circle flickering through empty states.`,
      link: '',
    },

    obj3: {
      title: `The Ready-Fraction Buttons`,
      content: `Under the fields sit seven blue buttons: **1/2, 1/3, 2/3, 1/4, 3/4, 1/5** and **3/5**. Each one fills both fields at once and redraws the circle. They are the fractions students meet first and use most, so they make quick reference points.

Use them in pairs to see a pattern:
- **1/2, 1/3, 1/4, 1/5** are [unit fractions](!#unit-fractions). Pressed in order, one shaded part gets smaller each time, because the whole is cut into more parts.
- **1/3 and 2/3** share a denominator. The parts are the same size, and 2/3 simply shades one more of them.
- **1/4 and 3/4** together fill the circle: $\\frac{1}{4} + \\frac{3}{4} = 1$.
- **2/3 and 3/5** are close in size; the section on [comparing two fractions](!#comparing-fractions) uses them.

After pressing a button you can still edit either field. Typing 6 over the 3 of 3/4, for example, turns it into 6/4 at once.

The same seven fractions, with their decimals and percentages, are listed in the table of [common fractions](!#common-fractions) at the end of this page.`,
      link: '',
    },

    obj4: {
      title: `Reading the Fraction Circle`,
      content: `The circle is one whole. Thin lines from the center cut it into equal parts, as many as the denominator, and each part is numbered around the edge. The shaded parts are the numerator. Shading starts at the top, at 12 o'clock, and goes clockwise.`,
      after: `So $\\frac{3}{4}$ reads as "three of four equal parts". The equal size of the parts is what makes the picture a fraction: three slices of a badly cut pie are not three quarters. The circle is the "pie model" described in [visualizing fractions](!/arithmetic/fractions#7).

The shaded area is the value. Two pictures with the same shaded area show the same amount, even if they are cut differently. A bigger shaded area always means a bigger fraction.

The tool always draws the fraction in its simplest form. If you enter 6/8, it divides both numbers by 2 and draws 3/4, so the picture has four parts, not eight. The section on [equivalent fractions](!#equivalent-fractions-and-simplest-form) explains why this is the same amount.

When the fraction is 1 or more, the drawing changes: a shaded circle stands for each whole, labelled "1 full circle" or "2 full circles", and a second circle shows what is left. See [improper fractions](!#improper-fractions-and-mixed-numbers) and [fractions equal to whole numbers](!#fractions-equal-to-whole-numbers).`,
      link: '',
    },

    obj5: {
      title: `Reading the Results Table`,
      content: `The table under the circle has one row and four columns.

- **Input Fraction** is exactly what you typed, for example 6/8.
- **Normalized** is the same fraction in simplest form: both numbers divided by their [greatest common divisor](!/arithmetic/divisibility/gcd#1). For 6/8 the GCD is 2, so it shows 3/4. When the fraction is already in simplest form, the two columns match.
- **Decimal** is the numerator divided by the denominator, rounded to three decimal places. 3/4 gives 0.750 and 1/3 gives 0.333.
- **Percentage** is the decimal times 100, rounded to two decimal places. 3/4 gives 75.00% and 1/3 gives 33.33%.

The rounding matters for fractions like 1/3 and 2/3, whose decimals never end: 0.333 is a shortened form of 0.333…, not the exact value. Fractions whose denominator, in simplest form, has only the factors 2 and 5 (halves, quarters, fifths, tenths) give decimals that end, and the table shows them exactly.

A fraction bigger than 1 gives a decimal bigger than 1 and a percentage over 100%: 7/4 is 1.750 and 175.00%. A whole number such as 8/4 normalizes to 2/1.

The section on [decimals and percentages](!#fraction-to-decimal-and-percentage) shows how to do both conversions by hand.`,
      link: '',
    },

    obj6: {
      title: `The Explanation Panel`,
      content: `The panel on the right is written for the fraction on screen and changes as you type. It has three parts.

**What you see** describes the picture in words: how many equal parts, how many are shaded, and whether there are full circles. When you enter a fraction that is not in simplest form, it also says by which number the tool divided both numerator and denominator.

**The numbers** lists the simplest form, the decimal, the percentage, the [mixed number](!#improper-fractions-and-mixed-numbers) when the fraction is bigger than 1, and three equivalent fractions made by multiplying top and bottom by 2, 3 and 4. Each label is a link to the section of this page that explains it.

**About this case** names the kind of fraction you entered and says what is special about it: a proper fraction, a [unit fraction](!#unit-fractions), an improper fraction, a whole number, a [zero numerator](!#a-numerator-of-zero), a fraction that is not in simplest form, or a [large denominator](!#large-denominators). Each note ends with links to the section that covers that case in full and to the usage section behind it.

Use the panel as a check. Before you look at it, say what you expect: "5/8 is a bit more than half, 0.625, 62.5%". Then compare.`,
      link: '',
    },

    obj7: {
      title: `Unit Fractions: One Shaded Part`,
      content: `A [unit fraction](!/arithmetic/fractions#5) has a numerator of 1: $\\frac{1}{2}$, $\\frac{1}{3}$, $\\frac{1}{4}$ and so on. In the tool it is a circle with exactly one shaded part.`,
      after: `Unit fractions are the building blocks of all other fractions. $\\frac{3}{4}$ is three copies of $\\frac{1}{4}$, and $\\frac{5}{8}$ is five copies of $\\frac{1}{8}$. Press 1/4 and then 3/4: the part size stays the same and only the count changes.

The bigger the denominator, the smaller the unit fraction. $\\frac{1}{5}$ is less than $\\frac{1}{3}$, because the whole is shared among more parts. Press 1/2, 1/3, 1/4 and 1/5 in a row and the single blue part shrinks each time. This is the reason "bigger denominator, smaller fraction" holds whenever the numerators are equal.

A fraction such as 2/8 also reaches this state: it reduces to 1/4, so the tool draws one shaded part out of four.`,
      link: '',
    },

    obj8: {
      title: `Equivalent Fractions and Simplest Form`,
      content: `[Equivalent fractions](!/arithmetic/fractions/equivalent#1) are different names for the same amount: $\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8}$. Multiplying or dividing the numerator and the denominator by the same number never changes the value.

The tool shows this directly. Enter 1/2, then 2/4, then 4/8: the circle does not change at all. Each time the tool divides both numbers by their greatest common divisor and draws the result, so all three give the same half-shaded circle, and the **Normalized** column shows 1/2 every time.`,
      after: `This frozen picture is 6/8. The greatest common divisor of 6 and 8 is 2, so the tool draws $\\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$: the same circle as for 3/4, with the input still shown as 6/8 in the table.

The reduced fraction is called the [simplest form](!/arithmetic/fractions/equivalent#4): the numerator and the denominator have no common factor except 1. To find it by hand, divide both by their GCD in one step, or divide by any common factor, such as 2, 3 or 5, and repeat until none is left. The lesson on [simplifying fractions](!/arithmetic/fractions/equivalent#3) works through examples.

To check that two fractions are equivalent without a picture, cross-multiply: $\\frac{a}{b} = \\frac{c}{d}$ exactly when $a \\times d = b \\times c$. For 6/8 and 3/4: $6 \\times 4 = 24$ and $8 \\times 3 = 24$.

The panel also lists three larger equivalent fractions, made by multiplying top and bottom by 2, 3 and 4. They are useful for finding a common denominator before adding or comparing fractions.`,
      link: '',
    },

    obj9: {
      title: `Improper Fractions and Mixed Numbers`,
      content: `An [improper fraction](!/arithmetic/fractions#4) has a numerator bigger than its denominator, such as $\\frac{7}{4}$. It is more than one whole. The tool draws it as a shaded circle labelled "1 full circle", a plus sign, and a second circle for the part that is left.`,
      after: `$\\frac{7}{4}$ is seven quarters. Four of them make one whole, and three quarters are left: $\\frac{7}{4} = 1\\frac{3}{4}$. The form $1\\frac{3}{4}$ is a [mixed number](!/arithmetic/fractions/mixed-numbers#1): a whole number and a proper fraction written together.

The tool finds both parts by division with remainder. Divide the numerator by the denominator: $7 \\div 4 = 1$ remainder $3$. The quotient, 1, is the number of full circles. The remainder, 3, is the number of shaded parts in the last circle, which keeps the denominator 4. The lesson on [converting improper fractions to mixed numbers](!/arithmetic/fractions/mixed-numbers#3) gives the general method.

One shaded circle stands for all the wholes. For 9/4 the label reads "2 full circles" over a single circle, followed by a circle with one quarter shaded: $\\frac{9}{4} = 2\\frac{1}{4}$.

The table agrees: 7/4 is 1.750 and 175.00%. Any value above 1 gives a percentage above 100%. The panel adds the mixed number as its own row.`,
      link: '',
    },

    obj10: {
      title: `Fractions Equal to Whole Numbers`,
      content: `When the denominator divides the numerator exactly, the fraction is a whole number: $\\frac{4}{4} = 1$, $\\frac{8}{4} = 2$, $\\frac{12}{3} = 4$. There is no part left over, so the tool draws only the shaded circle with its label.`,
      after: `For 8/4 the label reads "2 full circles" and no second circle appears. The **Normalized** column shows 2/1: dividing 8 and 4 by their GCD, 4, gives 2 over 1, and any number over 1 is that number. The decimal is 2.000 and the percentage 200.00%.

This case shows that every whole number can be written as a fraction, and in many ways: $2 = \\frac{2}{1} = \\frac{4}{2} = \\frac{8}{4}$. That is how whole numbers enter fraction arithmetic, for example when [multiplying a fraction by a whole number](!/arithmetic/fractions/multiplying#2): write the whole number over 1.

The smallest case is a fraction with equal numerator and denominator, such as 4/4 or 5/5. It equals 1: every part of the circle is taken, and the tool shows "1 full circle".`,
      link: '',
    },

    obj11: {
      title: `A Numerator of Zero`,
      content: `A numerator of 0 means no parts are taken, so the fraction is 0, whatever the denominator. The tool draws no circle at all.`,
      after: `The table still fills in: 0/5 normalizes to 0/1, with decimal 0.000 and percentage 0.00%. The greatest common divisor of 0 and 5 is 5, and dividing both by 5 gives 0 over 1.

Zero on top is allowed; zero on the bottom is not. $\\frac{0}{5} = 0$, because zero parts of a whole is nothing. $\\frac{5}{0}$ has no value, because a whole cannot be cut into zero parts. The tool reflects the difference: it accepts 0 as a numerator and shows a red error for 0 as a denominator, as described in [entering a fraction](!#entering-a-fraction).`,
      link: '',
    },

    obj12: {
      title: `Large Denominators`,
      content: `The tool picks the size of the circle from the denominator in simplest form: up to 25 parts it draws a 200-pixel circle, up to 50 parts 300 pixels, up to 100 parts 400 pixels, and beyond that 500 pixels. The part numbers also get smaller, from 12 to 10, 8 and 6 points.`,
      after: `This frozen picture is 7/30. Thirty parts need a larger circle, and the shaded wedge, seven thin slices at the top, is a little less than a quarter of the circle: 0.233, or 23.33%.

Large denominators show how fine a fraction can be. They also show why simplest form helps: 25/100 is drawn with 4 parts, because it reduces to 1/4, while 7/30 cannot be reduced and needs all 30.

For a quick estimate, compare the shaded wedge with the [benchmark fractions](!/arithmetic/fractions/comparing#5) 1/4, 1/2 and 3/4. Past about 100 parts the labels become hard to read and the table is the better guide.`,
      link: '',
    },

    obj13: {
      title: `Comparing Two Fractions`,
      content: `To compare two fractions with the tool, enter one, note the shaded area, then enter the other. The larger shaded area is the larger fraction.`,
      after: `Here 2/3 is drawn above 3/5. The blue area of 2/3 is larger, so $\\frac{3}{5} < \\frac{2}{3}$. The decimals agree: 0.600 is less than 0.667.

Two shortcuts work without a picture:
- **Same denominator:** compare the numerators. $\\frac{3}{8} < \\frac{5}{8}$, because the parts are the same size and 3 is fewer than 5. See [comparing fractions with the same denominator](!/arithmetic/fractions/comparing#1).
- **Same numerator:** the smaller denominator wins. $\\frac{3}{4} > \\frac{3}{7}$, because quarters are bigger parts than sevenths. See [comparing fractions with the same numerator](!/arithmetic/fractions/comparing#2).

For other pairs, rewrite both with a common denominator, or compare their decimals. For 2/3 and 3/5 the common denominator 15 gives $\\frac{10}{15}$ and $\\frac{9}{15}$, so 2/3 is larger by one fifteenth. The lesson on [comparing fractions](!/arithmetic/fractions/comparing#3) covers the common denominator method.`,
      link: '',
    },

    obj14: {
      title: `From Fraction to Decimal and Percentage`,
      content: `A fraction is a division: $\\frac{a}{b} = a \\div b$. Divide the numerator by the denominator to get the decimal. Multiply the decimal by 100 to get the percentage.

For 3/4: $3 \\div 4 = 0.75$, and $0.75 \\times 100 = 75\\%$.

For 5/8: $5 \\div 8 = 0.625$, and $0.625 \\times 100 = 62.5\\%$.

Some decimals end and some repeat. A fraction in simplest form gives an ending decimal exactly when its denominator has no prime factors other than 2 and 5. So 3/4, 5/8 and 7/20 end, while 1/3 = 0.333… and 5/6 = 0.8333… repeat forever. The tool's table rounds to three decimal places and the percentage to two, which is why 1/3 shows as 0.333 and 33.33%.

To go the other way, from a decimal back to a fraction, write the digits over a power of 10 and simplify: $0.75 = \\frac{75}{100} = \\frac{3}{4}$. The [fraction calculator](!/calculators/fraction-calculator#decimal-to-fraction) does this conversion with all the steps, and also adds, subtracts, multiplies and divides fractions.`,
      link: '',
    },

    obj15: {
      title: `Common Fractions`,
      content: `The fractions behind the seven ready buttons, plus the most common others, with their decimal and percentage forms. A "…" means the digits repeat forever.`,
      link: '',
    },

    obj16: {
      title: `Common Mistakes With Fraction Pictures`,
      content: `**Thinking a bigger denominator means a bigger fraction.** 1/5 has a bigger denominator than 1/3 but is smaller. Press both buttons and compare the shaded parts: more parts means each part is smaller.

**Drawing unequal parts.** A circle cut into four pieces of different sizes, with three shaded, does not show 3/4. The tool always cuts equal parts; hand drawings often do not.

**Adding numerators and denominators.** $\\frac{1}{2} + \\frac{1}{3}$ is not $\\frac{2}{5}$. Half a circle plus a third of a circle is more than half, but 2/5 is less than half. To add, use a common denominator: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$. See [why common denominators are required](!/arithmetic/fractions/adding-subtracting#2).

**Expecting 6/8 to show eight parts.** The tool simplifies first and draws 3/4. The amount is the same; only the name changes. See [equivalent fractions](!#equivalent-fractions-and-simplest-form).

**Reading 0.333 as exact.** The table rounds. 1/3 is 0.333…, with the 3 repeating forever.

**Treating 7/4 as impossible.** A fraction can be more than one whole. 7/4 is a perfectly good number: [one and three quarters](!#improper-fractions-and-mixed-numbers).`,
      link: '',
    },

    obj17: {
      title: `Related Concepts and Tools`,
      content: `**Step-by-step methods by hand:** [how to compare fractions](!/arithmetic/methods/compare-fractions) and [how to simplify fractions](!/arithmetic/methods/simplify-fractions).

The fraction lessons cover each idea on this page in full: [what a fraction is](!/arithmetic/fractions#1), [equivalent fractions](!/arithmetic/fractions/equivalent#1), [comparing fractions](!/arithmetic/fractions/comparing#1), [mixed numbers](!/arithmetic/fractions/mixed-numbers#1), [adding and subtracting fractions](!/arithmetic/fractions/adding-subtracting#1) and [multiplying fractions](!/arithmetic/fractions/multiplying#1).

Simplest form rests on the greatest common divisor. The [Euclidean Algorithm Visualizer](!/arithmetic/visual-tools/euclidean-algorithm) finds the GCD of two numbers step by step; dividing a numerator and a denominator by it gives the simplest form in one move.

An improper fraction becomes a mixed number by division with remainder. The [Divisibility Tiles Interactive Visualizer](!/arithmetic/visual-tools/divisibility-tiles) groups tiles into equal groups and shows the leftover: 7 tiles in groups of 4 make 1 group with 3 left, which is $\\frac{7}{4} = 1\\frac{3}{4}$.

For arithmetic with fractions, with every step shown, use the [fraction calculator](!/calculators/fraction-calculator).`,
      link: '',
    },
  };

  const commonFractions = [
    ['1/2', '0.5', '50%'],
    ['1/3', '0.333…', '33.33…%'],
    ['2/3', '0.666…', '66.66…%'],
    ['1/4', '0.25', '25%'],
    ['3/4', '0.75', '75%'],
    ['1/5', '0.2', '20%'],
    ['3/5', '0.6', '60%'],
    ['1/8', '0.125', '12.5%'],
    ['3/8', '0.375', '37.5%'],
    ['5/8', '0.625', '62.5%'],
    ['1/10', '0.1', '10%'],
    ['1/6', '0.1666…', '16.66…%'],
  ];

  const faqQuestions = {
    obj1: {
      question: "What does the fraction visualizer show?",
      answer: "It draws any fraction as a circle cut into equal parts, with the numerator's number of parts shaded. Under the circle, a table gives the fraction in simplest form, as a decimal and as a percentage, and a panel on the right explains the picture."
    },
    obj2: {
      question: "Why does 6/8 look the same as 3/4?",
      answer: "The tool reduces every fraction to simplest form before drawing it. 6/8 divided by 2 on top and bottom is 3/4, the same amount, so the circle is identical. The table still shows 6/8 as the input and 3/4 as the normalized fraction."
    },
    obj3: {
      question: "How does the tool show a fraction bigger than 1?",
      answer: "It draws one shaded circle labelled with the number of wholes, for example \"1 full circle\", then a plus sign and a circle for the part that is left. 7/4 appears as 1 full circle plus 3/4, which is the mixed number 1 3/4."
    },
    obj4: {
      question: "How do I turn a fraction into a percentage?",
      answer: "Divide the numerator by the denominator to get the decimal, then multiply by 100. For 3/4: 3 ÷ 4 = 0.75, and 0.75 × 100 = 75%. The tool's table shows both values for any fraction you enter."
    },
    obj5: {
      question: "Why can't the denominator be zero?",
      answer: "The denominator says into how many equal parts one whole is cut. A whole cannot be cut into zero parts, so a fraction with denominator 0 has no value. The tool shows a red message and keeps the last valid picture."
    },
    obj6: {
      question: "How can I tell which of two fractions is bigger?",
      answer: "Enter each fraction and compare the shaded areas: the larger area is the larger fraction. Without a picture, compare their decimals or rewrite both with a common denominator. For 2/3 and 3/5: 10/15 is more than 9/15, so 2/3 is bigger."
    },
  };

  const pageUrl = `https://www.learnmathclass.com${seoData.url}`;
  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Fraction Visualizer",
      "description": seoData.description,
      "url": pageUrl,
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "featureList": [
        "Fraction circle for any numerator and denominator",
        "Ready fractions: 1/2, 1/3, 2/3, 1/4, 3/4, 1/5, 3/5",
        "Simplest form, decimal and percentage",
        "Improper fractions shown as full circles plus a part",
        "Explanation panel written for the fraction on screen"
      ],
      "author": { "@type": "Organization", "name": "Learn Math Class" },
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "Elementary School, Middle School",
      "keywords": keyWords.join(", ")
    },
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.learnmathclass.com" },
        { "@type": "ListItem", "position": 2, "name": "Visual Tools", "item": "https://www.learnmathclass.com/visual-tools" },
        { "@type": "ListItem", "position": 3, "name": "Fraction Visualizer", "item": pageUrl }
      ]
    },
    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(faqQuestions).map(key => ({
        "@type": "Question",
        "name": faqQuestions[key].question,
        "acceptedAnswer": { "@type": "Answer", "text": faqQuestions[key].answer }
      }))
    }
  };

  // Frozen-state framed units (Line 1), drawn with the tool's own geometry.
  const d = fractionCircleDiagrams;
  const u = (svg, caption, text) => demoUnitFrame({ svg, caption, text });
  const stateUnits = {
    proper: u(d.proper, '3/4, frozen',
      'Four equal parts, three shaded from the top, clockwise. The table reads 3/4, 0.750 and 75.00%: the same amount three ways.'),
    unit: u(d.unit, '1/4, frozen',
      'One shaded part out of four. Every quarter of the circle is this size, so 3/4 is three of these parts.'),
    notSimplest: u(d.notSimplest, '6/8, frozen',
      'Entered as 6/8, drawn as 3/4: the tool divides both numbers by their GCD, 2. Normalized reads 3/4 (in blue). Same circle, same amount.'),
    improper: u(d.improper, '7/4, frozen',
      '7 ÷ 4 = 1 remainder 3: one full circle, a plus sign, and 3 of 4 parts. 7/4 = 1 3/4, which is 1.750 or 175.00%.'),
    whole: u(d.whole, '8/4, frozen',
      '8 ÷ 4 = 2 with nothing left, so only the shaded circle appears, labelled 2 full circles. Normalized: 2/1.'),
    zero: u(d.zero, '0/5, frozen',
      'Zero parts taken: no circle is drawn. The table still reads 0/5, normalized 0/1, 0.000 and 0.00%.'),
    large: u(d.large, '7/30, frozen',
      'Thirty parts need the 300-pixel circle and 10-point labels. Seven thin slices are a little under a quarter: 0.233.'),
    compare: u([d.compareA, d.compareB], '2/3 above, 3/5 below, frozen',
      'The blue area of 2/3 is larger than that of 3/5. As decimals: 0.667 against 0.600.'),
  };

  // Per-state notes for the tool's panel (Line 1). Same-page anchors only.
  const explanations = {
    states: {
      proper: `A **proper fraction**: the numerator is smaller than the denominator, so the shaded part is less than one whole circle. [Learn more about reading the circle](!#reading-the-fraction-circle) · [The results table](!#reading-the-results-table)`,
      unit: `A **unit fraction**: one shaded part. The bigger the denominator, the smaller this part. [Learn more about unit fractions](!#unit-fractions) · [The ready buttons](!#the-ready-fraction-buttons)`,
      notSimplest: `**Not in simplest form**: numerator and denominator share a factor, so the tool reduces before drawing. The amount does not change. [Learn more about equivalent fractions](!#equivalent-fractions-and-simplest-form) · [The Normalized column](!#reading-the-results-table)`,
      improper: `An **improper fraction**: more than one whole. Full circles count the wholes, the last circle shows the rest, and together they give the mixed number. [Learn more about improper fractions](!#improper-fractions-and-mixed-numbers) · [Reading the circle](!#reading-the-fraction-circle)`,
      whole: `A **whole number**: the denominator divides the numerator exactly, so nothing is left over. [Learn more about fractions equal to whole numbers](!#fractions-equal-to-whole-numbers) · [Improper fractions](!#improper-fractions-and-mixed-numbers)`,
      zero: `A **zero numerator**: no parts are taken, so the value is 0 and no circle is drawn. A zero denominator is not allowed. [Learn more about a numerator of zero](!#a-numerator-of-zero) · [Entering a fraction](!#entering-a-fraction)`,
      large: `A **large denominator**: the circle is drawn bigger and the labels smaller. Use the table for exact values. [Learn more about large denominators](!#large-denominators) · [The results table](!#reading-the-results-table)`,
    },
    labels: {
      simplest: `[Simplest form](!#equivalent-fractions-and-simplest-form)`,
      decimal: `[Decimal](!#fraction-to-decimal-and-percentage)`,
      percent: `[Percentage](!#fraction-to-decimal-and-percentage)`,
      mixed: `[Mixed number](!#improper-fractions-and-mixed-numbers)`,
      equivalent: `[Equivalent fractions](!#equivalent-fractions-and-simplest-form)`,
    },
  };

  // How-to block: one instruction per control, in screen order, each ending in
  // an anchor link to its usage section.
  const instructions = [
    'Type whole numbers in the **Numerator** and **Denominator** fields; the circle, the table and the panel update as you type. [Learn more about entering a fraction](!#entering-a-fraction)',
    'Press a ready fraction (**1/2, 1/3, 2/3, 1/4, 3/4, 1/5, 3/5**) to fill both fields at once. [Learn more about the ready buttons](!#the-ready-fraction-buttons)',
    'Read the circle: it is cut into as many equal parts as the denominator, and the shaded parts are the numerator. [Learn more about reading the circle](!#reading-the-fraction-circle)',
    'A fraction of 1 or more shows a shaded circle labelled **full circle(s)**, then a plus sign and a circle for the rest. [Learn more about improper fractions](!#improper-fractions-and-mixed-numbers)',
    'The table gives the input, the **Normalized** (simplest) form, the **Decimal** and the **Percentage**. [Learn more about the results table](!#reading-the-results-table)',
    'The panel on the right describes the picture, lists the numbers and names the kind of fraction, with links to its section. [Learn more about the explanation panel](!#the-explanation-panel)',
    'A red message means a zero denominator or a number that is not whole; the last valid picture stays. [Learn more about the error messages](!#entering-a-fraction)',
  ];

  /* Animated demos (ToolDemoPlayer v3) against the real FractionCircleApp.
     The tool opens on 3/4. Inputs: input#numerator, input#denominator (live
     update on every keystroke). Ready buttons are exact labels "1/2" ... "3/5".
     The tool does not write the page URL. */
  const demos = {
    'how-to-use-the-fraction-visualizer': {
      title: 'Enter a fraction, read the results',
      script: [
        { say: `TAP 1/2
2 equal parts, 1 shaded.
Table: 0.500 and 50.00%.` },
        { click: { button: '1/2', exact: true } },
        { wait: 2400 },
        { say: `TAP 3/5
5 parts, 3 shaded.
Decimal 0.600. Percentage 60.00%.` },
        { click: { button: '3/5', exact: true } },
        { wait: 2400 },
        { say: `TYPE 7 in Denominator
3/7: 7 parts, 3 shaded.
Smaller parts. Smaller amount.` },
        { set: 'input#denominator', value: 7 },
        { wait: 2400 },
        { say: `TYPE 5 in Numerator
5/7: five of seven parts.
Table: 0.714 and 71.43%.` },
        { set: 'input#numerator', value: 5 },
        { wait: 2400 },
        { say: `TYPE 0 in Denominator
Red message: cannot be zero.
Picture keeps 5/7.` },
        { set: 'input#denominator', value: 0 },
        { wait: 2800 },
      ],
    },
    'equivalent-fractions-and-simplest-form': {
      title: 'Equivalent fractions',
      script: [
        { say: `TAP 1/2
Half the circle shaded.
Normalized: 1/2.` },
        { click: { button: '1/2', exact: true } },
        { wait: 2200 },
        { say: `TYPE 2 over 4
Input 2/4. Normalized 1/2.
Same circle.` },
        { set: 'input#denominator', value: 4 },
        { set: 'input#numerator', value: 2 },
        { wait: 2600 },
        { say: `TYPE 4 over 8
Input 4/8. Still 1/2.
Decimal 0.500 every time.` },
        { set: 'input#denominator', value: 8 },
        { set: 'input#numerator', value: 4 },
        { wait: 2600 },
        { say: `TYPE 6 in Numerator
6/8 → 3/4. Both ÷ 2.
Panel: not in simplest form.` },
        { set: 'input#numerator', value: 6 },
        { wait: 2800 },
        { say: `TAP 3/4
Identical circle.
6/8 = 3/4.` },
        { click: { button: '3/4', exact: true } },
        { wait: 2400 },
      ],
    },
    'improper-fractions-and-mixed-numbers': {
      title: 'Past one whole',
      script: [
        { say: `TAP 3/4
One circle. 3 of 4 parts.
Less than 1.` },
        { click: { button: '3/4', exact: true } },
        { wait: 2200 },
        { say: `TYPE 5 in Numerator
5/4 = 1 full circle + 1/4.
Decimal 1.250.` },
        { set: 'input#numerator', value: 5 },
        { wait: 2600 },
        { say: `TYPE 7 in Numerator
7/4 = 1 3/4.
Percentage 175.00%.` },
        { set: 'input#numerator', value: 7 },
        { wait: 2600 },
        { say: `TYPE 8 in Numerator
8/4 = 2 exactly.
Only the shaded circle: 2 full circles.` },
        { set: 'input#numerator', value: 8 },
        { wait: 2600 },
        { say: `TYPE 9 in Numerator
9/4 = 2 1/4.
2 full circles + 1 of 4 parts.` },
        { set: 'input#numerator', value: 9 },
        { wait: 2600 },
      ],
    },
  };

  return {
    props: {
      seoData,
      sectionsContent,
      commonFractions,
      faqQuestions,
      schemas,
      stateUnits,
      explanations,
      instructions,
      demos,
      relatedTools: getRelatedTools('fractions-visualizer'),
    }
  }
}

export default function FractionsVisualizerPage({ seoData, sectionsContent, commonFractions,
  faqQuestions, schemas, stateUnits, explanations, instructions, demos, relatedTools }) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <FractionCircleApp explanations={explanations}/>
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })

  const plain = (obj, id) => ({
    id,
    title: sectionsContent[obj].title,
    link: sectionsContent[obj].link,
    content: [sectionsContent[obj].content],
  })
  const stateRow = (obj, id, unitKey) => ({
    id,
    title: sectionsContent[obj].title,
    link: sectionsContent[obj].link,
    content: [
      sectionsContent[obj].content,
      <div key={`u-${unitKey}`} dangerouslySetInnerHTML={{ __html: stateUnits[unitKey] }} />,
      sectionsContent[obj].after,
    ],
  })

  const cell = { padding: '8px 16px', border: '1px solid #e5e7eb', textAlign: 'left' };
  const commonTable = (
    <table key="common-fractions-table" style={{ borderCollapse: 'collapse', margin: '1em 0' }}>
      <thead>
        <tr><th style={cell}>Fraction</th><th style={cell}>Decimal</th><th style={cell}>Percentage</th></tr>
      </thead>
      <tbody>
        {commonFractions.map(([f, dec, p]) => (
          <tr key={f}><td style={cell}>{f}</td><td style={cell}>{dec}</td><td style={cell}>{p}</td></tr>
        ))}
      </tbody>
    </table>
  )

  const faqBlock = (
    <div key="faq-list">
      {Object.keys(faqQuestions).map((k) => (
        <div key={k} style={{ margin: '0 0 18px 0' }}>
          <h3 style={{ fontSize: '18px', margin: '0 0 6px 0' }}>{faqQuestions[k].question}</h3>
          <p style={{ margin: 0 }}>{faqQuestions[k].answer}</p>
        </div>
      ))}
    </div>
  )

  const genericSections = [
    withDemo(plain('obj1', 'how-to-use-the-fraction-visualizer')),
    plain('obj2', 'entering-a-fraction'),
    plain('obj3', 'the-ready-fraction-buttons'),
    stateRow('obj4', 'reading-the-fraction-circle', 'proper'),
    plain('obj5', 'reading-the-results-table'),
    plain('obj6', 'the-explanation-panel'),
    stateRow('obj7', 'unit-fractions', 'unit'),
    withDemo(stateRow('obj8', 'equivalent-fractions-and-simplest-form', 'notSimplest')),
    withDemo(stateRow('obj9', 'improper-fractions-and-mixed-numbers', 'improper')),
    stateRow('obj10', 'fractions-equal-to-whole-numbers', 'whole'),
    stateRow('obj11', 'a-numerator-of-zero', 'zero'),
    stateRow('obj12', 'large-denominators', 'large'),
    stateRow('obj13', 'comparing-fractions', 'compare'),
    plain('obj14', 'fraction-to-decimal-and-percentage'),
    { ...plain('obj15', 'common-fractions'), content: [sectionsContent.obj15.content, commonTable] },
    plain('obj16', 'common-mistakes'),
    plain('obj17', 'related-concepts-and-tools'),
    { id: 'faq', title: 'Fraction Visualizer FAQ', link: '', content: [faqBlock] },
  ]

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
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Learn Math Class" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={seoData.title} />
  <meta name="twitter:description" content={seoData.description} />

  <meta name="robots" content="index, follow" />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }}
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
  />
</Head>
   <br/>
   <br/>
   <br/>
   <br/>
     <OperaSidebar
         side='right'
         topOffset='55px'
         sidebarWidth='45px'
         panelWidth='200px'
         iconColor='white'
         panelBackgroundColor='#f2f2f2'/>
   <Breadcrumb/>
   <br/>
   <br/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Fraction Visualizer</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
   <div style={{width:'90%',margin:'auto'}}>
     {/* zoom, not transform: scale keeps the full layout height and leaves empty space above and below the tool */}
     <div style={{ zoom: 0.99}}>
       <FractionCircleApp explanations={explanations}/>
     </div>
   </div>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <br/>
   <br/>
   <RelatedTools tools={relatedTools}/>
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   </>
  )
}
