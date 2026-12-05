import Link from "next/link";
import { lessonPackages, units } from "@/lib/curriculum";
import { fmtNum } from "@/lib/site";
import MathText from "@/components/MathText";
import { ArrowLeft, BookOpenCheck } from "lucide-react";

export const metadata = { title: "الحلول التعليمية" };

// ألوان الوحدات مقيدة بأسماء Tailwind كاملة حتى تُبنى أنماطها في التصدير الثابت.
const UNIT_ACCENT: Record<string, { bar: string; chip: string; label: string }> = {
  brand: { bar: "bg-brand-500", chip: "bg-brand-50 text-brand-700", label: "text-brand-600" },
  violet: { bar: "bg-violet-500", chip: "bg-violet-50 text-violet-700", label: "text-violet-600" },
  sky: { bar: "bg-sky-500", chip: "bg-sky-50 text-sky-700", label: "text-sky-600" },
  emerald: { bar: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-700", label: "text-emerald-600" },
  amber: { bar: "bg-amber-500", chip: "bg-amber-50 text-amber-700", label: "text-amber-600" },
  rose: { bar: "bg-rose-500", chip: "bg-rose-50 text-rose-700", label: "text-rose-600" },
  cyan: { bar: "bg-cyan-500", chip: "bg-cyan-50 text-cyan-700", label: "text-cyan-600" },
  fuchsia: { bar: "bg-fuchsia-500", chip: "bg-fuchsia-50 text-fuchsia-700", label: "text-fuchsia-600" },
};
const DEFAULT_ACCENT = UNIT_ACCENT.brand;

// الحلول تأتي من حزم الدروس المنشورة في السجل، لا من ملف درس واحد ثابت.
// تُجمَّع في بطاقة واحدة لكل درس، وداخل كل بطاقة بطاقة مستقلة لكل حل.
const lessonCards = lessonPackages().map(({ entry, content }) => {
  const unit = units.find(item => item.id === entry.unitId);
  return {
    lessonId: entry.id,
    lessonTitle: entry.title,
    unitTitle: unit?.title ?? "",
    unitOrder: unit?.order ?? 0,
    accent: UNIT_ACCENT[unit?.color ?? ""] ?? DEFAULT_ACCENT,
    solutions: content.solutions,
  };
});

// ملاحظات المعلم تُعرض كنقاط قصيرة، لا كم فقرة سردية واحدة داخل البطاقة.
function notePoints(notes: string): string[] {
  return notes
    .replace(/^\s*للمعلم\s*[:：]\s*/, "")
    .split(/(?<=[.؟!])\s+/)
    .map(point => point.trim())
    .filter(Boolean);
}

export default function TeacherPage() {
  return <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
    <header className="card p-6 md:p-7">
      <span className="flex items-center gap-2 text-[11px] font-black text-brand-600"><BookOpenCheck size={15} /> منطقة المعلّم</span>
      <h1 className="mt-2 text-2xl font-black text-ink md:text-3xl">الحلول التعليمية وإرشادات المعلّم</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">هذه الحلول متاحة للجميع دون تسجيل دخول. لا تتوفر لوحة لمتابعة الطلاب أو تخزين مركزي.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip bg-brand-50 text-brand-700">{fmtNum(lessonCards.length)} دروس منشورة</span>
        <span className="chip bg-slate-100 text-slate-600">{fmtNum(lessonCards.reduce((sum, item) => sum + item.solutions.length, 0))} حلول مصدر</span>
      </div>
    </header>

    <div className="space-y-6">
      {lessonCards.map(card => <section key={card.lessonId} data-teacher-lesson={card.lessonId} className="card overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/60 px-5 py-4 md:px-6">
          <div className="min-w-0">
            <div className={`text-[11px] font-black ${card.accent.label}`}>الوحدة {fmtNum(card.unitOrder)} · {card.unitTitle}</div>
            <h2 className="mt-1 text-lg font-black text-ink">{card.lessonTitle}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip bg-white text-slate-500">{fmtNum(card.solutions.length)} حلول مصدر</span>
            <Link href={`/lessons/${card.lessonId}`} className="btn btn-ghost text-xs">افتح الدرس <ArrowLeft size={14} /></Link>
          </div>
        </header>

        <div className="grid gap-4 bg-slate-50/60 p-5 md:grid-cols-2">
          {card.solutions.map((solution, index) => <article key={`${card.lessonId}-${solution.order}-${index}`} data-teacher-solution={solution.order} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span aria-hidden="true" className={`absolute inset-y-0 right-0 w-1 ${card.accent.bar}`} />
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 text-sm font-black leading-7 text-ink">{solution.title}</h3>
              <span className={`chip shrink-0 ${card.accent.chip}`} dir="ltr">{String(solution.order).padStart(2, "0")}</span>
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

            {solution.commonMistakes && <div className="mt-3 rounded-xl bg-amber-50 p-3">
              <p className="text-[11px] font-black text-amber-800">أخطاء شائعة</p>
              <ul className="mt-1 space-y-1 text-xs leading-6 text-amber-900">
                {solution.commonMistakes.map((mistake, mistakeIndex) => <li key={mistakeIndex} className="flex items-start gap-1.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" /><MathText text={mistake} /></li>)}
              </ul>
            </div>}
            {solution.notes && <div data-teacher-notes className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-black text-slate-500">للمعلم</p>
              <ul className="mt-1 space-y-1 text-xs leading-6 text-slate-600">
                {notePoints(solution.notes).map((point, pointIndex) => <li key={pointIndex} className="flex items-start gap-1.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-300" /><span className="min-w-0"><MathText text={point} /></span></li>)}
              </ul>
            </div>}
          </article>)}
        </div>
      </section>)}
    </div>
  </div>;
}
