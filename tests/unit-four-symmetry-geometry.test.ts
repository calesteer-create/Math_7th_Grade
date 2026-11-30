import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { dist, isMidpoint, pt, reflectPoint, toSvg, type SvgViewport } from "../src/lib/geometry-core";
import {
  CHECK_SHAPE,
  DIGIT_STROKES,
  DIGIT_SYMMETRY,
  DIGITS_WITH_AXIS,
  DIGITS_WITH_CENTER,
  EXAMPLE_SHAPE,
  TRAIN_SHAPES,
  findCenterCandidate,
  isCenterOfSymmetry,
  verifyCenter,
} from "../src/lib/center-axis-symmetry";
import {
  CHECK_HOUSE,
  LAUNCH_E,
  LAUNCH_SEVEN,
  LAUNCH_SYRIA,
  LAUNCH_Z,
  RECALL_MIRROR,
  RECALL_RECTANGLE,
  RECALL_TRIANGLES,
  TRAIN_PENTAGON,
  centralInvariants,
} from "../src/lib/central-symmetry";
import {
  LAUNCH_GRID,
  EXAMPLE_TRIANGLE,
  EXAMPLE_PENTAGON,
  TRAIN_CIRCLE,
  TRAIN_CIRCLE_POINTS,
  TRAIN_GRID,
  TRAIN_LINE,
  TRAIN_RAY,
  circleImage,
  lineImage,
  polygonImage,
  rayImage,
  segmentImage,
} from "../src/lib/point-image";

const within = (actual: number, expected: number, eps = 1e-8) => assert.ok(Math.abs(actual - expected) <= eps, `${actual} ≉ ${expected}`);

type Lesson16Copy = {
  content: {
    discover: Array<{ title?: string; text?: string }>;
    summary: Array<{ items: string[] }>;
    check: Array<{ question?: string; answer?: string }>;
  };
  notebook: Array<{ blocks: Array<{ text?: string }> }>;
  solutions: Array<{ order: number; answer: string; steps: string[]; law: string }>;
};
type CenterAxisPracticeCopy = {
  exercises: Array<{
    key: string;
    expected: Record<string, string>;
    solution: { steps: Array<{ text: string }>; final: string };
  }>;
};
const lesson16Copy = JSON.parse(readFileSync("src/content/lesson-16.json", "utf8")) as Lesson16Copy;
const centerAxisPracticeCopy = JSON.parse(readFileSync("src/content/practice/center-axis.json", "utf8")) as CenterAxisPracticeCopy;

test("lesson 14: pentagon correspondence follows the printed BC and CD givens", () => {
  const m = TRAIN_PENTAGON;
  within(dist(m.B, m.C), 3);
  within(dist(m.Q, m.R), dist(m.B, m.C));
  within(dist(m.C, m.D), 5);
  within(dist(m.R, m.F), dist(m.C, m.D));
  within(dist(m.N, m.Q), dist(m.A, m.B));
  within(dist(m.M, m.N), dist(m.E, m.A));
  assert.deepEqual(centralInvariants([m.A, m.B, m.C, m.D, m.E], m.O).midpoints, [true, true, true, true, true]);
});

test("lesson 15: source-grid examples use exact central images", () => {
  const mGrid = TRAIN_GRID;
  for (const { A, B, C, O, Ap, Bp, Cp } of [mGrid]) {
    assert.ok(isMidpoint(O, A, Ap));
    assert.ok(isMidpoint(O, B, Bp));
    assert.ok(isMidpoint(O, C, Cp));
  }
  const m = LAUNCH_GRID;
  assert.deepEqual(m.image, m.poly.map(p => reflectPoint(p, m.O)));
  for (let i = 0; i < m.poly.length; i++) assert.ok(isMidpoint(m.O, m.poly[i], m.image[i]));
});

