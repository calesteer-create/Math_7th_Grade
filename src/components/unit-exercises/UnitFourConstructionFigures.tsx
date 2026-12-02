// Source-specific diagrams for Unit 4; SVG coordinates are local and do not change shared styles.
function Stage({ x, y, stage }: { x: number; y: number; stage: 1 | 2 | 3 | 4 }) {
  return <g transform={`translate(${x} ${y})`}>
    <text x="145" y="18" textAnchor="middle" fontSize="16">{stage}</text>
    <path d="M 30 68 H 180" fill="none" stroke="#2459a8" strokeWidth="2.5" />
    <text x="177" y="55" fontSize="15">d</text>
    <circle cx="75" cy="105" r="3" fill="#111827" /><text x="58" y="111" fontSize="15">O</text>
    {stage >= 2 && <g><path d="M75 22 V160" stroke="#dc2626" strokeWidth="2"/><path d="M75 68 h12 v-12 h-12" stroke="#111827" fill="none"/><text x="57" y="60" fontSize="15">A</text></g>}
    {stage >= 3 && <g><circle cx="75" cy="142" r="3" fill="#111827"/><text x="47" y={stage === 4 ? 134 : 148} fontSize="15">A′</text><path d="M68 84 h14 M68 88 h14 M68 121 h14 M68 125 h14" stroke="#111827"/></g>}
    {stage === 4 && <g><path d="M 14 142 H 192" stroke="#238647" strokeWidth="2.5"/><path d="M75 142 h12 v-12 h-12" stroke="#111827" fill="none"/><text x="15" y="133" fontSize="15">d′</text></g>}
  </g>;
}
export function UnitFourQuestionSixteenFigure() {
  return <figure data-geometry-figure="u4-16" className="rounded-xl border border-slate-200 bg-white p-3">
    <svg viewBox="0 0 430 365" direction="ltr" role="img" aria-label="مراحل خالد الأربع لإنشاء نظير المستقيم" className="mx-auto block max-h-96 w-full">
      <Stage x={215} y={0} stage={1}/><Stage x={0} y={0} stage={2}/><Stage x={215} y={180} stage={3}/><Stage x={0} y={180} stage={4}/>
    </svg><figcaption className="text-center text-xs leading-6 text-slate-600">المراحل الأربع المعروضة في السؤال؛ راجع كل مرحلة وعلّل.</figcaption>
  </figure>;
}
function ArcCase({ x, number }: { x: number; number: 1 | 2 | 3 | 4 }) {
  const o = number === 1 ? [80 + 65 / Math.sqrt(2), 112 - 65 / Math.sqrt(2)] : number === 2 ? [153,80] : number === 3 ? [80,112] : [118,96];
  return <g transform={`translate(${x} 0)`}>
    <path d="M80 112 V47 M80 112 H145" stroke="#64748b" strokeDasharray="2 3" fill="none" />
    <path d="M80 47 A65 65 0 0 1 145 112" stroke="#2459a8" strokeWidth="2.2" fill="none"/>
    <path d="M80 101 h11 v11" stroke="#111827" fill="none"/>
    <circle cx={o[0]} cy={o[1]} r="3.5" fill="#dc2626"/><text x={number === 3 ? o[0]-17 : o[0]+8} y={number === 3 ? o[1]-13 : o[1]-7} fontSize="15">O</text>
    <text x="65" y="51" fontSize="15">B</text><text x="148" y="125" fontSize="15">A</text><text x="64" y="128" fontSize="15">I</text>
    {number===1 && <g stroke="#111827" strokeWidth="1.2"><path d="M105 52 l-4 8 M109 54 l-4 8 M140 79 l8 -3 M141 83 l8 -3"/></g>}
    <text x="110" y="155" textAnchor="middle" fontSize="16">{number}</text>
  </g>;
}
export function UnitFourQuestionSeventeenFigure() {
  return <figure data-geometry-figure="u4-17" className="rounded-xl border border-slate-200 bg-white p-3">
    <svg viewBox="0 0 760 175" direction="ltr" role="img" aria-label="أربع حالات لموضع النقطة O بالنسبة للقوس AB" className="mx-auto block max-h-64 w-full">
      <rect x="1" y="1" width="758" height="173" fill="none" stroke="#2459a8"/>
      <ArcCase x={0} number={4}/><ArcCase x={180} number={3}/><ArcCase x={360} number={2}/><ArcCase x={540} number={1}/>
    </svg><figcaption className="text-center text-xs leading-6 text-slate-600">أنشئ نظير القوس في كل موضع للنقطة O.</figcaption>
  </figure>;
}
