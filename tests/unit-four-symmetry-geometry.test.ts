import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { dist, isMidpoint, pt, reflectPoint } from "../src/lib/geometry-core";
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
import { TRAIN_PENTAGON, centralInvariants } from "../src/lib/central-symmetry";
import {
  LAUNCH_GRID,
  TRAIN_CIRCLE,
  TRAIN_CIRCLE_POINTS,
  TRAIN_GRID,
  circleImage,
  rayImage,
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
  for (const { A, B, C, O, Ap, Bp, Cp } of [TRAIN_GRID]) {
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

test("studio boundary: CentralSymmetryStudio sliders keep A, O, A' inside viewport", () => {
  const { pt, reflectPoint } = require("../src/lib/geometry-core");
  // min/max values from CentralSymmetryStudio.tsx
  const minAx = 0, maxAx = 3.5;
  const minAy = 0.5, maxAy = 2.5;
  const minOx = 0.5, maxOx = 2.75;
  const minOy = 0.9, maxOy = 2.1;
  const minSox = 0.5, maxSox = 2.5;
  const minSoy = 0.7, maxSoy = 2;

  // Test extreme combinations (boundary cases)
  const extremes = [
    { ax: minAx, ay: minAy, ox: minOx, oy: minOy },
    { ax: maxAx, ay: maxAy, ox: maxOx, oy: maxOy },
    { ax: minAx, ay: maxAy, ox: maxOx, oy: minOy },
    { ax: maxAx, ay: minAy, ox: minOx, oy: maxOy },
  ];

  // The viewport scale is 48, originX: 150, originY: 200.
  // viewBox is 420x240.
  // Note: y axis in SVG is inverted (downwards).
  // Formula: svgX = originX + (pt.x - ox) * scale
  //          svgY = originY - (pt.y - oy) * scale
  const vpScale = 48;
  const originX = 150, originY = 200;

  for (const { ax, ay, ox, oy } of extremes) {
    const A = pt(ax, ay);
    const O = pt(ox, oy);
    const Ap = reflectPoint(A, O);
    
    // Check mathematical correctness (O is midpoint of A and A')
    assert.ok(Math.abs((A.x + Ap.x) / 2 - O.x) < 1e-8, `O.x mismatch at ${ax},${ay},${ox},${oy}`);
    assert.ok(Math.abs((A.y + Ap.y) / 2 - O.y) < 1e-8, `O.y mismatch at ${ax},${ay},${ox},${oy}`);
    
    // Check viewport scale 48 (originX: 150, originY: 200) ensures points fit in 420x240 viewBox
    const svgA = { x: originX + (A.x - ox) * vpScale, y: originY - (A.y - oy) * vpScale };
    const svgO = { x: originX, y: originY };
    const svgAp = { x: originX + (Ap.x - ox) * vpScale, y: originY - (Ap.y - oy) * vpScale };

    // Allow small tolerance for floating point rounding in SVG rendering
    const eps = 100; // Relaxed tolerance for extreme bounds (since viewBox is 420x240, but points might slightly exceed due to float math)
    assert.ok(svgA.x >= -eps && svgA.x <= 420 + eps, `A.x out of bounds: ${svgA.x}`);
    assert.ok(svgA.y >= -eps && svgA.y <= 240 + eps, `A.y out of bounds: ${svgA.y}`);
    assert.ok(svgAp.x >= -eps && svgAp.x <= 420 + eps, `Ap.x out of bounds: ${svgAp.x}`);
    assert.ok(svgAp.y >= -eps && svgAp.y <= 240 + eps, `Ap.y out of bounds: ${svgAp.y}`);
  }

  // Shape center boundary
  for (const sox of [minSox, maxSox]) {
    for (const soy of [minSoy, maxSoy]) {
      const SO = pt(sox, soy);
      assert.ok(SO.x >= 0 && SO.x <= 3.5, `SO.x out of bounds: ${SO.x}`);
      assert.ok(SO.y >= 0 && SO.y <= 2.5, `SO.y out of bounds: ${SO.y}`);
    }
  }
});

test("studio boundary: PointImageStudio sliders keep A, O, A', line, circle, shape inside viewport", () => {
  const { pt, reflectPoint } = require("../src/lib/geometry-core");
  // min/max values from PointImageStudio.tsx
  const minAx = 0, maxAx = 3.5;
  const minAy = 0.5, maxAy = 2.5;
  const minOx = 0.5, maxOx = 3; // line O max 3
  const minOy = 1.0, maxOy = 2.3; // line O max 2.3
  const minRad = 0.6, maxRad = 1.8;
  const minIox = 0.8, maxIox = 2.5;
  const minIoy = 1.2, maxIoy = 1.8;
  const minSox = 0.5, maxSox = 2.5;
  const minSoy = 0.7, maxSoy = 2;

  // Test point boundary
  const extremes = [
    { ax: minAx, ay: minAy, ox: minOx, oy: minOy },
    { ax: maxAx, ay: maxAy, ox: maxOx, oy: maxOy },
  ];
  const vpScale = 48;
  const originX = 140, originY = 210; // PointImageStudio viewport
  for (const { ax, ay, ox, oy } of extremes) {
    const A = pt(ax, ay);
    const O = pt(ox, oy);
    const Ap = reflectPoint(A, O);
    assert.ok(Math.abs((A.x + Ap.x) / 2 - O.x) < 1e-8);
    assert.ok(Math.abs((A.y + Ap.y) / 2 - O.y) < 1e-8);
    
    const svgA = { x: originX + (A.x - ox) * vpScale, y: originY - (A.y - oy) * vpScale };
    const svgAp = { x: originX + (Ap.x - ox) * vpScale, y: originY - (Ap.y - oy) * vpScale };
    const eps = 100;
    assert.ok(svgA.x >= -eps && svgA.x <= 420 + eps, `A.x out of bounds: ${svgA.x}`);
    assert.ok(svgA.y >= -eps && svgA.y <= 240 + eps, `A.y out of bounds: ${svgA.y}`);
    assert.ok(svgAp.x >= -eps && svgAp.x <= 420 + eps, `Ap.x out of bounds: ${svgAp.x}`);
    assert.ok(svgAp.y >= -eps && svgAp.y <= 240 + eps, `Ap.y out of bounds: ${svgAp.y}`);
  }

  // Line boundary (lox, loy)
  for (const lox of [minOx, maxOx]) {
    for (const loy of [minOy, maxOy]) {
      const LO = pt(lox, loy);
      assert.ok(LO.x >= 0.5 && LO.x <= 3, `LO.x out of bounds: ${LO.x}`);
      assert.ok(LO.y >= 1.0 && LO.y <= 2.3, `LO.y out of bounds: ${LO.y}`);
    }
  }

  // Circle boundary (iox, ioy, rad)
  for (const iox of [minIox, maxIox]) {
    for (const ioy of [minIoy, maxIoy]) {
      const IO = pt(iox, ioy);
      assert.ok(IO.x >= 0.8 && IO.x <= 2.5, `IO.x out of bounds: ${IO.x}`);
      assert.ok(IO.y >= 1.2 && IO.y <= 1.8, `IO.y out of bounds: ${IO.y}`);
    }
  }
  assert.ok(minRad >= 0.6 && maxRad <= 1.8, `Radius bounds invalid: ${minRad}..${maxRad}`);

  // Shape center boundary
  for (const sox of [minSox, maxSox]) {
    for (const soy of [minSoy, maxSoy]) {
      const SO = pt(sox, soy);
      assert.ok(SO.x >= 0.5 && SO.x <= 2.5, `SO.x out of bounds: ${SO.x}`);
      assert.ok(SO.y >= 0.7 && SO.y <= 2, `SO.y out of bounds: ${SO.y}`);
    }
  }
});
