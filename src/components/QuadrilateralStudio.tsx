'use client';
import { useState } from 'react';
import { QuadrilateralSvg } from '@/components/figures/QuadrilateralFigure';
import { dist } from '@/lib/geometry-core';
import { bisectTrial, properties, specialTrial, type QuadMode } from '@/lib/quadrilateral-classification';

export default function QuadrilateralStudio({ mode }: { mode: QuadMode }) {
  const [offset,setOffset] = useState(2);
  const [p,setP] = useState(4);
  const [q,setQ] = useState(3);
  const [slant,setSlant] = useState(0);
  const isBisect = mode === 'bisect';
  const quad = isBisect ? bisectTrial(offset) : specialTrial(p,q,slant);
  const [a,b,c,d] = quad;
  const data = properties(quad);
  const m = data.intersection!;
  const length = (n: number) => n.toFixed(2);
  const slider = (label: string, value: number, min: number, max: number, set: (n: number)=>void) => <label className="block text-sm font-bold">{label}: <bdi>{value}</bdi><input dir="ltr" className="block w-full accent-teal-700" type="range" min={min} max={max} value={value} onChange={event=>set(Number(event.target.value))}/></label>;
  return <section className="space-y-4 rounded-2xl border border-slate-200 p-4" aria-label="مختبر الرباعيات">
    <h3 className="font-bold">{isBisect ? 'هل يكفي تنصيف قطر واحد؟' : 'أي شرط يغيّر التصنيف؟'}</h3>
    <p>{isBisect ? 'توقّع متى يصبح الشكل متوازي أضلاع. غيّر إزاحة الرأس D ثم قارن أنصاف القطرين.' : 'غيّر نصفي القطرين والإزاحة. جرّب صفرًا للإزاحة لتختبر التعامد، ثم اختر طولين متساويين وأعد التصنيف.'}</p>
    {isBisect ? slider('إزاحة الرأس D',offset,0,4,setOffset) : <>{slider('نصف القطر الأفقي',p,2,5,setP)}{slider('ارتفاع الرأس B',q,2,5,setQ)}{slider('الإزاحة الأفقية للرأس B',slant,0,4,setSlant)}</>}
    <QuadrilateralSvg quad={quad} marks={isBisect ? 'midpoints' : 'perpendicular'} caption="الرباعي الحالي، مرتّب من A إلى B ثم C ثم D؛ M نقطة تقاطع القطرين."/>
    <div aria-live="polite" className="space-y-2 text-sm">
      {isBisect ? <><p dir="ltr">AM ≈ {length(dist(a,m))} · CM ≈ {length(dist(c,m))} · BM ≈ {length(dist(b,m))} · DM ≈ {length(dist(d,m))}</p><p>{data.parallelogram ? 'القطران متناصفان؛ متوازي أضلاع.' : 'القطران لا يتناصفان؛ ليس متوازي أضلاع.'}</p></> : <><p dir="ltr">AC ≈ {length(dist(a,c))} · BD ≈ {length(dist(b,d))}</p><p>{data.equalDiagonals ? 'القطران متساويان' : 'القطران غير متساويين'}، {data.perpendicular ? 'ومتعامدان' : 'وغير متعامدين'}.</p><p>{data.square ? 'مربع: مستطيل ومعيّن معًا.' : data.rectangle ? 'مستطيل غير مربع.' : data.rhombus ? 'معيّن غير مربع.' : 'متوازي أضلاع غير مستطيل وغير معيّن.'}</p></>}
    </div>
  </section>;
}
