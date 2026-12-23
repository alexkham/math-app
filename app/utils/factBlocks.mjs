// factBlocks.mjs
// Pure helpers for `fact` and `fact_card` blocks. No React, no JSX:
// imported by academicBlocks.js, Sections/FactsList, and build-facts-index.mjs.

// ─── Fact blocks: `fact` (Did you know) and `fact_card` (rubric fact) ───
// One palette for both. Change here to retheme every fact element.
export const FACT_COLORS = {
  main: '#185FA5',
  bg: '#E6F1FB',
  title: '#0C447C',
  link: '#185FA5',
  soft: '#185FA51F',
  muted: '#64748b',
};

// Anchor id from a title: 'The $+ C$ of calculus is a kernel' → 'fact-the-c-of-calculus-is-a-kernel'.
// Used when a block has no `id:` option, so every fact can be linked to.
export const factSlug = (title) => {
  const plain = String(title || '')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
  return `fact-${plain || 'item'}`;
};

// 'Label | /url' → { label, url }. A leading '!' on the url is dropped (links are same-tab).
const splitLabelUrl = (value) => {
  const i = value.lastIndexOf('|');
  if (i === -1) return { label: value.trim(), url: '' };
  let url = value.slice(i + 1).trim();
  if (url.startsWith('!')) url = url.slice(1);
  return { label: value.slice(0, i).trim(), url };
};

// Footer lines after `---`:
//   builton: Label | /url     (repeatable)
//   similar: Label | /url     (repeatable)
//   summary: one line for the "Facts on this page" list
//   detailslabel: text of the details toggle (default 'Explanation')
export const parseFactFooter = (text) => {
  const out = { builton: [], similar: [], summary: '', detailsLabel: '' };
  (text || '').split(/\r?\n/).forEach((raw) => {
    const m = raw.trim().match(/^(builton|similar|summary|detailslabel)\s*:\s*(.+)$/i);
    if (!m) return;
    const key = m[1].toLowerCase();
    if (key === 'summary') out.summary = m[2].trim();
    else if (key === 'detailslabel') out.detailsLabel = m[2].trim();
    else out[key].push(splitLabelUrl(m[2]));
  });
  return out;
};

const FACT_SPLIT = /^\s*---\s*$/m;

// A page lists its facts only when it has at least this many.
export const FACTS_MIN = 3;

// Anchor id of the "Facts on this page" section.
export const FACTS_SECTION_ID = 'facts';

// Link from a fact block to the section. Hidden by default; FactsList shows it with a
// style rule, so it appears only on pages that have the section. No client JS.
export const FACT_LIST_LINK_ATTR = 'data-fact-list-link';

// Source text without commented-out code (old page versions are often kept as // lines).
// Block comments are removed only as JSX comments {/* … */} or when they start a line:
// a bare '/*' can appear inside content (e.g. **invertible**/**nonsingular**).
export const stripComments = (text) => String(text || '')
  .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '')
  .replace(/^\s*\/\*[\s\S]*?\*\//gm, '')
  .split(/\r?\n/)
  .filter((line) => !/^\s*\/\//.test(line))
  .join('\n');

// Line that starts the prose a fact is tied to (rendered together in one gray block).
const PROSE_SPLIT = /^\s*===\s*$/m;
// Line that starts the detailed explanation (collapsible inside the fact).
const DETAILS_SPLIT = /^\s*\+\+\+\s*$/m;

// `fact` content, in this order (every part after the body is optional):
//   title / body / --- footer / +++ details / === tied prose
export const parseFactBlock = (content, opts = {}) => {
  const [factPart, ...proseParts] = String(content || '').trim().split(PROSE_SPLIT);
  const [mainPart, ...detailParts] = factPart.trim().split(DETAILS_SPLIT);
  const [main, ...rest] = mainPart.trim().split(FACT_SPLIT);
  const lines = main.trim().split(/\r?\n/);
  const title = lines[0].trim();
  const body = lines.slice(1).join('\n').trim();
  return {
    id: opts.id || factSlug(title),
    title,
    body,
    details: detailParts.join('\n').trim(),
    prose: proseParts.join('\n').trim(),
    ...parseFactFooter(rest.join('\n')),
  };
};

// `fact_card`: line 1 claim, then the surprise line; `---` explanation; `---` footer.
export const parseFactCard = (content, opts = {}) => {
  const parts = String(content || '').trim().split(FACT_SPLIT);
  const lines = parts[0].trim().split(/\r?\n/);
  const title = lines[0].trim();
  return {
    id: opts.id || factSlug(title),
    title,
    surprise: lines.slice(1).join('\n').trim(),
    explanation: (parts[1] || '').trim(),
    ...parseFactFooter(parts.slice(2).join('\n')),
  };
};

// First sentence of a body, never cut inside $...$ math or inside a number like 3.5.
export const firstSentence = (text) => {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  let inMath = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '$') inMath = !inMath;
    if (inMath) continue;
    if ((ch === '.' || ch === '!' || ch === '?') && (i === s.length - 1 || s[i + 1] === ' ')) {
      if (ch === '.') {
        const word = s.slice(0, i).split(' ').pop();
        // An initial (J. J. Sylvester) or a short abbreviation does not end a sentence.
        if (/^[A-Z]$/.test(word) || /^(e\.g|i\.e|etc|vs|cf|Dr|Mr|St|No)$/i.test(word)) continue;
      }
      return s.slice(0, i + 1);
    }
  }
  return s;
};


