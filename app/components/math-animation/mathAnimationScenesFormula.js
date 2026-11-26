// mathAnimationScenesFormula.js
// Scenes built from real math formulas (the "formula" object type, mathAnimationFormula.js).
//
// derivationScene: a derivation shown line by line. Each line slides in under the previous one
// in the accent colour and settles to the main colour when the next one arrives; the last line
// keeps the accent colour. Every line is also an explanation step for MathAnimationFrame.

import { formulaPart, formulaPartNames } from './mathAnimationFormula';

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);

// The LaTeX inside \part{name}{...}, to tell whether two parts hold the same thing.
function partBody(tex, name) {
  const mark = 'part{' + name + '}{';
  const start = tex.indexOf(mark);
  if (start === -1) return null;
  let depth = 1;
  let i = start + mark.length;
  const from = i;
  for (; i < tex.length && depth > 0; i++) {
    if (tex[i] === '{') depth += 1;
    else if (tex[i] === '}') depth -= 1;
  }
  return tex.slice(from, i - 1).replace(/\s+/g, '');
}

// lines: [{ tex, title, text, gap }]. gap (optional) is the distance in px down to the next line.
// Pieces marked \part{name}{...} in two neighbouring lines travel from the upper line to the lower
// one (carry: false turns this off). from: { lower: 'upper' } on a line pairs parts whose names differ.
// text may hold math between $ signs: the video draws it as math; on a page pass the site's
// processContent as renderText to MathAnimationFrame.
export function derivationScene(options = {}) {
  const {
    lines = [],
    size = 28,
    lineGap = 76,
    width = 640,
    stepMs = 2600,
    holdMs = 1600,
    rise = 16,
    carry = true,
    enter = 'fade', // 'fade': a line slides in. 'write': a line is written symbol by symbol
  } = options;
  const writing = enter === 'write';
  if (!lines.length) throw new Error('derivationScene: give at least one line');

  const ys = [];
  let cursor = 24 + lineGap / 2;
  lines.forEach((line) => {
    ys.push(cursor);
    cursor += line.gap || lineGap;
  });
  const height = Math.round(cursor - lineGap / 2 + 24);
  const count = lines.length;
  const duration = count * stepMs + holdMs;
  const qEnd = (count * stepMs) / duration;
  const last = count - 1;

  const objects = lines.map((line, k) => {
    const local = (p) => clamp01(p.q - k);
    const lineSize = line.size || size;
    const riseNow = (p) => rise * (1 - smooth(seg(local(p), 0.05, 0.4)));

    // A named part that the line above also has does not just fade in: it travels down from
    // its place in the line above.
    const parts = {};
    const above = k > 0 && carry && !writing ? lines[k - 1] : null;
    if (above) {
      const aboveNames = formulaPartNames(above.tex);
      formulaPartNames(line.tex).forEach((name) => {
        const source = (line.from && line.from[name]) || name;
        if (aboveNames.indexOf(source) === -1) return;
        // Same content: a copy slides down. Changed content would sit on top of the old one at
        // the start, so it only shows once it has left the line above.
        const same = partBody(above.tex, source) === partBody(line.tex, name);
        parts[name] = {
          opacity: same ? 1 : (p) => seg(local(p), 0.3, 0.55),
          // a copy that is smaller or larger in the line above changes size on the way
          scale: !same ? 1 : (p) => {
            const start = formulaPart(above.tex, source, above.size || size);
            const end = formulaPart(line.tex, name, lineSize);
            if (!start || !end || !end.height) return 1;
            return 1 + (1 - smooth(seg(local(p), 0.1, 0.62))) * (start.height / end.height - 1);
          },
          shift: (p) => {
            const start = formulaPart(above.tex, source, above.size || size);
            const end = formulaPart(line.tex, name, lineSize);
            if (!start || !end) return [0, 0];
            const left = 1 - smooth(seg(local(p), 0.1, 0.62));
            return [
              left * (start.x - end.x),
              left * (ys[k - 1] + start.y - ys[k] - end.y) - riseNow(p),
            ];
          },
        };
      });
    }

    return {
      type: 'formula',
      tex: line.tex,
      size: lineSize,
      color: 'accent',
      colorTo: 'primary',
      // settles to the main colour as the next line starts coming in
      blend: (p) => (k === last ? 0 : seg(p.q - (k + 1), 0, 0.3)),
      at: writing ? [width / 2, ys[k]] : (p) => [width / 2, ys[k] + riseNow(p)],
      opacity: writing ? (p) => (p.q > k ? 1 : 0) : (p) => seg(local(p), 0.05, 0.35),
      write: writing ? (p) => seg(local(p), 0.02, 0.62) : undefined,
      parts,
    };
  });

  return {
    duration,
    height,
    view: { px: [width, height] },
    params: { q: 0 },
    tracks: [{ param: 'q', to: count, start: 0, end: qEnd, ease: 'linear' }],
    steps: lines.map((line, k) => ({
      at: (k * stepMs) / duration,
      title: line.title || 'Step ' + (k + 1),
      text: line.text || '',
    })),
    objects,
  };
}

