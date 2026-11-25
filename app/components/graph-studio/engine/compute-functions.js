// Graph Studio — engine: the function tasks of "Calculator with graph"
//
// Eight tasks about one function (or two), each the calculator twin of a
// visual tool: domain, range, asymptotes, symmetry, inverse, composition,
// transformation, piecewise. computeTask (compute.js) hands them over here.
//
//   functionTask(task, input, ctx)  →  the same shape computeTask returns,
//   plus `base` when the reader's own row f should be drawn differently:
//     base: { hidden: true } | { dashed: true, width: 1.5, color: '#64748b' }
//
// ctx: { f (analysis of input.f), F (its TeX), num, fail, out, GEN }
//
// Everything is worked out from analyzeFunction (analysis.js), which studies
// the function on the window [-10, 10]; answers say so where it matters.
// Pure JavaScript: no React, no DOM.

import { simplify, rationalize } from 'mathjs';
import { analyzeFunction, readFunction, substituteX, valueAt } from './analysis.js';
import { nodeToTex } from './language.js';

export const FUNCTION_TASKS = [
  { id: 'domain', label: 'Domain', needs: ['f'] },
  { id: 'range', label: 'Range', needs: ['f'] },
  { id: 'asymptotes', label: 'Asymptotes', needs: ['f'] },
  { id: 'symmetry', label: 'Even or odd', needs: ['f'] },
  { id: 'inverse', label: 'Inverse function', needs: ['f', 'x0'], labels: { x0: 'Undo the value y =' } },
  { id: 'composition', label: 'Composition', needs: ['f', 'g', 'x0'], labels: { x0: 'Trace x =' } },
  { id: 'transformation', label: 'Transformation', needs: ['f', 'a', 'b', 'h', 'k'], labels: { a: 'Vertical scale a', b: 'Horizontal scale b', h: 'Shift right h', k: 'Shift up k' } },
  { id: 'piecewise', label: 'Piecewise function', needs: ['f', 'g', 'x0'], labels: { x0: 'Break at x =' }, fieldTex: { f: 'L(x) =', g: 'R(x) =' } }
];

const BLUE = 'rgba(37, 99, 235, 0.55)';
const RED = '#DC2626', GREEN = '#15803D', GRAY = '#94a3b8', TEAL = '#14B8A6';

// ---------- writing numbers and sets ----------
// a number as TeX: fractions of π where they are exact, otherwise up to four decimals
function piTex(v) {
  if (Math.abs(v) < 1e-9) return '0';
  const m = v / Math.PI;
  for (const d of [1, 2, 3, 4, 6]) {
    const n = m * d;
    if (Math.abs(n - Math.round(n)) < 1e-7 && Math.abs(Math.round(n)) <= 24) {
      const k = Math.round(n), a = Math.abs(k), top = a === 1 ? '\\pi' : `${a}\\pi`;
      return (k < 0 ? '-' : '') + (d === 1 ? top : `\\frac{${top}}{${d}}`);
    }
  }
  return null;
}
const plain = v => { const r = Number(v.toFixed(4)); return String(Object.is(r, -0) ? 0 : r); };
const tx = v => (v === Infinity ? '\\infty' : v === -Infinity ? '-\\infty' : piTex(v) || plain(v));
const famTex = s => s.replace(/π/g, '\\pi ').replace(/−/g, '-').replace(/k/g, 'k');

function intervalTex(from, to, lc, rc) {
  return `${lc && Number.isFinite(from) ? '[' : '('}${tx(from)},\\ ${tx(to)}${rc && Number.isFinite(to) ? ']' : ')'}`;
}

// the domain of an analysis: TeX, a sentence in inequalities, and pieces for drawing
function domainOf(d) {
  const P = d.domainParts;
  const whole = P.segments.length === 1 && P.segments[0].from === -Infinity && P.segments[0].to === Infinity;
  if (P.family) return { tex: `\\mathbb{R} \\setminus \\{${famTex(P.family)},\\ k \\in \\mathbb{Z}\\}`, whole: false, pieces: split(P) };
  if (whole && !P.removed.length) return { tex: '\\mathbb{R}', whole: true, pieces: split(P) };
  const minus = P.removed.length ? ` \\setminus \\{${P.removed.map(r => tx(r.x)).join(',\\ ')}\\}` : '';
  if (whole) return { tex: `\\mathbb{R}${minus}`, whole: false, pieces: split(P) };
  return { tex: P.segments.map(s => intervalTex(s.from, s.to, s.lc, s.rc)).join(' \\cup ') + minus, whole: false, pieces: split(P) };
}
// segments cut at the single left-out points, for the stretch on the x-axis
function split(P) {
  const out = [];
  for (const s of P.segments) {
    const cuts = P.removed.map(r => r.x).filter(x => x > s.from && x < s.to).sort((a, b) => a - b);
    let from = s.from, open = !s.lc;
    for (const c of cuts) { out.push({ from, to: c, openFrom: open, openTo: true }); from = c; open = true; }
    out.push({ from, to: s.to, openFrom: open, openTo: !s.rc });
  }
  return out;
}

