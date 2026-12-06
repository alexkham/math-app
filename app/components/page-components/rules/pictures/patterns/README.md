# Picture patterns

Shared building blocks for the pictures in rule tabs. A picture component in `../` is built from these, so all pictures look alike.

## Rows and columns (`MatrixGrid.jsx`)

A matrix is drawn as a grid of cells with its real shape.

- One cell is `CELL` × `CELL`. A matrix with `r` rows and `c` columns is `c` cells wide and `r` cells tall.
- A matrix keeps its color through the whole picture: `MATRIX_COLORS.blue` for A, `amber` for B, `violet` for C, `gray` for a product, `green` for the final result.
- `mark="row"` darkens one row, `mark="col"` one column (the first, or number `index`), `mark="all"` the whole box, `mark="diag"` the main diagonal. A list marks several: `mark={['diag', 'row']}`. `cells={[[1, 1]]}` draws single cells stronger. A transposed matrix then reads as the same box turned on its side.
- The name sits over the grid (`MatrixName`), the size ("m × n") goes under the box.
- Use small sizes (2 to 4), so the cells stay readable.

Exports: `MatrixGrid`, `MatrixName`, `Transposed`, `CELL`, `MATRIX_COLORS`, `PICTURE_INK`, `PICTURE_MUTED`, `PICTURE_SERIF`.

Used by: `../ProductRoutes.jsx`, `../TransposeTwice.jsx`, `../SumRoutes.jsx`, `../SumShape.jsx`, `../PowerGrouping.jsx`, `../ElementaryFactors.jsx`, `../SquareProduct.jsx`, `../PivotFreeColumns.jsx`, `../AreaScaling.jsx`, `../PlaneVectors.jsx`, `../ProductLine.jsx`, `../IdentitySides.jsx`, `../AssociativeRoutes.jsx`, `../RowOperationRoutes.jsx`, `../DiagonalScaling.jsx`, `../ZeroLineSingular.jsx`, `../ColumnCombination.jsx`, `../EchelonRows.jsx`, `../FunctionGraph.jsx`, `../ModClock.jsx`, `../NumberLine.jsx`.

## Numbers in steps (`MatrixSteps.jsx`)

The numeric pattern. Use it when the point of a rule is in the values of the entries, where the abstract grid has nothing to show.

- Matrices with real numbers, in one or more rows. Each row is a route, read left to right.
- Matrices in a row are joined by labelled arrows ("times 2", "transpose") or by operator signs (×, +, =).
- One row, column or cell is marked in each matrix, so the reader follows it from step to step.
- Two routes that end at the same matrix show that two orders of work give the same result.
- It is driven by data alone. A new numeric picture needs no new component:

```js
{ component: 'MatrixSteps', props: {
  rows: [
    { title: 'Multiply by 2, then transpose',
      matrices: [
        { name: 'A', data: [[1, 2, 3], [4, 5, 6]], row: 0 },
        { name: '2A', data: [[2, 4, 6], [8, 10, 12]], row: 0 },
        { name: '(2A)ᵀ', data: [[2, 8], [4, 10], [6, 12]], col: 0 },
      ],
      links: ['times 2', 'transpose'] },
  ],
  caption: 'Follow the marked row of A.',
} }
```

The matrices are drawn by `app/components/illustrations/matrix/MatrixTemplate.jsx`.
First use of the look: `../ScalarTransposeRoutes.jsx` (point (c) of "Properties of the transpose").

## Which pattern when

- Shape, or which row or column goes where: rows and columns (abstract grid).
- Values of entries, a calculation, two orders of work with the same numbers: numbers in steps.
