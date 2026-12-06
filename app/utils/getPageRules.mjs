// getPageRules.mjs
// Server only (uses fs). Call inside getStaticProps.
//
// Page with <Theorem id="…" /> elements (data comes from app/api/db/rules/<section>/):
//
//   const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
//   const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/operations')
//   return { props: { ..., pageRules, pageTheorems } }
//   ...
//   <Theorem id="transpose-of-product" data={pageTheorems} />
//   const pageSections = withRulesSection(genericSections, pageRules)
//
//   pageTheorems: { [id]: entry } for every <Theorem id="…"> found in the page source.
//     Each entry is built from the rule with that id in the data files (theoremEntry) plus the
//     links the system adds by itself:
//       listUrl   '#rules'            only when the page has its "Rules on this page" section
//       hubUrl    '/<section>/rules'  only when that hub page exists (the section whose data holds the rule)
//     An id missing from the page's own section is looked up in the other sections (a rule placed on two sections' pages).
//     An id that is not in the data files gives { id, missing: true }.
//
// Page with rule blocks only:
//
//   const { getPageRules } = await import('@/app/utils/getPageRules.mjs')
//   const pageRules = getPageRules('/linear-algebra/matrix/inverse')
//
// Both read the page's own source file, so the list is always current.
// pageRules is null when the page has fewer than RULES_MIN rules (nothing is rendered).
// It lists titled `rule_*` blocks, <Rule> elements and <Theorem> elements, in page order.
// `_plain` blocks have no title and are not listed.
// → { rules: [{ id, kind, title, summary, builton, tabs, hasDetails, interactive }], hubUrl, hubLabel }
//   tabs: labels of the details sections ('Proof', 'Example', …)

import fs from 'fs';
import path from 'path';
import { pageRules, RULES_MIN, RULES_SECTION_ID, stripComments, extractTheoremIds, theoremEntry } from './ruleBlocks.mjs';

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

export function getPageRules(pageUrl, { min = RULES_MIN, theorems = {} } = {}) {
  const root = process.cwd();
  const file = findSource(root, pageUrl);
  if (!file) return null;

  const rules = pageRules(fs.readFileSync(file, 'utf8'), { theorems })
    .filter((r) => !r.nolist)
    .map((r) => {
      const u = r.source === 'theorem' ? (x) => String(x || '') : unescape;
      return { r, u };
    })
    .map(({ r, u }) => ({
      id: r.id,
      kind: r.kind,
      title: u(r.title),
      summary: u(r.summary),
      builton: r.builton.map((l) => ({ label: u(l.label), url: l.url })),
      tabs: (r.tabs || []).map((t) => u(t.label)),
      hasDetails: Boolean(r.hasDetails),
      interactive: Boolean(r.interactive),
    }));

  if (rules.length < min) return null;

  // Link to the subject's rules hub once it exists: /<subject>/rules
  const subject = pageUrl.split('/').filter(Boolean)[0] || '';
  const hubExists = subject && fs.existsSync(path.join(root, 'pages', subject, 'rules', 'index.jsx'));

  return {
    rules,
    hubUrl: hubExists ? `/${subject}/rules` : null,
    hubLabel: hubExists ? `See all ${humanise(subject).toLowerCase()} rules` : null,
  };
}

// Rules of one site section, from app/api/db/rules/<section>/index.js. → Map(id → rule), empty when the section has no data.
const loadSectionRules = async (section) => {
  try {
    const mod = await import(`../api/db/rules/${section}/index.js`);
    const data = mod.default || {};
    return new Map((data.rules || []).map((r) => [r.id, r]));
  } catch {
    return new Map();
  }
};

// Everything a lesson page needs for its rules: the list and the data of its <Theorem> elements.
export async function getPageRuleData(pageUrl, { min = RULES_MIN } = {}) {
  const root = process.cwd();
  const file = findSource(root, pageUrl);
  if (!file) return { pageRules: null, pageTheorems: {} };

  const ids = [...new Set(extractTheoremIds(stripComments(fs.readFileSync(file, 'utf8'))).map((t) => t.id))];
  const section = pageUrl.split('/').filter(Boolean)[0] || '';
  const byId = ids.length ? await loadSectionRules(section) : new Map();

  const entries = {};
  const owner = {};   // id → section whose data holds it
  ids.forEach((id) => { if (byId.has(id)) { entries[id] = theoremEntry(byId.get(id)); owner[id] = section; } });

  // A rule of another section placed on this page (same id): look it up in the other sections' data.
  const missing = ids.filter((id) => !entries[id]);
  if (missing.length) {
    const dir = path.join(root, 'app', 'api', 'db', 'rules');
    const others = fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((d) => d !== section && fs.existsSync(path.join(dir, d, 'index.js')))
      : [];
    for (const sec of others) {
      const map = await loadSectionRules(sec);
      missing.forEach((id) => { if (!entries[id] && map.has(id)) { entries[id] = theoremEntry(map.get(id)); owner[id] = sec; } });
      if (missing.every((id) => entries[id])) break;
    }
  }

  const rulesList = getPageRules(pageUrl, { min, theorems: entries });
  const hubFor = (sec) => (sec && fs.existsSync(path.join(root, 'pages', sec, 'rules', 'index.jsx')) ? `/${sec}/rules` : null);
  const listed = new Set(rulesList ? rulesList.rules.map((r) => r.id) : []);

  const pageTheorems = {};
  ids.forEach((id) => {
    const e = entries[id];
    if (!e) { pageTheorems[id] = { id, missing: true }; return; }
    pageTheorems[id] = {
      ...e,
      ...(listed.has(id) ? { listUrl: `#${RULES_SECTION_ID}` } : {}),
      ...(hubFor(owner[id]) ? { hubUrl: hubFor(owner[id]) } : {}),
    };
  });

  return { pageRules: rulesList, pageTheorems };
}
