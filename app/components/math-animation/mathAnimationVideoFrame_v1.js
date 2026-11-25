// mathAnimationVideoFrame_v1.js
// Draws one frame of a vertical video (YouTube Short, 1080 x 1920) from a MathAnimation scene:
// site name, title, the animation, and the explanation of the current step as a caption.
// It only draws; turning the frames into a video file is done by the export script
// (see MathAnimation.md, "Video export").
//
// Usage:
//   import { createVideo } from './mathAnimationVideoFrame_v1';
//   const video = createVideo({ scene, title: 'Matrix times vector' });
//   video.totalMs                      // length of the video in ms
//   video.drawFrame(ctx, ms)           // ctx: 2D context of a 1080 x 1920 canvas
//
// Everything sits inside the area YouTube leaves free on a Short: nothing in the bottom
// 300px (title and channel overlay) and no text in the right-hand 140px beside the stage.

import { renderFrame } from './MathAnimation_v2';
import { resolveTheme } from './mathAnimationThemes_v2';

const DEFAULTS = {
  width: 1080,
  height: 1920,
  theme: 'sky',
  brand: 'learnmathclass.com',
  title: '',
  zoom: 2,            // the animation is drawn at 1/zoom of the video width and enlarged
  stageHeight: 400,   // height of the animation before enlarging
  leadInMs: 900,      // still picture before the animation starts
  holdMs: 2600,       // still picture on the result
  fadeMs: 260,        // caption fade when the step changes
  colors: {
    page: '#F6FAFE',
    brand: '#2563EB',
    title: '#06357A',
    stepLabel: '#64748B',
    stepTitle: '#2563EB',
    text: '#334155',
    track: '#CBD5E1',
    fill: '#2563EB',
  },
};

const clamp01 = (value) => Math.max(0, Math.min(1, value));

function wrapLines(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  String(text).split(/\s+/).forEach((word) => {
    const next = line ? line + ' ' + word : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function roundedBar(ctx, x, y, w, h) {
  const r = Math.min(h / 2, w / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

export function createVideo(options) {
  const o = { ...DEFAULTS, ...options, colors: { ...DEFAULTS.colors, ...(options.colors || {}) } };
  const { scene, width: W, colors } = o;
  const theme = resolveTheme(o.theme || scene.theme, scene.themeOverrides, o.themeOverrides);
  const sans = theme.font.sans;
  const duration = scene.duration || 7000;
  const steps = o.steps || scene.steps || [];
  const totalMs = o.leadInMs + duration + o.holdMs;

  const stageLogicalW = W / o.zoom;
  const stagePxH = Math.round(o.stageHeight * o.zoom);
  const stageY = 360;
  let stage = null;

  const stepIndexAt = (t) => {
    let index = 0;
    steps.forEach((step, i) => {
      if (step.at <= t) index = i;
    });
    return index;
  };
  const stepEnd = (i) => (i < steps.length - 1 ? steps[i + 1].at : 1);

  function drawFrame(ctx, ms) {
    const t = clamp01((ms - o.leadInMs) / duration);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = colors.page;
    ctx.fillRect(0, 0, W, o.height);

    // Site name and title.
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = colors.brand;
    ctx.font = '500 38px ' + sans;
    ctx.fillText(o.brand, W / 2, 150);
    ctx.fillStyle = colors.title;
    ctx.font = '500 76px ' + sans;
    const titleLines = wrapLines(ctx, o.title, W - 160);
    titleLines.forEach((line, i) => ctx.fillText(line, W / 2, 262 - (titleLines.length - 1) * 44 + i * 88));

    // The animation, drawn small on its own canvas and enlarged, so text and strokes grow with it.
    if (!stage) {
      stage = document.createElement('canvas');
      stage.width = W;
      stage.height = stagePxH;
    }
    const sctx = stage.getContext('2d');
    sctx.setTransform(o.zoom, 0, 0, o.zoom, 0, 0);
    renderFrame(sctx, scene, theme, t, stageLogicalW, o.stageHeight);
    ctx.drawImage(stage, 0, stageY);

    if (!steps.length) return;

    // Caption: the current step, faded in when it changes.
    const index = stepIndexAt(t);
    const step = steps[index];
    const sinceStepMs = index === 0 ? ms : (t - step.at) * duration;
    const alpha = clamp01(sinceStepMs / o.fadeMs);
    const top = stageY + stagePxH;

    ctx.globalAlpha = 1;
    ctx.fillStyle = colors.stepLabel;
    ctx.font = '400 36px ' + sans;
    ctx.fillText('Step ' + (index + 1) + ' of ' + steps.length, W / 2, top + 84);

    ctx.globalAlpha = alpha;
    ctx.fillStyle = colors.stepTitle;
    ctx.font = '500 62px ' + sans;
    ctx.fillText(step.title, W / 2, top + 168);
    ctx.fillStyle = colors.text;
    ctx.font = '400 44px ' + sans;
    wrapLines(ctx, step.text, 800).slice(0, 4).forEach((line, i) => ctx.fillText(line, W / 2, top + 262 + i * 62));
    ctx.globalAlpha = 1;

    // Progress: one segment per step, sized by the step's length.
    const barX = 80;
    const barW = 840;
    const gap = 10;
    const barY = top + 520;
    const usable = barW - gap * (steps.length - 1);
    let x = barX;
    steps.forEach((part, i) => {
      const w = Math.max(6, usable * (stepEnd(i) - part.at));
      ctx.fillStyle = colors.track;
      roundedBar(ctx, x, barY, w, 12);
      const done = clamp01((t - part.at) / Math.max(1e-6, stepEnd(i) - part.at));
      if (done > 0) {
        ctx.fillStyle = colors.fill;
        roundedBar(ctx, x, barY, Math.max(12, w * done), 12);
      }
      x += w + gap;
    });
  }

  return { totalMs, width: W, height: o.height, drawFrame, steps, duration };
}