test("lesson 15: the mapped circle preserves its radius and reflects its center", () => {
  const sourceCenter = pt(1, 2);
  const symmetryCenter = pt(-2, 3);
  const image = circleImage(sourceCenter, 4.25, symmetryCenter);
  assert.deepEqual(image.imageCenter, reflectPoint(sourceCenter, symmetryCenter));
  assert.equal(image.imageR, 4.25);
  const m = TRAIN_CIRCLE_POINTS;
  for (const point of [m.A, m.B, m.C]) within(dist(point, m.center), m.r);
  assert.ok(isMidpoint(m.O, m.A, m.Ap));
  assert.ok(isMidpoint(m.O, m.B, m.Bp));
  assert.ok(isMidpoint(m.O, m.C, m.Cp));
});

test("lesson 15 p.74: circle cases follow the printed right-to-left order", () => {
  const m = TRAIN_CIRCLE;
  assert.deepEqual(m.cases.map(item => item.label), ["①", "②", "③"]);
  const [on, outside, inside] = m.cases.map(item => dist(m.O, item.Op));
  within(on, m.r);
  assert.ok(outside > m.r);
  assert.ok(inside < m.r);
  for (const { Op } of m.cases) {
    assert.ok(Op.x < 0 && Op.y > 0, "O′ should appear upper-left of O in each printed panel");
  }
});

test("lesson 15: a ray image is parallel, equal in length, and oppositely directed", () => {
  const image = rayImage(pt(1, 0), pt(3, 0), pt(0, 1));
  assert.equal(image.parallel, true);
  assert.equal(image.directionReversed, true);
  assert.equal(image.centerOnSupportingLine, false);
  within(image.length, 2);
  within(image.imageLength, 2);
  assert.deepEqual(image.ap, pt(-1, 2));
  assert.deepEqual(image.xp, pt(-3, 2));
});

test("lesson 16 p.76: source labels, equal legs and central symmetry match both figures", () => {
  const example = EXAMPLE_SHAPE;
  assert.equal(isCenterOfSymmetry(example.all, example.O), true);
  assert.deepEqual(example.A, example.t2[1]);
  assert.deepEqual(example.Ap, example.t1[1]);
  assert.deepEqual(example.B, example.t2[2]);
  assert.deepEqual(example.Bp, example.t1[2]);
  assert.deepEqual(example.A, reflectPoint(example.Ap, example.O));
  assert.deepEqual(example.B, reflectPoint(example.Bp, example.O));

  const check = CHECK_SHAPE;
  assert.equal(isCenterOfSymmetry([...check.rect, ...check.t1, ...check.t2], check.O), true);
  within(check.leg, check.w);
  within(check.leg, 2 * check.h);
  within(dist(check.rect[0], check.rect[1]) / 2, check.leg);
  within(dist(check.rect[0], check.rect[3]), check.leg);
});

test("lesson 16: a midpoint candidate must also pass an independent pair check", () => {
  const A = pt(4, -2);
  const Ap = pt(-2, 6);
  const B = pt(0, 4);
  const Bp = pt(2, 0);
  const candidate = findCenterCandidate(A, Ap);
  assert.deepEqual(candidate, pt(1, 2));
  assert.equal(verifyCenter(candidate, A, Ap, B, Bp), true);
  assert.equal(verifyCenter(candidate, A, Ap, B, pt(2.2, 0)), false);
  assert.equal(verifyCenter(pt(1.1, 2), A, Ap, B, Bp), false);
});

test("lesson 16 p.77: 1 is vertical, while 7 has a top bar and a right vertical stroke", () => {
  assert.deepEqual(DIGIT_STROKES["1"], [[pt(0, -1), pt(0, 1)]]);
  assert.deepEqual(DIGIT_STROKES["7"], [
    [pt(-0.7, 1), pt(0.7, 1)],
    [pt(0.7, 1), pt(0.7, -1)],
  ]);
  assert.deepEqual(DIGIT_SYMMETRY["1"].axes, ["horizontal", "vertical"]);
  assert.deepEqual(DIGIT_SYMMETRY["7"].axes, []);
  assert.equal(DIGIT_SYMMETRY["7"].center, false);
  assert.equal(DIGIT_SYMMETRY["7"].axis, false);
});

