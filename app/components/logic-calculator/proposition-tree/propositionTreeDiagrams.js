// Static SVG diagrams for the Logic Syntax Tree Builder page sections (Line 1).
// Each diagram freezes PropositionTreeBuilder on one formula. The tree boxes
// and branch lines use the positions the live tool gave for that formula
// (measured in the browser on 2026-12-30, tree column 509px wide), with the
// tool's own styling: operator nodes #dbeafe / #93c5fd / #1e40af, variable
// nodes #dcfce7 / #86efac / #166534, 13px monospace labels, grey 1px branch
// lines, on the #f8fafc tree panel. Under the tree comes the truth table as
// the tool draws it: header #f3f4f6, striped rows, T in blue, F in red, and
// the classification badge beside the heading.
// Consumed by getStaticProps of the page via demoUnitFrame.

const W = 509;
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";
const SANS = "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";

const NODE = {
  op: { fill: '#dbeafe', stroke: '#93c5fd', text: '#1e40af' },
  var: { fill: '#dcfce7', stroke: '#86efac', text: '#166534' },
};
const BADGE = {
  Tautology: { fill: '#dcfce7', text: '#166534', w: 78 },
  Contradiction: { fill: '#fee2e2', text: '#b91c1c', w: 100 },
  Contingent: { fill: '#dbeafe', text: '#1e40af', w: 84 },
};

// [label, kind, x, y, width, height] and [x, y, height], as measured.
const STATES = {
  contingent: {
    treeH: 316,
    nodes: [
      ['((P → Q) ∧ (¬P ∨ Q))', 'op', 166, 16, 178, 41],
      ['(P → Q)', 'op', 113, 97, 83, 41],
      ['P', 'var', 75, 178, 60, 41],
      ['Q', 'var', 175, 178, 60, 41],
      ['(¬P ∨ Q)', 'op', 309, 97, 91, 41],
      ['¬P', 'op', 275, 179, 60, 41],
      ['P', 'var', 275, 259, 60, 41],
      ['Q', 'var', 375, 179, 60, 41],
    ],
    lines: [[154, 73, 24], [104, 154, 24], [204, 154, 24], [354, 73, 24], [304, 155, 24], [304, 235, 24], [404, 155, 24]],
    rows: [['P', 'Q', '(P → Q) ∧ (¬P ∨ Q)'], ['F', 'F', 'T'], ['T', 'F', 'F'], ['F', 'T', 'T'], ['T', 'T', 'T']],
    badge: 'Contingent',
  },
  tautology: {
    treeH: 235,
    nodes: [['(P ∨ ¬P)', 'op', 209, 16, 91, 41], ['P', 'var', 175, 97, 60, 41], ['¬P', 'op', 275, 97, 60, 41], ['P', 'var', 275, 178, 60, 41]],
    lines: [[204, 73, 24], [304, 73, 24], [304, 154, 24]],
    rows: [['P', 'P ∨ ¬P'], ['F', 'T'], ['T', 'T']],
    badge: 'Tautology',
  },
  contradiction: {
    treeH: 235,
    nodes: [['(P ∧ ¬P)', 'op', 209, 16, 91, 41], ['P', 'var', 175, 97, 60, 41], ['¬P', 'op', 275, 97, 60, 41], ['P', 'var', 275, 178, 60, 41]],
    lines: [[204, 73, 24], [304, 73, 24], [304, 154, 24]],
    rows: [['P', 'P ∧ ¬P'], ['F', 'F'], ['T', 'F']],
    badge: 'Contradiction',
  },
};

function tree(state) {
  let out = `<rect x="0.5" y="0.5" width="${W - 1}" height="${state.treeH - 1}" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>`;
  state.lines.forEach(([x, y, h]) => {
    out += `<line x1="${x + 0.5}" y1="${y}" x2="${x + 0.5}" y2="${y + h}" stroke="#94a3b8" stroke-width="1"/>`;
  });
  state.nodes.forEach(([label, kind, x, y, w, h]) => {
    const c = NODE[kind];
    out += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="4" fill="${c.fill}" stroke="${c.stroke}"/>`;
    out += `<text x="${x + w / 2}" y="${y + h / 2 + 4.5}" font-size="13" font-weight="500" text-anchor="middle" fill="${c.text}" font-family="${MONO}">${label}</text>`;
  });
  return out;
}

function table(state, top) {
  const rows = state.rows;
  const nVars = rows[0].length - 1;
  const varW = 72;
  const lastW = W - nVars * varW;
  const rowH = 38;
  const b = BADGE[state.badge];
  let out = `<text x="0" y="${top + 16}" font-size="17" font-weight="700" fill="#111827" font-family="${SANS}">Truth Table</text>`;
  out += `<rect x="112" y="${top}" width="${b.w}" height="23" rx="4" fill="${b.fill}"/>`;
  out += `<text x="${112 + b.w / 2}" y="${top + 16}" font-size="12.5" font-weight="500" text-anchor="middle" fill="${b.text}" font-family="${SANS}">${state.badge}</text>`;
  const y0 = top + 36;
  rows.forEach((row, r) => {
    const y = y0 + r * rowH;
    const fill = r === 0 ? '#f3f4f6' : r % 2 === 0 ? '#f8fafc' : '#ffffff';
    row.forEach((cell, c) => {
      const x = c < nVars ? c * varW : nVars * varW;
      const w = c < nVars ? varW : lastW;
      out += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${rowH - 1}" fill="${fill}" stroke="#d1d5db"/>`;
      const color = r === 0 ? '#111827' : cell === 'T' ? '#2563eb' : '#dc2626';
      out += `<text x="${x + w / 2}" y="${y + rowH / 2 + 5}" font-size="14" font-weight="${r === 0 ? 600 : 500}" text-anchor="middle" fill="${color}" font-family="${SANS}">${cell}</text>`;
    });
  });
  return { out, height: 36 + rows.length * rowH };
}

function diagram(key) {
  const state = STATES[key];
  const M = 14;
  const head = 26;
  const t = table(state, head + state.treeH + 22);
  const H = head + state.treeH + 22 + t.height;
  const vbW = W + 2 * M;
  const vbH = H + 2 * M;
  const scale = 0.82;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(vbW * scale)}" height="${Math.round(vbH * scale)}" viewBox="${-M} ${-M} ${vbW} ${vbH}" style="display:block" role="img" aria-label="Syntax tree and truth table of ${state.rows[0][state.rows[0].length - 1]}, frozen: ${state.badge}">` +
    `<rect x="${-M}" y="${-M}" width="${vbW}" height="${vbH}" rx="8" fill="#ffffff"/>` +
    `<text x="0" y="16" font-size="17" font-weight="700" fill="#111827" font-family="${SANS}">Syntax Tree</text>` +
    `<g transform="translate(0 ${head})">${tree(state)}</g>` +
    t.out +
    `</svg>`
  );
}

const propositionTreeDiagrams = {
  contingent: diagram('contingent'),
  tautology: diagram('tautology'),
  contradiction: diagram('contradiction'),
};

export default propositionTreeDiagrams;
