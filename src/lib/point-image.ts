// مكتبة الدرس الخامس عشر: إيجاد النظير بالنسبة إلى نقطة (الوحدة الرابعة — الصفحات 71–74)
// كل نظير يُبنى بـ reflectPoint؛ الإنشاءات تُتحقق بالمنتصف والتوازي والتساوي.
import {
  angleDeg,
  areCollinear,
  areParallel,
  dist,
  midpoint,
  dot,
  vec,
  pt,
  reflectPoint,
  type Pt,
} from "@/lib/geometry-core";

export const POINT_FIGURE_KINDS = [
  "piLaunchGrid",
  "piTable",
  "piExampleTriangle",
  "piExampleTriangleSolution",
  "piExamplePentagon",
  "piExamplePentagonSolution",
  "piTrainGrid",
  "piTrainLine",
  "piTrainRay",
  "piTrainCircle",
  "piTrainCirclePoints",
] as const;

export type PointFigureKind = (typeof POINT_FIGURE_KINDS)[number];

export const POINT_STUDIO_MODES = ["full", "point", "line", "circle", "shape"] as const;
export type PointStudioMode = (typeof POINT_STUDIO_MODES)[number];

export const POINT_FIGURE_SOURCES: Record<PointFigureKind, { page: number; title: string }> = {
  piLaunchGrid: { page: 71, title: "انطلاقة نشطة — الشكل ABCDEF على الشبكة ومركز O" },
  piTable: { page: 72, title: "تعلّم — نظير الدائرة والقطعة ونصف المستقيم والمستقيم" },
  piExampleTriangle: { page: 72, title: "مثال — المثلث ABC ونصف الدائرة التي قطرها BC ومركزها I" },
  piExampleTriangleSolution: { page: 72, title: "مثال — الحل: المثلث A'B'C' ونصف الدائرة التي مركزها I' وقطرها B'C'" },
  piExamplePentagon: { page: 73, title: "مثال — الشكل ABCDE مع DE=3 و AE=2 و AB=4 و BC=2 والزاوية 30°" },
  piExamplePentagonSolution: { page: 73, title: "مثال — الحل: نظير الشكل بالنسبة إلى D" },
  piTrainGrid: { page: 74, title: "تدريب 1 — نظيرات النقاط A و B و C بالنسبة إلى O على الشبكة" },
  piTrainLine: { page: 74, title: "تدريب 2 — نظير المستقيم d بالنسبة إلى O في الحالتين" },
  piTrainRay: { page: 74, title: "تدريب 3 — نظير نصف المستقيم AX بالنسبة إلى O في الحالتين" },
  piTrainCircle: { page: 74, title: "تدريب 4 — نظير الدائرة التي مركزها O بالنسبة إلى O' في الحالات الثلاث" },
  piTrainCirclePoints: { page: 74, title: "تدريب 5 — دائرة مركزها O والنقاط A وB وC على محيطها" },
};

/** ص 71: شكل ABCDEF على شبكة إحداثيات صحيحة؛ الرسم التمهيدي يعرض الأصل فقط ليكمل الطالب إنشاء الصور. */
export const LAUNCH_GRID = (() => {
  const A = pt(-1, -3);
  const B = pt(-6, -3);
  const C = pt(-7, -1);
  const D = pt(-6, -1);
  const E = pt(-5, -2);
  const F = pt(-3, -2);
  const O = pt(0, 0);
  const poly = [A, B, C, D, E, F];
  const image = poly.map(p => reflectPoint(p, O));
  return { A, B, C, D, E, F, O, poly, image };
})();

/** ص 72 مثال: المثلث ABC مع I مركز نصف الدائرة التي قطرها BC. */
export const EXAMPLE_TRIANGLE = (() => {
  const B = pt(1.5, 1.2);
  const C = pt(-1.5, 0);
  const A = pt(2.2, 0);
  const I = midpoint(B, C);
  const O = pt(0, -1.6);
  const Ap = reflectPoint(A, O);
  const Bp = reflectPoint(B, O);
  const Cp = reflectPoint(C, O);
  const Ip = reflectPoint(I, O);
  return { A, B, C, I, O, Ap, Bp, Cp, Ip };
})();

