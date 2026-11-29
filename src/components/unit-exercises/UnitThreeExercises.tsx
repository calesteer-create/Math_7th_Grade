"use client";
import { useState } from "react";
import MathText from "@/components/MathText";
import { UNIT_EXERCISE_NOTICE, type UnitExercisesFile } from "@/lib/unit-exercises";
import { gradeGeometryText, type GeometryExercise } from "@/lib/unit-three-exercises";
import UnitThreeFigure from "./UnitThreeFigure";
import GeometryWorkspace from "./GeometryWorkspace";

type Entry={answer:string;attempted:boolean;reveal:boolean;hints:boolean;drawing:boolean};
const EMPTY:Entry={answer:"",attempted:false,reveal:false,hints:false,drawing:false};
export default function UnitThreeExercises({data}:{data:UnitExercisesFile}) {
  const [entries,setEntries]=useState<Record<string,Entry>>({});
  const exercises=data.exercises as GeometryExercise[];
  const update=(key:string,patch:Partial<Entry>)=>setEntries(all=>({...all,[key]:{...EMPTY,...all[key],...patch}}));
  return <div data-unit-exercises="3" className="space-y-6">
    <header className="card p-5"><h1 className="text-2xl font-black text-emerald-800">{data.title}</h1><p className="mt-3 text-sm leading-8">{data.intro}</p><p className="mt-2 text-xs leading-7 text-slate-600">{UNIT_EXERCISE_NOTICE} احتفظ بحلك في كراسك قبل مغادرة الصفحة.</p></header>
    {exercises.map(exercise=><article key={exercise.key} data-unit-exercise={exercise.key} className="card space-y-5 p-5">
      <h2 data-main-question className="flex items-start gap-3 text-lg font-extrabold leading-9" style={{color:'#047857'}}><span className="shrink-0" dir="ltr">{exercise.number}.</span><MathText text={exercise.prompt}/></h2>
      <UnitThreeFigure number={exercise.number}/>
      <div className="space-y-5">{exercise.fields.map(field=>{
        const key=`${exercise.key}-${field.key}`,entry=entries[key]??EMPTY;
        const grade=entry.attempted?gradeGeometryText(field,entry.answer):null;
        const canAttempt=entry.answer.trim().length>0||entry.drawing;
        return <section key={key} data-unit-part={key} className="space-y-3 rounded-xl border border-slate-200 p-4">
          <h3 data-sub-question className="font-bold leading-8" style={{color:'#000'}}><MathText text={field.label}/></h3>
          <label className="block text-sm font-bold text-black" htmlFor={key}>{field.type==='text'?'إجابتك':'محاولتك: المعطيات، الخطوات والتعليل'}</label>
          {field.type==='text'?<input id={key} className="input w-full" value={entry.answer} onChange={e=>update(key,{answer:e.target.value,attempted:false,reveal:false})} autoComplete="off" maxLength={300}/>:<textarea id={key} className="input min-h-36 w-full resize-y text-black" value={entry.answer} onChange={e=>update(key,{answer:e.target.value,attempted:false,reveal:false})} maxLength={6000} placeholder="اكتب فكرتك وخطوات البرهان أو الإنشاء، ويمكنك استخدام الرموز ∥ و⊥ و= و′."/>}
          {field.type==='construction'&&<GeometryWorkspace id={key} onAttempt={()=>update(key,{drawing:true,attempted:false,reveal:false})}/>}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary text-xs disabled:opacity-40" disabled={!canAttempt} onClick={()=>update(key,{attempted:true,reveal:false})}>{field.type==='text'?'تحقّق من إجابتي':'سجّل محاولتي للمراجعة'}</button>
            <button type="button" className="btn btn-ghost text-xs" onClick={()=>update(key,{hints:!entry.hints})}>تلميح</button>
            <button type="button" className="btn btn-ghost text-xs disabled:opacity-40" disabled={!entry.attempted} onClick={()=>update(key,{reveal:!entry.reveal})}>{entry.reveal?'إخفاء الحل':'الحل ومعايير المراجعة'}</button>
          </div>
          {entry.hints&&<aside className="rounded-lg bg-sky-50 p-3 text-sm leading-7">{exercise.hints.map((h,i)=><p key={h}>{i+1}. {h}</p>)}</aside>}
          {entry.attempted&&<p role="status" data-geometry-feedback={grade===null?'review':grade?'correct':'wrong'} className="rounded-lg bg-slate-50 p-3 text-sm leading-7">{grade===null?'سُجّلت محاولتك مؤقتًا. هذا برهان أو إنشاء حر: لا نحكم آليًا بصحته. افتح الحل، وقارن كل خطوة وشرط، واستعن بالمعلّم عند الحاجة.':grade?'إجابة صحيحة.':'راجع الإجابة. اكتب الاسم الرياضي أو أحرف الخيارات الصحيحة كلها، دون إضافة تعليل في هذا الحقل؛ ثم قارن بالحل.'}</p>}
          {entry.reveal&&<div data-unit-solution className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4"><h4 className="font-bold text-emerald-900">الحل المفسّر خطوة بخطوة</h4><ol className="list-inside list-decimal space-y-2 text-sm leading-8 text-black">{field.review.map((step,i)=><li key={i}><MathText text={step}/></li>)}</ol>{field.type!=='text'&&<label className="flex items-start gap-2 text-sm leading-7 text-black"><input type="checkbox" className="mt-2"/>راجعت المعطيات، وصحة الخاصية المستعملة، وترتيب الرؤوس، وربط كل نتيجة بسببها. هذه مراجعة ذاتية وليست تصحيحًا آليًا.</label>}</div>}
        </section>;
      })}</div>
      <p className="text-xs leading-7 text-slate-500" data-source-citation>{exercise.source}</p>
    </article>)}
  </div>;
}
