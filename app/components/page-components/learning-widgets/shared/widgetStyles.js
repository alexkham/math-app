// widgetStyles.js
// Styles shared by FactWidget and MediaWidget: the media (all types), the expand modal,
// the embed panel and the ecosystem links. Classes start with "fw-".
// Colours: FACT_COLORS from factBlocks.mjs (the site blue) and SITE_COLORS for the three sites.

import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';

const C = FACT_COLORS;

export const SITE_COLORS = {
  watch: '#e62117',
  deeper: '#1E3A8A',
  compute: '#0E7C86',
};

const S = SITE_COLORS;

export const SHARED_WIDGET_CSS = `
.fw-media, .fw-media *, .fw-media *::before, .fw-media *::after,
.fw-links, .fw-links *, .fw-vm, .fw-vm *, .fw-vm *::before, .fw-vm *::after { box-sizing: border-box; }
.fw-yt-host { position: absolute; inset: 0; }
.fw-yt-host iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
/* ── media ── */
.fw-media { position: relative; border-radius: 12px; overflow: hidden; }
.fw-media--youtube, .fw-media--video, .fw-media--iframe { color: #fff; background: radial-gradient(120% 90% at 25% 15%, #2563eb 0%, ${C.title} 55%, #071f3a 100%); box-shadow: 0 6px 18px rgba(12,68,124,.25); }
.fw-media--video { background: #000; }
.fw-media--image { background: #f1f5f9; border: 1px solid #e2e8f0; }
.fw-media--component { background: #fff; border: 1px solid #e2e8f0; }
.fw-media.has-ratio > .fw-media-fill, .fw-media.has-ratio > .fw-media-poster { position: absolute; inset: 0; width: 100%; height: 100%; }
.fw-media-fill { display: block; width: 100%; border: 0; }
.fw-media--video .fw-media-fill { object-fit: contain; background: #000; }
.fw-media--image .fw-media-fill { height: auto; }
.fw-media--image.has-ratio .fw-media-fill { height: 100%; }
.fw-media--component.has-ratio > .fw-media-fill { overflow: auto; }
.fw-media--component:not(.has-ratio) > .fw-media-fill { position: relative; }
.fw-media-poster { object-fit: cover; }
.fw-media-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.25) 0%, transparent 30%, transparent 55%, rgba(0,0,0,.7) 100%); pointer-events: none; }
.fw-media-tag { position: absolute; top: 10px; left: 10px; z-index: 2; font-size: 10.5px; font-weight: 800; letter-spacing: .06em; padding: 1px 7px; border-radius: 4px; color: #fff; background: #000a; pointer-events: none; }
.fw-media--youtube.fw-media--tall .fw-media-tag { background: ${S.watch}; }
.fw-media-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 58px; height: 58px; border-radius: 50%; border: 0; background: ${S.watch}; cursor: pointer; display: grid; place-items: center; box-shadow: 0 4px 14px rgba(0,0,0,.35); transition: transform .2s; }
.fw-media--iframe .fw-media-play { background: ${C.main}; }
.fw-media--wide .fw-media-play { width: 68px; height: 68px; }
.fw-media-play:hover { transform: translate(-50%, -50%) scale(1.08); }
.fw-media-play::after { content: ""; border-left: 17px solid #fff; border-top: 10px solid transparent; border-bottom: 10px solid transparent; margin-left: 5px; }
.fw-media-cap { position: absolute; left: 12px; right: 58px; bottom: 12px; font-size: 12.5px; font-weight: 600; line-height: 1.3; pointer-events: none; text-shadow: 0 1px 3px rgba(0,0,0,.5); }
.fw-media--wide .fw-media-cap { font-size: 15px; left: 16px; bottom: 14px; }
.fw-media-dur { position: absolute; right: 10px; bottom: 12px; font-size: 11px; background: #000b; padding: 1px 6px; border-radius: 4px; pointer-events: none; }
.fw-media-tools { position: absolute; top: 8px; right: 8px; display: flex; gap: 6px; z-index: 3; transition: opacity .2s; }
.fw-media.is-live .fw-media-tools { opacity: 0; }
.fw-media.is-live:hover .fw-media-tools, .fw-media.is-live:focus-within .fw-media-tools { opacity: 1; }
.fw-media--youtube.is-live .fw-media-tools, .fw-media--video .fw-media-tools { top: auto; bottom: 56px; }
.fw-tool { width: 32px; height: 32px; border-radius: 8px; border: 0; background: #0009; color: #fff; display: grid; place-items: center; cursor: pointer; transition: background .15s; }
.fw-tool:hover { background: #000d; }
.fw-media-caption { margin: 8px 2px 0; font-size: 13px; color: ${C.muted}; text-align: center; }
.fw-media:fullscreen { border-radius: 0; border: 0; width: 100vw; height: 100vh; aspect-ratio: auto !important; display: flex; align-items: center; justify-content: center; }
.fw-media:fullscreen > .fw-media-fill, .fw-media:fullscreen > .fw-media-poster { position: absolute; inset: 0; width: 100%; height: 100%; }
.fw-media--image:fullscreen .fw-media-fill { object-fit: contain; }
.fw-media--component:fullscreen > .fw-media-fill { overflow: auto; padding: 24px; }

/* ── ecosystem links ── */
.fw-links a { text-decoration: none; color: inherit; }
.fw-links--cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; }
.fw-links--cards a { display: block; padding: 14px 14px 12px; border-radius: 10px; border: 1px solid #e2e8f0; background: #fff; transition: transform .15s, box-shadow .15s, border-color .15s; }
.fw-links--cards a:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(15,23,42,.08); }
.fw-links .fw-lk-k { font-size: 11px; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; }
.fw-links .fw-lk-t { display: block; font-weight: 700; font-size: 14px; color: #0f172a; line-height: 1.35; }
.fw-links .fw-lk-d { display: block; font-size: 12px; color: ${C.muted}; }
.fw-links--cards .fw-lk-t { margin: 4px 0 2px; }
.fw-links--list { display: flex; flex-direction: column; gap: 8px; }
.fw-links--list a { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; border-radius: 10px; background: #fff; border: 1px solid #e2e8f0; transition: transform .15s, box-shadow .15s, border-color .15s; }
.fw-links--list a:hover { transform: translateX(2px); box-shadow: 0 4px 12px rgba(15,23,42,.08); }
.fw-links--list .fw-lk-t { font-size: 13px; }
.fw-links--list .fw-lk-d { font-size: 11.5px; }
.fw-links--stripes { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; }
.fw-links--stripes a { position: relative; display: block; padding: 12px 14px 12px 16px; border-radius: 10px; background: #fff; border: 1px solid #e2e8f0; overflow: hidden; transition: transform .15s, box-shadow .15s; }
.fw-links--stripes a::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--fw-site); }
.fw-links--stripes a:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(15,23,42,.08); }
.fw-links--pills, .fw-links--dark { display: flex; flex-wrap: wrap; gap: 8px; }
.fw-links--pills a, .fw-links--dark a { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px 6px 8px; border-radius: 8px; font-size: 12.5px; font-weight: 700; transition: border-color .15s; }
.fw-links--pills a { color: #0f172a; background: #f8fafc; border: 1px solid #e2e8f0; }
.fw-links--dark a { color: #e2e8f0; background: #1e293b; border: 1px solid #334155; }
.fw-links--cards a:hover, .fw-links--list a:hover, .fw-links--pills a:hover { border-color: var(--fw-site); }
.fw-links--dark a:hover { border-color: #64748b; }
.fw-lk-ic { flex: none; display: grid; place-items: center; color: #fff; font-weight: 800; background: var(--fw-site); }
.fw-links--list .fw-lk-ic { width: 28px; height: 28px; border-radius: 8px; font-size: 13px; }
.fw-links--pills .fw-lk-ic, .fw-links--dark .fw-lk-ic { width: 20px; height: 20px; border-radius: 6px; font-size: 10px; }
.fw-links--cards .fw-lk-k, .fw-links--stripes .fw-lk-k { color: var(--fw-site); }

/* ── modal ── */
.fw-vm { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; line-height: 1.55; }
.fw-vm *, .fw-vm *::before, .fw-vm *::after { box-sizing: border-box; }
.fw-vm-backdrop { position: absolute; inset: 0; background: rgba(7,18,36,.82); backdrop-filter: blur(3px); animation: fwFade .2s ease; }
.fw-vm-box { position: relative; display: flex; gap: 22px; max-width: 94vw; max-height: 92vh; padding: 18px; border-radius: 16px; background: #0f172a; color: #e2e8f0; box-shadow: 0 30px 80px rgba(0,0,0,.5); animation: fwIn .22s ease; }
.fw-vm-box.is-full { flex-direction: column; width: min(1100px, 94vw); }
.fw-vm-box.is-full .fw-vm-player { padding-top: 34px; }
.fw-vm-box.is-full .fw-vm-player.is-auto { max-height: calc(92vh - 150px); overflow: auto; }
.fw-vm-box.is-full .fw-media--image:not(.has-ratio) .fw-media-fill { width: auto; max-width: 100%; max-height: calc(92vh - 190px); margin: 0 auto; }
.fw-vm-box.is-full .fw-media { width: 100%; margin: 0 auto; }
.fw-vm-box.is-tall .fw-media { height: min(80vh, 760px); width: auto; }
.fw-vm-player .fw-media { box-shadow: none; }
.fw-vm-player:fullscreen { display: grid; place-items: center; background: #000; padding: 0; }
.fw-vm-player.is-light:fullscreen { background: #fff; }
.fw-vm-player:fullscreen .fw-media { width: 100% !important; max-width: none !important; height: 100% !important; max-height: none; aspect-ratio: auto !important; border-radius: 0; }
.fw-vm-player:fullscreen .fw-media > .fw-media-fill { position: absolute; inset: 0; width: 100%; height: 100%; }
.fw-vm-player:fullscreen .fw-media--image .fw-media-fill { object-fit: contain; max-height: none; }
.fw-vm-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.fw-vm-box.is-tall .fw-vm-side { width: 300px; padding-top: 34px; }
.fw-vm-kick { font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #93c5fd; }
.fw-vm-claim { margin: 0; font-size: 1.25rem; font-weight: 750; line-height: 1.3; color: #fff; }
.fw-vm-bar { position: absolute; top: 10px; right: 10px; display: flex; gap: 6px; z-index: 5; }
.fw-vm-bar button { width: 34px; height: 34px; border-radius: 9px; border: 0; background: #1e293b; color: #e2e8f0; display: grid; place-items: center; cursor: pointer; }
.fw-vm-bar button:hover { background: #334155; }
.fw-vm-bar button[aria-pressed="true"] { background: ${C.main}; color: #fff; }
.fw-vm-box.is-embedding { flex-direction: column; width: min(980px, 94vw); overflow: auto; }
@keyframes fwFade { from { opacity: 0; } }
@keyframes fwIn { from { opacity: 0; transform: translateY(10px) scale(.98); } }

/* ── embed panel ── */
.fw-em-head h3 { margin: 6px 0 2px; font-size: 1.25rem; color: #fff; }
.fw-em-head p { margin: 0 0 16px; font-size: 13.5px; color: #94a3b8; }
.fw-em-back { border: 0; background: none; color: #93c5fd; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; padding: 0; }
.fw-em-grid { display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 24px; align-items: start; }
.fw-em-field { margin-bottom: 14px; }
.fw-em-label { display: block; margin-bottom: 6px; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #94a3b8; }
.fw-seg { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 3px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
.fw-seg button { border: 0; background: none; color: #cbd5e1; font: inherit; font-size: 12.5px; font-weight: 700; padding: 6px 11px; border-radius: 7px; cursor: pointer; }
.fw-seg button:hover { color: #fff; }
.fw-seg button[aria-pressed="true"] { background: #e2e8f0; color: #0f172a; }
.fw-em-start { margin-top: 8px; width: 110px; border-radius: 8px; border: 1px solid #334155; background: #020617; color: #e2e8f0; font: 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; padding: 6px 10px; }
.fw-em-code { width: 100%; resize: vertical; border-radius: 10px; border: 1px solid #334155; background: #020617; color: #a5f3fc; font: 12px/1.55 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; padding: 10px 12px; }
.fw-em-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.fw-em-btn { border: 1px solid #334155; background: #1e293b; color: #e2e8f0; font: inherit; font-size: 13px; font-weight: 700; padding: 8px 14px; border-radius: 9px; cursor: pointer; transition: background .15s; }
.fw-em-btn:hover { background: #334155; }
.fw-em-btn.is-primary { background: ${C.main}; border-color: ${C.main}; color: #fff; }
.fw-em-btn.is-done { background: ${S.compute}; border-color: ${S.compute}; color: #fff; }
.fw-em-link { margin-top: 10px; font-size: 12px; color: #64748b; word-break: break-all; }
.fw-em-preview { padding: 18px; border-radius: 12px; background: repeating-conic-gradient(#1e293b 0% 25%, #172033 0% 50%) 0 0 / 22px 22px; border: 1px solid #334155; display: flex; justify-content: center; }
.fw-em-preview .fw-media { width: 100%; box-shadow: 0 8px 24px rgba(0,0,0,.35); }

/* modal with a custom side panel (MediaWidget) */
.fw-vm-box.has-side.is-full { flex-direction: row; align-items: center; width: min(1240px, 95vw); }
.fw-vm-box.has-side .fw-vm-player { flex: 1 1 auto; min-width: 0; padding-top: 34px; }
.fw-vm-box.has-side .fw-vm-side { flex: none; width: 320px; align-self: stretch; overflow: auto; max-height: calc(92vh - 36px); padding-top: 34px; }

/* ── small screens ── */
@media (max-width: 760px) {
  .fw-em-grid { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .fw-vm-box, .fw-vm-box.is-full, .fw-vm-box.is-tall, .fw-vm-box.is-embedding { width: 100vw; height: 100vh; max-width: none; max-height: none; border-radius: 0; flex-direction: column; justify-content: center; padding: 54px 14px 18px; overflow: auto; }
  .fw-vm-box.is-tall .fw-media { height: min(68vh, 640px); margin: 0 auto; }
  .fw-vm-box.is-tall .fw-vm-side, .fw-vm-box.has-side .fw-vm-side { width: auto; padding-top: 0; max-height: none; }
  .fw-vm-box.has-side.is-full { flex-direction: column; align-items: stretch; }
  .fw-vm-box.is-embedding { justify-content: flex-start; }
}
`;
