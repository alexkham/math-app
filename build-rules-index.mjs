// build-rules-index.mjs
// Scans pages/ and app/ for titled `rule_*` academic blocks and <Rule> elements and writes
// app/api/db/rules/rules.index.json: one entry per rule with its page URL and anchor.
// Used for checks and overview, not for rendering.
//
//   node build-rules-index.mjs           write the index, print warnings
//   node build-rules-index.mjs --check   print warnings only, write nothing
//
// Warnings:
//   - the same anchor id twice on one page
//   - a "similar:" link to '/page#id' (or '#id') that matches no rule or fact on that page
//   - a rule in a data file whose lesson anchor is no longer on its page

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pageRules, stripComments } from './app/utils/ruleBlocks.mjs';
import { extractFacts, extractJsxFacts } from './app/utils/factBlocks.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'app/api/db/rules/rules.index.json');
const DB = path.join(__dirname, 'app/api/db/rules');
const CHECK_ONLY = process.argv.includes('--check');

const walk = (dir, acc = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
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
const rules = [];
const anchors = new Set(); // '/page#id' of every rule and fact
const warnings = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const hasRules = raw.indexOf('@academic[rule') !== -1 || raw.indexOf('<Rule') !== -1;
  const hasFacts = raw.indexOf('@academic[fact') !== -1 || raw.indexOf('<Fact') !== -1;
  if (!hasRules && !hasFacts) continue;
  const rel = path.relative(__dirname, file).split(path.sep).join('/');
  const page = pageUrl(rel);
  if (hasFacts && page) {
    const text = stripComments(raw);
    [...extractFacts(text), ...extractJsxFacts(text)].forEach((f) => anchors.add(`${page}#${f.id}`));
  }
  if (!hasRules) continue;
  // pageRules drops repeated ids; count them first for the warning.
  const text = stripComments(raw);
  const all = (text.match(/@academic\[rule(?:_(?:theorem|lemma|corollary|axiom))?[,:]/g) || []).length;
  const found = pageRules(raw);
  if (all > found.filter((r) => r.source === 'block').length) warnings.push(`a rule id appears twice in ${rel} (unused copy, or a real clash)`);
  for (const r of found) {
    if (page) anchors.add(`${page}#${r.id}`);
    rules.push({
      id: r.id,
      kind: r.kind,
      source: r.source,
      title: r.title.replace(/\\\\/g, '\\'),
      summary: r.summary.replace(/\\\\/g, '\\'),
      page,
      url: page ? `${page}#${r.id}` : null,
      file: rel,
      builton: r.builton,
      similar: r.similar,
      nolist: r.nolist,
    });
  }
}

// "similar:" links to anchors must exist (only checked when the target page holds rules or facts).
const pagesWithItems = new Set([...anchors].map((a) => a.split('#')[0]));
for (const r of rules) {
  for (const s of r.similar) {
    if (!s.url || !s.url.includes('#')) continue;
    const target = s.url.startsWith('#') ? `${r.page}${s.url}` : s.url;
    if (pagesWithItems.has(target.split('#')[0]) && !anchors.has(target)) warnings.push(`similar link "${s.url}" in ${r.file} (${r.id}) matches no rule or fact`);
  }
}

// Data files: every placed rule must still be on its page.
if (fs.existsSync(DB)) {
  for (const section of fs.readdirSync(DB, { withFileTypes: true }).filter((e) => e.isDirectory())) {
    const indexFile = path.join(DB, section.name, 'index.js');
    if (!fs.existsSync(indexFile)) continue;
    const { default: data } = await import(`file://${indexFile.split(path.sep).join('/')}`);
    const ruleAnchors = new Set(rules.filter((x) => x.url).map((x) => x.url));
    for (const r of data.rules || []) {
      if (r.lesson && r.lesson.url && !ruleAnchors.has(r.lesson.url)) warnings.push(`${section.name}: "${r.id}" has lesson ${r.lesson.url}, but no rule with that id is on the page`);
    }
  }
}

const byKind = rules.reduce((acc, r) => ({ ...acc, [r.kind]: (acc[r.kind] || 0) + 1 }), {});
console.log(`rules: ${rules.length} (${Object.entries(byKind).map(([k, v]) => `${k} ${v}`).join(', ')}) in ${new Set(rules.map((r) => r.file)).size} files`);
warnings.forEach((w) => console.log(`  warning: ${w}`));

if (!CHECK_ONLY) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString(), count: rules.length, rules }, null, 2));
  console.log(`written ${path.relative(__dirname, OUT)}`);
}
