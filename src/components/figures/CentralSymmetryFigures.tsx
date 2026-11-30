"use client";

import DiagramMath from "@/components/DiagramMath";
import FigureFrame from "@/components/figures/FigureFrame";
import { pt, svgAngleArc, svgPoints, svgTickMarks, toSvg, type Pt, type SvgViewport } from "@/lib/geometry-core";
import {
  CHECK_HOUSE,
  DEFINITION_F,
  EXAMPLE_TRAPEZOID,
  LAUNCH_E,
  LAUNCH_SEVEN,
  LAUNCH_SYRIA,
  LAUNCH_Z,
  RECALL_MIRROR,
  RECALL_RECTANGLE,
  RECALL_TRIANGLES,
  TRAIN_PENTAGON,
  type CentralFigureKind,
} from "@/lib/central-symmetry";

function Ticks({ a, b, count = 1, color = "#dc2626" }: { a: Pt; b: Pt; count?: 1 | 2; color?: string }) {
  return <>{svgTickMarks(a, b, count, 0.5).map(([p1, p2], i) => <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={2} strokeLinecap="round" />)}</>;
}

function RecallMirrorSvg() {
  const vp: SvgViewport = { originX: 30, originY: 150, scale: 52 };
  const left = RECALL_MIRROR.left.map(p => toSvg(p, vp));
  const mir = RECALL_MIRROR.mirrored.map(p => toSvg(p, vp));
  const sh = RECALL_MIRROR.shifted.map(p => toSvg(p, vp));
  const rot = RECALL_MIRROR.rotated.map(p => toSvg(p, vp));
  const ax = toSvg(pt(RECALL_MIRROR.axisX, 0), vp);
  const axTop = toSvg(pt(RECALL_MIRROR.axisX, 1.4), vp);
  const panels = [
    { x: 8, title: "الحالة 1", ok: "مرآة: متناظران" },
    { x: 232, title: "الحالة 2", ok: "إزاحة: ليسا متناظرين" },
    { x: 456, title: "الحالة 3", ok: "دوران 180°: ليسا متناظرين" },
  ];
  return (
    <svg viewBox="0 0 680 185" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="ثلاث حالات لشكلين أزرقين ومستقيم أحمر: مرآة وإزاحة ودوران">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={168} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>{p.title}</text>
          <text x={p.x + 108} y={48} textAnchor="middle" fill={i === 0 ? "#15803d" : "#b91c1c"} fontSize={11} fontWeight={700}>{p.ok}</text>
        </g>
      ))}
      {/* الحالة 1: مرآة */}
      <g transform="translate(0,0)">
        <polygon points={svgPoints(left)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} />
        <polygon points={svgPoints(mir)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} />
        <line x1={ax.x} y1={axTop.y} x2={ax.x} y2={ax.y} stroke="#dc2626" strokeWidth={2.5} />
      </g>
      {/* الحالة 2: إزاحة — نعيد رسم الشكلين في لوحتهما */}
      <g transform="translate(224,0)">
        <polygon points={svgPoints(left)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} />
        <polygon points={svgPoints(sh)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} />
        <line x1={ax.x} y1={axTop.y} x2={ax.x} y2={ax.y} stroke="#dc2626" strokeWidth={2.5} />
      </g>
      {/* الحالة 3: دوران — الشكلان في لوحتهما */}
      <g transform="translate(448,0)">
        <polygon points={svgPoints(left)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} />
        <polygon points={svgPoints(rot)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} />
        <line x1={ax.x} y1={axTop.y} x2={ax.x} y2={ax.y} stroke="#dc2626" strokeWidth={2.5} />
      </g>
    </svg>
  );
}

