// The gallery page sends the drawings of the first figures only.
// The other drawings are loaded by the explorer after the page opens,
// from /api/diagrams/<subject>. Captions and texts of all figures stay on the page.
export const FIRST_FIGURES = 24;

export function trimDiagrams(data, first = FIRST_FIGURES) {
  return {
    ...data,
    items: data.items.map((it, i) => (i < first ? it : { ...it, svgs: null })),
  };
}
