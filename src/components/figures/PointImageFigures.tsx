"use client";

import DiagramMath from "@/components/DiagramMath";
import FigureFrame from "@/components/figures/FigureFrame";
import { dist, pt, svgPoints, svgTickMarks, toSvg, type Pt, type SvgViewport } from "@/lib/geometry-core";
import {
  EXAMPLE_PENTAGON,
  EXAMPLE_TRIANGLE,
  LAUNCH_GRID,
  TRAIN_CIRCLE,
  TRAIN_CIRCLE_POINTS,
  TRAIN_GRID,
  TRAIN_LINE,
  TRAIN_RAY,
  type PointFigureKind,
} from "@/lib/point-image";

function Ticks({ a, b, count = 1, color = "#dc2626" }: { a: Pt; b: Pt; count?: 1 | 2; color?: string }) {
  return <>{svgTickMarks(a, b, count, 0.5).map(([p1, p2], i) => <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={2} strokeLinecap="round" />)}</>;
}

function Grid({ vp, xMin, xMax, yMin, yMax }: { vp: SvgViewport; xMin: number; xMax: number; yMin: number; yMax: number }) {
  const xs = Array.from({ length: xMax - xMin + 1 }, (_, i) => xMin + i);
  const ys = Array.from({ length: yMax - yMin + 1 }, (_, i) => yMin + i);
  return <>{xs.map(i => { const a = toSvg(pt(i, yMin), vp); const b = toSvg(pt(i, yMax), vp); return <line key={`x${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#bfdbfe" strokeWidth={1} strokeDasharray="3 3" />; })}{ys.map(i => { const a = toSvg(pt(xMin, i), vp); const b = toSvg(pt(xMax, i), vp); return <line key={`y${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#bfdbfe" strokeWidth={1} strokeDasharray="3 3" />; })}</>;
}

function LaunchGridSvg() {
  const m = LAUNCH_GRID;
  const vp: SvgViewport = { originX: 280, originY: 130, scale: 22 };
  const poly = m.poly.map(p => toSvg(p, vp));
  const O = toSvg(m.O, vp);
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), D = toSvg(m.D, vp), E = toSvg(m.E, vp), F = toSvg(m.F, vp);
  return (
    <svg viewBox="0 0 560 240" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="الشكل ABCDEF والنقطة O على شبكة، من دون رسم النظائر المطلوبة">
      <Grid vp={vp} xMin={-7} xMax={7} yMin={-4} yMax={5} />
      <polygon points={svgPoints(poly)} fill="none" stroke="#dc2626" strokeWidth={2.2} strokeLinejoin="round" />
      {[-4.8, -4.1, -3.4, -2.7].map((x, i) => {
        const p = toSvg(pt(x, -2.5), vp);
        return <circle key={i} cx={p.x} cy={p.y} r={4.2} fill="#fbfcff" stroke="#dc2626" strokeWidth={1.8} />;
      })}
      <circle cx={O.x} cy={O.y} r={5} fill="#1e3a8a" stroke="#fff" strokeWidth={1.5} />
      {[A, B, C, D, E, F].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#dc2626" />)}
      <DiagramMath tex="A" x={A.x + 6} y={A.y - 20} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="B" x={B.x - 24} y={B.y + 4} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="C" x={C.x - 26} y={C.y - 20} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="D" x={D.x - 10} y={D.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="E" x={E.x - 10} y={E.y + 6} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="F" x={F.x + 4} y={F.y + 6} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="O" x={O.x + 8} y={O.y - 22} width={24} height={22} fontSize={14} color="#1e3a8a" />
    </svg>
  );
}

function TableSvg() {
  const vp: SvgViewport = { originX: 60, originY: 120, scale: 40 };
  const panels = [
    { x: 8, title: "الدائرة", kind: "circle" },
    { x: 176, title: "قطعة مستقيمة", kind: "segment" },
    { x: 344, title: "نصف مستقيم", kind: "ray" },
    { x: 512, title: "مستقيم", kind: "line" },
  ];
  return (
    <svg viewBox="0 0 680 200" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="نظير الدائرة والقطعة ونصف المستقيم والمستقيم بالنسبة إلى نقطة">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={160} height={184} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 80} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={12} fontWeight={800}>{p.title}</text>
        </g>
      ))}
      {/* دائرة: الدائرتان داخل اللوحة، وO منتصف القطعة I-I' */}
      <g>
        <circle cx={70} cy={100} r={30} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} />
        <circle cx={70} cy={100} r={3.5} fill="#1e3a8a" />
        <circle cx={110} cy={140} r={30} fill="#fef2f2" stroke="#dc2626" strokeWidth={2.2} />
        <circle cx={110} cy={140} r={3.5} fill="#dc2626" />
        <line x1={70} y1={100} x2={110} y2={140} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
        <circle cx={90} cy={120} r={4} fill="#0f766e" stroke="#fff" strokeWidth={1.2} />
        <DiagramMath tex="I" x={52} y={78} width={22} height={20} fontSize={13} color="#1e3a8a" />
        <DiagramMath tex="I'" x={116} y={118} width={26} height={20} fontSize={13} color="#dc2626" />
        <DiagramMath tex="O" x={94} y={100} width={22} height={20} fontSize={13} color="#0f766e" />
      </g>
      {/* قطعة */}
      <g>
        <line x1={210} y1={70} x2={260} y2={140} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
        <line x1={300} y1={150} x2={250} y2={80} stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
        <circle cx={210} cy={70} r={4} fill="#1e3a8a" /><circle cx={260} cy={140} r={4} fill="#1e3a8a" />
        <circle cx={300} cy={150} r={4} fill="#dc2626" /><circle cx={250} cy={80} r={4} fill="#dc2626" />
        <DiagramMath tex="A" x={192} y={52} width={22} height={20} fontSize={13} color="#1e3a8a" />
        <DiagramMath tex="B" x={262} y={142} width={22} height={20} fontSize={13} color="#1e3a8a" />
        <DiagramMath tex="A'" x={300} y={152} width={26} height={20} fontSize={13} color="#dc2626" />
        <DiagramMath tex="B'" x={230} y={62} width={26} height={20} fontSize={13} color="#dc2626" />
      </g>
      {/* نصف مستقيم: O منتصف القطعتين A-A' وX-X' */}
      <g>
        <line x1={370} y1={140} x2={450} y2={80} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
        <line x1={490} y1={70} x2={410} y2={130} stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
        <circle cx={370} cy={140} r={4} fill="#1e3a8a" /><circle cx={490} cy={70} r={4} fill="#dc2626" />
        <circle cx={430} cy={105} r={4} fill="#0f766e" stroke="#fff" strokeWidth={1.2} />
        <DiagramMath tex="A" x={352} y={142} width={22} height={20} fontSize={13} color="#1e3a8a" />
        <DiagramMath tex="X" x={426} y={62} width={22} height={20} fontSize={13} color="#1e3a8a" />
        <DiagramMath tex="A'" x={462} y={72} width={26} height={20} fontSize={13} color="#dc2626" />
        <DiagramMath tex="X'" x={384} y={132} width={26} height={20} fontSize={13} color="#dc2626" />
        <DiagramMath tex="O" x={438} y={87} width={22} height={20} fontSize={13} color="#0f766e" />
      </g>
      {/* مستقيم */}
      <g>
        <line x1={530} y1={140} x2={640} y2={70} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
        <line x1={530} y1={70} x2={640} y2={140} stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
        <DiagramMath tex="d" x={620} y={60} width={22} height={20} fontSize={13} color="#1e3a8a" />
        <DiagramMath tex="d'" x={620} y={142} width={26} height={20} fontSize={13} color="#dc2626" />
      </g>
      <circle cx={255} cy={110} r={4} fill="#0f766e" stroke="#fff" strokeWidth={1.2} />
      <DiagramMath tex="O" x={263} y={92} width={22} height={20} fontSize={13} color="#0f766e" />
      <circle cx={585} cy={105} r={4} fill="#0f766e" stroke="#fff" strokeWidth={1.2} />
      <DiagramMath tex="O" x={593} y={87} width={22} height={20} fontSize={13} color="#0f766e" />
    </svg>
  );
}

function ExampleTriangleSvg() {
  const m = EXAMPLE_TRIANGLE;
  const vp: SvgViewport = { originX: 280, originY: 150, scale: 52 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), I = toSvg(m.I, vp), O = toSvg(m.O, vp);
  // نصف القطر الحقيقي لنصف الدائرة التي قطرها BC (لا قيمة ثابتة).
  const r = dist(m.B, m.C) / 2;
  return (
    <svg viewBox="0 0 560 240" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="المثلث ABC ونصف الدائرة التي قطرها BC ومركزها I والنقطة O">
      <path d={`M ${B.x} ${B.y} A ${r * 52} ${r * 52} 0 0 1 ${C.x} ${C.y}`} fill="none" stroke="#1d4ed8" strokeWidth={2.2} />
      <polygon points={svgPoints([A, B, C])} fill="#fef2f2" stroke="#dc2626" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#1d4ed8" strokeWidth={2.2} />
      <circle cx={I.x} cy={I.y} r={4} fill="#1e3a8a" />
      <circle cx={O.x} cy={O.y} r={6} fill="#1e3a8a" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A" x={A.x + 6} y={A.y - 20} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="B" x={B.x + 6} y={B.y - 20} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="C" x={C.x - 24} y={C.y + 4} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="I" x={I.x - 10} y={I.y - 24} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="O" x={O.x + 8} y={O.y - 22} width={24} height={22} fontSize={14} color="#1e3a8a" />
    </svg>
  );
}

function ExampleTriangleSolutionSvg() {
  const m = EXAMPLE_TRIANGLE;
  // الإطار يشمل الشكل ونظيره (y من -4.4 إلى 1.2).
  const vp: SvgViewport = { originX: 280, originY: 140, scale: 52 };
  const Ap = toSvg(m.Ap, vp), Bp = toSvg(m.Bp, vp), Cp = toSvg(m.Cp, vp), Ip = toSvg(m.Ip, vp), O = toSvg(m.O, vp);
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), I = toSvg(m.I, vp);
  const r = dist(m.B, m.C) / 2;
  return (
    <svg viewBox="0 0 560 380" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="الحل: المثلث A B C ونصف الدائرة التي مركزها I وقطرها B C">
      <path d={`M ${B.x} ${B.y} A ${r * 52} ${r * 52} 0 0 1 ${C.x} ${C.y}`} fill="none" stroke="#1d4ed8" strokeWidth={2} />
      <polygon points={svgPoints([A, B, C])} fill="#fef2f2" stroke="#dc2626" strokeWidth={2} strokeLinejoin="round" />
      <path d={`M ${Bp.x} ${Bp.y} A ${r * 52} ${r * 52} 0 0 1 ${Cp.x} ${Cp.y}`} fill="none" stroke="#1d4ed8" strokeWidth={2} />
      <polygon points={svgPoints([Ap, Bp, Cp])} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={I.x} y1={I.y} x2={Ip.x} y2={Ip.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <Ticks a={B} b={C} count={1} color="#1d4ed8" />
      <Ticks a={Bp} b={Cp} count={1} color="#1d4ed8" />
      <Ticks a={A} b={B} count={2} color="#dc2626" />
      <Ticks a={Ap} b={Bp} count={2} color="#dc2626" />
      <circle cx={I.x} cy={I.y} r={4} fill="#1e3a8a" />
      <circle cx={Ip.x} cy={Ip.y} r={4} fill="#1e3a8a" />
      <circle cx={O.x} cy={O.y} r={5} fill="#1e3a8a" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A'" x={Ap.x - 10} y={Ap.y + 6} width={28} height={22} fontSize={14} color="#1d4ed8" />
      <DiagramMath tex="B'" x={Bp.x - 10} y={Bp.y - 22} width={28} height={22} fontSize={14} color="#1d4ed8" />
      <DiagramMath tex="C'" x={Cp.x + 6} y={Cp.y - 20} width={28} height={22} fontSize={14} color="#1d4ed8" />
      <DiagramMath tex="I'" x={Ip.x + 6} y={Ip.y - 20} width={28} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="O" x={O.x + 8} y={O.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
    </svg>
  );
}

function ExamplePentagonSvg() {
  const m = EXAMPLE_PENTAGON;
  const vp: SvgViewport = { originX: 90, originY: 200, scale: 52 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), D = toSvg(m.D, vp), E = toSvg(m.E, vp);
  return (
    <svg viewBox="0 0 420 220" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="الشكل ABCDE مع الأطوال والزاوية 30 درجة">
      <polygon points={svgPoints([A, B, C, D, E])} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M ${B.x - 28} ${B.y} A 28 28 0 0 1 ${B.x - 24} ${B.y - 14}`} fill="none" stroke="#dc2626" strokeWidth={2} />
      <circle cx={A.x} cy={A.y} r={3.5} fill="#1e3a8a" /><circle cx={B.x} cy={B.y} r={3.5} fill="#1e3a8a" />
      <circle cx={C.x} cy={C.y} r={3.5} fill="#1e3a8a" /><circle cx={D.x} cy={D.y} r={3.5} fill="#1e3a8a" /><circle cx={E.x} cy={E.y} r={3.5} fill="#1e3a8a" />
      <DiagramMath tex="A" x={A.x - 24} y={A.y + 4} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="B" x={B.x + 6} y={B.y + 4} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="C" x={C.x - 10} y={C.y - 24} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="D" x={D.x + 6} y={D.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="E" x={E.x - 24} y={E.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="4" x={(A.x + B.x) / 2 - 8} y={A.y + 10} width={20} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="2" x={A.x - 22} y={(A.y + E.y) / 2 - 10} width={20} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="3" x={(D.x + E.x) / 2 - 8} y={D.y - 24} width={20} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="2" x={(B.x + C.x) / 2 + 8} y={(B.y + C.y) / 2 - 10} width={20} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="30^\\circ" x={B.x - 62} y={B.y - 34} width={52} height={22} fontSize={13} color="#dc2626" />
    </svg>
  );
}

function ExamplePentagonSolutionSvg() {
  const m = EXAMPLE_PENTAGON;
  // الإطار يشمل الشكل ونظيره بالنسبة إلى D (y من 0 إلى 4).
  const vp: SvgViewport = { originX: 120, originY: 220, scale: 52 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), D = toSvg(m.D, vp), E = toSvg(m.E, vp);
  const Ap = toSvg(m.Ap, vp), Bp = toSvg(m.Bp, vp), Cp = toSvg(m.Cp, vp), Ep = toSvg(m.Ep, vp);
  return (
    <svg viewBox="0 0 560 260" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="الحل: نظير الشكل ABCDE بالنسبة إلى D">
      <polygon points={svgPoints([A, B, C, D, E])} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints([Ap, Bp, Cp, D, Ep])} fill="#fef2f2" stroke="#dc2626" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={E.x} y1={E.y} x2={Ep.x} y2={Ep.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <Ticks a={A} b={B} count={2} color="#1d4ed8" />
      <Ticks a={Ap} b={Bp} count={2} color="#dc2626" />
      <Ticks a={A} b={E} count={1} color="#1d4ed8" />
      <Ticks a={Ap} b={Ep} count={1} color="#dc2626" />
      <Ticks a={D} b={E} count={2} color="#1d4ed8" />
      <Ticks a={D} b={Ep} count={2} color="#dc2626" />
      <circle cx={D.x} cy={D.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A'" x={Ap.x - 10} y={Ap.y + 6} width={28} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="B'" x={Bp.x - 10} y={Bp.y + 6} width={28} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="C'" x={Cp.x - 10} y={Cp.y - 22} width={28} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="E'" x={Ep.x + 6} y={Ep.y + 4} width={28} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="D" x={D.x + 8} y={D.y - 20} width={24} height={22} fontSize={14} color="#dc2626" />
    </svg>
  );
}

function TrainGridSvg() {
  const m = TRAIN_GRID;
  const vp: SvgViewport = { originX: 280, originY: 130, scale: 30 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), O = toSvg(m.O, vp);
  return (
    <svg viewBox="0 0 560 240" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="النقاط A و B و C والنقطة O على الشبكة، لإنشاء النظائر">
      <Grid vp={vp} xMin={-3} xMax={4} yMin={-3} yMax={3} />
      <circle cx={A.x} cy={A.y} r={5} fill="#1d4ed8" />
      <circle cx={B.x} cy={B.y} r={5} fill="#dc2626" />
      <circle cx={C.x} cy={C.y} r={5} fill="#16a34a" />
      <circle cx={O.x} cy={O.y} r={5} fill="#1e3a8a" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A" x={A.x + 6} y={A.y - 20} width={24} height={22} fontSize={14} color="#1d4ed8" />
      <DiagramMath tex="B" x={B.x + 6} y={B.y + 4} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="C" x={C.x - 24} y={C.y + 4} width={24} height={22} fontSize={14} color="#16a34a" />
      <DiagramMath tex="O" x={O.x - 24} y={O.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
    </svg>
  );
}

function TrainLineSvg() {
  const m = TRAIN_LINE;
  const leftVp: SvgViewport = { originX: 170, originY: 116, scale: 38 };
  const rightVp: SvgViewport = { originX: 500, originY: 116, scale: 38 };
  const d1a = toSvg(m.d1a, leftVp), d1b = toSvg(m.d1b, leftVp), O1 = toSvg(m.O1, leftVp);
  const d2a = toSvg(m.d2a, rightVp), d2b = toSvg(m.d2b, rightVp), O2 = toSvg(m.O2, rightVp);
  return (
    <svg viewBox="0 0 660 200" className="mx-auto block w-full max-w-[660px]" role="img" aria-label="المستقيم d في حالتين: الحالة ① على اليسار لا يمر بها O، والحالة ② على اليمين يمر بها O">
      <rect x={8} y={8} width={318} height={184} rx={14} fill="#ffffff" stroke="#e2e8f0" />
      <rect x={334} y={8} width={318} height={184} rx={14} fill="#ffffff" stroke="#e2e8f0" />
      {/* نص الدرس والتدريب: ① O خارج d و② O على d — اللوحة اليسرى d1 خارج، واليمنى d2 على. */}
      <text x={167} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>الحالة ①</text>
      <text x={493} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>الحالة ②</text>
      <line x1={d1a.x} y1={d1a.y} x2={d1b.x} y2={d1b.y} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
      <line x1={d2a.x} y1={d2a.y} x2={d2b.x} y2={d2b.y} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
      <circle cx={O1.x} cy={O1.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <circle cx={O2.x} cy={O2.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="d" x={d1a.x + 4} y={d1a.y - 20} width={22} height={20} fontSize={13} color="#1d4ed8" />
      <DiagramMath tex="O" x={O1.x + 8} y={O1.y - 20} width={24} height={20} fontSize={13} color="#dc2626" />
      <DiagramMath tex="d" x={d2a.x + 4} y={d2a.y - 20} width={22} height={20} fontSize={13} color="#1d4ed8" />
      <DiagramMath tex="O" x={O2.x + 8} y={O2.y - 20} width={24} height={20} fontSize={13} color="#dc2626" />
    </svg>
  );
}

function TrainRaySvg() {
  const m = TRAIN_RAY;
  const leftVp: SvgViewport = { originX: 170, originY: 116, scale: 38 };
  const rightVp: SvgViewport = { originX: 500, originY: 116, scale: 38 };
  const A1 = toSvg(m.A1, rightVp), X1 = toSvg(m.X1, rightVp), O1 = toSvg(m.O1, rightVp);
  const A2 = toSvg(m.A2, leftVp), X2 = toSvg(m.X2, leftVp), O2 = toSvg(m.O2, leftVp);
  const beyond1 = toSvg(pt(m.X1.x + 0.28 * (m.X1.x - m.A1.x), m.X1.y + 0.28 * (m.X1.y - m.A1.y)), rightVp);
  const beyond2 = toSvg(pt(m.X2.x + 0.28 * (m.X2.x - m.A2.x), m.X2.y + 0.28 * (m.X2.y - m.A2.y)), leftVp);
  return (
    <svg viewBox="0 0 660 200" className="mx-auto block w-full max-w-[660px]" role="img" aria-label="نصف المستقيم AX في حالتين: ① على اليمين وO خارجه، و② على اليسار وO عليه">
      <rect x={8} y={8} width={318} height={184} rx={14} fill="#ffffff" stroke="#e2e8f0" />
      <rect x={334} y={8} width={318} height={184} rx={14} fill="#ffffff" stroke="#e2e8f0" />
      <text x={167} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>الحالة ②</text>
      <text x={493} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>الحالة ①</text>
      <line x1={A1.x} y1={A1.y} x2={beyond1.x} y2={beyond1.y} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
      <line x1={A2.x} y1={A2.y} x2={beyond2.x} y2={beyond2.y} stroke="#1d4ed8" strokeWidth={3} strokeLinecap="round" />
      <circle cx={A1.x} cy={A1.y} r={4} fill="#1e3a8a" /><circle cx={A2.x} cy={A2.y} r={4} fill="#1e3a8a" />
      <circle cx={O1.x} cy={O1.y} r={5} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
      <circle cx={O2.x} cy={O2.y} r={5} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A" x={A1.x + 6} y={A1.y - 20} width={22} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="X" x={X1.x - 24} y={X1.y + 4} width={22} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="O" x={O1.x + 8} y={O1.y - 20} width={22} height={20} fontSize={13} color="#0f766e" />
      <DiagramMath tex="A" x={A2.x + 6} y={A2.y - 20} width={22} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="X" x={X2.x - 24} y={X2.y + 4} width={22} height={20} fontSize={13} color="#1e3a8a" />
      <DiagramMath tex="O" x={O2.x + 8} y={O2.y - 20} width={22} height={20} fontSize={13} color="#0f766e" />
    </svg>
  );
}

function TrainCircleSvg() {
  const m = TRAIN_CIRCLE;
  const panels = [
    { x: 456, label: "①", Op: m.cases[0].Op },
    { x: 232, label: "②", Op: m.cases[1].Op },
    { x: 8, label: "③", Op: m.cases[2].Op },
  ];
  return (
    <svg viewBox="0 0 680 210" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="الدائرة ذات المركز O والنقطة O' في ثلاث حالات: على الدائرة وخارجها وداخلها">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={194} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={14} fontWeight={800}>{p.label}</text>
          {(() => {
            const vp: SvgViewport = { originX: p.x + 108, originY: 125, scale: 42 };
            const O = toSvg(m.O, vp);
            const Op = toSvg(p.Op, vp);
            return (
              <g>
                <circle cx={O.x} cy={O.y} r={m.r * 42} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} />
                <circle cx={O.x} cy={O.y} r={4} fill="#1e3a8a" />
                <circle cx={Op.x} cy={Op.y} r={5} fill="#0f766e" stroke="#fff" strokeWidth={1.5} />
                <DiagramMath tex="O" x={O.x - 24} y={O.y + 4} width={22} height={20} fontSize={13} color="#1e3a8a" />
                <DiagramMath tex="O'" x={Op.x + 6} y={Op.y - 20} width={26} height={20} fontSize={13} color="#0f766e" />
              </g>
            );
          })()}
        </g>
      ))}
    </svg>
  );
}

function TrainCirclePointsSvg() {
  const m = TRAIN_CIRCLE_POINTS;
  // مقياس يبقي الدائرة كاملة داخل الإطار (r=2.5).
  const vp: SvgViewport = { originX: 280, originY: 120, scale: 44 };
  const center = toSvg(m.center, vp), A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), O = toSvg(m.O, vp);
  const r = m.r * 44;
  return (
    <svg viewBox="0 0 560 240" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="دائرة مركزها O والنقاط A وB وC على محيطها، لإنشاء نظائرها">
      <circle cx={center.x} cy={center.y} r={r} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#16a34a" strokeWidth={2.2} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#16a34a" strokeWidth={2.2} />
      <line x1={C.x} y1={C.y} x2={A.x} y2={A.y} stroke="#16a34a" strokeWidth={2.2} />
      <circle cx={center.x} cy={center.y} r={4} fill="#1e3a8a" />
      <circle cx={A.x} cy={A.y} r={4} fill="#16a34a" />
      <circle cx={B.x} cy={B.y} r={4} fill="#16a34a" />
      <circle cx={C.x} cy={C.y} r={4} fill="#16a34a" />
      <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A" x={A.x + 6} y={A.y - 20} width={24} height={22} fontSize={14} color="#16a34a" />
      <DiagramMath tex="B" x={B.x - 24} y={B.y - 20} width={24} height={22} fontSize={14} color="#16a34a" />
      <DiagramMath tex="C" x={C.x - 24} y={C.y + 4} width={24} height={22} fontSize={14} color="#16a34a" />
      <DiagramMath tex="O" x={O.x + 8} y={O.y + 4} width={24} height={22} fontSize={14} color="#dc2626" />
    </svg>
  );
}

export function PointSvg({ kind }: { kind: PointFigureKind }) {
  switch (kind) {
    case "piLaunchGrid": return <LaunchGridSvg />;
    case "piTable": return <TableSvg />;
    case "piExampleTriangle": return <ExampleTriangleSvg />;
    case "piExampleTriangleSolution": return <ExampleTriangleSolutionSvg />;
    case "piExamplePentagon": return <ExamplePentagonSvg />;
    case "piExamplePentagonSolution": return <ExamplePentagonSolutionSvg />;
    case "piTrainGrid": return <TrainGridSvg />;
    case "piTrainLine": return <TrainLineSvg />;
    case "piTrainRay": return <TrainRaySvg />;
    case "piTrainCircle": return <TrainCircleSvg />;
    case "piTrainCirclePoints": return <TrainCirclePointsSvg />;
  }
}

const META: Record<PointFigureKind, { title: string; detail: string }> = {
  piLaunchGrid: { title: "الشكل ABCDEF ومركز O", detail: "عيّن النقطة A' بحيث يكون O منتصف القطعة AA'. بنفس الأسلوب عيّن B' و C' و D' و E' و F'، ثم صِل بينها: الشكلان متناظران بالنسبة إلى O." },
  piTable: { title: "نظير الدائرة والقطعة ونصف المستقيم والمستقيم", detail: "نظير نقطة A هو A' التي تجعل O منتصف AA'. نظير مستقيم هو مستقيم يوازيه. حامل نظير نصف المستقيم يوازي حامل الأصل، لكن اتجاه الشعاع يعاكس اتجاهه بعد نصف دورة. نظير قطعة مستقيمة هو قطعة توازيها وتساويها طولًا. نظير دائرة مركزها I هو دائرة مركزها I' ولها نصف القطر نفسه." },
  piExampleTriangle: { title: "المثلث ABC ونصف الدائرة التي قطرها BC", detail: "الشكل المرسوم جانبًا مؤلف من مثلث ABC ونصف دائرة قطرها BC ومركزها I. أنشئ نظيره بالنسبة إلى النقطة O المعطاة." },
  piExampleTriangleSolution: { title: "الحل: المثلث A'B'C' ونصف الدائرة", detail: "ننشئ نظائر A و B و C و I بالنسبة إلى O، ثم نرسم المثلث A'B'C' ونصف الدائرة التي مركزها I' وقطرها B'C'. الشكل النظير هو صورة الشكل بدوران نصف دورة حول O." },
  piExamplePentagon: { title: "الشكل ABCDE مع المعطيات", detail: "في الشكل المجاور: DE = 3cm و AE = 2cm و AB = 4cm و BC = 2cm والزاوية عند B تساوي 30°. أنشئ نظير الشكل بالنسبة إلى النقطة D." },
  piExamplePentagonSolution: { title: "الحل: نظير الشكل بالنسبة إلى D", detail: "ننشئ نظيرة E بالنسبة إلى D بمسطرة مدرجة، ثم ننشئ نظائر A و B و C بمسطرة مدرجة ومنقلة: E' على DE بحيث DE' = DE = 3cm، و A'E' = AE = 2cm، و A'B' = AB = 4cm، و B'C' = BC = 2cm، والزاوية عند B' تساوي 30°." },
  piTrainGrid: { title: "نظيرات النقاط A و B و C بالنسبة إلى O", detail: "على الشبكة: كل نظير هو النقطة المقابلة عبر O بحيث يكون O منتصف القطعة الواصلة بينهما." },
  piTrainLine: { title: "نظير المستقيم d بالنسبة إلى O", detail: "الحالة ① على اليسار: O خارج d. الحالة ② على اليمين: O على d. أنشئ النظير في كل حالة." },
  piTrainRay: { title: "نظير نصف المستقيم AX بالنسبة إلى O", detail: "الحالة ① على اليمين: O خارج نصف المستقيم. الحالة ② على اليسار: O واقع عليه. أنشئ النظير في كل حالة." },
  piTrainCircle: { title: "نظير الدائرة التي مركزها O بالنسبة إلى O'", detail: "من اليمين إلى اليسار: تقع O' على الدائرة، ثم خارجها، ثم داخلها. أنشئ نظير الدائرة في كل حالة." },
  piTrainCirclePoints: { title: "دائرة مركزها O والنقاط A وB وC على محيطها", detail: "ارسم الشكل، ثم اشرح طريقة إنشاء نظير كل من النقاط A وB وC بالنسبة إلى O بمسطرة غير مدرجة." },
};

export default function PointImageFigure({ kind }: { kind: PointFigureKind }) {
  const m = META[kind];
  return <FigureFrame kind={kind} title={m.title} detail={m.detail}><PointSvg kind={kind} /></FigureFrame>;
}