function RecallRectangleSvg() {
  const vp: SvgViewport = { originX: 40, originY: 130, scale: 42 };
  const r = RECALL_RECTANGLE.rect.map(p => toSvg(p, vp));
  const midH = RECALL_RECTANGLE.midH.map(p => toSvg(p, vp));
  const midV = RECALL_RECTANGLE.midV.map(p => toSvg(p, vp));
  const d1 = RECALL_RECTANGLE.diag1.map(p => toSvg(p, vp));
  const d2 = RECALL_RECTANGLE.diag2.map(p => toSvg(p, vp));
  const panels = [
    { x: 8, title: "اللوحة 1", lines: [midH, midV], note: "محوران: صحيح" },
    { x: 232, title: "اللوحة 2", lines: [d1, d2], note: "قطرا: ليسا محورين" },
    { x: 456, title: "اللوحة 3", lines: [midV], note: "محور واحد فقط" },
  ];
  return (
    <svg viewBox="0 0 680 200" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="مستطيل أخضر ومستقيمات حمراء: محاور التناظر هي منتصفا الضلعين لا القطرين">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={184} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>{p.title}</text>
          <text x={p.x + 108} y={48} textAnchor="middle" fill="#475569" fontSize={11} fontWeight={700}>{p.note}</text>
        </g>
      ))}
      {panels.map((p, i) => (
        <g key={`r${i}`} transform={`translate(${p.x},0)`}>
          <polygon points={svgPoints(r)} fill="#22c55e" fillOpacity={0.22} stroke="#15803d" strokeWidth={2.2} />
          {p.lines.map((ln, j) => <line key={j} x1={ln[0].x} y1={ln[0].y} x2={ln[1].x} y2={ln[1].y} stroke="#dc2626" strokeWidth={2.4} />)}
        </g>
      ))}
    </svg>
  );
}

function RecallTrianglesSvg() {
  const vp: SvgViewport = { originX: 30, originY: 140, scale: 48 };
  const t1 = RECALL_TRIANGLES.t1.map(p => toSvg(p, vp));
  const t1r = RECALL_TRIANGLES.t1r.map(p => toSvg(p, vp));
  const t2 = RECALL_TRIANGLES.t2.map(p => toSvg(p, vp));
  const t2m = RECALL_TRIANGLES.t2m.map(p => toSvg(p, vp));
  const t3 = RECALL_TRIANGLES.t3.map(p => toSvg(p, vp));
  const t3s = RECALL_TRIANGLES.t3s.map(p => toSvg(p, vp));
  const c = toSvg(RECALL_TRIANGLES.center, vp);
  const panels = [
    { x: 8, title: "الزوج 1", note: "دوران 180°: صحيح" },
    { x: 232, title: "الزوج 2", note: "مرآة: ليس دورانًا" },
    { x: 456, title: "الزوج 3", note: "إزاحة: ليس دورانًا" },
  ];
  return (
    <svg viewBox="0 0 680 185" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="ثلاثة أزواج مثلثات: واحد منها ناتج بدوران 180 درجة حول النقطة الحمراء">
      {panels.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={8} width={216} height={168} rx={14} fill="#ffffff" stroke="#e2e8f0" />
          <text x={p.x + 108} y={30} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>{p.title}</text>
          <text x={p.x + 108} y={48} textAnchor="middle" fill={i === 0 ? "#15803d" : "#b91c1c"} fontSize={11} fontWeight={700}>{p.note}</text>
        </g>
      ))}
      <g><polygon points={svgPoints(t1)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} /><polygon points={svgPoints(t1r)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} /><circle cx={c.x} cy={c.y} r={5} fill="#dc2626" /></g>
      <g transform="translate(224,0)"><polygon points={svgPoints(t2)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} /><polygon points={svgPoints(t2m)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} /></g>
      <g transform="translate(448,0)"><polygon points={svgPoints(t3)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} /><polygon points={svgPoints(t3s)} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={2} /></g>
    </svg>
  );
}

