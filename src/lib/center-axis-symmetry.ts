// مكتبة الدرس السادس عشر: مركز ومحاور التناظر (الوحدة الرابعة — الصفحات 75–77)
// تعريف مركز التناظر، جدول الأشكال المألوفة، والبحث عن المركز بالمنتصفات.
import {
  angleDeg,
  areCollinear,
  areParallel,
  arePerpendicular,
  dist,
  isMidpoint,
  midpoint,
  pt,
  reflectPoint,
  type Pt,
} from "@/lib/geometry-core";

export const CENTER_AXIS_FIGURE_KINDS = [
  "caLaunchCircles",
  "caDefinition",
  "caTableSquareRhombusRect",
  "caTableCircleTriangles",
  "caExample",
  "caCheck",
  "caTrainDigits",
  "caTrainShapes",
] as const;

export type CenterAxisFigureKind = (typeof CENTER_AXIS_FIGURE_KINDS)[number];

export const CENTER_AXIS_STUDIO_MODES = ["full", "classify", "find", "digits"] as const;
export type CenterAxisStudioMode = (typeof CENTER_AXIS_STUDIO_MODES)[number];

export const CENTER_AXIS_FIGURE_SOURCES: Record<CenterAxisFigureKind, { page: number; title: string }> = {
  caLaunchCircles: { page: 75, title: "انطلاقة نشطة — رسم نظيرة الدائرة (C) بالنسبة إلى O" },
  caDefinition: { page: 75, title: "تعريف — مركز التناظر: المستطيل وقطراه والنقطة O" },
  caTableSquareRhombusRect: { page: 75, title: "مراكز ومحاور تناظر الأشكال المألوفة — المربع والمعيّن والمستطيل" },
  caTableCircleTriangles: { page: 76, title: "مراكز ومحاور تناظر الأشكال المألوفة — الدائرة والمثلثان" },
  caExample: { page: 76, title: "مثال — الشكل المكوّن من مربع ومثلثين والتحقق من مركز التناظر" },
  caCheck: { page: 76, title: "تحقّق من فهمك — الشكل المكوّن من مستطيل ومثلثين قائمين متساويين" },
  caTrainDigits: { page: 77, title: "تدريب أولاً — الأرقام 0–9 ومراكز ومحاور التناظر" },
  caTrainShapes: { page: 77, title: "تدريب ثانياً — الشكلان ① و ② والتناظر المركزي" },
};

/** ص 75 انطلاقة: الدائرة (C) ومركزها ونظيرتها بالنسبة إلى O — ثلاث حالات (صحيحة/خاطئة). */
export const LAUNCH_CIRCLES = (() => {
  const C = pt(0, 0);
  const r = 1.1;
  const O = pt(1.4, 0.3);
  const Cp = reflectPoint(C, O);
  // الحالة الخاطئة 1: مركز النظير ليس نظير المركز (مُزاح عموديًا).
  const CpWrong1 = pt(Cp.x, Cp.y + 0.5);
  // الحالة الخاطئة 2: نصف قطر مختلف.
  return { C, r, O, Cp, CpWrong1, rWrong: r * 0.8 };
})();

/** ص 75 تعريف: المستطيل وقطراه المتقاطعان في O (مركز التناظر). */
export const DEFINITION_RECT = (() => {
  const A = pt(0, 0);
  const B = pt(3.2, 0);
  const C = pt(3.2, 1.6);
  const D = pt(0, 1.6);
  const O = midpoint(A, C);
  return { A, B, C, D, O };
})();

/** مربع: 4 محاور، مركز O. */
export const SQUARE = (() => {
  const O = pt(0, 0);
  const s = 1.4;
  const A = pt(-s, -s);
  const B = pt(s, -s);
  const C = pt(s, s);
  const D = pt(-s, s);
  return { A, B, C, D, O, axes: 4 };
})();

/** معيّن: محوران (القطرين)، مركز O. */
export const RHOMBUS = (() => {
  const O = pt(0, 0);
  const A = pt(-2.0, 0);
  const B = pt(0, 1.1);
  const C = pt(2.0, 0);
  const D = pt(0, -1.1);
  return { A, B, C, D, O, axes: 2 };
})();

