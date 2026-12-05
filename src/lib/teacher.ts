// إعدادات عرض منطقة المعلّم: لون كل وحدة وتنسيق ملاحظات المعلّم.
// أسماء Tailwind كاملة مقيدة هنا حتى تُبنى أنماطها في التصدير الثابت.
export type TeacherAccent = { bar: string; chip: string; label: string };

export const TEACHER_ACCENT: Record<string, TeacherAccent> = {
  brand: { bar: "bg-brand-500", chip: "bg-brand-50 text-brand-700", label: "text-brand-600" },
  violet: { bar: "bg-violet-500", chip: "bg-violet-50 text-violet-700", label: "text-violet-600" },
  sky: { bar: "bg-sky-500", chip: "bg-sky-50 text-sky-700", label: "text-sky-600" },
  emerald: { bar: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-700", label: "text-emerald-600" },
  amber: { bar: "bg-amber-500", chip: "bg-amber-50 text-amber-700", label: "text-amber-600" },
  rose: { bar: "bg-rose-500", chip: "bg-rose-50 text-rose-700", label: "text-rose-600" },
  cyan: { bar: "bg-cyan-500", chip: "bg-cyan-50 text-cyan-700", label: "text-cyan-600" },
  fuchsia: { bar: "bg-fuchsia-500", chip: "bg-fuchsia-50 text-fuchsia-700", label: "text-fuchsia-600" },
};

export const DEFAULT_TEACHER_ACCENT: TeacherAccent = TEACHER_ACCENT.brand;

export function teacherAccent(color: string | undefined): TeacherAccent {
  return TEACHER_ACCENT[color ?? ""] ?? DEFAULT_TEACHER_ACCENT;
}

// ملاحظات المعلّم تُعرض كنقاط قصيرة، لا كم فقرة سردية واحدة داخل البطاقة.
export function notePoints(notes: string): string[] {
  return notes
    .replace(/^\s*للمعلم\s*[:：]\s*/, "")
    .split(/(?<=[.؟!])\s+/)
    .map(point => point.trim())
    .filter(Boolean);
}
