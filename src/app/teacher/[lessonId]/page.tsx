import { notFound } from "next/navigation";
import { findLesson, findUnit, lessonPackage, publishedLessons } from "@/lib/curriculum";
import { teacherAccent } from "@/lib/teacher";
import TeacherLessonView from "@/components/teacher/TeacherLessonView";

// تُصدَّر صفحة منطقة المعلّم لكل درس منشور فقط؛ الدرس غير المكتمل لا يُنشر.
export function generateStaticParams() {
  return publishedLessons.map(lesson => ({ lessonId: String(lesson.id) }));
}

export default async function TeacherLessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const id = Number(lessonId);
  if (!Number.isInteger(id)) notFound();

  const entry = findLesson(id);
  const unit = entry && findUnit(entry.unitId);
  if (!entry || !unit || entry.status !== "published") notFound();
  const lesson = lessonPackage(id);
  if (!lesson) notFound();

  return <TeacherLessonView
    lessonTitle={entry.title}
    unitTitle={unit.title}
    unitOrder={unit.order}
    sourcePage={entry.sourcePage}
    accent={teacherAccent(unit.color)}
    solutions={lesson.content.solutions}
  />;
}