/** ص 73 مثال: الشكل ABCDE مع AB=4 و AE=2 و DE=3 و BC=2 والزاوية عند B تساوي 30°. */
export const EXAMPLE_PENTAGON = (() => {
  const A = pt(0, 0);
  const B = pt(4, 0);
  const E = pt(0, 2);
  const D = pt(3, 2);
  // C على شعاع من B يميل 30° فوق BA (BA غربًا): اتجاه 150° من الشرق.
  const C = pt(B.x + 2 * Math.cos((150 * Math.PI) / 180), B.y + 2 * Math.sin((150 * Math.PI) / 180));
  const center = D;
  const Ap = reflectPoint(A, center);
  const Bp = reflectPoint(B, center);
  const Cp = reflectPoint(C, center);
  const Ep = reflectPoint(E, center);
  return { A, B, C, D, E, Ap, Bp, Cp, Ep, center };
})();

/** ص 74 تدريب 1: نقاط صحيحة على شبكة؛ الصور محسوبة للاختبار ولا تعرضها بطاقة السؤال. */
export const TRAIN_GRID = (() => {
  const O = pt(0, 0);
  const A = pt(1, 1);
  const B = pt(2, -2);
  const C = pt(-1, -2);
  const Ap = reflectPoint(A, O);
  const Bp = reflectPoint(B, O);
  const Cp = reflectPoint(C, O);
  return { A, B, C, O, Ap, Bp, Cp };
})();

/** ص 74 تدريب 2: المستقيم d في الحالتين (O خارج d / O على d). */
export const TRAIN_LINE = (() => {
  const d1a = pt(-2.5, 0.8);
  const d1b = pt(2.5, -0.8);
  const O1 = pt(0.5, 0.9);
  const d2a = pt(-2.5, -0.8);
  const d2b = pt(2.5, 0.8);
  const O2 = pt(0, 0);
  const d1aP = reflectPoint(d1a, O1);
  const d1bP = reflectPoint(d1b, O1);
  const d2aP = reflectPoint(d2a, O2);
  const d2bP = reflectPoint(d2b, O2);
  return { d1a, d1b, O1, d1aP, d1bP, d2a, d2b, O2, d2aP, d2bP };
})();

/** ص 74 تدريب 3: نصف المستقيم AX في الحالتين (O خارج / O على نصف المستقيم). */
export const TRAIN_RAY = (() => {
  const A1 = pt(2.5, 0.8);
  const X1 = pt(-2.5, -0.8);
  const O1 = pt(-1.5, 1.2);
  const A2 = pt(2.5, 0.8);
  const X2 = pt(-2.5, -0.8);
  const O2 = pt(0, 0);
  const A1p = reflectPoint(A1, O1);
  const X1p = reflectPoint(X1, O1);
  const A2p = reflectPoint(A2, O2);
  const X2p = reflectPoint(X2, O2);
  return { A1, X1, O1, A1p, X1p, A2, X2, O2, A2p, X2p };
})();

/** ص 74 تدريب 4: الدائرة التي مركزها O ونظيرها بالنسبة إلى O' (ثلاث حالات: O' على الدائرة / خارجها / داخلها). */
export const TRAIN_CIRCLE = (() => {
  const O = pt(0, 0);
  const r = 1.6;
  const cases = [
    { Op: pt(-0.96, 1.28), label: "①" }, // |OO'|=r: upper-left point on the circle.
    { Op: pt(-1.44, 1.92), label: "②" }, // |OO'|>r: upper-left point outside.
    { Op: pt(-0.48, 0.64), label: "③" }, // |OO'|<r: upper-left point inside.
  ];
  return { O, r, cases };
})();

