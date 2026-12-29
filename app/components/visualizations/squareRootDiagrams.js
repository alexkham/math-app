// Static SVG diagrams for the Square Root Visualizer page sections (Line 1).
// Each diagram freezes SquareRootVisualizer at one number, replicating the
// component's rendering: a 10 x 10 grid of 40px cells (border #e2e8f0) shaded
// by the same ten blue steps as getCellProperties, the perfect squares
// printed on the diagonal, axis labels 0..10 on the grid lines, and the red
// frame (3px rgba(239,68,68,0.8) border, 0.1 fill) whose side is
// sqrt(n) * 40 + 1 px, with its two measure tooltips showing the root to two
// decimals. The readout line above the grid matches the tool's
// "√n = root" display (three decimals).
// Consumed by getStaticProps of the page via demoUnitFrame.

const CELL = 40;
const N = 10;
const GRID = CELL * N;

// viewBox: room for the left tooltip and labels, the top labels and tooltip,
// and the right overhang of the top tooltip at n = 100.
const VX = -66;
const VY = -86;
const VW = 66 + GRID + 30;
const VH = 86 + GRID + 12;

const RED = 'rgb(239,68,68)';
const SERIF = "Georgia, 'Times New Roman', serif";

// Same shading rule as getCellProperties in the component (1-based row/col).
const SHADES = [
  'rgb(0,0,255)', 'rgb(40,40,255)', 'rgb(80,80,255)', 'rgb(120,120,255)', 'rgb(160,160,255)',
  'rgb(180,180,255)', 'rgb(200,200,255)', 'rgb(220,220,255)', 'rgb(235,235,255)', 'rgb(245,245,255)',
];
const cellColor = (row, col) => SHADES[Math.max(row, col) - 1];

const fmtNumber = (n) => String(n);

function gridBase() {
  let out = '';
  for (let r = 1; r <= N; r++) {
    for (let c = 1; c <= N; c++) {
      const x = (c - 1) * CELL;
      const y = (r - 1) * CELL;
      out += `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" fill="${cellColor(r, c)}" stroke="#e2e8f0" stroke-width="1"/>`;
      if (r === c) {
        out += `<text x="${x + CELL / 2}" y="${y + CELL / 2 + 5}" font-size="15" text-anchor="middle" fill="#111827" font-family="${SERIF}">${r * r}</text>`;
      }
    }
  }
  // axis labels sit on the grid lines, as in the tool
  out += `<text x="-24" y="-34" font-size="14" text-anchor="middle" fill="#333" font-family="${SERIF}">0</text>`;
  for (let k = 1; k <= N; k++) {
    out += `<text x="${k * CELL - 4}" y="-34" font-size="14" text-anchor="middle" fill="#333" font-family="${SERIF}">${k}</text>`;
    out += `<text x="-30" y="${k * CELL + 8}" font-size="14" text-anchor="end" fill="#333" font-family="${SERIF}">${k}</text>`;
  }
  return out;
}

function tooltip(cx, cy, label) {
  const w = label.length * 6.6 + 10;
  const h = 20;
  return (
    `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="4" fill="#ffffff" stroke="${RED}" stroke-opacity="0.8" stroke-width="1"/>` +
    `<text x="${cx.toFixed(1)}" y="${(cy + 4).toFixed(1)}" font-size="12" text-anchor="middle" fill="#333" font-family="${SERIF}">${label}</text>`
  );
}

function frame(n) {
  const root = Math.sqrt(n);
  const side = root * CELL + 1;
  const label = root.toFixed(2);
  const w = label.length * 6.6 + 10;
  let out = '';
  if (side > 3) {
    out += `<rect x="1.5" y="1.5" width="${(side - 3).toFixed(2)}" height="${(side - 3).toFixed(2)}" fill="${RED}" fill-opacity="0.1" stroke="${RED}" stroke-opacity="0.8" stroke-width="3"/>`;
  } else {
    out += `<rect x="0" y="0" width="${side.toFixed(2)}" height="${side.toFixed(2)}" fill="${RED}" fill-opacity="0.8"/>`;
  }
  // left tooltip: right edge 5px left of the frame, centred on its bottom edge
  out += tooltip(-5 - w / 2, side, label);
  // top tooltip: centred on the frame's right edge, 5px above its top
  out += tooltip(side, -5 - 10, label);
  return out;
}

function diagram(n) {
  const root = Math.sqrt(n);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(VW * 0.8)}" height="${Math.round(VH * 0.8)}" viewBox="${VX} ${VY} ${VW} ${VH}" style="display:block" role="img" aria-label="Square root visualizer frozen at ${fmtNumber(n)}: the red frame has side ${root.toFixed(2)}">` +
    `<rect x="${VX}" y="${VY}" width="${VW}" height="${VH}" rx="8" fill="#ffffff"/>` +
    `<text x="${GRID}" y="-64" font-size="16" text-anchor="end" fill="#111827" font-family="${SERIF}">&#8730;${fmtNumber(n)} = ${root.toFixed(3)}</text>` +
    gridBase() +
    frame(n) +
    `</svg>`
  );
}

const squareRootDiagrams = {
  perfectSquare: diagram(9),
  betweenSquares: diagram(7),
  justPastASquare: diagram(50),
  decimalSquare: diagram(2.25),
  full: diagram(100),
  zero: diagram(0),
};

export default squareRootDiagrams;