// ─── Scanning page text for fact blocks ───
// Same option parsing as processContent: type and options before the first
// colon that is not an option's own colon.
const OPTION_COLON = /(?<!width)(?<!align)(?<!cite)(?<!tags)(?<!number)(?<!linkto)(?<!collapsible)(?<!compact)(?<!aside)(?<!id)(?<!nolist):/;

export const parseAcademicHead = (inner) => {
  const splitIndex = inner.search(OPTION_COLON);
  if (splitIndex <= 0) return null;
  const parts = inner.substring(0, splitIndex).split(',');
  const opts = {};
  parts.slice(1).forEach((p) => {
    const i = p.indexOf(':');
    if (i === -1) return;
    opts[p.slice(0, i).trim()] = p.slice(i + 1).trim();
  });
  return { type: parts[0].trim().toLowerCase(), opts, content: inner.substring(splitIndex + 1).trim() };
};

// Every `fact` / `fact_card` block in a string, in order.
// → [{ kind, id, title, summary, builton, similar, nolist }]
export const extractFacts = (text) => {
  const found = [];
  if (typeof text !== 'string' || text.indexOf('@academic[fact') === -1) return found;
  const re = /@academic\[([\s\S]*?)\]@/g;
  let m;
  while ((m = re.exec(text))) {
    const head = parseAcademicHead(m[1]);
    if (!head || (head.type !== 'fact' && head.type !== 'fact_card')) continue;
    const opts = { id: head.opts.id };
    if (head.type === 'fact') {
      const f = parseFactBlock(head.content, opts);
      found.push({ kind: 'fact', id: f.id, title: f.title, body: f.body, details: f.details, summary: f.summary || firstSentence(f.body), builton: f.builton, similar: f.similar, hasDetails: Boolean(f.details), interactive: false, nolist: head.opts.nolist === 'true' });
    } else {
      const f = parseFactCard(head.content, opts);
      found.push({ kind: 'fact_card', id: f.id, title: f.title, body: f.explanation, surprise: f.surprise, hasDetails: false, interactive: false, summary: f.summary || firstSentence(f.explanation || f.surprise), builton: f.builton, similar: f.similar, nolist: head.opts.nolist === 'true' });
    }
  }
  return found;
};

