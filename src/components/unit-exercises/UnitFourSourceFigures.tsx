// Source-specific panels: these are part of Unit 4 only, not shared platform graphics.
function Pair({ x, variant }: { x: number; variant: 1 | 2 | 3 }) {
  if (variant === 1) return <g transform={`translate(${x} 0)`}>
    <path d="M 30 85 A 52 52 0 0 1 134 85 M 30 188 A 52 52 0 0 0 134 188" stroke="#e84a2c" fill="none" />
    <path d="M 30 85 L 134 85 L 108 128 Z M 30 188 L 56 145 L 134 188 Z" stroke="#2459a8" fill="none" />
  </g>;
  if (variant === 2) return <g transform={`translate(${x} 0)`}>
    <path d="M 93 29 A 52 52 0 0 0 77 131 M 36 190 A 52 52 0 0 0 132 151" stroke="#e84a2c" fill="none" />
    <path d="M 93 29 L 77 131 L 132 62 Z M 36 190 L 42 140 L 132 151 Z" stroke="#2459a8" fill="none" />
  </g>;
  return <g transform={`translate(${x} 0)`}>
    <path d="M 50 29 A 52 52 0 0 1 90 129 M 20 188 A 52 52 0 0 0 124 188" stroke="#e84a2c" fill="none" />
    <path d="M 50 29 L 34 120 L 90 129 Z M 20 188 L 46 145 L 124 188 Z" stroke="#2459a8" fill="none" />
  </g>;
}

/** Source panels for the two visual multiple-choice branches of Q1. */
export function UnitFourQuestionOneFigures() {
  return <div className="space-y-4" data-geometry-figure="u4-01">
    <figure className="rounded-xl border border-slate-200 bg-white p-3">
      <figcaption className="mb-2 text-center text-sm text-slate-700">رسوم الفرع 1: اختر زوج الشكلين المتناظرين بالنسبة إلى نقطة.</figcaption>
      <svg role="img" aria-label="ثلاثة أزواج مرقمة من الأشكال" viewBox="0 0 540 295" direction="ltr" className="mx-auto block max-h-80 w-full">
        <g strokeWidth="2.5" strokeLinejoin="round"><Pair x={360} variant={1} /><Pair x={180} variant={2} /><Pair x={0} variant={3} /></g>
        <g stroke="#93c95f" fill="none"><rect x="1" y="1" width="538" height="285"/><path d="M180 1 V286 M360 1 V286"/></g>
        <g textAnchor="middle" fontSize="14" fill="#111827" stroke="#111827"><circle cx="442" cy="262" r="10" fill="none"/><circle cx="262" cy="262" r="10" fill="none"/><circle cx="82" cy="262" r="10" fill="none"/><g stroke="none"><text x="442" y="267">1</text><text x="262" y="267">2</text><text x="82" y="267">3</text></g></g>
      </svg>
    </figure>
    <figure className="rounded-xl border border-slate-200 bg-white p-3">
      <figcaption className="mb-2 text-center text-sm text-slate-700">رسوم الفرع 4: اختر الشكل الذي له مركز تناظر.</figcaption>
      <svg role="img" aria-label="ثلاثة مربعات مرقمة فيها خطوط داخلية مختلفة" viewBox="0 0 540 185" direction="ltr" className="mx-auto block max-h-64 w-full">
        <g fill="none" stroke="#e84a2c" strokeWidth="2.2" strokeLinejoin="round">
          <path d="M 395 26 H 495 V 126 H 395 Z M 395 86 L 455 26 M 395 126 L 495 26" />
          <path d="M 215 26 H 315 V 126 H 215 Z M 215 86 L 255 26 L 315 86 L 235 126 Z" />
          <path d="M 35 26 H 135 V 126 H 35 Z M 35 46 L 115 26 L 135 106 L 55 126 Z" />
        </g>
        <g stroke="#93c95f" fill="none"><rect x="1" y="1" width="538" height="150"/><path d="M180 1 V151 M360 1 V151"/></g>
        <g textAnchor="middle" fontSize="14" fill="#111827" stroke="#111827"><circle cx="445" cy="169" r="10" fill="none"/><circle cx="265" cy="169" r="10" fill="none"/><circle cx="85" cy="169" r="10" fill="none"/><g stroke="none"><text x="445" y="174">1</text><text x="265" y="174">2</text><text x="85" y="174">3</text></g></g>
      </svg>
    </figure>
  </div>;
}

/** Faithful reproduction of Q2's printed waves and boats, including sail placement. */
export function UnitFourQuestionTwoFigures() {
  return <figure data-geometry-figure="u4-02" className="rounded-xl border border-slate-200 bg-white p-3">
    <svg role="img" aria-label="حالتان: منحنيان وقاربان حول النقطتين O" viewBox="0 0 740 300" direction="ltr" className="mx-auto block max-h-80 w-full">
      <g fill="none" stroke="#94c970"><rect x="2" y="2" width="736" height="288"/><path d="M 400 2 V 290"/></g>
      <g fill="none" stroke="#111827" strokeWidth="2.3" strokeLinecap="round">
        <path d="M 425 127 C 475 45 535 95 570 105 C 605 115 665 165 715 83" />
        <path d="M 425 207 C 475 125 535 175 570 185 C 605 195 665 245 715 163" />
      </g>
      <g stroke="#e95a32" strokeWidth="4" strokeLinejoin="round" fill="#9b6337">
        <path d="M 25 120 L 65 95 L 180 95 L 200 120 Z"/><path d="M 230 137 L 390 137 L 350 162 L 255 162 Z"/>
        <path fill="none" d="M 112 120 V 231 M 311 137 V 32"/>
      </g>
      <g fill="#d5ead1" stroke="#111827" strokeWidth="2"><path d="M 112 140 L 65 140 L 112 230 Z"/><path d="M 311 32 L 263 117 L 311 117 Z"/></g>
      <g stroke="#111827" strokeWidth="1.5"><path d="M 566 141 L 574 149 M 574 141 L 566 149" /></g>
      <g fill="#111827" fontFamily="serif" fontSize="17"><text x="578" y="160">O</text><text x="205" y="137">× O</text></g>
      <g fill="#111827" textAnchor="middle" fontSize="17"><text x="570" y="276">الحالة 1</text><text x="200" y="276">الحالة 2</text></g>
    </svg>
    <figcaption className="text-center text-xs leading-6 text-slate-600">الشكلان كما في المصدر؛ استخدم الورق الشفاف لاختبار نصف دورة حول O.</figcaption>
  </figure>;
}
