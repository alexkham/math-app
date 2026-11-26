// Graph Studio — engine: variance and the two classic bounds, for "Calculator with graph"
//
// The calculator twins of the probability visual tools on variance and on
// inequalities. None takes a function.
//
//   datavariance   f (a list)            mean, population and sample variance, standard deviations
//   distvariance   f, g (two lists)      values and their probabilities → E[X], E[X²], Var(X), σ
//   chebyshev      a (mean), b (σ), k    P(|X − μ| ≥ kσ) ≤ 1/k², and the interval that holds the rest
//   markov         a (mean), x0 (t)      P(X ≥ t) ≤ μ/t for a variable that is never negative
//
// The first two read lists of numbers from the two text boxes (the task entries
// carry `lists: true`); their answers bring a `view`, because a bar chart of data
// is not centred on the origin. The curves drawn for the two bounds are examples
// of a distribution with the given mean (and spread); the bounds hold for every one.
// Pure JavaScript: no React, no DOM.

export const PROBABILITY_TASKS = [
  { id: 'datavariance', label: 'A set of data', needs: ['f'], lists: true, fieldTex: { f: 'x =' }, boxLabels: { f: 'The data' } },
  { id: 'distvariance', label: 'A probability distribution', needs: ['f', 'g'], lists: true, fieldTex: { f: 'x =', g: 'p =' }, boxLabels: { f: 'The values', g: 'The probabilities' } },
  { id: 'chebyshev', label: "Chebyshev's inequality", needs: ['a', 'b', 'k'], noF: true, labels: { a: 'Mean μ', b: 'Standard deviation σ', k: 'Number of deviations k' } },
  { id: 'markov', label: "Markov's inequality", needs: ['a', 'x0'], noF: true, labels: { a: 'Mean μ', x0: 'Threshold t' } }
];

const BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8';
const fin = v => typeof v === 'number' && Number.isFinite(v);
const dec = (v, n = 4) => { const r = Number(v.toFixed(n)); return String(Object.is(r, -0) ? 0 : r); };
const P = v => (v < 0 ? `(${dec(v)})` : dec(v));
// a number of a list: 2.5, -3, 1/4
function one(text) {
  const t = text.trim().replace(/−/g, '-');
  const m = /^(-?\d*\.?\d+)(?:\/(\d*\.?\d+))?$/.exec(t);
  if (!m) return NaN;
  return Number(m[1]) / (m[2] === undefined ? 1 : Number(m[2]));
}
function list(text) {
  const parts = String(text || '').split(/[,;\s]+/).filter(Boolean);
  return { values: parts.map(one), bad: parts.find(p => !fin(one(p))) };
}
// a rectangle of the picture that holds [lo, hi] across and [0, top] up, in tidy steps
function viewFor(lo, hi, top) {
  const span = Math.max(hi - lo, 1), step = Math.pow(2, Math.ceil(Math.log2((span * 1.35) / 800))), up = Math.pow(2, Math.ceil(Math.log2((top * 1.5) / 520)));
  return { cx: Number(((lo + hi) / 2).toPrecision(6)), cy: Number((top * 0.42).toPrecision(6)), ux: step, uy: up };
}
const bar = (x, h, color, width = 5) => ({ type: 'segment', x, y: 0, x2: x, y2: h, color, width });

