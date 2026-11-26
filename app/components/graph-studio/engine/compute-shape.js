// Graph Studio — engine: five more tasks about one function, for "Calculator with graph"
//
// Each is one aspect that the Function Explorer shows among many, given a
// calculator of its own:
//
//   monotonic          f       where f rises and falls, its local highs and lows
//   signchart          f       where f is positive, negative, zero
//   bounds             f       the least upper and greatest lower bound, and whether they are reached
//   secondderivative   f, x0   f', f'', the value of f'' at a point and the bending there
//   antiderivative     f       a formula F with F' = f, for the forms listed below
//
// computeTask (compute.js) hands them over here with ctx: { f, F, num, fail, out, GEN }.
// The intervals come from analyzeFunction, which studies the window [-10, 10];
// an interval that reaches the edge of the window is written as running on for ever.
//
// The antiderivative is found by rules, not by a computer algebra system. It reads:
// sums and constant multiples; polynomials (also as products of brackets); powers of x
// or of a linear bracket, including 1/x and roots; sin, cos, tan, sinh, cosh, e^, a^ and
// ln of a linear bracket; c/(x^2 + 1). Every formula is checked by differentiating it
// numerically before it is shown. Anything else is refused with a plain message.
// Pure JavaScript: no React, no DOM.

import { simplify, derivative, rationalize } from 'mathjs';   // simplify: only to test that a bracket is linear
import { analyzeFunction, readFunction, valueAt } from './analysis.js';
import { tx, intervalTex, tidyTex } from './compute-functions.js';
import { nice } from './compute-calculus.js';

export const SHAPE_TASKS = [
  { id: 'monotonic', label: 'Increasing and decreasing intervals', needs: ['f'] },
  { id: 'signchart', label: 'Positive and negative intervals', needs: ['f'] },
  { id: 'bounds', label: 'Bounds of a function', needs: ['f'] },
  { id: 'secondderivative', label: 'Second derivative', needs: ['f', 'x0'] },
  { id: 'antiderivative', label: 'Antiderivative', needs: ['f'] }
];

const BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8', GREEN = '#15803D';
const fin = v => typeof v === 'number' && Number.isFinite(v);
const N = v => nice(v).tex;
const P = v => { const t = N(v); return t.startsWith('-') ? `(${t})` : t; };

// ---------- intervals ----------
// adjacent stretches of the same kind become one, unless the function breaks between them
function merge(list, key, breaks) {
  const out = [];
  for (const it of list) {
    const last = out[out.length - 1];
    if (last && last[key] === it[key] && Math.abs(last.to - it.from) < 1e-9 && !breaks.some(x => Math.abs(x - it.from) < 1e-9)) last.to = it.to;
    else out.push({ ...it });
  }
  return out;
}
// an interval of the window as TeX; an end at the edge of the window runs on for ever
function span(f, it, closed) {
  const lo = it.from <= f.xMin + 1e-9 ? -Infinity : it.from, hi = it.to >= f.xMax - 1e-9 ? Infinity : it.to;
  const tex = v => (v === Infinity ? '\\infty' : v === -Infinity ? '-\\infty' : N(v));
  return `${closed && fin(lo) ? '[' : '('}${tex(lo)},\\ ${tex(hi)}${closed && fin(hi) ? ']' : ')'}`;
}
const union = parts => (parts.length ? parts.join(' \\cup ') : '\\text{nowhere}');
// a periodic function repeats its pattern across the window: the list is cut to one stretch near 0
function near(list, f) {
  if (!(f.period && f.period.periodic) || list.length <= 6) return { list, cut: false };
  const T = f.period.T;
  return { list: list.filter(it => it.to > -T * 0.75 - 1e-9 && it.from < T * 0.75 + 1e-9), cut: true };
}
const breaksOf = f => [...f.singularities.map(p => p.x), ...f.asymptotes];
const testPoint = it => { const m = (it.from + it.to) / 2; const r = Math.round(m); return r > it.from + 1e-6 && r < it.to - 1e-6 ? r : m; };

