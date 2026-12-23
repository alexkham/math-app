// factWidgetStyles.js
// FactWidget's own styles: the fact block and its five layouts. Classes start with "fw-".
// The media, modal, embed panel and links come from ../shared/widgetStyles.js.

import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';
import { SITE_COLORS } from '../shared/widgetStyles';

const C = FACT_COLORS;
const S = SITE_COLORS;

export const FACT_WIDGET_CSS = `
.fw-root { box-sizing: border-box; margin: 20px 0; line-height: 1.65; scroll-margin-top: 110px; color: #1f2937; }
.fw-root *, .fw-root *::before, .fw-root *::after { box-sizing: border-box; }
.fw-root p { margin: 0 0 10px; }
.fw-root p:last-child { margin-bottom: 0; }

/* ── shared parts ── */
.fw-tags { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 8px; }
.fw-badge { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #fff; background: ${C.main}; border-radius: 5px; padding: 2px 8px; }
.fw-badge-ic { display: inline-flex; }
.fw-badge-ic svg { width: 12px; height: 12px; }
.fw-r { display: grid; grid-template-columns: minmax(0, 1fr) minmax(260px, 40%); gap: 22px; align-items: start; background: #f3f4f6; border-radius: 12px; padding: 18px 20px; }
.fw-r.no-text { display: block; background: none; padding: 0; }
.fw-r-text > *:first-child { margin-top: 0; }
.fw-r-card { background: ${C.bg}; border: 1px solid ${C.soft}; border-left: 4px solid ${C.main}; border-radius: 10px; padding: 14px 16px; font-size: .95rem; }
.fw-r-card .fw-claim { font-size: 1.05rem; }
.fw-r-why { margin-top: 10px; }
.fw-r-media { margin-top: 12px; }
.fw-r-links { margin-top: 12px; }
@media (max-width: 760px) { .fw-r { grid-template-columns: minmax(0, 1fr); } }
.fw-chip { font-size: 11.5px; font-weight: 600; color: ${C.title}; background: ${C.soft}; border-radius: 999px; padding: 2px 10px; }
.fw-claim { margin: 0 0 6px; font-size: 1.15rem; line-height: 1.35; font-weight: 700; color: ${C.title}; }
.fw-surprise { margin: 0; font-style: italic; color: #6b7280; font-size: .95rem; }
.fw-label { margin: 0 0 6px; font-size: 12.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: ${C.link}; }
.fw-foot { display: flex; flex-wrap: wrap; gap: 4px 22px; font-size: 12.5px; color: ${C.muted}; line-height: 1.6; }
.fw-foot b { font-weight: 600; margin-right: 6px; }
.fw-foot a { color: ${C.link}; text-decoration: none; }
.fw-foot [data-fact-list-link] a { font-weight: 600; }
.fw-foot.is-listonly { padding: 0 !important; margin: 0 !important; background: none !important; border: 0 !important; }
.fw-foot.is-listonly [data-fact-list-link] { padding: 8px 20px 10px; }
.fw-block { border-radius: 8px; border: 1px solid ${C.main}; border-left: 6px solid ${C.main}; background: ${C.bg}; padding: 16px 18px 14px; }
.fw-more { border-top: 1px dashed ${C.main}55; margin-top: 10px; }
.fw-more > summary { list-style: none; cursor: pointer; padding: 10px 0 6px; font-size: 13.5px; font-weight: 700; color: ${C.link}; display: flex; justify-content: space-between; }
.fw-more > summary::-webkit-details-marker { display: none; }
.fw-more[open] > summary .fw-chev { transform: rotate(180deg); }
.fw-chev { display: inline-block; transition: transform .2s; font-size: 12px; }

/* ── A: tabs ── */
.fw-a { border-radius: 14px; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 1px 2px rgba(15,23,42,.04), 0 8px 24px rgba(15,23,42,.06); overflow: hidden; }
.fw-a-lead { padding: 20px 24px 6px; font-size: 15.5px; color: #334155; }
.fw-a-bridge { display: flex; align-items: center; gap: 10px; padding: 4px 24px 14px; color: ${C.main}; font-size: 12.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.fw-a-bridge::before, .fw-a-bridge::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, ${C.main}); opacity: .35; }
.fw-a-bridge::after { background: linear-gradient(90deg, ${C.main}, transparent); }
.fw-a-fact { display: flex; gap: 22px; align-items: center; margin: 0 16px; }
.fw-a-fact.is-wide { flex-direction: column; align-items: stretch; gap: 16px; }
.fw-a-fact.is-first { margin-top: 16px; }
.fw-a-text { flex: 1 1 auto; min-width: 0; }
.fw-a-fact .fw-claim { font-size: 1.35rem; }
.fw-a-media { min-width: 0; }
.fw-a-media.is-tall { flex: 0 0 180px; }
.fw-a-tabs { margin-top: 16px; border-top: 1px solid #e2e8f0; }
.fw-a-tabbar { display: flex; gap: 2px; padding: 0 16px; overflow-x: auto; }
.fw-a-tab { appearance: none; background: none; border: 0; border-bottom: 2.5px solid transparent; padding: 12px 12px 10px; font: inherit; font-size: 13.5px; font-weight: 700; color: ${C.muted}; cursor: pointer; white-space: nowrap; }
.fw-a-tab:hover { color: ${C.main}; }
.fw-a-tab[aria-selected="true"] { color: ${C.main}; border-bottom-color: ${C.main}; }
.fw-a-panel { padding: 16px 24px 20px; border-top: 1px solid #f1f5f9; font-size: 15px; }
.fw-a .fw-foot { padding: 10px 24px 12px; background: #f8fafc; border-top: 1px solid #eef2f7; }

/* ── B: side column ── */
.fw-b { display: grid; grid-template-columns: minmax(0, 1fr) 250px; border-radius: 16px; overflow: hidden; background: #fff; box-shadow: 0 10px 30px rgba(10,47,87,.10); border: 1px solid #e2e8f0; }
.fw-b.no-side { grid-template-columns: 1fr; }
.fw-b-main { padding: 24px 26px 20px; min-width: 0; }
.fw-b-lead { font-size: 15.5px; color: #334155; margin-bottom: 18px; }
.fw-b-video { margin-top: 18px; }
.fw-b-why { margin-top: 18px; font-size: 15px; }
.fw-b .fw-foot { margin-top: 14px; }
.fw-b-side { background: linear-gradient(180deg, #f8fbff 0%, #eef4fb 100%); border-left: 1px solid #e2e8f0; padding: 22px 20px; display: flex; flex-direction: column; gap: 16px; }
.fw-b-side .fw-media { width: 100%; }
.fw-b-side-label { font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: ${C.muted}; }

/* ── C: story rail ── */
.fw-c { padding: 22px 24px 18px; border-radius: 14px; background: #fff; border: 1px solid #e7e5e0; }
.fw-c-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: ${C.main}; }
.fw-c-head::after { content: ""; flex: 1; height: 1px; background: #e7e5e0; }
.fw-c-step { position: relative; display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 14px; padding-bottom: 18px; }
.fw-c-step::before { content: ""; position: absolute; left: 16px; top: 30px; bottom: 0; width: 2px; background: #cbd5e1; }
.fw-c-step:last-of-type::before { display: none; }
.fw-c-dot { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 800; background: #f1f5f9; color: ${C.muted}; border: 2px solid #cbd5e1; position: relative; z-index: 1; }
.fw-c-label { font-size: 11.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: ${C.muted}; margin: 6px 0 4px; }
.fw-c-body { font-size: 15.5px; color: #334155; }
.fw-c-step.is-fact .fw-c-dot { background: ${C.main}; border-color: ${C.main}; color: #fff; box-shadow: 0 0 0 6px ${C.bg}; }
.fw-c-step.is-fact .fw-c-label { color: ${C.main}; }
.fw-c-example { padding: 12px 14px; border-radius: 10px; background: #f8fafc; border: 1px solid #eef2f7; overflow-x: auto; }
.fw-c-factrow { display: flex; gap: 16px; align-items: flex-start; }
.fw-c-factrow > div { flex: 1 1 auto; min-width: 0; }
.fw-c-fact .fw-claim { font-size: 1.3rem; }
.fw-c-watch { flex: none; display: flex; align-items: center; gap: 10px; padding: 6px 12px 6px 6px; border-radius: 999px; border: 1px solid #fecaca; background: #fff; cursor: pointer; font: inherit; font-size: 12.5px; font-weight: 700; color: #991b1b; transition: box-shadow .15s, transform .15s; }
.fw-c-watch:hover { box-shadow: 0 4px 12px rgba(230,33,23,.18); transform: translateY(-1px); }
.fw-c-watch[aria-expanded="true"] { background: #fef2f2; }
.fw-c-watch .fw-c-pl { width: 30px; height: 30px; border-radius: 50%; background: ${S.watch}; display: grid; place-items: center; }
.fw-c-watch .fw-c-pl::after { content: ""; border-left: 10px solid #fff; border-top: 6px solid transparent; border-bottom: 6px solid transparent; margin-left: 3px; }
.fw-c-watch .fw-c-dur { font-weight: 500; color: #b91c1c99; }
.fw-c-watch.is-plain { border-color: ${C.soft}; color: ${C.title}; }
.fw-c-watch.is-plain:hover { box-shadow: 0 4px 12px rgba(24,95,165,.18); }
.fw-c-watch.is-plain[aria-expanded="true"] { background: ${C.bg}; }
.fw-c-watch.is-plain .fw-c-pl { background: ${C.main}; }
.fw-c-watch.is-plain .fw-c-dur { color: ${C.muted}; }
.fw-c-stage { margin-top: 16px; }
.fw-c-stage .fw-media--tall { width: 240px; margin: 0 auto; }
.fw-c-sub { margin-top: 12px; }
.fw-c .fw-foot { margin-top: 4px; padding-top: 10px; border-top: 1px solid #f1f0ec; }

/* ── D and E: bar ── */
.fw-de-lead { font-size: 16px; color: #334155; margin-bottom: 8px; }
.fw-de { border-radius: 12px; border: 1px solid ${C.main}40; background: #fff; overflow: hidden; transition: box-shadow .2s; }
.fw-de.is-open { box-shadow: 0 10px 28px rgba(12,68,124,.12); }
.fw-de-bar { display: flex; align-items: center; gap: 12px; padding: 12px 14px 12px 0; background: linear-gradient(90deg, ${C.bg}, #fff 80%); }
.fw-de-bar::before { content: ""; align-self: stretch; width: 5px; background: ${C.main}; border-radius: 0 3px 3px 0; }
.fw-de-bulb { flex: none; width: 32px; height: 32px; border-radius: 9px; background: ${C.main}; color: #fff; display: grid; place-items: center; }
.fw-de-claim { flex: 1 1 0; min-width: 0; margin: 0; font-size: 1.08rem; font-weight: 700; color: ${C.title}; line-height: 1.35; }
.fw-de-kick { display: block; font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: ${C.main}; margin-bottom: 1px; }
.fw-de-actions { flex: none; display: flex; gap: 8px; }
.fw-de-btn { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; border: 1px solid #e2e8f0; background: #fff; font: inherit; font-size: 12.5px; font-weight: 700; color: #334155; cursor: pointer; white-space: nowrap; transition: border-color .15s, color .15s; }
.fw-de-btn:hover { border-color: ${C.main}; color: ${C.main}; }
.fw-de-btn.is-watch { border-color: #fecaca; color: #b91c1c; }
.fw-de-btn.is-watch:hover { border-color: ${S.watch}; }
.fw-de-btn.is-watch i { width: 0; height: 0; border-left: 8px solid ${S.watch}; border-top: 5px solid transparent; border-bottom: 5px solid transparent; }
.fw-de-btn.is-media { border-color: ${C.soft}; color: ${C.title}; }
.fw-de-btn.is-media:hover { border-color: ${C.main}; }
.fw-de-btn.is-media i { width: 0; height: 0; border-left: 8px solid ${C.main}; border-top: 5px solid transparent; border-bottom: 5px solid transparent; }
.fw-de.is-open .fw-de-btn .fw-chev { transform: rotate(180deg); }
.fw-d-drawer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s ease; }
.fw-de.is-open .fw-d-drawer { grid-template-rows: 1fr; }
.fw-d-drawer > div { overflow: hidden; min-height: 0; }
.fw-d-inner { padding: 16px 20px 6px; border-top: 1px dashed ${C.main}55; }
.fw-d-inner.is-tall { display: grid; grid-template-columns: minmax(0, 1fr) 160px; gap: 20px; }
.fw-d-inner.is-full .fw-media { margin: 12px 0 16px; }
.fw-de .fw-surprise { margin-bottom: 12px; }
.fw-de-why { font-size: 15px; }
.fw-de-why + .fw-de-why { margin-top: 12px; }
.fw-de .fw-links { padding: 10px 20px 14px; }
.fw-de .fw-foot { padding: 8px 20px 10px; background: #f8fafc; border-top: 1px solid #eef2f7; }
.fw-e-body { padding: 16px 20px 14px; border-top: 1px dashed ${C.main}55; }
.fw-e-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px 22px; }
.fw-e-grid .fw-de-why + .fw-de-why { margin-top: 0; }
.fw-e-video { padding: 18px 20px; background: linear-gradient(180deg, #f1f6fc, #f8fafc); border-top: 1px solid #e2e8f0; }
.fw-e-vlabel { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 11.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: ${C.muted}; }
.fw-e-vlabel::after { content: ""; flex: 1; height: 1px; background: #dbe3ee; }
.fw-e-row { display: flex; gap: 22px; align-items: center; }
.fw-e-media { flex: 0 0 200px; }
.fw-e-vtext { min-width: 0; }
.fw-e-vtext h4 { margin: 0 0 6px; font-size: 1.05rem; color: #0f172a; }
.fw-e-vtext p { font-size: 14.5px; color: #475569; }
.fw-e-vtext .fw-links { padding: 0; margin-top: 12px; }

/* ── small screens ── */
@media (max-width: 760px) {
  .fw-b { grid-template-columns: 1fr; }
  .fw-b-side { border-left: 0; border-top: 1px solid #e2e8f0; }
  .fw-b-side .fw-media--tall { width: 200px; margin: 0 auto; }
}
@media (max-width: 640px) {
  .fw-a-fact { flex-direction: column; align-items: stretch; }
  .fw-a-media.is-tall { flex-basis: auto; width: 180px; align-self: center; }
  .fw-a-fact .fw-claim, .fw-c-fact .fw-claim { font-size: 1.2rem; }
  .fw-c-factrow { flex-direction: column; }
  .fw-de-bar { flex-wrap: wrap; }
  .fw-de-actions { width: 100%; padding-left: 49px; }
  .fw-d-inner.is-tall { grid-template-columns: 1fr; }
  .fw-d-inner.is-tall > figure { width: 170px; justify-self: center; }
  .fw-e-row { flex-direction: column; align-items: stretch; }
  .fw-e-media { flex-basis: auto; width: 200px; align-self: center; }
}
`;