test("lesson 16 p.75: the printed definition includes F in both clauses", () => {
  const expected = String.raw`يقبل الشكل \(F\) النقطة \(O\) مركز تناظر إذا كان \(F\) نظير نفسه بالنسبة إلى \(O\).`;
  assert.equal(lesson16Copy.content.discover.find(block => block.title === "تعريف: مركز تناظر")?.text, expected);
  assert.equal(lesson16Copy.content.summary[0].items[0], expected);
  assert.equal(lesson16Copy.notebook[0].blocks[0].text, expected);
  assert.equal(lesson16Copy.content.check[0].answer, "يكون الشكل F نظير نفسه بالنسبة إلى O.");
});

test("lesson 16 p.77: practice and solutions classify the corrected 7 glyph", () => {
  const expectedCenterDigits = "0 و1 و2 و5 و8";
  const digitExercise = centerAxisPracticeCopy.exercises.find(exercise => exercise.key === "axis-digits-center");
  assert.equal(digitExercise?.expected.answer, expectedCenterDigits);
  assert.equal(digitExercise?.solution.final, expectedCenterDigits);
  const digitSolution = lesson16Copy.solutions.find(solution => solution.order === 1);
  assert.equal(digitSolution?.answer, expectedCenterDigits);
  assert.ok(digitSolution?.steps.some(step => step.includes(expectedCenterDigits)));
  assert.doesNotMatch(JSON.stringify([lesson16Copy, centerAxisPracticeCopy]), /0 و1 و2 و5 و7 و8|0 و1 و3 و7 و8|0 و1 و7 و8/);
});

test("lesson 16: source-derived silhouettes distinguish the two grid figures", () => {
  assert.equal(isCenterOfSymmetry(TRAIN_SHAPES.s1, TRAIN_SHAPES.c1), true);
  assert.equal(isCenterOfSymmetry(TRAIN_SHAPES.s2, TRAIN_SHAPES.c2), false);
});

test("lesson 16: digit symmetry is computed from the drawn line glyphs", () => {
  const centerDigits = Object.keys(DIGIT_SYMMETRY).filter(d => DIGIT_SYMMETRY[d].center);
  const axisDigits = Object.keys(DIGIT_SYMMETRY).filter(d => DIGIT_SYMMETRY[d].axis);
  assert.deepEqual(centerDigits, ["0", "1", "2", "5", "8"]);
  assert.deepEqual(axisDigits, ["0", "1", "3", "8"]);
  assert.deepEqual(DIGITS_WITH_CENTER, centerDigits);
  assert.deepEqual(DIGITS_WITH_AXIS, axisDigits);
  assert.deepEqual(DIGIT_SYMMETRY["1"].axes, ["horizontal", "vertical"]);
  assert.deepEqual(DIGIT_SYMMETRY["7"].axes, []);
  assert.equal(DIGIT_SYMMETRY["7"].center, false);
  assert.equal(DIGIT_SYMMETRY["7"].axis, false);
  assert.equal(DIGIT_SYMMETRY["2"].center, true);
  assert.equal(DIGIT_SYMMETRY["2"].axis, false);
  assert.equal(DIGIT_SYMMETRY["5"].center, true);
  assert.equal(DIGIT_SYMMETRY["5"].axis, false);
});

// --- BOUNDARY TESTS: use the same absolute-coordinate transform as the rendered SVGs ---
const STUDIO_VIEWPORT: SvgViewport = { originX: 180, originY: 122, scale: 11 };
const VIEWBOX = { width: 420, height: 240 };
const fitsSvgPoint = (p: { x: number; y: number }, margin = 0) =>
  p.x >= margin && p.x <= VIEWBOX.width - margin &&
  p.y >= margin && p.y <= VIEWBOX.height - margin;