/** ص 74 تدريب 5: الدائرة مركزها O (وهو أيضًا مركز التناظر)، والنقاط A وB وC على محيطها. */
export const TRAIN_CIRCLE_POINTS = (() => {
  const O = pt(0, 0);
  const r = 2.5;
  const A = pt(2, 1.5);
  const B = pt(-1.5, 2);
  const C = pt(-2, 1.5);
  const Ap = reflectPoint(A, O);
  const Bp = reflectPoint(B, O);
  const Cp = reflectPoint(C, O);
  return { O, center: O, r, A, B, C, Ap, Bp, Cp };
})();

/** نظير نقطة بالنسبة إلى مركز — القاعدة الأساسية. */
export function pointImage(p: Pt, center: Pt): Pt {
  return reflectPoint(p, center);
}

/** نظير قطعة مستقيمة: نظيرا الطرفين؛ الطول محفوظ والتوازي محفوظ. */
export function segmentImage(a: Pt, b: Pt, center: Pt) {
  const ap = reflectPoint(a, center);
  const bp = reflectPoint(b, center);
  return { a, b, ap, bp, length: dist(a, b), imageLength: dist(ap, bp), parallel: areParallel(a, b, ap, bp) };
}

/** نظير مستقيم: نظيرا نقطتين عليه؛ المستقيم النظير موازٍ للأصل. */
export function lineImage(a: Pt, b: Pt, center: Pt) {
  const ap = reflectPoint(a, center);
  const bp = reflectPoint(b, center);
  return { a, b, ap, bp, parallel: areParallel(a, b, ap, bp) };
}

/** نظير نصف مستقيم [AX): نظير A هو بداية النظير، ونظير X اتجاهه؛ النظير نصف مستقيم [A'X'). */
export function rayImage(a: Pt, x: Pt, center: Pt) {
  const ap = reflectPoint(a, center);
  const xp = reflectPoint(x, center);
  const original = vec(a, x);
  const image = vec(ap, xp);
  const length = dist(a, x);
  const imageLength = dist(ap, xp);
  return {
    a, x, ap, xp, length, imageLength,
    parallel: areParallel(a, x, ap, xp),
    directionReversed: length > 1e-9 && dot(original, image) < 0,
    centerOnSupportingLine: areCollinear(a, x, center),
  };
}

/** نظير دائرة: مركزها صورة المركز بالنسبة إلى مركز التناظر، ونصف قطرها نفسه. */
export function circleImage(center: Pt, r: number, symmetryCenter: Pt) {
  const imageCenter = reflectPoint(center, symmetryCenter);
  return { center, r, symmetryCenter, imageCenter, imageR: r };
}

/** نظير مضلّع: نظير كل رأس بالترتيب نفسه. */
export function polygonImage(poly: readonly Pt[], center: Pt): Pt[] {
  return poly.map(p => reflectPoint(p, center));
}

/** يتحقق من أن نظير شكل هو دوران نصف دورة: كل رأس يقابل نظيره عبر المركز. */
export function isPointImage(poly: readonly Pt[], image: readonly Pt[], center: Pt): boolean {
  if (poly.length !== image.length) return false;
  return poly.every((p, i) => dist(reflectPoint(p, center), image[i]) < 1e-9);
}

/** حسابات مثال ص 73: التحقق من الأطوال والزوايا المحفوظة. */
export function pentagonChecks() {
  const m = EXAMPLE_PENTAGON;
  return {
    ab: dist(m.A, m.B),
    ae: dist(m.A, m.E),
    de: dist(m.D, m.E),
    bc: dist(m.B, m.C),
    angleB: angleDeg(m.A, m.B, m.C),
    apBp: dist(m.Ap, m.Bp),
    apEp: dist(m.Ap, m.Ep),
    bpCp: dist(m.Bp, m.Cp),
    angleBp: angleDeg(m.Ap, m.Bp, m.Cp),
    dePrime: dist(m.Ep, m.D),
    isImage: isPointImage([m.A, m.B, m.C, m.D, m.E], [m.Ap, m.Bp, m.Cp, m.D, m.Ep], m.D),
  };
}
