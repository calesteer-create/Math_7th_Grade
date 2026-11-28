import { add, dist, scale, svgParallelArrow, svgPoints, svgRightAngleMark, svgTickMarks, toSvg, unit, vec, type Pt } from '@/lib/geometry-core';
import { properties, QUAD_FIGURES, type Quad, type QuadFigureKind, type QuadMarks } from '@/lib/quadrilateral-classification';

export function QuadrilateralSvg({ quad, marks, caption }: { quad: Quad; marks: QuadMarks; caption: string }) {
  const [a,b,c,d] = quad;
  const props = properties(quad);
  const x = quad.map(p => p.x), y = quad.map(p => p.y);
  const k = Math.min(270 / (Math.max(...x) - Math.min(...x)), 138 / (Math.max(...y) - Math.min(...y)));
  const project = (p: Pt) => toSvg(p, { originX: 170 - k * (Math.min(...x)+Math.max(...x))/2, originY: 100 + k * (Math.min(...y)+Math.max(...y))/2, scale: k });
  const [A,B,C,D] = quad.map(project);
  const M = props.intersection && project(props.intersection);
  const diagonal = marks !== 'parallel' && marks !== 'pair';
  const ticks = (p: Pt, q: Pt, n: 1 | 2) => svgTickMarks(p,q,n,0.5,5).map(([u,v])=>`M ${u.x} ${u.y} L ${v.x} ${v.y}`).join(' ');
  const line = (p: Pt,q: Pt) => `M ${p.x} ${p.y} L ${q.x} ${q.y}`;
  const center = scale(quad.map(project).reduce(add), 1/4);
  return <figure className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-3">
    <svg viewBox="0 0 340 200" className="mx-auto w-full max-w-sm" role="img" aria-label={caption} data-quad-figure="true">
      <polygon points={svgPoints([A,B,C,D])} fill="#e0f2fe" stroke="#1e40af" strokeWidth="2.5"/>
      {diagonal && <path d={`${line(A,C)} ${line(B,D)}`} fill="none" stroke="#b45309" strokeWidth="2"/>}
      <g fill="none" stroke="#0f172a" strokeWidth="1.8">
        {(marks === 'parallel' || marks === 'pair') && props.parallelAB && <path d={`${svgParallelArrow(A,B,0.38)} ${svgParallelArrow(D,C,0.38)}`}/>}
        {marks === 'parallel' && props.parallelAD && <path d={[0.43,0.57].map(t=>`${svgParallelArrow(A,D,t)} ${svgParallelArrow(B,C,t)}`).join(' ')}/>}
        {marks === 'pair' && props.parallelAB && Math.abs(dist(a,b)-dist(c,d)) < 1e-6 && <path d={`${ticks(A,B,1)} ${ticks(D,C,1)}`}/>}
        {marks === 'midpoints' && M && props.intersection && <path d={`${Math.abs(dist(a,props.intersection)-dist(c,props.intersection)) < 1e-6 ? `${ticks(A,M,1)} ${ticks(C,M,1)}` : ''} ${Math.abs(dist(b,props.intersection)-dist(d,props.intersection)) < 1e-6 ? `${ticks(B,M,2)} ${ticks(D,M,2)}` : ''}`}/>}
        {marks === 'corner' && props.rectangle && <path d={svgRightAngleMark(B,A,D)}/>}
        {marks === 'perpendicular' && M && props.perpendicular && <path d={svgRightAngleMark(A,M,B)}/>}
      </g>
      {diagonal && M && <><circle cx={M.x} cy={M.y} r="2.6" fill="#0f172a"/><text x={M.x+12} y={M.y+20} fontSize="14">M</text></>}
      {[A,B,C,D].map((p,i) => {const label = add(p,scale(unit(vec(center,p)),16)); return <text key={i} x={label.x} y={label.y} textAnchor="middle" dominantBaseline="central" fontWeight="bold" fill="#0f172a">{'ABCD'[i]}</text>;})}
    </svg>
    <figcaption className="text-center text-sm text-slate-700">{caption}</figcaption>
  </figure>;
}
export default function QuadrilateralFigure({ kind, neutral = false }: { kind: QuadFigureKind; neutral?: boolean }) {
  return <QuadrilateralSvg {...QUAD_FIGURES[kind]} caption={neutral ? "اقرأ العلامات على الرباعي ABCD." : QUAD_FIGURES[kind].caption}/>;
}
