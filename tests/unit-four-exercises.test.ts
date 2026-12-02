import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import bank from "../src/content/unit-exercises/unit-4.json";
import frozen from "./fixtures/unit-three-legacy-sha256.json";
import { validateUnitExercises, gradeUnitExercise } from "../src/lib/unit-exercises";
import { gradeUnitFourText, type UnitFourExercise } from "../src/lib/unit-four-exercises";
import { unitFourFigures, UNIT_FOUR_FIGURE_IDS } from "../src/lib/unit-four-figures";
import { areCollinear, areParallel, arePerpendicular, dist, midpoint, polygonArea, reflectPoint, type Pt } from "../src/lib/geometry-core";

const data = validateUnitExercises(bank, "unit-exercises/unit-4.json");
const exercises = data.exercises as UnitFourExercise[];
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);

test("24 source questions are registered in exact order with all 52 response areas", () => {
  assert.deepEqual(exercises.map(e => e.number), Array.from({ length: 24 }, (_, i) => i + 1));
  assert.deepEqual(exercises.map(e => e.fields.length), [4,2,2,4,1,1,3,4,4,1,1,1,3,5,1,1,4,1,1,1,1,1,4,1]);
  assert.equal(exercises.flatMap(e => e.fields).length, 52);
  assert.equal(exercises.flatMap(e => e.fields).filter(f => f.type === "construction").length, 30);
  assert.equal(exercises.flatMap(e => e.fields).filter(f => f.type === "proof").length, 17);
  assert.equal(exercises.flatMap(e => e.fields).filter(f => f.type === "text").length, 5);
  for (const e of exercises) {
    assert.match(e.key, /^u4-\d{2}$/);
    assert.match(e.source, /صفحة (78|79|80|81|82|83|84)/);
    assert.ok(e.hints.length >= 2);
    assert.ok(e.solution.steps.length >= 3);
    for (const f of e.fields) assert.ok(f.review.length >= 3, `${e.key}-${f.key}`);
  }
});

test("Strict unit-4 validation rejects a lost exercise, branch, answer or identity", () => {
  const mutations = [
    (x: typeof bank) => { x.exercises.pop(); },
    (x: typeof bank) => { x.exercises[12].fields.pop(); },
    (x: typeof bank) => { x.exercises[0].number = 7; },
    (x: typeof bank) => { Object.assign(x.exercises[0].expected, { p2: "إجابة خاطئة" }); },
    (x: typeof bank) => { x.exercises[20].fields[0].review = ["خطوة وحيدة"]; },
    (x: typeof bank) => { x.unitId = 3; },
  ];
  for (const mutate of mutations) {
    const copy = structuredClone(bank); mutate(copy); assert.throws(() => validateUnitExercises(copy));
  }
});

test("Short answers are exact and proofs/constructions never report automatic correctness", () => {
  for (const e of exercises) for (const f of e.fields) {
    if (f.type === "text") {
      for (const answer of f.accepted ?? []) assert.equal(gradeUnitFourText(f, answer), true, `${e.key}-${f.key}: ${answer}`);
      assert.equal(gradeUnitFourText(f, "إجابة غير صحيحة"), false);
    } else assert.equal(gradeUnitFourText(f, "برهان طويل لكنه غير مثبت"), null);
  }
  assert.throws(() => gradeUnitExercise(data.exercises[0], {}));
});

test("Q19 image semicircle is on the opposite side of its original", () => {
  const q = exercises.find(e => e.key === "u4-19")!;
  assert.match(q.fields[0].review.join(" "), /الجهة المقابلة لنصف الدائرة الأصلي، أسفل CD/);
});