// The derivative of x squared, from the definition.
export const derivativeFromDefinitionLines = [
  { tex: 'f(x) = x^2', title: 'The function', text: 'Start with $f(x) = x^2$.', gap: 70 },
  {
    tex: "f'(x) = \\part{lim}{\\lim_{h \\to 0}} \\frac{\\part{top}{f(x+h) - f(x)}}{\\part{h}{h}}",
    title: 'Definition',
    text: 'The derivative is the limit of the slope between $x$ and $x + h$ as $h$ shrinks to 0.',
  },
  {
    tex: '= \\part{lim}{\\lim_{h \\to 0}} \\frac{\\part{top}{(x+h)^2 - x^2}}{\\part{h}{h}}',
    title: 'Substitute',
    text: 'Put the function into the definition.',
  },
  {
    tex: '= \\part{lim}{\\lim_{h \\to 0}} \\frac{\\part{top}{2xh + h^2}}{\\part{h}{h}}',
    title: 'Expand',
    text: '$(x + h)^2$ is $x^2 + 2xh + h^2$. The two $x^2$ terms cancel.',
  },
  {
    tex: '= \\part{lim}{\\lim_{h \\to 0}} \\left( \\part{top}{2x + h} \\right)',
    title: 'Cancel h',
    text: 'Every term on top has a factor $h$, so divide it out.',
    gap: 70,
  },
  { tex: "f'(x) = \\part{top}{2x}", title: 'Take the limit', text: 'As $h$ goes to 0 only $2x$ is left.' },
];

// A definite integral worked with the power rule.
export const definiteIntegralLines = [
  { tex: '\\int_0^2 \\part{f}{x^2} \\, dx', title: 'The integral', text: 'The area under $x^2$ from 0 to 2.' },
  {
    tex: '= \\left[ \\part{F}{\\frac{x^3}{3}} \\right]_0^2',
    from: { F: 'f' },
    title: 'Antiderivative',
    text: 'Raise the power by one and divide by the new power.',
  },
  {
    tex: '= \\part{up}{\\frac{2^3}{3}} - \\part{low}{\\frac{0^3}{3}}',
    from: { up: 'F', low: 'F' },
    title: 'Evaluate',
    text: 'Put in the upper limit, then subtract the value at the lower limit.',
  },
  { tex: '= \\part{sum}{\\frac{8}{3}}', from: { sum: 'up' }, title: 'Result', text: 'The area is $\\frac{8}{3}$, about 2.67.' },
];

// morphScene: one expression that turns into the next, in place. Symbols that the two share
// slide to their new places, the others fade out and in. Every expression is a step.
// steps: [{ tex, title, text }]
export function morphScene(options = {}) {
  const {
    steps = [],
    size = 34,
    width = 640,
    height = 170,
    leadMs = 1400,
    stepMs = 2800,
    holdMs = 1400,
    morphPart = 0.45, // share of a step spent changing; the rest it stands still
  } = options;
  if (steps.length < 2) throw new Error('morphScene: give at least two steps');

  const count = steps.length;
  const duration = leadMs + (count - 1) * stepMs + holdMs;
  const pairAt = (p) => Math.min(Math.floor(p.q), count - 2);

  return {
    duration,
    height,
    view: { px: [width, height] },
    params: { q: 0 },
    tracks: [{ param: 'q', to: count - 1, start: leadMs / duration, end: (duration - holdMs) / duration, ease: 'linear' }],
    steps: steps.map((step, k) => ({
      at: k === 0 ? 0 : (leadMs + (k - 1) * stepMs) / duration,
      title: step.title || 'Step ' + (k + 1),
      text: step.text || '',
    })),
    objects: [
      {
        type: 'formulaMorph',
        from: (p) => steps[pairAt(p)].tex,
        to: (p) => steps[pairAt(p) + 1].tex,
        progress: (p) => seg(p.q - pairAt(p), 0, morphPart),
        at: [width / 2, height / 2],
        size,
        color: 'primary',
        colorTo: 'accent',
        // the result takes the accent colour
        blend: (p) => seg(p.q, count - 2, count - 2 + morphPart),
      },
    ],
  };
}

// Expanding a square of a sum.
export const expandSquareSteps = [
  { tex: '(x+h)^2', title: 'The square', text: 'A square means the bracket times itself.' },
  { tex: '(x+h)(x+h)', title: 'Write it twice', text: 'Write the bracket two times.' },
  {
    tex: 'x^2 + xh + hx + h^2',
    title: 'Multiply out',
    text: 'Each term of the first bracket multiplies each term of the second.',
  },
  { tex: 'x^2 + 2xh + h^2', title: 'Collect', text: '$xh$ and $hx$ are the same, so together they are $2xh$.' },
];

// The power rule: the exponent comes down in front, growing to full size on the way.
export const powerRuleLines = [
  { tex: '\\frac{d}{dx}\\, x^{\\part{n}{n}}', title: 'A power of x', text: 'Differentiate $x^n$.' },
  {
    tex: '= \\part{n}{n}\\, x^{n-1}',
    title: 'Power rule',
    text: 'The exponent comes down in front, and the power drops by one.',
  },
];

export const formulaScenes = {
  powerRule: derivationScene({ lines: powerRuleLines, size: 34, lineGap: 90, stepMs: 3200 }),
  derivativeFromDefinition: derivationScene({ lines: derivativeFromDefinitionLines }),
  definiteIntegral: derivationScene({ lines: definiteIntegralLines, lineGap: 84 }),
  definiteIntegralWritten: derivationScene({ lines: definiteIntegralLines, lineGap: 84, enter: 'write' }),
  expandSquare: morphScene({ steps: expandSquareSteps }),
};