// ---------- the antiderivative, by rules ----------
const hasX = n => n.filter(m => m.isSymbolNode && m.name === 'x').length > 0;
const S = n => `(${n.toString()})`;
const strip = n => { while (n.isParenthesisNode) n = n.content; return n; };
const numStr = v => { const t = String(Number(v.toPrecision(12))); return v < 0 ? `(${t})` : t; };
const constant = n => { try { const v = n.evaluate({ e: Math.E, pi: Math.PI }); return fin(v) ? v : null; } catch { return null; } };
// the slope of a bracket that is linear in x (null when it is not linear)
function slope(n) {
  try {
    const d = simplify(derivative(n, 'x'));
    if (hasX(d)) return null;
    const v = constant(d);
    return v !== null && Math.abs(v) > 1e-12 ? v : null;
  } catch { return null; }
}
// An antiderivative is built as a list of terms { c, text, den }: the number c times the
// body `text`, over `den` when there is one. Keeping the number apart lets the answer be
// written the way a textbook writes it: x^4/4 - 3x^2/2, not (x^2 * -3)/2.
function isSum(tex) {
  let t = tex.replace(/^-/, ''), before;
  do { before = t; t = t.replace(/\\left[(|][^]*?\\right[)|]/g, '').replace(/\{[^{}]*\}/g, ''); } while (t !== before);
  return /[+-]/.test(t);
}
const scale = (terms, k) => terms && terms.map(t => ({ ...t, c: t.c * k }));
// p/q for a number that is a simple fraction (null otherwise)
function ratio(v) {
  for (let q = 1; q <= 120; q++) { const pp = Math.round(v * q); if (Math.abs(v - pp / q) < 1e-10 * Math.max(1, Math.abs(v))) return { p: pp, q }; }
  return null;
}
const powText = v => { const r = ratio(v); return r ? (r.q === 1 ? String(r.p) : `(${r.p}/${r.q})`) : numStr(v); };
function integrate(node, used) {
  const n = strip(node);
  if (!hasX(n)) { const c = constant(n); if (c === null) return null; used.add('a constant $c$ integrates to $cx$'); return [{ c, text: 'x' }]; }
  if (n.isSymbolNode) { used.add('the power rule, $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1}$'); return [{ c: 1 / 2, text: 'x^2' }]; }
  if (n.isOperatorNode) {
    const [a, b] = n.args;
    if (n.fn === 'unaryMinus') return scale(integrate(a, used), -1);
    if (n.fn === 'unaryPlus') return integrate(a, used);
    if (n.fn === 'add' || n.fn === 'subtract') {
      const A = integrate(a, used), B = integrate(b, used);
      used.add('a sum is integrated term by term');
      return A && B && [...A, ...scale(B, n.fn === 'add' ? 1 : -1)];
    }
    if (n.fn === 'multiply' && (!hasX(a) || !hasX(b))) {
      const c = constant(hasX(a) ? b : a), G = integrate(hasX(a) ? a : b, used);
      used.add('a constant factor stays in front');
      return c === null ? null : scale(G, c);
    }
    if (n.fn === 'divide' && !hasX(b)) { const c = constant(b), A = integrate(a, used); used.add('a constant factor stays in front'); return c === null || c === 0 ? null : scale(A, 1 / c); }
    if (n.fn === 'divide' && !hasX(a)) {
      const top = constant(a), D = strip(b), k = D.isSymbolNode ? 1 : slope(D);
      if (top === null) return null;
      if (k !== null) { used.add('$\\int \\dfrac{1}{x}\\,dx = \\ln|x|$'); if (k !== 1) used.add('a linear bracket inside: divide by its slope'); return [{ c: top / k, text: `ln(abs(${D.toString()}))` }]; }
      if (D.isOperatorNode && D.fn === 'pow' && !hasX(D.args[1])) {
        const base = strip(D.args[0]), kb = base.isSymbolNode ? 1 : slope(base), pw = constant(D.args[1]);
        if (kb !== null && pw !== null) {
          if (kb !== 1) used.add('a linear bracket inside: divide by its slope');
          if (Math.abs(pw - 1) < 1e-12) { used.add('$\\int \\dfrac{1}{x}\\,dx = \\ln|x|$'); return [{ c: top / kb, text: `ln(abs(${base.toString()}))` }]; }
          used.add('the power rule with a negative power');
          const m = pw - 1;   // the power that stays underneath
          const under = base.isSymbolNode ? 'x' : `(${base.toString()})`;
          return [{ c: top / (kb * (1 - pw)), text: '1', den: Math.abs(m - 1) < 1e-12 ? under : `${under}^${powText(m)}` }];
        }
      }
      // c / (x^2 + 1)
      try { if ([0.3, 1.7, -2.2].every(x => Math.abs(D.evaluate({ x, e: Math.E, pi: Math.PI }) - (x * x + 1)) < 1e-9)) { used.add('$\\int \\dfrac{1}{x^2 + 1}\\,dx = \\arctan x$'); return [{ c: top, text: 'arctan(x)' }]; } } catch { /* not a number */ }
    }
    if (n.fn === 'pow') {
      const base = strip(a), ex = strip(b);
      if (!hasX(ex)) {
        const kb = base.isSymbolNode ? 1 : slope(base), pw = constant(ex);
        if (kb !== null && pw !== null) {
          if (kb !== 1) used.add('a linear bracket inside: divide by its slope');
          const bt = base.isSymbolNode ? 'x' : `(${base.toString()})`;
          if (Math.abs(pw + 1) < 1e-12) { used.add('$\\int \\dfrac{1}{x}\\,dx = \\ln|x|$'); return [{ c: 1 / kb, text: `ln(abs(${base.toString()}))` }]; }
          used.add('the power rule, $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1}$');
          const m = pw + 1;
          if (m < 0) return [{ c: 1 / (kb * m), text: '1', den: Math.abs(m + 1) < 1e-12 ? bt : `${bt}^${powText(-m)}` }];
          return [{ c: 1 / (kb * m), text: Math.abs(m - 1) < 1e-12 ? bt : `${bt}^${powText(m)}` }];
        }
      } else if (!hasX(base)) {
        const k = slope(ex), c = constant(base);
        if (k !== null && c !== null && c > 0 && Math.abs(c - 1) > 1e-12) {
          if (k !== 1) used.add('a linear bracket inside: divide by its slope');
          if (Math.abs(c - Math.E) < 1e-12) { used.add('$\\int e^x\\,dx = e^x$'); return [{ c: 1 / k, text: `e^(${ex.toString()})` }]; }
          used.add('$\\int a^x\\,dx = \\dfrac{a^x}{\\ln a}$');
          return [{ c: 1 / k, text: `${base.isConstantNode ? base.toString() : S(base)}^(${ex.toString()})`, den: `ln(${base.toString()})` }];
        }
      }
    }
  }
  if (n.isFunctionNode && n.args.length === 1) {
    const L = strip(n.args[0]), k = L.isSymbolNode ? 1 : slope(L), name = n.fn.name || String(n.fn), l = L.toString();
    if (k !== null) {
      const bt = L.isSymbolNode ? 'x' : `(${l})`;
      const FORMS = {
        sin: [-1 / k, `cos(${l})`, '$\\int \\sin x\\,dx = -\\cos x$'], cos: [1 / k, `sin(${l})`, '$\\int \\cos x\\,dx = \\sin x$'],
        tan: [-1 / k, `ln(abs(cos(${l})))`, '$\\int \\tan x\\,dx = -\\ln|\\cos x|$'], exp: [1 / k, `e^(${l})`, '$\\int e^x\\,dx = e^x$'],
        sinh: [1 / k, `cosh(${l})`, '$\\int \\sinh x\\,dx = \\cosh x$'], cosh: [1 / k, `sinh(${l})`, '$\\int \\cosh x\\,dx = \\sinh x$'],
        sqrt: [2 / (3 * k), `${bt}^(3/2)`, 'the power rule with $n = \\tfrac{1}{2}$'], cbrt: [3 / (4 * k), `${bt}^(4/3)`, 'the power rule with $n = \\tfrac{1}{3}$'],
      };
      if (name === 'ln') { used.add('$\\int \\ln x\\,dx = x\\ln x - x$'); if (k !== 1) used.add('a linear bracket inside: divide by its slope'); return [{ c: 1 / k, text: `${bt}*ln(${l})` }, { c: -1 / k, text: bt }]; }
      if (FORMS[name]) { used.add(FORMS[name][2]); if (k !== 1) used.add('a linear bracket inside: divide by its slope'); return [{ c: FORMS[name][0], text: FORMS[name][1] }]; }
    }
  }
  // a polynomial written as a product of brackets, or with a power of a product: multiply out, then term by term
  try {
    const r = rationalize(n, {}, true);
    const den = r.denominator ? constant(r.denominator) : 1;
    if (r.coefficients && r.coefficients.length && den !== null && Math.abs(den) > 1e-12 && r.variables.length === 1 && r.variables[0] === 'x') {
      used.add('the brackets are multiplied out first'); used.add('the power rule, $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1}$');
      return r.coefficients.map((c, i) => ({ c: Number(c) / den / (i + 1), text: i === 0 ? 'x' : `x^${i + 1}` })).filter(t => Math.abs(t.c) > 1e-12).reverse();
    }
  } catch { /* not a polynomial */ }
  return null;
}
// the terms as one row for the graph, and as TeX
function writeTerms(terms) {
  // like bodies are gathered (x^2 from two places becomes one term)
  const list = [];
  for (const t of terms) { const same = list.find(u => u.text === t.text && (u.den || '') === (t.den || '')); if (same) same.c += t.c; else list.push({ ...t }); }
  const live = list.filter(t => Math.abs(t.c) > 1e-12);
  if (!live.length) return { text: '0', tex: '0' };
  const bodyTex = text => { if (text === '1') return ''; const d = analyzeFunction(text); return d.error || !d.formulaTex ? null : d.formulaTex.replace(/\\ln\\left\(\\left\|(.+)\\right\|\\right\)/, '\\ln\\left|$1\\right|'); };
  let text = '', tex = '';
  live.forEach((t, i) => {
    const r = ratio(Math.abs(t.c)), neg = t.c < 0;
    const cText = r ? (r.q === 1 ? String(r.p) : `(${r.p}/${r.q})`) : numStr(Math.abs(t.c));
    text += `${i === 0 ? (neg ? '-' : '') : neg ? ' - ' : ' + '}${cText}*${t.text === '1' ? '1' : `(${t.text})`}${t.den ? `/(${t.den})` : ''}`;
    const body = bodyTex(t.text), den = t.den ? bodyTex(t.den) : '';
    if (body === null || den === null) { tex = null; return; }
    if (tex === null) return;
    const top = r ? r.p : null, bottom = r ? r.q : 1;
    const sum = isSum(body);   // a body that is itself a sum needs brackets after a number
    const b = sum ? `\\left(${body}\\right)` : body;
    const numer = r ? `${top === 1 && b ? '' : top}${top !== 1 && /^\d/.test(b) ? '\\cdot ' : ''}${b}` : `${N(Math.abs(t.c))}${b ? '\\,' + b : ''}`;
    const under = `${bottom === 1 ? '' : bottom}${bottom !== 1 && den ? '\\,' : ''}${den}`;
    const piece = under ? `\\frac{${numer || '1'}}{${under}}` : (numer || '1');
    tex += `${i === 0 ? (neg ? '-' : '') : neg ? ' - ' : ' + '}${piece}`;
  });
  return { text, tex };
}
// F is accepted only if its slope agrees with f wherever both can be worked out
function agrees(Fdata, f) {
  let good = 0;
  for (const x of [-7.3, -3.1, -1.37, -0.41, 0.53, 1.19, 2.71, 4.3, 8.2]) {
    const h = 1e-5, y = valueAt(f, x), up = valueAt(Fdata, x + h), dn = valueAt(Fdata, x - h);
    if (y === null || up === null || dn === null) continue;
    if (Math.abs((up - dn) / (2 * h) - y) > 1e-4 * Math.max(1, Math.abs(y))) return false;
    good++;
  }
  return good >= 2;
}