test("Q23 central-symmetry checks refer to the central image, not the axial image", () => {
  const q = exercises.find(e => e.key === "u4-23")!;
  for (const field of q.fields.slice(2)) {
    const review = field.review.join(" ");
    assert.match(review, /F″/);
    assert.doesNotMatch(review, /(?:OA|OB|AA|BB)'/);
  }
});

test("Every exercise has a registered diagram, including dedicated multi-panel figures", () => {
  const figures = unitFourFigures();
  assert.equal(figures.length, 18);
  assert.deepEqual(UNIT_FOUR_FIGURE_IDS, Array.from({ length: 24 }, (_, i) => `u4-${String(i + 1).padStart(2, "0")}`));
  for (const e of exercises) assert.ok(UNIT_FOUR_FIGURE_IDS.includes(e.figure as string), e.figure);
});

test("Point-image constructions are exact reflections, with centre as midpoint", () => {
  const byId = new Map(unitFourFigures().map(f => [f.id, f]));
  for (const id of ["u4-05", "u4-06", "u4-11", "u4-12", "u4-13", "u4-15", "u4-18", "u4-19", "u4-20", "u4-21", "u4-22", "u4-23"]) {
    const f = byId.get(id)!;
    const O = f.points.O;
    const names = Object.keys(f.points).filter(k => k.endsWith("p") && !k.endsWith("pp"));
    for (const name of names) {
      const original = name.slice(0, -1);
      if (!f.points[original]) continue;
      const p = f.points[original], image = f.points[name];
      assert.ok(areCollinear(p, O, image), `${id} ${name} collinearity`);
      assert.ok(dist(O, midpoint(p, image)) < 1e-8, `${id} ${name} midpoint`);
      assert.deepEqual(reflectPoint(p, O), image);
    }
  }
});

test("Q14 trapezium matches printed dimensions", () => {
  const f = unitFourFigures().find(x => x.id === "u4-14")!.points;
  assert.ok(areParallel(f.A, f.B, f.D, f.C));
  close(dist(f.A, f.B), 2);
  close(dist(f.A, f.D), 2.5);
  close(dist(f.C, f.D), 5);
  close((f.A.x - f.D.x) / dist(f.A, f.D), 0.5);
});

test("Q15 has an isosceles triangle and a separate right triangle", () => {
  const f = unitFourFigures().find(x => x.id === "u4-15")!.points;
  close(dist(f.A, f.B), dist(f.A, f.D));
  assert.ok(arePerpendicular(f.D, f.C, f.C, f.B));
});

test("Q19 semicircle and rectangle have the source dimensions", () => {
  const f = unitFourFigures().find(x => x.id === "u4-19")!.points;
  close(dist(f.B, f.C), 2);
  close(dist(f.D, f.C), 3);
  close(dist(f.D, f.E), 3);
  close(dist(f.D, f.O), 1.5);
  close(dist(f.C, f.O), 1.5);
  assert.ok(arePerpendicular(f.A, f.B, f.B, f.C));
});

test("Q20 compass arc intersects each pre-drawn image side at the unique reflected point", () => {
  const p = unitFourFigures().find(x => x.id === "u4-20")!.points;
  // Each original point lies strictly inside its segment, with the corresponding endpoints reversed by the half-turn.
  for (const [point, start, end, startImage, endImage] of [
    [p.A,p.U,p.W,p.Up,p.Wp], [p.B,p.V,p.W,p.Vp,p.Wp], [p.C,p.U,p.V,p.Up,p.Vp],
  ]) {
    assert.ok(areCollinear(start, point, end));
    const t = dist(start, point) / dist(start, end);
    assert.ok(t > 0 && t < 1);
    close(dist(reflectPoint(start,p.O),startImage),0);
    close(dist(reflectPoint(end,p.O),endImage),0);
    const intersection = {x:startImage.x + t*(endImage.x-startImage.x), y:startImage.y + t*(endImage.y-startImage.y)};
    close(dist(startImage,intersection),dist(start,point));
    close(dist(intersection,reflectPoint(point,p.O)),0);
    // On the segment x(t) = startImage + t(endImage-startImage), distance from startImage is t times its length: t is unique.
  }
});

test("Q21 source marks imply a hexagon of area 9 cm²", () => {
  const f = unitFourFigures().find(x => x.id === "u4-21")!.points;
  close(dist(f.O, f.A), 2); close(dist(f.O, f.D), 1.5);
  close(dist(f.B, f.D), dist(f.D, f.O));
  assert.ok(arePerpendicular(f.A, f.C, f.B, f.Bp));
  close(polygonArea([f.A, f.Bp, f.Dp, f.C, f.B, f.D]), 9);
});

test("Q22 source correspondences imply E, D and H are collinear", () => {
  const f = unitFourFigures().find(x => x.id === "u4-22")!.points;
  assert.deepEqual(reflectPoint(f.A, f.I), f.D);
  assert.deepEqual(reflectPoint(f.B, f.I), f.E);
  assert.deepEqual(reflectPoint(f.B, f.O), f.D);
  assert.deepEqual(reflectPoint(f.A, f.O), f.H);
  assert.ok(areCollinear(f.E, f.D, f.H));
});

test("Q2 case 2: a half-turn reverses the sail's side relative to the mast", () => {
  // The conclusion uses only relative side, not guessed textbook measurements or a new center.
  const O = {x: 0.4, y: 2}, mast = {x: 3, y: 5}, sail = {x: 2, y: 5};
  assert.ok(sail.x < mast.x);
  const mastImage = reflectPoint(mast, O), sailImage = reflectPoint(sail, O);
  assert.ok(sailImage.x > mastImage.x);
  const review = exercises[1].fields[1].review.join(" ");
  assert.match(review, /غير متناظرين/);
  assert.match(review, /السارية/);
  assert.match(review, /صياغة السؤال/);
});

test("Q21 has two independent area decompositions", () => {
  const f = unitFourFigures().find(x => x.id === "u4-21")!.points;
  const pieces = [[f.A,f.O,f.Bp],[f.B,f.O,f.C],[f.A,f.O,f.D],[f.C,f.O,f.Dp]];
  close(pieces.reduce((total, tri) => total + polygonArea(tri), 0), 9);
  const enclosing = polygonArea([f.A,f.Bp,f.C,f.B]);
  close(enclosing - polygonArea([f.A,f.B,f.D]) - polygonArea([f.C,f.Bp,f.Dp]), 9);
});

test("Q22 figure really has the three printed angles", () => {
  const f = unitFourFigures().find(x => x.id === "u4-22")!.points;
  const angle = (a: Pt, v: Pt, b: Pt) => {
    const u = {x:a.x-v.x,y:a.y-v.y}, w = {x:b.x-v.x,y:b.y-v.y};
    return Math.acos((u.x*w.x+u.y*w.y)/(Math.hypot(u.x,u.y)*Math.hypot(w.x,w.y))) * 180 / Math.PI;
  };
  close(angle(f.B,f.A,f.C),65); close(angle(f.A,f.B,f.C),40); close(angle(f.F,f.D,f.G),75);
  close(angle(f.E,f.D,f.F) + angle(f.F,f.D,f.G) + angle(f.G,f.D,f.H), 180);
});

test("Q10 illustrative triangle and Q23 right angles use exact geometry", () => {
  const figs = new Map(unitFourFigures().map(f => [f.id,f.points]));
  const a = figs.get("u4-10")!;
  close(dist(a.D,a.F),2.7); close(dist(a.D,a.E),4.3); close(dist(a.E,a.F),5);
  const b = figs.get("u4-23")!;
  assert.ok(arePerpendicular(b.B,b.A,b.A,b.D));
  assert.ok(arePerpendicular(b.A,b.D,b.D,b.C));
  assert.ok(areCollinear(b.L,b.O,b.R));
});

test("Q7 retains the printed three digits and Q13 introduces no extra centre", () => {
  assert.match(exercises[6].solution.final, /الأرقام/);
  const fig = unitFourFigures().find(x => x.id === "u4-13")!;
  assert.deepEqual(Object.keys(fig.points).sort(), ["A","B","C"]);
  assert.ok(!fig.caption.includes("2.5"));
});

test("Q18 semicircle diameters and Q24 midpoint marks reflect source incidence", () => {
  const figures = new Map(unitFourFigures().map(f => [f.id, f]));
  const q18=figures.get("u4-18")!;
  close(dist(q18.points.M,q18.points.D),dist(q18.points.M,q18.points.C));
  close(dist(q18.points.N,q18.points.A),dist(q18.points.N,q18.points.B));
  assert.equal(q18.primitives.filter(p=>p.kind === "arc").length,2);
  const f=figures.get("u4-24")!.points;
  for (const [a,b] of [[f.A,f.D],[f.B,f.E],[f.C,f.F]]) close(dist(midpoint(a,b),f.O2),0);
  close(dist(midpoint(f.G,f.L),f.O1),0);
  close(dist(midpoint(f.I,f.J),f.O1),0);
  assert.ok(dist(midpoint(f.H,f.K),f.O1)>0.1);
});

test("Frozen lessons, previous unit data, shared styles and notebook remain byte-identical", () => {
  for (const [path, sha] of Object.entries(frozen)) assert.equal(createHash("sha256").update(readFileSync(path)).digest("hex"), sha, path);
});
