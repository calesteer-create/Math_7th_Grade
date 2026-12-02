// The numbered source panels are drawn with their original grid incidence and stroke topology.
export function UnitFourQuestionThreeFigure() {
  return <figure data-geometry-figure="u4-03" className="rounded-xl border border-slate-200 bg-white p-3">
    <svg viewBox="0 0 670 260" direction="ltr" role="img" aria-label="شكلان على شبكتين للحالتين 1 و2" className="mx-auto block w-full max-h-80">
      <defs><pattern id="u4q3-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 H 0 V 20" stroke="#a9c5d7" strokeWidth="0.7" strokeDasharray="1 3" fill="none"/></pattern></defs>
      <g transform="translate(20 10)"><rect width="300" height="220" fill="url(#u4q3-grid)" stroke="#aac6d7"/>
        <g fill="none" stroke="#e34c34" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M140 20 L80 60 H200 Z M140 20 V80 M40 80 H240 L220 100 L240 120 H40 L60 100 Z M60 100 H220 M140 120 V180 M80 140 H200 L140 180 Z"/>
        </g><text x="150" y="245" textAnchor="middle" fontSize="15">الحالة 2</text>
      </g>
      <g transform="translate(350 10)"><rect width="300" height="220" fill="url(#u4q3-grid)" stroke="#aac6d7"/>
        <g fill="none" stroke="#e34c34" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M160 40 H280 L240 100 L260 120 H180 L220 100 Z M20 180 H140 L80 120 L120 100 H40 L60 120 Z"/>
        </g><text x="150" y="245" textAnchor="middle" fontSize="15">الحالة 1</text>
      </g>
    </svg><figcaption className="text-center text-xs leading-6 text-slate-600">اختبر التناظر في كل شكل مع الاستعانة بالشبكة.</figcaption>
  </figure>;
}
export function UnitFourQuestionFourFigure() {
  return <figure data-geometry-figure="u4-04" className="rounded-xl border border-slate-200 bg-white p-3">
    <svg viewBox="0 0 720 170" direction="ltr" role="img" aria-label="أربع حالات مرقمة لأزواج الصور" className="mx-auto block max-h-64 w-full">
      <g fill="none" stroke="#2459a8" strokeWidth="1"><rect x="1" y="1" width="718" height="168"/><path d="M180 1 V169 M360 1 V169 M540 1 V169"/></g>
      <g fill="none" stroke="#255ba9" strokeWidth="2" strokeLinejoin="round"><path d="M12 90 L23 84 L37 98 L94 59 L39 116 Z"/><path d="M168 90 L157 96 L143 82 L86 121 L141 64 Z"/></g>
      <g fill="none" stroke="#168963" strokeWidth="2" strokeLinejoin="round"><path d="M195 69 L236 20 L266 29 L269 43 L240 34 Z"/><path d="M195 146 L236 97 L266 106 L269 120 L240 111 Z"/></g>
      <g fill="none" stroke="#8b3597" strokeWidth="2" strokeLinejoin="round"><path d="M375 50 L403 59 L451 20 L406 75 L378 65 Z"/><path d="M375 127 L403 136 L451 97 L406 152 L378 142 Z"/></g>
      <g fill="none" stroke="#e65032" strokeWidth="2" strokeLinejoin="round"><path d="M555 20 L596 64 L625 58 L621 73 L591 79 Z"/><path d="M555 124 L584 132 L630 96 L587 150 L557 139 Z"/></g>
      <g fill="#111827" fontSize="15" textAnchor="middle"><text x="160" y="20">4</text><text x="340" y="20">3</text><text x="520" y="20">2</text><text x="700" y="20">1</text></g>
    </svg><figcaption className="text-center text-xs leading-6 text-slate-600">افحص نصفي الدورة لكل زوج، دون افتراض أن التطابق وحده يكفي.</figcaption>
  </figure>;
}