/** مستطيل (غير مربع): محوران (منتصفا الضلعين)، مركز O. */
export const RECTANGLE = (() => {
  const O = pt(0, 0);
  const w = 1.8;
  const h = 0.9;
  const A = pt(-w, -h);
  const B = pt(w, -h);
  const C = pt(w, h);
  const D = pt(-w, h);
  return { A, B, C, D, O, axes: 2 };
})();

/** دائرة: كل مستقيم مار بالمركز محور، المركز نفسه مركز تناظر. */
export const CIRCLE = { O: pt(0, 0), r: 1.5, axes: Infinity } as const;

/** مثلث متساوي الأضلاع: 3 محاور، لا مركز تناظر. */
export const EQUILATERAL = (() => {
  const O = pt(0, 0);
  const R = 1.6;
  const A = pt(0, R);
  const B = pt(-R * Math.sin((60 * Math.PI) / 180), -R * 0.5);
  const C = pt(R * Math.sin((60 * Math.PI) / 180), -R * 0.5);
  return { A, B, C, O, axes: 3 };
})();

/** مثلث متساوي الساقين (غير متساوي الأضلاع): محور واحد، لا مركز تناظر. */
export const ISOSCELES = (() => {
  const A = pt(0, 1.6);
  const B = pt(-1.3, -0.8);
  const C = pt(1.3, -0.8);
  return { A, B, C, axes: 1 };
})();

/** ص 76 مثال: مربع مائل ومثلثان عند رأسين متقابلين؛ الشكل الكامل له مركز تناظر O. */
export const EXAMPLE_SHAPE = (() => {
  const O = pt(0, 0);
  const s = 1.2;
  const sq = [pt(-s, 0), pt(0, s), pt(s, 0), pt(0, -s)];
  // مثلثان متقابلان مركزيًا، يلتقي كل منهما بالمربع عند رأس واحد.
  const t1 = [sq[0], pt(-s - 1, 0), pt(-s - 1, -1)];
  const t2 = t1.map(p => reflectPoint(p, O));
  // ص 76: A وA' هما الرأسان السفليان خارجيًا، وB وB' الرأسان العلويان.
  const A = t2[1], Ap = t1[1];
  const B = t2[2], Bp = t1[2];
  const all = [...sq, ...t1, ...t2];
  return { O, sq, t1, t2, A, Ap, B, Bp, all };
})();

/** ص 76 تحقّق: مستطيل ومثلثان قائمان متساويا الساقين، متناظران حول O. */
export const CHECK_SHAPE = (() => {
  const O = pt(0, 0);
  const w = 1.6;
  const h = 0.8;
  const leg = 1.6;
  const rect = [pt(-w, -h), pt(w, -h), pt(w, h), pt(-w, h)];
  // مثلث قائم أعلى يسار المستطيل، بساقين متعامدتين متساويتين طول كل منهما leg.
  const t1 = [pt(-w, h), pt(-w, h + leg), pt(-w + leg, h)];
  const t2 = t1.map(p => reflectPoint(p, O));
  return { O, rect, t1, t2, w, h, leg };
})();

export type DigitStroke = readonly [Pt, Pt];
const segment = (x1: number, y1: number, x2: number, y2: number): DigitStroke => [pt(x1, y1), pt(x2, y2)];
const DIGIT_SEGMENT = {
  top: segment(-0.7, 1, 0.7, 1),
  upperRight: segment(0.7, 1, 0.7, 0),
  lowerRight: segment(0.7, 0, 0.7, -1),
  bottom: segment(-0.7, -1, 0.7, -1),
  lowerLeft: segment(-0.7, 0, -0.7, -1),
  upperLeft: segment(-0.7, 1, -0.7, 0),
  middle: segment(-0.7, 0, 0.7, 0),
} as const;

/**
 * مقاطع الأرقام الخطية المرسومة في ص 77 (وليست محارف من خط متصفح).
 * الرقم 1 قطعة عمودية؛ والرقم 7 مكوّن من خط أفقي علوي وخط عمودي أيمن؛ و2 و5 متناظران مركزيًا.
 */