function LaunchZSvg() {
  const vp: SvgViewport = { originX: 120, originY: 200, scale: 62 };
  const z1 = LAUNCH_Z.z1.map(p => toSvg(p, vp));
  const z2 = LAUNCH_Z.z2.map(p => toSvg(p, vp));
  const O = toSvg(LAUNCH_Z.O, vp);
  // الحرف Z ينطبق على نفسه بنصف دورة: الوضعان ① و② مقاطع متطابقة،
  // لذلك تُرسم المقاطع بشفافية ليظهر التداخل، مع سهم دوران حول O.
  // الاتفاق في كل أشكال الانطلاقة: ① الأصل بالأحمر، ② الصورة بالأزرق،
  // ويُعلَّم كل وضع عند نقطة مميّزة منه، والعلامتان عند طرفين متقابلين
  // عبر O (z1[0] نظيره z2[0]) لا عند الركن نفسه.
  const arc = svgAngleArc(z1[0], O, z2[0], 34);
  return (
    <svg viewBox="0 0 420 230" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="الحرف Z من الوضع 1 إلى الوضع 2 بدوران نصف دورة حول النقطة الحمراء">
      <rect x={10} y={10} width={400} height={210} rx={16} fill="#ffffff" stroke="#e2e8f0" />
      <defs><marker id="csZArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#64748b" /></marker></defs>
      <polyline points={svgPoints(z1)} fill="none" stroke="#dc2626" strokeOpacity={0.65} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={svgPoints(z2)} fill="none" stroke="#1d4ed8" strokeOpacity={0.65} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={arc} fill="none" stroke="#64748b" strokeWidth={2} markerEnd="url(#csZArrow)" />
      <circle cx={O.x} cy={O.y} r={6} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <text x={z1[0].x - 10} y={z1[0].y - 12} fill="#dc2626" fontSize={15} fontWeight={800}>①</text>
      <text x={z2[0].x + 10} y={z2[0].y + 5} fill="#1d4ed8" fontSize={15} fontWeight={800}>②</text>
      <DiagramMath tex="O" x={O.x + 10} y={O.y - 22} width={26} height={24} fontSize={15} color="#dc2626" />
    </svg>
  );
}

function LaunchSevenSvg() {
  const vp: SvgViewport = { originX: 90, originY: 210, scale: 58 };
  const s1 = LAUNCH_SEVEN.seven.map(p => toSvg(p, vp));
  const s2 = LAUNCH_SEVEN.seven2.map(p => toSvg(p, vp));
  const a1 = LAUNCH_SEVEN.angle.map(p => toSvg(p, vp));
  const a2 = LAUNCH_SEVEN.angle2.map(p => toSvg(p, vp));
  const O = toSvg(LAUNCH_SEVEN.O, vp);
  // الزاوية: a[0] رأسها وa[1] وa[2] طرفا ضلعيها، فتُرسَم بترتيب
  // طرف ← رأس ← طرف؛ الترتيب الخام رأس ← طرف ← طرف يرسم وترًا زائفًا
  // بين طرفي الضلعين لا ينتمي إلى الزاوية.
  // العلامتان عند الرأسين المتقابلين عبر O (a1[0] نظيره a2[0])،
  // وعلامتا الزاوية داخل لوحتها (إزاحة +330 كرسمها نفسه).
  const a1Drawn = [a1[1], a1[0], a1[2]];
  const a2Drawn = [a2[1], a2[0], a2[2]];
  return (
    <svg viewBox="0 0 660 230" className="mx-auto block w-full max-w-[660px]" role="img" aria-label="الرقم 7 والزاوية من الوضع 1 إلى الوضع 2 بدوران نصف دورة">
      <rect x={10} y={10} width={310} height={210} rx={16} fill="#ffffff" stroke="#e2e8f0" />
      <rect x={340} y={10} width={310} height={210} rx={16} fill="#ffffff" stroke="#e2e8f0" />
      <text x={165} y={32} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>الرقم 7</text>
      <text x={495} y={32} textAnchor="middle" fill="#1e3a8a" fontSize={13} fontWeight={800}>الزاوية</text>
      <polyline points={svgPoints(s1)} fill="none" stroke="#dc2626" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={svgPoints(s2)} fill="none" stroke="#1d4ed8" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {/* الزاوية في اللوحة الثانية (يمين الصفحة): إزاحة SVG تطابق إزاحة لوحة الرسم. */}
      <g transform="translate(330,0)">
        <polyline points={svgPoints(a1Drawn)} fill="none" stroke="#dc2626" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={svgPoints(a2Drawn)} fill="none" stroke="#1d4ed8" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx={O.x} cy={O.y} r={6} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <circle cx={O.x + 330} cy={O.y} r={6} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <text x={s1[0].x - 8} y={s1[0].y - 10} fill="#dc2626" fontSize={15} fontWeight={800}>①</text>
      <text x={s2[0].x + 10} y={s2[0].y + 5} fill="#1d4ed8" fontSize={15} fontWeight={800}>②</text>
      <text x={a1[0].x + 330 - 8} y={a1[0].y - 10} fill="#dc2626" fontSize={15} fontWeight={800}>①</text>
      <text x={a2[0].x + 330 + 8} y={a2[0].y - 10} fill="#1d4ed8" fontSize={15} fontWeight={800}>②</text>
    </svg>
  );
}

