"use client";

import type { ReactNode } from "react";
import FigureFrame from "@/components/figures/FigureFrame";
import { RATIO_FIGURE_SOURCES, type RatioFigureKind } from "@/lib/ratio-proportion";

function Frame({ kind, children, detail }: { kind: RatioFigureKind; children: ReactNode; detail: string }) {
  const meta = RATIO_FIGURE_SOURCES[kind];
  return <FigureFrame kind={kind} title={meta.title} detail={detail}>{children}</FigureFrame>;
}

function Table({ headers, rows, caption }: { headers: string[]; rows: string[][]; caption: string }) {
  return (
    <div className="overflow-x-auto" dir="rtl">
      <table className="mx-auto border-collapse text-center text-sm" aria-label={caption}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="border border-amber-300 bg-amber-50 px-3 py-2 font-extrabold text-amber-900">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} className="border border-slate-200 bg-white px-3 py-2 font-bold text-slate-800" dir="ltr">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Grid({ cols, rows, filled, color, label }: { cols: number; rows: number; filled: boolean[][]; color: string; label: string }) {
  const s = 14;
  return (
    <svg viewBox={`0 0 ${cols * s + 2} ${rows * s + 2}`} className="mx-auto block" width={cols * s} role="img" aria-label={label}>
      {filled.map((row, y) => row.map((on, x) => (
        <rect key={`${x}-${y}`} x={1 + x * s} y={1 + y * s} width={s - 1} height={s - 1} fill={on ? color : "#fff"} stroke="#94a3b8" />
      )))}
    </svg>
  );
}

function lineGrid(w: number, h: number, xmax: number, ymax: number, pts: [number, number][], curve?: boolean) {
  const pad = 36;
  const sx = (x: number) => pad + (x / xmax) * (w - pad * 1.4);
  const sy = (y: number) => h - pad - (y / ymax) * (h - pad * 1.4);
  const d = pts.map((p, i) => `${i === 0 ? "M" : curve ? "L" : "L"} ${sx(p[0])} ${sy(p[1])}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto block w-full max-w-[240px]" role="img">
      <rect width={w} height={h} fill="#fff" />
      {Array.from({ length: xmax + 1 }, (_, i) => (
        <g key={`x${i}`}>
          <line x1={sx(i)} y1={pad} x2={sx(i)} y2={h - pad} stroke="#e2e8f0" />
          <text x={sx(i)} y={h - pad + 14} fontSize={9} textAnchor="middle" fill="#64748b">{i}</text>
        </g>
      ))}
      {Array.from({ length: ymax + 1 }, (_, i) => (
        <g key={`y${i}`}>
          <line x1={pad} y1={sy(i)} x2={w - pad * 0.4} y2={sy(i)} stroke="#e2e8f0" />
          <text x={pad - 8} y={sy(i) + 3} fontSize={9} textAnchor="end" fill="#64748b">{i}</text>
        </g>
      ))}
      <line x1={pad} y1={h - pad} x2={w - 12} y2={h - pad} stroke="#334155" strokeWidth={1.6} />
      <line x1={pad} y1={h - pad} x2={pad} y2={12} stroke="#334155" strokeWidth={1.6} />
      <path d={d} fill="none" stroke="#3b82f6" strokeWidth={2} />
      {pts.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={4} fill="#ef4444" />)}
    </svg>
  );
}

function Stairs({ labels, factor, title }: { labels: string[]; factor: string; title: string }) {
  const n = labels.length;
  return (
    <svg viewBox={`0 0 ${n * 70 + 20} 140`} className="mx-auto block w-full max-w-[640px]" role="img" aria-label={title}>
      {labels.map((lab, i) => {
        const x = 10 + i * 70;
        const y = 90 - i * 10;
        return (
          <g key={lab}>
            <rect x={x} y={y} width={64} height={36} rx={6} fill={i === Math.floor(n / 2) ? "#fde68a" : "#fdba74"} stroke="#c2410c" />
            <text x={x + 32} y={y + 22} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7c2d12">{lab}</text>
          </g>
        );
      })}
      <text x={20} y={20} fontSize={12} fill="#0f766e" fontWeight={700}>{`× ${factor}`}</text>
      <text x={n * 70 - 40} y={20} fontSize={12} fill="#b45309" fontWeight={700} textAnchor="end">{`÷ ${factor}`}</text>
    </svg>
  );
}

export default function RatioBookFigure({ figure }: { figure: RatioFigureKind }) {
  switch (figure) {
    case "propBananaTable":
      return <Frame kind={figure} detail="الوزن بالكيلوغرام والسعر بالليرة السورية. معامل التناسب 75.">
        <Table headers={["الوزن (kg)", "1", "2", "3", "4"]} rows={[["السعر (ل.س)", "75", "150", "225", "…"]]} caption="أسعار الموز" />
      </Frame>;
    case "propSugarTable":
      return <Frame kind={figure} detail="كمية الشوندر بالطن وكمية السكر بالطن. معامل التناسب 0.12.">
        <Table headers={["اليوم", "الأول", "الثاني", "الثالث", "الرابع", "الخامس"]} rows={[
          ["كمية الشوندر (طن)", "20", "25", "30", "24", "28"],
          ["كمية السكر (طن)", "2.4", "3", "3.6", "2.88", "3.36"],
        ]} caption="الشوندر والسكر" />
      </Frame>;
    case "propAgeTable":
      return <Frame kind={figure} detail="طول طارق بالمتر وعمره بالسنوات. النسب غير متساوية فليس جدول تناسب.">
        <Table headers={["الطول (m)", "1", "1.40", "1.70"]} rows={[["العمر (سنة)", "5", "10", "18"]]} caption="عمر طارق وطوله" />
      </Frame>;
    case "propBoatTable":
      return <Frame kind={figure} detail="3 km في 4 دقائق و 12 km في 16 دقيقة.">
        <Table headers={["المسافة (km)", "3", "12"]} rows={[["الزمن (دقيقة)", "4", "16"]]} caption="الزورق" />
      </Frame>;
    case "propPulseTable":
      return <Frame kind={figure} detail="18 نبضة في 15 ثانية و 24 نبضة في 20 ثانية.">
        <Table headers={["عدد النبضات", "24", "18"]} rows={[["الزمن (ث)", "20", "15"]]} caption="النبضات" />
      </Frame>;
    case "propCompleteB":
      return <Frame kind={figure} detail="الجدول 3 و 15 في الصف الأعلى، و b و 35 في الصف الأسفل.">
        <Table headers={["", ""]} rows={[["3", "15"], ["b", "35"]]} caption="إيجاد b" />
      </Frame>;
    case "propCompleteT":
      return <Frame kind={figure} detail="الجدول 8 و t في الأعلى، و 5 و 1.5 في الأسفل.">
        <Table headers={["", ""]} rows={[["8", "t"], ["5", "1.5"]]} caption="إيجاد t" />
      </Frame>;
    case "propGraphsABC":
      return <Frame kind={figure} detail="الجداول A و B و C مع ثلاثة تمثيلات: مستقيم مار بالمبدأ، منحنى، وخط منكسر.">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            {lineGrid(220, 180, 5, 10, [[0, 0], [5, 10]])}
            <Table headers={["A", "5", "4", "3", "2"]} rows={[["", "2", "1", "4", "3"]]} caption="جدول A" />
          </div>
          <div>
            {lineGrid(220, 180, 5, 10, [[0, 0], [2, 2], [3, 4.5], [4, 8], [5, 10]], true)}
            <Table headers={["B", "5", "4", "3", "1"]} rows={[["", "10", "8", "6", "2"]]} caption="جدول B" />
          </div>
          <div>
            {lineGrid(220, 180, 5, 5, [[1, 2], [2, 3], [3, 4], [4, 1], [5, 2]])}
            <Table headers={["C", "4", "2", "1"]} rows={[["", "8", "2", "0.5"]]} caption="جدول C" />
          </div>
        </div>
      </Frame>;
    case "propAzzam":
      return <Frame kind={figure} detail="النقاط تقع على مستقيم واحد مار بالمبدأ: (1، 0.5) و (2، 1) و (3، 1.5) و (4، 2).">
        {lineGrid(280, 220, 5, 5, [[0, 0], [1, 0.5], [2, 1], [3, 1.5], [4, 2]])}
        <Table headers={["المسافة (km)", "4", "3", "2", "1"]} rows={[["الزمن (h)", "…", "1.5", "…", "0.5"]]} caption="عزام" />
      </Frame>;
    case "propTrainTables":
      return <Frame kind={figure} detail="ثلاثة جداول للتدريب على التعرف إلى جداول التناسب.">
        <div className="grid gap-3 md:grid-cols-3">
          <Table headers={["5", "6", "7", "8", "9"]} rows={[["35", "42", "49", "56", "63"]]} caption="جدول 1" />
          <Table headers={["4.4", "1.8", "22.44", "12"]} rows={[["0.11", "0.045", "0.56", "0.3"]]} caption="جدول 2" />
          <Table headers={["3", "4.5", "7.5", "12"]} rows={[["7", "10.5", "17.5", "15"]]} caption="جدول 3" />
        </div>
      </Frame>;
    case "propTrainGraphs":
      return <Frame kind={figure} detail="ثلاثة تمثيلات: مستقيم مار بالمبدأ، خط يصعد ثم يهبط، ومستقيم لا يمر بالمبدأ.">
        <div className="grid gap-3 md:grid-cols-3">
          {lineGrid(200, 170, 3, 3, [[0, 0], [1, 1.5], [2, 3]])}
          {lineGrid(200, 170, 3, 3, [[0.5, 0], [1, 1], [2, 1], [3, 0]])}
          {lineGrid(200, 170, 3, 3, [[0, 1], [1.5, 2.5], [2, 3]])}
        </div>
      </Frame>;
    case "pctGridsABC": {
      const grid10 = (isOn: (x: number, y: number) => boolean) => Array.from({ length: 10 }, (_, y) => Array.from({ length: 10 }, (_, x) => isOn(x, y)));
      const a = grid10((x) => x === 0);
      const b = grid10((x, y) => y <= 2 || (y === 3 && x === 9));
      const c = grid10((x, y) => y <= 2 || (y === 3 && x <= 8));
      return <Frame kind={figure} detail="شبكات 10×10: a فيها 10 مربعات صفراء، b فيها 31، c فيها 39.">
        <div className="flex flex-wrap justify-center gap-6">
          <div><p className="mb-1 text-center text-xs font-bold">a</p><Grid cols={10} rows={10} filled={a} color="#eab308" label="شبكة a عشر مربعات صفراء" /></div>
          <div><p className="mb-1 text-center text-xs font-bold">b</p><Grid cols={10} rows={10} filled={b} color="#eab308" label="شبكة b واحد وثلاثون مربعًا أصفر" /></div>
          <div><p className="mb-1 text-center text-xs font-bold">c</p><Grid cols={10} rows={10} filled={c} color="#eab308" label="شبكة c تسعة وثلاثون مربعًا أصفر" /></div>
        </div>
      </Frame>;
    }
    case "pctSquaresYellow": {
      const filled = Array.from({ length: 4 }, (_, y) => Array.from({ length: 4 }, (_, x) => x >= 1 && x <= 2));
      return <Frame kind={figure} detail="شبكة 4×4 فيها عمودان أصفران: 8 مربعات صفراء من 16.">
        <Grid cols={4} rows={4} filled={filled} color="#eab308" label="المربعات الصفراء" />
      </Frame>;
    }
    case "pctColorGrids": {
      const make = (n: number, k: number) => {
        const cells = Array.from({ length: n * n }, (_, i) => i < k);
        return Array.from({ length: n }, (_, y) => cells.slice(y * n, y * n + n));
      };
      return <Frame kind={figure} detail="شبكات 5×5 أو 5×10 لتلوين 36% و 40% و 65% و 28%.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><p className="text-center text-xs font-bold">a · 36%</p><Grid cols={5} rows={5} filled={make(5, 9)} color="#38bdf8" label="36%" /></div>
          <div><p className="text-center text-xs font-bold">b · 40%</p><Grid cols={5} rows={4} filled={Array.from({ length: 4 }, (_, y) => Array.from({ length: 5 }, (_, x) => y * 5 + x < 8))} color="#38bdf8" label="40%" /></div>
          <div><p className="text-center text-xs font-bold">c · 65%</p><Grid cols={10} rows={4} filled={Array.from({ length: 4 }, (_, y) => Array.from({ length: 10 }, (_, x) => y * 10 + x < 26))} color="#38bdf8" label="65%" /></div>
          <div><p className="text-center text-xs font-bold">d · 28%</p><Grid cols={5} rows={5} filled={make(5, 7)} color="#38bdf8" label="28%" /></div>
        </div>
      </Frame>;
    }
    case "pctTrainWhite": {
      const a = Array.from({ length: 2 }, () => Array.from({ length: 10 }, (_, x) => x >= 2 && x <= 7));
      const b = Array.from({ length: 6 }, () => Array.from({ length: 10 }, (_, x) => x >= 2 && x <= 7));
      const c = Array.from({ length: 10 }, (_, y) => Array.from({ length: 5 }, (_, x) =>
        x >= 1 && x <= 3 && ((y >= 1 && y <= 3) || (y >= 6 && y <= 8))));
      return <Frame kind={figure} detail="a: 8 بيضاء من 20. b: 24 بيضاء من 60. c: 32 بيضاء من 50.">
        <div className="flex flex-wrap justify-center gap-6">
          <div><p className="text-center text-xs font-bold">a</p><Grid cols={10} rows={2} filled={a} color="#22c55e" label="الشكل a عشرون مربعًا" /></div>
          <div><p className="text-center text-xs font-bold">b</p><Grid cols={10} rows={6} filled={b} color="#ec4899" label="الشكل b ستون مربعًا" /></div>
          <div><p className="text-center text-xs font-bold">c</p><Grid cols={5} rows={10} filled={c} color="#3b82f6" label="الشكل c خمسون مربعًا" /></div>
        </div>
      </Frame>;
    }
    case "unitStairsLength":
      return <Frame kind={figure} detail="من mm إلى km، العامل بين كل درجتين متجاورتين هو 10.">
        <Stairs labels={["mm", "cm", "dm", "m", "dam", "hm", "km"]} factor="10" title="سلم الطول" />
      </Frame>;
    case "unitStairsArea":
      return <Frame kind={figure} detail="من mm² إلى km²، العامل بين درجتين متجاورتين هو 100.">
        <Stairs labels={["mm²", "cm²", "dm²", "m²", "dam²", "hm²", "km²"]} factor="100" title="سلم المساحة" />
      </Frame>;
    case "unitStairsVolume":
      return <Frame kind={figure} detail="من mm³ إلى km³، العامل 1000. 1 dm³ = 1 L.">
        <Stairs labels={["mm³", "cm³", "dm³", "m³", "dam³", "hm³", "km³"]} factor="1000" title="سلم الحجم" />
      </Frame>;
    case "unitStairsMass":
      return <Frame kind={figure} detail="من mg إلى kg، العامل 10. الوحدة الأساسية الغرام.">
        <Stairs labels={["mg", "cg", "dg", "g", "dag", "hg", "kg"]} factor="10" title="سلم الكتلة" />
      </Frame>;
    case "unitTimeTable":
      return <Frame kind={figure} detail="الثانية والدقيقة والساعة واليوم: ÷60 ثم ÷60 ثم ÷24.">
        <Table headers={["الوحدة", "÷60", "÷60", "÷24"]} rows={[["الثانية", "الدقيقة", "الساعة", "اليوم"], ["s", "min", "h", "يوم"]]} caption="الزمن" />
      </Frame>;
    case "unitConvertTable":
      return <Frame kind={figure} detail="صفّان للتحويل ×10³ … ÷10³ بدءًا من 0.3 و 0.6 و 122100.">
        <Table headers={["×10³", "×10²", "×10", "1", "÷10", "÷10²", "÷10³"]} rows={[
          ["300", "30", "3", "0.3", "0.03", "0.003", "0.0003"],
          ["600", "60", "6", "0.6", "0.06", "0.006", "0.0006"],
          ["122100", "12210", "1221", "122.1", "12.21", "1.221", "0.1221"],
        ]} caption="قوى عشرة" />
      </Frame>;
    case "scaleSketch":
      return <Frame kind={figure} detail="مقياس الرسم = المسافة على الرسم ÷ المسافة الحقيقية = معامل التناسب.">
        <p className="text-center text-sm font-bold leading-8 text-slate-700">مقياس الرسم = معامل التناسب = المسافة على الرسم / المسافة الحقيقية</p>
      </Frame>;
    case "rateSpeedTable":
      return <Frame kind={figure} detail="كل 10 دقائق تقابل 15 km. السرعة 90 km/h.">
        <Table headers={["الزمن (دقيقة)", "20", "30", "40", "50", "60"]} rows={[["المسافة (km)", "30", "45", "60", "75", "90"]]} caption="الطريق السريع" />
      </Frame>;
    case "rateTrainTable":
      return <Frame kind={figure} detail="حمص 90 دقيقة و 150 km، طرطوس 132 و 220، اللاذقية 183 و 305.">
        <Table headers={["المنطقة", "حمص", "طرطوس", "اللاذقية"]} rows={[
          ["الزمن (دقيقة)", "90", "132", "183"],
          ["المسافة (km)", "150", "220", "305"],
        ]} caption="القطار" />
      </Frame>;
  }
}
