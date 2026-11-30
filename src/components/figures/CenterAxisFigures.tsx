"use client";

import DiagramMath from "@/components/DiagramMath";
import FigureFrame from "@/components/figures/FigureFrame";
import { midpoint, pt, svgPoints, svgTickMarks, toSvg, type Pt, type SvgViewport } from "@/lib/geometry-core";
import {
  CHECK_SHAPE,
  CIRCLE,
  DIGIT_STROKES,
  DIGITS_WITH_AXIS,
  DIGITS_WITH_CENTER,
  DEFINITION_RECT,
  EQUILATERAL,
  EXAMPLE_SHAPE,
  ISOSCELES,
  LAUNCH_CIRCLES,
  RECTANGLE,
  RHOMBUS,
  SQUARE,
  TRAIN_SHAPES,
  type CenterAxisFigureKind,
} from "@/lib/center-axis-symmetry";

function Ticks({ a, b, count = 1, color = "#dc2626" }: { a: Pt; b: Pt; count?: 1 | 2; color?: string }) {
  return <>{svgTickMarks(a, b, count, 0.5).map(([p1, p2], i) => <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={2} strokeLinecap="round" />)}</>;
}

function LaunchCirclesSvg() {
  const m = LAUNCH_CIRCLES;
  const panels = [
    { x: 8, label: "الرسمة 1", Cp: m.Cp, r: m.r, ok: true },
    { x: 232, label: "الرسمة 2", Cp: m.CpWrong1, r: m.r, ok: false },
    { x: 456, label: "الرسمة 3", Cp: m.Cp, r: m.rWrong, ok: false },
  ];
  return (
    <svg viewBox="0 0 680 210" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="ثلاث رسومات لنظيرة الدائرة C بالنسبة إلى O: واحدة صحيحة واثنتان خاطئتان">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={194} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>{p.label}</text>
          <text x={p.x + 108} y={48} textAnchor="middle" fill={p.ok ? "#15803d" : "#b91c1c"} fontSize={11} fontWeight={700}>{p.ok ? "صحيحة" : "خاطئة"}</text>
        </g>
      ))}
      {panels.map((p, i) => {
        // توسيط اللوحة على منتصف C-C' ومقياس يبقي الدائرتين داخل اللوحة.
        const vp: SvgViewport = { originX: p.x + 60.4, originY: 125, scale: 34 };
        const C = toSvg(m.C, vp);
        const O = toSvg(m.O, vp);
        const Cp = toSvg(p.Cp, vp);
        const r = p.r * 34;
        return (
          <g key={`c${i}`}>
            <circle cx={C.x} cy={C.y} r={r} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.2} />
            <circle cx={Cp.x} cy={Cp.y} r={r} fill={p.ok ? "#dcfce7" : "#fef2f2"} stroke={p.ok ? "#16a34a" : "#dc2626"} strokeWidth={2.2} />
            <circle cx={C.x} cy={C.y} r={4} fill="#1e3a8a" />
            <circle cx={Cp.x} cy={Cp.y} r={4} fill={p.ok ? "#16a34a" : "#dc2626"} />
            <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
            <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
            <DiagramMath tex="C" x={C.x - 24} y={C.y + 4} width={22} height={20} fontSize={13} color="#1e3a8a" />
            <DiagramMath tex="O" x={O.x + 8} y={O.y - 20} width={22} height={20} fontSize={13} color="#dc2626" />
          </g>
        );
      })}
    </svg>
  );
}

