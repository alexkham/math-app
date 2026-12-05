// Theorem.jsx
// A theorem (or lemma, corollary, axiom, rule) for lesson pages.
// Each statement is a pair of blocks:
//   1. the statement block: the statement text (with the condition, when the theorem has one statement);
//   2. its buttons block: one button per tab, always visible, each with a plus sign (minus when open).
//      The first tab is open at first. A click on another button opens that tab; a click on the open button closes it.
//      Arrows at the bottom of each tab lead to the previous and the next tab.
//      Lesson pages use these tabs, in this order: Meaning, Example, Watch out (each only when it has content).
// A theorem with several statements is a stack of such pairs: every statement has its own content.
// To keep several points together in one block with shared buttons, write them in ONE statement:
//   text: 'intro line\n(a) first point;\n(b) second point.'   lines starting with (a), (b), (i), (1) become a labelled list.
// Everything in a buttons block is optional and comes only from data.
//
// Props:
//   id, data        the theorem's id and the pageTheorems object from getStaticProps
//   entry           a ready entry instead of id + data (demos)
//   components      { Name: Component } for tab content given by name
//   variant         color of the statement block: 'blue' (default) | 'cream' | 'mint' | 'lavender' | 'navy'
//
// Entry:
//   {
//     id, kind,                     kind: 'theorem' | 'lemma' | 'corollary' | 'claim' | 'axiom' | 'rule'
//     title,
//     lead?,                        the condition: "Let $A$ be an $n \times n$ matrix. Then"
//     statements: [{
//       label?,                     '(a)', '(b)', … (for a stack of statements)
//       text,                       the statement; may hold a labelled list (see above)
//       tabs?:  [{ title, content }],  this statement's buttons
//       links?: [{ label, url }],      related lessons, shown at the bottom of an open tab
//     }],
//     tabs?:    [{ title, content }],   buttons for the theorem as a whole
//     builtOn?, similar?: [{ label, url }],
//     summary?                      one line for the "Rules on this page" list (default: the single statement or the lead)
//     nolist?                       true -> not listed
//   }
//
// Usage on a lesson page (data comes from the rules data files, through getStaticProps):
//   const { pageRules, pageTheorems } = await getPageRuleData(url)      // app/utils/getPageRules.mjs
//   <Theorem id="transpose-of-product" data={pageTheorems} components={{ MatrixShapes }} />
// The id must be a plain string literal: the server finds the page's theorems by reading the page source.
// `entry={…}` (a ready entry) still works, for demos.
//
// Links added by the system (set by getPageRuleData, not written in the data):
//   listUrl   "All rules on this page"   only when the page has its "Rules on this page" section
//   hubUrl    "Proof and details"        only when the section has a rules hub page
// Links passed with the data: statements[].links, builtOn (Related definitions), similar (Similar).
//
// A tab's `content` is one item or an array of items:
//   'text with $math$ and **bold**'            processed like page content
//   { svg: '<svg …>…</svg>', caption? }       inline SVG
//   { image: '/path.png', alt, caption? }     image
//   { component: 'Name', props: { … } }       a component from the `components` map
//   { component: SomeComponent, props }       or the component itself (inline-authored pages)
// Every tab panel is rendered into the HTML; only the selected one is visible.

import React, { useId, useMemo, useState } from 'react';

import { processContent } from '@/app/utils/contentProcessor';

const C = {
  main: '#2563EB', mainDark: '#1D4ED8', bg: '#E8F0FE', title: '#06357A', soft: '#2563EB1F',
  muted: '#64748b', line: '#D3DFF5', card: '#ffffff', panel: '#FBFCFF', ink: '#1f2937',
};

const KIND_LABEL = { axiom: 'AXIOM', theorem: 'THEOREM', lemma: 'LEMMA', corollary: 'COROLLARY', claim: 'CLAIM', rule: 'RULE' };

// Colors of the statement block. Chosen with the `variant` prop.
export const THEOREM_VARIANTS = {
  blue: { bg: '#E8F0FE', line: '#2563EB', ink: '#1f2937' },
  cream: { bg: '#FFF7E0', line: '#F59E0B', ink: '#1f2937' },
  mint: { bg: '#E3F6F1', line: '#0D9488', ink: '#1f2937' },
  lavender: { bg: '#EFEBFE', line: '#7C3AED', ink: '#1f2937' },
  navy: { bg: '#06357A', line: '#60A5FA', ink: '#ffffff' },
};

