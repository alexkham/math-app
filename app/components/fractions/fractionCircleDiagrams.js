// Frozen-state SVGs for the Fraction Visualizer (Line 1 anchor mesh, 2026-12-27).
// Replicates app/components/fractions/FractionCircle.jsx: the fraction is first
// reduced by its GCD; the circle size comes from the REDUCED denominator
// (<=25: 200px, <=50: 300px, <=100: 400px, else 500px); radius = 0.45 size,
// labels at 0.7 radius, label font 12/10/8/6px by the same thresholds.
// Shaded parts are #3b82f6 at 0.3 opacity, division lines black 0.5 width at
// 0.5 opacity, starting at 12 o'clock and going clockwise. An improper fraction
// shows ONE shaded circle labelled "N full circle(s)" (24px bold), a 64px "+",
// then the circle for the rest. Below sits the results table: Input Fraction,
// Normalized, Decimal (3 places), Percentage (2 places) of the INPUT fraction.
// Server-side only: build the strings in getStaticProps.

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
const BLUE = '#3b82f6';

const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

function sizeFor(d) {
  if (d <= 25) return 200;
  if (d <= 50) return 300;
  if (d <= 100) return 400;
  return 500;
}
function fontFor(d) {
  if (d <= 25) return 12;
  if (d <= 50) return 10;
  if (d <= 100) return 8;
  return 6;
}
const f2 = (v) => Math.round(v * 100) / 100;

