"use client";

// عرض درس واحد داخل منطقة المعلّم: تبويبات (حلول المصدر / الأخطاء الشائعة /
// ملاحظات المعلّم)، وكل حل بطاقة مستقلة بحدود ولون الوحدة، بدون فقرات سردية.
import { useId, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import MathText from "@/components/MathText";
import { ArrowLeft, BookOpenCheck } from "lucide-react";
import { notePoints, type TeacherAccent } from "@/lib/teacher";

export type TeacherSolution = {
  order: number;
  title: string;
  source: string;
  question: string;
  answer: string;
  law?: string;
  notes?: string;
  commonMistakes?: string[];
  steps: string[];
};

const TABS = [
  { id: "solutions", label: "حلول المصدر" },
  { id: "mistakes", label: "الأخطاء الشائعة" },
  { id: "notes", label: "ملاحظات المعلّم" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function TeacherLessonView({ lessonTitle, unitTitle, unitOrder, sourcePage, accent, solutions }: {
  lessonTitle: string;
  unitTitle: string;
  unitOrder: number;
  sourcePage: number;
  accent: TeacherAccent;
  solutions: TeacherSolution[];
}) {
  const [active, setActive] = useState<TabId>("solutions");
  const uid = useId();
  const mistakes = solutions.filter(solution => solution.commonMistakes?.length);
  const notes = solutions.filter(solution => solution.notes);

  function select(id: string) {
    if (TABS.some(tab => tab.id === id)) setActive(id as TabId);
  }
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = TABS.length;
    const next = event.key === "ArrowLeft" ? (index + 1) % count
      : event.key === "ArrowRight" ? (index + count - 1) % count
      : event.key === "Home" ? 0
      : event.key === "End" ? count - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    select(TABS[next].id);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  }

  return <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
    <Link href="/teacher" className="btn btn-ghost text-xs">كل الدروس <ArrowLeft size={14} /></Link>

    <header className="card p-6 md:p-7">
      <span className={`flex items-center gap-2 text-[11px] font-black ${accent.label}`}><BookOpenCheck size={15} /> الوحدة {unitOrder} · {unitTitle}</span>
      <h1 className="mt-2 text-2xl font-black text-ink md:text-3xl">{lessonTitle}</h1>
      <p className="mt-2 text-sm font-bold text-slate-500">المصدر: كتاب الطالب، ص {sourcePage}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className={`chip ${accent.chip}`}>{solutions.length} حلول مصدر</span>
        <span className="chip bg-amber-50 text-amber-800">{mistakes.length} حلول فيها أخطاء شائعة</span>
        <span className="chip bg-slate-100 text-slate-600">{notes.length} ملاحظات معلّم</span>
      </div>
    </header>

    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-1.5" role="tablist" aria-label="أقسام منطقة المعلّم">
      {TABS.map((tab, index) => <button key={tab.id} type="button" role="tab" id={`${uid}-tab-${index}`} aria-selected={active === tab.id} aria-controls={`${uid}-panel-${index}`} tabIndex={active === tab.id ? 0 : -1} onKeyDown={event => handleKey(event, index)} onClick={() => select(tab.id)} className={`flex-1 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-black transition ${active === tab.id ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"}`}>
        {tab.label}
      </button>)}
    </div>

    <section role="tabpanel" id={`${uid}-panel-0`} aria-labelledby={`${uid}-tab-0`} hidden={active !== "solutions"} data-teacher-solutions>
      <div className="grid gap-4 md:grid-cols-2">
        {solutions.map(solution => <article key={solution.order} data-teacher-solution={solution.order} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span aria-hidden="true" className={`absolute inset-y-0 right-0 w-1 ${accent.bar}`} />
          <div className="flex items-start justify-between gap-3">
            <h3 className="min-w-0 text-sm font-black leading-7 text-ink">{solution.title}</h3>
            <span className={`chip shrink-0 ${accent.chip}`} dir="ltr">{String(solution.order).padStart(2, "0")}</span>
          </div>
          <p className="mt-1 text-[11px] font-bold text-slate-400">المصدر: <MathText text={solution.source} /></p>

          <dl className="mt-3 space-y-2 text-xs leading-7">
            <div><dt className="font-black text-slate-500">السؤال</dt><dd className="mt-0.5 text-slate-700"><MathText text={solution.question} /></dd></div>
            <div><dt className="font-black text-slate-500">الجواب</dt><dd className="mt-0.5 font-bold text-emerald-800"><MathText text={solution.answer} /></dd></div>
            {solution.law && <div><dt className="font-black text-slate-500">القاعدة</dt><dd className="mt-0.5 text-slate-700"><MathText text={solution.law} /></dd></div>}
          </dl>

          <div className="mt-3 border-t border-slate-100 pt-3">
            <p className="text-[11px] font-black text-slate-500">خطوات الحل</p>
            <ol className="mt-1.5 space-y-1.5">
              {solution.steps.map((step, stepIndex) => <li key={stepIndex} className="flex items-start gap-2 text-xs leading-7 text-slate-700">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-violet-50 text-[10px] font-black text-violet-600" dir="ltr">{stepIndex + 1}</span>
                <span className="min-w-0"><MathText text={step} /></span>
              </li>)}
            </ol>
          </div>
        </article>)}
      </div>
    </section>

    <section role="tabpanel" id={`${uid}-panel-1`} aria-labelledby={`${uid}-tab-1`} hidden={active !== "mistakes"} data-teacher-mistakes-panel>
      {mistakes.length === 0 ? <p className="card p-6 text-sm font-bold text-slate-500">لا توجد أخطاء شائعة مسجلة في هذا الدرس.</p> : <div className="grid gap-4 md:grid-cols-2">
        {mistakes.map(solution => <article key={solution.order} data-teacher-mistakes={solution.order} className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
          <h3 className="text-sm font-black leading-7 text-ink">{solution.title}</h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-6 text-amber-900">
            {solution.commonMistakes!.map((mistake, mistakeIndex) => <li key={mistakeIndex} className="flex items-start gap-1.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" /><span className="min-w-0"><MathText text={mistake} /></span></li>)}
          </ul>
        </article>)}
      </div>}
    </section>

    <section role="tabpanel" id={`${uid}-panel-2`} aria-labelledby={`${uid}-tab-2`} hidden={active !== "notes"} data-teacher-notes-panel>
      {notes.length === 0 ? <p className="card p-6 text-sm font-bold text-slate-500">لا توجد ملاحظات معلّم مسجلة في هذا الدرس.</p> : <div className="grid gap-4 md:grid-cols-2">
        {notes.map(solution => <article key={solution.order} data-teacher-notes={solution.order} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-black leading-7 text-ink">{solution.title}</h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-6 text-slate-600">
            {notePoints(solution.notes!).map((point, pointIndex) => <li key={pointIndex} className="flex items-start gap-1.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-300" /><span className="min-w-0"><MathText text={point} /></span></li>)}
          </ul>
        </article>)}
      </div>}
    </section>

  </div>;
}