// the range, tidied: bounds rounded, a level that is only approached left open,
// and two pieces that meet at one missing value written as "all but that value"
function rangeOf(d) {
  const attained = v => d.extrema.some(e => Math.abs(valueAt(d, e.x) - v) < 1e-6)
    || d.domainParts.segments.some(s => (s.lc && Math.abs(valueAt(d, s.from) - v) < 1e-6) || (s.rc && Math.abs(valueAt(d, s.to) - v) < 1e-6));
  const level = v => d.horizAsymptotes.some(h => Math.abs(h.y - v) < 1e-3);
  const snap = v => (Number.isFinite(v) ? Number(v.toFixed(3)) : v);
  let parts = (d.rangeParts || []).map(r => {
    let { lo, hi, loOpen, hiOpen } = r;
    if (Number.isFinite(lo) && level(lo) && !attained(lo)) loOpen = true;
    if (Number.isFinite(hi) && level(hi) && !attained(hi)) hiOpen = true;
    return { lo: snap(lo), hi: snap(hi), loOpen: loOpen || lo === -Infinity, hiOpen: hiOpen || hi === Infinity };
  });
  // join pieces that overlap or touch at a value one of them holds
  const joined = [];
  for (const r of parts.sort((p, q) => p.lo - q.lo)) {
    const last = joined[joined.length - 1];
    if (last && (r.lo < last.hi || (r.lo === last.hi && !(r.loOpen && last.hiOpen)))) {
      if (r.hi > last.hi || (r.hi === last.hi && !r.hiOpen)) { last.hi = r.hi; last.hiOpen = r.hiOpen; }
    } else joined.push({ ...r });
  }
  parts = joined;
  if (!parts.length) return { tex: '\\varnothing', parts, missing: [] };
  const all = parts.length === 1 && parts[0].lo === -Infinity && parts[0].hi === Infinity;
  if (all) return { tex: '\\mathbb{R}', parts, missing: [], all: true };
  // (-∞, c) ∪ (c, ∞): everything but c
  const missing = [];
  for (let i = 0; i + 1 < parts.length; i++) if (parts[i].hi === parts[i + 1].lo && parts[i].hiOpen && parts[i + 1].loOpen) missing.push(parts[i].hi);
  if (missing.length === parts.length - 1 && parts[0].lo === -Infinity && parts[parts.length - 1].hi === Infinity) {
    return { tex: `\\mathbb{R} \\setminus \\{${missing.map(tx).join(',\\ ')}\\}`, parts, missing };
  }
  return { tex: parts.map(r => intervalTex(r.lo, r.hi, !r.loOpen, !r.hiOpen)).join(' \\cup '), parts, missing: [] };
}

// what kind of break a left-out point is, in words
const KIND = {
  pole: 'the formula divides by zero or grows without bound there (a vertical asymptote)',
  hole: 'the formula gives $0/0$ there (a hole: the graph has a single missing point)',
  jump: 'the formula breaks there (the graph jumps)'
};

// which way f heads on each side of a vertical asymptote
function sideAt(d, x, dir) {
  const y = valueAt(d, x + dir * 1e-6);
  return y === null ? null : (y > 0 ? '+\\infty' : '-\\infty');
}

// a slant asymptote y = m x + n on one side (+1 right, -1 left), or null
function slantOn(d, side) {
  const at = t => valueAt(d, side * t);
  const y3 = at(1e3), y4 = at(1e4), y5 = at(1e5);
  if (y3 === null || y4 === null || y5 === null) return null;
  const m4 = y4 / (side * 1e4), m5 = y5 / (side * 1e5);
  // a slope that is really zero means a horizontal asymptote, not a slant one
  if (Math.abs(m5 - m4) > 1e-4 * Math.max(1, Math.abs(m5)) || Math.abs(m5) < 1e-3) return null;
  const m = Number(m5.toFixed(4));
  const n4 = y4 - m * side * 1e4, n5 = y5 - m * side * 1e5;
  if (Math.abs(n5 - n4) > 5e-3 * Math.max(1, Math.abs(n5))) return null;
  return { m, n: Number(n5.toFixed(3)) };
}
const lineTex = (m, n) => `y = ${m === 1 ? '' : m === -1 ? '-' : plain(m)}x${n === 0 ? '' : ` ${n < 0 ? '-' : '+'} ${plain(Math.abs(n))}`}`;
const inRow = v => { const t = String(Number(v.toPrecision(12))); return v < 0 ? `(${t})` : t; };

// ---------- the inverse as a formula, when x appears once ----------
const hasX = n => { let found = false; n.traverse(c => { if (c.type === 'SymbolNode' && c.name === 'x') found = true; }); return found; };
const UNDO = { exp: e => `ln(${e})`, ln: e => `e^(${e})`, log: e => `10^(${e})`, log10: e => `10^(${e})`, log2: e => `2^(${e})`,
  sqrt: e => `(${e})^2`, cbrt: e => `(${e})^3`, sin: e => `arcsin(${e})`, cos: e => `arccos(${e})`, tan: e => `arctan(${e})`,
  arcsin: e => `sin(${e})`, arccos: e => `cos(${e})`, arctan: e => `tan(${e})`, asin: e => `sin(${e})`, acos: e => `cos(${e})`, atan: e => `tan(${e})`,
  sinh: e => `arsinh(${e})`, abs: e => `${e}` };