// ============================================================
export function shapeTask(task, input, ctx) {
  const { f, F, fail, out } = ctx;
  const breaks = breaksOf(f);

  if (task === 'monotonic') {
    const all = merge(f.mono.filter(m => m.dir === 'inc' || m.dir === 'dec' || m.dir === 'const'), 'dir', breaks);
    const { list, cut } = near(all, f);
    const inc = list.filter(m => m.dir === 'inc'), dec = list.filter(m => m.dir === 'dec'), flat = list.filter(m => m.dir === 'const');
    const ext = f.extrema.filter(e => list.some(m => e.x >= m.from - 1e-9 && e.x <= m.to + 1e-9));
    out.result.push({ label: 'Increasing on', tex: union(inc.map(m => span(f, m, false))) });
    out.result.push({ label: 'Decreasing on', tex: union(dec.map(m => span(f, m, false))) });
    if (flat.length) out.result.push({ label: 'Constant on', tex: union(flat.map(m => span(f, m, false))) });
    const maxs = ext.filter(e => e.kind === 'max'), mins = ext.filter(e => e.kind === 'min');
    if (maxs.length) out.result.push({ label: maxs.length > 1 ? 'Local maxima' : 'Local maximum', tex: maxs.map(e => `(${N(e.x)},\\ ${N(e.y)})`).join(',\\quad ') });
    if (mins.length) out.result.push({ label: mins.length > 1 ? 'Local minima' : 'Local minimum', tex: mins.map(e => `(${N(e.x)},\\ ${N(e.y)})`).join(',\\quad ') });
    if (f.derivTex) out.result.push({ label: 'Derivative', tex: `f'(x) = ${f.derivTex}` });
    out.steps.push(`A function is **increasing** where its graph climbs from left to right and **decreasing** where it falls. The sign of the derivative decides: $f' > 0$ means increasing, $f' < 0$ means decreasing.`);
    if (f.derivTex) out.steps.push(`For $f(x) = ${F}$ the derivative is $f'(x) = ${f.derivTex}$.`);
    const turns = [...new Set(list.flatMap(m => [m.from, m.to]).filter(x => x > f.xMin + 1e-9 && x < f.xMax - 1e-9))].sort((p, q) => p - q).slice(0, 8);
    if (turns.length) out.steps.push(`The direction can change only where $f'$ is $0$ or does not exist: at ${turns.map(x => `$x = ${N(x)}$`).join(', ')}. These points cut the line into intervals.`);
    else out.steps.push(all.length ? 'The derivative never changes sign, so the function keeps one direction on its whole domain.' : 'No interval of rise or fall was found.');
    for (const m of list.slice(0, 6)) {
      if (m.dir === 'const') continue;
      const x = testPoint(m), v = f.fnPrime(x);
      if (fin(v)) out.steps.push(`On $${span(f, m, false)}$ try $x = ${N(x)}$: $f'(${N(x)}) = ${N(v)}$, ${v > 0 ? 'positive, so $f$ is **increasing**' : 'negative, so $f$ is **decreasing**'} there.`);
    }
    if (maxs.length || mins.length) out.steps.push('Where the function changes from rising to falling it has a **local maximum**; from falling to rising, a **local minimum**.');
    if (cut) out.steps.push(`The function is periodic with period $${tx(f.period.T)}$, so this pattern repeats for ever; one stretch around $0$ is listed.`);
    for (const m of all) if (m.dir !== 'const') out.marks.push({ type: 'xBand', from: m.from, to: m.to, color: m.dir === 'inc' ? GREEN : AMBER, opacity: 0.09 });
    for (const e of f.extrema) out.marks.push({ type: 'point', x: e.x, y: e.y, style: 'solid', color: NAVY, radius: 4.5, label: ext.includes(e) && ext.length <= 4 ? (e.kind === 'max' ? 'max' : 'min') : null });
    out.ok = true;
    return out;
  }

  if (task === 'signchart') {
    const all = merge(f.sign.filter(s => s.sign === '+' || s.sign === '-'), 'sign', breaks.filter(x => !f.roots.some(r => Math.abs(r - x) < 1e-9)));
    const { list, cut } = near(all, f);
    const pos = list.filter(s => s.sign === '+'), neg = list.filter(s => s.sign === '-');
    const zeros = f.roots.filter(r => list.some(s => r >= s.from - 1e-9 && r <= s.to + 1e-9) || !list.length);
    out.result.push({ label: 'Positive on', tex: union(pos.map(s => span(f, s, false))) });
    out.result.push({ label: 'Negative on', tex: union(neg.map(s => span(f, s, false))) });
    out.result.push({ label: zeros.length === 1 ? 'Zero at' : 'Zeros at', tex: zeros.length ? zeros.slice(0, 8).map(r => `x = ${N(r)}`).join(',\\quad ') : '\\text{no zeros}' });
    const undefAt = [...new Set(breaks)].filter(x => x > f.xMin && x < f.xMax).sort((p, q) => p - q).slice(0, 6);
    if (undefAt.length) out.result.push({ label: 'Not defined at', tex: undefAt.map(x => `x = ${N(x)}`).join(',\\quad ') });
    out.steps.push(`The sign of $f(x) = ${F}$ can change only where the function is $0$ or is not defined. Everywhere else it keeps the sign it has.`);
    out.steps.push(zeros.length ? `Solve $f(x) = 0$: ${zeros.slice(0, 8).map(r => `$x = ${N(r)}$`).join(', ')}.` : 'The equation $f(x) = 0$ has no solution here, so the graph never meets the $x$-axis.');
    if (undefAt.length) out.steps.push(`The function is not defined at ${undefAt.map(x => `$x = ${N(x)}$`).join(', ')}; these points also separate intervals.`);
    for (const s of list.slice(0, 6)) {
      const x = testPoint(s), y = valueAt(f, x);
      if (y !== null) out.steps.push(`On $${span(f, s, false)}$ try $x = ${N(x)}$: $f(${N(x)}) = ${N(y)}$, so $f$ is **${y > 0 ? 'positive' : 'negative'}** on the whole interval.`);
    }
    out.steps.push('A zero where the sign does not change, as for $x^2$ at $0$, is a point where the graph touches the axis without crossing it.');
    if (cut) out.steps.push(`The function is periodic with period $${tx(f.period.T)}$, so this pattern repeats for ever; one stretch around $0$ is listed.`);
    for (const s of all) out.marks.push({ type: 'xBand', from: s.from, to: s.to, color: s.sign === '+' ? GREEN : AMBER, opacity: 0.09 });
    for (const r of f.roots) out.marks.push({ type: 'point', x: r, y: 0, style: 'solid', color: NAVY, radius: 4.5 });
    for (const x of f.asymptotes) out.marks.push({ type: 'vline', x, dashed: true, color: '#DC2626', width: 1 });
    out.ok = true;
    return out;
  }

  if (task === 'bounds') {
    const lo = f.bounds.lo, hi = f.bounds.hi, above = fin(hi), below = fin(lo);
    // whether a bound is reached is read from the range (a closed or an open end); the place nearest 0 is named
    const parts = f.rangeParts || [];
    const closedHi = parts.some(r => fin(r.hi) && Math.abs(r.hi - hi) < 1e-9 && !r.hiOpen), closedLo = parts.some(r => fin(r.lo) && Math.abs(r.lo - lo) < 1e-9 && !r.loOpen);
    const where = v => {
      const hits = f.extrema.filter(e => Math.abs(e.y - v) < 1e-7 * Math.max(1, Math.abs(v))).map(e => e.x);
      for (let i = 0; i <= 4000 && !hits.length; i++) { const x = f.xMin + ((f.xMax - f.xMin) * i) / 4000, y = valueAt(f, x); if (y !== null && Math.abs(y - v) < 1e-9 * Math.max(1, Math.abs(v))) hits.push(x); }
      return hits.length ? hits.sort((u, w) => Math.abs(u) - Math.abs(w))[0] : null;
    };
    const reached = (v, closed) => (closed ? where(v) : null);
    const atHi = above ? reached(hi, closedHi) : null, atLo = below ? reached(lo, closedLo) : null;
    out.result.push({ label: 'Bounded above', tex: above ? `\\text{yes: } f(x) \\le ${N(hi)}` : '\\text{no}' });
    out.result.push({ label: 'Bounded below', tex: below ? `\\text{yes: } f(x) \\ge ${N(lo)}` : '\\text{no}' });
    out.result.push({ label: 'Verdict', tex: above && below ? `\\text{bounded: } ${N(lo)} \\le f(x) \\le ${N(hi)}` : above ? '\\text{bounded above only}' : below ? '\\text{bounded below only}' : '\\text{unbounded}' });
    if (above) out.result.push({ label: 'Least upper bound', tex: `${N(hi)} \\quad \\text{${atHi !== null ? `reached at } x = ${N(atHi)}` : 'approached, never reached}'}` });
    if (below) out.result.push({ label: 'Greatest lower bound', tex: `${N(lo)} \\quad \\text{${atLo !== null ? `reached at } x = ${N(atLo)}` : 'approached, never reached}'}` });
    out.result.push({ label: 'Range', tex: f.rangeParts && f.rangeParts.length ? f.rangeParts.map(r => intervalTex(fin(r.lo) ? (Math.abs(r.lo) < 1e-9 ? 0 : r.lo) : -Infinity, fin(r.hi) ? (Math.abs(r.hi) < 1e-9 ? 0 : r.hi) : Infinity, !r.loOpen, !r.hiOpen)).join(' \\cup ') : `\\text{${f.range}}` });
    out.steps.push('A function is **bounded above** if some number is never exceeded by its values, and **bounded below** if its values never fall under some number. It is **bounded** when both hold.',
      `The values of $f(x) = ${F}$ are its range. Its top and bottom ends are the bounds.`);
    out.steps.push(above ? `No value is greater than $${N(hi)}$, and no smaller number has that property: $${N(hi)}$ is the **least upper bound**. ${atHi !== null ? `The function takes this value at $x = ${N(atHi)}$, so it is also the maximum.` : 'The function comes as close to it as you like without ever taking it, so there is no maximum.'}`
      : 'The values grow past every number, so there is no upper bound.');
    out.steps.push(below ? `No value is smaller than $${N(lo)}$: it is the **greatest lower bound**. ${atLo !== null ? `It is taken at $x = ${N(atLo)}$, so it is also the minimum.` : 'It is approached but never taken, so there is no minimum.'}`
      : 'The values fall below every number, so there is no lower bound.');
    if (above && below) out.steps.push(`The whole graph lies in the band between the two dashed lines, of height $${N(hi - lo)}$.`);
    if (above) out.marks.push({ type: 'hline', y: hi, dashed: true, color: AMBER, width: 1.5, label: `upper bound ${N(hi).replace(/\\frac\{(.+?)\}\{(.+?)\}/, '$1/$2').replace(/\\pi/g, 'π')}` });
    if (below) out.marks.push({ type: 'hline', y: lo, dashed: true, color: NAVY, width: 1.5, label: `lower bound ${N(lo).replace(/\\frac\{(.+?)\}\{(.+?)\}/, '$1/$2').replace(/\\pi/g, 'π')}` });
    if (above && below) out.marks.push({ type: 'yBand', from: lo, to: hi, color: BLUE, opacity: 0.05 });
    if (atHi !== null) out.marks.push({ type: 'point', x: atHi, y: hi, style: 'solid', color: AMBER, radius: 4.5 });
    if (atLo !== null) out.marks.push({ type: 'point', x: atLo, y: lo, style: 'solid', color: NAVY, radius: 4.5 });
    out.ok = true;
    return out;
  }

  if (task === 'secondderivative') {
    if (!f.derivTex || f.derivStr === 'numeric only') return fail('The derivative of this function could not be written as a formula.');
    const tidy = (str, tex) => { if (!str || str === 'numeric only') return tex; const own = analyzeFunction(str); const t = own.error ? null : tidyTex(str, own, true); return t && (!tex || t.length <= tex.length) ? t : tex; };
    const d1 = tidy(f.derivStr, f.derivTex), d2 = tidy(f.deriv2Str, f.deriv2Tex);
    out.result.push({ label: 'First derivative', tex: `f'(x) = ${d1}` });
    out.result.push({ label: 'Second derivative', tex: d2 ? `f''(x) = ${d2}` : "f''(x) \\text{ has no short formula; its graph is drawn}" });
    out.steps.push(`Differentiate $f(x) = ${F}$ once: $f'(x) = ${d1}$. This is the slope of $f$ at each point.`,
      d2 ? `Differentiate again: $f''(x) = ${d2}$. The second derivative is the rate at which the slope itself changes.` : 'Differentiating again gives the second derivative, the rate at which the slope itself changes.');
    const x0 = input.x0;
    if (fin(x0)) {
      const y = valueAt(f, x0), v = f.fnDoublePrime(x0), m = f.fnPrime(x0);
      if (y === null || !fin(v)) out.result.push({ label: `At x = ${N(x0).replace(/\\frac\{(.+?)\}\{(.+?)\}/, '$1/$2')}`, tex: `f''(${N(x0)}) \\text{ is not defined}` });
      else {
        const z = Math.abs(v) < 1e-9;
        out.result.push({ label: 'Value at the point', tex: `f''(${N(x0)}) = ${N(v)}` });
        out.result.push({ label: 'Bending there', tex: `\\text{${z ? 'neither: the second derivative is 0' : v > 0 ? 'concave up' : 'concave down'}}` });
        out.steps.push(`At $x = ${N(x0)}$: $f''(${N(x0)}) = ${N(v)}$. ${z ? 'A value of $0$ decides nothing by itself; the bending may change here or not.' : v > 0 ? 'It is positive, so the slope is growing and the graph bends upward: **concave up**.' : 'It is negative, so the slope is shrinking and the graph bends downward: **concave down**.'}`);
        if (fin(m) && Math.abs(m) < 1e-7 && !z) out.steps.push(`The first derivative is $0$ at this point, so the **second derivative test** applies: the point is a local ${v > 0 ? 'minimum' : 'maximum'}.`);
        out.marks.push({ type: 'vline', x: x0, dashed: true, color: GRAY, width: 1 });
        out.marks.push({ type: 'point', x: x0, y, style: 'solid', color: NAVY, radius: 5, label: z ? null : v > 0 ? 'concave up' : 'concave down' });
        out.marks.push({ type: 'point', x: x0, y: v, style: 'solid', color: AMBER, radius: 4.5 });
      }
    }
    out.steps.push("Where $f'' > 0$ the graph is concave up, where $f'' < 0$ it is concave down, and where $f''$ changes sign the graph has an inflection point.");
    if (f.derivStr && f.derivStr !== 'numeric only') out.rows.push({ id: 'gen-d1', text: `y = ${f.derivStr}`, color: GRAY, width: 1.75, dashed: true, label: "f'(x)", tex: `f'(x) = ${d1}` });
    if (f.deriv2Str && f.deriv2Str !== 'numeric only') out.rows.push({ id: 'gen-d2', text: `y = ${f.deriv2Str}`, color: AMBER, width: 2.25, label: "f''(x)", tex: d2 ? `f''(x) = ${d2}` : "f''(x)" });
    out.ok = true;
    return out;
  }

  if (task === 'antiderivative') {
    const read = readFunction(input.f || '');
    if (read.error) return fail(`f(x): ${read.error}`);
    if (read.parameters && read.parameters.length) return fail('Use numbers in place of the letters other than x.');
    const used = new Set();
    let raw = null;
    try { raw = integrate(read.node, used); } catch { raw = null; }
    const refuse = 'No formula was found by the rules this calculator uses. It integrates sums of powers, roots, 1/x, sin, cos, tan, exponentials and logarithms of a linear bracket, and polynomials. For the area under any curve use the Definite Integral Calculator.';
    if (!raw) return fail(refuse);
    const written = writeTerms(raw);
    const data = analyzeFunction(written.text);
    if (data.error || !agrees(data, f)) return fail(refuse);
    const best = { text: written.text, tex: written.tex || data.formulaTex, data };
    out.result.push({ label: 'Antiderivative', tex: `\\int ${isSum(F) ? `\\left(${F}\\right)` : F}\\,dx = ${best.tex} + C` });
    out.result.push({ label: 'The one drawn', tex: `F(x) = ${best.tex} \\quad (C = 0)` });
    out.result.push({ label: 'Check', tex: `F'(x) = ${F}` });
    out.steps.push(`An **antiderivative** of $f$ is a function $F$ whose derivative is $f$. For $f(x) = ${F}$ it is found by reading the differentiation rules backwards.`);
    out.steps.push(`Rules used: ${[...used].join('; ')}.`);
    out.steps.push(`Result: $F(x) = ${best.tex}$.`,
      'Adding any constant $C$ changes nothing when you differentiate, so there is a whole family of antiderivatives, $F(x) + C$: the same curve moved up or down.',
      `Check by differentiating: the slope of the amber curve at every $x$ equals the height of the blue curve there, $F'(x) = f(x)$.`);
    if (/abs\(/.test(best.text)) out.steps.push('The absolute value inside the logarithm lets the formula work on both sides of the point where the bracket is $0$.');
    out.rows.push({ id: 'gen-F', text: `y = ${best.text}`, color: AMBER, width: 2.25, label: 'F(x)', tex: `F(x) = ${best.tex}` });
    out.ok = true;
    return out;
  }
  return fail(`Unknown task "${task}".`);
}
