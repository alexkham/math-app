// lessonVideoStyles.js — styles of LessonVideo. Classes start with lv-.
import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';
import { SITE_COLORS } from '../shared/widgetStyles';

const C = FACT_COLORS;
const S = SITE_COLORS;

export const LESSON_VIDEO_CSS = `
.lv-root { box-sizing: border-box; margin: 28px 0; border: 1px solid #fecaca; border-radius: 12px; background: #fffafa; line-height: 1.6; color: #1f2937; scroll-margin-top: 110px; overflow: hidden; }
.lv-root *, .lv-root *::before, .lv-root *::after { box-sizing: border-box; }
.lv-kicker { display: block; font: 800 11px Arial, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: ${S.watch}; margin-bottom: 2px; }
.lv-title { margin: 0; font-size: 1.2rem; line-height: 1.3; color: ${C.title}; }
.lv-meta { margin-top: 3px; font: 13px Arial, sans-serif; color: ${C.muted}; }
.lv-desc { margin-top: 10px; font-size: 15.5px; }
.lv-note { margin-top: 10px; padding: 8px 12px; border-radius: 8px; background: #f1f5f9; font-size: 14.5px; color: #334155; }
.lv-block { margin-top: 14px; }
.lv-h { font: 700 11.5px Arial, sans-serif; letter-spacing: .06em; text-transform: uppercase; color: ${C.link}; margin-bottom: 4px; }
.lv-text { font-size: 15.5px; }
.lv-points { margin: 0; padding-left: 20px; font-size: 15.5px; }
.lv-points li { margin: 2px 0; }
.lv-chapters { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.lv-chapters button { width: 100%; display: flex; align-items: baseline; gap: 10px; padding: 5px 8px; border: 0; border-radius: 6px; background: none; cursor: pointer; font: inherit; font-size: 15px; text-align: left; color: #1f2937; }
.lv-chapters button:hover { background: #fee2e2; }
.lv-ts { flex: none; font: 700 12.5px Arial, sans-serif; color: #b91c1c; min-width: 42px; }
.lv-links { margin-top: 14px; }

.lv-poster { position: relative; display: block; width: 100%; aspect-ratio: 16 / 9; padding: 0; border: 0; border-radius: 8px; overflow: hidden; cursor: pointer; background: linear-gradient(135deg, ${C.main}, ${C.title}); }
.lv-poster.is-tall { aspect-ratio: 9 / 16; max-width: 240px; }
.lv-poster img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.lv-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 54px; height: 54px; border-radius: 50%; background: ${S.watch}; display: grid; place-items: center; transition: transform .15s; }
.lv-play::after { content: ""; border-left: 16px solid #fff; border-top: 10px solid transparent; border-bottom: 10px solid transparent; margin-left: 4px; }
.lv-poster:hover .lv-play { transform: translate(-50%, -50%) scale(1.08); }
.lv-poster.is-small .lv-play { width: 40px; height: 40px; }
.lv-poster.is-small .lv-play::after { border-left-width: 12px; border-top-width: 7px; border-bottom-width: 7px; margin-left: 3px; }
.lv-dur { position: absolute; right: 8px; bottom: 8px; padding: 1px 6px; border-radius: 4px; background: rgba(15, 23, 42, .85); color: #fff; font: 12px Arial, sans-serif; }

/* box: poster on the left, text on the right; the player takes the full width when playing */
.lv-row { display: flex; gap: 18px; padding: 16px; align-items: flex-start; }
.lv-side { flex: 0 0 240px; }
.lv-main { flex: 1 1 auto; min-width: 0; }
.lv-row.is-playing { flex-direction: column; }
.lv-row.is-playing .lv-side { flex: none; width: 100%; }

/* card: video on top, text under it */
.lv-card .lv-player { padding: 16px 16px 0; }
.lv-card .lv-poster.is-tall, .lv-card .fw-media--tall { margin: 0 auto; }
.lv-pad { padding: 14px 18px 18px; }

/* compact: one bar; the drawer holds the player and the text */
.lv-bar { display: flex; align-items: center; gap: 12px; padding: 10px 14px; }
.lv-yt { flex: none; width: 30px; height: 21px; border-radius: 6px; background: ${S.watch}; display: grid; place-items: center; }
.lv-yt::after { content: ""; border-left: 9px solid #fff; border-top: 6px solid transparent; border-bottom: 6px solid transparent; margin-left: 2px; }
.lv-bar-text { flex: 1 1 auto; min-width: 0; }
.lv-bar-title { display: block; font-weight: 700; color: ${C.title}; line-height: 1.3; }
.lv-btn { flex: none; padding: 6px 14px; border-radius: 999px; border: 1px solid #e2e8f0; background: #fff; cursor: pointer; font: 700 12.5px Arial, sans-serif; color: #334155; white-space: nowrap; }
.lv-btn:hover { border-color: ${C.main}; color: ${C.main}; }
.lv-btn.is-red { border-color: #fecaca; color: #b91c1c; }
.lv-btn.is-red:hover { border-color: ${S.watch}; }
.lv-drawer { padding: 4px 16px 16px; border-top: 1px dashed #fecaca; }
.lv-drawer .lv-player { margin: 12px 0 4px; }

@media (max-width: 640px) {
  .lv-row { flex-direction: column; }
  .lv-side { flex: none; width: 100%; }
  .lv-bar { flex-wrap: wrap; }
  .lv-bar-text { flex-basis: calc(100% - 42px); }
}
`;
