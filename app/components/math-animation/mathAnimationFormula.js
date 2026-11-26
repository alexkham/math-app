// mathAnimationFormula.js
// Adds the object type "formula" to MathAnimation: a LaTeX string drawn as real math
// (fractions, roots, exponents, integrals, sums, limits).
//
// Import this file once in any scenes file that uses formulas; the import registers the type.
//
//   { type: 'formula', tex: '\\frac{f(x+h)-f(x)}{h}', at: [300, 80] }
//
// Properties (value or function of the parameters, like other objects):
//   tex       LaTeX source, without $ signs
//   at        position; the formula is centred on it (see align, baseline)
//   size      height of one em in design pixels (default: theme font.token, 28)
//   color     theme colour key or CSS colour (default primary)
//   colorTo, blend   second colour and how far to blend to it, 0..1 (as on token)
//   align     'center' (default), 'left' or 'right': which side of the formula sits on at[0]
//   baseline  false (default): the box is centred on at[1]. true: the text baseline sits on at[1]
//   inline    false (default): display style, with full-size fractions. true: text style
//   opacity
//   rotate    angle in degrees, around the middle of the formula
//   write     0..1: the formula is written symbol by symbol, each traced along its outline and
//             then filled. Leave it out (or 1) for the finished formula
//   parts     settings for named parts, see below
//
// Named parts: wrap a piece of the LaTeX in \part{name}{...} and it can be animated on its own:
//
//   { type: 'formula', tex: '\\part{a}{a^2} + b^2 = c^2', at: [300, 80],
//     parts: { a: { color: 'accent', scale: (p) => 1 + 0.3 * p.k, shift: (p) => [0, -10 * p.k] } } }
//
//   per part (value or function of the parameters):
//     shift    [dx, dy] in design pixels, away from its normal place
//     scale    size factor around the middle of the part (default 1)
//     rotate   angle in degrees around the middle of the part
//     opacity  multiplied with the formula's opacity (default 1)
//     color, colorTo, blend   its own colour; without color the part follows the formula
//   The same name on several pieces makes them one part. A part may sit inside another part.
//   formulaPart(tex, name, size) tells where a part sits, for moving it from one formula to another.
//
// A second object type, "formulaMorph", turns one formula into another; see drawMorph below.
//
// How it works: MathJax turns the LaTeX into an SVG made of plain shapes, the SVG is coloured
// and loaded as a picture, and the picture is drawn on the canvas. MathJax is loaded only when
// a formula is first drawn. A formula with named parts is kept as one picture per part plus one
// for the rest, all drawn in the same place.

import { registerObjectType, requestRedraw } from './MathAnimation';

const UNITS_PER_EM = 1000; // MathJax SVG coordinates
const PICTURE_EM = 160;    // px per em of the stored picture; drawn smaller or larger as needed

let converter = null;      // (tex, display) => svg string
let loading = null;
const shapes = new Map();  // tex + mode -> { svg, w, h, ascent } in em
const pictures = new Map(); // tex + mode + colour -> { image, ready }
let pending = 0;
let idleWaiters = [];

const val = (value, params, fallback) => {
  const resolved = typeof value === 'function' ? value(params) : value;
  return resolved === undefined ? fallback : resolved;
};
const clamp01 = (value) => Math.max(0, Math.min(1, value));

function settle() {
  if (pending > 0 || !converter) return;
  const waiters = idleWaiters;
  idleWaiters = [];
  waiters.forEach((resolve) => resolve());
}

// Loads MathJax (browser only). Safe to call many times.
export function loadFormulas() {
  if (loading) return loading;
  if (typeof window === 'undefined') return Promise.resolve(false);
  loading = Promise.all([
    import('mathjax-full/js/mathjax.js'),
    import('mathjax-full/js/input/tex.js'),
    import('mathjax-full/js/output/svg.js'),
    import('mathjax-full/js/adaptors/liteAdaptor.js'),
    import('mathjax-full/js/handlers/html.js'),
    import('mathjax-full/js/input/tex/AllPackages.js'),
  ]).then(([core, texInput, svgOutput, lite, handlers, packages]) => {
    const adaptor = lite.liteAdaptor();
    handlers.RegisterHTMLHandler(adaptor);
    const doc = core.mathjax.document('', {
      InputJax: new texInput.TeX({ packages: packages.AllPackages }),
      OutputJax: new svgOutput.SVG({ fontCache: 'none' }),
    });
    converter = (tex, display) => adaptor.innerHTML(doc.convert(tex, { display }));
    requestRedraw();
    settle();
    return true;
  });
  return loading;
}

