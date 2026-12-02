"use client";
import { useState } from "react";
import MathText from "@/components/MathText";
import { UNIT_EXERCISE_NOTICE, type UnitExercisesFile } from "@/lib/unit-exercises";
import { gradeUnitFourText, type UnitFourExercise } from "@/lib/unit-four-exercises";
import { splitMathText } from "@/lib/math-text";
import UnitFourFigure from "./UnitFourFigure";

type Entry = { answer: string; attempted: boolean; reveal: boolean; hints: boolean };
const EMPTY: Entry = { answer: "", attempted: false, reveal: false, hints: false };
const CIRCLED_DIGITS: Record<string, string> = { "①": "1", "②": "2", "③": "3", "④": "4" };

// Isolate prime- and subscript-marked point names in RTL prose; preserve already-delimited mathematics.
function isolatePointNotation(text: string) {
  const subscripts = "₀₁₂₃₄₅₆₇₈₉";
  return splitMathText(text).map(segment => segment.kind === "math" ? `\\(${segment.value}\\)` :
    segment.value.replace(/\b[A-Za-z]+(?:['′″₀-₉][A-Za-z]*)+/g, token => `\\(${token.replace(/′/g, "'").replace(/″/g, "''").replace(/[₀-₉]/g, digit => `_${subscripts.indexOf(digit)}`)}\\)`)
      .replace(/\b(\d+(?:\.\d+)?)°/g, (_, degrees: string) => `\\(${degrees}^\\circ\\)`)).join("");
}

// The bundled font lacks circled-number glyphs. Draw the circle locally without changing source text or shared fonts.
function UnitFourText({ text }: { text: string }) {
  return <>{text.split(/([①②③④])/).map((part, index) => CIRCLED_DIGITS[part]
    ? <span key={index} data-unit-circled-digit={CIRCLED_DIGITS[part]} dir="ltr" aria-label={`الحالة ${CIRCLED_DIGITS[part]}`} className="inline-flex h-[1.3em] w-[1.3em] items-center justify-center rounded-full border border-current align-middle text-[0.8em] leading-none">{CIRCLED_DIGITS[part]}</span>
    : <MathText key={index} text={isolatePointNotation(part)} />)}</>;
}

/** Unit 4 exercises: red main questions, black subquestions, attempt-gated solutions. */
export default function UnitFourExercises({ data }: { data: UnitExercisesFile }) {
  const [entries, setEntries] = useState<Record<string, Entry>>({});
  const exercises = data.exercises as UnitFourExercise[];
  const update = (key: string, patch: Partial<Entry>) => setEntries(all => ({ ...all, [key]: { ...EMPTY, ...all[key], ...patch } }));
  return <div data-unit-exercises="4" className="space-y-6">
    <header className="card p-5">
      <h1 className="text-2xl font-black text-red-800">{data.title}</h1>
      <p className="mt-3 text-sm leading-8">{data.intro}</p>
      <p className="mt-2 text-xs leading-7 text-slate-600">{UNIT_EXERCISE_NOTICE} احتفظ بحلك في كراسك قبل مغادرة الصفحة.</p>
    </header>
    {exercises.map(exercise => <article key={exercise.key} data-unit-exercise={exercise.key} className="card space-y-5 p-5">
      <h2 data-main-question className="flex items-start gap-3 text-lg font-extrabold leading-9" style={{ color: "#b91c1c" }}>
        <span className="shrink-0" dir="ltr">{exercise.number}.</span><span className="min-w-0"><UnitFourText text={exercise.prompt} /></span>
      </h2>
      <UnitFourFigure id={exercise.figure ?? `u4-${String(exercise.number).padStart(2, "0")}`} />
      <div className="space-y-5">{exercise.fields.map(field => {
        const key = `${exercise.key}-${field.key}`, entry = entries[key] ?? EMPTY;
        const grade = entry.attempted ? gradeUnitFourText(field, entry.answer) : null;
        const canAttempt = entry.answer.trim().length > 0;
        return <section key={key} data-unit-part={key} className="space-y-3 rounded-xl border border-slate-200 p-4">
          <h3 data-sub-question className="font-bold leading-8" style={{ color: "#000" }}><UnitFourText text={field.label} /></h3>
          <label className="block text-sm font-bold text-black" htmlFor={key}>{field.type === "text" ? "إجابتك" : "محاولتك: المعطيات، الخطوات والتعليل"}</label>
          {field.type === "text"
            ? <input id={key} className="input w-full" value={entry.answer} onChange={e => update(key, { answer: e.target.value, attempted: false, reveal: false })} autoComplete="off" maxLength={300} />
            : <textarea id={key} className="input min-h-36 w-full resize-y text-black" value={entry.answer} onChange={e => update(key, { answer: e.target.value, attempted: false, reveal: false })} maxLength={6000} placeholder="اكتب فكرتك وخطوات البرهان أو الإنشاء، ويمكنك استخدام الرموز ∥ و⊥ و= و′." />}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary text-xs disabled:opacity-40" disabled={!canAttempt} onClick={() => update(key, { attempted: true, reveal: false })}>{field.type === "text" ? "تحقّق من إجابتي" : "سجّل محاولتي للمراجعة"}</button>
            <button type="button" className="btn btn-ghost text-xs" onClick={() => update(key, { hints: !entry.hints })}>تلميح</button>
            <button type="button" className="btn btn-ghost text-xs disabled:opacity-40" disabled={!entry.attempted} onClick={() => update(key, { reveal: !entry.reveal })}>{entry.reveal ? "إخفاء الحل" : "الحل ومعايير المراجعة"}</button>
          </div>
          {entry.hints && <aside className="rounded-lg bg-sky-50 p-3 text-sm leading-7">{exercise.hints.map((h, i) => <p key={h}>{i + 1}. <UnitFourText text={h} /></p>)}</aside>}
          {entry.attempted && <p role="status" data-geometry-feedback={grade === null ? "review" : grade ? "correct" : "wrong"} className="rounded-lg bg-slate-50 p-3 text-sm leading-7">
            {grade === null ? "سُجّلت محاولتك مؤقتًا. هذا برهان أو إنشاء حر: لا نحكم آليًا بصحته. افتح الحل، وقارن كل خطوة وشرط، واستعن بالمعلّم عند الحاجة." : grade ? "إجابة صحيحة." : "راجع الإجابة. اكتب الاسم الرياضي أو أحرف الخيارات الصحيحة كلها، دون إضافة تعليل في هذا الحقل؛ ثم قارن بالحل."}
          </p>}
          {entry.reveal && <div data-unit-solution className="space-y-3 rounded-xl border border-red-200 bg-red-50/40 p-4">
            <h4 className="font-bold text-red-900">الحل المفسّر خطوة بخطوة</h4>
            <ol className="list-inside list-decimal space-y-2 text-sm leading-8 text-black">{field.review.map((step, i) => <li key={i}><UnitFourText text={step} /></li>)}</ol>
            {field.type !== "text" && <label className="flex items-start gap-2 text-sm leading-7 text-black"><input type="checkbox" className="mt-2" />راجعت المعطيات، وصحة الخاصية المستعملة، وترتيب الرؤوس، وربط كل نتيجة بسببها. هذه مراجعة ذاتية وليست تصحيحًا آليًا.</label>}
          </div>}
        </section>;
      })}</div>
      <p className="text-xs leading-7 text-slate-500" data-source-citation>{exercise.source}</p>
    </article>)}
  </div>;
}
