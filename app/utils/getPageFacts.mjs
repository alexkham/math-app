// getPageFacts.mjs
// Server only (uses fs). Call inside getStaticProps:
//
//   const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
//   const pageFacts = getPageFacts('/linear-algebra/matrix')
//   return { props: { ..., pageFacts } }
//   ...
//   <Sections sections={genericSections} facts={pageFacts} />
//
// Reads the page's own source file, so the list is always current.
// Returns null when the page has fewer than FACTS_MIN facts (nothing is rendered).
// Finds `fact` blocks and <Fact> elements.
// → { facts: [{ id, title, summary, builton, hasDetails, interactive }], hubUrl, hubLabel }

import fs from 'fs';
import path from 'path';
import { extractFacts, extractJsxFacts, stripComments, FACTS_MIN } from './factBlocks.mjs';

const unescape = (s) => String(s || '').replace(/\\\\/g, '\\');

const findSource = (root, pageUrl) => {
  const base = path.join(root, 'pages', ...pageUrl.split('/').filter(Boolean));
  const candidates = [
    path.join(base, 'index.jsx'),
    path.join(base, 'index.js'),
    `${base}.jsx`,
    `${base}.js`,
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
};

const humanise = (slug) => {
  const words = slug.replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export function getPageFacts(pageUrl, { min = FACTS_MIN } = {}) {
  const root = process.cwd();
  const file = findSource(root, pageUrl);
  if (!file) return null;

  const seen = new Set();
  const text = stripComments(fs.readFileSync(file, 'utf8'));
  const facts = [...extractFacts(text), ...extractJsxFacts(text)]
    .filter((f) => !f.nolist && !seen.has(f.id) && seen.add(f.id))
    .map((f) => ({
      id: f.id,
      title: unescape(f.title),
      summary: unescape(f.summary),
      builton: f.builton.map((l) => ({ label: unescape(l.label), url: l.url })),
      hasDetails: Boolean(f.hasDetails),
      interactive: Boolean(f.interactive),
    }));

  if (facts.length < min) return null;

  // Link to the subject's facts hub once it exists: /<subject>/facts
  const subject = pageUrl.split('/').filter(Boolean)[0] || '';
  const hubExists = subject && fs.existsSync(path.join(root, 'pages', subject, 'facts', 'index.jsx'));

  return {
    facts,
    hubUrl: hubExists ? `/${subject}/facts` : null,
    hubLabel: hubExists ? `See all ${humanise(subject).toLowerCase()} facts` : null,
  };
}
