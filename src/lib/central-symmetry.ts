// مكتبة الدرس الرابع عشر: التناظر المركزي (الوحدة الرابعة — الصفحات 68–70)
// نماذج إقليدية دقيقة: كل نظير يُبنى بـ reflectPoint (دوران نصف دورة حول O) لا بالرسم التقريبي.
import {
  angleDeg,
  areCollinear,
  areParallel,
  dist,
  isMidpoint,
  midpoint,
  pt,
  reflectPoint,
  rotatePoint,
  type Pt,
} from "@/lib/geometry-core";

export const CENTRAL_FIGURE_KINDS = [
  "csRecallMirror",
  "csRecallRectangle",
  "csRecallTriangles",
  "csLaunchZ",
  "csLaunchSeven",
  "csLaunchE",
  "csLaunchSyria",
  "csDefinition",
  "csExampleTrapezoid",
  "csCheckHouse",
  "csTrainPentagon",
] as const;

export type CentralFigureKind = (typeof CENTRAL_FIGURE_KINDS)[number];

export const CENTRAL_STUDIO_MODES = ["full", "rotate", "point", "shape"] as const;
export type CentralStudioMode = (typeof CENTRAL_STUDIO_MODES)[number];

export const CENTRAL_FIGURE_SOURCES: Record<CentralFigureKind, { page: number; title: string }> = {
  csRecallMirror: { page: 68, title: "تذكّر — الشكلان الأزرقان والمستقيم الأحمر (سؤال 1)" },
  csRecallRectangle: { page: 68, title: "تذكّر — المستقيم الأحمر محور تناظر للمستطيل الأخضر (سؤال 2)" },
  csRecallTriangles: { page: 68, title: "تذكّر — المثلثان والتدوير 180° (سؤال 3)" },
  csLaunchZ: { page: 69, title: "انطلاقة نشطة — الحرف Z من الوضع ① إلى الوضع ②" },
  csLaunchSeven: { page: 69, title: "انطلاقة نشطة — الرقم 7 والزاوية من الوضع ① إلى الوضع ②" },
  csLaunchE: { page: 69, title: "انطلاقة نشطة — الحرف E من الوضع ① إلى الوضع ②" },
  csLaunchSyria: { page: 69, title: "انطلاقة نشطة — كلمة SYRIA ومركز التناظر" },
  csDefinition: { page: 69, title: "تعلّم — الشكلان F و F' ومركز التناظر O" },
  csExampleTrapezoid: { page: 70, title: "مثال — شبه المنحرف ABCD ونظيره A'B'C'D' بالنسبة إلى O" },
  csCheckHouse: { page: 70, title: "تحقّق من فهمك — الشكلان والورق الشفاف بالنسبة إلى O" },
  csTrainPentagon: { page: 70, title: "تدريب — الشكلان ABCDE و MNQRF متناظران بالنسبة إلى O" },
};

/** مضلّع L غير متماثل يُستعمل في تذكّر التناظر المحوري: المرآة تعكسه، والدوران 180° يقلبه. */
export const L_SHAPE: readonly Pt[] = [pt(0, 0), pt(1.1, 0), pt(1.1, 0.45), pt(0.45, 0.45), pt(0.45, 1.1), pt(0, 1.1)];

/** انعكاس مضلّع عبر مستقيم عمودي x = axisX (للعرض فقط؛ النظير المركزي يُبنى بـ reflectPoint). */
export function mirrorAcrossVertical(poly: readonly Pt[], axisX: number): Pt[] {
  return poly.map(p => pt(2 * axisX - p.x, p.y));
}

/** مثلث قائم غير متساوي الساقين يُستعمل في تذكّر الدوران. */
export const TRIANGLE_SHAPE: readonly Pt[] = [pt(0, 0), pt(1.3, 0), pt(0.25, 1.0)];

/** ص 68 س1: ثلاثة أزواج — (1) مرآة صحيحة، (2) إزاحة (ليست مرآة)، (3) دوران 180° (ليست مرآة).
 * إحداثيات محلية لكل لوحة (اللوحات تُرسم بإزاحة SVG): الشكل الأيسر x∈[0,1.1]،
 * والمحور x=1.5 بين الشكلين، والشكل الثاني x∈[2.2,3.3] داخل اللوحة. */
export const RECALL_MIRROR = (() => {
  const axisX = 1.5;
  const left = L_SHAPE.map(p => pt(p.x, p.y));
  const mirrored = mirrorAcrossVertical(L_SHAPE, axisX);
  const shifted = L_SHAPE.map(p => pt(p.x + 2.2, p.y));
  // مركز الدوران منتصف المسافة بين الشكلين (1.65,0.55) ليقع النظير في اللوحة الثالثة.
  const rotated = L_SHAPE.map(p => reflectPoint(p, pt(1.65, 0.55)));
  return { axisX, left, mirrored, shifted, rotated };
})();