function LaunchESvg() {
  const vp: SvgViewport = { originX: 110, originY: 210, scale: 62 };
  const e1 = LAUNCH_E.e1.map(p => toSvg(p, vp));
  const e2 = LAUNCH_E.e2.map(p => toSvg(p, vp));
  const O = toSvg(LAUNCH_E.O, vp);
  // ① عند أعلى عمود الأصل e1[1]، و② عند نظيره e2[1] أسفل عمود الصورة:
  // طرفان متقابلان عبر O، لا الركن العلوي نفسه الذي يشترك فيه الطرفان.
  return (
    <svg viewBox="0 0 420 230" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="الحرف E من الوضع 1 إلى الوضع 2 بدوران نصف دورة حول النقطة الحمراء">
      <rect x={10} y={10} width={400} height={210} rx={16} fill="#ffffff" stroke="#e2e8f0" />
      <polyline points={svgPoints(e1)} fill="none" stroke="#dc2626" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={svgPoints(e2)} fill="none" stroke="#1d4ed8" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={O.x} cy={O.y} r={6} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <text x={e1[1].x - 8} y={e1[1].y - 10} fill="#dc2626" fontSize={15} fontWeight={800}>①</text>
      <text x={e2[1].x + 10} y={e2[1].y + 5} fill="#1d4ed8" fontSize={15} fontWeight={800}>②</text>
    </svg>
  );
}

function LaunchSyriaSvg() {
  const O = { x: 210, y: 105 };
  return (
    <svg viewBox="0 0 420 210" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="كلمة SYRIA مع مركز التناظر الأخضر">
      <rect x={10} y={10} width={400} height={190} rx={16} fill="#ffffff" stroke="#1d4ed8" strokeWidth={2} />
      <text x={210} y={105} textAnchor="middle" fill="#dc2626" fontSize={64} fontWeight={800} letterSpacing={6}>SYRIA</text>
      <circle cx={O.x} cy={O.y} r={6} fill="#16a34a" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="O" x={O.x + 12} y={O.y - 24} width={26} height={24} fontSize={15} color="#16a34a" />
      {/* الكلمة كلها في الوضع ① (② يرسمها الطالب)، فتُعلَّم فوق الكلمة متمركزةً لا في ركن الإطار. */}
      <text x={210} y={40} textAnchor="middle" fill="#1e3a8a" fontSize={15} fontWeight={800}>①</text>
    </svg>
  );
}

function DefinitionSvg() {
  const vp: SvgViewport = { originX: 210, originY: 130, scale: 58 };
  const f = DEFINITION_F.poly.map(p => toSvg(p, vp));
  const fp = DEFINITION_F.poly2.map(p => toSvg(p, vp));
  const h = toSvg(DEFINITION_F.head, vp);
  const hp = toSvg(DEFINITION_F.head2, vp);
  const O = toSvg(DEFINITION_F.O, vp);
  const arc = svgAngleArc(f[0], O, fp[0], 46);
  return (
    <svg viewBox="0 0 420 200" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="الشكل F ونظيره F بدوران نصف دورة حول O مع سهم الدوران">
      <polygon points={svgPoints(f)} fill="#f59e0b" fillOpacity={0.35} stroke="#92400e" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints(fp)} fill="#f59e0b" fillOpacity={0.35} stroke="#92400e" strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={h.x} cy={h.y} r={11} fill="#f59e0b" fillOpacity={0.5} stroke="#92400e" strokeWidth={2.2} />
      <circle cx={hp.x} cy={hp.y} r={11} fill="#f59e0b" fillOpacity={0.5} stroke="#92400e" strokeWidth={2.2} />
      <line x1={f[0].x} y1={f[0].y} x2={fp[0].x} y2={fp[0].y} stroke="#64748b" strokeWidth={1.6} strokeDasharray="5 4" />
      <path d={arc} fill="none" stroke="#dc2626" strokeWidth={2.4} markerEnd="url(#csArrow)" />
      <defs><marker id="csArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#dc2626" /></marker></defs>
      <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="F" x={f[0].x - 34} y={f[0].y - 20} width={28} height={24} fontSize={16} color="#92400e" />
      <DiagramMath tex="F'" x={fp[0].x + 8} y={fp[0].y + 4} width={30} height={24} fontSize={16} color="#92400e" />
      <DiagramMath tex="O" x={O.x + 8} y={O.y + 6} width={26} height={24} fontSize={15} color="#dc2626" />
    </svg>
  );
}

