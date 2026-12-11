// build-facts-index.mjs
// Scans pages/ and app/ for `fact` and `fact_card` academic blocks and writes
// app/api/db/facts/facts.index.json: one entry per fact with its page URL and anchor.
// Used by the facts hubs ("Also gathered from lessons") and to check links.
//
//   node build-facts-index.mjs           write the index, print warnings
//   node build-facts-index.mjs --check   print warnings only, write nothing
//
// Warnings: the same anchor id twice on one page; a "similar:" link to
// '/page#fact-…' that matches no fact on that page.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractFacts, stripComments } from './app/utils/factBlocks.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'app/api/db/facts/facts.index.json');
const CHECK_ONLY = process.argv.includes('--check');

// The index must come out identical on every machine, or git sees a change after
// each build. So: entries are read in a fixed (sorted) order, not in the order the
// file system happens to return, and the git-ignored scratch pages (pages/test,
// pages/test1 ...) are left out, because they exist on one machine only.
const byName = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
const SCRATCH_PAGES = path.join(__dirname, 'pages');
const walk = (dir, acc = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort(byName)) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    if (dir === SCRATCH_PAGES && /^test\d*$/.test(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.(jsx?|mjs)$/.test(entry.name)) acc.push(full);
  }
  return acc;
};

// pages/a/b/index.jsx → /a/b ; pages/a/b.jsx → /a/b ; dynamic routes → null
const pageUrl = (rel) => {
  if (!rel.startsWith('pages/')) return null;
  let url = rel.slice('pages'.length).replace(/\.(jsx?|mjs)$/, '').replace(/\/index$/, '');
  if (url.includes('[') || url.startsWith('/api') || /\/_/.test(url)) return null;
  return url || '/';
};

const files = [...walk(path.join(__dirname, 'pages')), ...walk(path.join(__dirname, 'app'))];
const facts = [];
const warnings = [];

for (const file of files) {
  const text = stripComments(fs.readFileSync(file, 'utf8'));
  if (text.indexOf('@academic[fact') === -1) continue;
  const rel = path.relative(__dirname, file).split(path.sep).join('/');
  const page = pageUrl(rel);
  const seen = new Set();
  // Source text holds JS-escaped backslashes (\\mathbb); unescape for titles.
  for (const f of extractFacts(text)) {
    if (seen.has(f.id)) warnings.push(`id "${f.id}" appears twice in ${rel} (unused copy, or a real clash)`);
    seen.add(f.id);
    facts.push({
      id: f.id,
      kind: f.kind,
      title: f.title.replace(/\\\\/g, '\\'),
      summary: f.summary.replace(/\\\\/g, '\\'),
      page,
      url: page ? `${page}#${f.id}` : null,
      file: rel,
      builton: f.builton,
      similar: f.similar,
      nolist: f.nolist,
    });
  }
}

// "similar:" links to fact anchors must exist.
const anchors = new Set(facts.filter((f) => f.url).map((f) => f.url));
for (const f of facts) {
  for (const s of f.similar) {
    if (!s.url || !s.url.includes('#fact-')) continue;
    const target = s.url.startsWith('#') ? `${f.page}${s.url}` : s.url;
    if (!anchors.has(target)) warnings.push(`similar link "${s.url}" in ${f.file} (${f.id}) matches no fact`);
  }
}

const byKind = facts.reduce((acc, f) => ({ ...acc, [f.kind]: (acc[f.kind] || 0) + 1 }), {});
console.log(`facts: ${facts.length} (${Object.entries(byKind).map(([k, v]) => `${k} ${v}`).join(', ')}) in ${new Set(facts.map((f) => f.file)).size} files`);
warnings.forEach((w) => console.log(`  warning: ${w}`));

if (!CHECK_ONLY) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  // Write only when the content changed. `generated` is then the time of the
  // last real change, and a build that changes nothing leaves the file alone.
  let previous = null;
  try {
    previous = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  } catch {
    // no file yet, or not readable: write it
  }
  if (previous && JSON.stringify(previous.facts) === JSON.stringify(facts)) {
    console.log(`unchanged ${path.relative(__dirname, OUT)}`);
  } else {
    fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString(), count: facts.length, facts }, null, 2));
    console.log(`written ${path.relative(__dirname, OUT)}`);
  }
}
