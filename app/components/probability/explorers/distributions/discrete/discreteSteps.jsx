import React from 'react';

/* Step-by-step working for the Probability Calculator of a discrete
   distribution with support lo..hi. Used by the binomial and hypergeometric
   explorers (the Poisson explorer has its own, older copy).
   pmf(i) returns P(X = i); term(i) returns the worked line for one value;
   formula is the first line. Returns an array of lines, or null. */

export const fmtProb = (p) => (p > 0 && p < 0.0001 ? p.toExponential(4) : p.toFixed(6));

/* ln(m!) with a growing cache, so coefficients of large numbers do not overflow. */
const LN_FACT = [0];
export const lnFactorial = (m) => {
  for (let i = LN_FACT.length; i <= m; i++) LN_FACT[i] = LN_FACT[i - 1] + Math.log(i);
  return LN_FACT[m];
};
export const lnChoose = (n, k) => {
  if (k < 0 || k > n) return -Infinity;
  return lnFactorial(n) - lnFactorial(k) - lnFactorial(n - k);
};
/* C(n, k) for display: exact for small values, scientific notation for large ones. */
export const fmtChoose = (n, k) => {
  const v = Math.exp(lnChoose(n, k));
  return v < 1e12 ? Math.round(v).toLocaleString('en-US') : v.toExponential(4);
};

export default function buildSteps({ type, x, y, lo, hi, pmf, term, formula }) {
  if ([x, y].some((v) => v !== undefined && Math.abs(v) > 100000)) return null;

  const sumRange = (from, to) => {
    let total = 0;
    for (let i = Math.max(from, lo); i <= Math.min(to, hi); i++) total += pmf(i);
    return total;
  };
  const sumLines = (from, to) => {
    const a = Math.max(from, lo);
    const b = Math.min(to, hi);
    const lines = [];
    const count = b - a + 1;
    if (count <= 0) return lines;
    if (count <= 6) {
      for (let i = a; i <= b; i++) lines.push(term(i));
    } else {
      for (let i = a; i < a + 3; i++) lines.push(term(i));
      lines.push(<>… {count - 4} more terms …</>);
      lines.push(term(b));
    }
    return lines;
  };
  const sumBlock = (from, to) => {
    const a = Math.max(from, lo);
    const b = Math.min(to, hi);
    if (a > b) return [<>No possible value of X falls in this range, so the probability is 0.</>];
    return [
      <>Add P(X = x) for x = {a} to {b}:</>,
      ...sumLines(a, b),
      <>Sum = <b>{fmtProb(Math.min(1, sumRange(a, b)))}</b></>
    ];
  };

  switch (type) {
    case 'point':
      if (x < lo || x > hi) return [formula, <>X takes whole values {hi === Infinity ? <>{lo} and above</> : <>from {lo} to {hi}</>} only, so P(X = {x}) = 0.</>];
      return [formula, term(x)];
    case 'cumulative':
      return [formula, ...sumBlock(lo, x)];
    case 'strictless':
      return [formula, <>P(X &lt; {x}) = P(X ≤ {x - 1})</>, ...sumBlock(lo, x - 1)];
    case 'greaterequal': {
      if (x <= lo) return [<>X is always ≥ {lo}, so P(X ≥ {x}) = 1.</>];
      const below = sumRange(lo, x - 1);
      return [
        formula,
        <>Use the complement: P(X ≥ {x}) = 1 − P(X ≤ {x - 1})</>,
        ...sumLines(lo, x - 1),
        <>P(X ≤ {x - 1}) = {fmtProb(Math.min(1, below))}</>,
        <>1 − {fmtProb(Math.min(1, below))} = <b>{fmtProb(Math.max(0, 1 - below))}</b></>
      ];
    }
    case 'strictgreater': {
      if (x < lo) return [<>X is always ≥ {lo}, so P(X &gt; {x}) = 1.</>];
      const below = sumRange(lo, x);
      return [
        formula,
        <>Use the complement: P(X &gt; {x}) = 1 − P(X ≤ {x})</>,
        ...sumLines(lo, x),
        <>P(X ≤ {x}) = {fmtProb(Math.min(1, below))}</>,
        <>1 − {fmtProb(Math.min(1, below))} = <b>{fmtProb(Math.max(0, 1 - below))}</b></>
      ];
    }
    case 'range':
      return [formula, ...sumBlock(x, y)];
    case 'strictrange':
      return [formula, <>P({x} &lt; X &lt; {y}) = P({x + 1} ≤ X ≤ {y - 1})</>, ...sumBlock(x + 1, y - 1)];
    case 'leftinc':
      return [formula, <>P({x} ≤ X &lt; {y}) = P({x} ≤ X ≤ {y - 1})</>, ...sumBlock(x, y - 1)];
    case 'rightinc':
      return [formula, <>P({x} &lt; X ≤ {y}) = P({x + 1} ≤ X ≤ {y})</>, ...sumBlock(x + 1, y)];
    default:
      return null;
  }
}
