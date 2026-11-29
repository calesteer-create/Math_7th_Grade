"use client";
import { useState, type PointerEvent } from "react";
type Point={x:number;y:number};
type Shape={a:Point;b:Point;tool:"segment"|"circle"};
/** Local scratch geometry only. No notebook, progress, persistence or shared styles. */
export default function GeometryWorkspace({id,onAttempt}:{id:string;onAttempt:()=>void}) {
  const [tool,setTool]=useState<"segment"|"circle">("segment");
  const [start,setStart]=useState<Point|null>(null);
  const [shapes,setShapes]=useState<Shape[]>([]);
  const [x,setX]=useState("0"),[y,setY]=useState("0");
  function place(p:Point){
    if(!start)setStart(p);
    else {setShapes(s=>[...s,{a:start,b:p,tool}]);setStart(null);onAttempt();}
  }
  function click(event:PointerEvent<SVGSVGElement>){const rect=event.currentTarget.getBoundingClientRect();place({x:Math.round((event.clientX-rect.left)*600/rect.width/15)*15,y:Math.round((event.clientY-rect.top)*300/rect.height/15)*15});}
  return <fieldset className="rounded-xl border border-slate-200 p-3" data-geometry-workspace={id}>
    <legend className="px-2 text-sm font-bold text-black">مساحة الإنشاء الهندسي — {id}</legend>
    <p className="mb-2 text-xs leading-6 text-slate-600">شبكة مساعدة وليست قياسًا بالسنتيمتر. اختر طرفي القطعة، أو المركز ثم نقطة من الدائرة. يمكنك أيضًا الإنشاء في كراسك وكتابة خطواته في حقل الإجابة. الرسم لا يُصحّح آليًا.</p>
    <div className="mb-2 flex flex-wrap gap-2">
      <button type="button" className="btn btn-ghost text-xs" aria-pressed={tool==='segment'} onClick={()=>{setTool('segment');setStart(null);}}>قطعة مستقيمة</button>
      <button type="button" className="btn btn-ghost text-xs" aria-pressed={tool==='circle'} onClick={()=>{setTool('circle');setStart(null);}}>دائرة</button>
      <button type="button" className="btn btn-ghost text-xs" onClick={()=>{setShapes(s=>s.slice(0,-1));setStart(null);}}>تراجع</button>
      <button type="button" className="btn btn-ghost text-xs" onClick={()=>{setShapes([]);setStart(null);}}>مسح الرسم</button>
    </div>
    <svg viewBox="0 0 600 300" className="block w-full touch-none rounded-lg border border-slate-300 bg-white" onPointerDown={click} role="img" aria-label={`مساحة رسم ${id}`}>
      {Array.from({length:41},(_,i)=><line key={`x${i}`} x1={i*15} x2={i*15} y1="0" y2="300" stroke="#e2e8f0"/>)}
      {Array.from({length:21},(_,i)=><line key={`y${i}`} x1="0" x2="600" y1={i*15} y2={i*15} stroke="#e2e8f0"/>)}
      {shapes.map((s,i)=>s.tool==='segment'?<line key={i} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke="#111" strokeWidth="2"/>:<circle key={i} cx={s.a.x} cy={s.a.y} r={Math.hypot(s.a.x-s.b.x,s.a.y-s.b.y)} fill="none" stroke="#315c9e" strokeWidth="2"/>)}
      {start&&<circle cx={start.x} cy={start.y} r="4" fill="#047857"/>}
    </svg>
    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs" dir="ltr">
      <label>x (0–40) <input aria-label={`x ${id}`} type="number" min="0" max="40" value={x} onChange={e=>setX(e.target.value)} className="input w-20"/></label>
      <label>y (0–20) <input aria-label={`y ${id}`} type="number" min="0" max="20" value={y} onChange={e=>setY(e.target.value)} className="input w-20"/></label>
      <button type="button" className="btn btn-ghost text-xs" disabled={x===''||y===''||!Number.isFinite(+x)||!Number.isFinite(+y)||+x<0||+x>40||+y<0||+y>20} onClick={()=>place({x:+x*15,y:300-+y*15})}>إضافة نقطة الأداة بلوحة المفاتيح</button>
    </div>
    <p aria-live="polite" className="mt-2 text-xs text-slate-600">{start?'اختر النقطة الثانية.':'اختر النقطة الأولى.'} عدد العناصر: {shapes.length}</p>
  </fieldset>;
}