function ExampleTrapezoidSvg() {
  const m = EXAMPLE_TRAPEZOID;
  // الإطار يشمل الشكل ونظيره (y من -2.8 إلى 1) مع الشبكة والتسميات.
  const vp: SvgViewport = { originX: 180, originY: 140, scale: 38 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), D = toSvg(m.D, vp), M = toSvg(m.M, vp), O = toSvg(m.O, vp);
  const Ap = toSvg(m.Ap, vp), Bp = toSvg(m.Bp, vp), Cp = toSvg(m.Cp, vp), Dp = toSvg(m.Dp, vp), Mp = toSvg(m.Mp, vp);
  const gridX = Array.from({ length: 9 }, (_, i) => i * 0.5);
  const gridY = Array.from({ length: 10 }, (_, i) => -3 + i * 0.5);
  return (
    <svg viewBox="0 0 560 260" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="شبه المنحرف ABCD ونظيره A B C D بالنسبة إلى O على شبكة">
      {gridX.map(x => {
        const a = toSvg(pt(x, -3), vp); const b = toSvg(pt(x, 1.5), vp);
        return <line key={`gx${x}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#bfdbfe" strokeWidth={1} strokeDasharray="3 3" />;
      })}
      {gridY.map(y => {
        const c = toSvg(pt(0, y), vp); const d = toSvg(pt(4, y), vp);
        return <line key={`gy${y}`} x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke="#bfdbfe" strokeWidth={1} strokeDasharray="3 3" />;
      })}
      <polygon points={svgPoints([A, B, C, D])} fill="#fde047" fillOpacity={0.75} stroke="#854d0e" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints([Ap, Bp, Cp, Dp])} fill="#fde047" fillOpacity={0.75} stroke="#854d0e" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={Dp.x} y2={Dp.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <Ticks a={A} b={B} count={2} color="#854d0e" />
      <Ticks a={Ap} b={Bp} count={2} color="#854d0e" />
      <Ticks a={A} b={D} count={1} color="#854d0e" />
      <Ticks a={Ap} b={Dp} count={1} color="#854d0e" />
      {[A, B, C, D, Ap, Bp, Cp, Dp].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#1e3a8a" />)}
      <circle cx={M.x} cy={M.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <circle cx={Mp.x} cy={Mp.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A" x={A.x - 22} y={A.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="B" x={B.x + 6} y={B.y - 20} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="D" x={D.x - 24} y={D.y + 2} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="C" x={C.x + 4} y={C.y + 4} width={24} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="M" x={M.x - 8} y={M.y + 8} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="O" x={O.x - 24} y={O.y - 20} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="A'" x={Ap.x + 6} y={Ap.y - 22} width={28} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="B'" x={Bp.x - 24} y={Bp.y - 22} width={28} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="D'" x={Dp.x + 6} y={Dp.y - 20} width={28} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="C'" x={Cp.x - 26} y={Cp.y - 20} width={28} height={22} fontSize={14} color="#1e3a8a" />
      <DiagramMath tex="M'" x={Mp.x - 8} y={Mp.y - 22} width={28} height={22} fontSize={14} color="#dc2626" />
    </svg>
  );
}

function CheckHouseSvg() {
  const m = CHECK_HOUSE;
  const vp: SvgViewport = { originX: 210, originY: 130, scale: 52 };
  const r = m.rect.map(p => toSvg(p, vp));
  const rf = m.roof.map(p => toSvg(p, vp));
  const r2 = m.rect2.map(p => toSvg(p, vp));
  const rf2 = m.roof2.map(p => toSvg(p, vp));
  const O = toSvg(m.O, vp);
  return (
    <svg viewBox="0 0 420 200" className="mx-auto block w-full max-w-[420px]" role="img" aria-label="شكل بيت ونظيره بدوران نصف دورة حول O">
      <polygon points={svgPoints(r)} fill="#7dd3fc" fillOpacity={0.6} stroke="#0369a1" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints(rf)} fill="#ef4444" stroke="#991b1b" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints(r2)} fill="#7dd3fc" fillOpacity={0.6} stroke="#0369a1" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints(rf2)} fill="#ef4444" stroke="#991b1b" strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={O.x} cy={O.y} r={6} fill="#0369a1" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="O" x={O.x + 10} y={O.y - 22} width={26} height={24} fontSize={15} color="#0369a1" />
    </svg>
  );
}

function TrainPentagonSvg() {
  const m = TRAIN_PENTAGON;
  // الإطار يشمل الخماسيين على جانبي O (x من -2.6 إلى 11.6).
  const vp: SvgViewport = { originX: 100, originY: 160, scale: 32 };
  const A = toSvg(m.A, vp), B = toSvg(m.B, vp), C = toSvg(m.C, vp), D = toSvg(m.D, vp), E = toSvg(m.E, vp), O = toSvg(m.O, vp);
  const N = toSvg(m.N, vp), Q = toSvg(m.Q, vp), R = toSvg(m.R, vp), F = toSvg(m.F, vp), M = toSvg(m.M, vp);
  return (
    <svg viewBox="0 0 560 260" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="الخماسي ABCDE ونظيره MNQRF بالنسبة إلى O">
      <polygon points={svgPoints([A, B, C, D, E])} fill="#bbf7d0" fillOpacity={0.7} stroke="#166534" strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={svgPoints([M, N, Q, R, F])} fill="#bbf7d0" fillOpacity={0.7} stroke="#166534" strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={A.x} y1={A.y} x2={N.x} y2={N.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={B.x} y1={B.y} x2={Q.x} y2={Q.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={C.x} y1={C.y} x2={R.x} y2={R.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={D.x} y1={D.y} x2={F.x} y2={F.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={E.x} y1={E.y} x2={M.x} y2={M.y} stroke="#64748b" strokeWidth={1.4} strokeDasharray="5 4" />
      <path d={svgAngleArc(A, B, C, 20)} fill="none" stroke="#166534" strokeWidth={2} />
      <path d={svgAngleArc(C, D, E, 22)} fill="none" stroke="#166534" strokeWidth={2} />
      {[A, B, C, D, E, M, N, Q, R, F].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#166534" />)}
      <circle cx={O.x} cy={O.y} r={5} fill="#dc2626" stroke="#fff" strokeWidth={1.5} />
      <DiagramMath tex="A" x={A.x - 10} y={A.y - 24} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="B" x={B.x + 6} y={B.y - 24} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="C" x={C.x + 6} y={C.y + 4} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="D" x={D.x - 24} y={D.y + 4} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="E" x={E.x + 6} y={E.y - 10} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="N" x={N.x - 10} y={N.y + 6} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="Q" x={Q.x - 24} y={Q.y + 6} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="R" x={R.x - 24} y={R.y - 20} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="F" x={F.x + 6} y={F.y - 20} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="M" x={M.x + 6} y={M.y - 10} width={24} height={22} fontSize={14} color="#166534" />
      <DiagramMath tex="O" x={O.x + 8} y={O.y - 22} width={24} height={22} fontSize={14} color="#dc2626" />
      <DiagramMath tex="3" x={B.x + 10} y={(B.y + C.y) / 2 - 10} width={20} height={20} fontSize={13} color="#166534" />
      <DiagramMath tex="5" x={(C.x + D.x) / 2 - 10} y={(C.y + D.y) / 2 + 8} width={20} height={20} fontSize={13} color="#166534" />
      <DiagramMath tex="135^\\circ" x={D.x - 52} y={D.y - 34} width={52} height={22} fontSize={13} color="#166534" />
    </svg>
  );
}

export function CentralSvg({ kind }: { kind: CentralFigureKind }) {
  switch (kind) {
    case "csRecallMirror": return <RecallMirrorSvg />;
    case "csRecallRectangle": return <RecallRectangleSvg />;
    case "csRecallTriangles": return <RecallTrianglesSvg />;
    case "csLaunchZ": return <LaunchZSvg />;
    case "csLaunchSeven": return <LaunchSevenSvg />;
    case "csLaunchE": return <LaunchESvg />;
    case "csLaunchSyria": return <LaunchSyriaSvg />;
    case "csDefinition": return <DefinitionSvg />;
    case "csExampleTrapezoid": return <ExampleTrapezoidSvg />;
    case "csCheckHouse": return <CheckHouseSvg />;
    case "csTrainPentagon": return <TrainPentagonSvg />;
  }
}

const META: Record<CentralFigureKind, { title: string; detail: string }> = {
  csRecallMirror: { title: "التناظر المحوري: مرآة أم دوران؟", detail: "التناظر بالنسبة إلى مستقيم (محوري) طيٌّ يعكس الشكل؛ التناظر بالنسبة إلى نقطة دوران نصف دورة يقلبه. في الحالة 1 فقط الشكلان متناظران بالنسبة إلى المستقيم الأحمر." },
  csRecallRectangle: { title: "محاور تناظر المستطيل", detail: "للمستطيل غير المربع محوران: المستقيمان الواصلان بين منتصفي الضلعين المتقابلين. القطرا ليسا محورين لأنهما لا يطابقان الشكل بالطي." },
  csRecallTriangles: { title: "أي زوج ناتج بدوران 180°؟", detail: "الزوج 1 فقط: المثلث الثاني هو صورة الأول بدوران نصف دورة حول النقطة الحمراء. الزوج 2 مرآة، والزوج 3 إزاحة." },
  csLaunchZ: { title: "الحرف Z من الوضع ① إلى الوضع ②", detail: "بدوران نصف دورة حول النقطة الحمراء ينطبق الحرف Z على نفسه بعد الانتقال من ① إلى ②." },
  csLaunchSeven: { title: "الرقم 7 والزاوية من ① إلى ②", detail: "كلٌّ من الرقم 7 والزاوية ينتقل من الوضع ① إلى الوضع ② بدوران نصف دورة حول النقطة الحمراء." },
  csLaunchE: { title: "الحرف E من الوضع ① إلى الوضع ②", detail: "الحرف E ينتقل من ① إلى ② بدوران نصف دورة حول النقطة الحمراء؛ هذا دوران وليس انعكاسًا مرآتيًا." },
  csLaunchSyria: { title: "كلمة SYRIA ومركز التناظر", detail: "ارسم على ورقة شفافة نظير الكلمة بالنسبة إلى المركز الأخضر بدوران نصف دورة، وقارن الحروف واحدًا واحدًا." },
  csDefinition: { title: "الشكلان F و F' ومركز التناظر O", detail: "الشكلان متناظران بالنسبة إلى O إذا أمكن تطبيق أحدهما على الآخر بدوران نصف دورة حول O. النقطة O هي مركز التناظر." },
  csExampleTrapezoid: { title: "شبه المنحرف ABCD ونظيره بالنسبة إلى O", detail: "الأطوال محفوظة: AB = A'B' = 3cm و AD = A'D' = 1cm. النقاط C و M و D على استقامة واحدة، ونظائرها على استقامة واحدة. الزوايا محفوظة: Â = Â' و Ĉ = Ĉ'." },
  csCheckHouse: { title: "الشكلان والورق الشفاف بالنسبة إلى O", detail: "دوّر الورقة الشفافة نصف دورة حول O: ينطبق البيت على نظيره المقلوب، فالشكلان متناظران بالنسبة إلى O." },
  csTrainPentagon: { title: "الخماسي ABCDE ونظيره MNQRF", detail: "الشكلان متناظران بالنسبة إلى O: كل رأس يقابل نظيره عبر O، والأطوال والزوايا محفوظة (BC = 3 و CD = 5 والزاوية 135°)." },
};

export default function CentralSymmetryFigure({ kind }: { kind: CentralFigureKind }) {
  const m = META[kind];
  return <FigureFrame kind={kind} title={m.title} detail={m.detail}><CentralSvg kind={kind} /></FigureFrame>;
}
