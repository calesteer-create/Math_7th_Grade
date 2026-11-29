"use client";

import { useState } from "react";
import DiagramMath from "@/components/DiagramMath";
import TeX from "@/components/TeX";
import { pt, svgPoints, toSvg, type SvgViewport } from "@/lib/geometry-core";
import { DIGIT_STROKES, DIGIT_SYMMETRY, DIGITS_WITH_AXIS, DIGITS_WITH_CENTER, findCenterCandidate, verifyCenter } from "@/lib/center-axis-symmetry";

type Tab = "classify" | "find" | "digits";
const TABS: { id: Tab; label: string }[] = [
  { id: "classify", label: "تصنيف الأشكال" },
  { id: "find", label: "البحث عن المركز" },
  { id: "digits", label: "الأرقام" },
];

const SHAPES = [
  { name: "المربع", axes: 4, center: true, poly: [pt(-1.4, -1.4), pt(1.4, -1.4), pt(1.4, 1.4), pt(-1.4, 1.4)] },
  { name: "المعيّن", axes: 2, center: true, poly: [pt(-2, 0), pt(0, 1.1), pt(2, 0), pt(0, -1.1)] },
  { name: "المستطيل", axes: 2, center: true, poly: [pt(-1.8, -0.9), pt(1.8, -0.9), pt(1.8, 0.9), pt(-1.8, 0.9)] },
  { name: "المثلث المتساوي الأضلاع", axes: 3, center: false, poly: [pt(0, 1.6), pt(-1.39, -0.8), pt(1.39, -0.8)] },
  { name: "المثلث المتساوي الساقين", axes: 1, center: false, poly: [pt(0, 1.6), pt(-1.3, -0.8), pt(1.3, -0.8)] },
];