/** ص 68 س2: مستطيل أخضر 3×1.8؛ المستقيمات الحمراء في اللوحات الثلاث. */
export const RECALL_RECTANGLE = (() => {
  const rect = [pt(0, 0), pt(3, 0), pt(3, 1.8), pt(0, 1.8)];
  const midH = [pt(-0.4, 0.9), pt(3.4, 0.9)];
  const midV = [pt(1.5, -0.4), pt(1.5, 2.2)];
  // امتدادا القطرين يمران برأسي المستطيل فعلًا (ميل ±1.8/3)، لا بخطين تقريبيين.
  const diag1 = [pt(-0.4, -0.24), pt(3.4, 2.04)];
  const diag2 = [pt(-0.4, 2.04), pt(3.4, -0.24)];
  return { rect, midH, midV, diag1, diag2 };
})();

/** ص 68 س3: ثلاثة أزواج مثلثات — (1) دوران 180° صحيح، (2) مرآة، (3) إزاحة.
 * كل زوج بإحداثيات محلية x∈[0,3.3] داخل لوحته؛ الرسم يزيح اللوحتين 2 و3 بـ SVG. */
export const RECALL_TRIANGLES = (() => {
  const center = pt(1.6, 0.5);
  const t1 = TRIANGLE_SHAPE.map(p => pt(p.x, p.y));
  const t1r = TRIANGLE_SHAPE.map(p => reflectPoint(p, center));
  const t2 = TRIANGLE_SHAPE.map(p => pt(p.x, p.y));
  const t2m = mirrorAcrossVertical(t2, 1.65);
  const t3 = TRIANGLE_SHAPE.map(p => pt(p.x, p.y));
  const t3s = TRIANGLE_SHAPE.map(p => pt(p.x + 1.6, p.y + 0.9));
  return { center, t1, t1r, t2, t2m, t3, t3s };
})();

/** ص 69: الحرف Z — خط متكسّر من 4 رؤوس؛ ② نظير ① بدوران نصف دورة حول المركز الأحمر. */
export const LAUNCH_Z = (() => {
  const z1 = [pt(0, 1.6), pt(1.6, 1.6), pt(0, 0), pt(1.6, 0)];
  const O = pt(0.8, 0.8);
  const z2 = z1.map(p => reflectPoint(p, O));
  return { z1, z2, O };
})();

/** ص 69: الرقم 7 (خطان) والزاوية (شعاعان)؛ النظير بدوران نصف دورة. */
export const LAUNCH_SEVEN = (() => {
  const seven = [pt(0, 1.6), pt(1.6, 1.6), pt(0.5, 0)];
  const angle = [pt(0, 0), pt(1.5, 0.25), pt(0.35, 1.1)];
  const O = pt(0.8, 0.8);
  const seven2 = seven.map(p => reflectPoint(p, O));
  const angle2 = angle.map(p => reflectPoint(p, O));
  return { seven, seven2, angle, angle2, O };
})();

/** ص 69: الحرف E — عمود وثلاثة أذرع؛ النظير بدوران نصف دورة. */
export const LAUNCH_E = (() => {
  const e1 = [pt(0, 0), pt(0, 1.6), pt(1.2, 1.6), pt(0, 1.6), pt(0, 0.8), pt(0.9, 0.8), pt(0, 0.8), pt(0, 0), pt(1.2, 0)];
  const O = pt(0.6, 0.8);
  const e2 = e1.map(p => reflectPoint(p, O));
  return { e1, e2, O };
})();

/** ص 69: كلمة SYRIA مع مركز التناظر (النص يُرسم كنص؛ المركز نقطة رياضية). */
export const LAUNCH_SYRIA = { O: pt(0, 0) } as const;

/** ص 69 تعلّم: الشكل F (نوتة موسيقية مبسّطة) ونظيره F' بدوران نصف دورة حول O. */
export const DEFINITION_F = (() => {
  const O = pt(0, 0);
  // F: ساق عمودية + عارضة علوية + رأس بيضوي (نقطة) — يُمثَّل بمضلّع + دائرة في الرسم.
  const poly = [pt(-1.6, 0.9), pt(-1.6, -0.9), pt(-1.15, -0.9), pt(-1.15, 0.35), pt(-0.55, 0.35), pt(-0.55, 0.9)];
  const head = pt(-1.6, -0.9);
  const poly2 = poly.map(p => reflectPoint(p, O));
  const head2 = reflectPoint(head, O);
  return { O, poly, head, poly2, head2 };
})();

/** ص 70 مثال: شبه المنحرف ABCD مع AB=3 و AD=1 (سم)؛ A'B'C'D' نظيره بالنسبة إلى O. */
export const EXAMPLE_TRAPEZOID = (() => {
  const A = pt(0, 1);
  const B = pt(3, 1);
  const D = pt(0, 0);
  const C = pt(1.8, 0);
  // M نقطة داخل [DC] كما في الرسم، لكن المصدر لا يقول إنها منتصفه.
  const M = pt(D.x + 0.25 * (C.x - D.x), D.y + 0.25 * (C.y - D.y));
  const O = pt(1.9, -0.9);
  const Ap = reflectPoint(A, O);
  const Bp = reflectPoint(B, O);
  const Cp = reflectPoint(C, O);
  const Dp = reflectPoint(D, O);
  const Mp = reflectPoint(M, O);
  return { A, B, C, D, M, O, Ap, Bp, Cp, Dp, Mp };
})();