function DefinitionSvg() {
  const m = DEFINITION_RECT;
  const vp: SvgViewport = { originX: 110, originY: 170, scale: 52 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), D = toSvg(m.D, vp), O = toSvg(m.O, vp);
  return (
    <svg viewBox="0 0 420 200" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="المستطيل وقطراه المتقاطعان في O مركز التناظر">
      <polygon points={svgPoints([A, B, C, D])} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#dc2626" strokeWidth={2} strokeDasharray="6 4" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#dc2626" strokeWidth={2} strokeDasharray="6 4" />
      <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="O" x={O.x + 8} y={O.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
    </svg>
  );
}

function TableSquareRhombusRectSvg() {
  const panels = [
    { x: 8, title: "المربع", sub: "له أربعة محاور تناظر", sub2: "O هو مركز تناظره" },
    { x: 232, title: "المعيّن", sub: "له محورا تناظر", sub2: "O هو مركز تناظره" },
    { x: 456, title: "المستطيل", sub: "له محورا تناظر", sub2: "O هو مركز تناظره" },
  ];
  return (
    <svg viewBox="0 0 680 260" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="مراكز ومحاور تناظر المربع والمعين والمستطيل">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={244} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>{p.title}</text>
          <text x={p.x + 108} y={48} textAnchor="middle" fill="#475569" fontSize={11} fontWeight={700}>{p.sub}</text>
          <text x={p.x + 108} y={64} textAnchor="middle" fill="#475569" fontSize={11} fontWeight={700}>{p.sub2}</text>
        </g>
      ))}
      {/* مربع */}
      <g>
        {(() => {
          const vp: SvgViewport = { originX: 116, originY: 190, scale: 38 };
          const A = toSvg(SQUARE.A, vp), B = toSvg(SQUARE.B, vp), C = toSvg(SQUARE.C, vp), D = toSvg(SQUARE.D, vp), O = toSvg(SQUARE.O, vp);
          const midAB = toSvg(midpoint(SQUARE.A, SQUARE.B), vp);
          const midBC = toSvg(midpoint(SQUARE.B, SQUARE.C), vp);
          const midCD = toSvg(midpoint(SQUARE.C, SQUARE.D), vp);
          const midAD = toSvg(midpoint(SQUARE.A, SQUARE.D), vp);
          return <g>
            <polygon data-square-outline="true" points={svgPoints([A, B, C, D])} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
            <line data-square-axis="diagonal-AC" x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#dc2626" strokeWidth={2} />
            <line data-square-axis="diagonal-BD" x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#dc2626" strokeWidth={2} />
            <line data-square-axis="vertical" x1={midAB.x} y1={midAB.y} x2={midCD.x} y2={midCD.y} stroke="#dc2626" strokeWidth={2} />
            <line data-square-axis="horizontal" x1={midAD.x} y1={midAD.y} x2={midBC.x} y2={midBC.y} stroke="#dc2626" strokeWidth={2} />
            <circle data-square-center="true" cx={O.x} cy={O.y} r={4} fill="#dc2626" />
            <DiagramMath tex="O" x={O.x + 6} y={O.y - 20} width={22} height={20} fontSize={13} color="#dc2626" />
          </g>;
        })()}
      </g>
      {/* معيّن */}
      <g>
        {(() => {
          const vp: SvgViewport = { originX: 340, originY: 190, scale: 38 };
          const A = toSvg(RHOMBUS.A, vp), B = toSvg(RHOMBUS.B, vp), C = toSvg(RHOMBUS.C, vp), D = toSvg(RHOMBUS.D, vp), O = toSvg(RHOMBUS.O, vp);
          return <g>
            <polygon points={svgPoints([A, B, C, D])} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
            <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#dc2626" strokeWidth={2} />
            <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#dc2626" strokeWidth={2} />
            <Ticks a={A} b={B} count={1} color="#1e3a8a" />
            <Ticks a={B} b={C} count={1} color="#1e3a8a" />
            <Ticks a={C} b={D} count={1} color="#1e3a8a" />
            <Ticks a={D} b={A} count={1} color="#1e3a8a" />
            <circle cx={O.x} cy={O.y} r={4} fill="#dc2626" />
            <DiagramMath tex="O" x={O.x + 6} y={O.y - 20} width={22} height={20} fontSize={13} color="#dc2626" />
          </g>;
        })()}
      </g>
      {/* مستطيل */}
      <g>
        {(() => {
          const vp: SvgViewport = { originX: 564, originY: 190, scale: 38 };
          const A = toSvg(RECTANGLE.A, vp), B = toSvg(RECTANGLE.B, vp), C = toSvg(RECTANGLE.C, vp), D = toSvg(RECTANGLE.D, vp), O = toSvg(RECTANGLE.O, vp);
          const midH1 = toSvg(pt(-RECTANGLE.B.x, 0), vp); const midH2 = toSvg(pt(RECTANGLE.B.x, 0), vp);
          const midV1 = toSvg(pt(0, -RECTANGLE.B.y), vp); const midV2 = toSvg(pt(0, RECTANGLE.C.y), vp);
          return <g>
            <polygon points={svgPoints([A, B, C, D])} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
            <line x1={midH1.x} y1={midH1.y} x2={midH2.x} y2={midH2.y} stroke="#dc2626" strokeWidth={2} />
            <line x1={midV1.x} y1={midV1.y} x2={midV2.x} y2={midV2.y} stroke="#dc2626" strokeWidth={2} />
            <Ticks a={A} b={B} count={1} color="#1e3a8a" />
            <Ticks a={B} b={C} count={2} color="#1e3a8a" />
            <Ticks a={C} b={D} count={1} color="#1e3a8a" />
            <Ticks a={D} b={A} count={2} color="#1e3a8a" />
            <circle cx={O.x} cy={O.y} r={4} fill="#dc2626" />
            <DiagramMath tex="O" x={O.x + 6} y={O.y - 20} width={22} height={20} fontSize={13} color="#dc2626" />
          </g>;
        })()}
      </g>
    </svg>
  );
}

