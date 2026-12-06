// ruleBlocks.mjs
// Pure helpers for `rule` blocks (rule, theorem, lemma, corollary, axiom). No React, no JSX:
// imported by academicBlocks.js and, later, the rules list, scripts and hub.
// Same content format as `fact` (see factBlocks.mjs): title / body / --- footer / +++ details / === tied prose.
// Rules may have several details sections, shown as tabs: each `+++ Label` line starts one.
// A single bare `+++` is one section with the default label (Proof, Why it follows, Explanation).

import { parseFactFooter, parseAcademicHead, firstSentence, stripComments } from './factBlocks.mjs';

export { stripComments };

// One palette for every rule element. Change here to retheme them all.
export const RULE_COLORS = {
  main: '#2563EB',
  bg: '#E8F0FE',
  title: '#06357A',
  link: '#2563EB',
  soft: '#2563EB1F',
  muted: '#64748b',
};

// Kinds a rule block can have, in the order lists show them.
export const RULE_KINDS = ['axiom', 'theorem', 'lemma', 'corollary', 'claim', 'rule'];

// A page lists its rules only when it has at least this many.
export const RULES_MIN = 3;

// Anchor id of the "Rules on this page" section.
export const RULES_SECTION_ID = 'rules';

// Link from a rule block to the section. Hidden by default; the rules list shows it with a style rule.
export const RULE_LIST_LINK_ATTR = 'data-rule-list-link';

// Default proof toggle text, per kind.
export const RULE_DETAILS_LABEL = {
  axiom: 'Explanation',
  theorem: 'Proof',
  lemma: 'Proof',
  corollary: 'Why it follows',
  claim: 'Proof',
  rule: 'Proof',
};

// 'rule' | 'rule_theorem' | 'rule_lemma' | 'rule_corollary' | 'rule_axiom', each with an optional '_plain'.
// Returns { kind, plain } or null when the type is not a rule block.
export const parseRuleType = (type) => {
  const m = String(type || '').toLowerCase().match(/^rule(?:_(theorem|lemma|corollary|axiom))?(_plain)?$/);
  if (!m) return null;
  return { kind: m[1] || 'rule', plain: !!m[2] };
};

// Anchor id from a title: 'Mean Value Theorem' → 'rule-mean-value-theorem'.
// Used when a block has no `id:` option.
export const ruleSlug = (title) => {
  const plain = String(title || '')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
  return `rule-${plain || 'item'}`;
};

const FOOTER_SPLIT = /^\s*---\s*$/m;
const PROSE_SPLIT = /^\s*===\s*$/m;
const SECTION_LINE = /^[ \t]*\+\+\+[ \t]*(.*?)[ \t]*$/;

// A titled rule block: same parts as a fact, plus its kind and its details sections.
//   title / body / --- footer / +++ [Label] section (repeatable) / === tied prose
// → { id, kind, title, body, prose, builton, similar, summary,
//     tabs: [{ label, text }], details, detailsLabel }
//   details / detailsLabel: the first section (one section renders as today's single toggle).
export const parseRuleBlock = (content, kind = 'rule', opts = {}) => {
  const [rulePart, ...proseParts] = String(content || '').trim().split(PROSE_SPLIT);
  const head = [];
  const sections = [];
  let cur = null;
  rulePart.trim().split(/\r?\n/).forEach((line) => {
    const m = line.match(SECTION_LINE);
    if (m) { cur = { label: m[1], lines: [] }; sections.push(cur); return; }
    (cur ? cur.lines : head).push(line);
  });
  const [main, ...rest] = head.join('\n').trim().split(FOOTER_SPLIT);
  const lines = main.trim().split(/\r?\n/);
  const title = lines[0].trim();
  const footer = parseFactFooter(rest.join('\n'));
  const defaultLabel = footer.detailsLabel || RULE_DETAILS_LABEL[kind] || 'Proof';
  const tabs = sections
    .map((t, i) => ({ label: t.label || (i === 0 ? defaultLabel : `Part ${i + 1}`), text: t.lines.join('\n').trim() }))
    .filter((t) => t.text);
  return {
    id: opts.id || ruleSlug(title),
    kind,
    title,
    body: lines.slice(1).join('\n').trim(),
    prose: proseParts.join('\n').trim(),
    ...footer,
    tabs,
    details: tabs.length ? tabs[0].text : '',
    detailsLabel: tabs.length ? tabs[0].label : defaultLabel,
  };
};