// Named parts: \part{name}{...} in the LaTeX marks a piece that can be animated on its own.
const PART_CLASS = 'ma-part-';
const PART_IN_TEX = /\\part\s*\{([\w-]+)\}/g;
const REST = '*rest'; // the layer with everything that is not a named part
const partNameOf = (node) => {
  const found = new RegExp(PART_CLASS + '([\\w-]+)').exec(node.getAttribute('class') || '');
  return found ? found[1] : null;
};

// Names of the parts marked in a LaTeX string, in order, without repeats.
export function formulaPartNames(tex) {
  const names = [];
  String(tex || '').replace(PART_IN_TEX, (all, name) => {
    if (names.indexOf(name) === -1) names.push(name);
    return all;
  });
  return names;
}

let bench = null; // hidden element used to measure parts and outlines

// Puts the formula's SVG into the hidden element, at 100 px per em, and returns it.
function onBench(shape) {
  if (typeof document === 'undefined') return null;
  if (!bench) {
    bench = document.createElement('div');
    bench.setAttribute('aria-hidden', 'true');
    bench.style.cssText = 'position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none';
    document.body.appendChild(bench);
  }
  bench.innerHTML = shape.svg;
  const svg = bench.firstElementChild;
  if (!svg) return null;
  svg.setAttribute('width', (shape.w * 100).toFixed(2));
  svg.setAttribute('height', (shape.h * 100).toFixed(2));
  svg.setAttribute('style', 'display:block;max-width:none');
  return svg;
}

// Fills shape.parts (where each part sits, in em from the top left corner) and shape.layers:
// one copy of the picture per part with only that part visible, and one with all parts hidden.
// Drawn on top of each other in the same place they give the whole formula again.
function readParts(shape) {
  if (shape.svg.indexOf(PART_CLASS) === -1) return;
  const svg = onBench(shape);
  const root = svg && svg.querySelector('g');
  if (!root) return;
  const frame = svg.getBoundingClientRect();
  const em = frame.width / shape.w;
  const nodes = Array.prototype.slice.call(svg.querySelectorAll('[class*="' + PART_CLASS + '"]'));
  const edges = {};
  nodes.forEach((node) => {
    const name = partNameOf(node);
    const r = node.getBoundingClientRect();
    const e = edges[name] || (edges[name] = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity });
    e.l = Math.min(e.l, (r.left - frame.left) / em);
    e.t = Math.min(e.t, (r.top - frame.top) / em);
    e.r = Math.max(e.r, (r.right - frame.left) / em);
    e.b = Math.max(e.b, (r.bottom - frame.top) / em);
  });
  const parts = {};
  Object.keys(edges).forEach((name) => {
    const e = edges[name];
    parts[name] = { x: (e.l + e.r) / 2, y: (e.t + e.b) / 2, w: e.r - e.l, h: e.b - e.t };
  });
  const writer = new XMLSerializer();
  const layer = (visibleName) => {
    root.setAttribute('visibility', visibleName ? 'hidden' : 'visible');
    nodes.forEach((node) => {
      node.setAttribute('visibility', visibleName && partNameOf(node) === visibleName ? 'visible' : 'hidden');
    });
    return writer.serializeToString(svg);
  };
  const layers = {};
  layers[REST] = layer(null);
  Object.keys(parts).forEach((name) => {
    layers[name] = layer(name);
  });
  bench.innerHTML = '';
  shape.parts = parts;
  shape.layers = layers;
}

function shapeOf(tex, inline) {
  const key = (inline ? 'i:' : 'd:') + tex;
  if (shapes.has(key)) return shapes.get(key);
  let shape = null;
  try {
    const svg = converter(String(tex).replace(PART_IN_TEX, '\\class{' + PART_CLASS + '$1}'), !inline);
    const box = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg);
    if (box) {
      const w = Number(box[3]) / UNITS_PER_EM;
      const h = Number(box[4]) / UNITS_PER_EM;
      shape = { key, svg, w, h, ascent: -Number(box[2]) / UNITS_PER_EM, parts: null, layers: null, glyphs: null };
      readParts(shape);
    }
  } catch (error) {
    shape = null;
  }
  shapes.set(key, shape);
  return shape;
}