// One circle as an SVG fragment at (x, y), the same drawing as CircleDisplay.
function circle(x, y, size, num, den, full) {
  const r = size * 0.45, c = size / 2, lr = r * 0.7;
  const cx = x + c, cy = y + c;
  const pt = (rad, deg) => {
    const a = (deg - 90) * Math.PI / 180;
    return [f2(cx + rad * Math.cos(a)), f2(cy + rad * Math.sin(a))];
  };
  let s = `<circle cx="${cx}" cy="${cy}" r="${f2(r)}" fill="${full ? BLUE : '#fff'}" fill-opacity="${full ? 0.3 : 1}" stroke="#000" stroke-width="1"/>`;
  if (full) return s;
  const step = 360 / den;
  for (let i = 0; i < num; i++) {
    const [sx, sy] = pt(r, (i + 1) * step);
    const [ex, ey] = pt(r, i * step);
    s += `<path d="M ${cx} ${cy} L ${sx} ${sy} A ${f2(r)} ${f2(r)} 0 ${step <= 180 ? 0 : 1} 0 ${ex} ${ey} Z" fill="${BLUE}" fill-opacity="0.3"/>`;
  }
  for (let i = 0; i < den; i++) {
    const [lx, ly] = pt(r, i * step);
    s += `<line x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}" stroke="#000" stroke-width="0.5" stroke-opacity="0.5"/>`;
  }
  const fs = fontFor(den);
  for (let i = 0; i < den; i++) {
    const [tx, ty] = pt(lr, i * step + step / 2);
    s += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-family="${FONT}">${i + 1}</text>`;
  }
  return s;
}

// The tool's results table, drawn at (x, y) with width w.
function table(x, y, w, n, d, rn, rd) {
  const v = n / d;
  const cells = [`${n}/${d}`, `${rn}/${rd}`, v.toFixed(3), `${(v * 100).toFixed(2)}%`];
  const heads = ['INPUT FRACTION', 'NORMALIZED', 'DECIMAL', 'PERCENTAGE'];
  const cw = w / 4, hh = 38, rh = 46;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh + rh}" rx="8" fill="#fff" stroke="#e5e7eb"/>`;
  s += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${hh}" rx="8" fill="#f9fafb"/>`;
  s += `<line x1="${x}" y1="${y + hh}" x2="${x + w}" y2="${y + hh}" stroke="#e5e7eb"/>`;
  heads.forEach((h, i) => {
    s += `<text x="${x + i * cw + 14}" y="${y + hh / 2}" dominant-baseline="middle" font-size="10" font-weight="500" fill="#6b7280" font-family="${FONT}">${h}</text>`;
  });
  cells.forEach((t, i) => {
    const hl = i === 1 && (rn !== n || rd !== d);
    s += `<text x="${x + i * cw + 14}" y="${y + hh + rh / 2}" dominant-baseline="middle" font-size="14" fill="${hl ? '#1d4ed8' : '#111827'}" font-weight="${hl ? 700 : 400}" font-family="${FONT}">${t}</text>`;
  });
  return { svg: s, h: hh + rh };
}

/**
 * Freeze the tool on numerator n, denominator d.
 * @param {number} n
 * @param {number} d
 * @param {object} [o] { table: true } to draw the results table under the circle(s)
 * @returns {string} SVG markup
 */
export function freezeFraction(n, d, o = {}) {
  const withTable = o.table !== false;
  const g = gcd(n, d) || 1;
  const rn = n / g, rd = d / g;
  const size = sizeFor(rd);
  const whole = Math.floor(rn / rd);
  const rest = rn % rd;
  const PAD = 16, GAP = 32, LABEL_H = n === 0 ? 0 : 38;

  const items = [];
  if (whole > 0) items.push({ kind: 'full', w: size });
  if (whole > 0 && rest > 0) items.push({ kind: 'plus', w: 40 });
  if (rest > 0) items.push({ kind: 'part', w: size });
  const rowW = items.reduce((a, it) => a + it.w, 0) + GAP * Math.max(0, items.length - 1);
  const tableW = 440;
  const W = Math.max(rowW, withTable ? tableW : 0, 200) + 2 * PAD;
  const topY = PAD + (whole > 0 ? LABEL_H : 0);
  const rowH = items.length ? size : 0;

  let body = '';
  let x = (W - rowW) / 2;
  for (const it of items) {
    if (it.kind === 'full') {
      body += `<text x="${x + size / 2}" y="${PAD + 22}" text-anchor="middle" font-size="24" font-weight="700" fill="#111" font-family="${FONT}">${whole} full circle${whole > 1 ? 's' : ''}</text>`;
      body += circle(x, topY, size, 0, 1, true);
    } else if (it.kind === 'plus') {
      body += `<text x="${x + 20}" y="${topY + size / 2}" text-anchor="middle" dominant-baseline="middle" font-size="56" font-weight="700" fill="#111" font-family="${FONT}">+</text>`;
    } else {
      body += circle(x, topY, size, rest, rd, false);
    }
    x += it.w + GAP;
  }
  let y = topY + rowH + (items.length ? 18 : 0);
  if (!items.length) {
    body += `<text x="${W / 2}" y="${PAD + 24}" text-anchor="middle" font-size="13" fill="#64748b" font-family="${FONT}">(no circle is drawn)</text>`;
    y = PAD + 48;
  }
  if (withTable) {
    const t = table((W - tableW) / 2, y, tableW, n, d, rn, rd);
    body += t.svg;
    y += t.h;
  }
  const H = y + PAD;
  const label = `Fraction visualizer frozen on ${n}/${d}` + (rn !== n ? `, shown as ${rn}/${rd}` : '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f2(W)} ${f2(H)}" width="${f2(W)}" height="${f2(H)}" role="img" aria-label="${label}" style="background:#fff;border:1px solid #e2e8f0;border-radius:12px">${body}</svg>`;
}

const fractionCircleDiagrams = {
  proper: freezeFraction(3, 4),          // the tool's own start state
  unit: freezeFraction(1, 4),
  notSimplest: freezeFraction(6, 8),     // drawn as 3/4: same picture as `proper`
  improper: freezeFraction(7, 4),        // 1 full circle + 3/4
  whole: freezeFraction(8, 4),           // 2 full circles, nothing else
  large: freezeFraction(7, 30),          // reduced denominator 30: 300px circle, 10px labels
  zero: freezeFraction(0, 5),            // reduces to 0/1: no circle at all
  compareA: freezeFraction(2, 3, { table: false }),
  compareB: freezeFraction(3, 5, { table: false }),
  half: freezeFraction(1, 2, { table: false }),
};

export default fractionCircleDiagrams;
