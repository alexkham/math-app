// mediaWidgetStyles.js
// MediaWidget's own styles: the five layouts, chapters, notes, formulas, transcript, sections
// and timestamps. Classes start with "mw-". The media, modal, embed panel and links come from
// ../shared/widgetStyles.js.

import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';
import { SITE_COLORS } from '../shared/widgetStyles';

const C = FACT_COLORS;
const S = SITE_COLORS;

export const MEDIA_WIDGET_CSS = `
.mw-root { box-sizing: border-box; margin: 22px 0; line-height: 1.65; color: #1f2937; scroll-margin-top: 110px; }
.mw-root *, .mw-root *::before, .mw-root *::after { box-sizing: border-box; }
.mw-root p { margin: 0 0 10px; }
.mw-root p:last-child { margin-bottom: 0; }

/* ── building blocks ── */
.mw-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(15,23,42,.06); }
.mw-kicker { font-size: 11.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: ${C.main}; }
.mw-title { margin: 2px 0 4px; font-size: 1.4rem; line-height: 1.3; color: ${C.title}; }
.mw-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 13px; color: ${C.muted}; }
.mw-head.is-dark .mw-kicker { color: #93c5fd; }
.mw-head.is-dark .mw-title { color: #fff; font-size: 1.15rem; }
.mw-head.is-dark .mw-meta { color: #94a3b8; }
.mw-intro { margin-top: 10px; font-size: 15.5px; color: #334155; }
.mw-label { margin: 0 0 8px; font-size: 12.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: ${C.main}; }
.mw-block { margin-top: 20px; }
.mw-explanation { font-size: 15.5px; }
.mw-explanation + .mw-sections { margin-top: 18px; }

/* timestamps: buttons, and [[m:ss]] written in text (links to #t=) */
.mw-ts, .mw-root a[href^="#t="] { display: inline-flex; align-items: center; gap: 5px; padding: 0 8px 0 6px; border-radius: 999px; border: 1px solid #fecaca; background: #fff; color: #b91c1c; font: 700 12px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; cursor: pointer; text-decoration: none; vertical-align: 1px; white-space: nowrap; transition: background .15s; }
.mw-ts::before { content: ""; border-left: 7px solid ${S.watch}; border-top: 4.5px solid transparent; border-bottom: 4.5px solid transparent; }
.mw-ts:hover, .mw-root a[href^="#t="]:hover { background: #fef2f2; }

/* chapters */
.mw-chapters { list-style: none; margin: 0; padding: 0; }
.mw-chapters button { display: grid; grid-template-columns: 54px minmax(0, 1fr); gap: 10px; align-items: baseline; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: none; font: inherit; text-align: left; cursor: pointer; transition: background .15s; }
.mw-chapters.is-compact button { grid-template-columns: 44px minmax(0, 1fr); padding: 6px 8px; }
.mw-chapters button:hover { background: #f1f5f9; }
.mw-chapters .mw-tm { font: 700 12.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: ${C.main}; }
.mw-chapters .mw-nm { font-size: 14.5px; font-weight: 600; color: #0f172a; }
.mw-chapters.is-compact .mw-nm { font-size: 13.5px; }
.mw-chapters .mw-ds { display: block; font-size: 13px; font-weight: 400; color: ${C.muted}; }
.mw-chapters li.is-on button { background: ${C.bg}; }
.mw-chapters li.is-on .mw-nm { color: ${C.title}; }
.mw-chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
.mw-chips button { flex: none; display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; border: 1px solid #e2e8f0; background: #fff; font: inherit; font-size: 13px; font-weight: 600; color: #334155; cursor: pointer; white-space: nowrap; }
.mw-chips button > span:first-child { font: 700 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: ${C.main}; }
.mw-chips button:hover { border-color: ${C.main}; }
.mw-chips button.is-on { background: ${C.bg}; border-color: ${C.main}; color: ${C.title}; }

/* notes */
.mw-notes { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.mw-notes li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px; align-items: baseline; padding: 10px 12px; border-radius: 10px; border: 1px solid #e2e8f0; background: #fff; font-size: 15px; transition: border-color .2s, background .2s; }
.mw-notes li.is-plain { grid-template-columns: 1fr; }
.mw-notes li.is-on { border-color: ${C.main}; background: #f5f9fe; }

/* formulas */
.mw-formulas { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
.mw-formulas > div { padding: 12px 14px; border-radius: 10px; background: #f8fafc; border: 1px solid #e2e8f0; overflow-x: auto; }
.mw-formulas small { display: block; font-size: 12px; color: ${C.muted}; margin-top: 2px; }

/* transcript */
.mw-transcript { display: flex; flex-direction: column; gap: 2px; }
.mw-transcript button { display: grid; grid-template-columns: 50px minmax(0, 1fr); gap: 10px; width: 100%; padding: 6px 10px; border: 0; border-radius: 8px; background: none; font: inherit; font-size: 14.5px; text-align: left; color: #475569; cursor: pointer; transition: background .15s, color .15s; }
.mw-transcript button:hover { background: #f1f5f9; }
.mw-transcript .mw-tm { font: 700 12px/1.9 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: ${C.muted}; }
.mw-transcript button.is-on { background: ${C.bg}; color: #0f172a; }
.mw-transcript button.is-on .mw-tm { color: ${C.main}; }
.mw-scrollbox { max-height: 340px; overflow: auto; }
details.mw-fold { margin-top: 20px; border-top: 1px solid #eef2f7; padding-top: 8px; }
details.mw-fold > summary { cursor: pointer; font-weight: 700; color: ${C.main}; padding: 6px 0; }

/* sections */
.mw-sec + .mw-sec { margin-top: 16px; }
.mw-sec-title { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 6px; font-size: 1.05rem; color: #0f172a; }
.mw-sec-label { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 4px; font-size: 12.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: ${C.main}; }
.mw-sec--idea, .mw-sec--mistake, .mw-sec--try, .mw-sec--prereq, .mw-sec--note { padding: 12px 16px; border-radius: 10px; border: 1px solid; }
.mw-sec--idea { background: ${C.bg}; border-color: ${C.main}44; border-left: 5px solid ${C.main}; }
.mw-sec--mistake { background: #fff; border-color: ${C.title}55; border-style: dashed; }
.mw-sec--mistake .mw-sec-label { color: ${C.title}; }
.mw-sec--try { background: #effafa; border-color: ${S.compute}40; border-left: 5px solid ${S.compute}; }
.mw-sec--try .mw-sec-label { color: ${S.compute}; }
.mw-sec--prereq { background: #fff; border-color: #e2e8f0; }
.mw-sec--note { background: #f8fafc; border-color: #e2e8f0; border-left: 5px solid #94a3b8; }
.mw-sec--note .mw-sec-label { color: #475569; }
details.mw-reveal { margin-top: 8px; }
details.mw-reveal > summary { cursor: pointer; font-size: 13.5px; font-weight: 700; color: ${S.compute}; }
details.mw-reveal > div { margin-top: 6px; }

/* tabs */
.mw-tabbar { display: flex; gap: 2px; overflow-x: auto; border-bottom: 1px solid #e2e8f0; padding: 0 16px; }
.mw-tab { appearance: none; background: none; border: 0; border-bottom: 2.5px solid transparent; padding: 12px 12px 10px; font: inherit; font-size: 13.5px; font-weight: 700; color: ${C.muted}; cursor: pointer; white-space: nowrap; }
.mw-tab:hover { color: ${C.main}; }
.mw-tab[aria-selected="true"] { color: ${C.main}; border-bottom-color: ${C.main}; }
.mw-n { font-size: 11px; font-weight: 700; color: #fff; background: #94a3b8; border-radius: 999px; padding: 0 6px; margin-left: 5px; }
.mw-tab[aria-selected="true"] .mw-n { background: ${C.main}; }

.mw-foot { padding: 12px 24px 16px; border-top: 1px solid #eef2f7; background: #f8fafc; }

/* ── 1. lesson ── */
.mw-lesson-media .fw-media { border-radius: 0; box-shadow: none; border: 0; }
.mw-pad { padding: 18px 24px 10px; }
.mw-pad--chips { padding-top: 4px; padding-bottom: 12px; }
.mw-panel { padding: 18px 24px 20px; font-size: 15px; }
.mw-lesson-tabs > .mw-panel:first-child { border-top: 1px solid #eef2f7; }

/* ── 2. split ── */
.mw-split-top { display: grid; grid-template-columns: minmax(0, 1fr) 330px; }
.mw-split-top.is-single { grid-template-columns: 1fr; }
.mw-split-main { padding: 18px; min-width: 0; }
.mw-split-head { margin-top: 14px; }
.mw-split-side { border-left: 1px solid #e2e8f0; display: flex; flex-direction: column; min-height: 0; background: #fbfdff; }
.mw-split-side .mw-tabbar { padding: 0 8px; flex: none; }
.mw-split-panel { overflow: auto; padding: 10px; max-height: 460px; }
.mw-split-bottom { padding: 18px 24px 20px; border-top: 1px solid #eef2f7; display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 24px; }
.mw-split-bottom.is-single { grid-template-columns: 1fr; }
.mw-extra { margin-top: 18px; }

/* ── 3. sections ── */
.mw-sx { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 26px; padding: 22px; }
.mw-sx.is-stacked { display: block; padding: 0; }
.mw-sx-media { align-self: start; position: sticky; top: 16px; }
.mw-sx-media .mw-chapters { margin-top: 10px; }
.mw-sx-body { min-width: 0; font-size: 15px; }
.mw-sx-body .mw-head { margin-bottom: 14px; }
.mw-sx-body .mw-sections { margin-top: 16px; }
.mw-sx.is-stacked .mw-sx-wide .fw-media { border-radius: 0; box-shadow: none; border: 0; }
.mw-sx.is-stacked .mw-sx-chips { padding: 14px 22px 0; }
.mw-sx.is-stacked .mw-sx-body { padding: 18px 22px 22px; }

/* ── 4. article ── */
.mw-article { padding: 26px 28px 22px; }
.mw-article-media { margin-top: 18px; }
.mw-article-grid { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 26px; margin-top: 22px; }
.mw-article-grid.is-single { grid-template-columns: 1fr; }
.mw-article-main { min-width: 0; font-size: 15.5px; }
.mw-article-main .mw-sections { margin-top: 18px; }
.mw-article-aside { align-self: start; position: sticky; top: 16px; padding: 14px; border-radius: 12px; background: #f8fafc; border: 1px solid #e2e8f0; }

/* ── 5. compact ── */
.mw-compact { border-radius: 12px; border: 1px solid ${C.main}40; background: #fff; overflow: hidden; transition: box-shadow .2s; }
.mw-compact.is-open { box-shadow: 0 10px 28px rgba(12,68,124,.12); }
.mw-cbar { display: flex; align-items: center; gap: 12px; padding: 10px 14px 10px 10px; background: linear-gradient(90deg, ${C.bg}, #fff 80%); }
.mw-thumb { flex: none; position: relative; width: 112px; aspect-ratio: 16 / 9; border-radius: 8px; overflow: hidden; border: 0; padding: 0; cursor: pointer; background: radial-gradient(120% 90% at 25% 15%, #2563eb 0%, ${C.title} 55%, #071f3a 100%); }
.mw-thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.mw-thumb::after { content: ""; position: absolute; left: 50%; top: 50%; transform: translate(-40%, -50%); border-left: 13px solid #fff; border-top: 8px solid transparent; border-bottom: 8px solid transparent; filter: drop-shadow(0 1px 2px rgba(0,0,0,.5)); }
.mw-thumb span { position: absolute; right: 4px; bottom: 4px; font-size: 10px; color: #fff; background: #000b; padding: 0 4px; border-radius: 3px; }
.mw-ctext { flex: 1 1 0; min-width: 0; }
.mw-ctext .mw-kicker { font-size: 11px; }
.mw-ctitle { margin: 0; font-size: 1.02rem; font-weight: 700; color: ${C.title}; line-height: 1.35; }
.mw-cmeta { font-size: 12.5px; color: ${C.muted}; }
.mw-cbtn { flex: none; display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; border: 1px solid #e2e8f0; background: #fff; font: inherit; font-size: 12.5px; font-weight: 700; color: #334155; cursor: pointer; }
.mw-cbtn:hover { border-color: ${C.main}; color: ${C.main}; }
.mw-chev { display: inline-block; transition: transform .2s; }
.mw-compact.is-open .mw-chev { transform: rotate(180deg); }
.mw-drawer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s ease; }
.mw-compact.is-open .mw-drawer { grid-template-rows: 1fr; }
.mw-drawer > div { overflow: hidden; min-height: 0; }
.mw-cinner { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 18px; padding: 16px 16px 0; border-top: 1px dashed ${C.main}55; }
.mw-cinner.is-single { grid-template-columns: 1fr; }
.mw-cinner.is-tall { grid-template-columns: 220px minmax(0, 1fr); }
.mw-crest { padding: 0 16px 16px; }
.mw-crest > .mw-intro { margin-top: 14px; }

/* ── inside the modal ── */
.fw-vm-side .mw-head { margin-bottom: 4px; }
.fw-vm-side .mw-label { color: #93c5fd; margin-top: 16px; }
.fw-vm-side .mw-chapters button:hover { background: #1e293b; }
.fw-vm-side .mw-chapters .mw-nm { color: #e2e8f0; }
.fw-vm-side .mw-chapters .mw-tm { color: #93c5fd; }
.fw-vm-side .mw-chapters li.is-on button { background: #1e3a5f; }
.fw-vm-side .mw-chapters li.is-on .mw-nm { color: #fff; }

/* ── small screens ── */
@media (max-width: 820px) {
  .mw-split-top { grid-template-columns: 1fr; }
  .mw-split-side { border-left: 0; border-top: 1px solid #e2e8f0; }
  .mw-split-bottom { grid-template-columns: 1fr; }
  .mw-article-grid { grid-template-columns: 1fr; }
  .mw-article-aside { position: static; }
}
@media (max-width: 700px) {
  .mw-sx { grid-template-columns: 1fr; }
  .mw-sx-media { position: static; width: min(100%, 260px); margin: 0 auto; }
  .mw-cbar { flex-wrap: wrap; }
  .mw-cinner, .mw-cinner.is-tall { grid-template-columns: 1fr; }
  .mw-cinner.is-tall > div:first-child { width: min(100%, 240px); margin: 0 auto; }
  .mw-article { padding: 20px 18px; }
  .mw-pad, .mw-panel { padding-left: 18px; padding-right: 18px; }
}
`;
