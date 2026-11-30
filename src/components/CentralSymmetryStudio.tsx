"use client";

import { useState } from "react";
import DiagramMath from "@/components/DiagramMath";
import TeX from "@/components/TeX";
import { pt, rotatePoint, svgPoints, toSvg, type SvgViewport } from "@/lib/geometry-core";
import { centralInvariants, isCentralPair, rotateAround } from "@/lib/central-symmetry";

type Tab = "rotate" | "point" | "shape";
const TABS: { id: Tab; label: string }[] = [
  { id: "rotate", label: "الدوران 180°" },
  { id: "point", label: "نظير نقطة" },
  { id: "shape", label: "نظير شكل" },
];

const TRI = [pt(0, 0), pt(2.4, 0), pt(0.5, 1.7)];
const TRAP = [pt(0, 0), pt(3, 0), pt(2.2, 1.2), pt(0.6, 1.2)];
const LSHAPE = [pt(0, 0), pt(2, 0), pt(2, 0.8), pt(0.8, 0.8), pt(0.8, 2), pt(0, 2)];

export default function CentralSymmetryStudio({ mode = "full" }: { mode?: "full" | "rotate" | "point" | "shape" }) {
  const initialTab: Tab = mode === "full" ? "rotate" : mode;
  const [tab, setTab] = useState<Tab>(initialTab);
  const activeTab: Tab = mode === "full" ? tab : mode;

  const [angle, setAngle] = useState(180);
  const [ax, setAx] = useState(2.2);
  const [ay, setAy] = useState(1.6);
  const [ox, setOx] = useState(1.2);
  const [oy, setOy] = useState(1.0);
  const [shapeIdx, setShapeIdx] = useState(0);
  const [sox, setSox] = useState(1.5);
  const [soy, setSoy] = useState(1);

  const O = pt(ox, oy);
  const A = pt(ax, ay);
  const Ap = pt(2 * ox - ax, 2 * oy - ay);
  const shapes = [TRI, TRAP, LSHAPE];
  const shapeNames = ["مثلث", "شبه منحرف", "شكل L"];
  const shape = shapes[shapeIdx];
  const SO = pt(sox, soy);
  const inv = centralInvariants(shape, SO);
  const pairOk = isCentralPair(shape, inv.image, SO);

  const vpR: SvgViewport = { originX: 150, originY: 200, scale: 52 };
  const RO = pt(1.2, 0.8);
  const rotated = TRI.map(p => rotateAround(p, RO, angle));
  const half = TRI.map(p => rotatePoint(p, RO, 180));
  const pRO = toSvg(RO, vpR);
  const pTri = TRI.map(p => toSvg(p, vpR));
  const pRot = rotated.map(p => toSvg(p, vpR));

  // مقياس ونطاقات منزلقات تبقي A وO وA' داخل الإطار في كل الحالات الحدية.
  const vpP: SvgViewport = { originX: 150, originY: 200, scale: 48 };
  const pO = toSvg(O, vpP);
  const pA = toSvg(A, vpP);
  const pAp = toSvg(Ap, vpP);

  const vpS: SvgViewport = { originX: 130, originY: 210, scale: 48 };
  const pSO = toSvg(SO, vpS);
  const pShape = shape.map(p => toSvg(p, vpS));
  const pImg = inv.image.map(p => toSvg(p, vpS));

  return (
    <section data-studio="central-symmetry" aria-label="مختبر التناظر المركزي" className="rounded-[24px] border border-violet-200 bg-gradient-to-b from-violet-50/55 via-white to-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-100 pb-4">
        <div>
          <p className="text-xs font-extrabold text-violet-700">مختبر هندسي تفاعلي · كل نظير محسوب بدوران نصف دورة</p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#1e2d52]">مختبر التناظر المركزي</h3>
        </div>
        {mode === "full" && (
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="أقسام مختبر التناظر المركزي">
            {TABS.map(t => (
              <button key={t.id} type="button" role="tab" aria-selected={activeTab === t.id} onClick={() => setTab(t.id)} className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${activeTab === t.id ? "bg-violet-600 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"}`}>{t.label}</button>
            ))}
          </div>
        )}
      </div>

      {activeTab === "rotate" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="تدوير مثلث حول O بزاوية متغيرة">
              <polygon points={svgPoints(pTri)} fill="#3b82f6" fillOpacity={0.35} stroke="#1d4ed8" strokeWidth={2.4} strokeLinejoin="round" />
              <polygon points={svgPoints(pRot)} fill="#f59e0b" fillOpacity={0.4} stroke="#92400e" strokeWidth={2.4} strokeLinejoin="round" />
              <circle cx={pRO.x} cy={pRO.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="O" x={pRO.x + 8} y={pRO.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
            </svg>
          </div>
          <div className="space-y-4">
            <label className="block text-xs font-extrabold text-slate-700">زاوية الدوران: <span dir="ltr" className="font-black text-violet-700">{angle}°</span>
              <input aria-label="زاوية الدوران" type="range" min={0} max={360} step={5} value={angle} onChange={e => setAngle(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" />
            </label>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">ماذا تلاحظ؟</p>
              <p>• عند <TeX tex="180^\circ" /> فقط ينطبق المثلث على نظيره المركزي.</p>
              <p>• الأطوال والزوايا محفوظة عند أي زاوية، لكن الانطباق على النظير المركزي يحدث عند نصف الدورة فقط.</p>
              {angle === 180 && <p className="rounded-lg bg-white/90 px-2.5 py-1 font-extrabold text-rose-700">انطبق تمامًا! هذا هو التناظر المركزي.</p>}
            </div>
          </div>
        </div>
      )}

      {activeTab === "point" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="نظير نقطة A بالنسبة إلى O">
              <line x1={pA.x} y1={pA.y} x2={pAp.x} y2={pAp.y} stroke="#64748b" strokeWidth={2} strokeDasharray="6 4" />
              <circle cx={pA.x} cy={pA.y} r={6} fill="#1d4ed8" stroke="#fff" strokeWidth={1.5} />
              <circle cx={pAp.x} cy={pAp.y} r={6} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
              <circle cx={pO.x} cy={pO.y} r={6} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="A" x={pA.x + 8} y={pA.y - 22} width={24} height={22} fontSize={14} color="#1d4ed8" />
              <DiagramMath tex="A'" x={pAp.x - 26} y={pAp.y - 22} width={28} height={22} fontSize={14} color="#dc2626" />
              <DiagramMath tex="O" x={pO.x + 8} y={pO.y - 22} width={24} height={22} fontSize={14} color="#0f766e" />
            </svg>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-extrabold text-slate-700">فاصلة A<input aria-label="فاصلة A" type="range" min={0} max={3.5} step={0.1} value={ax} onChange={e => setAx(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب A<input aria-label="ترتيب A" type="range" min={0.5} max={2.5} step={0.1} value={ay} onChange={e => setAy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">فاصلة O<input aria-label="فاصلة O" type="range" min={0.5} max={2.75} step={0.1} value={ox} onChange={e => setOx(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب O<input aria-label="ترتيب O" type="range" min={0.9} max={2.1} step={0.1} value={oy} onChange={e => setOy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">القياسات الحية:</p>
              <p>• <TeX tex={`OA = ${Math.hypot(ax - ox, ay - oy).toFixed(2)}`} /> و <TeX tex={`OA' = ${Math.hypot(Ap.x - ox, Ap.y - oy).toFixed(2)}`} /> — متساويان دائمًا.</p>
              <p>• النقاط <TeX tex="A" /> و <TeX tex="O" /> و <TeX tex="A'" /> على استقامة واحدة، و <TeX tex="O" /> منتصف <TeX tex="AA'" />.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "shape" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="نظير شكل بالنسبة إلى O">
              <polygon points={svgPoints(pShape)} fill="#3b82f6" fillOpacity={0.3} stroke="#1d4ed8" strokeWidth={2.4} strokeLinejoin="round" />
              <polygon points={svgPoints(pImg)} fill="#f59e0b" fillOpacity={0.35} stroke="#92400e" strokeWidth={2.4} strokeLinejoin="round" />
              <circle cx={pSO.x} cy={pSO.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="O" x={pSO.x + 8} y={pSO.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
            </svg>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="اختيار الشكل">
              {shapeNames.map((n, i) => (
                <button key={n} type="button" role="tab" aria-selected={shapeIdx === i} onClick={() => setShapeIdx(i)} className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${shapeIdx === i ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-600"}`}>{n}</button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-extrabold text-slate-700">فاصلة O<input aria-label="فاصلة مركز الشكل" type="range" min={0.5} max={2.5} step={0.1} value={sox} onChange={e => setSox(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب O<input aria-label="ترتيب مركز الشكل" type="range" min={0.7} max={2} step={0.1} value={soy} onChange={e => setSoy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">الخصائص المحفوظة:</p>
              <p>• الأطوال: {inv.sideLengths.map((l, i) => <TeX key={i} tex={`${l.toFixed(2)}`} />).join(" ، ")}</p>
              <p>• الزوايا: {inv.angles.map((a, i) => <TeX key={i} tex={`${a.toFixed(0)}^\\circ`} />).join(" ، ")}</p>
              <p>• كل ضلع يوازي نظيره، وكل رأس مع نظيره والمركز على استقامة واحدة.</p>
              <p className="font-extrabold text-emerald-900">تحقق آلي: {pairOk ? "النظير صحيح (دوران 180°)" : "خطأ!"}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
