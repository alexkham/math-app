
'use client';
import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ReactDOMServer from 'react-dom/server';
import { FACT_COLORS, FACTS_SECTION_ID, FACT_LIST_LINK_ATTR, parseFactBlock, parseFactCard } from './factBlocks.mjs';
import { RULE_COLORS, RULES_SECTION_ID, RULE_LIST_LINK_ATTR, parseRuleType, parseRuleBlock } from './ruleBlocks.mjs';

// ─── Centralized constants for formula callouts ──────────────
// Change these in one place to retheme all formula callouts.
const FORMULA_CALLOUT_DEFAULTS = {
  minWidth: '60%',                       // grows past this if the formula is wider
  borderColor: '#0040a0',
  background: '#f8f9ff',
  titleColor: '#0040a0',
  dividerColor: '#0040a040',             // colored border with alpha
  formulaPadY: '18px',                   // breathing room around the formula
  formulaPadYSerif: '20px',
  footerText: 'Learn more about this formula:',
  arrow: '\u2192',                       // →
};

// ─── Warning triangle drawn before the title of `pitfall` blocks ───
const PITFALL_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><path d="M12 3.5 22 20.5H2Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r="0.6" fill="#B45309"/></svg>';

// ─── Light bulb drawn before the title of `fact` blocks ───
const FACT_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#0C447C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/></svg>';

// ─── Target drawn at the start of `punchline` bands ───
const PUNCHLINE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#DCE6F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.8" fill="#DCE6F3"/></svg>';

// ─── Centralized constants for "browse all formulas" links ───
// These sit directly under a formula_callout card.
// Negative marginTop pulls them tight against the card above.
const FORMULAS_LINK_DEFAULTS = {
  marginTop: '-14px',
  marginBottom: '24px',
  arrow: '\u2192',

  // L6 (default — ornament: side rules flanking the link)
  ornamentColor: '#4a6da8',
  ornamentRuleColor: '#d1d5db',
  ornamentFontSize: '12px',
  ornamentLetterSpacing: '0.04em',

  // L1 (alternate — plain centered link, no decoration)
  plainColor: '#0040a0',
  plainFontSize: '13px',
};

// ─── Shared parsing helpers for formula blocks ───────────────
// Two authoring conventions exist in the corpus:
//   multi-line  — one field per line (the original convention)
//   single-line — pipe-delimited, e.g.  id|Title|$$formula$$
// Both are accepted. The helpers below normalise them to one shape so the
// renderers never branch on format.