test("studio boundary: CentralSymmetryStudio renders every point and reflected shape inside the SVG", () => {
  const values = [-1, 4], ordinates = [-1, 3];
  for (const ax of values) for (const ay of ordinates) for (const ox of values) for (const oy of ordinates) {
    const A = pt(ax, ay), O = pt(ox, oy), Ap = reflectPoint(A, O);
    for (const [name, point] of [["A", A], ["O", O], ["A'", Ap]] as const) {
      assert.ok(fitsSvgPoint(toSvg(point, STUDIO_VIEWPORT), 8), name + " clipped at A(" + ax + "," + ay + ") O(" + ox + "," + oy + ")");
    }
    assert.ok(Math.abs((A.x + Ap.x) / 2 - O.x) < 1e-8);
    assert.ok(Math.abs((A.y + Ap.y) / 2 - O.y) < 1e-8);
  }
  const shapes = [
    [pt(0, 0), pt(2.4, 0), pt(0.5, 1.7)],
    [pt(0, 0), pt(3, 0), pt(2.2, 1.2), pt(0.6, 1.2)],
    [pt(0, 0), pt(2, 0), pt(2, 0.8), pt(0.8, 0.8), pt(0.8, 2), pt(0, 2)],
  ];
  for (const sox of [-1, 3]) for (const soy of [-1, 3]) {
    const O = pt(sox, soy);
    assert.ok(fitsSvgPoint(toSvg(O, STUDIO_VIEWPORT), 8), "shape center clipped");
    for (const shape of shapes) {
      const image = shape.map(point => reflectPoint(point, O));
      for (const [i, point] of [...shape, ...image].entries()) {
        assert.ok(fitsSvgPoint(toSvg(point, STUDIO_VIEWPORT), 8), "shape vertex " + i + " clipped at center (" + sox + "," + soy + ")");
      }
    }
  }
});

test("studio boundary: PointImageStudio renders point, line, circle and triangle extremes inside the SVG", () => {
  const vp = STUDIO_VIEWPORT;
  for (const ax of [0, 3.5]) for (const ay of [-1, 3]) for (const ox of [-1, 4]) for (const oy of [-1, 3]) {
    const A = pt(ax, ay), O = pt(ox, oy), Ap = reflectPoint(A, O);
    for (const [name, point] of [["A", A], ["O", O], ["A'", Ap]] as const) {
      assert.ok(fitsSvgPoint(toSvg(point, vp), 8), name + " clipped at A(" + ax + "," + ay + ") O(" + ox + "," + oy + ")");
    }
    assert.ok(Math.abs((A.x + Ap.x) / 2 - O.x) < 1e-8);
    assert.ok(Math.abs((A.y + Ap.y) / 2 - O.y) < 1e-8);
  }
  for (const lox of [0.5, 3]) for (const loy of [-1, 3]) for (const deg of [-45, 45]) {
    const center = pt(lox, loy), radians = deg * Math.PI / 180;
    const direction = pt(Math.cos(radians), Math.sin(radians));
    const a = pt(center.x - direction.x * 2.5, center.y - direction.y * 2.5);
    const b = pt(center.x + direction.x * 2.5, center.y + direction.y * 2.5);
    const image = lineImage(a, b, center);
    for (const [name, point] of [["O", center], ["d.A", a], ["d.B", b], ["d'.A", image.ap], ["d'.B", image.bp]] as const) {
      assert.ok(fitsSvgPoint(toSvg(point, vp), 8), name + " clipped at line center (" + lox + "," + loy + ")");
    }
    assert.equal(image.parallel, true);
  }
  for (const ox of [-1, 4]) for (const oy of [-1, 3]) for (const radius of [0.6, 1.8]) {
    const I = pt(1, 1.2), O = pt(ox, oy), image = circleImage(I, radius, O);
    for (const [name, center] of [["I", I], ["I'", image.imageCenter]] as const) {
      const svg = toSvg(center, vp), svgRadius = radius * vp.scale * 2;
      assert.ok(svg.x - svgRadius >= 8 && svg.x + svgRadius <= VIEWBOX.width - 8, name + " circle clipped horizontally");
      assert.ok(svg.y - svgRadius >= 8 && svg.y + svgRadius <= VIEWBOX.height - 8, name + " circle clipped vertically");
    }
    assert.equal(image.imageR, radius);
  }
  const triangle = [pt(0, 0), pt(2.6, 0), pt(0.6, 1.8)];
  for (const sox of [-1, 3]) for (const soy of [0.7, 2]) {
    const O = pt(sox, soy), image = polygonImage(triangle, O);
    for (const [i, point] of [...triangle, ...image].entries()) {
      assert.ok(fitsSvgPoint(toSvg(point, vp), 8), "triangle vertex " + i + " clipped at center (" + sox + "," + soy + ")");
    }
    assert.ok(fitsSvgPoint(toSvg(O, vp), 8), "triangle center clipped");
  }
});