/** ص 70 تحقّق: بيت (مستطيل + مثلث سقف) ونظيره بدوران نصف دورة حول O. */
export const CHECK_HOUSE = (() => {
  const O = pt(0, 0);
  const rect = [pt(-2.2, -0.6), pt(-0.6, -0.6), pt(-0.6, 0.5), pt(-2.2, 0.5)];
  const roof = [pt(-2.2, 0.5), pt(-0.6, 0.5), pt(-1.4, 1.2)];
  const rect2 = rect.map(p => reflectPoint(p, O));
  const roof2 = roof.map(p => reflectPoint(p, O));
  return { O, rect, roof, rect2, roof2 };
})();

/** ص 70 تدريب: الخماسي ABCDE (AB=4؟ لا — AB أفقي، BC عمودي=3، CD=5، زاوية D=135°) ونظيره MNQRF. */
export const TRAIN_PENTAGON = (() => {
  // ABCDE: A(0,2) B(4,2) C(4,0) D(-1,0) E(-1.6,1) — تحقق: AB=4، BC=2؟ النص: BC=3 و CD=5.
  // نضبط: A(0,2), B(4,2) => AB=4؛ C(4,-1) => BC=3؛ D(-1,-1) => CD=5؛ E على امتداد؟ زاوية D=135°.
  // E = D + (DE)*dir(180-45=135° من D باتجاه E)؟ زاوية CDE عند D بين CD و DE تساوي 135°.
  // CD اتجاه من D إلى C: (5,0) شرق. DE يجب أن يميل 135° فوق CD: اتجاه 135° من الشرق.
  // نختار DE=2.2: E = D + 2.2*(cos135, sin135) = (-1-1.556, -1+1.556) = (-2.556, 0.556).
  const A = pt(0, 2);
  const B = pt(4, 2);
  const C = pt(4, -1);
  const D = pt(-1, -1);
  const E = pt(D.x + 2.2 * Math.cos((135 * Math.PI) / 180), D.y + 2.2 * Math.sin((135 * Math.PI) / 180));
  // يضع الشكلين على جانبي O كما في الرسم المطبوع، من دون تغيير الأطوال المعطاة.
  const O = pt(4.5, 0.5);
  const N = reflectPoint(A, O);
  const Q = reflectPoint(B, O);
  const R = reflectPoint(C, O);
  const F = reflectPoint(D, O);
  const M = reflectPoint(E, O);
  return { A, B, C, D, E, O, M, N, Q, R, F };
})();

/** يبني شكلًا ونظيره المركزي لأي مضلّع ومركز — يُستعمل في المختبر لضمان تطابق الرسم مع الحساب. */
export function buildCentralPair(poly: readonly Pt[], center: Pt) {
  const image = poly.map(p => reflectPoint(p, center));
  return { poly, image, center };
}

/** يتحقق من أن كل نقطة في الصورة هي نظير المقابلة لها (دوران 180°). */
export function isCentralPair(poly: readonly Pt[], image: readonly Pt[], center: Pt, eps = 1e-9): boolean {
  if (poly.length !== image.length) return false;
  return poly.every((p, i) => dist(reflectPoint(p, center), image[i]) < eps);
}

/** دوران نقطة بزاوية تعسّفية حول المركز — للمختبر (إظهار أن 180° فقط تطابق). */
export function rotateAround(p: Pt, center: Pt, deg: number): Pt {
  return rotatePoint(p, center, deg);
}

/** خصائص التناظر المركزي المحفوظة: الأطوال والزوايا والمساحات والتوازي والاستقامة. */
export function centralInvariants(poly: readonly Pt[], center: Pt) {
  const image = poly.map(p => reflectPoint(p, center));
  const sideLengths = poly.map((p, i) => dist(p, poly[(i + 1) % poly.length]));
  const imageLengths = image.map((p, i) => dist(p, image[(i + 1) % image.length]));
  const angles = poly.map((p, i) => angleDeg(poly[(i + poly.length - 1) % poly.length], p, poly[(i + 1) % poly.length]));
  const imageAngles = image.map((p, i) => angleDeg(image[(i + image.length - 1) % image.length], p, image[(i + 1) % image.length]));
  const collinear = poly.map((p, i) => areCollinear(p, center, image[i]));
  const midpoints = poly.map((p, i) => isMidpoint(center, p, image[i]));
  const parallel = poly.map((p, i) => {
    const j = (i + 1) % poly.length;
    return areParallel(poly[i], poly[j], image[i], image[j]);
  });
  return { image, sideLengths, imageLengths, angles, imageAngles, collinear, midpoints, parallel };
}