// Peels the operations off f one by one, the outermost first. Returns
// { text, note } (note: the branch that was taken, if one had to be) or null.
function undo(root) {
  let node = root, e = 'x', note = null;
  for (let guard = 0; guard < 40; guard++) {
    if (node.type === 'ParenthesisNode') { node = node.content; continue; }
    if (node.type === 'SymbolNode' && node.name === 'x') return { text: e, note };
    if (node.type === 'OperatorNode' && node.args.length === 1 && node.fn === 'unaryMinus') { e = `-(${e})`; node = node.args[0]; continue; }
    if (node.type === 'OperatorNode' && node.args.length === 2) {
      const [A, B] = node.args, inA = hasX(A), inB = hasX(B);
      if (inA === inB) return null;                     // x on both sides, or nowhere
      const other = `(${(inA ? B : A).toString()})`;
      if (node.fn === 'add') e = `(${e}) - ${other}`;
      else if (node.fn === 'subtract') e = inA ? `(${e}) + ${other}` : `${other} - (${e})`;
      else if (node.fn === 'multiply') e = `(${e}) / ${other}`;
      else if (node.fn === 'divide') e = inA ? `(${e}) * ${other}` : `${other} / (${e})`;
      else if (node.fn === 'pow') {
        if (inA) {
          const p = Number(B.toString().replace(/[()\s]/g, ''));
          if (Number.isInteger(p) && p % 2 === 0) note = 'x \\geq 0';   // an even power: one branch
          e = p === 2 ? `sqrt(${e})` : p === 3 ? `cbrt(${e})` : `(${e})^(1/${other})`;
        } else e = /^\(?\s*e\s*\)?$/.test(A.toString()) ? `ln(${e})` : `ln(${e}) / ln${other}`;
      } else return null;
      node = inA ? A : B;
      continue;
    }
    if (node.type === 'FunctionNode' && node.args.length === 1 && UNDO[node.fn.name]) {
      const name = node.fn.name;
      if (name === 'abs' || name === 'cos' || name === 'sin' || name === 'tan') note = name === 'abs' ? 'x \\geq 0' : 'the principal branch';
      e = UNDO[name](e);
      node = node.args[0];
      continue;
    }
    return null;
  }
  return null;
}
// the formula of the inverse, checked against f at a few points; null when none can be given
// A fraction of two lines, f(x) = (a x + b)/(x + d), has x in two places, so
// peeling operations cannot undo it; solving y(x + d) = a x + b for x gives
// x = (b - d y)/(y - a). The three numbers are fitted from three points of f
// and kept only when they are plain (halves at most) and fit f elsewhere too.
function undoFraction(fData) {
  const pts = [];
  for (const x of [0.37, 1.13, 2.71, -0.59, -1.83, 3.47, -2.9, 4.3]) { const y = valueAt(fData, x); if (y !== null) pts.push([x, y]); }
  if (pts.length < 6) return null;
  // a x + b - d y = x y   at three points
  const [p, q, r] = pts;
  const M = [p, q, r].map(([x, y]) => [x, 1, -y, x * y]);
  const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const D = det3(M.map(row => row.slice(0, 3)));
  if (Math.abs(D) < 1e-9) return null;
  const col = i => det3(M.map(row => row.slice(0, 3).map((v, j) => (j === i ? row[3] : v)))) / D;
  const plain = v => { const h = Math.round(v * 2) / 2; return Math.abs(v - h) < 1e-7 ? h : null; };
  const a = plain(col(0)), b = plain(col(1)), d = plain(col(2));
  if (a === null || b === null || d === null) return null;
  if (Math.abs(b - a * d) < 1e-9) return null;                    // the fraction cancels to a constant
  for (const [x, y] of pts.slice(3)) if (Math.abs((a * x + b) / (x + d) - y) > 1e-7 * Math.max(1, Math.abs(y))) return null;
  // a line written the usual way: -2 x - 1, x + 3, 4
  const line = (m, c) => { const mx = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : `${m} x`; return mx === '' ? `${c}` : c === 0 ? mx : `${mx} ${c < 0 ? '-' : '+'} ${Math.abs(c)}`; };
  return { text: `(${line(-d, b)}) / (${line(1, -a)})`, note: null, asIs: true };
}

