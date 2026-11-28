import { add, areParallel, arePerpendicular, dist, EPS, isParallelogram, lineIntersection, parallelogramFromABD, pt, reflectPoint, type Pt } from './geometry-core';

export type Quad = readonly [Pt, Pt, Pt, Pt];
export const QUAD_MODES = ['bisect', 'classify'] as const;
export type QuadMode = typeof QUAD_MODES[number];
export function centered(x: number, y: number, dx: number, dy: number): Quad {
  const a = pt(x, y), b = pt(dx, dy), m = pt(0, 0);
  return [a, b, reflectPoint(a, m), reflectPoint(b, m)];
}
export function fromSides(width: number, shift: number, height: number): Quad {
  const { A, B, C, D } = parallelogramFromABD(pt(0, 0), pt(width, 0), pt(shift, height));
  return [A, B, C, D];
}
export function bisectTrial(offset: number): Quad {
  const [a, b, c, d] = centered(5, 0, 2, 3);
  return [a, b, c, add(d, pt(-2 * offset / 3, -offset))];
}
export function specialTrial(p: number, q: number, slant: number): Quad {
  return centered(p, 0, slant, q);
}
export function properties([a,b,c,d]: Quad) {
  const parallelogram = isParallelogram(a,b,c,d);
  const equalDiagonals = Math.abs(dist(a,c) - dist(b,d)) < EPS;
  const perpendicular = arePerpendicular(a,c,b,d);
  const rectangle = parallelogram && equalDiagonals;
  const rhombus = parallelogram && perpendicular;
  return { parallelogram, equalDiagonals, perpendicular, rectangle, rhombus, square: rectangle && rhombus,
    intersection: lineIntersection(a,c,b,d), parallelAB: areParallel(a,b,d,c), parallelAD: areParallel(a,d,b,c) };
}

export const QUAD_FIGURES = {
  quadCenters: { quad: centered(2.5,0,0.9,1.2), marks: 'midpoints', caption: 'قطران طولهما 5 سم و3 سم؛ لكل نصفين متساويين عدد الشرطات نفسه.' },
  quadParallel: { quad: fromSides(6,2,3), marks: 'parallel', caption: 'سهم واحد للزوج الأول من المستقيمات المتوازية، وسهمان للزوج الثاني.' },
  quadOnePair: { quad: fromSides(6,2,3), marks: 'pair', caption: 'الضلعان المتقابلان AB وDC متوازيان ومتساويان.' },
  quadTrapezoid: { quad: [pt(-4,-2),pt(4,-2),pt(2,2),pt(-2,2)] as Quad, marks: 'parallel', caption: 'زوج واحد فقط من الأضلاع المتوازية؛ تساوي القطرين هنا لا يكفي أيضًا.' },
  quadRectangle: { quad: fromSides(6,0,3), marks: 'corner', caption: 'مستطيل أبعاده مختلفة: زاوية قائمة عند A، وقطران متساويان.' },
  quadRhombus: { quad: centered(3,0,0,2), marks: 'perpendicular', caption: 'معيّن قطراه متعامدان وطولاهما 6 سم و4 سم.' },
  quadSquare: { quad: centered(2,0,0,2), marks: 'perpendicular', caption: 'مربع قطراه متعامدان ومتساويان وطول كل منهما 4 سم.' },
  quadKite: { quad: [pt(4,0),pt(0,2),pt(-2,0),pt(0,-2)] as Quad, marks: 'perpendicular', caption: 'قطران متعامدان لكن لا ينصف كل منهما الآخر؛ هذا الرباعي ليس معيّنًا.' },
} as const;
export type QuadFigureKind = keyof typeof QUAD_FIGURES;
export const QUAD_FIGURE_KINDS = Object.keys(QUAD_FIGURES) as QuadFigureKind[];
export type QuadMarks = typeof QUAD_FIGURES[QuadFigureKind]['marks'];