export const DIGIT_STROKES: Readonly<Record<string, readonly DigitStroke[]>> = {
  "0": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperRight, DIGIT_SEGMENT.lowerRight, DIGIT_SEGMENT.bottom, DIGIT_SEGMENT.lowerLeft, DIGIT_SEGMENT.upperLeft],
  "1": [segment(0, -1, 0, 1)],
  "2": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperRight, DIGIT_SEGMENT.middle, DIGIT_SEGMENT.lowerLeft, DIGIT_SEGMENT.bottom],
  "3": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperRight, DIGIT_SEGMENT.middle, DIGIT_SEGMENT.lowerRight, DIGIT_SEGMENT.bottom],
  "4": [DIGIT_SEGMENT.upperLeft, DIGIT_SEGMENT.upperRight, DIGIT_SEGMENT.middle, DIGIT_SEGMENT.lowerRight],
  "5": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperLeft, DIGIT_SEGMENT.middle, DIGIT_SEGMENT.lowerRight, DIGIT_SEGMENT.bottom],
  "6": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperLeft, DIGIT_SEGMENT.middle, DIGIT_SEGMENT.lowerLeft, DIGIT_SEGMENT.lowerRight, DIGIT_SEGMENT.bottom],
  "7": [DIGIT_SEGMENT.top, segment(0.7, 1, 0.7, -1)],
  "8": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperRight, DIGIT_SEGMENT.lowerRight, DIGIT_SEGMENT.bottom, DIGIT_SEGMENT.lowerLeft, DIGIT_SEGMENT.upperLeft, DIGIT_SEGMENT.middle],
  "9": [DIGIT_SEGMENT.top, DIGIT_SEGMENT.upperRight, DIGIT_SEGMENT.lowerRight, DIGIT_SEGMENT.bottom, DIGIT_SEGMENT.upperLeft, DIGIT_SEGMENT.middle],
};

function sameStroke(a: DigitStroke, b: DigitStroke, eps = 1e-8): boolean {
  const direct = dist(a[0], b[0]) < eps && dist(a[1], b[1]) < eps;
  const reversed = dist(a[0], b[1]) < eps && dist(a[1], b[0]) < eps;
  return direct || reversed;
}

function hasStrokeSymmetry(strokes: readonly DigitStroke[], transform: (point: Pt) => Pt): boolean {
  return strokes.every(([a, b]) => {
    const image: DigitStroke = [transform(a), transform(b)];
    return strokes.some(stroke => sameStroke(image, stroke));
  });
}

const DIGIT_NOTES: Record<string, string> = {
  "0": "مستطيل: له مركز تناظر ومحوران (أفقي وعمودي).",
  "1": "قطعة مستقيمة: لها مركز ومحوران؛ حاملها ومنصفها العمودي.",
  "2": "يقبل مركز تناظر ولا يقبل محورًا.",
  "3": "يقبل محورًا أفقيًا ولا يقبل مركزًا.",
  "4": "لا يقبل مركزًا ولا محورًا.",
  "5": "يقبل مركز تناظر ولا يقبل محورًا.",
  "6": "لا يقبل مركزًا ولا محورًا؛ نصف الدورة يحوله إلى رسم 9.",
  "7": "خط أفقي علوي وخط عمودي أيمن؛ لا يقبل مركز تناظر ولا محورًا.",
  "8": "يقبل مركز تناظر ومحورين (أفقي وعمودي).",
  "9": "لا يقبل مركزًا ولا محورًا؛ نصف الدورة يحوله إلى رسم 6.",
};

export type DigitSymmetry = {
  center: boolean;
  axis: boolean;
  axes: readonly ("horizontal" | "vertical")[];
  note: string;
};

/** خصائص التناظر محسوبة من مقاطع كل رسم: مركز دوران ومحورا انعكاس أفقي/عمودي. */
export const DIGIT_SYMMETRY: Record<string, DigitSymmetry> = Object.fromEntries(
  Object.entries(DIGIT_STROKES).map(([digit, strokes]) => {
    const axes = (["horizontal", "vertical"] as const).filter(axis => hasStrokeSymmetry(
      strokes,
      axis === "horizontal" ? p => pt(p.x, -p.y) : p => pt(-p.x, p.y),
    ));
    const center = hasStrokeSymmetry(strokes, p => reflectPoint(p, pt(0, 0)));
    return [digit, { center, axis: axes.length > 0, axes, note: DIGIT_NOTES[digit] }];
  }),
);

