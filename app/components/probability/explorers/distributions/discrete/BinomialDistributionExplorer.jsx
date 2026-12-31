import React, { useState, useMemo } from 'react';
import GenericDistributionExplorer from './GenericDistributionExplorer';
import buildSteps, { fmtProb, fmtChoose, lnChoose } from './discreteSteps';

const binomialCoefficient = (n, k) => {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;

  let result = 1;
  for (let i = 1; i <= k; i++) {
    result *= (n - i + 1) / i;
  }
  return result;
};

const binomialPMF = (k, n, p) => {
  if (k < 0 || k > n) return 0;
  // Log space, so a typed n up to 1000 does not overflow.
  return Math.exp(lnChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
};

export default function BinomialDistributionExplorer({ 
  title = "Binomial Distribution",
  description = "Number of successes in n independent trials",
  examples = [
    'Number of heads in 10 coin flips',
    'Number of defective items in a batch of products',
    'Number of students passing an exam (with fixed pass rate)',
    'Number of successful free throws in basketball',
    'Survey responses with yes/no questions'
  ],
  initialN = 10,
  initialP = 0.5,
  minN = 1,
  maxN = 50,
  minP = 0.01,
  maxP = 0.99,
  stepP = 0.01
}) {
  const [n, setN] = useState(initialN);
  const [p, setP] = useState(initialP);
  // Typed values may go beyond the slider range (added 2026-12-31).
  const [nText, setNText] = useState(String(initialN));
  const [pText, setPText] = useState(String(initialP));
  const maxTypedN = 1000;
  const minTypedP = 0.0001;
  const maxTypedP = 0.9999;

  const handleNText = (text) => {
    setNText(text);
    const v = Number(text);
    if (text !== '' && Number.isInteger(v) && v >= minN && v <= maxTypedN) setN(v);
  };
  const handlePText = (text) => {
    setPText(text);
    const v = parseFloat(text);
    if (!isNaN(v) && v >= minTypedP && v <= maxTypedP) setP(v);
  };

  const pmfData = useMemo(() => {
    const result = [];
    for (let k = 0; k <= n; k++) {
      result.push({
        x: k,
        probability: binomialPMF(k, n, p)
      });
    }
    return result;
  }, [n, p]);

  const cdfData = useMemo(() => {
    const result = [];
    let cumulative = 0;
    for (let k = 0; k <= n; k++) {
      cumulative += binomialPMF(k, n, p);
      result.push({
        x: k,
        cumulativeProbability: cumulative
      });
    }
    return result;
  }, [n, p]);

  const statistics = useMemo(() => {
    const mean = n * p;
    const variance = n * p * (1 - p);
    const stdDev = Math.sqrt(variance);
    const mode = Math.floor((n + 1) * p);
    
    return {
      mean,
      meanFormula: 'E[X] = np',
      variance,
      varianceFormula: 'Var(X) = np(1-p)',
      stdDev,
      stdDevFormula: 'σ = √(np(1-p))',
      mode,
      modeFormula: 'Mode = ⌊(n+1)p⌋'
    };
  }, [n, p]);

  const parameters = useMemo(() => [
    {
      name: 'Number of Trials',
      symbol: 'n',
      value: n,
      explanation: 'The total number of independent trials or experiments'
    },
    {
      name: 'Success Probability',
      symbol: 'p',
      value: p.toFixed(2),
      explanation: 'The probability of success on each individual trial'
    },
    {
      name: 'Failure Probability',
      symbol: 'q = 1-p',
      value: (1 - p).toFixed(2),
      explanation: 'The probability of failure on each trial (complement of p)'
    }
  ], [n, p]);

  const properties = useMemo(() => [
    {
      title: `Support: X ∈ {0, 1, 2, ..., ${n}}`,
      explanation: `The binomial distribution counts the number of successes, so it can take any integer value from 0 (no successes) to ${n} (all trials successful). Each value represents a possible outcome.`
    },
    {
      title: 'Independent Trials',
      explanation: `Each of the ${n} trials must be independent - the outcome of one trial doesn't affect the others. Additionally, each trial must have the same probability of success (${(p * 100).toFixed(1)}%).`
    },
    {
      title: 'Binary Outcomes',
      explanation: `Each trial has exactly two possible outcomes: success (with probability ${p.toFixed(2)}) or failure (with probability ${(1-p).toFixed(2)}). The distribution counts the total number of successes across all trials.`
    },
    {
      title: 'Fixed Number of Trials',
      explanation: `The number of trials (n = ${n}) is predetermined and fixed. This is different from distributions like the geometric distribution where the number of trials is variable.`
    },
    {
      title: 'Approximates Normal Distribution',
      explanation: `When n is large and p is not too close to 0 or 1, the binomial distribution can be approximated by a normal distribution with mean ${(n * p).toFixed(2)} and standard deviation ${Math.sqrt(n * p * (1-p)).toFixed(2)}. Rule of thumb: np ≥ 5 and n(1-p) ≥ 5.`
    }
  ], [n, p]);

  const controls = (
    <>
      <div style={{ marginBottom: '15px' }}>
        <label style={{
          display: 'block',
          fontWeight: '600',
          color: '#2c3e50',
          marginBottom: '6px',
          fontSize: '13px'
        }}>
          Number of Trials (n): {n}
          <input
            type="range"
            min={minN}
            max={maxN}
            step="1"
            value={Math.min(n, maxN)}
            onChange={(e) => {
              const v = parseInt(e.target.value);
              setN(v);
              setNText(String(v));
            }}
            style={{
              width: '100%',
              height: '6px',
              borderRadius: '3px',
              background: '#ddd',
              outline: 'none',
              marginTop: '6px'
            }}
          />
        </label>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '10px',
          fontSize: '12px',
          fontWeight: '600',
          color: '#2c3e50'
        }}>
          Or type n:
          <input
            type="number"
            min={minN}
            max={maxTypedN}
            step="1"
            value={nText}
            onChange={(e) => handleNText(e.target.value)}
            style={{
              width: '90px',
              padding: '6px 8px',
              border: '2px solid #ddd',
              borderRadius: '4px',
              fontSize: '13px',
              boxSizing: 'border-box'
            }}
          />
          <span style={{ fontWeight: '400', color: '#7f8c8d' }}>
            ({minN} to {maxTypedN})
          </span>
        </label>
      </div>
      <div>
        <label style={{
          display: 'block',
          fontWeight: '600',
          color: '#2c3e50',
          marginBottom: '6px',
          fontSize: '13px'
        }}>
          Success Probability (p): {Number(p.toFixed(4))}
          <input
            type="range"
            min={minP}
            max={maxP}
            step={stepP}
            value={Math.min(Math.max(p, minP), maxP)}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setP(v);
              setPText(String(v));
            }}
            style={{
              width: '100%',
              height: '6px',
              borderRadius: '3px',
              background: '#ddd',
              outline: 'none',
              marginTop: '6px'
            }}
          />
        </label>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '10px',
          fontSize: '12px',
          fontWeight: '600',
          color: '#2c3e50'
        }}>
          Or type p:
          <input
            type="number"
            min={minTypedP}
            max={maxTypedP}
            step="any"
            value={pText}
            onChange={(e) => handlePText(e.target.value)}
            style={{
              width: '90px',
              padding: '6px 8px',
              border: '2px solid #ddd',
              borderRadius: '4px',
              fontSize: '13px',
              boxSizing: 'border-box'
            }}
          />
          <span style={{ fontWeight: '400', color: '#7f8c8d' }}>
            ({minTypedP} to {maxTypedP})
          </span>
        </label>
      </div>
    </>
  );

  // Step-by-step working for the Probability Calculator (rendered by GenericDistributionExplorer).
  const getSteps = (type, x, y) => {
    const P = Number(p.toFixed(4));
    const Q = Number((1 - p).toFixed(4));
    return buildSteps({
      type, x, y,
      lo: 0,
      hi: n,
      pmf: (i) => binomialPMF(i, n, p),
      term: (i) => (
        <>P(X = {i}) = C({n}, {i}) · {P}<sup>{i}</sup> · {Q}<sup>{n - i}</sup> = {fmtChoose(n, i)} · {P}<sup>{i}</sup> · {Q}<sup>{n - i}</sup> = {fmtProb(binomialPMF(i, n, p))}</>
      ),
      formula: <>Formula: P(X = k) = C(n, k) · p<sup>k</sup> · (1 − p)<sup>n − k</sup>, with n = {n}, p = {P}</>
    });
  };

  const onCalculatePointProbability = (k) => {
    return binomialPMF(k, n, p);
  };

  const onCalculateCumulativeProbability = (k) => {
    if (k < 0) return 0;
    if (k >= n) return 1;
    let sum = 0;
    for (let i = 0; i <= k; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateStrictLessProbability = (k) => {
    if (k <= 0) return 0;
    if (k > n) return 1;
    let sum = 0;
    for (let i = 0; i < k; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateGreaterEqualProbability = (k) => {
    if (k <= 0) return 1;
    if (k > n) return 0;
    let sum = 0;
    for (let i = k; i <= n; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateStrictGreaterProbability = (k) => {
    if (k < 0) return 1;
    if (k >= n) return 0;
    let sum = 0;
    for (let i = k + 1; i <= n; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateRangeProbability = (a, b) => {
    if (b < 0 || a > n) return 0;
    const effectiveA = Math.max(a, 0);
    const effectiveB = Math.min(b, n);
    let sum = 0;
    for (let i = effectiveA; i <= effectiveB; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateStrictRangeProbability = (a, b) => {
    if (b <= 0 || a >= n) return 0;
    const effectiveA = Math.max(a + 1, 0);
    const effectiveB = Math.min(b - 1, n);
    if (effectiveA > effectiveB) return 0;
    let sum = 0;
    for (let i = effectiveA; i <= effectiveB; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateLeftIncRangeProbability = (a, b) => {
    if (b <= 0 || a > n) return 0;
    const effectiveA = Math.max(a, 0);
    const effectiveB = Math.min(b - 1, n);
    if (effectiveA > effectiveB) return 0;
    let sum = 0;
    for (let i = effectiveA; i <= effectiveB; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const onCalculateRightIncRangeProbability = (a, b) => {
    if (b < 0 || a >= n) return 0;
    const effectiveA = Math.max(a + 1, 0);
    const effectiveB = Math.min(b, n);
    if (effectiveA > effectiveB) return 0;
    let sum = 0;
    for (let i = effectiveA; i <= effectiveB; i++) {
      sum += binomialPMF(i, n, p);
    }
    return sum;
  };

  const distributionData = {
    title,
    description,
    pmfData,
    cdfData,
    controls,
    parameters,
    statistics,
    properties,
    examples,
    onCalculatePointProbability,
    onCalculateCumulativeProbability,
    onCalculateStrictLessProbability,
    onCalculateGreaterEqualProbability,
    onCalculateStrictGreaterProbability,
    onCalculateRangeProbability,
    onCalculateStrictRangeProbability,
    onCalculateLeftIncRangeProbability,
    onCalculateRightIncRangeProbability,
    getSteps
  };

  return <GenericDistributionExplorer distribution={distributionData} />;
}