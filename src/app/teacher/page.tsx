import Link from "next/link";
import { lessonPackages, publishedLessons, units } from "@/lib/curriculum";
import { fmtNum } from "@/lib/site";
import { teacherAccent } from "@/lib/teacher";
import { ArrowLeft, BookOpenCheck } from "lucide-react";

export const metadata = { title: "منطقة المعلّم" };

// منطقة المعلّم لوحة عمل: بطاقة لكل درس منشور تعرض عدد حلوله ورابط فتحه،
// والحلول نفسها في صفحة الدرس. لا تُعرض الحلول في هذه الصفحة حتى لا تطول.
const solutionCounts = new Map(lessonPackages().map(item => [item.entry.id, item.content.solutions.length]));

const groups = units
  .map(unit => ({
    unit,
    accent: teacherAccent(unit.color),
    lessons: publishedLessons.filter(lesson => lesson.unitId === unit.id),
  }))
  .filter(group => group.lessons.length > 0);

const totalSolutions = [...solutionCounts.values()].reduce((sum, count) => sum + count, 0);

export default function TeacherPage() {
  return <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
    <header className="card p-6 md:p-7">
      <span className="flex items-center gap-2 text-[11px] font-black text-brand-600"><BookOpenCheck size={15} /> منطقة المعلّم</span>
      <h1 className="mt-2 text-2xl font-black text-ink md:text-3xl">منطقة المعلّم</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">لوحة عمل للمعلّم: اختر الدرس للوصول إلى حلول أسئلة الكتاب وملاحظات المعلّم. هذه الحلول متاحة للجميع دون تسجيل دخول.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip bg-brand-50 text-brand-700">{fmtNum(groups.length)} وحدات</span>
        <span className="chip bg-slate-100 text-slate-600">{fmtNum(publishedLessons.length)} دروس منشورة</span>
        <span className="chip bg-slate-100 text-slate-600">{fmtNum(totalSolutions)} حلول مصدر</span>
      </div>
    </header>

    <h2 className="text-xl font-black text-ink">اختر الدرس</h2>

    {groups.map(group => <section key={group.unit.id} aria-label={group.unit.title}>
      <h3 className={`border-b border-slate-200 pb-2 text-sm font-black ${group.accent.label}`}>{group.unit.title}</h3>
      <div className="mt-4 grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,19rem),1fr))]">
        {group.lessons.map(lesson => {
          const count = solutionCounts.get(lesson.id) ?? 0;
          return <article key={lesson.id} data-teacher-lesson={lesson.id} className="relative flex flex-col gap-2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span aria-hidden="true" className={`absolute inset-y-0 right-0 w-1 ${group.accent.bar}`} />
            <h4 className="min-w-0 text-base font-black text-ink">{lesson.title}</h4>
            <p className="text-[11px] font-bold text-slate-400">المصدر: كتاب الطالب، ص {fmtNum(lesson.sourcePage)}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              <span className={`chip ${group.accent.chip}`}>{fmtNum(count)} حلول مصدر</span>
            </div>
            <Link href={`/teacher/${lesson.id}`} className="btn btn-primary mt-auto w-full text-xs">فتح منطقة المعلّم <ArrowLeft size={14} /></Link>
          </article>;
        })}
      </div>
    </section>)}
  </div>;
}
