import type { UnitExercise, UnitExercisesFile } from "./unit-exercises";
import { assertMathText } from "./math-text";

export type UnitFourFieldType = "text" | "proof" | "construction";
export type UnitFourField = { key: string; label: string; type: UnitFourFieldType; review: string[]; accepted?: string[] };
export type UnitFourExercise = Omit<UnitExercise, "fields"> & { fields: UnitFourField[] };

/** Unit 4 only: isolated 24-question validator. Does not alter legacy or Unit 3 rules. */
export function validateUnitFour(raw: unknown): UnitExercisesFile {
  const fail = (message: string): never => { throw new Error(`تمرينات الوحدة الرابعة: ${message}`); };
  const object = (v: unknown): Record<string, unknown> => v && typeof v === "object" && !Array.isArray(v) ? v as Record<string, unknown> : fail("كائن مطلوب");
  const str = (v: unknown): string => typeof v === "string" && v.trim() ? v : fail("نص مطلوب");
  const math = (v: unknown) => { const s = str(v); assertMathText(s); return s; };
  const array = (v: unknown): unknown[] => Array.isArray(v) && v.length ? v : fail("قائمة غير فارغة مطلوبة");
  const keys = (v: Record<string, unknown>, allowed: string[]) => { for (const k of Object.keys(v)) if (!allowed.includes(k)) fail(`حقل غير معروف: ${k}`); };
  const d = object(raw);
  keys(d, ["unitId", "revision", "title", "intro", "groups", "exercises"]);
  if (d.unitId !== 4) fail("هذه البنية خاصة بالوحدة الرابعة");
  str(d.revision); math(d.title); math(d.intro);
  const groups = array(d.groups);
  if (groups.length !== 3) fail("ثلاث مجموعات مرتبة مطلوبة");
  const groupIds: string[] = [];
  for (const [index, value] of groups.entries()) {
    const g = object(value);
    keys(g, ["id", "title", "description", "lessonIds"]);
    str(g.id); math(g.title); math(g.description);
    const lessons = array(g.lessonIds).map(v => { if (!Number.isSafeInteger(v) || (v as number) < 1) fail("معرّف درس غير صالح"); return v as number; });
    if (new Set(lessons).size !== lessons.length) fail("معرّف درس مكرر");
    if (index === 0 && (g.id !== "central-symmetry" || JSON.stringify(lessons) !== "[14]")) fail("ربط مجموعة التناظر المركزي غير صحيح");
    if (index === 1 && (g.id !== "point-image" || JSON.stringify(lessons) !== "[15]")) fail("ربط مجموعة إيجاد النظير غير صحيح");
    if (index === 2 && (g.id !== "symmetry-review" || JSON.stringify(lessons) !== "[14,15,16]")) fail("ربط مجموعة المراجعة غير صحيح");
    groupIds.push(g.id as string);
  }
  const exercises = array(d.exercises);
  if (exercises.length !== 24) fail("يلزم 24 تمرينًا");
  const counts = [4,2,2,4,1,1,3,4,4,1,1,1,3,5,1,1,4,1,1,1,1,1,4,1];
  exercises.forEach((v, index) => {
    const e = object(v), n = index + 1;
    keys(e, ["key","number","group","lessonId","lessonTitle","skill","difficulty","prompt","source","fields","expected","hints","solution","figure"]);
    if (e.number !== n || e.key !== `u4-${String(n).padStart(2,"0")}`) fail(`ترتيب أو هوية السؤال ${n}`);
    if (e.group !== groupIds[0] && e.group !== groupIds[1] && e.group !== groupIds[2]) fail(`مجموعة السؤال ${n}`);
    if (e.lessonId !== undefined && ![14,15,16].includes(e.lessonId as number)) fail(`درس السؤال ${n}`);
    if (!["easy","medium","hard"].includes(str(e.difficulty))) fail("درجة صعوبة غير معروفة");
    [e.skill,e.prompt,e.source].forEach(math);
    if (e.source && !/(?:ص|صفحة)\s*\d/u.test(e.source as string)) fail(`إحالة صفحة السؤال ${n}`);
    const hints = array(e.hints); if (hints.length < 2) fail("يلزم تلميحان"); hints.forEach(math);
    const expected = object(e.expected);
    const fields = array(e.fields);
    if (fields.length !== counts[index]) fail(`عدد فقرات السؤال ${n}`);
    fields.forEach((v, i) => {
      const f = object(v); keys(f,["key","label","type","review","accepted"]);
      if (f.key !== `p${i+1}` || !["text","proof","construction"].includes(str(f.type))) fail("حقل غير صالح");
      math(f.label); if (array(f.review).length < 3) fail("حل تفصيلي من ثلاث مراحل مطلوب"); array(f.review).forEach(math);
      if (f.type === "text") {
        const accepted = array(f.accepted).map(str);
        if (!accepted.includes(str(expected[str(f.key)]))) fail("الإجابة المرجعية غير مقبولة");
      } else if (f.accepted !== undefined || expected[str(f.key)] !== undefined) fail("لا تصحيح آلي لبرهان أو إنشاء حر");
    });
    for (const k of Object.keys(expected)) if (!fields.some(v => object(v).key === k && object(v).type === "text")) fail("قيمة تحقق زائدة");
    const solution = object(e.solution); keys(solution,["steps","final"]); math(solution.final);
    if (array(solution.steps).length < 3) fail("حل ناقص");
    array(solution.steps).forEach(v => { const s=object(v); keys(s,["title","text","formula"]);math(s.title);math(s.text);if (s.formula !== undefined) str(s.formula); });
  });
  return raw as UnitExercisesFile;
}

export function normalizeUnitFourAnswer(value: string): string {
  return value.normalize("NFKC").toLowerCase().replace(/[أإآ]/g,"ا").replace(/[،,؛;]/g," ").replace(/\s+/g," ").trim();
}
/** Only exact, explicitly accepted short answers. Never claims to verify a proof or construction. */
export function gradeUnitFourText(field: UnitFourField, answer: string): boolean | null {
  if (field.type !== "text") return null;
  return !!field.accepted?.some(value => normalizeUnitFourAnswer(value) === normalizeUnitFourAnswer(answer));
}