export default function CenterAxisStudio({ mode = "full" }: { mode?: "full" | "classify" | "find" | "digits" }) {
  const initialTab: Tab = mode === "full" ? "classify" : mode;
  const [tab, setTab] = useState<Tab>(initialTab);
  const activeTab: Tab = mode === "full" ? tab : mode;

  const [shapeIdx, setShapeIdx] = useState(0);
  const [ax, setAx] = useState(3);
  const [ay, setAy] = useState(1.5);
  const [apx, setApx] = useState(-3);
  const [apy, setApy] = useState(-1.5);
  const [digit, setDigit] = useState("0");

  const shape = SHAPES[shapeIdx];
  const O = pt(0, 0);
  const A = pt(ax, ay);
  const Ap = pt(apx, apy);
  const B = pt(0.8, -1.7);
  const Bp = pt(-0.8, 1.7);
  const cand = findCenterCandidate(A, Ap);
  const independentMidpoint = findCenterCandidate(B, Bp);
  const isCenter = verifyCenter(cand, A, Ap, B, Bp);
  const info = DIGIT_SYMMETRY[digit];

  const vp: SvgViewport = { originX: 210, originY: 140, scale: 48 };
  const pShape = shape.poly.map(p => toSvg(p, vp));
  const pO = toSvg(O, vp);
  const pA = toSvg(A, vp), pB = toSvg(B, vp), pC = toSvg(cand, vp), pAp = toSvg(Ap, vp), pBp = toSvg(Bp, vp), pM = toSvg(independentMidpoint, vp);

  return (
    <section data-studio="center-axis" aria-label="مختبر مركز ومحاور التناظر" className="rounded-[24px] border border-violet-200 bg-gradient-to-b from-violet-50/55 via-white to-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-100 pb-4">
        <div>
          <p className="text-xs font-extrabold text-violet-700">مختبر هندسي تفاعلي · المركز = منتصف القطعة الواصلة بين متقابلين</p>
          <h3 className="mt-0.5 text-lg font-extrabold text-[#1e2d52]">مختبر مركز ومحاور التناظر</h3>
        </div>
        {mode === "full" && (
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="أقسام مختبر المركز والمحاور">
            {TABS.map(t => (
              <button key={t.id} type="button" role="tab" aria-selected={activeTab === t.id} onClick={() => setTab(t.id)} className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${activeTab === t.id ? "bg-violet-600 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"}`}>{t.label}</button>
            ))}
          </div>
        )}
      </div>

      {activeTab === "classify" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 220" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="تصنيف الأشكال المألوفة: عدد المحاور ووجود المركز">
              <polygon points={svgPoints(pShape)} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.4} strokeLinejoin="round" />
              {shape.center && <circle cx={pO.x} cy={pO.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />}
              {shape.center && <DiagramMath tex="O" x={pO.x + 8} y={pO.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />}
            </svg>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="اختيار الشكل">
              {SHAPES.map((s, i) => (
                <button key={s.name} type="button" role="tab" aria-selected={shapeIdx === i} onClick={() => setShapeIdx(i)} className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${shapeIdx === i ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-600"}`}>{s.name}</button>
              ))}
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">{shape.name}:</p>
              <p>• عدد محاور التناظر: <b>{shape.axes}</b></p>
              <p>• يقبل مركز تناظر: <b>{shape.center ? "نعم (O)" : "لا"}</b></p>
              <p>• الدائرة: كل مستقيم مار بالمركز محور، والمركز نفسه مركز تناظر.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "find" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 240" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="مرشح مركز التناظر من الزوج A وA′ مع التحقق بزوج مستقل B وB′">
              <line x1={pA.x} y1={pA.y} x2={pAp.x} y2={pAp.y} stroke="#64748b" strokeWidth={1.6} strokeDasharray="6 4" />
              <line x1={pB.x} y1={pB.y} x2={pBp.x} y2={pBp.y} stroke="#7c3aed" strokeWidth={1.6} strokeDasharray="6 4" />
              <circle cx={pA.x} cy={pA.y} r={6} fill="#1d4ed8" stroke="#fff" strokeWidth={1.5} />
              <circle cx={pAp.x} cy={pAp.y} r={6} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
              <circle cx={pB.x} cy={pB.y} r={6} fill="#7c3aed" stroke="#fff" strokeWidth={1.5} />
              <circle cx={pBp.x} cy={pBp.y} r={6} fill="#f97316" stroke="#fff" strokeWidth={1.5} />
              <circle cx={pM.x} cy={pM.y} r={9} fill="none" stroke="#dc2626" strokeWidth={1.5} strokeDasharray="3 2" />
              <circle cx={pC.x} cy={pC.y} r={5} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
              <DiagramMath tex="A" x={pA.x + 8} y={pA.y - 22} width={24} height={22} fontSize={14} color="#1d4ed8" />
              <DiagramMath tex="A'" x={pAp.x - 28} y={pAp.y + 4} width={28} height={22} fontSize={14} color="#dc2626" />
              <DiagramMath tex="B" x={pB.x + 8} y={pB.y - 22} width={24} height={22} fontSize={14} color="#7c3aed" />
              <DiagramMath tex="B'" x={pBp.x - 28} y={pBp.y + 4} width={28} height={22} fontSize={14} color="#f97316" />
              <DiagramMath tex="O" x={pC.x + 8} y={pC.y - 22} width={24} height={22} fontSize={14} color="#0f766e" />
              <DiagramMath tex="M" x={pM.x + 8} y={pM.y + 4} width={24} height={22} fontSize={14} color="#dc2626" />
            </svg>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-extrabold text-slate-700">فاصلة A<input aria-label="فاصلة A للمركز" type="range" min={-4} max={4} step={0.1} value={ax} onChange={e => setAx(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب A<input aria-label="ترتيب A للمركز" type="range" min={-3} max={3} step={0.1} value={ay} onChange={e => setAy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">فاصلة A′<input aria-label="فاصلة A′ للمركز" type="range" min={-4} max={4} step={0.1} value={apx} onChange={e => setApx(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
              <label className="block text-xs font-extrabold text-slate-700">ترتيب A′<input aria-label="ترتيب A′ للمركز" type="range" min={-3} max={3} step={0.1} value={apy} onChange={e => setApy(Number(e.target.value))} className="mt-2 w-full accent-violet-600" dir="ltr" /></label>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">طريقة البحث:</p>
              <p>1. اختر الزوج الأول <TeX tex="A" /> و <TeX tex="A'" />.</p>
              <p>2. عيّن المرشح <TeX tex="O" /> منتصف <TeX tex="AA'" />.</p>
              <p>3. اختبره بزوج مستقل <TeX tex="B" /> و <TeX tex="B'" />؛ يجب أن يكون <TeX tex="O" /> أيضًا منتصف <TeX tex="BB'" />. كرر الفحص مع بقية الرؤوس في الشكل الكامل.</p>
              <p data-center-check={isCenter ? "confirmed" : "mismatch"}>المرشح <TeX tex={`O(${cand.x.toFixed(1)}, ${cand.y.toFixed(1)})`} />، ومنتصف الزوج الثاني <TeX tex={`M(${independentMidpoint.x.toFixed(1)}, ${independentMidpoint.y.toFixed(1)})`} /> — {isCenter ? "يتوافق مع الزوج الثاني ✓" : "لا يتوافق مع الزوج الثاني"}.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "digits" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-[#fbfcff] p-4">
            <svg viewBox="0 0 420 220" className="mx-auto block w-full max-w-[420px]" role="img" aria-label={`رسم الرقم ${digit} بخطوط الكتاب مع محاوره ومركزه إن وُجدا`}>
              {DIGIT_STROKES[digit].map(([a, b], i) => (
                <line key={`${digit}-${i}`} x1={210 + a.x * 18} y1={110 - a.y * 34} x2={210 + b.x * 18} y2={110 - b.y * 34} stroke="#1e3a8a" strokeWidth={4} strokeLinecap="square" />
              ))}
              {info.axes.includes("vertical") && <line x1={210} y1={30} x2={210} y2={190} stroke="#16a34a" strokeWidth={2} strokeDasharray="6 4" />}
              {info.axes.includes("horizontal") && <line x1={95} y1={110} x2={325} y2={110} stroke="#16a34a" strokeWidth={2} strokeDasharray="6 4" />}
              {info.center && <circle cx={210} cy={110} r={5} fill="#fff" stroke="#dc2626" strokeWidth={2} />}
            </svg>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="اختيار الرقم">
              {Object.keys(DIGIT_SYMMETRY).map(d => (
                <button key={d} type="button" role="tab" aria-selected={digit === d} onClick={() => setDigit(d)} className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${digit === d ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-600"}`}>{d}</button>
              ))}
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-slate-800 space-y-1.5">
              <p className="font-extrabold text-emerald-800">الرقم {digit}:</p>
              <p>• مركز تناظر: <b>{info.center ? "نعم" : "لا"}</b></p>
              <p>• محور تناظر: <b>{info.axis ? "نعم" : "لا"}</b></p>
              <p>{info.note}</p>
              <p>الأرقام التي تقبل مركز تناظر: <b>{DIGITS_WITH_CENTER.join(" و ")}</b>. التي تقبل محورًا: <b>{DIGITS_WITH_AXIS.join(" و ")}</b>.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
