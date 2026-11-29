import { unitThreeFigures, type GeometryModel } from "@/lib/unit-three-figures";
import { pt, type Pt } from "@/lib/geometry-core";

function Figure({model,n,index}:{model:GeometryModel;n:number;index:number}) {
  const all=[...Object.values(model.points),...(model.circles??[]).flatMap(c=>[pt(c.center.x-c.radius,c.center.y-c.radius),pt(c.center.x+c.radius,c.center.y+c.radius)])];
  const xs=all.map(p=>p.x),ys=all.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const s=Math.min(440/Math.max(maxX-minX,1),240/Math.max(maxY-minY,1));
  const X=(p:Pt)=>50+(p.x-minX)*s,Y=(p:Pt)=>45+(maxY-p.y)*s;
  const w=(maxX-minX)*s+100,h=(maxY-minY)*s+90;
  const p=model.points;
  const edgeColor=(edge:string,i:number)=>{
    if(n===1)return '#ed532d';
    if(n===2)return (index===0?i===0:i===1)?'#ed532d':'#315c9e';
    if(n===18 || (n===16&&edge==='FE') || (n===19&&['AC','EF'].includes(edge)))return '#111';
    if(n===21){if(['EF','PQ'].includes(edge))return '#111';if(['PE','EQ','QF','FP'].includes(edge))return '#008b8b';}
    if(['HT','JB','DH','AE','EC','CF','FA','DE','BF'].includes(edge))return '#ed532d';
    return n===15?'#111':'#315c9e';
  };
  const unit=(a:Pt,b:Pt)=>{const d=Math.hypot(b.x-a.x,b.y-a.y);return pt((b.x-a.x)/d,(b.y-a.y)/d);};
  return <figure className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
    {n===2&&<figcaption className="text-center font-bold text-black">{['a','b','c'][index]}</figcaption>}
    <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto block max-h-80 w-full" role="img" aria-label={`الشكل المرجعي للسؤال ${n}${n===2?`، الحالة ${['a','b','c'][index]}`:''}`} direction="ltr">
      {model.grid&&Array.from({length:11},(_,i)=><line key={`v${i}`} x1={X(pt(i,0))} x2={X(pt(i,0))} y1={Y(pt(0,0))} y2={Y(pt(0,2))} stroke="#ef542f" strokeDasharray="6 6"/>)}
      {model.grid&&[0,1,2].map(i=><line key={`h${i}`} x1={X(pt(0,i))} x2={X(pt(10,i))} y1={Y(pt(0,i))} y2={Y(pt(0,i))} stroke="#ef542f" strokeDasharray="6 6"/>)}
      {model.circles?.map((c,i)=><circle key={i} cx={X(c.center)} cy={Y(c.center)} r={c.radius*s} stroke={i?'#315c9e':'#ed532d'} strokeWidth="2" fill="none"/>)}
      {model.edges.map((e,i)=><line key={e} x1={X(p[e[0]])} y1={Y(p[e[0]])} x2={X(p[e[1]])} y2={Y(p[e[1]])} stroke={edgeColor(e,i)} strokeWidth="2.5"/>)}
      {model.ticks?.flatMap(([edge,count])=>{const a=p[edge[0]],b=p[edge[1]],u=unit(a,b),m=pt((X(a)+X(b))/2,(Y(a)+Y(b))/2);return Array.from({length:count},(_,j)=>{const off=(j-(count-1)/2)*5;return <line key={`${edge}${j}`} x1={m.x+off*u.x-5*u.y} y1={m.y-off*u.y-5*u.x} x2={m.x+off*u.x+5*u.y} y2={m.y-off*u.y+5*u.x} stroke="#111" strokeWidth="1.6"/>;});})}
      {model.right?.map(([a,b,c])=>{const u=unit(p[b],p[a]),v=unit(p[b],p[c]),bx=X(p[b]),by=Y(p[b]);return <path key={b} d={`M ${bx+11*u.x} ${by-11*u.y} l ${11*v.x} ${-11*v.y} l ${-11*u.x} ${11*u.y}`} fill="none" stroke="#111" strokeWidth="1.5"/>;})}
      {model.angles?.map(([a,b,c])=>{const u=unit(p[b],p[a]),v=unit(p[b],p[c]),r=21;return <path key={b} d={`M ${X(p[b])+r*u.x} ${Y(p[b])-r*u.y} A ${r} ${r} 0 0 ${u.x*v.y-u.y*v.x>0?0:1} ${X(p[b])+r*v.x} ${Y(p[b])-r*v.y}`} fill="none" stroke="#111" strokeWidth="1.5"/>;})}
      {Object.entries(p).filter(([k])=>k!=='O').map(([k,v])=><g key={k}><circle cx={X(v)} cy={Y(v)} r={n===2?2:3} fill="#111"/>{n!==2&&<text x={X(v)+(k==='M'?13:0)} y={Y(v)+(v.y===minY?24:-12)} textAnchor="middle" fontSize="18" fill="#111" fontFamily="serif" fontStyle="italic">{k}</text>}</g>)}
      {model.labels?.map((l,i)=><text key={i} x={X(l.at)} y={Y(l.at)} textAnchor="middle" fontSize="14" fill="#111">{l.text}</text>)}
    </svg>
    <figcaption className="text-center text-xs text-slate-600">رسم توضيحي للمعطيات؛ لا تستنتج أطوالًا أو زوايا من مظهره.</figcaption>
  </figure>;
}
export default function UnitThreeFigure({number}:{number:number}) {
  const models=unitThreeFigures(number);
  if(!models.length)return null;
  return <div className={number===2?'grid gap-3 md:grid-cols-3':'mx-auto max-w-2xl'} data-geometry-figure={number}>{models.map((model,index)=><Figure key={index} model={model} n={number} index={index}/>)}</div>;
}
