
import React, { useState, useEffect, useRef } from "react";
import { processContent } from "../../../utils/contentProcessor";

// ---------------------------------------------------------------------------
// Scene geometry (pure). A square whose side is a sum of n terms is marked,
// cut into an n × n grid and coloured: squares on the diagonal, and one colour
// for each pair of twin cells across the diagonal.
// foldT (0..1) flips the cells above the diagonal onto their twins below it.
// flash (0..1) outlines the L-shaped border that the last term adds.
// Returns a flat list of drawing primitives: polygons, lines and texts.
// ---------------------------------------------------------------------------
const W = 760;
const H = 560;
const DIM = "#444";
const A_FILL = "#dde9f7";
const A_STROKE = "#2c5d99";
const A_TEXT = "#143a66";
const AB_STROKE = "#d4881a";
const FLASH = "#e8590c";
const LETTERS = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
const LENGTHS = [5, 3, 4, 2, 3, 2, 3, 2, 3, 2];   // drawn length of each term, in grid units
const TERM_CHOICES = [2, 3, 4, 5, 6];        // one-click choices
const MIN_TERMS = 2;
const MAX_TERMS = 10;                        // the input field accepts up to this many
const SIDE = 440;                            // drawn side of the square in px
// One colour per pair of twins: [fill, stroke, text]
const PAIR_COLORS = [
  ["#fdecd0", "#d4881a", "#7a4a08"], ["#dcefe4", "#2e8b6a", "#14503a"], ["#f7dde9", "#992c5d", "#66143a"],
  ["#e6e1f7", "#5b4bb0", "#32277a"], ["#fbe3da", "#c2552d", "#6e2b12"], ["#e9f2d5", "#5f8f1f", "#2c4a0a"],
  ["#d6f0f0", "#1f8a8a", "#0d4c4c"], ["#fde0e0", "#c24545", "#6e1c1c"], ["#fbf3c9", "#a8890f", "#5c4a05"],
  ["#dfe3fb", "#3f51b5", "#1f2a6b"], ["#d9f5e6", "#1d9e75", "#085041"], ["#ffe6cc", "#d2691e", "#7a3a0c"],
  ["#f1dcf7", "#8e44ad", "#4a1f5c"], ["#d9effb", "#1e88c8", "#0c4a70"], ["#efe6d8", "#8a6d3b", "#4a3716"],
];

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const pairList = (n) => {
  const pairs = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
  return pairs;
};
const sumLabel = (n, sep) => (n <= 4
  ? LETTERS.slice(0, n).join(sep)
  : `a${sep}b${sep}…${sep}${LETTERS[n - 1]}`);

