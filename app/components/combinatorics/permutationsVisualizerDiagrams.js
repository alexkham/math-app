// Static SVG diagrams for the Permutations Visualizer page sections (Line 1).
// Each diagram freezes PermutationsVisualizer2 at one (n, step, mode),
// replicating its rendering: partial arrangements sorted as in the tool and
// grouped into one tinted row per first item; each arrangement is a white box
// (1px #d1d5db border, 4px padding, radius 4) of 30px circles with 4px gaps;
// boxes are 8px apart and wrap inside the row; rows have 8px padding and a
// 16px gap. Colour mode fills the circles; letter mode draws grey circles
// with a black border and bold A, B, C.
// The live tool picks each item's saturation and lightness at random
// (70-100%, 40-60%) around an evenly spaced hue. The diagrams use the middle
// of those ranges (85%, 50%), so hues match the tool and shades are typical.
// The row tint follows getDilutedColor: hsla(hue, 45%, 80%, 0.3).
// Consumed by getStaticProps of the page via demoUnitFrame.

const BALL = 30;
const GAP = 4;
const BOX_PAD = 4;
const BOX_GAP = 8;
const ROW_PAD = 8;
const ROW_GAP = 16;
const HEAD = 78;
const SANS = 'Arial, sans-serif';

const hue = (i, n) => Math.round((i * 360) / n);
const ballColor = (i, n) => `hsl(${hue(i, n)}, 85%, 50%)`;
const rowTint = (i, n) => `hsla(${hue(i, n)}, 45%, 80%, 0.3)`;

const factorial = (k) => (k <= 1 ? 1 : k * factorial(k - 1));

// Same build and order as generateNextStep in the component.
function partials(n, step) {
  let perms = [[]];
  for (let s = 0; s < step; s++) {
    const next = [];
    perms.forEach((p) => {
      for (let i = 0; i < n; i++) if (!p.includes(i)) next.push([...p, i]);
    });
    perms = next;
  }
  return perms;
}

function ball(cx, cy, i, n, letters) {
  if (letters) {
    return (
      `<circle cx="${cx}" cy="${cy}" r="${BALL / 2 - 0.5}" fill="#f0f0f0" stroke="#000000" stroke-width="1"/>` +
      `<text x="${cx}" y="${cy + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="#000000" font-family="${SANS}">${String.fromCharCode(65 + i)}</text>`
    );
  }
  return `<circle cx="${cx}" cy="${cy}" r="${BALL / 2}" fill="${ballColor(i, n)}"/>`;
}

function diagram({ n, step, letters = false, width = 520 }) {
  const perms = partials(n, step);
  const boxW = step * (BALL + GAP) + 2 * BOX_PAD + 2;
  const boxH = BALL + GAP + 2 * BOX_PAD + 2;
  const inner = width - 2 * ROW_PAD;
  const perLine = Math.max(1, Math.floor((inner + BOX_GAP) / (boxW + BOX_GAP)));

  let body = '';
  // header: the item row and the tool's three counters
  for (let i = 0; i < n; i++) {
    body += ball(ROW_PAD + BALL / 2 + i * (BALL + GAP), 24, i, n, letters);
  }
  const total = factorial(n);
  body += `<text x="${width}" y="18" font-size="13" text-anchor="end" fill="#111827" font-family="${SANS}">Step: ${step} of ${n}</text>`;
  body += `<text x="${width}" y="38" font-size="13" text-anchor="end" fill="#111827" font-family="${SANS}">Number of partial permutations: ${perms.length}</text>`;
  body += `<text x="${width}" y="58" font-size="13" text-anchor="end" fill="#111827" font-family="${SANS}">Total number of permutations: ${total}</text>`;

  let y = HEAD;
  for (let first = 0; first < n; first++) {
    const group = perms.filter((p) => p[0] === first);
    if (group.length === 0) continue;
    const lines = Math.ceil(group.length / perLine);
    const rowH = 2 * ROW_PAD + lines * (boxH + BOX_GAP);
    body += `<rect x="0" y="${y}" width="${width}" height="${rowH}" rx="4" fill="${rowTint(first, n)}"/>`;
    group.forEach((p, k) => {
      const bx = ROW_PAD + (k % perLine) * (boxW + BOX_GAP);
      const by = y + ROW_PAD + Math.floor(k / perLine) * (boxH + BOX_GAP);
      body += `<rect x="${bx + 0.5}" y="${by + 0.5}" width="${boxW - 1}" height="${boxH - 1}" rx="4" fill="#ffffff" stroke="#d1d5db" stroke-width="1"/>`;
      p.forEach((item, j) => {
        body += ball(bx + 1 + BOX_PAD + BALL / 2 + j * (BALL + GAP), by + 1 + BOX_PAD + BALL / 2, item, n, letters);
      });
    });
    y += rowH + ROW_GAP;
  }
  const height = y - ROW_GAP + 8;
  const M = 14;
  const vbW = width + 2 * M;
  const vbH = height + 2 * M;
  const scale = Math.min(1, 460 / vbW);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(vbW * scale)}" height="${Math.round(vbH * scale)}" viewBox="${-M} ${-M} ${vbW} ${vbH}" style="display:block" role="img" aria-label="Permutations visualizer frozen at step ${step} of ${n}: ${perms.length} arrangements built">` +
    `<rect x="${-M}" y="${-M}" width="${vbW}" height="${vbH}" rx="8" fill="#ffffff"/>` +
    body +
    `</svg>`
  );
}

const permutationsVisualizerDiagrams = {
  firstChoice: diagram({ n: 3, step: 1 }),
  secondChoice: diagram({ n: 3, step: 2 }),
  completeThree: diagram({ n: 3, step: 3, letters: true }),
  completeFour: diagram({ n: 4, step: 4, width: 640 }),
};

export default permutationsVisualizerDiagrams;