function pictureOf(shape, color, layer) {
  const key = shape.key + '|' + color + (layer ? '|' + layer : '');
  if (pictures.has(key)) return pictures.get(key);
  const svg = (layer ? shape.layers[layer] : shape.svg)
    .replace(/currentColor/g, color)
    .replace(/ width="[^"]*"/, ' width="' + (shape.w * PICTURE_EM).toFixed(2) + '"')
    .replace(/ height="[^"]*"/, ' height="' + (shape.h * PICTURE_EM).toFixed(2) + '"')
    .replace(/ style="[^"]*"/, '');
  const picture = { image: new Image(), ready: false };
  pending += 1;
  const done = (ok) => {
    picture.ready = ok;
    pending -= 1;
    if (ok) requestRedraw();
    settle();
  };
  picture.image.onload = () => done(true);
  picture.image.onerror = () => done(false);
  picture.image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  pictures.set(key, picture);
  return picture;
}

// Width and height of a formula in design pixels, for layouts. Returns null until MathJax
// has loaded, so use it inside a function property: at: (p) => { const s = formulaSize(...) ... }.
export function formulaSize(tex, size = 28, inline = false) {
  if (!converter) return null;
  const shape = shapeOf(tex, inline);
  return shape ? { width: shape.w * size, height: shape.h * size, ascent: shape.ascent * size } : null;
}

// Where a named part sits: x, y = its middle measured from the middle of the formula's box,
// in design pixels, plus its width and height. Add them to `at` of a centred formula to get the
// part's place in the scene. Returns null until MathJax has loaded or if there is no such part.
export function formulaPart(tex, name, size = 28, inline = false) {
  if (!converter) return null;
  const shape = shapeOf(tex, inline);
  const part = shape && shape.parts && shape.parts[name];
  if (!part) return null;
  return {
    x: (part.x - shape.w / 2) * size,
    y: (part.y - shape.h / 2) * size,
    width: part.w * size,
    height: part.h * size,
  };
}

// Draws a formula straight on a canvas, outside a scene: left edge at x, text baseline at y,
// size = px per em, color = CSS colour. Returns false while MathJax or the picture is loading.
// The video captions use this.
export function drawFormulaAt(ctx, tex, x, y, size, color, inline = true) {
  if (!converter) {
    loadFormulas();
    return false;
  }
  const shape = shapeOf(tex, inline);
  if (!shape) return true;
  const picture = pictureOf(shape, color);
  if (!picture.ready) return false;
  ctx.drawImage(picture.image, x, y - shape.ascent * size, shape.w * size, shape.h * size);
  return true;
}

// Resolves when MathJax is loaded and every picture asked for so far has finished loading.
// The video export waits on this before saving a frame.
export function whenFormulasIdle() {
  return loadFormulas().then(() => new Promise((resolve) => {
    idleWaiters.push(resolve);
    settle();
  }));
}

export const formulasPending = () => !converter || pending > 0;

function drawFormula(ctx, o, p, env, alpha) {
  const tex = val(o.tex, p);
  if (tex === undefined || tex === '') return;
  if (!converter) {
    loadFormulas();
    return;
  }
  const shape = shapeOf(tex, o.inline);
  if (!shape) return;
  const at = val(o.at, p, [0, 0]);
  const size = val(o.size, p, env.theme.font.token) * env.scale;
  const w = shape.w * size;
  const h = shape.h * size;
  const x = env.X(at[0]) - (o.align === 'left' ? 0 : o.align === 'right' ? w : w / 2);
  const y = env.Y(at[1]) - (o.baseline ? shape.ascent * size : h / 2);
  const blend = o.colorTo ? clamp01(val(o.blend, p, 0)) : 0;
  const turn = (val(o.rotate, p, 0) * Math.PI) / 180;
  const written = o.write === undefined ? 1 : clamp01(val(o.write, p, 1));
  if (turn) {
    // the whole formula turns around its middle
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(turn);
    ctx.translate(-(x + w / 2), -(y + h / 2));
  }
  if (written < 1) {
    // being written: drawn from its outlines, symbol by symbol; part settings wait until it is done
    const first = env.col(o.color || 'primary');
    drawWritten(ctx, shape, x, y, size, first, alpha * (1 - blend), written);
    if (blend > 0) drawWritten(ctx, shape, x, y, size, env.col(o.colorTo), alpha * blend, written);
    if (turn) ctx.restore();
    return;
  }
  const paint = (layer, color, opacity, dx, dy, zoom, angle, box) => {
    if (opacity <= 0) return;
    const picture = pictureOf(shape, env.col(color), layer);
    if (!picture.ready) return;
    ctx.globalAlpha = alpha * opacity;
    if ((zoom !== 1 || angle) && box) {
      // grow, shrink or turn around the middle of the part
      const cx = x + dx + box.x * size;
      const cy = y + dy + box.y * size;
      ctx.save();
      ctx.translate(cx, cy);
      if (angle) ctx.rotate(angle);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);
      ctx.drawImage(picture.image, x + dx, y + dy, w, h);
      ctx.restore();
    } else {
      ctx.drawImage(picture.image, x + dx, y + dy, w, h);
    }
  };
  const paintBlended = (layer, color, colorTo, mix, opacity, dx, dy, zoom, angle, box) => {
    paint(layer, color, opacity * (1 - mix), dx, dy, zoom, angle, box);
    if (mix > 0) paint(layer, colorTo, opacity * mix, dx, dy, zoom, angle, box);
  };
  if (!shape.parts) {
    paintBlended(null, o.color || 'primary', o.colorTo, blend, 1, 0, 0, 1, 0, null);
    if (turn) ctx.restore();
    return;
  }
  // Everything that is not a named part first, then each part with its own settings.
  // A part without a colour of its own follows the formula's colour.
  paintBlended(REST, o.color || 'primary', o.colorTo, blend, 1, 0, 0, 1, 0, null);
  Object.keys(shape.parts).forEach((name) => {
    const part = (o.parts && o.parts[name]) || {};
    const shift = val(part.shift, p, null) || [0, 0];
    const ownColor = val(part.color, p);
    const ownMix = ownColor && part.colorTo ? clamp01(val(part.blend, p, 0)) : 0;
    paintBlended(
      name,
      ownColor || o.color || 'primary',
      ownColor ? part.colorTo : o.colorTo,
      ownColor ? ownMix : blend,
      clamp01(val(part.opacity, p, 1)),
      shift[0] * env.scale,
      shift[1] * env.scale,
      val(part.scale, p, 1),
      (val(part.rotate, p, 0) * Math.PI) / 180,
      shape.parts[name],
    );
  });
  if (turn) ctx.restore();
}