// `<Fact id="…" title="…" summary="…">` and `<FactWidget id="…" title="…" …>` React
// elements written in page source. Only string-literal props are read.
// A <Fact.Details> child marks a <Fact> interactive. For a <FactWidget>, `why` is the
// body, `surprise` is read too, `details` marks it as having details and `media`
// (or `video`) marks it interactive.
export const extractJsxFacts = (text) => {
  const found = [];
  if (typeof text !== 'string' || text.indexOf('<Fact') === -1) return found;
  const re = /<Fact(Widget)?(?=[\s>])([\s\S]*?)(<\/Fact(?:Widget)?>|\/>)/g;
  let m;
  while ((m = re.exec(text))) {
    const isWidget = Boolean(m[1]);
    const chunk = m[2];
    const prop = (name) => {
      const p = chunk.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|\\{\`([^\`]*)\`\\})`));
      return p ? (p[1] ?? p[2] ?? p[3]) : '';
    };
    const title = prop('title');
    if (!title) continue;
    if (isWidget) {
      const why = prop('why');
      // A widget with its own label ('Remark', 'Note', …) is not a fact: keep it out of the lists.
      const label = prop('label');
      const notFact = /\blabel=/.test(chunk) && label.trim().toLowerCase() !== 'fact';
      const hasMedia = /\b(?:media|video)=/.test(chunk);
      found.push({
        kind: 'fact_widget',
        id: prop('id') || factSlug(title),
        title,
        body: why,
        surprise: prop('surprise'),
        details: '',
        summary: prop('summary') || firstSentence(why || prop('surprise')),
        builton: [],
        similar: [],
        hasDetails: /\bdetails=/.test(chunk),
        interactive: hasMedia,
        nolist: notFact || /\bnolist(?:=\{true\})?[\s>]/.test(chunk),
      });
      continue;
    }
    found.push({
      kind: 'fact_jsx',
      id: prop('id') || factSlug(title),
      title,
      body: '',
      details: '',
      summary: prop('summary'),
      builton: [],
      similar: [],
      hasDetails: chunk.includes('<Fact.Details'),
      interactive: chunk.includes('<Fact.Details'),
      nolist: /\bnolist(?:=\{true\})?[\s>]/.test(chunk),
    });
  }
  return found;
};

// Ids of facts placed from the data file, in source order: `<FactWidget id="…" />` elements
// (an id and no title) and `@fact[id]@` markers in lesson text.
export const extractFactWidgetIds = (text) => {
  if (typeof text !== 'string') return [];
  const found = [];
  // <FactWidget id="…" /> elements without a title
  const re = /<FactWidget(?=[\s>])([\s\S]*?)(<\/FactWidget>|\/>)/g;
  let m;
  while ((m = re.exec(text))) {
    const chunk = m[1];
    if (/\btitle=/.test(chunk)) continue;
    const p = chunk.match(/\bid=(?:"([^"]*)"|'([^']*)')/);
    if (p && (p[1] || p[2])) found.push({ at: m.index, id: p[1] || p[2] });
  }
  // @fact[id …]@ markers inside lesson text (placeFacts.jsx)
  const mk = /@fact\[([a-z0-9-]+)/g;
  while ((m = mk.exec(text))) found.push({ at: m.index, id: m[1] });
  return found.sort((x, y) => x.at - y.at).map((f) => f.id);
};

// The card and the widget show the surprise line above "Why it is true". Facts that came
// from page blocks start their explanation with that same sentence: cut it once.
export const splitSurprise = (surprise, explanation) => {
  const s = (surprise || '').trim();
  const e = (explanation || '').trim();
  if (!s || !e) return { surprise: s, explanation: e };
  if (e.startsWith(s)) {
    const rest = e.slice(s.length).trim();
    if (/[.!?]$/.test(s) && rest) return { surprise: s, explanation: rest };
    return { surprise: '', explanation: e };
  }
  const stem = s.replace(/[.!?]+$/, '');
  if (stem && e.startsWith(stem)) return { surprise: '', explanation: e };
  return { surprise: s, explanation: e };
};

// Walks anything a page passes to <Sections>: strings, arrays, plain objects,
// and React elements (through their props). Returns the unique facts in order.
export const collectFactsDeep = (value, limit = 12) => {
  const out = [];
  const seen = new Set();
  const visited = new Set();
  const walk = (v, depth) => {
    if (v == null || depth > limit) return;
    if (typeof v === 'string') {
      extractFacts(v).forEach((f) => {
        if (!seen.has(f.id)) { seen.add(f.id); out.push(f); }
      });
      return;
    }
    if (typeof v !== 'object' || visited.has(v)) return;
    visited.add(v);
    if (Array.isArray(v)) { v.forEach((x) => walk(x, depth + 1)); return; }
    if (v.$$typeof) { walk(v.props, depth + 1); return; }
    Object.keys(v).forEach((k) => { if (k !== '_owner' && k !== '_store') walk(v[k], depth + 1); });
  };
  walk(value, 0);
  return out;
};