// (on a function that is not one-to-one, only one branch has to agree)
function inverseFormula(fData, fText, oneToOne) {
  const read = readFunction(fText);
  if (read.error) return null;
  const got = undo(read.node) || undoFraction(fData);
  if (!got) return null;
  let text = got.text;
  if (!got.asIs) try { text = simplify(text).toString(); } catch { /* keep it as it is */ }
  const inv = analyzeFunction(text);
  if (inv.error) return null;
  // undoing must give back the input: f⁻¹(f(x)) = x on the branch that was taken
  let checked = 0;
  for (const x of [0.3, 0.7, 1.2, 1.9, 2.6, 3.4]) {
    const y = valueAt(fData, x);
    if (y === null) continue;
    const back = valueAt(inv, y);
    if (back === null) continue;
    if (Math.abs(back - x) > 1e-5 * Math.max(1, Math.abs(x))) { if (oneToOne) return null; continue; }
    checked++;
  }
  if (checked < 2) return null;
  return { text, tex: inv.formulaTex || text, note: got.note, data: inv };
}

// The same function written tidily, or null when tidying changes nothing or
// changes the function (sqrt(x)^2 is not x: it has no value left of 0).
function tidyTex(text, data, expand) {
  const agrees = tidy => !tidy.error && tidy.formulaTex && [-2.3, -0.7, 0.4, 1.6, 2.9].every(x => {
    const u = valueAt(data, x), v = valueAt(tidy, x);
    return (u === null && v === null) || (u !== null && v !== null && Math.abs(u - v) < 1e-9 * Math.max(1, Math.abs(u)));
  });
  // expand: also try multiplying the brackets out (2(x - 2) + 1 becomes 2x - 3); the shorter form wins
  let best = null;
  for (const way of expand ? [simplify, rationalize] : [simplify]) {
    try {
      // "2 * x" and "2 * (x - 3)" are written 2x and 2(x - 3)
      const tidy = analyzeFunction(way(text).toString().replace(/(\d)\s*\*\s*(?=[a-z(])/g, '$1 '));
      if (agrees(tidy) && (!best || tidy.formulaTex.length < best.length)) best = tidy.formulaTex;
    } catch { /* this way does not apply to the formula */ }
  }
  return best;
}

const texOf = text => { const r = readFunction(text); if (r.error) return text; try { return nodeToTex(r.node); } catch { return text; } };

// shared with the calculus tasks (compute-calculus.js)
export { tx, piTex, intervalTex, domainOf, tidyTex };

// ============================================================
export function functionTask(task, input, ctx) {
  const { f, F, num, fail, out } = ctx;
  const need = n => Number.isFinite(input[n]);

  if (task === 'domain') {
    const D = domainOf(f), P = f.domainParts;
    out.result.push({ label: 'Domain', tex: D.tex });
    out.steps.push(`$f(x) = ${F}$ is defined wherever every part of its formula is: no division by zero, no even root of a negative number, no logarithm of zero or a negative number.`);
    if (D.whole) out.steps.push('Nothing in this formula ever breaks, so every real number is allowed.');
    for (const s of P.segments) {
      if (Number.isFinite(s.from)) out.steps.push(`To the left of $x = ${tx(s.from)}$ the formula has no real value; the domain ${s.lc ? 'starts **at**' : 'starts just **after**'} $${tx(s.from)}$.`);
      if (Number.isFinite(s.to)) out.steps.push(`To the right of $x = ${tx(s.to)}$ the formula has no real value; the domain ${s.rc ? 'ends **at**' : 'ends just **before**'} $${tx(s.to)}$.`);
    }
    if (P.family) out.steps.push(`Left out, again and again: $x = ${famTex(P.family)}$ for every whole number $k$ — ${KIND.pole}.`);
    else for (const r of P.removed) out.steps.push(`Left out: $x = ${tx(r.x)}$ — ${KIND[r.kind] || KIND.jump}.`);
    out.steps.push('Checked on $-10 \\leq x \\leq 10$; a break further out would not be seen.');
    for (const pc of D.pieces) out.marks.push({ type: 'axisX', from: pc.from, to: pc.to, openFrom: pc.openFrom, openTo: pc.openTo, color: BLUE });
    for (const r of P.removed) if (r.kind === 'pole') out.marks.push({ type: 'vline', x: r.x, dashed: true, color: RED, width: 1 });
  } else if (task === 'range') {
    const R = rangeOf(f);
    out.result.push({ label: 'Range', tex: R.tex });
    out.steps.push(`The range of $f(x) = ${F}$ is the set of values $f$ actually takes. It is read from the lowest and highest points of the graph and from where the graph heads at its ends and beside its breaks.`);
    // one line per turning height (a wave has the same two heights again and again)
    const turns = [];
    for (const e of f.extrema.slice().sort((p, q) => Math.abs(p.x) - Math.abs(q.x))) {
      const y = valueAt(f, e.x);
      if (y === null || turns.some(t => t.kind === e.kind && Math.abs(t.y - y) < 1e-6 * Math.max(1, Math.abs(y)))) continue;
      turns.push({ kind: e.kind, x: e.x, y });
    }
    for (const t of turns.slice(0, 4)) out.steps.push(`The graph turns at a ${t.kind === 'max' ? '**high** point' : '**low** point'}: $f(${tx(t.x)}) = ${tx(t.y)}$.`);
    for (const h of f.horizAsymptotes) out.steps.push(`Far to the ${h.side}, $f$ levels off at $y = ${num(h.y)}$${R.parts.some(p => (p.lo === Number(h.y.toFixed(3)) && p.loOpen) || (p.hi === Number(h.y.toFixed(3)) && p.hiOpen)) ? ', a value it approaches but never reaches' : ''}.`);
    if (R.missing.length) out.steps.push(`Every value is reached except $y = ${R.missing.map(tx).join(', ')}$.`);
    if (R.all) out.steps.push('The graph runs off both upward and downward, so every real number is reached.');
    for (const p of R.parts) out.marks.push({ type: 'axisY', from: p.lo, to: p.hi, openFrom: p.loOpen && Number.isFinite(p.lo), openTo: p.hiOpen && Number.isFinite(p.hi), color: BLUE });
    for (const h of f.horizAsymptotes) out.marks.push({ type: 'hline', y: h.y, dashed: true, color: GRAY, width: 1 });
  } else if (task === 'asymptotes') {
    const P = f.domainParts;
    const vas = f.asymptotes.slice().sort((a, b) => a - b);
    const has = f.horizAsymptotes;
    const slants = [];
    for (const side of [1, -1]) {
      if (has.some(h => h.side === (side > 0 ? 'right' : 'left'))) continue;
      const s = slantOn(f, side);
      if (s) slants.push({ ...s, side });
    }
    const bothSlant = slants.length === 2 && slants[0].m === slants[1].m && slants[0].n === slants[1].n;
    out.result.push({ label: 'Vertical', tex: vas.length ? (P.family ? `x = ${famTex(P.family)},\\ k \\in \\mathbb{Z}` : vas.map(x => `x = ${tx(x)}`).join(',\\quad ')) : '\\text{none}' });
    const sameHA = has.length === 2 && Math.abs(has[0].y - has[1].y) < 1e-6;
    out.result.push({ label: 'Horizontal', tex: !has.length ? '\\text{none}' : sameHA ? `y = ${tx(has[0].y)}` : has.map(h => `y = ${tx(h.y)} \\ (x \\to ${h.side === 'right' ? '+' : '-'}\\infty)`).join(',\\quad ') });
    out.result.push({ label: 'Slant', tex: !slants.length ? '\\text{none}' : bothSlant ? lineTex(slants[0].m, slants[0].n) : slants.map(s => `${lineTex(s.m, s.n)} \\ (x \\to ${s.side > 0 ? '+' : '-'}\\infty)`).join(',\\quad ') });
    if (vas.length && !P.family) for (const x of vas.slice(0, 6)) {
      const l = sideAt(f, x, -1), r = sideAt(f, x, 1);
      out.steps.push(`At $x = ${tx(x)}$: ${l ? `from the left $f \\to ${l}$` : 'nothing on the left'}, ${r ? `from the right $f \\to ${r}$` : 'nothing on the right'}.`);
    }
    if (P.family) out.steps.push('The vertical asymptotes repeat without end, one between each pair of branches.');
    if (!vas.length) out.steps.push('The formula never grows without bound at a finite $x$: no vertical asymptote.');
    out.steps.push(has.length ? `Far out, $f$ levels off: ${has.map(h => `$f(x) \\to ${tx(h.y)}$ as $x \\to ${h.side === 'right' ? '+' : '-'}\\infty$`).join(', ')}.` : 'Far out, $f$ does not level off at a height: no horizontal asymptote.');
    if (slants.length) out.steps.push(`Far out, $f(x)$ minus the line $${lineTex(slants[0].m, slants[0].n)}$ goes to $0$: a slant asymptote. (A side has a horizontal or a slant asymptote, never both.)`);
    for (const x of vas) out.marks.push({ type: 'vline', x, dashed: true, color: RED, width: 1.5 });
    for (const h of has) out.marks.push({ type: 'hline', y: h.y, dashed: true, color: GREEN, width: 1.5 });
    for (const s of bothSlant ? slants.slice(0, 1) : slants) out.marks.push({ type: 'line', x: 0, y: s.n, slope: s.m, dashed: true, color: ctx.GEN.amber, width: 1.5 });
  } else if (task === 'symmetry') {
    const flipped = substituteX(input.f, '-x');
    const word = f.parity === 'even' ? 'Even' : f.parity === 'odd' ? 'Odd' : 'Neither even nor odd';
    out.result.push({ label: 'Symmetry', tex: `\\text{${word}}` });
    if (f.period && f.period.periodic) out.result.push({ label: 'Period', tex: piTex(f.period.T) || num(f.period.T) });
    if (!flipped.error && flipped.tex) out.steps.push(`Put $-x$ in place of $x$: $f(-x) = ${flipped.tex}$.`);
    const pairs = [1, 2].map(x => [x, valueAt(f, x), valueAt(f, -x)]);
    const show = v => (v === null ? '\\text{undefined}' : num(v));
    out.steps.push(`A check with numbers: ${pairs.map(([x, a, b]) => `$f(${x}) = ${show(a)}$, $f(-${x}) = ${show(b)}$`).join('; ')}.`);
    if (f.parity === 'even') out.steps.push('$f(-x) = f(x)$ for every $x$: **even**. The graph is its own mirror image in the y-axis, so the amber curve $f(-x)$ lies on it.');
    else if (f.parity === 'odd') out.steps.push('$f(-x) = -f(x)$ for every $x$: **odd**. Half a turn about the origin puts the graph back on itself, so the teal curve $-f(-x)$ lies on it.');
    else out.steps.push('$f(-x)$ is neither $f(x)$ nor $-f(x)$: **neither**. Neither the amber mirror image nor the teal half turn lies on the graph.');
    out.rows.push({ id: 'gen-m', text: 'y = f(-x)', color: ctx.GEN.amber, width: 2, dashed: true, label: 'f(-x)', tex: 'f(-x) \\text{ — mirror in the y-axis}' });
    out.rows.push({ id: 'gen-h', text: 'y = -f(-x)', color: TEAL, width: 2, dashed: true, label: '-f(-x)', tex: '-f(-x) \\text{ — half turn about the origin}' });
  } else if (task === 'inverse') {
    const D = domainOf(f), R = rangeOf(f);
    const formula = inverseFormula(f, input.f, f.injective);
    if (f.injective) {
      out.result.push({ label: 'Inverse', tex: formula ? `f^{-1}(x) = ${formula.tex}` : '\\text{exists (no simple formula found)}' });
      out.steps.push(`No horizontal line meets the graph of $f(x) = ${F}$ twice, so $f$ is **one-to-one** and has an inverse.`);
    } else {
      out.result.push({ label: 'Inverse', tex: '\\text{none on the whole domain}' });
      out.steps.push(`Some horizontal line meets the graph of $f(x) = ${F}$ more than once, so two inputs share an output: $f$ is **not one-to-one**, and the amber mirror image is not a function.`);
      const wave = !!(f.period && f.period.periodic);
      // the stretches nearest to 0; on a wave the window's edges are not real ends
      const runs = f.mono.filter(m => (m.dir === 'inc' || m.dir === 'dec') && !(wave && (m.from <= f.xMin || m.to >= f.xMax)))
        .sort((p, q) => Math.abs((p.from + p.to) / 2) - Math.abs((q.from + q.to) / 2)).slice(0, wave ? 2 : 4)
        .sort((p, q) => p.from - q.from);
      if (runs.length) out.steps.push(`It can be inverted on a stretch where it only rises or only falls${wave ? ', for example' : ''}: ${runs.map(m => `$${intervalTex(m.from <= f.xMin ? -Infinity : m.from, m.to >= f.xMax ? Infinity : m.to, true, true)}$`).join(', ')}.`);
      if (formula) { out.result.push({ label: 'On one branch', tex: `f^{-1}(x) = ${formula.tex}${formula.note ? ` \\quad (${formula.note.replace('the principal branch', '\\text{principal branch}')})` : ''}` }); }
    }
    if (f.injective) {
      out.result.push({ label: 'Domain of the inverse', tex: R.tex });
      out.result.push({ label: 'Range of the inverse', tex: D.tex });
      if (formula) out.steps.push(`Swap the roles: write $x = f(y)$ and solve for $y$, undoing the operations of $f$ from the outside in. That gives $f^{-1}(x) = ${formula.tex}$.`);
      out.steps.push('The inverse takes the outputs of $f$ back to its inputs, so its domain is the range of $f$ and its range is the domain of $f$.');
    }
    if (need('x0')) {
      const y0 = input.x0;
      const solved = analyzeFunction(`(${input.f}) - ${inRow(y0)}`);
      const xs = solved.error ? [] : solved.roots;
      out.steps.push(xs.length
        ? `To undo $y = ${num(y0)}$: solve $f(x) = ${num(y0)}$. ${xs.length === 1 ? `The answer is $x = ${num(xs[0])}$, so $f^{-1}(${num(y0)}) = ${num(xs[0])}$.` : `There are ${xs.length} answers, $x = ${xs.map(num).join(', ')}$ — which is exactly why $f$ has no single inverse.`}`
        : `To undo $y = ${num(y0)}$: no $x$ between $-10$ and $10$ gives $f(x) = ${num(y0)}$.`);
      for (const x of xs.slice(0, 4)) {
        out.marks.push({ type: 'point', x, y: y0, style: 'solid', color: ctx.GEN.navy, radius: 4, label: `(${num(x)}, ${num(y0)})` });
        out.marks.push({ type: 'point', x: y0, y: x, style: 'solid', color: ctx.GEN.amber, radius: 4 });
      }
    }
    out.rows.push({ id: 'gen-i', text: 'x = f(y)', color: ctx.GEN.amber, width: 2.5, label: 'mirror image', tex: f.injective ? 'f^{-1}(x)' : '\\text{mirror image of } f \\text{ in } y = x' });
    out.marks.push({ type: 'line', x: 0, y: 0, slope: 1, dashed: true, color: GRAY, width: 1.5 });
  } else if (task === 'composition') {
    const g = analyzeFunction(input.g || '');
    if (g.error) return fail(`g(x): ${g.error}`);
    const fg = substituteX(input.f, input.g), gf = substituteX(input.g, input.f);
    if (fg.error || gf.error) return fail('The two functions could not be combined.');
    const FG = analyzeFunction(fg.text), GF = analyzeFunction(gf.text);
    const G = g.formulaTex || g.formula;
    // the plain substitution first, then the same thing tidied up when that reads better
    const also = (sub, data) => { const t = data.error ? null : tidyTex(sub.text, data, true); return t && t.length < sub.tex.length ? ` = ${t}` : ''; };
    out.result.push({ label: 'f after g', tex: `(f \\circ g)(x) = ${fg.tex}${also(fg, FG)}` });
    out.result.push({ label: 'g after f', tex: `(g \\circ f)(x) = ${gf.tex}${also(gf, GF)}` });
    if (!FG.error) out.result.push({ label: 'Domain of f ∘ g', tex: domainOf(FG).tex });
    if (!GF.error) out.result.push({ label: 'Domain of g ∘ f', tex: domainOf(GF).tex });
    out.steps.push(`$f(x) = ${F}$ and $g(x) = ${G}$.`,
      `For $f \\circ g$, put $g(x)$ in place of every $x$ in $f$: $f(g(x)) = ${fg.tex}$.`,
      `For $g \\circ f$, put $f(x)$ in place of every $x$ in $g$: $g(f(x)) = ${gf.tex}$.`,
      'The order matters: the two results are usually different functions. A composition is defined only where the inner function is defined **and** its output is allowed in the outer one.');
    if (need('x0')) {
      const x0 = input.x0, gx = valueAt(g, x0), fx = valueAt(f, x0);
      const show = v => (v === null ? '\\text{undefined}' : num(v));
      const fgx = gx === null ? null : valueAt(f, gx), gfx = fx === null ? null : valueAt(g, fx);
      out.steps.push(`At $x = ${num(x0)}$: $g(${num(x0)}) = ${show(gx)}$${gx === null ? '' : `, then $f(${show(gx)}) = ${show(fgx)}$`}; the other way, $f(${num(x0)}) = ${show(fx)}$${fx === null ? '' : `, then $g(${show(fx)}) = ${show(gfx)}$`}.`);
      if (fgx !== null) out.marks.push({ type: 'point', x: x0, y: fgx, style: 'solid', color: ctx.GEN.navy, radius: 5 });
      if (gfx !== null) out.marks.push({ type: 'point', x: x0, y: gfx, style: 'solid', color: ctx.GEN.amber, radius: 5 });
      out.marks.push({ type: 'vline', x: x0, dashed: true, color: GRAY, width: 1 });
    }
    out.base = { dashed: true, width: 1.5, color: '#64748b' };
    out.rows.push({ id: 'gen-g', text: `g(x) = ${input.g}`, color: TEAL, width: 1.5, dashed: true, label: 'g(x)' });
    out.rows.push({ id: 'gen-fg', text: 'y = f(g(x))', color: ctx.GEN.navy, width: 2.5, label: 'f(g(x))', tex: `f(g(x)) = ${fg.tex}` });
    out.rows.push({ id: 'gen-gf', text: 'y = g(f(x))', color: ctx.GEN.amber, width: 2.5, label: 'g(f(x))', tex: `g(f(x)) = ${gf.tex}` });
  } else if (task === 'transformation') {
    for (const n of ['a', 'b', 'h', 'k']) if (!need(n)) return fail('Give the four numbers a, b, h and k.');
    const { a, b, h, k } = input;
    const shifted = h === 0 ? 'x' : `x ${h < 0 ? '+' : '-'} ${Math.abs(h)}`;
    const inner = b === 1 ? shifted : b === -1 ? `-${h === 0 ? 'x' : `(${shifted})`}` : `${b} ${h === 0 ? 'x' : `(${shifted})`}`;
    const core = substituteX(input.f, inner);
    if (core.error) return fail(`f(x): ${core.error}`);
    const gText = `${a === 1 ? '' : a === -1 ? '-' : `${a} `}(${core.text})${k === 0 ? '' : ` ${k < 0 ? '-' : '+'} ${Math.abs(k)}`}`;
    const g = analyzeFunction(gText);
    if (g.error) return fail('The transformed function could not be built.');
    const gTex = tidyTex(gText, g) || texOf(gText);
    out.result.push({ label: 'Transformed function', tex: `g(x) = ${gTex}` });
    out.result.push({ label: 'Domain and range of g', tex: `${domainOf(g).tex}, \\qquad ${rangeOf(g).tex}` });
    out.steps.push(`$g(x) = a \\cdot f\\big(b(x - h)\\big) + k$ with $a = ${num(a)}$, $b = ${num(b)}$, $h = ${num(h)}$, $k = ${num(k)}$, applied to $f(x) = ${F}$.`);
    const moves = [];
    // with the input written as b(x - h), the scaling comes before the shift
    if (Math.abs(b) !== 1) moves.push(`${Math.abs(b) > 1 ? 'squeeze' : 'stretch'} **horizontally** by the factor $${num(1 / Math.abs(b))}$`);
    if (b < 0) moves.push('reflect in the **y-axis**');
    if (h !== 0) moves.push(`shift **${h > 0 ? 'right' : 'left'}** by $${num(Math.abs(h))}$`);
    if (Math.abs(a) !== 1) moves.push(`${Math.abs(a) > 1 ? 'stretch' : 'squeeze'} **vertically** by the factor $${num(Math.abs(a))}$`);
    if (a < 0) moves.push('reflect in the **x-axis**');
    if (k !== 0) moves.push(`shift **${k > 0 ? 'up' : 'down'}** by $${num(Math.abs(k))}$`);
    if (a === 0) out.steps.push('With $a = 0$ every output is multiplied by $0$: $g$ is the constant $k$.');
    else if (b === 0) out.steps.push('With $b = 0$ every input reaches $f$ as the same number: $g$ is constant, or nowhere defined.');
    else out.steps.push(moves.length ? `In words: ${moves.join(', ')}.` : 'All four numbers are at their neutral values: $g$ is $f$ itself.');
    out.steps.push('The input numbers $b$ and $h$ act inside $f$, on $x$, and work "backwards" (a positive $h$ moves right, a $b$ above $1$ squeezes); the output numbers $a$ and $k$ act on the result and work as they read.',
      `Before: domain $${domainOf(f).tex}$, range $${rangeOf(f).tex}$. After: domain $${domainOf(g).tex}$, range $${rangeOf(g).tex}$.`);
    out.base = { dashed: true, width: 1.5, color: '#64748b' };
    out.rows.push({ id: 'gen-g', text: `y = ${gText}`, color: '#2563EB', width: 2.5, label: 'g(x)', tex: `g(x) = ${gTex}` });
  } else if (task === 'piecewise') {
    const g = analyzeFunction(input.g || '');
    if (g.error) return fail(`g(x): ${g.error}`);
    if (!need('x0')) return fail('Give the break point.');
    const c = input.x0, G = g.formulaTex || g.formula;
    const lim = (d, dir) => { const v = valueAt(d, c); return v !== null ? v : valueAt(d, c + dir * 1e-7); };
    const L = lim(f, -1), R = valueAt(g, c);
    if (L === null) return fail(`The left piece has no value just left of x = ${num(c)}.`);
    if (R === null) return fail(`The right piece is not defined at x = ${num(c)}.`);
    const meet = Math.abs(L - R) < 1e-6;
    const sl = f.fnPrime(c - 1e-7), sr = g.fnPrime(c);
    const smooth = meet && Number.isFinite(sl) && Number.isFinite(sr) && Math.abs(sl - sr) < 1e-4;
    out.result.push({ label: 'The function', tex: `p(x) = \\begin{cases} ${F} & x < ${num(c)} \\\\ ${G} & x \\geq ${num(c)} \\end{cases}` });
    out.result.push({ label: `At the break x = ${num(c)}`, tex: meet ? (smooth ? '\\text{continuous and smooth}' : '\\text{continuous, with a corner}') : `\\text{jump of } ${num(Math.abs(R - L))}` });
    out.steps.push(`From the left, the left piece heads for $${num(L)}$. At the break and to its right, the right piece gives $${num(R)}$.`);
    if (meet) {
      out.steps.push('The two values agree, so the pieces join without a break: $p$ is **continuous** there.');
      if (Number.isFinite(sl) && Number.isFinite(sr)) out.steps.push(smooth ? `The slopes agree too (both $${num(sl)}$), so the join is **smooth**.` : `The slopes differ ($${num(sl)}$ on the left, $${num(sr)}$ on the right), so the graph has a **corner**.`);
    } else {
      out.steps.push(`The two values differ, so $\\lim_{x \\to ${num(c)}} p(x)$ does not exist: a **jump** of $${num(Math.abs(R - L))}$.`,
        `Adding $${num(L - R)}$ to the right piece would close it.`);
    }
    out.steps.push('The right piece owns the break point (filled dot); the left piece stops just short of it (hollow dot).');
    out.base = { hidden: true };
    out.rows.push({ id: 'gen-l', text: `y = ${input.f} {x < ${inRow(c)}}`, color: '#2563EB', width: 2.5, label: 'left piece', tex: `${F}, \\quad x < ${num(c)}` });
    out.rows.push({ id: 'gen-r', text: `y = ${input.g} {x >= ${inRow(c)}}`, color: ctx.GEN.amber, width: 2.5, label: 'right piece', tex: `${G}, \\quad x \\geq ${num(c)}` });
    out.marks.push({ type: 'vline', x: c, dashed: true, color: GRAY, width: 1 });
    out.marks.push({ type: 'point', x: c, y: L, color: '#2563EB', radius: 5 });
    out.marks.push({ type: 'point', x: c, y: R, style: 'solid', color: ctx.GEN.amber, radius: 5 });
  } else return fail(`Unknown task "${task}".`);

  out.ok = true;
  out.f = f;
  return out;
}