// Scoped styles: links and tabs inside a theorem never fall back to browser defaults.
const SCOPE = 'lmc-thm';
const CSS = `
.${SCOPE} a { color: ${C.main}; text-decoration: none; font-weight: 500; border-bottom: 1px solid ${C.main}40; transition: color .12s, border-color .12s; }
.${SCOPE} a:hover { color: ${C.mainDark}; border-bottom-color: ${C.mainDark}; }
.${SCOPE} .thm-statement[data-variant="navy"] a { color: #BFDBFE; border-bottom-color: #BFDBFE80; }
.${SCOPE} .thm-statement[data-variant="navy"] a:hover { color: #fff; border-bottom-color: #fff; }
.${SCOPE} .thm-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px 14px; }
.${SCOPE} .thm-tab { display: inline-flex; align-items: center; gap: 8px; font-family: inherit; font-size: 14px; font-weight: 600; line-height: 1.6; cursor: pointer; border-radius: 8px; padding: 6px 12px 6px 14px; border: 1.5px solid ${C.main}; background: ${C.card}; color: ${C.main}; transition: background .12s, color .12s; }
.${SCOPE} .thm-tab:hover { background: ${C.bg}; }
.${SCOPE} .thm-tab[aria-selected="true"] { background: ${C.main}; color: #fff; }
.${SCOPE} .thm-tab:focus-visible { outline: 2px solid ${C.main}; outline-offset: 2px; }
.${SCOPE} .thm-pm { position: relative; flex: none; width: 16px; height: 16px; border-radius: 50%; background: ${C.bg}; }
.${SCOPE} .thm-pm::before, .${SCOPE} .thm-pm::after { content: ""; position: absolute; left: 50%; top: 50%; background: ${C.main}; border-radius: 1px; }
.${SCOPE} .thm-pm::before { width: 8px; height: 2px; margin: -1px 0 0 -4px; }
.${SCOPE} .thm-pm::after { width: 2px; height: 8px; margin: -4px 0 0 -1px; }
.${SCOPE} .thm-tab[aria-selected="true"] .thm-pm { background: #fff; }
.${SCOPE} .thm-tab[aria-selected="true"] .thm-pm::after { display: none; }
.${SCOPE} .thm-steps { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 10px; border-top: 1px solid ${C.line}; }
.${SCOPE} .thm-step { font-family: inherit; font-size: 13.5px; font-weight: 600; line-height: 1.6; cursor: pointer; border-radius: 8px; padding: 5px 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.main}; transition: background .12s, border-color .12s; }
.${SCOPE} .thm-step:hover { background: ${C.bg}; border-color: ${C.main}; }
.${SCOPE} .thm-step-next { background: ${C.main}; border-color: ${C.main}; color: #fff; }
.${SCOPE} .thm-step-next:hover { background: ${C.mainDark}; border-color: ${C.mainDark}; }
.${SCOPE} .thm-step:focus-visible { outline: 2px solid ${C.main}; outline-offset: 2px; }
.${SCOPE} .thm-link { display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 600; padding: 2px 10px; border-radius: 999px; background: ${C.bg}; border: 1px solid ${C.line}; }
.${SCOPE} .thm-link:hover { background: ${C.soft}; }
.${SCOPE} .thm-figure { margin: 6px 0 10px; text-align: center; }
.${SCOPE} .thm-figure svg, .${SCOPE} .thm-figure img { max-width: 100%; height: auto; }
.${SCOPE} .thm-caption { font-size: 13px; color: ${C.muted}; margin-top: 4px; }
`;

const has = (list) => Array.isArray(list) && list.length > 0;

// One content item, or a list of them.
export const renderContent = (value, components = {}, key = 'c') => {
  if (value == null) return null;
  const list = Array.isArray(value) ? value : [value];
  return list.map((it, i) => {
    const k = `${key}-${i}`;
    if (typeof it === 'string') return <div key={k} style={{ margin: '0 0 8px' }}>{processContent(it)}</div>;
    if (!it || typeof it !== 'object') return null;
    if (it.svg) {
      return (
        <figure key={k} className="thm-figure" style={{ margin: '6px 0 10px' }}>
          <div dangerouslySetInnerHTML={{ __html: it.svg }} />
          {it.caption && <figcaption className="thm-caption">{processContent(it.caption)}</figcaption>}
        </figure>
      );
    }
    if (it.image) {
      return (
        <figure key={k} className="thm-figure" style={{ margin: '6px 0 10px' }}>
          <img src={it.image} alt={it.alt || ''} loading="lazy" />
          {it.caption && <figcaption className="thm-caption">{processContent(it.caption)}</figcaption>}
        </figure>
      );
    }
    if (it.component) {
      const Comp = typeof it.component === 'string' ? components[it.component] : it.component;
      if (!Comp) return <div key={k} style={{ color: '#b91c1c', fontSize: 13 }}>Missing component: {String(it.component)}</div>;
      return <div key={k} style={{ margin: '6px 0 10px' }}><Comp {...(it.props || {})} /></div>;
    }
    return null;
  });
};