// ---------------------------------------------------------------------------------------------
// Outlines: the formula as separate shapes, one per symbol, used for writing a formula stroke by
// stroke and for morphing one formula into another.

// Each entry: { d, m, length, code, path }. d is the outline, m = [a, b, c, d, e, f] places it in
// em measured from the top left corner of the formula, length is the length of the outline,
// code tells which symbol it is ('rect' for fraction lines and root bars).
function glyphsOf(shape) {
  if (shape.glyphs) return shape.glyphs;
  shape.glyphs = [];
  const svg = onBench(shape);
  if (!svg) return shape.glyphs;
  const view = svg.viewBox.baseVal;
  const toRoot = svg.getScreenCTM().inverse();
  Array.prototype.forEach.call(svg.querySelectorAll('path, rect'), (node) => {
    const isRect = node.tagName.toLowerCase() === 'rect';
    const d = isRect ? 'M0 0H1V1H0Z' : node.getAttribute('d');
    if (!d) return;
    let k = toRoot.multiply(node.getScreenCTM());
    if (isRect) {
      k = k
        .translate(node.x.baseVal.value, node.y.baseVal.value)
        .scaleNonUniform(node.width.baseVal.value, node.height.baseVal.value);
    }
    const u = UNITS_PER_EM;
    shape.glyphs.push({
      d,
      m: [k.a / u, k.b / u, k.c / u, k.d / u, (k.e - view.x) / u, (k.f - view.y) / u],
      length: isRect ? 4 : node.getTotalLength(),
      code: isRect ? 'rect' : node.getAttribute('data-c') || d.slice(0, 24),
      path: null,
    });
  });
  bench.innerHTML = '';
  return shape.glyphs;
}

const pathOf = (glyph) => glyph.path || (glyph.path = new Path2D(glyph.d));
// where an outline lands on the canvas: formula corner (x, y), size px per em
const onCanvas = (m, x, y, size) => [m[0] * size, m[1] * size, m[2] * size, m[3] * size, x + m[4] * size, y + m[5] * size];
const smoothStep = (t) => t * t * (3 - 2 * t);

// amount 0..1: the symbols appear one after another; each is traced along its outline, then filled.
function drawWritten(ctx, shape, x, y, size, color, alpha, amount) {
  if (alpha <= 0) return;
  const glyphs = glyphsOf(shape);
  const span = 3; // how many symbols are in progress at once
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  glyphs.forEach((glyph, i) => {
    const u = clamp01((amount * (glyphs.length - 1 + span) - i) / span);
    if (u <= 0) return;
    const M = onCanvas(glyph.m, x, y, size);
    const fill = clamp01((u - 0.45) / 0.55);
    ctx.save();
    ctx.transform(M[0], M[1], M[2], M[3], M[4], M[5]);
    if (glyph.code !== 'rect' && u < 1) {
      const unit = Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2])) || 1;
      ctx.globalAlpha = alpha * (1 - fill);
      ctx.lineWidth = (0.045 * size) / unit;
      ctx.setLineDash([glyph.length * clamp01(u / 0.6), glyph.length]);
      ctx.stroke(pathOf(glyph));
    }
    ctx.globalAlpha = alpha * (glyph.code === 'rect' ? u : fill);
    ctx.fill(pathOf(glyph));
    ctx.restore();
  });
  ctx.restore();
}