// ============================================================
export function probabilityTask(task, input, ctx) {
  const { fail, out } = ctx;

  if (task === 'datavariance') {
    const { values: xs, bad } = list(input.f);
    if (bad !== undefined) return fail(`"${bad}" is not a number. Type the data as numbers separated by commas, such as 2, 4, 4, 5, 7, 9.`);
    if (xs.length < 2) return fail('Type at least two numbers, separated by commas.');
    if (xs.length > 200) return fail('Type at most 200 numbers.');
    const n = xs.length, sum = xs.reduce((s, x) => s + x, 0), mean = sum / n;
    const ss = xs.reduce((s, x) => s + (x - mean) * (x - mean), 0), pop = ss / n, samp = ss / (n - 1);
    out.result.push({ label: 'Mean', tex: `\\bar{x} = \\frac{${dec(sum)}}{${n}} = ${dec(mean)}` });
    out.result.push({ label: 'Population variance', tex: `\\sigma^2 = \\frac{${dec(ss)}}{${n}} = ${dec(pop)}` });
    out.result.push({ label: 'Sample variance', tex: `s^2 = \\frac{${dec(ss)}}{${n - 1}} = ${dec(samp)}` });
    out.result.push({ label: 'Standard deviations', tex: `\\sigma = ${dec(Math.sqrt(pop))}, \\qquad s = ${dec(Math.sqrt(samp))}` });
    out.result.push({ label: 'Count and sum of squares', tex: `n = ${n}, \\qquad \\sum (x - \\bar{x})^2 = ${dec(ss)}` });
    const shown = xs.slice(0, 8);
    out.steps.push(`**Mean.** Add the ${n} numbers and divide by ${n}: $\\bar{x} = \\dfrac{${dec(sum)}}{${n}} = ${dec(mean)}$.`,
      `**Deviations.** Subtract the mean from each number and square the result: ${shown.map(x => `$(${dec(x)} - ${P(mean)})^2 = ${dec((x - mean) * (x - mean))}$`).join(', ')}${n > 8 ? ', and so on' : ''}.`,
      `**Sum of squares.** Add them: $${dec(ss)}$.`,
      `**Population variance.** If the numbers are the whole population, divide by $n = ${n}$: $\\sigma^2 = ${dec(pop)}$.`,
      `**Sample variance.** If they are a sample from a larger population, divide by $n - 1 = ${n - 1}$: $s^2 = ${dec(samp)}$. Dividing by one less corrects for measuring the spread around the sample's own mean.`,
      `**Standard deviation** is the square root of the variance, back in the units of the data: $\\sigma = ${dec(Math.sqrt(pop))}$, $s = ${dec(Math.sqrt(samp))}$.`);
    // a dot for each number, stacked where numbers repeat; the mean and one deviation each way
    const counts = new Map(); for (const x of xs) counts.set(x, (counts.get(x) || 0) + 1);
    const top = Math.max(...counts.values()), sd = Math.sqrt(pop), lo = Math.min(...xs, mean - sd), hi = Math.max(...xs, mean + sd);
    out.marks.push({ type: 'xBand', from: mean - sd, to: mean + sd, color: BLUE, opacity: 0.1 });
    for (const [x, c] of counts) out.marks.push(bar(x, c, BLUE, 6));
    out.marks.push({ type: 'vline', x: mean, color: AMBER, width: 2, label: `mean ${dec(mean, 2)}` });
    out.marks.push({ type: 'vline', x: mean - sd, dashed: true, color: GRAY, width: 1 }, { type: 'vline', x: mean + sd, dashed: true, color: GRAY, width: 1, label: 'σ' });
    out.view = viewFor(lo, hi, top);
    out.ok = true;
    return out;
  }

  if (task === 'distvariance') {
    const X = list(input.f), Pr = list(input.g);
    if (X.bad !== undefined) return fail(`"${X.bad}" is not a number. Type the values as numbers separated by commas.`);
    if (Pr.bad !== undefined) return fail(`"${Pr.bad}" is not a number. Type the probabilities as decimals or fractions, such as 0.2, 0.5, 0.3 or 1/6.`);
    const xs = X.values, ps = Pr.values;
    if (xs.length < 1) return fail('Type the values of the variable, separated by commas.');
    if (xs.length !== ps.length) return fail(`There are ${xs.length} values and ${ps.length} probabilities. Each value needs its own probability.`);
    if (ps.some(p => p < 0 || p > 1)) return fail('Every probability must be between 0 and 1.');
    const total = ps.reduce((s, p) => s + p, 0);
    if (Math.abs(total - 1) > 1e-6) return fail(`The probabilities add up to ${dec(total)}, not 1.`);
    const mean = xs.reduce((s, x, i) => s + x * ps[i], 0), second = xs.reduce((s, x, i) => s + x * x * ps[i], 0), v = Math.max(0, second - mean * mean), sd = Math.sqrt(v);
    out.result.push({ label: 'Expected value', tex: `E[X] = \\sum x\\,p(x) = ${dec(mean)}` });
    out.result.push({ label: 'Expected square', tex: `E[X^2] = \\sum x^2 p(x) = ${dec(second)}` });
    out.result.push({ label: 'Variance', tex: `\\operatorname{Var}(X) = E[X^2] - (E[X])^2 = ${dec(second)} - ${dec(mean * mean)} = ${dec(v)}` });
    out.result.push({ label: 'Standard deviation', tex: `\\sigma = \\sqrt{${dec(v)}} = ${dec(sd)}` });
    out.result.push({ label: 'Check', tex: `\\sum p(x) = ${dec(total)}` });
    const few = xs.length <= 8;
    out.steps.push(`**Expected value.** Multiply each value by its probability and add: ${few ? `$${xs.map((x, i) => `${P(x)} \\cdot ${dec(ps[i])}`).join(' + ')} = ${dec(mean)}$` : `$E[X] = ${dec(mean)}$`}.`,
      `**Expected square.** Do the same with the squares of the values: ${few ? `$${xs.map((x, i) => `${dec(x * x)} \\cdot ${dec(ps[i])}`).join(' + ')} = ${dec(second)}$` : `$E[X^2] = ${dec(second)}$`}.`,
      `**Variance** is the expected square minus the square of the expected value: $${dec(second)} - ${P(mean)}^2 = ${dec(v)}$.`,
      `The same number comes from the definition, $\\operatorname{Var}(X) = \\sum (x - \\mu)^2 p(x)$: the average squared distance from the mean, weighted by probability.`,
      `**Standard deviation**: $\\sigma = \\sqrt{${dec(v)}} = ${dec(sd)}$, in the units of $X$.`);
    if (v < 1e-12) out.steps.push('The variance is $0$: the variable takes one value with certainty.');
    const top = Math.max(...ps), lo = Math.min(...xs, mean - sd), hi = Math.max(...xs, mean + sd);
    out.marks.push({ type: 'xBand', from: mean - sd, to: mean + sd, color: BLUE, opacity: 0.1 });
    xs.forEach((x, i) => { out.marks.push(bar(x, ps[i], BLUE, 7)); out.marks.push({ type: 'point', x, y: ps[i], style: 'solid', color: NAVY, radius: 3.5 }); });
    out.marks.push({ type: 'vline', x: mean, color: AMBER, width: 2, label: `E[X] = ${dec(mean, 2)}` });
    out.marks.push({ type: 'vline', x: mean - sd, dashed: true, color: GRAY, width: 1 }, { type: 'vline', x: mean + sd, dashed: true, color: GRAY, width: 1, label: 'σ' });
    out.view = viewFor(lo, hi, top);
    out.ok = true;
    return out;
  }

  if (task === 'chebyshev') {
    if (![input.a, input.b, input.k].every(fin)) return fail('Give the mean, the standard deviation and the number of deviations k.');
    const mu = input.a, sd = input.b, k = input.k;
    if (!(sd > 0)) return fail('The standard deviation must be a positive number.');
    if (!(k > 0)) return fail('k must be a positive number.');
    if (Math.abs(mu) > 1e6 || sd > 1e6 || k > 1e3) return fail('Give smaller numbers.');
    const bound = Math.min(1, 1 / (k * k)), inside = Math.max(0, 1 - 1 / (k * k)), lo = mu - k * sd, hi = mu + k * sd;
    out.result.push({ label: 'Outside the interval, at most', tex: `P(|X - \\mu| \\ge ${dec(k)}\\sigma) \\le \\frac{1}{${dec(k)}^2} = ${dec(1 / (k * k))}${k < 1 ? ' \\;\\to\\; 1' : ''}` });
    out.result.push({ label: 'Inside the interval, at least', tex: `P(${dec(lo)} < X < ${dec(hi)}) \\ge ${k < 1 ? '0' : `1 - \\frac{1}{${dec(k)}^2} = ${dec(inside)}`}` });
    out.result.push({ label: 'The interval', tex: `\\mu \\pm k\\sigma = ${dec(mu)} \\pm ${dec(k * sd)} = (${dec(lo)},\\ ${dec(hi)})` });
    out.result.push({ label: 'As percentages', tex: `\\text{at least } ${dec(inside * 100, 2)}\\% \\text{ inside, at most } ${dec(bound * 100, 2)}\\% \\text{ outside}` });
    out.steps.push("**Chebyshev's inequality** says that for any random variable with mean $\\mu$ and standard deviation $\\sigma$, and any $k > 0$: $P(|X - \\mu| \\ge k\\sigma) \\le \\dfrac{1}{k^2}$.",
      `Here $k = ${dec(k)}$, so $k\\sigma = ${dec(k)} \\cdot ${dec(sd)} = ${dec(k * sd)}$ and the interval is from $${dec(mu)} - ${dec(k * sd)} = ${dec(lo)}$ to $${dec(mu)} + ${dec(k * sd)} = ${dec(hi)}$.`,
      `The probability of landing outside it is at most $\\dfrac{1}{${dec(k)}^2} = ${dec(1 / (k * k))}$${k <= 1 ? ', which is no restriction at all: for $k \\le 1$ the bound says nothing' : ''}.`,
      `So the probability of landing inside is at least $1 - ${dec(bound)} = ${dec(inside)}$.`,
      'The bound uses nothing but the mean and the standard deviation, so it holds for every distribution. That is also why it is cautious: for the bell curve drawn here, far more than this lies inside.');
    out.rows.push({ id: 'gen-bell', text: `y = e^(-(x - (${mu}))^2/(2*(${sd})^2))/((${sd})*sqrt(2*pi))`, color: BLUE, width: 2.25, label: 'an example', tex: '\\text{an example with this mean and deviation}' });
    out.marks.push({ type: 'xBand', from: lo, to: hi, color: BLUE, opacity: 0.1 });
    out.marks.push({ type: 'vline', x: mu, color: AMBER, width: 2, label: `μ = ${dec(mu, 2)}` });
    out.marks.push({ type: 'vline', x: lo, dashed: true, color: NAVY, width: 1.5, label: 'μ − kσ' }, { type: 'vline', x: hi, dashed: true, color: NAVY, width: 1.5, label: 'μ + kσ' });
    const reach = Math.max(k, 3) * sd * 1.15;
    out.view = viewFor(mu - reach, mu + reach, 0.3989 / sd);
    out.ok = true;
    return out;
  }

  if (task === 'markov') {
    if (!fin(input.a) || !fin(input.x0)) return fail('Give the mean and the threshold t.');
    const mu = input.a, t = input.x0;
    if (!(mu > 0)) return fail('The mean must be positive: the inequality is for a variable that is never negative.');
    if (!(t > 0)) return fail('The threshold must be a positive number.');
    if (mu > 1e6 || t > 1e9) return fail('Give smaller numbers.');
    const raw = mu / t, bound = Math.min(1, raw);
    out.result.push({ label: 'Upper bound', tex: `P(X \\ge ${dec(t)}) \\le \\frac{\\mu}{t} = \\frac{${dec(mu)}}{${dec(t)}} = ${dec(raw)}${raw > 1 ? ' \\;\\to\\; 1' : ''}` });
    out.result.push({ label: 'The other side', tex: `P(X < ${dec(t)}) \\ge ${dec(1 - bound)}` });
    out.result.push({ label: 'Threshold in means', tex: `t = ${dec(t / mu)}\\,\\mu` });
    out.result.push({ label: 'As a percentage', tex: `\\text{at most } ${dec(bound * 100, 2)}\\%` });
    out.steps.push("**Markov's inequality** says that for a random variable that is never negative, with mean $\\mu$, and any $t > 0$: $P(X \\ge t) \\le \\dfrac{\\mu}{t}$.",
      `Here $\\dfrac{\\mu}{t} = \\dfrac{${dec(mu)}}{${dec(t)}} = ${dec(raw)}$.`,
      raw > 1 ? 'The threshold is below the mean, so the ratio is above $1$. A probability is never more than $1$, so the inequality tells nothing here.' : `So at most $${dec(bound * 100, 2)}\\%$ of the probability can lie at or above $${dec(t)}$.`,
      `Why it holds: if more than that fraction lay above $t$, those values alone would push the mean above $\\mu$.`,
      'The bound uses only the mean, so it holds for every non-negative distribution and is usually far from tight. For the example curve drawn here the true tail (shaded) is much smaller.');
    out.rows.push({ id: 'gen-exp', text: `y = e^(-x/(${mu}))/(${mu}) {x >= 0}`, color: BLUE, width: 2.25, label: 'an example', tex: '\\text{an example with this mean}' });
    const tail = [[t, 0]]; for (let i = 0; i <= 60; i++) { const x = t + ((Math.max(t, mu) * 6 - 0) * i) / 60; tail.push([x, Math.exp(-x / mu) / mu]); } tail.push([tail[tail.length - 1][0], 0]);
    out.marks.push({ type: 'polygon', points: tail, color: AMBER, opacity: 0.25 });
    out.marks.push({ type: 'vline', x: mu, color: AMBER, width: 2, label: `μ = ${dec(mu, 2)}` }, { type: 'vline', x: t, dashed: true, color: NAVY, width: 1.5, label: `t = ${dec(t, 2)}` });
    out.view = viewFor(-0.05 * Math.max(t, 3 * mu), Math.max(t * 1.3, 4 * mu), 1 / mu);
    out.ok = true;
    return out;
  }
  return fail(`Unknown task "${task}".`);
}