// ─── Scanning page text for rule blocks ───

// Every titled `rule_*` block in a string, in order. `_plain` blocks have no title and are skipped.
// → [{ source, kind, id, title, body, details, summary, builton, similar, hasDetails, interactive, nolist }]
export const extractRules = (text) => {
  const found = [];
  if (typeof text !== 'string' || text.indexOf('@academic[rule') === -1) return found;
  const re = /@academic\[([\s\S]*?)\]@/g;
  let m;
  while ((m = re.exec(text))) {
    const head = parseAcademicHead(m[1]);
    if (!head) continue;
    const t = parseRuleType(head.type);
    if (!t || t.plain) continue;
    const r = parseRuleBlock(head.content, t.kind, { id: head.opts.id });
    found.push({
      source: 'block',
      kind: r.kind,
      id: r.id,
      title: r.title,
      body: r.body,
      details: r.details,
      detailsLabel: r.detailsLabel,
      tabs: r.tabs,
      summary: r.summary || firstSentence(r.body),
      builton: r.builton,
      similar: r.similar,
      hasDetails: r.tabs.length > 0,
      interactive: false,
      nolist: head.opts.nolist === 'true',
    });
  }
  return found;
};

// `<Rule kind="…" id="…" title="…" summary="…">` React elements written in page source.
// Only string-literal props are read. A <Rule.Details> child marks the rule interactive.
export const extractJsxRules = (text) => {
  const found = [];
  if (typeof text !== 'string' || text.indexOf('<Rule') === -1) return found;
  const re = /<Rule(?=[\s>])([\s\S]*?)(<\/Rule>|\/>)/g;
  let m;
  while ((m = re.exec(text))) {
    const chunk = m[1];
    const prop = (name) => {
      const p = chunk.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|\\{\`([^\`]*)\`\\})`));
      return p ? (p[1] ?? p[2] ?? p[3]) : '';
    };
    const title = prop('title');
    if (!title) continue;
    const kind = RULE_KINDS.includes(prop('kind')) ? prop('kind') : 'rule';
    const hasDetails = chunk.includes('<Rule.Details');
    const tabLabels = [...chunk.matchAll(/<Rule\.Details(?:\s+label=(?:"([^"]*)"|'([^']*)'))?/g)]
      .map((d, i) => d[1] ?? d[2] ?? (i === 0 ? (prop('detailsLabel') || RULE_DETAILS_LABEL[kind]) : `Part ${i + 1}`));
    found.push({
      source: 'jsx',
      kind,
      id: prop('id') || ruleSlug(title),
      title,
      body: '',
      details: '',
      detailsLabel: prop('detailsLabel') || RULE_DETAILS_LABEL[kind],
      tabs: tabLabels.map((label) => ({ label, text: '' })),
      summary: prop('summary'),
      builton: [],
      similar: [],
      hasDetails,
      interactive: hasDetails,
      nolist: /\bnolist(?:=\{true\})?[\s>]/.test(chunk),
    });
  }
  return found;
};

// ─── <Theorem> elements: data comes from the rules data files ───

// `<Theorem id="…" />` elements written in page source. Only a string-literal id is read.
// → [{ id, pos }]
export const extractTheoremIds = (text) => {
  const found = [];
  if (typeof text !== 'string' || text.indexOf('<Theorem') === -1) return found;
  const re = /<Theorem(?=[\s/>])([^>]*?)\/?>/g;
  let m;
  while ((m = re.exec(text))) {
    const p = m[1].match(/\bid=(?:"([^"]*)"|'([^']*)')/);
    if (p) found.push({ id: p[1] ?? p[2], pos: m.index });
  }
  return found;
};

// A rule of a data file (app/api/db/rules/…) → the entry <Theorem> renders.
// Lesson-only parts are in the rule's `display` field: { lead?, statements, tabs? }.
// Without `display` the rule's `statement` is shown as a single card.
// No undefined values: the result goes through getStaticProps.
export const theoremEntry = (rule) => {
  const d = rule.display || {};
  const e = {
    id: rule.id,
    kind: RULE_KINDS.includes(rule.kind) ? rule.kind : 'rule',
    title: rule.name || rule.title || '',
    statements: Array.isArray(d.statements) && d.statements.length ? d.statements : [{ text: rule.statement || '' }],
    builtOn: rule.builtOn || [],
    similar: rule.similar || [],
  };
  if (d.lead) e.lead = d.lead;
  if (Array.isArray(d.tabs) && d.tabs.length) e.tabs = d.tabs;
  if (rule.summary) e.summary = rule.summary;
  if (rule.nolist) e.nolist = true;
  return e;
};

// A <Theorem> entry as a list item. Its strings are real JS strings (no doubled backslashes).
export const theoremEntryRule = (e) => {
  const statements = e.statements || [];
  const tabTitles = [...new Set([
    ...statements.flatMap((s) => (s.tabs || []).map((t) => t.title)),
    ...(e.tabs || []).map((t) => t.title),
  ])];
  return {
    source: 'theorem',
    kind: RULE_KINDS.includes(e.kind) ? e.kind : 'rule',
    id: e.id,
    title: e.title,
    body: '',
    details: '',
    detailsLabel: '',
    tabs: tabTitles.map((label) => ({ label, text: '' })),
    summary: e.summary || (statements.length === 1 ? statements[0].text : (e.lead || '')),
    builton: e.builtOn || [],
    similar: e.similar || [],
    hasDetails: tabTitles.length > 0,
    interactive: true,
    nolist: Boolean(e.nolist),
  };
};

// Where a piece of page text is rendered.
// Section text is written in `sectionsContent.objN.<key>` template literals and placed by the
// page layout through `sectionsContent.objN.<key>` references, so its place in the file is not its
// place on the page. For a position inside such a literal this returns the position of the reference.
// Anything else keeps its own position.
const renderPosition = (text) => {
  const keys = [...text.matchAll(/(\w+)\s*:\s*`/g)].map((m) => ({ key: m[1], start: m.index, open: m.index + m[0].length }));
  const objs = [...text.matchAll(/\b(obj\w+)\s*:\s*\{/g)].map((m) => ({ obj: m[1], start: m.index }));
  const last = (list, pos) => { let hit = null; for (const x of list) { if (x.start < pos) hit = x; else break; } return hit; };
  const refs = new Map();
  return (pos) => {
    if (pos === Infinity) return [Infinity, 0];
    const k = last(keys, pos);
    if (!k || /(^|[^\\])`/.test(text.slice(k.open, pos))) return [pos, 0];
    const o = last(objs, k.start);
    if (!o) return [pos, 0];
    const name = `sectionsContent.${o.obj}.${k.key}`;
    if (!refs.has(name)) {
      const m = new RegExp(`sectionsContent\\.${o.obj}\\.${k.key}(?!\\w)`).exec(text);
      refs.set(name, m ? m.index : -1);
    }
    const ref = refs.get(name);
    return ref === -1 ? [pos, 0] : [ref, pos];
  };
};

// Rules of one page source, unique by id, without commented-out code, in the order the page shows them.
// theorems: { id: entry } for the <Theorem id="…"> elements of the page (entries from theoremEntry).
export const pageRules = (source, { theorems = {} } = {}) => {
  const seen = new Set();
  const text = stripComments(source);
  const at = (needle) => { const i = text.indexOf(needle); return i === -1 ? Infinity : i; };
  const place = renderPosition(text);
  const items = [
    ...extractRules(text).map((r) => ({ r, pos: at(`id:${r.id}`) })),
    ...extractJsxRules(text).map((r) => ({ r, pos: at(`id="${r.id}"`) })),
    ...extractTheoremIds(text).filter((t) => theorems[t.id]).map((t) => ({ r: theoremEntryRule(theorems[t.id]), pos: t.pos })),
  ];
  return items
    .map((x, i) => ({ ...x, i, at: place(x.pos) }))
    .sort((a, b) => (a.at[0] - b.at[0]) || (a.at[1] - b.at[1]) || (a.i - b.i))
    .map((x) => x.r)
    .filter((r) => !seen.has(r.id) && seen.add(r.id));
};

// Ids of the <Theorem id="..."> widgets on a page (comments removed). Their data lives in the rules
// files (app/api/db/rules/<section>/), not on the page; the page only places them.
export const pageTheoremIds = (raw) =>
  [...stripComments(String(raw || '')).matchAll(/<Theorem\b[^>]*?\bid="([^"]+)"/g)].map((m) => m[1]);