// A tab counts only when it has a title and something to show.
const realTabs = (tabs) => (Array.isArray(tabs) ? tabs : []).filter((t) => {
  if (!t || !t.title) return false;
  const c = t.content;
  return Array.isArray(c) ? c.length > 0 : Boolean(c);
});

// The buttons block: one button per tab, always visible. The first tab is open at first.
// tabs: [{ title, content, links? }]. No tabs in the data -> nothing is rendered.
// Every panel is in the HTML; only the selected one is shown.
// All panels have the height of the tallest one, so the arrows stay in place from tab to tab. No scroll bars.
// With two or more tabs, each panel ends with arrows to the previous and the next tab.
const Buttons = ({ tabs: given, components, idBase }) => {
  const tabs = useMemo(() => realTabs(given), [given]);
  const [sel, setSel] = useState(0);
  // Tab content is processed once, not on every click.
  const bodies = useMemo(
    () => tabs.map((t, i) => renderContent(t.content, components, `${idBase}-${i}`)),
    [tabs, components, idBase],
  );
  const titles = useMemo(() => tabs.map((t) => processContent(t.title)), [tabs]);
  if (!tabs.length) return null;
  const open = sel !== null;
  return (
    <div style={{ background: C.card, border: `1px solid ${open ? C.main : C.line}`, borderRadius: 8, overflow: 'hidden', transition: 'border-color .12s' }}>
      <div role="tablist" className="thm-row">
        {tabs.map((t, i) => (
          <button key={`${t.title}-${i}`} type="button" role="tab" className="thm-tab"
            id={`${idBase}-tab-${i}`} aria-controls={`${idBase}-panel-${i}`} aria-selected={sel === i}
            onClick={() => setSel(sel === i ? null : i)}>
            <span>{titles[i]}</span>
            <span className="thm-pm" aria-hidden="true" />
          </button>
        ))}
      </div>
      {/* All panels share one grid cell, so the block is as tall as the tallest tab and the arrows never move.
          Only the selected panel is visible; the others keep their space but are hidden. */}
      <div style={{ display: open ? 'grid' : 'none', gridTemplateColumns: 'minmax(0, 1fr)', borderTop: `1px dashed ${C.line}`, background: C.panel }}>
        {tabs.map((t, i) => (
          <div key={`p-${i}`} role="tabpanel" id={`${idBase}-panel-${i}`} aria-labelledby={`${idBase}-tab-${i}`}
            style={{ gridArea: '1 / 1', minWidth: 0, display: 'flex', flexDirection: 'column', visibility: sel === i ? 'visible' : 'hidden', padding: '12px 14px 14px' }}>
            <div>{bodies[i]}</div>
            {/* Bottom part: lesson links, then the arrows. It sits at the bottom of the panel, away from the content. */}
            {(has(t.links) || tabs.length > 1) && (
              <div style={{ marginTop: 'auto', paddingTop: 18 }}>
                <LessonLinks links={t.links} />
            {tabs.length > 1 && (
              <div className="thm-steps" style={{ marginTop: has(t.links) ? 12 : 0 }}>
                <button type="button" className="thm-step" onClick={() => setSel(i - 1)} style={{ visibility: i > 0 ? 'inherit' : 'hidden' }}>
                  <span aria-hidden="true">&larr; </span>{i > 0 ? titles[i - 1] : null}
                </button>
                <span style={{ fontSize: 12.5, color: C.muted }}>{i + 1} of {tabs.length}</span>
                <button type="button" className="thm-step thm-step-next" onClick={() => setSel(i + 1)} style={{ visibility: i < tabs.length - 1 ? 'inherit' : 'hidden' }}>
                  {i < tabs.length - 1 ? titles[i + 1] : null}<span aria-hidden="true"> &rarr;</span>
                </button>
              </div>
            )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const LessonLinks = ({ links }) => (has(links) ? (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {links.map((l) => <a key={l.url} href={l.url} className="thm-link">{processContent(l.label)}<span aria-hidden="true">&rarr;</span></a>)}
  </div>
) : null);

// Statement text. Lines that start with a label, "(a) …", "(ii) …", "(1) …", become a labelled list;
// other lines are paragraphs.
const LABELLED = /^\(([a-z]{1,4}|\d{1,2})\)\s+(.*)$/;
const StatementText = ({ text, size }) => {
  const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  return lines.map((line, i) => {
    const m = line.match(LABELLED);
    if (!m) return <div key={i} style={{ fontSize: size }}>{processContent(line)}</div>;
    return (
      <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '2px 0' }}>
        <span style={{ flex: 'none', width: '2.2em', fontWeight: 600 }}>({m[1]})</span>
        <div style={{ flex: 1, minWidth: 0 }}>{processContent(m[2])}</div>
      </div>
    );
  });
};

// A statement's tabs, each carrying the statement's lesson links.
const statementTabs = (st) => (st.tabs || []).map((t) => ({ ...t, links: st.links }));
// Per statement, computed once per entry (stable arrays keep the processed tab content).
const entryTabs = (e) => (e.statements || []).map(statementTabs);

const FooterLinks = ({ label, items }) => (has(items) ? (
  <span style={{ marginRight: 18 }}>
    <span style={{ color: C.muted, fontWeight: 600, marginRight: 6 }}>{label}</span>
    {items.map((l, i) => <React.Fragment key={l.url}>{i > 0 && <span style={{ color: C.muted }}> · </span>}<a href={l.url}>{processContent(l.label)}</a></React.Fragment>)}
  </span>
) : null);

const Missing = ({ id }) => (process.env.NODE_ENV === 'production' ? null : (
  <div style={{ margin: '20px 0', padding: '8px 12px', border: '1px dashed #b91c1c', borderRadius: 8, color: '#b91c1c', fontSize: 13 }}>
    Theorem &quot;{id}&quot;: no data. Check the id in the rules data file and pass data={'{pageTheorems}'}.
  </div>
));

const Theorem = ({ id, data, entry, components = {}, variant = 'blue' }) => {
  const e = entry || (data && id ? data[id] : null);
  const uid = useId().replace(/:/g, '');
  const tabsOf = useMemo(() => entryTabs(e || {}), [e]);
  if (!e || e.missing) return <Missing id={id || (e && e.id) || ''} />;
  const statements = e.statements || [];
  const single = statements.length === 1;
  const V = THEOREM_VARIANTS[variant] || THEOREM_VARIANTS.blue;
  const variantName = THEOREM_VARIANTS[variant] ? variant : 'blue';
  const footerItems = has(e.builtOn) || has(e.similar) || Boolean(e.listUrl) || Boolean(e.hubUrl);
  const block = { background: V.bg, color: V.ink, border: `1px solid ${C.line}`, borderLeft: `4px solid ${V.line}`, borderRadius: 8, padding: '12px 14px' };
  return (
    <div id={e.id} className={SCOPE} data-rule="" data-rule-kind={e.kind} data-rule-id={e.id}
      style={{ boxSizing: 'border-box', margin: '20px 0', border: `1px solid ${C.main}`, borderRadius: 10, background: C.card, overflow: 'hidden', lineHeight: 1.6, color: C.ink, scrollMarginTop: 110 }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div style={{ padding: '14px 16px 12px' }}>
        <div style={{ fontWeight: 700, color: C.title, marginBottom: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', color: '#fff', background: C.main, borderRadius: 4, padding: '1px 6px', marginRight: 8, verticalAlign: 1 }}>{KIND_LABEL[e.kind] || 'RULE'}</span>
          {processContent(e.title)}
        </div>
        {/* A stack of statements: the shared condition stands first, in its own block. */}
        {!single && e.lead && (
          <div className="thm-statement" data-variant={variantName} style={{ ...block, marginBottom: 10 }}>{processContent(e.lead)}</div>
        )}
        {statements.map((st, i) => {
          const tabs = tabsOf[i] || [];
          const last = i === statements.length - 1 && !has(e.tabs);
          return (
            <div key={st.label || i} style={{ marginBottom: last ? 0 : 12 }}>
              <div className="thm-statement" data-variant={variantName} style={{ ...block, marginBottom: has(tabs) || has(st.links) ? 8 : 0 }}>
                {single && e.lead && <div style={{ margin: '0 0 4px' }}>{processContent(e.lead)}</div>}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  {st.label && <span style={{ flex: 'none', width: '2.2em', fontWeight: 600 }}>{st.label}</span>}
                  <div style={{ flex: 1, minWidth: 0 }}><StatementText text={st.text} size={single ? '1.05rem' : '1rem'} /></div>
                </div>
              </div>
              <Buttons tabs={tabs} components={components} idBase={`${e.id}-${uid}-s${i}`} />
              {!has(tabs) && <LessonLinks links={st.links} />}
            </div>
          );
        })}
        <Buttons tabs={e.tabs} components={components} idBase={`${e.id}-${uid}-t`} />
      </div>
      {footerItems && (
        <div style={{ display: 'flex', padding: '8px 16px 10px', borderTop: `1px solid ${C.soft}`, fontSize: 12.5, flexWrap: 'wrap', alignItems: 'center', gap: '4px 0' }}>
          <FooterLinks label="Related definitions" items={e.builtOn} />
          <FooterLinks label="Similar" items={e.similar} />
          {e.listUrl && <a href={e.listUrl} style={{ fontWeight: 600, marginRight: 18 }}>All rules on this page &darr;</a>}
          {e.hubUrl && <a href={`${e.hubUrl}#${e.id}`} style={{ marginLeft: 'auto', fontWeight: 600 }}>Proof and details &rarr;</a>}
        </div>
      )}
    </div>
  );
};

export default Theorem;
