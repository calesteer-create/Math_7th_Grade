"use client";

import { useState } from "react";
import DiagramMath from "@/components/DiagramMath";
import TeX from "@/components/TeX";
import { pt, svgPoints, toSvg, type SvgViewport } from "@/lib/geometry-core";
import { circleImage, lineImage, polygonImage, rayImage, segmentImage } from "@/lib/point-image";

type Tab = "point" | "line" | "circle" | "shape";
const TABS: { id: Tab; label: string }[] = [
  { id: "point", label: "نظير نقطة" },
  { id: "line", label: "نظير مستقيم" },
  { id: "circle", label: "نظير دائرة" },
  { id: "shape", label: "نظير مثلث" },
];

export default function PointImageStudio({ mode = "full" }: { mode?: "full" | "point" | "line" | "circle" | "shape" }) {
  const initialTab: Tab = mode === "full" ? "point" : mode;
  const [tab, setTab] = useState<Tab>(initialTab);
  const activeTab: Tab = mode === "full" ? tab : mode;

  const [ax, setAx] = useState(2.6);
  const [ay, setAy] = useState(1.8);
  const [ox, setOx] = useState(1.2);
  const [oy, setOy] = useState(1.0);
  const [lineDeg, setLineDeg] = useState(25);
  const [lox, setLox] = useState(1.2);
  const [loy, setLoy] = useState(1.5);
  const [ix, setIx] = useState(1);
  const [iy, setIy] = useState(1.2);
  const [rad, setRad] = useState(1.4);
  const [iox, setIox] = useState(1.8);
  const [ioy, setIoy] = useState(1.5);
  const [sox, setSox] = useState(1.5);
  const [soy, setSoy] = useState(0.8);

  const O = pt(ox, oy);
  const A = pt(ax, ay);
  const Ap = pt(2 * ox - ax, 2 * oy - ay);

  const LO = pt(lox, loy);
  const radL = (lineDeg * Math.PI) / 180;
  const dir = pt(Math.cos(radL), Math.sin(radL));
  const lA = pt(LO.x - dir.x * 2.5, LO.y - dir.y * 2.5);
  const lB = pt(LO.x + dir.x * 2.5, LO.y + dir.y * 2.5);
  const lineImg = lineImage(lA, lB, LO);

  const I = pt(ix, iy);
  const IO = pt(iox, ioy);
  const circ = circleImage(I, rad, IO);

  const TRI = [pt(0, 0), pt(2.6, 0), pt(0.6, 1.8)];
  const SO = pt(sox, soy);
  const triImg = polygonImage(TRI, SO);
  const seg = segmentImage(TRI[0], TRI[1], SO);
  const ray = rayImage(TRI[0], TRI[1], SO);

  const vp: SvgViewport = { originX: 140, originY: 210, scale: 48 };
  const pO = toSvg(O, vp), pA = toSvg(A, vp), pAp = toSvg(Ap, vp);
  const pLO = toSvg(LO, vp);
  const pLA = toSvg(lA, vp), pLB = toSvg(lB, vp), pLAp = toSvg(lineImg.ap, vp), pLBp = toSvg(lineImg.bp, vp);
  const pI = toSvg(I, vp), pIO = toSvg(IO, vp), pCp = toSvg(circ.imageCenter, vp);
  const pSO = toSvg(SO, vp);
  const pTri = TRI.map(p => toSvg(p, vp));
  const pTriImg = triImg.map(p => toSvg(p, vp));

  return (
    <section data-studio="point-image" aria-label="مختبر إيجاد النظير بالنسبة إلى نقطة" className="rounded-[24px] border border-violet-200 bg-gradient-to-b from-violet-50/55 via-white to-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-100 pb-4">
        <div>
          <p className="text-xs font-extrabold text-violet-700">مختبر هندسي تفاعلي · النظير = دوران نصف دورة</p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#1e2d52]">مختبر إيجاد النظير بالنسبة إلى نقطة</h3>
        </div>
        {mode === "full" && (
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="أقسام مختبر النظير">
            {TABS.map(t => (
              <button key={t.id} type="button" role="tab" aria-selected={activeTab === t.id} onClick={() => setTab(t.id)} className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${activeTab === t.id ? "bg-violet-600 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"}`}>{t.label}</button>
            ))}
          </div>
        )}
      </div>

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
              <label className="block text-xs font-extrabold text-slate-700">ترتيب O<input aria-label="ترتيب O" type="range" min={1.0} max={2.1} step={0.1} value={oy} onChange={e => setOy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">القاعدة:</p>
              <p>نظير <TeX tex="A" /> هو <TeX tex="A'" /> التي تجعل <TeX tex="O" /> منتصف <TeX tex="AA'" />.</p>
              <p>• <TeX tex={`OA = ${Math.hypot(ax - ox, ay - oy).toFixed(2)}`} /> و <TeX tex={`OA' = ${Math.hypot(Ap.x - ox, Ap.y - oy).toFixed(2)}`} /></p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "line" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="نظير مستقيم بالنسبة إلى O">
              {/* المستقيم مار بالمركز فينطبق على نفسه: شفافية لإظهار التداخل. */}
              <line x1={pLA.x} y1={pLA.y} x2={pLB.x} y2={pLB.y} stroke="#1d4ed8" strokeOpacity={0.7} strokeWidth={3} strokeLinecap="round" />
              <line x1={pLAp.x} y1={pLAp.y} x2={pLBp.x} y2={pLBp.y} stroke="#dc2626" strokeOpacity={0.7} strokeWidth={3} strokeLinecap="round" />
              <circle cx={pLO.x} cy={pLO.y} r={6} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="d" x={pLA.x + 4} y={pLA.y - 20} width={22} height={20} fontSize={13} color="#1d4ed8" />
              <DiagramMath tex="d'" x={pLAp.x + 4} y={pLAp.y + 6} width={26} height={20} fontSize={13} color="#dc2626" />
              <DiagramMath tex="O" x={pLO.x + 8} y={pLO.y - 22} width={24} height={20} fontSize={13} color="#0f766e" />
            </svg>
          </div>
          <div className="space-y-4">
            <label className="block text-xs font-extrabold text-slate-700">ميل المستقيم: <span dir="ltr" className="font-black text-violet-700">{lineDeg}°</span>
              <input aria-label="ميل المستقيم" type="range" min={-45} max={45} step={1} value={lineDeg} onChange={e => setLineDeg(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-extrabold text-slate-700">فاصلة O<input aria-label="فاصلة O للمستقيم" type="range" min={0.5} max={3} step={0.1} value={lox} onChange={e => setLox(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب O<input aria-label="ترتيب O للمستقيم" type="range" min={1.2} max={2.3} step={0.1} value={loy} onChange={e => setLoy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">القاعدة:</p>
              <p>نظير مستقيم هو مستقيم <b>يوازيه</b>. حرّك <TeX tex="O" /> ولاحظ أن <TeX tex="d'" /> يبقى موازيًا لـ <TeX tex="d" /> دائمًا.</p>
              <p>تحقق آلي: {lineImg.parallel ? "متوازيان ✓" : "خطأ!"}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "circle" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="نظير دائرة بالنسبة إلى O">
              <circle cx={pI.x} cy={pI.y} r={rad * 48} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.4} />
              <circle cx={pCp.x} cy={pCp.y} r={rad * 48} fill="#fef2f2" stroke="#dc2626" strokeWidth={2.4} />
              <circle cx={pI.x} cy={pI.y} r={4} fill="#1e3a8a" />
              <circle cx={pCp.x} cy={pCp.y} r={4} fill="#dc2626" />
              <circle cx={pIO.x} cy={pIO.y} r={5} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="I" x={pI.x - 24} y={pI.y + 4} width={22} height={20} fontSize={13} color="#1e3a8a" />
              <DiagramMath tex="I'" x={pCp.x + 6} y={pCp.y - 20} width={26} height={20} fontSize={13} color="#dc2626" />
              <DiagramMath tex="O" x={pIO.x + 8} y={pIO.y - 20} width={22} height={20} fontSize={13} color="#0f766e" />
            </svg>
          </div>
          <div className="space-y-4">
            <label className="block text-xs font-extrabold text-slate-700">نصف القطر: <span dir="ltr" className="font-black text-violet-700">{rad.toFixed(1)}</span>
              <input aria-label="نصف القطر" type="range" min={0.6} max={1.8} step={0.1} value={rad} onChange={e => setRad(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-extrabold text-slate-700">فاصلة O<input aria-label="فاصلة O للدائرة" type="range" min={0.8} max={2.5} step={0.1} value={iox} onChange={e => setIox(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب O<input aria-label="ترتيب O للدائرة" type="range" min={1.2} max={1.8} step={0.1} value={ioy} onChange={e => setIoy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">القاعدة:</p>
              <p>نظير دائرة مركزها <TeX tex="I" /> هو دائرة مركزها <TeX tex="I'" /> (نظير <TeX tex="I" />) ولها <b>نصف القطر نفسه</b>.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "shape" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="نظير مثلث بالنسبة إلى O">
              <polygon points={svgPoints(pTri)} fill="#3b82f6" fillOpacity={0.3} stroke="#1d4ed8" strokeWidth={2.4} strokeLinejoin="round" />
              <polygon points={svgPoints(pTriImg)} fill="#f59e0b" fillOpacity={0.35} stroke="#92400e" strokeWidth={2.4} strokeLinejoin="round" />
              <circle cx={pSO.x} cy={pSO.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="O" x={pSO.x + 8} y={pSO.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
            </svg>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-extrabold text-slate-700">فاصلة O<input aria-label="فاصلة O للمثلث" type="range" min={0.5} max={2.5} step={0.1} value={sox} onChange={e => setSox(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب O<input aria-label="ترتيب O للمثلث" type="range" min={0.7} max={2} step={0.1} value={soy} onChange={e => setSoy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">الخصائص:</p>
              <p>• طول القطعة <TeX tex={`AB = ${seg.length.toFixed(2)}`} /> وطول نظيرها <TeX tex={`${seg.imageLength.toFixed(2)}`} /> — متساويان.</p>
              <p>• القطعة توازي نظيرتها: {seg.parallel ? "✓" : "خطأ!"}</p>
              <p>• نظير نصف المستقيم <TeX tex="[AB)" /> هو <TeX tex="[A'B')" />.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