function TableCircleTrianglesSvg() {
  const panels = [
    { x: 8, title: "الدائرة", sub: "كل مستقيم مار بالمركز محور تناظر لها", sub2: "مركزها هو مركز تناظرها" },
    { x: 232, title: "المثلث المتساوي الأضلاع", sub: "له ثلاثة محاور تناظر", sub2: "ليس له مركز تناظر" },
    { x: 456, title: "المثلث المتساوي الساقين", sub: "له محور تناظر", sub2: "ليس له مركز تناظر" },
  ];
  return (
    <svg viewBox="0 0 680 260" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="مراكز ومحاور تناظر الدائرة والمثلثين">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={244} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>{p.title}</text>
          <text x={p.x + 108} y={48} textAnchor="middle" fill="#475569" fontSize={11} fontWeight={700}>{p.sub}</text>
          <text x={p.x + 108} y={64} textAnchor="middle" fill="#475569" fontSize={11} fontWeight={700}>{p.sub2}</text>
        </g>
      ))}
      {/* دائرة */}
      <g>
        <circle cx={116} cy={170} r={57} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
        <line x1={59} y1={170} x2={173} y2={170} stroke="#dc2626" strokeWidth={2} />
        <line x1={116} y1={113} x2={116} y2={227} stroke="#dc2626" strokeWidth={2} />
        <line x1={75.7} y1={129.7} x2={156.3} y2={210.3} stroke="#dc2626" strokeWidth={2} />
        <line x1={156.3} y1={129.7} x2={75.7} y2={210.3} stroke="#dc2626" strokeWidth={2} />
        <circle cx={116} cy={170} r={4} fill="#dc2626" />
        <DiagramMath tex="O" x={122} y={150} width={22} height={20} fontSize={13} color="#dc2626" />
      </g>
      {/* مثلث متساوي الأضلاع */}
      <g>
        {(() => {
          const vp: SvgViewport = { originX: 340, originY: 200, scale: 38 };
          const A = toSvg(EQUILATERAL.A, vp), B = toSvg(EQUILATERAL.B, vp), C = toSvg(EQUILATERAL.C, vp);
          const mBC = toSvg(pt(0, EQUILATERAL.B.y), vp);
          const mCA = toSvg(pt((EQUILATERAL.C.x + EQUILATERAL.A.x) / 2, (EQUILATERAL.C.y + EQUILATERAL.A.y) / 2), vp);
          const mAB = toSvg(pt((EQUILATERAL.A.x + EQUILATERAL.B.x) / 2, (EQUILATERAL.A.y + EQUILATERAL.B.y) / 2), vp);
          return <g>
            <polygon points={svgPoints([A, B, C])} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
            <line x1={A.x} y1={A.y} x2={mBC.x} y2={mBC.y} stroke="#dc2626" strokeWidth={2} />
            <line x1={B.x} y1={B.y} x2={mCA.x} y2={mCA.y} stroke="#dc2626" strokeWidth={2} />
            <line x1={C.x} y1={C.y} x2={mAB.x} y2={mAB.y} stroke="#dc2626" strokeWidth={2} />
            <Ticks a={A} b={B} count={1} color="#1e3a8a" />
            <Ticks a={B} b={C} count={1} color="#1e3a8a" />
            <Ticks a={C} b={A} count={1} color="#1e3a8a" />
          </g>;
        })()}
      </g>
      {/* مثلث متساوي الساقين */}
      <g>
        {(() => {
          const vp: SvgViewport = { originX: 564, originY: 200, scale: 38 };
          const A = toSvg(ISOSCELES.A, vp), B = toSvg(ISOSCELES.B, vp), C = toSvg(ISOSCELES.C, vp);
          const mBC = toSvg(pt(0, ISOSCELES.B.y), vp);
          return <g>
            <polygon points={svgPoints([A, B, C])} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
            <line x1={A.x} y1={A.y} x2={mBC.x} y2={mBC.y} stroke="#dc2626" strokeWidth={2} />
            <Ticks a={A} b={B} count={1} color="#1e3a8a" />
            <Ticks a={A} b={C} count={1} color="#1e3a8a" />
          </g>;
        })()}
      </g>
    </svg>
  );
}

