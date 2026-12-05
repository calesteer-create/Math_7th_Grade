"use client";
import { useState } from "react";
import MathText from "@/components/MathText";
import { UNIT_EXERCISE_NOTICE, unitExerciseTabLabels, type UnitExercisesFile } from "@/lib/unit-exercises";
import { gradeGeometryText, type GeometryExercise } from "@/lib/unit-three-exercises";
import UnitThreeFigure from "./UnitThreeFigure";
import GeometryWorkspace from "./GeometryWorkspace";
import UnitExerciseTabs from "./UnitExerciseTabs";

type Entry={answer:string;attempted:boolean;reveal:boolean;hints:boolean;drawing:boolean};
const EMPTY:Entry={answer:"",attempted:false,reveal:false,hints:false,drawing:false};

function ExerciseCard({ exercise, entry, onUpdate }: { exercise: GeometryExercise; entry: Record<string, Entry>; onUpdate: (key: string, patch: Partial<Entry>) => void }) {
  return <article data-unit-exercise={exercise.key} className="card space-y-5 p-5">
    <h2 data-main-question className="flex items-start gap-3 text-lg font-extrabold leading-9" style={{color:'#047857'}}><span className="shrink-0" dir="ltr">{exercise.number}.</span><MathText text={exercise.prompt}/></h2>
    <UnitThreeFigure number={exercise.number}/>
    <div className="space-y-5">{exercise.fields.map(field=>{
      const key=`${exercise.key}-${field.key}`, part=entry[key]??EMPTY;
      const grade=part.attempted?gradeGeometryText(field,part.answer):null;
      const canAttempt=part.answer.trim().length>0||part.drawing;
      return <section key={key} data-unit-part={key} className="space-y-3 rounded-xl border border-slate-200 p-4">
        <h3 data-sub-question className="font-bold leading-8" style={{color:'#000'}}><MathText text={field.label}/></h3>
        <label className="block text-sm font-bold text-black" htmlFor={key}>{field.type==='text'?'إجابتك':'محاولتك: المعطيات، الخطوات والتعليل'}</label>
        {field.type==='text'?<input id={key} className="input w-full" value={part.answer} onChange={e=>onUpdate(key,{answer:e.target.value,attempted:false,reveal:false})} autoComplete="off" maxLength={300}/>:<textarea id={key} className="input min-h-36 w-full resize-y text-black" value={part.answer} onChange={e=>onUpdate(key,{answer:e.target.value,attempted:false,reveal:false})} maxLength={6000} placeholder="اكتب فكرتك وخطوات البرهان أو الإنشاء، ويمكنك استعمال الرموز ∥ و⊥ و= و′."/>}
        {field.type==='construction'&&<GeometryWorkspace id={key} onAttempt={()=>onUpdate(key,{drawing:true,attempted:false,reveal:false})}/>}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary text-xs disabled:opacity-40" disabled={!canAttempt} onClick={()=>onUpdate(key,{attempted:true,reveal:false})}>{field.type==='text'?'تحقّق من إجابتي':'سجّل محاولتي للمراجعة'}</button>
          <button type="button" className="btn btn-ghost text-xs" onClick={()=>onUpdate(key,{hints:!part.hints})}>تلميح</button>
          <button type="button" className="btn btn-ghost text-xs disabled:opacity-40" disabled={!part.attempted} onClick={()=>onUpdate(key,{reveal:!part.reveal})}>{part.reveal?'إخفاء الحل':'الحل ومعايير المراجعة'}</button>
        </div>
        {part.hints&&<aside className="rounded-lg bg-sky-50 p-3 text-sm leading-7">{exercise.hints.map((h,i)=><p key={h}>{i+1}. {h}</p>)}</aside>}
        {part.attempted&&<p role="status" data-geometry-feedback={grade===null?'review':grade?'correct':'wrong'} className="rounded-lg bg-slate-50 p-3 text-sm leading-7">{grade===null?'سُجّلت محاولتك مؤقتًا. هذا برهان أو إنشاء حر: لا نحكم آليًا بصحته. افتح الحل، وقارن كل خطوة وشرط، واستعن بالمعلّم عند الحاجة.':grade?'إجابة صحيحة.':'راجع الإجابة. اكتب الاسم الرياضي أو أحرف الخيارات الصحيحة كلها، دون إضافة تعليل في هذا الحقل؛ ثم قارن بالحل.'}</p>}
        {part.reveal&&<div data-unit-solution className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4"><h4 className="font-bold text-emerald-900">الحل المفسّر خطوة بخطوة</h4><ol className="list-inside list-decimal space-y-2 text-sm leading-8 text-black">{field.review.map((step,i)=><li key={i}><MathText text={step}/></li>)}</ol>{field.type!=='text'&&<label className="flex items-start gap-2 text-sm leading-7 text-black"><input type="checkbox" className="mt-2"/>راجعت المعطيات، وصحة الخاصية المستعملة، وترتيب الرؤوس، وربط كل نتيجة بسببها. هذه مراجعة ذاتية وليست تصحيحًا آليًا.</label>}</div>}
      </section>;
    })}</div>
    <p className="text-xs leading-7 text-slate-500" data-source-citation>{exercise.source}</p>
  </article>;
}

export default function UnitThreeExercises({data}:{data:UnitExercisesFile}) {
  const [entries,setEntries]=useState<Record<string,Entry>>({});
  const exercises=data.exercises as GeometryExercise[];
  const labels=unitExerciseTabLabels(exercises);
  const update=(key:string,patch:Partial<Entry>)=>setEntries(all=>({...all,[key]:{...EMPTY,...all[key],...patch}}));
  const done=(exercise:GeometryExercise)=>exercise.fields.every(field=>entries[`${exercise.key}-${field.key}`]?.attempted);
  const solved=exercises.filter(done).length;
  return <div data-unit-exercises="3" className="space-y-6">
    <header className="card p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0 flex-1"><h1 className="text-2xl font-black text-emerald-800">{data.title}</h1><p className="mt-3 text-sm leading-8">{data.intro}</p><p className="mt-2 text-xs leading-7 text-slate-600">{UNIT_EXERCISE_NOTICE} احتفظ بحلك في كراسك قبل مغادرة الصفحة.</p></div><div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center"><p className="text-[10px] font-bold text-emerald-700">أنجزت في هذه الجلسة</p><p className="mt-1 text-xl font-black text-emerald-800" dir="ltr" data-unit-progress>{solved} / {exercises.length}</p></div></div></header>
    <UnitExerciseTabs tabs={exercises.map((exercise,index)=>({key:exercise.key,label:labels[index],done:done(exercise)}))} renderPanel={index=><ExerciseCard exercise={exercises[index]} entry={entries} onUpdate={update}/>}/>
  </div>;
}
