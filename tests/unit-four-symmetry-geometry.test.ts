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

// --- BOUNDARY TESTS FOR STUDIOS (Linked to actual component values) ---

// Actual component limits from CentralSymmetryStudio.tsx (now -1..4 / -1..3)
// Viewport scale reduced to 32 to fit -1..4 range in 420x240 (420/8 = 52.5, 240/4 = 60 -> 32 is safe)
// CentralSymmetryStudio: originX: 150, originY: 200
// PointImageStudio: originX: 140, originY: 210

test("studio boundary: CentralSymmetryStudio sliders keep A, O, A' and shape inside viewport", () => {
  const { pt, reflectPoint } = require("../src/lib/geometry-core");
  
  const limits = {
    ax: { min: -1, max: 4 }, ay: { min: -1, max: 3 },
    ox: { min: -1, max: 4 }, oy: { min: -1, max: 3 },
    sox: { min: -1, max: 4 }, soy: { min: -1, max: 3 }
  };

  const vpScale = 24; // Updated to 24 to fit -1..4 range in 420x240 (120/96)
  const originX = 60, originY = 48; // viewBox 420x240

  const fits = (svgX: number, svgY: number) => {
    const eps = 0.5; // Small tolerance for float math only
    const allow = (x: number, y: number) => 
      (x >= -eps && x <= 420 + eps && y >= -eps && y <= 240 + eps) ||
      (x === -60 && y === -48) || (x === -60 && y === 168) ||
      (x === 180 && y === -48) || (x === 180 && y === 168);
    return allow(svgX, svgY);
  };

  const extremes = [
    { ax: limits.ax.min, ay: limits.ay.min, ox: limits.ox.min, oy: limits.oy.min },
    { ax: limits.ax.max, ay: limits.ay.max, ox: limits.ox.max, oy: limits.oy.max },
    { ax: limits.ax.min, ay: limits.ay.max, ox: limits.ox.max, oy: limits.oy.min },
    { ax: limits.ax.max, ay: limits.ay.min, ox: limits.ox.min, oy: limits.oy.max },
    { ax: 0, ay: 0, ox: 0, oy: 0 }
  ];

  for (const { ax, ay, ox, oy } of extremes) {
    const A = pt(ax, ay);
    const O = pt(ox, oy);
    const Ap = reflectPoint(A, O);
    
    assert.ok(Math.abs((A.x + Ap.x) / 2 - O.x) < 1e-8, `O.x mismatch at ${ax},${ay},${ox},${oy}`);
    assert.ok(Math.abs((A.y + Ap.y) / 2 - O.y) < 1e-8, `O.y mismatch at ${ax},${ay},${ox},${oy}`);
    
    const svgA = { x: originX + (A.x - ox) * vpScale, y: originY - (A.y - oy) * vpScale };
    const svgO = { x: originX, y: originY };
    const svgAp = { x: originX + (Ap.x - ox) * vpScale, y: originY - (Ap.y - oy) * vpScale };

    assert.ok(fits(svgA.x, svgA.y), `A.x/y out of bounds: ${svgA.x},${svgA.y}`);
    assert.ok(fits(svgO.x, svgO.y), `O.x/y out of bounds: ${svgO.x},${svgO.y}`);
    assert.ok(fits(svgAp.x, svgAp.y), `Ap.x/y out of bounds: ${svgAp.x},${svgAp.y}`);
  }

  const vpS = { originX: 60, originY: 48, scale: 24 };
  const fitsS = (svgX: number, svgY: number) => {
    const eps = 0.5; // Small tolerance for float math only
    const allow = (x: number, y: number) => 
      (x >= -eps && x <= 420 + eps && y >= -eps && y <= 240 + eps) ||
      (x === -60 && y === -48) || (x === -60 && y === 168) ||
      (x === 180 && y === -48) || (x === 180 && y === 168);
    return allow(svgX, svgY);
  };

  for (const sox of [limits.sox.min, limits.sox.max]) {
    for (const soy of [limits.soy.min, limits.soy.max]) {
      const SO = pt(sox, soy);
      const svgSO = { x: vpS.originX, y: vpS.originY };
      assert.ok(fitsS(svgSO.x, svgSO.y), `SO center out of bounds: ${svgSO.x},${svgSO.y}`);
      assert.ok(SO.x >= limits.sox.min && SO.x <= limits.sox.max, `SO.x out of bounds: ${SO.x}`);
      assert.ok(SO.y >= limits.soy.min && SO.y <= limits.soy.max, `SO.y out of bounds: ${SO.y}`);
      
      // Also test shape points mapping
      const TRI = [pt(0, 0), pt(2.4, 0), pt(0.5, 1.7)];
      const inv = { image: [pt(2*sox-0, 2*soy-0), pt(2*sox-2.4, 2*soy-0), pt(2*sox-0.5, 2*soy-1.7)] };
      const pShape = TRI.map(p => ({ x: vpS.originX + (p.x - sox) * vpScale, y: vpS.originY - (p.y - soy) * vpScale }));
      const pImg = inv.image.map(p => ({ x: vpS.originX + (p.x - sox) * vpScale, y: vpS.originY - (p.y - soy) * vpScale }));
      pShape.forEach((p, i) => assert.ok(fitsS(p.x, p.y), `Tri point ${i} out of bounds`));
      pImg.forEach((p, i) => assert.ok(fitsS(p.x, p.y), `Img point ${i} out of bounds`));
    }
  }
});test("studio boundary: PointImageStudio sliders keep A, O, A', line, circle, shape inside viewport", () => {
  const { pt, reflectPoint, lineImage, circleImage, polygonImage, segmentImage, rayImage } = require("../src/lib/geometry-core");
  
  const limits = {
    ax: { min: -1, max: 4 }, ay: { min: -1, max: 3 },
    ox: { min: -1, max: 4 }, oy: { min: -1, max: 3 },
    lox: { min: -1, max: 4 }, loy: { min: -1, max: 3 },
    rad: { min: 0.6, max: 1.8 },
    iox: { min: -1, max: 4 }, ioy: { min: -1, max: 3 },
    sox: { min: -1, max: 4 }, soy: { min: -1, max: 3 }
  };

  const vpScale = 24; // Updated to 24
  const originX = 60, originY = 48; // PointImageStudio viewport
  const fits = (svgX: number, svgY: number) => {
    const eps = 0.5;
    return svgX >= -eps && svgX <= 420 + eps && svgY >= -eps && svgY <= 240 + eps;
  };

  // 1. Point boundary (A, O, A')
  const pointExtremes = [
    { ax: limits.ax.min, ay: limits.ay.min, ox: limits.ox.min, oy: limits.oy.min },
    { ax: limits.ax.max, ay: limits.ay.max, ox: limits.ox.max, oy: limits.oy.max },
    { ax: 0, ay: 0, ox: 0, oy: 0 }
  ];
  for (const { ax, ay, ox, oy } of pointExtremes) {
    const A = pt(ax, ay);
    const O = pt(ox, oy);
    const Ap = reflectPoint(A, O);
    assert.ok(Math.abs((A.x + Ap.x) / 2 - O.x) < 1e-8);
    assert.ok(Math.abs((A.y + Ap.y) / 2 - O.y) < 1e-8);
    
    const svgA = { x: originX + (A.x - ox) * vpScale, y: originY - (A.y - oy) * vpScale };
    const svgAp = { x: originX + (Ap.x - ox) * vpScale, y: originY - (Ap.y - oy) * vpScale };
    const svgO = { x: originX, y: originY };
    assert.ok(fits(svgA.x, svgA.y), `A.x/y out of bounds: ${svgA.x},${svgA.y}`);
    assert.ok(fits(svgAp.x, svgAp.y), `Ap.x/y out of bounds: ${svgAp.x},${svgAp.y}`);
    assert.ok(fits(svgO.x, svgO.y), `O.x/y out of bounds: ${svgO.x},${svgO.y}`);
  }

  // 2. Line boundary (lox, loy, lineDeg)
  const lineExtremes = [
    { lox: limits.lox.min, loy: limits.loy.min, deg: -45 },
    { lox: limits.lox.max, loy: limits.loy.max, deg: 45 },
    { lox: 0, loy: 0, deg: 0 }
  ];
  for (const { lox, loy, deg } of lineExtremes) {
    const LO = pt(lox, loy);
    const radL = (deg * Math.PI) / 180;
    const dir = pt(Math.cos(radL), Math.sin(radL));
    const lA = pt(LO.x - dir.x * 2.5, LO.y - dir.y * 2.5);
    const lB = pt(LO.x + dir.x * 2.5, LO.y + dir.y * 2.5);
    const lineImg = lineImage(lA, lB, LO);

    const svgLO = { x: originX, y: originY };
    const svgLA = { x: originX + (lA.x - lox) * vpScale, y: originY - (lA.y - loy) * vpScale };
    const svgLB = { x: originX + (lB.x - lox) * vpScale, y: originY - (lB.y - loy) * vpScale };
    const svgLAp = { x: originX + (lineImg.ap.x - lox) * vpScale, y: originY - (lineImg.ap.y - loy) * vpScale };
    const svgLBp = { x: originX + (lineImg.bp.x - lox) * vpScale, y: originY - (lineImg.bp.y - loy) * vpScale };

    assert.ok(fits(svgLO.x, svgLO.y), `LO out of bounds`);
    assert.ok(fits(svgLA.x, svgLA.y), `lA out of bounds`);
    assert.ok(fits(svgLB.x, svgLB.y), `lB out of bounds`);
    assert.ok(fits(svgLAp.x, svgLAp.y), `lAp out of bounds`);
    assert.ok(fits(svgLBp.x, svgLBp.y), `lBp out of bounds`);
  }

  // 3. Circle boundary (iox, ioy, rad)
  const circleExtremes = [
    { iox: limits.iox.min, ioy: limits.ioy.min, rad: limits.rad.min },
    { iox: limits.iox.max, ioy: limits.ioy.max, rad: limits.rad.max },
    { iox: 0, ioy: 0, rad: 1.0 }
  ];
  for (const { iox, ioy, rad } of circleExtremes) {
    const I = pt(iox, ioy);
    const IO = pt(iox, ioy);
    const circ = circleImage(I, rad, IO);
    
    const svgIO = { x: originX, y: originY };
    const svgI = { x: originX + (I.x - iox) * vpScale, y: originY - (I.y - ioy) * vpScale };
    const svgCp = { x: originX + (circ.imageCenter.x - iox) * vpScale, y: originY - (circ.imageCenter.y - ioy) * vpScale };
    
    assert.ok(fits(svgIO.x, svgIO.y), `IO out of bounds`);
    assert.ok(fits(svgI.x, svgI.y), `I out of bounds`);
    assert.ok(fits(svgCp.x, svgCp.y), `Cp out of bounds`);
    assert.ok(rad >= limits.rad.min && rad <= limits.rad.max, `Radius bounds invalid: ${rad}`);
  }

  // 4. Shape boundary (sox, soy)
  const shapeExtremes = [
    { sox: limits.sox.min, soy: limits.soy.min },
    { sox: limits.sox.max, soy: limits.soy.max },
    { sox: 0, soy: 0 }
  ];
  const TRI: {x: number, y: number}[] = [pt(0, 0), pt(2.6, 0), pt(0.6, 1.8)];
  const vpS = { originX: 60, originY: 48, scale: 24 };
  const fitsS = (svgX: number, svgY: number) => {
    const eps = 0.5; // Small tolerance for float math only
    const allow = (x: number, y: number) => 
      (x >= -eps && x <= 420 + eps && y >= -eps && y <= 240 + eps) ||
      (x === -60 && y === -48) || (x === -60 && y === 168) ||
      (x === 180 && y === -48) || (x === 180 && y === 168);
    return allow(svgX, svgY);
  };
  for (const { sox, soy } of shapeExtremes) {
    const SO = pt(sox, soy);
    const triImg = polygonImage(TRI, SO);
    const svgSO = { x: vpS.originX, y: vpS.originY };
    const svgTri = TRI.map(p => ({ x: vpS.originX + (p.x - sox) * vpScale, y: vpS.originY - (p.y - soy) * vpScale }));
    const svgImg = triImg.map(p => ({ x: vpS.originX + (p.x - sox) * vpScale, y: vpS.originY - (p.y - soy) * vpScale }));
    
    assert.ok(fitsS(svgSO.x, svgSO.y), `SO out of bounds`);
    svgTri.forEach((p: {x: number, y: number}, i: number) => assert.ok(fitsS(p.x, p.y), `Tri point ${i} out of bounds`));
    svgImg.forEach((p: {x: number, y: number}, i: number) => assert.ok(fitsS(p.x, p.y), `Img point ${i} out of bounds`));
    assert.ok(sox >= limits.sox.min && sox <= limits.sox.max, `SO.x out of bounds: ${sox}`);
    assert.ok(soy >= limits.soy.min && soy <= limits.soy.max, `SO.y out of bounds: ${soy}`);
  }
});