function ExampleSvg() {
  const m = EXAMPLE_SHAPE;
  const vp: SvgViewport = { originX: 210, originY: 150, scale: 48 };
  const sq = m.sq.map(p => toSvg(p, vp));
  const t1 = m.t1.map(p => toSvg(p, vp));
  const t2 = m.t2.map(p => toSvg(p, vp));
  const O = toSvg(m.O, vp);
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), Ap = toSvg(m.Ap, vp), Bp = toSvg(m.Bp, vp);
  return (
    <svg viewBox="0 0 420 220" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="الشكل المكون من مربع ومثلثين ومركز التناظر O">
      <polygon points={svgPoints(sq)} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
      <polygon points={svgPoints(t1)} fill="#fef3c7" stroke="#92400e" strokeWidth={2.2} />
      <polygon points={svgPoints(t2)} fill="#fef3c7" stroke="#92400e" strokeWidth={2.2} />
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke="#dc2626" strokeWidth={1.8} strokeDasharray="6 4" />
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke="#dc2626" strokeWidth={1.8} strokeDasharray="6 4" />
      <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="O" x={O.x + 8} y={O.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="A" x={A.x + 6} y={A.y + 4} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="A'" x={Ap.x - 28} y={Ap.y - 8} width={28} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="B" x={B.x + 6} y={B.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="B'" x={Bp.x - 28} y={Bp.y + 4} width={28} height={22} fontSize={14} color="#1e3a8a" />
    </svg>
  );
}

function CheckSvg() {
  const m = CHECK_SHAPE;
  const vp: SvgViewport = { originX: 210, originY: 110, scale: 40 };
  const rect = m.rect.map(p => toSvg(p, vp));
  const t1 = m.t1.map(p => toSvg(p, vp));
  const t2 = m.t2.map(p => toSvg(p, vp));
  const topMid = toSvg(pt(0, m.h), vp);
  const bottomMid = toSvg(pt(0, -m.h), vp);
  return (
    <svg viewBox="0 0 420 220" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="مستطيل ومثلثان قائمان ومتساويا الساقين، كما في التمرين">
      <polygon points={svgPoints(rect)} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={2.2} />
      <polygon points={svgPoints(t1)} fill="#dcfce7" stroke="#166534" strokeWidth={2.2} />
      <polygon points={svgPoints(t2)} fill="#dcfce7" stroke="#166534" strokeWidth={2.2} />
      <Ticks a={t1[0]} b={t1[1]} color="#dc2626" />
      <Ticks a={t1[0]} b={t1[2]} color="#dc2626" />
      <Ticks a={topMid} b={rect[2]} color="#dc2626" />
      <Ticks a={rect[0]} b={rect[3]} color="#dc2626" />
      <Ticks a={rect[1]} b={rect[2]} color="#dc2626" />
      <Ticks a={rect[0]} b={bottomMid} color="#dc2626" />
      <Ticks a={t2[0]} b={t2[1]} color="#dc2626" />
      <Ticks a={t2[0]} b={t2[2]} color="#dc2626" />
    </svg>
  );
}

function TrainDigitsSvg() {
  const digits = Object.keys(DIGIT_STROKES);
  const scaleX = 18;
  const scaleY = 34;
  return (
    <svg viewBox="0 0 680 220" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="الأرقام من 0 إلى 9 مرسومة بمقاطع مستقيمة كما في الكتاب">
      {digits.map((digit, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = 20 + col * 132;
        const y = 20 + row * 100;
        const cx = x + 58;
        const cy = y + 42;
        return (
          <g key={digit}>
            <rect x={x} y={y} width={116} height={84} rx={12} fill="#ffffff" stroke="#e2e8f0" />
            {DIGIT_STROKES[digit].map(([a, b], j) => (
              <line key={`${digit}-${j}`} x1={cx + a.x * scaleX} y1={cy - a.y * scaleY} x2={cx + b.x * scaleX} y2={cy - b.y * scaleY} stroke="#1e3a8a" strokeWidth={3.2} strokeLinecap="square" />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function TrainShapesSvg() {
  const m = TRAIN_SHAPES;
  const one: SvgViewport = { originX: 495, originY: 115, scale: 24 };
  const two: SvgViewport = { originX: 165, originY: 115, scale: 24 };
  const s1 = m.s1.map(p => toSvg(p, one));
  const s2 = m.s2.map(p => toSvg(p, two));
  const grid = (vp: SvgViewport, minX: number, maxX: number, minY: number, maxY: number) => {
    const xs = Array.from({ length: Math.round(maxX - minX) + 1 }, (_, i) => minX + i);
    const ys = Array.from({ length: Math.round(maxY - minY) + 1 }, (_, i) => minY + i);
    return (
      <g stroke="#cbd5e1" strokeWidth={0.8} strokeDasharray="2 3">
        {xs.map(x => { const a = toSvg(pt(x, minY), vp); const b = toSvg(pt(x, maxY), vp); return <line key={`x${x}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />; })}
        {ys.map(y => { const a = toSvg(pt(minX, y), vp); const b = toSvg(pt(maxX, y), vp); return <line key={`y${y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />; })}
      </g>
    );
  };
  return (
    <svg viewBox="0 0 660 230" className="mx-auto block w-full max-w-[660px]" role="img" aria-label="الشكل ② على اليسار لا يقبل مركزًا، والشكل ① على اليمين يقبل مركزًا">
      <rect x={10} y={10} width={310} height={210} rx={16} fill="#ffffff" stroke="#e2e8f0" />
      <rect x={340} y={10} width={310} height={210} rx={16} fill="#ffffff" stroke="#e2e8f0" />
      {grid(two, -3.5, 3.5, -3.5, 3.5)}
      {grid(one, -3, 4, -3, 4)}
      <text x={165} y={32} textAnchor="middle" fill="#1e3a8a" fontSize={14} fontWeight={800}>②</text>
      <text x={495} y={32} textAnchor="middle" fill="#1e3a8a" fontSize={14} fontWeight={800}>①</text>
      <polygon points={svgPoints(s2)} fill="none" stroke="#dc2626" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      <polygon points={svgPoints(s1)} fill="none" stroke="#dc2626" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function CenterAxisSvg({ kind }: { kind: CenterAxisFigureKind }) {
  switch (kind) {
    case "caLaunchCircles": return <LaunchCirclesSvg />;
    case "caDefinition": return <DefinitionSvg />;
    case "caTableSquareRhombusRect": return <TableSquareRhombusRectSvg />;
    case "caTableCircleTriangles": return <TableCircleTrianglesSvg />;
    case "caExample": return <ExampleSvg />;
    case "caCheck": return <CheckSvg />;
    case "caTrainDigits": return <TrainDigitsSvg />;
    case "caTrainShapes": return <TrainShapesSvg />;
  }
}

const META: Record<CenterAxisFigureKind, { title: string; detail: string }> = {
  caLaunchCircles: { title: "رسم نظيرة الدائرة (C) بالنسبة إلى O", detail: "الرسمة 1 صحيحة: مركز النظير هو نظير المركز C بالنسبة إلى O، ونصف القطر نفسه. الرسمة 2 خاطئة: المركز ليس نظير C. الرسمة 3 خاطئة: نصف القطر مختلف." },
  caDefinition: { title: "مركز التناظر: تعريف", detail: "يقبل الشكل F النقطة O مركز تناظر إذا كان F نظير نفسه بالنسبة إلى O. في المستطيل، تقاطع القطرين هو مركز التناظر." },
  caTableSquareRhombusRect: { title: "المربع والمعيّن والمستطيل", detail: "المربع له أربعة محاور تناظر وO هو مركز تناظره. المعيّن له محورا تناظر وO هو مركز تناظره. المستطيل له محورا تناظر وO هو مركز تناظره." },
  caTableCircleTriangles: { title: "الدائرة والمثلثان", detail: "الدائرة: كل مستقيم مار بالمركز محور تناظر لها، ومركزها هو مركز تناظرها. المثلث المتساوي الأضلاع له ثلاثة محاور وليس له مركز تناظر. المثلث المتساوي الساقين له محور واحد وليس له مركز تناظر." },
  caExample: { title: "الشكل المكوّن من مربع ومثلثين", detail: "نعيّن O مركز تناظر المربع وهو نقطة تلاقي قطريه. نتحقق أن النقطتين A و A' متناظرتان بالنسبة إلى O، وأن النقطتين B و B' متناظرتان أيضًا بالنسبة إلى O. إذن الشكل يقبل مركز تناظر." },
  caCheck: { title: "الشكل المكوّن من مستطيل ومثلثين", detail: "ارسم هذا الشكل بالأدوات الهندسية، وتحقّق أن له مركز تناظر: المثلثان قائمان متساويا الساقين ومتقابلان مركزيًا حول مركز المستطيل." },
  caTrainDigits: { title: "الأرقام 0–9 ومراكز ومحاور التناظر", detail: `في الرسم الخطي، الأرقام ${DIGITS_WITH_CENTER.join(" و ")} تقبل مركزًا، والأرقام ${DIGITS_WITH_AXIS.join(" و ")} تقبل محورًا. اكتب مثالًا مناسبًا لكل خاصية مطلوبة.` },
  caTrainShapes: { title: "الشكلان ① و ② والتناظر المركزي", detail: "في كل من الحالتين ① و ② اختبر التناظر المركزي للشكل. الشكل ① يمين الصفحة يقبل مركزًا، والشكل ② يسارها لا يقبله." },
};

export default function CenterAxisFigure({ kind }: { kind: CenterAxisFigureKind }) {
  const m = META[kind];
  return <FigureFrame kind={kind} title={m.title} detail={m.detail}><CenterAxisSvg kind={kind} /></FigureFrame>;
}
