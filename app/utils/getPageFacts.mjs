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
import { extractFacts, extractJsxFacts, extractFactWidgetIds, splitSurprise, firstSentence, stripComments, FACTS_MIN, FACTS_SECTION_ID } from './factBlocks.mjs';
import { getVideos } from './getVideos.mjs';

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

// `records`: { id: fact record } for the page's data-mode widgets (<FactWidget id>), from getPageFactData.
export function getPageFacts(pageUrl, { min = FACTS_MIN, records = {} } = {}) {
  const root = process.cwd();
  const file = findSource(root, pageUrl);
  if (!file) return null;

  const seen = new Set();
  const text = stripComments(fs.readFileSync(file, 'utf8'));
  const fromData = extractFactWidgetIds(text)
    .filter((id) => records[id])
    .map((id) => {
      const r = records[id];
      const { explanation } = splitSurprise(r.surprise, r.explanation);
      return {
        id,
        title: r.name,
        summary: r.summary || firstSentence(explanation),
        builton: (r.builtOn || []).map((l) => ({ label: l.label, url: l.url })),
        similar: [],
        hasDetails: Boolean(r.details || r.example || (r.tabs && r.tabs.length)),
        interactive: Boolean(r.video || r.picture || r.visual),
        nolist: Boolean(r.nolist),
        raw: true,
      };
    });
  const facts = [...extractFacts(text), ...extractJsxFacts(text), ...fromData]
    .filter((f) => !f.nolist && !seen.has(f.id) && seen.add(f.id))
    .map((f) => ({
      id: f.id,
      title: f.raw ? f.title : unescape(f.title),
      summary: f.raw ? f.summary : unescape(f.summary),
      builton: f.builton.map((l) => ({ label: f.raw ? l.label : unescape(l.label), url: l.url })),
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

// Facts of one site section, from app/api/db/facts/<section>.facts.js. → Map(id → fact), empty when there is no file.
const loadSectionFacts = async (section) => {
  try {
    const mod = await import(`../api/db/facts/${section}.facts.js`);
    return new Map(((mod.default || {}).facts || []).map((f) => [f.id, f]));
  } catch {
    return new Map();
  }
};

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);

// A fact record → the props of <FactWidget>.
const widgetProps = (r, { byId, videos, hubUrl, listed }) => {
  const { surprise, explanation } = splitSurprise(r.surprise, r.explanation);
  const pictures = asList(r.picture);
  const video = r.video ? videos[r.video] : null;

  // One media slot: the video when the fact has one, otherwise the first picture.
  // Pictures that did not get the slot become sections under "why".
  const media = video || pictures[0] || null;
  const extraPictures = video ? pictures : pictures.slice(1);

  const details = [
    ...(r.details ? [{ label: r.detailsLabel || 'Explanation', content: r.details }] : []),
    ...asList(r.tabs).filter((t) => t && t.title && (typeof t.content === 'string' || (t.content && t.content.component)))
      .map((t) => ({ label: t.title, content: t.content })),
    ...extraPictures.map((p, i) => ({ label: extraPictures.length > 1 ? `Picture ${i + 1}` : 'Picture', content: p })),
  ];

  const similar = asList(r.similar)
    .map((s) => {
      if (typeof s !== 'string') return s;
      const t = byId.get(s);
      if (!t) return null;
      return { label: t.name, url: (t.lesson && t.lesson.url) || (hubUrl ? `${hubUrl}#${t.id}` : '') };
    })
    .filter((s) => s && s.url);

  const own = r.links || {};
  const related = [
    ...asList(own.related),
    ...asList(r.rules).map((l) => ({ url: l.url, label: l.label, kicker: 'Rule' })),
    ...asList(r.methods).map((l) => ({ url: l.url, label: l.label, kicker: 'Method' })),
    ...(hubUrl ? [{ url: `${hubUrl}#${r.id}`, label: 'See it among all facts of the section', kicker: 'Facts' }] : []),
  ];

  return {
    id: r.id,
    title: r.name,
    ...(r.label !== undefined ? { label: r.label } : {}),
    ...(r.layout ? { layout: r.layout } : {}),
    ...(r.tags ? { tags: r.tags } : {}),
    ...(surprise ? { surprise } : {}),
    ...(r.lead ? { lead: r.lead } : {}),
    ...(r.example ? { example: r.example } : {}),
    ...(explanation ? { why: explanation } : {}),
    ...(details.length ? { details } : {}),
    ...(media ? { media } : {}),
    links: { ...own, related },
    builtOn: asList(r.builtOn),
    similar,
    ...(listed ? { listUrl: `#${FACTS_SECTION_ID}` } : {}),
  };
};

// Everything a lesson page needs for its facts: the "Facts on this page" list and the data of
// its <FactWidget id="…" /> elements. The facts data file is the source; the page holds the id.
//   const { pageFacts, pageFactData } = await getPageFactData('/functions/graphs')
//   <FactWidget id="at-most-one-y-intercept" data={pageFactData} components={FACT_COMPONENTS} />
// options.section: read another section's facts file (default: the first part of the url).
export async function getPageFactData(pageUrl, { min = FACTS_MIN, section = null } = {}) {
  const root = process.cwd();
  const file = findSource(root, pageUrl);
  if (!file) return { pageFacts: null, pageFactData: {} };

  const ids = [...new Set(extractFactWidgetIds(stripComments(fs.readFileSync(file, 'utf8'))))];
  const subject = section || pageUrl.split('/').filter(Boolean)[0] || '';
  const byId = ids.length ? await loadSectionFacts(subject) : new Map();

  const records = {};
  ids.forEach((id) => { if (byId.has(id)) records[id] = byId.get(id); });

  const pageFacts = getPageFacts(pageUrl, { min, records });
  const listed = new Set(pageFacts ? pageFacts.facts.map((f) => f.id) : []);
  const hubUrl = subject && fs.existsSync(path.join(root, 'pages', subject, 'facts', 'index.jsx')) ? `/${subject}/facts` : null;
  const videoKeys = Object.values(records).map((r) => r.video).filter(Boolean);
  const videos = videoKeys.length ? getVideos(subject, videoKeys) : {};

  const pageFactData = {};
  ids.forEach((id) => {
    const r = records[id];
    pageFactData[id] = r ? widgetProps(r, { byId, videos, hubUrl, listed: listed.has(id) }) : { id, missing: true };
  });

  return { pageFacts, pageFactData };
}
