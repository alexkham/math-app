// MatrixGrid.jsx
// The rows-and-columns pattern for pictures of matrices: a matrix is drawn as a grid of cells with its real shape.
// SVG building blocks. Use them inside an <svg> of a picture component (see ../ProductRoutes.jsx).
//
//   <MatrixGrid cx cy rows cols color={MATRIX_COLORS.blue} mark="row" />
//   <MatrixName x y>A<Transposed /></MatrixName>
//
// Rules of the pattern:
//   - one cell is CELL × CELL units; a matrix with r rows and c columns is c·CELL wide and r·CELL tall;
//   - a matrix keeps its color through the whole picture (A blue, B amber, C violet, a product gray,
//     a final result green);
//   - `mark` darkens one row ('row') or one column ('col'), the first unless `index` says otherwise, so a
//     transposed matrix reads as the same box turned on its side; 'all' darkens the whole box;
//   - the name sits over the grid with a white outline; the size ("m × n") goes under the box, in the picture.

import React from 'react';

export const CELL = 22; // one cell, in SVG units

export const MATRIX_COLORS = {
  blue: { fill: '#DBEAFE', dark: '#93C5FD', stroke: '#2563EB' },
  amber: { fill: '#FEF3C7', dark: '#FCD34D', stroke: '#D97706' },
  gray: { fill: '#E2E8F0', dark: '#CBD5E1', stroke: '#475569' },
  green: { fill: '#DCFCE7', dark: '#86EFAC', stroke: '#16A34A' },
  violet: { fill: '#EDE9FE', dark: '#C4B5FD', stroke: '#7C3AED' },
};

export const PICTURE_INK = '#1f2937';
export const PICTURE_MUTED = '#64748b';
export const PICTURE_SERIF = '"Times New Roman", Times, serif';

// A matrix as a grid of cells. cx, cy: centre of the box.
// mark: 'row' | 'col' (one dark row or column, number `index`, counted from 0) | 'all' (the whole box dark)
//       | 'diag' (the main diagonal dark) | undefined. A list of modes marks several things: ['diag', 'row'].
// cells: [[row, col], …] single cells drawn stronger than a mark (a pivot, one diagonal entry).
export const MatrixGrid = ({ cx, cy, rows, cols, color = MATRIX_COLORS.blue, mark, index = 0, cells = [], strokeWidth = 1.5 }) => {
  const w = cols * CELL;
  const h = rows * CELL;
  const x = cx - w / 2;
  const y = cy - h / 2;
  const marks = [].concat(mark || []); // one mode or a list of modes
  const has = (mode) => marks.includes(mode);
  const lines = [];
  for (let r = 1; r < rows; r += 1) lines.push(<line key={`r${r}`} x1={x} y1={y + r * CELL} x2={x + w} y2={y + r * CELL} stroke={color.stroke} strokeWidth=".6" opacity=".55" />);
  for (let c = 1; c < cols; c += 1) lines.push(<line key={`c${c}`} x1={x + c * CELL} y1={y} x2={x + c * CELL} y2={y + h} stroke={color.stroke} strokeWidth=".6" opacity=".55" />);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={color.fill} />
      {has('row') && <rect x={x} y={y + index * CELL} width={w} height={CELL} rx="3" fill={color.dark} />}
      {has('col') && <rect x={x + index * CELL} y={y} width={CELL} height={h} rx="3" fill={color.dark} />}
      {has('all') && <rect x={x} y={y} width={w} height={h} rx="3" fill={color.dark} />}
      {has('diag') && Array.from({ length: Math.min(rows, cols) }, (_, k) => (
        <rect key={`d${k}`} x={x + k * CELL} y={y + k * CELL} width={CELL} height={CELL} rx="3" fill={color.dark} />
      ))}
      {cells.map(([r, c]) => (
        <rect key={`cell${r}-${c}`} x={x + c * CELL} y={y + r * CELL} width={CELL} height={CELL} rx="3" fill={color.stroke} opacity=".6" />
      ))}
      {lines}
      <rect x={x} y={y} width={w} height={h} rx="3" fill="none" stroke={color.stroke} strokeWidth={strokeWidth} />
    </g>
  );
};

// A matrix name. Over a grid it has a white outline (halo) so the cell lines do not cut through it.
export const MatrixName = ({ x, y, children, size = 18, anchor = 'middle', halo = true }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={PICTURE_SERIF} fontStyle="italic" fontSize={size} fill={PICTURE_INK}
    {...(halo ? { stroke: '#fff', strokeWidth: 4, strokeLinejoin: 'round', paintOrder: 'stroke' } : {})}>
    {children}
  </text>
);

// The raised T of a transpose, inside a <MatrixName>.
export const Transposed = ({ size = 12 }) => <tspan fontSize={size} dy="-7">T</tspan>;