// 'determinant_of_product' → 'Determinant of product'
const humaniseFormulaId = (id) => {
  if (!id) return '';
  const words = id.replace(/[-_]+/g, ' ').trim();
  if (!words) return '';
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const looksLikeUrl = (s) => /^!?(?:\/|https?:\/\/|#)/.test((s || '').trim());

// → { title, formula, url }   url may be '' — the footer row is then suppressed
const parseFormulaCallout = (content) => {
  const lines = content.trim().split(/\r?\n/);

  // Single-line, pipe-delimited:  id|Title|$$formula$$  or  Title|$$formula$$
  if (lines.length === 1 && lines[0].indexOf('|') !== -1) {
    const parts = lines[0].split('|').map((s) => s.trim());
    while (parts.length > 1 && parts[parts.length - 1] === '') parts.pop();

    if (parts.length >= 3) {
      return { title: parts[1], formula: parts.slice(2).join('|'), url: '' };
    }
    if (parts.length === 2) {
      return { title: parts[0], formula: parts[1], url: '' };
    }
    return { title: parts[0] || '', formula: '', url: '' };
  }

  // A single line with no pipes is a bare title — never reuse it as the URL.
  if (lines.length === 1) {
    return { title: lines[0].trim(), formula: '', url: '' };
  }

  // Multi-line:  Title / formula… / URL
  const title = lines[0].trim();
  let url = lines[lines.length - 1].trim();
  let formula;

  if (looksLikeUrl(url)) {
    formula = lines.slice(1, -1).join('\n');
    if (url.startsWith('!')) url = url.substring(1);
  } else {
    formula = lines.slice(1).join('\n');
    url = '';
  }

  return { title, formula, url };
};

// → { label, url }
const parseFormulasLink = (content) => {
  const lines = content.trim().split(/\r?\n/);

  // Single-line URL only — derive the label from the fragment.
  if (lines.length === 1 && looksLikeUrl(lines[0])) {
    let url = lines[0].trim();
    if (url.startsWith('!')) url = url.substring(1);
    const hash = url.indexOf('#');
    const label = hash !== -1
      ? humaniseFormulaId(url.substring(hash + 1))
      : 'Browse all formulas';
    return { label, url };
  }

  // Single line that is not a URL — a label with nowhere to point.
  if (lines.length === 1) {
    return { label: lines[0].trim(), url: '' };
  }

  // Multi-line:  Label / URL
  let url = lines[lines.length - 1].trim();
  if (url.startsWith('!')) url = url.substring(1);
  return { label: lines[0].trim(), url };
};

export const renderAcademicBlockHTML = (
  content,
  blockType,
  customWidth = null,
  customAlign = null,
  customOpts = {}
) => {
  const type = (blockType || 'theorem').toLowerCase();

  const {
    cite = null,
    tags = null,
    number = null,
    linkto = null,
    collapsible = false,
    compact = false,
    aside = false,
  } = customOpts;

  const styles = {
    // Original
    theorem:    { border: '2px solid #0040a0', background: '#f8f9ff', color: '#0040a0', label: 'Theorem' },
    definition: { border: '2px solid #006000', background: '#f0fff0', color: '#006000', label: 'Definition' },
    lemma:      { border: '2px solid #800060', background: '#fff8ff', color: '#800060', label: 'Lemma' },
    example:    { border: '2px solid #404080', borderLeft: '8px solid #404080', background: '#f6f6f7', color: '#404080', label: 'Example' },
    proof:      { border: '1px solid #505050', background: '#fafafa', color: '#505050', label: 'Proof' },

    // Thick-left
    thick_left_theorem:    { border: '1px solid #0040a0', borderLeft: '10px solid #0040a0', background: '#f8f9ff', color: '#0040a0', label: 'Theorem' },
    thick_left_definition: { border: '1px solid #006000', borderLeft: '10px solid #006000', background: '#f0fff0', color: '#006000', label: 'Definition' },
    thick_left_lemma:      { border: '1px solid #800060', borderLeft: '10px solid #800060', background: '#fff8ff', color: '#800060', label: 'Lemma' },
    thick_left_example:    { border: '1px solid #404080', borderLeft: '10px solid #404080', background: '#f8f8ff', color: '#404080', label: 'Example' },
    thick_left_proof:      { border: '1px solid #505050', borderLeft: '10px solid #505050', background: '#fafafa', color: '#505050', label: 'Proof' },

    // Color
    gray:   { border: '1px solid #6c757d', borderLeft: '1px solid #6c757d', background: '#e2e3e5', color: '#383d41', label: 'Note' },
    yellow: { border: '1px solid #ffc107', borderLeft: '1px solid #ffc107', background: '#fff3cd', color: '#856404', label: 'Pitfall' },

    // Augmented
    corollary:  { border: '1px solid #7c3aed', borderLeft: '6px solid #7c3aed', background: '#faf5ff', color: '#7c3aed', label: 'Corollary' },
    remark:     { border: 'none', borderLeft: '3px solid #cbd5e1', background: 'transparent', color: '#475569', label: 'Remark', italic: true },
    warning:    { border: '1px solid #dc2626', background: '#fef2f2', color: '#dc2626', label: '\u26a0 Warning' },
    tip:        { border: '1px solid #0d9488', background: '#f0fdfa', color: '#0d9488', label: '\u2713 Tip' },
    exercise:   { border: '1px solid #ea580c', background: '#fff7ed', color: '#ea580c', label: 'Exercise' },
    solution:   { border: '1px dashed #ea580c', background: '#fffbf5', color: '#ea580c', label: 'Solution', tightTop: true },
    intuition:  { border: '1px solid #f59e0b', background: '#fffbeb', color: '#b45309', label: '\ud83d\udca1 Intuition' },
    recall:     { border: '1px dashed #2563eb', background: '#eff6ff', color: '#2563eb', label: '\u21a9 Recall' },

    // Common mistakes \u2014 site amber, thin border all round; `pitfall` shows the triangle, `pitfall_plain` does not
    pitfall:       { border: '1px solid #B45309', background: '#FDF3E3', color: '#B45309', label: 'Pitfall', icon: PITFALL_ICON },
    pitfall_plain: { border: '1px solid #B45309', background: '#FDF3E3', color: '#B45309', label: 'Pitfall' },

    // Surprising true statements — light blue side box with a bulb; meant for `,aside:true`
    fact:          { border: '1px solid #185FA5', background: '#E6F1FB', color: '#0C447C', label: 'Did you know', icon: FACT_ICON },

    // Notation variants (7 color options for mathematical notation entries)
    notation_slate:    { border: '1px solid #5b7ca3', borderLeft: '6px solid #5b7ca3', background: '#eef2f7',    color: '#3f5c7e', label: 'Notation' },
    notation_teal:     { border: '1px solid #14b8a6', borderLeft: '6px solid #14b8a6', background: '#f0fdfa',    color: '#0f766e', label: 'Notation' },
    notation_lavender: { border: '1px solid #a78bfa', borderLeft: '6px solid #a78bfa', background: '#f5f3ff',    color: '#6d28d9', label: 'Notation' },
    notation_beige:    { border: '1px solid #d4a373', borderLeft: '6px solid #d4a373', background: '#faf5ef',    color: '#8b5e34', label: 'Notation' },
    notation_mono:     { border: '1px solid #94a3b8', borderLeft: '6px solid #94a3b8', background: '#f8fafc',    color: '#475569', label: 'Notation', mono: true },
    notation_indigo:   { border: '1px solid #6366f1', borderLeft: '6px solid #6366f1', background: 'transparent', color: '#4338ca', label: 'Notation' },
    notation_stone:    { border: '1px solid #a8a29e', borderLeft: '6px solid #a8a29e', background: '#fafaf9',    color: '#57534e', label: 'Notation' },
  };

  // Alias: bare `notation` defaults to beige (the user's favorite).
  styles.notation = styles.notation_beige;

  const processInline = (line) => {
    let out = line;
    out = out.replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;');
    out = out.replace(/\$\$([\s\S]*?)\$\$/g, (m, math) =>
      ReactDOMServer.renderToString(<BlockMath math={math.trim()} />)
    );
    out = out.replace(/\$([\s\S]*?)\$/g, (m, math) =>
      ReactDOMServer.renderToString(<InlineMath math={math.trim()} />)
    );
    out = out.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\[([^\]]+)\]\((!?)([^)]+)\)/g, (m, text, sameTab, url) => {
      const cleanUrl = sameTab ? url.substring(1) : url;
      let finalUrl = sameTab ? (cleanUrl.startsWith('/') ? cleanUrl : `/${cleanUrl}`) : url;
      // In-page anchor, e.g. [Details](!#pitfalls): keep it as "#pitfalls".
      if (sameTab && url.startsWith('#')) finalUrl = url;
      return `<a href="${finalUrl}" ${!sameTab ? 'target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`;
    });
    out = out.replace(
      /@\[([^\]]+)\]@/g,
      '<span style="background-color: rgba(175, 184, 193, 0.2); padding: 0.2em 0.4em; border-radius: 6px; font-family: ui-monospace, monospace; font-size: 95%; color: black; font-weight: 300;">$1</span>'
    );
    return out;
  };

  const processAcademicContent = (text) => {
    if (!text) return '';
    const lines = text.split(/\r?\n/);
    return lines
      .map((rawLine) => {
        const trimmed = rawLine.trim();
        if (!trimmed) return '<div style="height: 0.6em;"></div>';
        let isCentered = false;
        let line = rawLine;
        if (trimmed.startsWith('<center>') && trimmed.endsWith('</center>')) {
          isCentered = true;
          line = trimmed.slice(8, -9);
        }
        const inner = processInline(line);
        const align = isCentered ? 'text-align: center;' : '';
        return `<div style="margin: 0 0 0.5em; ${align}">${inner}</div>`;
      })
      .join('');
  };

  // Like processAcademicContent, plus lists: lines starting with "- " form a bulleted list,
  // lines starting with "1. ", "2. " … a numbered list, and lines starting with "(a) ", "(b) " …
  // or "(i) ", "(ii) " … a labelled list. Used by rule blocks only.
  const processListContent = (text) => {
    if (!text) return '';
    const out = [];
    let list = null; // { tag, items }
    const flush = () => {
      if (!list) return;
      if (list.tag === 'lbl') {
        out.push(`<ol style="list-style:none;margin:4px 0 8px;padding-left:2.2em;">${list.items.map((it) => `<li style="margin:0 0 3px;text-indent:-2.2em;"><span style="display:inline-block;width:2.2em;text-indent:0;">${it.label}</span>${processInline(it.text)}</li>`).join('')}</ol>`);
        list = null;
        return;
      }
      const style = list.tag === 'ol' ? 'margin:4px 0 8px;padding-left:1.6em;' : 'margin:4px 0 8px;padding-left:1.3em;';
      out.push(`<${list.tag} style="${style}">${list.items.map((it) => `<li style="margin:0 0 3px;">${processInline(it)}</li>`).join('')}</${list.tag}>`);
      list = null;
    };
    text.split(/\r?\n/).forEach((raw) => {
      const t = raw.trim();
      const bullet = t.match(/^-\s+(.*)$/);
      const num = t.match(/^\d+\.\s+(.*)$/);
      // (a), (b), … or (i), (ii), … — a labelled list, as in textbooks. "(a) ⇒ (b)" lines stay text.
      const lab = t.match(/^\(([a-z]|[ivx]+)\)\s+(?![⇒⇐⇔])(.*)$/);
      if (bullet || num || lab) {
        const tag = bullet ? 'ul' : num ? 'ol' : 'lbl';
        if (!list || list.tag !== tag) { flush(); list = { tag, items: [] }; }
        list.items.push(lab ? { label: `(${lab[1]})`, text: lab[2] } : (bullet || num)[1]);
        return;
      }
      flush();
      out.push(processAcademicContent(raw));
    });
    flush();
    return out.join('');
  };

  // ─── Formula callout variants (R2 sans-serif, R6 serif centered) ───
  // Content convention (3 lines):
  //   Line 1:  Title (formula name)
  //   Line 2:  Formula (block math, $$...$$)
  //   Line 3:  URL of the full reference entry (e.g. /functions/formulas#composition_of_functions)
  //
  // If the formula spans multiple lines, everything between line 1 and the last line is treated as the formula body.
  // The URL line may be prefixed with `!` (same-tab convention) — it is stripped if present.
  if (type === 'formula_callout' || type === 'formula_callout_serif') {
    const isSerif = type === 'formula_callout_serif';

    // Accepts the multi-line form and the pipe-delimited single-line form.
    const parsed = parseFormulaCallout(content);
    const urlRaw = parsed.url;

    const titleProcessed = processInline(parsed.title);
    const formulaProcessed = processInline(parsed.formula);

    // Width: default behavior is min-width 60% + width fit-content (grows past 60% only when content demands).
    // A user override via ,width: forces an explicit width.
    const widthRule = customWidth
      ? `width: ${customWidth}; max-width: ${customWidth};`
      // Never wider than the text column: a formula that does not fit scrolls sideways inside the box.
      : `min-width: ${FORMULA_CALLOUT_DEFAULTS.minWidth}; width: fit-content; max-width: 100%; overflow-x: auto; overflow-y: hidden;`;

    // Alignment: default centered. ,align:left or ,align:right overrides.
    let marginRule = 'margin: 20px auto;';
    if (customAlign === 'left') marginRule = 'margin: 20px 0;';
    if (customAlign === 'right') marginRule = 'margin: 20px 0 20px auto;';

    const titleStyle = isSerif
      ? `font-weight: bold; margin: 0 0 14px; color: ${FORMULA_CALLOUT_DEFAULTS.titleColor}; font-size: 1.2rem; line-height: 1.3; text-align: center; padding-bottom: 10px; border-bottom: 1px solid ${FORMULA_CALLOUT_DEFAULTS.dividerColor}; font-family: Georgia, 'Times New Roman', serif;`
      : `font-weight: bold; margin: 0 0 16px; color: ${FORMULA_CALLOUT_DEFAULTS.titleColor}; font-size: 1.05rem; line-height: 1.4; padding-bottom: 8px; border-bottom: 1px solid ${FORMULA_CALLOUT_DEFAULTS.dividerColor};`;

    const formulaPadY = isSerif
      ? FORMULA_CALLOUT_DEFAULTS.formulaPadYSerif
      : FORMULA_CALLOUT_DEFAULTS.formulaPadY;

    // The footer row exists only when the callout carries its own URL. Pages
    // using the single-line form supply the link with a sibling
    // @academic[formulas_link:…]@ block, so an empty row here would duplicate it.
    const footerHTML = urlRaw
      ? `<div style="margin-top: 12px; padding-top: 8px; border-top: 1px solid ${FORMULA_CALLOUT_DEFAULTS.dividerColor}; font-size: 13px;">
          ${FORMULA_CALLOUT_DEFAULTS.footerText} <a href="${urlRaw}" style="color: ${FORMULA_CALLOUT_DEFAULTS.titleColor}; text-decoration: none; font-weight: 500;">${titleProcessed} ${FORMULA_CALLOUT_DEFAULTS.arrow}</a>
        </div>`
      : '';

    return `
      <div style="
        display: block;
        box-sizing: border-box;
        ${marginRule}
        padding: 16px 18px;
        border-radius: 8px;
        border: 2px solid ${FORMULA_CALLOUT_DEFAULTS.borderColor};
        background-color: ${FORMULA_CALLOUT_DEFAULTS.background};
        font-size: 1rem;
        line-height: 1.6;
        ${widthRule}
      ">
        <div style="${titleStyle}">${titleProcessed}</div>
        <div style="font-size: 1em; line-height: 1.6; padding: ${formulaPadY} 0;">${formulaProcessed}</div>
        ${footerHTML}
      </div>
    `.trim();
  }

  // ─── "Browse all formulas" link variants ─────────────────────
  // Designed to sit directly under a formula_callout card.
  // Negative top margin pulls the link tight against the card above.
  //
  // Content convention (2 lines):
  //   Line 1:  Label text (e.g. "Browse all functions formulas")
  //   Line 2:  URL (optional leading `!` is stripped)
  //
  // Types:
  //   formulas_link           — L6 default: ornament style, link flanked by horizontal side rules
  //   formulas_link_ornament  — alias of formulas_link (kept for backward compat)
  //   formulas_link_plain     — L1: plain centered link, no decoration
  if (
    type === 'formulas_link' ||
    type === 'formulas_link_ornament' ||
    type === 'formulas_link_plain'
  ) {
    const isPlain = type === 'formulas_link_plain';

    // Accepts `Label \n URL` and a bare URL on a single line.
    const parsedLink = parseFormulasLink(content);
    const urlRaw = parsedLink.url;

    const labelProcessed = processInline(parsedLink.label);

    if (isPlain) {
      // L1 — plain centered link, no decoration
      return `
        <div style="
          text-align: center;
          margin: ${FORMULAS_LINK_DEFAULTS.marginTop} 0 ${FORMULAS_LINK_DEFAULTS.marginBottom};
        ">
          <a href="${urlRaw}" style="
            color: ${FORMULAS_LINK_DEFAULTS.plainColor};
            text-decoration: none;
            font-size: ${FORMULAS_LINK_DEFAULTS.plainFontSize};
          ">${labelProcessed} ${FORMULAS_LINK_DEFAULTS.arrow}</a>
        </div>
      `.trim();
    }

    // L6 — ornament (default for formulas_link and formulas_link_ornament)
    return `
      <div style="
        display: flex;
        align-items: center;
        gap: 12px;
        margin: ${FORMULAS_LINK_DEFAULTS.marginTop} 0 ${FORMULAS_LINK_DEFAULTS.marginBottom};
      ">
        <span style="flex: 1; height: 1px; background: ${FORMULAS_LINK_DEFAULTS.ornamentRuleColor};"></span>
        <a href="${urlRaw}" style="color: ${FORMULAS_LINK_DEFAULTS.ornamentColor}; text-decoration: none; font-size: ${FORMULAS_LINK_DEFAULTS.ornamentFontSize}; letter-spacing: ${FORMULAS_LINK_DEFAULTS.ornamentLetterSpacing};">${labelProcessed} ${FORMULAS_LINK_DEFAULTS.arrow}</a>
        <span style="flex: 1; height: 1px; background: ${FORMULAS_LINK_DEFAULTS.ornamentRuleColor};"></span>
      </div>
    `.trim();
  }

  // ─── Fact-like block: shared by `fact` and titled `rule_*` blocks ───
  //   standalone  full-width block (default)
  //   tied        the prose after `===` and the block side by side in one light gray block,
  //               so the reader sees which text the block belongs to
  //   Content: title / body / `---` footer / `+++` details / `===` prose (all optional after body)
  //   Options: id, collapsible (standalone only), width. `aside` is ignored.
  //   cfg: colors, titleHTML, dataAttr, detailsAttr, listAttr, sectionId, listLabel, detailsLabel
  const renderFactLike = (f, cfg) => {
    const C = cfg.colors;
    const titleHTML = cfg.titleHTML;
    const content = cfg.lists ? processListContent : processAcademicContent;
    const bodyHTML = content(f.body);
    const linkHTML = (l) => (l.url
      ? `<a href="${l.url}" style="color:${C.link};text-decoration:none;">${processInline(l.label)}</a>`
      : `<span>${processInline(l.label)}</span>`);
    const row = (label, items) => (items.length
      ? `<div><span style="color:${C.muted};font-weight:600;margin-right:6px;">${label}</span>${items.map(linkHTML).join(' &middot; ')}</div>`
      : '');
    const hasFooter = f.builton.length > 0 || f.similar.length > 0;
    const anchor = `id="${f.id}" ${cfg.dataAttr}="${f.id}"`;
    const scroll = 'scroll-margin-top:110px;';
    // Hidden unless the page has the list section (see FactsList).
    const listLink = (pad) => `<div ${cfg.listAttr} style="display:none;${pad}font-size:12.5px;line-height:1.6;"><a href="#${cfg.sectionId}" style="color:${C.link};text-decoration:none;font-weight:600;">${cfg.listLabel} \u2193</a></div>`;

    // Details (after `+++`): text, math, display math, links, SVG. Closed by default.
    // SVG blocks are kept whole (not split into lines).
    const richHTML = (text) => {
      const svgs = [];
      const held = String(text).replace(/<svg[\s\S]*?<\/svg>/g, (m) => { svgs.push(m); return `__FACT_SVG_${svgs.length - 1}__`; });
      return content(held).replace(/__FACT_SVG_(\d+)__/g, (m, i) => `<div style="margin:8px 0;text-align:center;">${svgs[Number(i)]}</div>`);
    };
    const detailsHTML = (pad) => (f.details
      ? `<details ${cfg.detailsAttr} style="border-top:1px dashed ${C.main};background:#ffffff;"><summary style="list-style:none;cursor:pointer;padding:10px ${pad};font-size:13.5px;font-weight:700;color:${C.link};display:flex;justify-content:space-between;align-items:center;"><span>${processInline(f.detailsLabel || cfg.detailsLabel)}</span><span style="font-size:12px;">\u25bc</span></summary><div style="padding:0 ${pad} 14px;">${richHTML(f.details)}</div></details>`
      : '');

    // Several details sections (rules: `+++ Label` lines) → tabs. No client JS: one radio input per tab,
    // plus a closed state; a style rule scoped to this block shows the checked panel. Every panel is in the HTML.
    const tabsHTML = (pad) => {
      const key = String(f.id).replace(/[^A-Za-z0-9_-]/g, '-');
      const scope = `[data-tabs-of="${key}"]`;
      const rid = (i) => `${key}--tab-${i}`;
      const n = f.tabs.length;
      const css = [
        `${scope}>input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none;}`,
        `${scope} .ft-bar{display:flex;align-items:center;gap:4px;padding:0 ${pad};}`,
        `${scope} .ft-tab{padding:10px 10px 8px;font-size:13.5px;font-weight:700;color:#64748b;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;}`,
        `${scope} .ft-tab:hover{color:${C.link};}`,
        `${scope} .ft-toggle{margin-left:auto;font-size:12px;color:${C.link};cursor:pointer;padding:10px 0 10px 10px;}`,
        `${scope} .ft-close{display:none;}`,
        `${scope} .ft-panel{display:none;padding:12px ${pad} 14px;}`,
        `${scope}>input:not([id="${rid(0)}"]):checked~.ft-bar{border-bottom:1px solid #E5E7EB;}`,
        `${scope}>input:not([id="${rid(0)}"]):checked~.ft-bar .ft-open{display:none;}`,
        `${scope}>input:not([id="${rid(0)}"]):checked~.ft-bar .ft-close{display:inline;}`,
        `${scope}>input:focus-visible~.ft-bar{outline:2px solid ${C.soft};}`,
        ...f.tabs.map((t, i) => `${scope}>[id="${rid(i + 1)}"]:checked~.ft-bar [for="${rid(i + 1)}"]{color:${C.link};border-bottom-color:${C.main};}${scope}>[id="${rid(i + 1)}"]:checked~.ft-p${i + 1}{display:block;}`),
      ].join('');
      const inputs = [`<input type="radio" name="${key}--tabs" id="${rid(0)}" checked aria-label="Close">`]
        .concat(f.tabs.map((t, i) => `<input type="radio" name="${key}--tabs" id="${rid(i + 1)}" aria-label="${String(t.label).replace(/"/g, '&quot;')}">`))
        .join('');
      const bar = `<div class="ft-bar">${f.tabs.map((t, i) => `<label class="ft-tab" for="${rid(i + 1)}">${processInline(t.label)}</label>`).join('')}`
        + `<label class="ft-toggle ft-open" for="${rid(1)}" title="Open">\u25bc</label><label class="ft-toggle ft-close" for="${rid(0)}" title="Close">\u25b2</label></div>`;
      const panels = f.tabs.map((t, i) => `<div class="ft-panel ft-p${i + 1}">${richHTML(t.text)}</div>`).join('');
      return `<div ${cfg.detailsAttr} data-tabs-of="${key}" data-tab-count="${n}" style="border-top:1px dashed ${C.main};background:#ffffff;"><style>${css}</style>${inputs}${bar}${panels}</div>`;
    };
    const detailsPart = (pad) => (Array.isArray(f.tabs) && f.tabs.length > 1 ? tabsHTML(pad) : detailsHTML(pad));

    // ── tied: prose on the left, fact on the right, one gray block ──
    if (f.prose) {
      const proseHTML = processAcademicContent(f.prose);
      const footer = `<div style="padding:8px 14px 10px;background:rgba(255,255,255,0.6);border-top:1px solid ${C.soft};font-size:12.5px;line-height:1.6;">${row('Related definitions', f.builton)}${row('Similar', f.similar)}${listLink('')}</div>`;
      return `
      <div ${anchor} style="display:flex;flex-wrap:wrap;gap:16px;align-items:stretch;box-sizing:border-box;margin:20px 0;padding:14px;border-radius:8px;border:1px solid #E5E7EB;background:#F3F4F6;line-height:1.6;${scroll}">
        <div style="flex:1 1 320px;min-width:0;">${proseHTML}</div>
        <div style="flex:0 1 360px;min-width:240px;box-sizing:border-box;border-radius:8px;border:1px solid ${C.main};background:${C.bg};font-size:14px;overflow:hidden;align-self:flex-start;">
          <div style="padding:12px 14px 10px;">
            <div style="font-weight:bold;color:${C.title};margin-bottom:6px;">${titleHTML}</div>
            <div>${bodyHTML}</div>
          </div>
          ${detailsPart('14px')}
          ${footer}
        </div>
      </div>
    `.trim();
    }

    // ── standalone: full width ──
    const widthRuleF = customWidth && !aside ? `width:${customWidth};max-width:100%;` : 'width:100%;';
    let marginRuleF = customWidth && !aside ? 'margin:20px auto;' : 'margin:20px 0;';
    if (customWidth && !aside && customAlign === 'left') marginRuleF = 'margin:20px 0;';
    if (customWidth && !aside && customAlign === 'right') marginRuleF = 'margin:20px 0 20px auto;';
    const footerHTML = hasFooter
      ? `<div style="padding:8px 18px 10px;background:rgba(255,255,255,0.6);border-top:1px solid ${C.soft};font-size:12.5px;line-height:1.6;display:flex;flex-wrap:wrap;gap:4px 22px;">${row('Related definitions', f.builton)}${row('Similar', f.similar)}${listLink('')}</div>`
      : listLink('padding:0 18px 12px;');

    if (collapsible) {
      return `
      <details ${anchor} style="display:block;box-sizing:border-box;${marginRuleF}padding:0;border-radius:8px;border:1px solid ${C.main};background:${C.bg};overflow:hidden;line-height:1.6;${widthRuleF}${scroll}">
        <summary style="font-weight:bold;color:${C.title};padding:12px 18px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <span>${titleHTML}</span>
          <span style="font-size:12px;color:${C.main};">\u25bc</span>
        </summary>
        <div style="padding:0 18px 12px;">${bodyHTML}</div>
        ${detailsPart('18px')}
        ${footerHTML}
      </details>
    `.trim();
    }

    return `
      <div ${anchor} style="display:block;box-sizing:border-box;${marginRuleF}padding:0;border-radius:8px;border:1px solid ${C.main};background:${C.bg};overflow:hidden;line-height:1.6;${widthRuleF}${scroll}">
        <div style="padding:16px 18px 12px;">
          <div style="font-weight:bold;color:${C.title};margin-bottom:8px;">${titleHTML}</div>
          <div>${bodyHTML}</div>
        </div>
        ${detailsPart('18px')}
        ${footerHTML}
      </div>
    `.trim();
  };

  // ─── Rules, theorems, lemmas, corollaries, axioms ───
  //   rule | rule_theorem | rule_lemma | rule_corollary | rule_axiom
  //     titled: same structure as fact (renderFactLike), kind tag before the title, proof in +++ details
  //   …_plain
  //     tag only, the whole text is the statement; quiet box as wide as its text; not listed
  const ruleType = parseRuleType(type);
  if (ruleType && !ruleType.plain) {
    const r = parseRuleBlock(content, ruleType.kind, customOpts);
    const kindTag = `<span style="font-size:11px;font-weight:600;letter-spacing:0.04em;color:#ffffff;background:${RULE_COLORS.main};border-radius:4px;padding:1px 6px;margin-right:8px;vertical-align:1px;">${r.kind.toUpperCase()}</span>`;
    return renderFactLike(r, {
      colors: RULE_COLORS,
      titleHTML: `${kindTag}${processInline(r.title)}`,
      dataAttr: `data-rule data-rule-kind="${r.kind}" data-rule-id`,
      detailsAttr: 'data-rule-details',
      listAttr: RULE_LIST_LINK_ATTR,
      sectionId: RULES_SECTION_ID,
      listLabel: 'All rules on this page',
      detailsLabel: 'Proof',
      lists: true,
    });
  }
  if (ruleType) {
    const kind = ruleType.kind.toUpperCase();
    const statement = processAcademicContent(content.trim());
    // No width given: the box is only as wide as its text (never wider than the column), left-aligned with the text.
    // Width given: exactly that wide; the text wraps inside it.
    const widthRule = customWidth ? `width:${customWidth};max-width:100%;` : 'width:fit-content;max-width:100%;';
    let marginRule = 'margin:20px 0;';
    if (customAlign === 'center') marginRule = 'margin:20px auto;';
    if (customAlign === 'right') marginRule = 'margin:20px 0 20px auto;';
    return `
      <div style="display:block;box-sizing:border-box;${marginRule}padding:12px 16px;border-radius:8px;border:1px solid #2563EB;background-color:#E8F0FE;font-size:1rem;line-height:1.6;${widthRule}">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 6px;font-weight:bold;color:#06357A;line-height:1.4;">
          <span style="font-size:11px;font-weight:600;letter-spacing:0.04em;color:#ffffff;background:#2563EB;border-radius:4px;padding:1px 6px;">${kind}</span>
        </div>
        <div style="font-size:1em;line-height:1.6;">${statement}</div>
      </div>
    `.trim();
  }

  // ─── Punchline — the one-line takeaway at the end of a section ───
  //   punchline   the whole content is the sentence; full-width slate band, white text, target icon
  if (type === 'punchline') {
    const sentence = content.trim().split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map(processInline).join(' ');
    return `
      <div style="display:flex;align-items:center;gap:12px;box-sizing:border-box;clear:both;margin:24px 0;padding:14px 18px;border-radius:8px;background-color:#4A5E78;width:100%;">
        ${PUNCHLINE_ICON}
        <div style="font-size:1.125rem;font-weight:600;line-height:1.45;color:#ffffff;">${sentence}</div>
      </div>
    `.trim();
  }

  // theorem+proof combo
  if (type === 'theorem+proof' || type === 'lemma+proof' || type === 'corollary+proof') {
    const baseType = type.replace('+proof', '');
    const baseStyle = styles[baseType] || styles.theorem;
    const parts = content.split(/^---$/m);
    const statementBlock = parts[0].trim();
    const proofBlock = (parts[1] || '').trim();
    const sLines = statementBlock.split(/\r?\n/);
    const sTitle = processInline(sLines[0].trim());
    const sBody = processAcademicContent(sLines.slice(1).join('\n'));
    const pBody = processAcademicContent(proofBlock);

    return `
      <div style="display:block;box-sizing:border-box;margin:20px 0;border-radius:8px;border:${baseStyle.border};border-left:${baseStyle.borderLeft || baseStyle.border};background:${baseStyle.background};overflow:hidden;width:${customWidth || '100%'};">
        <div style="padding:16px 18px;">
          <div style="font-weight:bold;color:${baseStyle.color};margin-bottom:10px;">${sTitle}</div>
          <div>${sBody}</div>
        </div>
        <div style="padding:14px 18px;background:#fafafa;border-top:1px dashed ${baseStyle.color}40;">
          <div style="font-weight:bold;color:#505050;margin-bottom:6px;font-size:14px;">Proof</div>
          <div style="font-size:14px;">${pBody}</div>
        </div>
      </div>
    `.trim();
  }

  // ─── fact (Did you know) — rendered by renderFactLike ───
  if (type === 'fact') {
    const f = parseFactBlock(content, customOpts);
    return renderFactLike(f, {
      colors: FACT_COLORS,
      titleHTML: `${FACT_ICON}${styles.fact.label}: ${processInline(f.title)}`,
      dataAttr: 'data-fact',
      detailsAttr: 'data-fact-details',
      listAttr: FACT_LIST_LINK_ATTR,
      sectionId: FACTS_SECTION_ID,
      listLabel: 'All facts on this page',
      detailsLabel: 'Explanation',
    });
  }

  // ─── fact_card — the rubric fact: claim, surprise, why it is true, footer ───
  //   Content: claim line, surprise line(s) / --- / explanation / --- / footer lines.
  //   Options: id, tags (a|b), collapsible, width.
  if (type === 'fact_card') {
    const C = FACT_COLORS;
    const f = parseFactCard(content, customOpts);
    const tagList = tags ? (Array.isArray(tags) ? tags : String(tags).split('|')).map((t) => t.trim()).filter(Boolean) : [];
    const chips = tagList
      .map((t) => `<span style="font-size:11px;background:${C.soft};color:${C.title};padding:2px 8px;border-radius:10px;font-weight:600;">${processInline(t)}</span>`)
      .join('');
    const badge = `<span style="font-size:11px;font-weight:700;letter-spacing:0.05em;color:#ffffff;background:${C.main};border-radius:4px;padding:1px 7px;">FACT</span>`;
    const linkHTML = (l) => (l.url
      ? `<a href="${l.url}" style="color:${C.link};text-decoration:none;">${processInline(l.label)}</a>`
      : `<span>${processInline(l.label)}</span>`);
    const row = (label, items) => (items.length
      ? `<div><span style="font-weight:600;margin-right:6px;">${label}</span>${items.map(linkHTML).join(' &middot; ')}</div>`
      : '');
    const listLinkC = `<div ${FACT_LIST_LINK_ATTR} style="display:none;"><a href="#${FACTS_SECTION_ID}" style="color:${C.link};text-decoration:none;font-weight:600;">All facts on this page \u2193</a></div>`;
    const footerRows = `${row('Related definitions', f.builton)}${row('Similar', f.similar)}${listLinkC}`;
    const widthRuleC = customWidth ? `width:${customWidth};max-width:100%;` : 'width:100%;';
    const marginRuleC = customWidth ? 'margin:20px auto;' : 'margin:20px 0;';
    const scroll = 'scroll-margin-top:110px;';

    const head = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">${badge}${chips}</div>
        <div style="font-weight:700;font-size:1.15rem;color:${C.title};line-height:1.35;${f.surprise ? 'margin-bottom:6px;' : ''}">${processInline(f.title)}</div>
        ${f.surprise ? `<div style="font-style:italic;color:#6b7280;font-size:0.95rem;">${processInline(f.surprise)}</div>` : ''}`;

    const lower = (f.explanation || footerRows)
      ? `
      <div style="padding:12px 18px 14px;background:#ffffff;border-top:1px dashed ${C.main};">
        ${f.explanation ? `<div style="font-weight:700;color:${C.link};font-size:13px;margin-bottom:4px;">Why it is true</div><div style="font-size:15px;">${processAcademicContent(f.explanation)}</div>` : ''}
        ${footerRows ? `<div style="margin-top:10px;font-size:13px;color:#6b7280;display:flex;flex-wrap:wrap;gap:4px 22px;">${footerRows}</div>` : ''}
      </div>`
      : '';

    const frame = `box-sizing:border-box;${marginRuleC}border-radius:8px;border:1px solid ${C.main};border-left:6px solid ${C.main};background:${C.bg};overflow:hidden;line-height:1.6;${widthRuleC}${scroll}`;

    if (collapsible) {
      return `
      <details id="${f.id}" data-fact="${f.id}" style="display:block;${frame}">
        <summary style="list-style:none;cursor:pointer;padding:16px 18px 12px;display:block;">${head}
          <div style="font-size:12px;color:${C.main};margin-top:6px;">Why? ▼</div>
        </summary>
        ${lower}
      </details>
    `.trim();
    }

    return `
      <div id="${f.id}" data-fact="${f.id}" style="display:block;${frame}">
        <div style="padding:16px 18px 12px;">${head}
        </div>
        ${lower}
      </div>
    `.trim();
  }

  const contentLines = content.trim().split(/\r?\n/);
  const titleRaw = contentLines[0].trim();
  const bodyRaw = contentLines.slice(1).join('\n');
  let titleProcessed = processInline(titleRaw);
  const bodyProcessed = processAcademicContent(bodyRaw);

  let style;
  if (styles[type]) style = styles[type];
  else if (type.startsWith('thick_left_')) style = styles[type] || styles.thick_left_theorem;
  else style = styles.theorem;

  // Only styles that define `icon` get one; every other block renders as before.
  const iconHTML = style.icon || '';

  if (number) titleProcessed = `${style.label} ${number} \u2014 ${titleProcessed}`;

  if (linkto) {
    titleProcessed = `<a href="${linkto}" style="color:${style.color};text-decoration:none;border-bottom:1px dashed ${style.color};">${titleProcessed} \u2192</a>`;
  }

  let tagsHTML = '';
  if (tags) {
    const tagList = Array.isArray(tags) ? tags : String(tags).split('|');
    tagsHTML = `<div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;">${tagList
      .map(
        (t) =>
          `<span style="font-size:11px;background:${style.color}22;color:${style.color};padding:2px 8px;border-radius:10px;font-weight:600;">${t.trim()}</span>`
      )
      .join('')}</div>`;
  }

  let citeHTML = '';
  if (cite) {
    citeHTML = `<div style="margin-top:12px;padding-top:8px;border-top:1px solid ${style.color}40;font-size:13px;color:#64748b;font-style:italic;text-align:right;">\u2014 ${cite}</div>`;
  }

  const widthRule = customWidth
    ? `width: ${customWidth}; max-width: ${customWidth};`
    : 'width: 100%;';

  let marginRule = customWidth ? 'margin: 20px auto;' : 'margin: 20px 0;';
  if (customWidth && customAlign === 'left') marginRule = 'margin: 20px 0;';
  if (customWidth && customAlign === 'right') marginRule = 'margin: 20px 0 20px auto;';
  if (style.tightTop) marginRule = marginRule.replace('20px', '4px');

  const padding = compact ? '6px 12px' : '16px 18px';
  const fontSize = compact ? '14px' : '1rem';
  const italicRule = style.italic ? 'font-style: italic;' : '';
  const monoTitleRule = style.mono
    ? "font-family: 'Menlo','Consolas',monospace; font-size: 15px;"
    : '';

  if (aside) {
    return `
      <div style="float:right;width:${customWidth || '40%'};margin:0 0 12px 20px;box-sizing:border-box;padding:12px 16px;border-radius:8px;border:${style.border};border-left:${style.borderLeft || style.border};background:${style.background};font-size:14px;${italicRule}">
        <div style="font-weight:bold;color:${style.color};margin-bottom:6px;${monoTitleRule}">${iconHTML}${style.label}: ${titleProcessed}</div>
        ${tagsHTML}
        <div>${bodyProcessed}</div>
        ${citeHTML}
      </div>
    `.trim();
  }

  if (collapsible) {
    return `
      <details style="display:block;box-sizing:border-box;${marginRule}padding:0;border-radius:8px;border:${style.border};border-left:${style.borderLeft || style.border};background:${style.background};${widthRule}">
        <summary style="font-weight:bold;color:${style.color};padding:12px 18px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;${monoTitleRule}">
          <span>${iconHTML}${titleProcessed}</span>
          <span style="font-size:12px;">\u25bc</span>
        </summary>
        <div style="padding:0 18px 16px;">
          ${tagsHTML}
          ${bodyProcessed}
          ${citeHTML}
        </div>
      </details>
    `.trim();
  }

  if (compact) {
    return `
      <div style="display:block;box-sizing:border-box;margin:8px 0;padding:${padding};border-radius:6px;border:${style.border};border-left:${style.borderLeft || style.border};background:${style.background};font-size:${fontSize};${widthRule}${italicRule}">
        <span style="font-weight:bold;color:${style.color};${monoTitleRule}">${iconHTML}${titleProcessed}:</span>
        <span>${bodyRaw.split(/\r?\n/).filter(Boolean).map(processInline).join(' ')}</span>
      </div>
    `.trim();
  }

  return `
    <div style="
      display: block;
      box-sizing: border-box;
      ${marginRule}
      padding: ${padding};
      border-radius: 8px;
      border: ${style.border};
      border-left: ${style.borderLeft || style.border};
      background-color: ${style.background};
      font-size: ${fontSize};
      line-height: 1.6;
      ${italicRule}
      ${widthRule}
    ">
      <div style="
        font-weight: bold;
        margin: 0 0 10px;
        color: ${style.color};
        font-size: 1rem;
        line-height: 1.4;
        ${monoTitleRule}
        ${style.italic ? 'font-style: normal;' : ''}
      ">${iconHTML}${titleProcessed}</div>
      ${tagsHTML}
      <div style="font-size: 1em; line-height: 1.6;">${bodyProcessed}</div>
      ${citeHTML}
    </div>
  `.trim();
};