function buildMultinomialScene({ stage, subT, introT, n, foldT, flash }) {
  const inS0 = stage === 0, inS1 = stage === 1, inS2 = stage === 2, inS3 = stage === 3;
  let total = 0;
  for (let i = 0; i < n; i++) total += LENGTHS[i];
  const unit = SIDE / total;
  const pos = [0];
  for (let i = 0; i < n; i++) pos.push(pos[i] + LENGTHS[i] * unit);
  const x0 = (W - SIDE) / 2 + 20;
  const y0 = (H - SIDE) / 2 + 30;
  const pairs = pairList(n);

  // Stage 0 → 1 : marks and the term labels fade in; the combined label slides outward
  // Stage 1 → 2 : grid lines grow across the square
  // Stage 2 → 3 : diagonal squares colour in, then each pair of twins together
  const splitOpacity = inS0 ? subT : 1;
  const combinedOffset = inS0 ? (32 + 33 * subT) : 65;
  const lineProgress = inS1 ? subT : (inS2 || inS3) ? 1 : 0;
  const t23 = inS2 ? subT : inS3 ? 1 : 0;
  const squaresT = clamp01(t23 / 0.2);
  const pairStep = 0.7 / pairs.length;
  const pairT = (k) => clamp01((t23 - 0.26 - k * pairStep) / (pairStep * 0.8));

  const out = [];
  const poly = (pts, fill, stroke, sw, op, title) => out.push({ kind: "poly", pts, fill, stroke, sw, op, title });
  const line = (p, q, stroke, sw, op) => out.push({ kind: "line", p, q, stroke, sw, op });
  const text = (p, t, size, fill, op, anchor, weight) => out.push({ kind: "text", p, t, size, fill, op, anchor, weight });
  const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  // Flip a point over the diagonal of the square: t = 0 in place, t = 1 mirrored.
  const flip = (p, t) => {
    const u = p[0] - x0, v = p[1] - y0;
    const along = (u + v) / 2, across = (u - v) / 2 * Math.cos(Math.PI * t);
    return [x0 + along + across, y0 + along - across];
  };
  const labelSize = (w, h) => Math.max(12, Math.min(38, Math.min(w, h) * 0.34));

  const introOutline = inS0 ? clamp01(introT / 0.4) : 1;
  const introLabel = inS0 ? clamp01((introT - 0.4) / 0.3) : 1;
  const introDims = inS0 ? clamp01((introT - 0.7) / 0.3) : 1;

  // Outer square
  poly(box(x0, y0, SIDE, SIDE), "none", A_STROKE, 2.5, introOutline);

  // Grid lines
  if (lineProgress > 0.001) {
    for (let i = 1; i < n; i++) {
      line([x0 + pos[i], y0], [x0 + pos[i], y0 + lineProgress * SIDE], A_STROKE, 1.5, 1);
      line([x0, y0 + pos[i]], [x0 + lineProgress * SIDE, y0 + pos[i]], A_STROKE, 1.5, 1);
    }
  }

  // Diagonal squares
  if (squaresT > 0.001) {
    for (let i = 0; i < n; i++) {
      const s = LENGTHS[i] * unit;
      poly(box(x0 + pos[i], y0 + pos[i], s, s), A_FILL, A_STROKE, 2, squaresT, `${LETTERS[i]} × ${LETTERS[i]} = ${LETTERS[i]}²`);
      const size = labelSize(s, s);
      const op = clamp01((squaresT - 0.4) / 0.6);
      if (op > 0.001) text([x0 + pos[i] + s / 2, y0 + pos[i] + s / 2 + size * 0.34], `${LETTERS[i]}²`, size, A_TEXT, op, "middle", 500);
    }
  }

  // Twin pairs. Lower twins first, then the upper twins, which may be folding over.
  const upper = [];
  pairs.forEach((pair, k) => {
    const t = pairT(k);
    if (t <= 0.001) return;
    const i = pair[0], j = pair[1];
    const colors = PAIR_COLORS[k % PAIR_COLORS.length];
    const name = LETTERS[i] + LETTERS[j];
    const wi = LENGTHS[i] * unit, wj = LENGTHS[j] * unit;
    const size = labelSize(wi, wj);
    const labelOp = clamp01((t - 0.4) / 0.6);
    // lower twin: column i, row j
    poly(box(x0 + pos[i], y0 + pos[j], wi, wj), colors[0], colors[1], 2, t, `${LETTERS[i]} × ${LETTERS[j]} = ${name}`);
    const centre = [x0 + pos[i] + wi / 2, y0 + pos[j] + wj / 2 + size * 0.34];
    const singleOp = labelOp * clamp01(1 - foldT / 0.45);
    const doubleOp = labelOp * clamp01((foldT - 0.55) / 0.45);
    if (singleOp > 0.001) text(centre, name, size, colors[2], singleOp, "middle", 500);
    if (doubleOp > 0.001) text(centre, `2${name}`, size, colors[2], doubleOp, "middle", 600);
    // upper twin: column j, row i
    upper.push({ pts: box(x0 + pos[j], y0 + pos[i], wj, wi), colors, name, size, t, labelOp, title: `${LETTERS[j]} × ${LETTERS[i]} = ${name}` });
  });
  upper.forEach((cell) => {
    const pts = cell.pts.map((p) => flip(p, foldT));
    poly(pts, cell.colors[0], cell.colors[1], 2, cell.t * (foldT > 0.999 ? 0 : 1), cell.title);
    const op = cell.labelOp * clamp01(1 - foldT * 3);
    if (op > 0.001) {
      const cx = (pts[0][0] + pts[2][0]) / 2, cy = (pts[0][1] + pts[2][1]) / 2;
      text([cx, cy + cell.size * 0.34], cell.name, cell.size, cell.colors[2], op, "middle", 500);
    }
  });

  // The diagonal, shown once everything is coloured
  const diagonalOpacity = clamp01((t23 - 0.9) / 0.1) * 0.55;
  if (diagonalOpacity > 0.001) {
    const pieces = 44;
    for (let k = 0; k < pieces; k += 2) {
      line([x0 + SIDE * k / pieces, y0 + SIDE * k / pieces], [x0 + SIDE * (k + 1) / pieces, y0 + SIDE * (k + 1) / pieces], "#333", 1.4, diagonalOpacity);
    }
  }

  // Marks at the split points
  if (splitOpacity > 0.001) {
    for (let i = 1; i < n; i++) {
      line([x0 + pos[i], y0 - 6], [x0 + pos[i], y0 + 6], AB_STROKE, 2.5, splitOpacity);
      line([x0 - 6, y0 + pos[i]], [x0 + 6, y0 + pos[i]], AB_STROKE, 2.5, splitOpacity);
    }
  }

  // (a+b+…)² label inside the square, only in stage 0
  const insideOpacity = (inS0 ? 1 - subT : 0) * introLabel;
  if (insideOpacity > 0.001) {
    text([x0 + SIDE / 2, y0 + SIDE / 2 + 16], `(${sumLabel(n, "+")})²`, n <= 3 ? 52 : 44, A_TEXT, insideOpacity, "middle", 500);
  }

  // L-shaped border added by the last term
  if (flash > 0.001 && n > 2) {
    const p = pos[n - 1];
    const pts = [[x0 + p, y0], [x0 + SIDE, y0], [x0 + SIDE, y0 + SIDE], [x0, y0 + SIDE], [x0, y0 + p], [x0 + p, y0 + p]];
    poly(pts, "none", FLASH, 4, flash);
  }

  // Dimension lines
  const dimH = (x1, x2, offset, label, op) => {
    if (op <= 0.001) return;
    const y = y0 - offset;
    line([x1, y], [x2, y], DIM, 1.2, op);
    line([x1, y - 5], [x1, y + 5], DIM, 1.2, op);
    line([x2, y - 5], [x2, y + 5], DIM, 1.2, op);
    text([(x1 + x2) / 2, y - 8], label, 20, DIM, op, "middle", 400);
  };
  const dimV = (y1, y2, offset, label, op) => {
    if (op <= 0.001) return;
    const x = x0 - offset;
    line([x, y1], [x, y2], DIM, 1.2, op);
    line([x - 5, y1], [x + 5, y1], DIM, 1.2, op);
    line([x - 5, y2], [x + 5, y2], DIM, 1.2, op);
    text([x - 8, (y1 + y2) / 2 + 6], label, 20, DIM, op, "end", 400);
  };
  // The combined label is written once, above the square. The left line keeps only its length.
  dimH(x0, x0 + SIDE, combinedOffset, sumLabel(n, " + "), introDims);
  dimV(y0, y0 + SIDE, combinedOffset, "", introDims);
  for (let i = 0; i < n; i++) {
    dimH(x0 + pos[i], x0 + pos[i + 1], 32, LETTERS[i], splitOpacity);
    dimV(y0 + pos[i], y0 + pos[i + 1], 32, LETTERS[i], splitOpacity);
  }

  return out;
}