// Pairs the symbols of two formulas: the first x with the first x, the second with the second...
const matches = new Map();
function matchGlyphs(a, b) {
  const key = a.key + ' > ' + b.key;
  if (matches.has(key)) return matches.get(key);
  const waiting = {};
  glyphsOf(b).forEach((glyph) => {
    (waiting[glyph.code] || (waiting[glyph.code] = [])).push(glyph);
  });
  const result = { moved: [], gone: [], come: [] };
  glyphsOf(a).forEach((glyph) => {
    const line = waiting[glyph.code];
    if (line && line.length) result.moved.push([glyph, line.shift()]);
    else result.gone.push(glyph);
  });
  Object.keys(waiting).forEach((code) => {
    waiting[code].forEach((glyph) => result.come.push(glyph));
  });
  matches.set(key, result);
  return result;
}

// Object type "formulaMorph": one formula turning into another.
//   { type: 'formulaMorph', from: '(x+h)^2', to: 'x^2 + 2xh + h^2', progress: (p) => p.k, at: [320, 80] }
// progress 0 shows `from`, 1 shows `to`. Symbols that both have slide to their new places, the
// others fade out and in. from, to, progress, at, size, opacity: value or function.
// Also: color, colorTo, blend, align, baseline, inline, rotate, as on "formula".
function drawMorph(ctx, o, p, env, alpha) {
  if (!converter) {
    loadFormulas();
    return;
  }
  const a = shapeOf(val(o.from, p, ''), o.inline);
  const b = shapeOf(val(o.to, p, ''), o.inline);
  if (!a || !b) return;
  const t = clamp01(val(o.progress, p, 0));
  const at = val(o.at, p, [0, 0]);
  const size = val(o.size, p, env.theme.font.token) * env.scale;
  const corner = (shape) => [
    env.X(at[0]) - (o.align === 'left' ? 0 : o.align === 'right' ? shape.w * size : (shape.w * size) / 2),
    env.Y(at[1]) - (o.baseline ? shape.ascent * size : (shape.h * size) / 2),
  ];
  const ca = corner(a);
  const cb = corner(b);
  const pairs = matchGlyphs(a, b);
  const e = smoothStep(t);
  const blend = o.colorTo ? clamp01(val(o.blend, p, 0)) : 0;
  const turn = (val(o.rotate, p, 0) * Math.PI) / 180;

  const fillAt = (glyph, M, opacity) => {
    if (opacity <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha * opacity;
    ctx.transform(M[0], M[1], M[2], M[3], M[4], M[5]);
    ctx.fill(pathOf(glyph));
    ctx.restore();
  };
  const pass = (color, strength) => {
    if (strength <= 0) return;
    ctx.fillStyle = env.col(color);
    pairs.gone.forEach((glyph) => fillAt(glyph, onCanvas(glyph.m, ca[0], ca[1], size), strength * (1 - clamp01(t / 0.45))));
    pairs.come.forEach((glyph) => fillAt(glyph, onCanvas(glyph.m, cb[0], cb[1], size), strength * clamp01((t - 0.55) / 0.45)));
    pairs.moved.forEach(([from, to]) => {
      const A = onCanvas(from.m, ca[0], ca[1], size);
      const B = onCanvas(to.m, cb[0], cb[1], size);
      const M = A.map((value, i) => value + (B[i] - value) * e);
      if (from.d === to.d) {
        fillAt(from, M, strength);
      } else {
        fillAt(from, M, strength * (1 - e));
        fillAt(to, M, strength * e);
      }
    });
  };

  ctx.save();
  if (turn) {
    ctx.translate(env.X(at[0]), env.Y(at[1]));
    ctx.rotate(turn);
    ctx.translate(-env.X(at[0]), -env.Y(at[1]));
  }
  pass(o.color || 'primary', 1 - blend);
  if (blend > 0) pass(o.colorTo, blend);
  ctx.restore();
}

registerObjectType('formula', drawFormula);
registerObjectType('formulaMorph', drawMorph);