export const DIGITS_WITH_CENTER = Object.keys(DIGIT_SYMMETRY).filter(digit => DIGIT_SYMMETRY[digit].center);
export const DIGITS_WITH_AXIS = Object.keys(DIGIT_SYMMETRY).filter(digit => DIGIT_SYMMETRY[digit].axis);

/** ص 77 ثانيًا: الشكل ① يمين الصفحة يقبل مركزًا، والشكل ② يسارها لا يقبل. */
export const TRAIN_SHAPES = (() => {
  // ① على اليمين: تتقابل جميع الرؤوس حول O=(0,0)، كما في شبكة الكتاب.
  const s1 = [
    pt(-1, 2), pt(1, 2), pt(2, 1), pt(2, 0), pt(1, 0),
    pt(1, -2), pt(-1, -2), pt(-2, -1), pt(-2, 0), pt(-1, 0),
  ];
  const c1 = pt(0, 0);
  const s1img = s1.map(p => reflectPoint(p, c1));
  // ② على اليسار: تتبع للرؤوس الظاهرة على الشبكة؛ لا يوجد له مركز تناظر.
  const raw2 = [
    pt(1, 2), pt(2, 2), pt(2, 1), pt(3, 2), pt(6, 2), pt(6, 5),
    pt(5, 4), pt(5, 5), pt(4, 5), pt(5, 6), pt(2, 6), pt(2, 3),
  ];
  const boxCenter = pt(3.5, 3.5);
  const s2 = raw2.map(p => pt(p.x - boxCenter.x, boxCenter.y - p.y));
  const c2 = pt(0, 0);
  const s2img = s2.map(p => reflectPoint(p, c2));
  return { s1, c1, s1img, s2, c2, s2img, case2Candidate: boxCenter };
})();

/** يتحقق من أن O مركز تناظر للشكل: كل رأس نظيره رأس آخر في الشكل. */
export function isCenterOfSymmetry(poly: readonly Pt[], center: Pt, eps = 1e-9): boolean {
  return poly.every(p => {
    const q = reflectPoint(p, center);
    return poly.some(r => dist(q, r) < eps);
  });
}

/** يجد مركز التناظر المرشّح: منتصف قطعة تصل نقطتين متقابلتين، ثم يتحقق منه. */
export function findCenterCandidate(a: Pt, b: Pt): Pt {
  return midpoint(a, b);
}

/** يتحقق من أن O منتصف قطعة أخرى تصل نقطتين من الشكل ونظيريهما. */
export function verifyCenter(center: Pt, a: Pt, ap: Pt, b: Pt, bp: Pt): boolean {
  return isMidpoint(center, a, ap) && isMidpoint(center, b, bp);
}

/** خصائص الأشكال المألوفة: عدد المحاور ووجود المركز. */
export function familiarShapes() {
  return [
    { name: "المربع", axes: 4, center: true },
    { name: "المعيّن", axes: 2, center: true },
    { name: "المستطيل", axes: 2, center: true },
    { name: "الدائرة", axes: Infinity, center: true },
    { name: "المثلث المتساوي الأضلاع", axes: 3, center: false },
    { name: "المثلث المتساوي الساقين", axes: 1, center: false },
  ];
}

/** يتحقق من أن قطرَي المستطيل/المعيّن/المربع متناصفان عند المركز. */
export function diagonalsBisect(a: Pt, b: Pt, c: Pt, d: Pt, center: Pt): boolean {
  return isMidpoint(center, a, c) && isMidpoint(center, b, d);
}

/** زاوية الشكل عند الرأس — للتحقق من تساوي الزوايا المتقابلة. */
export function vertexAngle(a: Pt, v: Pt, b: Pt): number {
  return angleDeg(a, v, b);
}

/** يتحقق من توازي ضلعين متقابلين. */
export function oppositeParallel(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  return areParallel(a, b, c, d);
}

/** يتحقق من تعامد القطرين (للمعيّن والمربع). */
export function diagonalsPerpendicular(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  return arePerpendicular(a, c, b, d);
}

/** يتحقق من استقامة ثلاث نقاط (لاختبار مرشّح المركز). */
export function collinear(a: Pt, b: Pt, c: Pt): boolean {
  return areCollinear(a, b, c);
}