export default function SquareOfMultinomial({ explanations = null }) {
  const [stage, setStage] = useState(0);
  const [subT, setSubT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [n, setN] = useState(4);
  const [termsText, setTermsText] = useState("4");
  const [termsError, setTermsError] = useState("");
  const [foldT, setFoldT] = useState(0);
  const [folded, setFolded] = useState(false);
  const [flash, setFlash] = useState(0);
  const foldRafRef = useRef(null);
  const flashRafRef = useRef(null);

  const stageRef = useRef(stage);
  const subTRef = useRef(subT);
  const playingRef = useRef(false);
  const speedRef = useRef(1);
  const animRef = useRef(null);
  const timerRef = useRef(null);

  // Intro animation: empty scene → outline → label → dims
  const [introT, setIntroT] = useState(0);
  const introRafRef = useRef(null);
  const playIntro = () => {
    if (introRafRef.current) cancelAnimationFrame(introRafRef.current);
    setIntroT(0);
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setIntroT(p);
      if (p < 1) introRafRef.current = requestAnimationFrame(tick);
      else introRafRef.current = null;
    };
    introRafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => { stageRef.current = stage; }, [stage]);
  useEffect(() => { subTRef.current = subT; }, [subT]);
  useEffect(() => { playingRef.current = playing; }, [playing]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  // Colors shared with the other identity visualizers
  const BG = "#fafaf7";
  const BTN_PRIMARY = "#2c5d99";
  const BTN_SECONDARY = "#6b7a8f";
  const BTN_NEUTRAL = "#888";

  // Stage 0 → 1 : mark both sides into the same n segments
  // Stage 1 → 2 : draw the grid
  // Stage 2 → 3 : colour the diagonal squares, then each pair of twins
  const baseDuration = (fromStage) => {
    switch (fromStage) {
      case 0: return 1200;
      case 1: return 1200;
      case 2: return 4600;
      default: return 0;
    }
  };
  const transitionDuration = (fromStage) => baseDuration(fromStage) * speedRef.current;
  const restDwell = () => 700 * speedRef.current;

  // Fold: flips the cells above the diagonal onto their twins (available after Step 4).
  const animateFold = (to) => {
    if (foldRafRef.current) cancelAnimationFrame(foldRafRef.current);
    const from = to === 1 ? 0 : 1;
    const start = performance.now();
    const dur = 1500 * speedRef.current;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = p < 0.5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2)/2;
      setFoldT(from + (to - from) * eased);
      if (p < 1) foldRafRef.current = requestAnimationFrame(tick);
      else foldRafRef.current = null;
    };
    foldRafRef.current = requestAnimationFrame(tick);
  };
  const unfoldNow = () => {
    if (foldRafRef.current) cancelAnimationFrame(foldRafRef.current);
    foldRafRef.current = null;
    setFoldT(0);
    setFolded(false);
  };
  const onFold = () => {
    const next = !folded;
    setFolded(next);
    animateFold(next ? 1 : 0);
  };
  // Flash: outlines the L-shaped border that a newly added term brings.
  const playFlash = () => {
    if (flashRafRef.current) cancelAnimationFrame(flashRafRef.current);
    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / 1000;
      const value = t < 1 ? 1 : Math.max(0, 1 - (t - 1) / 0.6);
      setFlash(value);
      if (value > 0) flashRafRef.current = requestAnimationFrame(tick);
      else flashRafRef.current = null;
    };
    flashRafRef.current = requestAnimationFrame(tick);
  };
  const onTermsChange = (value) => {
    setTermsText(String(value));
    setTermsError("");
    if (value === n) return;
    unfoldNow();
    if (value > n) playFlash();
    setN(value);
  };
  const onTermsInput = (raw) => {
    setTermsText(raw);
    const value = Number(raw);
    if (raw.trim() === "" || !Number.isInteger(value) || value < MIN_TERMS || value > MAX_TERMS) {
      setTermsError(`Enter a whole number from ${MIN_TERMS} to ${MAX_TERMS}.`);
      return;
    }
    setTermsError("");
    if (value === n) return;
    unfoldNow();
    if (value > n) playFlash();
    setN(value);
  };

  const stopAll = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);
    animRef.current = null;
    timerRef.current = null;
  };

  const animateInCurrentTransition = (targetSubT, onDone) => {
    stopAll();
    const from = subTRef.current;
    const to = targetSubT;
    if (Math.abs(to - from) < 0.001) { onDone && onDone(); return; }
    const fromStage = stageRef.current;
    if (fromStage >= 3) { onDone && onDone(); return; }
    const fullDur = transitionDuration(fromStage);
    if (fullDur === 0) {
      setSubT(to); subTRef.current = to;
      onDone && onDone();
      return;
    }
    const duration = Math.max(80, fullDur * Math.abs(to - from));
    const startTime = performance.now();
    const startVal = from;
    const stepFn = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = p < 0.5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2)/2;
      const cur = startVal + (to - startVal) * eased;
      setSubT(cur); subTRef.current = cur;
      if (p < 1) animRef.current = requestAnimationFrame(stepFn);
      else { animRef.current = null; onDone && onDone(); }
    };
    animRef.current = requestAnimationFrame(stepFn);
  };

  const stepForwardOnce = (onDone) => {
    const curStage = stageRef.current;
    const curSub = subTRef.current;
    if (curStage >= 3) { onDone && onDone(false); return; }
    if (curSub >= 0.999) {
      setSubT(0); subTRef.current = 0;
      setStage(curStage + 1); stageRef.current = curStage + 1;
      requestAnimationFrame(() => stepForwardOnce(onDone));
      return;
    }
    animateInCurrentTransition(1, () => {
      const ns = stageRef.current + 1;
      setStage(ns); stageRef.current = ns;
      setSubT(0); subTRef.current = 0;
      onDone && onDone(true);
    });
  };

  const stepBackwardOnce = (onDone) => {
    const curStage = stageRef.current;
    const curSub = subTRef.current;
    if (curStage <= 0 && curSub <= 0.001) { onDone && onDone(false); return; }
    if (curSub <= 0.001) {
      const ps = curStage - 1;
      setStage(ps); stageRef.current = ps;
      setSubT(1); subTRef.current = 1;
      requestAnimationFrame(() => stepBackwardOnce(onDone));
      return;
    }
    animateInCurrentTransition(0, () => onDone && onDone(true));
  };

  const playLoop = () => {
    if (!playingRef.current) return;
    const curStage = stageRef.current;
    const curSub = subTRef.current;
    if (curStage >= 3 && curSub >= 0.999) { setPlaying(false); playingRef.current = false; return; }
    if (curSub < 0.999) {
      animateInCurrentTransition(1, () => {
        if (!playingRef.current) return;
        const ns = stageRef.current + 1;
        if (ns > 3) { setPlaying(false); playingRef.current = false; return; }
        setStage(ns); stageRef.current = ns;
        setSubT(0); subTRef.current = 0;
        if (ns >= 3) { setPlaying(false); playingRef.current = false; return; }
        timerRef.current = setTimeout(() => {
          if (playingRef.current) playLoop();
        }, restDwell());
      });
    } else {
      const ns = stageRef.current + 1;
      if (ns > 3) { setPlaying(false); playingRef.current = false; return; }
      setStage(ns); stageRef.current = ns;
      setSubT(0); subTRef.current = 0;
      timerRef.current = setTimeout(() => {
        if (playingRef.current) playLoop();
      }, restDwell());
    }
  };

  const onPlay = () => {
    if (stageRef.current >= 3) {
      // already at the end → restart from Step 1
      stopAll();
      setStage(0); stageRef.current = 0;
      setSubT(0); subTRef.current = 0;
      unfoldNow();
    }
    setPlaying(true); playingRef.current = true;
    playLoop();
  };
  const onPause = () => {
    stopAll();
    setPlaying(false); playingRef.current = false;
  };
  const onStepForward = () => {
    stopAll();
    setPlaying(false); playingRef.current = false;
    stepForwardOnce(() => {});
  };
  const onStepBack = () => {
    stopAll();
    setPlaying(false); playingRef.current = false;
    unfoldNow();
    stepBackwardOnce(() => {});
  };
  const onReset = () => {
    stopAll();
    setStage(0); stageRef.current = 0;
    setSubT(0); subTRef.current = 0;
    setPlaying(false); playingRef.current = false;
    unfoldNow();
    playIntro();
  };

  useEffect(() => {
    playIntro();
    return () => {
      stopAll();
      if (introRafRef.current) cancelAnimationFrame(introRafRef.current);
      if (foldRafRef.current) cancelAnimationFrame(foldRafRef.current);
      if (flashRafRef.current) cancelAnimationFrame(flashRafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const atStart = stage === 0 && subT < 0.001;
  const atEndOfAll = stage === 3 && subT < 0.001;
  const sorted = stage === 3;

  const scene = buildMultinomialScene({ stage, subT, introT, n, foldT: sorted ? foldT : 0, flash });
  const round = (n) => Math.round(n * 10) / 10;

  const renderScene = () => (
    <g>
      {scene.map((item, index) => {
        if (item.kind === "poly") {
          return (
            <polygon key={index}
              points={item.pts.map((p) => `${round(p[0])},${round(p[1])}`).join(" ")}
              fill={item.fill} stroke={item.stroke} strokeWidth={item.sw}
              strokeLinejoin="round" opacity={item.op}>
              {item.title ? <title>{item.title}</title> : null}
            </polygon>
          );
        }
        if (item.kind === "line") {
          return (
            <line key={index}
              x1={round(item.p[0])} y1={round(item.p[1])} x2={round(item.q[0])} y2={round(item.q[1])}
              stroke={item.stroke} strokeWidth={item.sw} opacity={item.op}/>
          );
        }
        return (
          <text key={index} x={round(item.p[0])} y={round(item.p[1])} textAnchor={item.anchor}
            fill={item.fill} fontSize={round(item.size)} fontWeight={item.weight} fontStyle="italic"
            fontFamily="Georgia, serif" opacity={item.op}>
            {item.t}
          </text>
        );
      })}
    </g>
  );

  const stepNumber = stage === 0 ? 1 : stage === 1 ? 2 : stage === 2 ? 3 : 4;
  const names = LETTERS.slice(0, n);
  const pairs = pairList(n);
  // Long lists are shortened to "first, second, …, last" so the text stays readable.
  const shortList = (items, sep) => (items.length > 6
    ? `${items[0]}${sep}${items[1]}${sep}…${sep}${items[items.length - 1]}`
    : items.join(sep));
  const sumText = shortList(names, " + ");
  const squareNames = names.map((x) => `${x}²`);
  const productNames = pairs.map((p) => `2${LETTERS[p[0]]}${LETTERS[p[1]]}`);
  const titles = {
    1: <>
      We have a square whose side is a sum of {n} terms, <i>{sumText}</i>, so its area is exactly (<i>{sumText}</i>)².
      That&apos;s the quantity we want to understand — our whole goal is to rewrite this area
      as a sum of simpler pieces. It is shown with {n} terms, but the number can be anything:
      use the buttons above the picture to change it.
    </>,
    2: <>
      Mark the top side and the left side into the same {n} segments, in the same order.
      The side length is unchanged — it is still <i>{sumText}</i> — but now we&apos;ve labelled
      where every split happens.
    </>,
    3: <>
      Cut through every mark, down and across. The cuts make a grid of {n} × {n} = {n * n} cells.
      We haven&apos;t added or removed any area — the total is still (<i>{sumText}</i>)² —
      we&apos;ve only re-organised it into cells we can measure one by one.
    </>,
    4: <>
      The {n} cells on the diagonal are squares: <i>{shortList(squareNames, ", ")}</i>.
      Every other cell has a twin on the other side of the diagonal with the same two sides,
      so each product of two different terms appears twice. That gives {pairs.length} doubled {pairs.length === 1 ? "product" : "products"}:
      {" "}<i>{shortList(productNames, ", ")}</i>.
      Press &quot;Fold the pairs&quot; to lay each cell on its twin.
    </>,
  };

  // Fixed widths: the controls must stay in place while the user steps through.
  const btnStyle = (bg, disabled, width) => ({
    background: bg, color: "white", border: "none",
    padding: "8px 0", fontSize: 14, fontFamily: "inherit", borderRadius: 4,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1, width: width, flex: "0 0 auto",
  });

  let squaresSum = 0, productsSum = 0, sideSum = 0;
  for (let i = 0; i < n; i++) { squaresSum += LENGTHS[i] * LENGTHS[i]; sideSum += LENGTHS[i]; }
  pairs.forEach((p) => { productsSum += LENGTHS[p[0]] * LENGTHS[p[1]]; });
  const formula = n > 6
    ? `(${sumText})² = ${shortList(squareNames, " + ")} + 2(${shortList(pairs.map((p) => LETTERS[p[0]] + LETTERS[p[1]]), " + ")})`
    : `(${sumText})² = ${squareNames.join(" + ")} + ${productNames.join(" + ")}`;

  return (
    <div style={{
      background: BG, color: "#222",
      fontFamily: "Georgia, 'Times New Roman', serif",
      padding: 20, minHeight: "100vh", boxSizing: "border-box",
    }}>
      <div style={{maxWidth: 1320, margin: "0 auto"}}>
        <div style={{display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap"}}>

          {/* LEFT: scene + controls (kept together so step panel growth doesn't push controls) */}
          <div style={{flex: "1 1 560px", minWidth: 320}}>
            {/* Number of terms: a discrete choice, so buttons instead of a slider */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px 14px", flexWrap: "wrap",
              padding: "10px 14px", marginBottom: 10,
              background: "#eaf1fb", border: "1px solid #c5d6ee", borderRadius: 8,
              fontFamily: "system-ui, sans-serif",
            }}>
              <span id="terms-label" style={{fontSize: 16, fontWeight: 600, color: "#143a66"}}>Number of terms</span>
              <div role="group" aria-labelledby="terms-label" style={{display: "flex", gap: 6}}>
                {TERM_CHOICES.map((value) => {
                  const active = value === n;
                  return (
                    <button key={value} type="button" aria-pressed={active}
                      title={`${value} terms`}
                      onClick={() => onTermsChange(value)}
                      style={{
                        width: 46, height: 40, flex: "0 0 auto", padding: 0,
                        fontSize: 18, fontWeight: 600, fontFamily: "inherit",
                        background: active ? BTN_PRIMARY : "white",
                        color: active ? "white" : "#143a66",
                        border: `2px solid ${BTN_PRIMARY}`, borderRadius: 6, cursor: "pointer",
                      }}>
                      {value}
                    </button>
                  );
                })}
              </div>
              <label style={{display: "flex", alignItems: "center", gap: 6, fontSize: 14, color: "#143a66"}}>
                or type {MIN_TERMS}–{MAX_TERMS}
                <input type="number" inputMode="numeric" min={MIN_TERMS} max={MAX_TERMS} step={1}
                  value={termsText} aria-describedby="terms-error"
                  onChange={(e) => onTermsInput(e.target.value)}
                  style={{
                    width: 64, height: 40, boxSizing: "border-box", textAlign: "center",
                    fontSize: 18, fontWeight: 600, fontFamily: "inherit", color: "#143a66",
                    border: `2px solid ${termsError ? "#c24545" : BTN_PRIMARY}`, borderRadius: 6, background: "white",
                  }}/>
              </label>
              <div id="terms-error" aria-live="polite"
                style={{flex: "1 1 100%", textAlign: "center", fontSize: 14, height: 20, lineHeight: "20px", color: termsError ? "#a32d2d" : "#3a4a5e"}}>
                {termsError || `Shown with ${n}. The rule is the same for any number of terms; the picture draws up to ${MAX_TERMS}.`}
              </div>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{display: "block", background: BG}}>
              {renderScene()}
            </svg>

            <div style={{display: "flex", gap: 8, justifyContent: "center", marginTop: 16, flexWrap: "wrap", alignItems: "center"}}>
              <button onClick={onStepBack} title="Step back"
                style={btnStyle(BTN_SECONDARY, atStart, 92)} disabled={atStart}>
                ◀◀ Back
              </button>
              {playing ? (
                <button onClick={onPause} title="Pause" style={btnStyle(BTN_PRIMARY, false, 92)}>
                  ⏸ Pause
                </button>
              ) : (
                <button onClick={onPlay} title="Play" style={btnStyle(BTN_PRIMARY, false, 92)}>
                  ▶ Play
                </button>
              )}
              <button onClick={onStepForward} title="Step forward"
                style={btnStyle(BTN_SECONDARY, atEndOfAll, 112)} disabled={atEndOfAll}>
                Forward ▶▶
              </button>
              <button onClick={onReset} title="Reset"
                style={btnStyle(BTN_NEUTRAL, atStart, 92)} disabled={atStart}>
                ↺ Reset
              </button>

              <div style={{display: "flex", alignItems: "center", gap: 6, marginLeft: 10}}>
                <span style={{fontSize: 13, color: "#666"}}>Speed</span>
                <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}
                  style={{
                    fontFamily: "inherit", fontSize: 14, padding: "6px 8px",
                    border: "1px solid #bbb", borderRadius: 4, background: "white", color: "#222",
                  }}>
                  <option value={2}>0.5×</option>
                  <option value={1.33}>0.75×</option>
                  <option value={1}>1×</option>
                  <option value={0.66}>1.5×</option>
                  <option value={0.5}>2×</option>
                </select>
              </div>
            </div>

            {/* Fold button */}
            <div style={{display: "flex", justifyContent: "center", marginTop: 16}}>
              <button type="button" onClick={onFold} disabled={!sorted} aria-pressed={folded}
                title="Lay each cell above the diagonal on its twin below it"
                style={{
                  width: 150, flex: "0 0 auto", padding: "8px 0", fontSize: 14, fontFamily: "inherit",
                  background: "white", color: "#143a66", border: "2px solid #2c5d99", borderRadius: 4,
                  cursor: sorted ? "pointer" : "not-allowed", opacity: sorted ? 1 : 0.4,
                }}>
                {folded ? "Unfold the pairs" : "Fold the pairs"}
              </button>
            </div>

            {/* Formula, count and numeric check. Fixed heights keep the layout still. */}
            <div style={{textAlign: "center", marginTop: 14, fontSize: n === 6 ? 15 : 17, fontStyle: "italic", color: "#143a66", height: 52, lineHeight: "26px", overflow: "hidden"}}>
              {formula}
            </div>
            <div style={{textAlign: "center", fontSize: 14, color: "#555", height: 22, lineHeight: "22px", fontFamily: "system-ui, sans-serif"}}>
              {n} squares + {pairs.length} {pairs.length === 1 ? "pair" : "pairs"} × 2 = {n * n} cells
              {"  ·  "}
              ({LENGTHS.slice(0, n).join(" + ")})² = {squaresSum} + 2 × {productsSum} = {sideSum * sideSum}
            </div>
          </div>

          {/* RIGHT: explanation stack */}
          <aside style={{
            flex: "1 1 460px", minWidth: 360, maxWidth: 560,
            paddingTop: 8,
          }}>
            <div style={{
              fontSize: 14, color: "#888", textTransform: "uppercase",
              letterSpacing: 1.2, marginBottom: 14, fontFamily: "system-ui, sans-serif",
            }}>
              Steps
            </div>
            <ol style={{listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 16}}>
              {[1, 2, 3, 4].map((n) => {
                const reached = stepNumber >= n;
                const isCurrent = stepNumber === n;
                if (!reached) return null;
                return (
                  <li key={n}
                    style={{
                      padding: "18px 22px",
                      borderRadius: 8,
                      background: isCurrent ? "#eaf1fb" : "#f1f1ee",
                      borderLeft: `5px solid ${isCurrent ? BTN_PRIMARY : "#cdcdc8"}`,
                      color: isCurrent ? "#143a66" : "#888",
                      filter: isCurrent ? "none" : "blur(0.5px)",
                      opacity: isCurrent ? 1 : 0.55,
                      transition: "all 0.4s ease",
                    }}>
                    <div style={{
                      fontSize: 13, letterSpacing: 0.6, marginBottom: 6,
                      fontFamily: "system-ui, sans-serif", fontWeight: 600,
                      color: isCurrent ? BTN_PRIMARY : "#999",
                    }}>
                      Step {n}
                    </div>
                    <div style={{fontSize: 19, lineHeight: 1.5}}>
                      {titles[n]}
                    </div>
                  </li>
                );
              })}
            </ol>
            {explanations && explanations[`step-${stepNumber}`] && (
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #ddd",
                            fontSize: 15, lineHeight: 1.55, color: "#444",
                            fontFamily: "system-ui, sans-serif" }}>
                {processContent(explanations[`step-${stepNumber}`])}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
