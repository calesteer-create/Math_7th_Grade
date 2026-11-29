import type { UnitExercise, UnitExercisesFile } from "./unit-exercises";
import { assertMathText } from "./math-text";

export type GeometryFieldType = "text" | "proof" | "construction";
export type GeometryField = { key: string; label: string; type: GeometryFieldType; review: string[]; accepted?: string[] };
export type GeometryExercise = Omit<UnitExercise, "fields"> & { fields: GeometryField[] };

/** Unit 3 only: no change to the legacy validator or legacy grading rules. */
export function validateUnitThree(raw: unknown): UnitExercisesFile {
  const fail = (message: string): never => { throw new Error(`تمرينات الوحدة الثالثة: ${message}`); };
  const object = (v: unknown): Record<string, unknown> => v && typeof v === "object" && !Array.isArray(v) ? v as Record<string, unknown> : fail("كائن مطلوب");
  const str = (v: unknown): string => typeof v === "string" && v.trim() ? v : fail("نص مطلوب");
  const math = (v: unknown) => { const s = str(v); assertMathText(s); return s; };
  const array = (v: unknown): unknown[] => Array.isArray(v) && v.length ? v : fail("قائمة غير فارغة مطلوبة");
  const keys = (v: Record<string, unknown>, allowed: string[]) => { for (const k of Object.keys(v)) if (!allowed.includes(k)) fail(`حقل غير معروف: ${k}`); };
  const d = object(raw);
  keys(d, ["unitId", "revision", "title", "intro", "groups", "exercises"]);
  if (d.unitId !== 3) fail("هذه البنية خاصة بالوحدة الثالثة");
  str(d.revision); str(d.title); str(d.intro);
  const groups = array(d.groups);
  if (groups.length !== 1) fail("مجموعة واحدة مرتبة مطلوبة");
  const g = object(groups[0]);
  keys(g, ["id", "title", "description", "lessonIds"]);
  if (g.id !== "geometry" || JSON.stringify(g.lessonIds) !== "[9,10,11,12,13]") fail("ربط المجموعة غير صحيح");
  str(g.title); str(g.description);
  const exercises = array(d.exercises);
  if (exercises.length !== 21) fail("يلزم 21 سؤالًا");
  const counts = [6,3,2,2,4,4,5,3,5,4,3,3,2,4,1,1,6,1,1,3,6];
  exercises.forEach((v, index) => {
    const e = object(v), n = index + 1;
    keys(e, ["key","number","group","skill","difficulty","prompt","source","fields","expected","hints","solution","figure"]);
    if (e.number !== n || e.key !== `u3-${String(n).padStart(2,"0")}` || e.figure !== e.key || e.group !== "geometry") fail(`ترتيب أو هوية السؤال ${n}`);
    if (!["easy","medium","hard"].includes(str(e.difficulty))) fail("درجة صعوبة غير معروفة");
    [e.skill,e.prompt,e.source].forEach(math);
    const hints = array(e.hints); if (hints.length < 2) fail("يلزم تلميحان"); hints.forEach(math);
    const expected = object(e.expected);
    const fields = array(e.fields);
    if (fields.length !== counts[index]) fail(`عدد فقرات السؤال ${n}`);
    fields.forEach((v, i) => {
      const f = object(v); keys(f,["key","label","type","review","accepted"]);
      if (f.key !== `p${i+1}` || !["text","proof","construction"].includes(str(f.type))) fail("حقل غير صالح");
      math(f.label); if (array(f.review).length < 2) fail("حل تفصيلي مطلوب"); array(f.review).forEach(math);
      if (f.type === "text") {
        const accepted = array(f.accepted).map(str);
        if (!accepted.includes(str(expected[str(f.key)]))) fail("الإجابة المرجعية غير مقبولة");
      } else if (f.accepted !== undefined || expected[str(f.key)] !== undefined) fail("لا تصحيح آلي لبرهان أو إنشاء حر");
    });
    for (const k of Object.keys(expected)) if (!fields.some(v => object(v).key === k && object(v).type === "text")) fail("قيمة تحقق زائدة");
    const solution = object(e.solution); keys(solution,["steps","final"]); str(solution.final);
    if (array(solution.steps).length < 3) fail("حل ناقص");
    array(solution.steps).forEach(v => { const s=object(v); keys(s,["title","text"]);math(s.title);math(s.text); });
  });
  return raw as UnitExercisesFile;
}

export function normalizeGeometryAnswer(value: string): string {
  return value.normalize("NFKC").toLowerCase().replace(/[أإآ]/g,"ا").replace(/[،,؛;]/g," ").replace(/\s+/g," ").trim();
}
/** Only exact, explicitly accepted short answers. Never claims to verify a proof. */
export function gradeGeometryText(field: GeometryField, answer: string): boolean | null {
  if (field.type !== "text") return null;
  return !!field.accepted?.some(value => normalizeGeometryAnswer(value) === normalizeGeometryAnswer(answer));
}
