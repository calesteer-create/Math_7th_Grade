import { unitFourFigures, type U4Figure, type U4Primitive } from "@/lib/unit-four-figures";
import { svgAngleArc, svgRightAngleMark, svgTickMarks, toSvg, type Pt, type SvgViewport } from "@/lib/geometry-core";
import MathText from "@/components/MathText";
import { UnitFourQuestionOneFigures, UnitFourQuestionTwoFigures } from "./UnitFourSourceFigures";
import { UnitFourQuestionSixteenFigure, UnitFourQuestionSeventeenFigure } from "./UnitFourConstructionFigures";
import { UnitFourQuestionThreeFigure, UnitFourQuestionFourFigure } from "./UnitFourGridFigures";

const COLORS = { ink: "#111827", red: "#dc2626", blue: "#2563eb", muted: "#94a3b8" } as const;
const LABEL_OFFSETS: Record<string, [number, number]> = {
  A: [-12, -12], B: [12, -12], C: [12, 12], D: [-12, 12], E: [-12, -12], F: [12, -12], G: [12, 12], H: [-12, 12],
  O: [12, -12], I: [-12, -12], N: [12, -12],
  Ap: [-12, 14], Bp: [12, 14], Cp: [12, -12], Dp: [-12, -12], Ep: [-12, 14], Fp: [12, 14], Gp: [12, -12], Hp: [-12, -12],
  "A′": [-12, 14], "B′": [12, 14], "C′": [12, -12], "D′": [-12, -12], "E′": [-12, 14], "F′": [12, 14], "G′": [12, -12], "H′": [-12, -12],
  T: [12, -12], Tp: [-12, 14], X: [12, -12], Y: [-12, -12], Xp: [-12, 14], Yp: [12, 14],
};

function labelText(value: string) {
  return value.replace("p", "′");
}

function Diagram({ figure }: { figure: U4Figure }) {
  const entries = Object.entries(figure.points);
  const all = [...Object.values(figure.points)];
  for (const primitive of figure.primitives) {
    if (primitive.kind === "circle" || primitive.kind === "arc") {
      const c = figure.points[primitive.center];
      all.push({ x: c.x - primitive.radius, y: c.y - primitive.radius }, { x: c.x + primitive.radius, y: c.y + primitive.radius });
    }
  }
  const xs = all.map(p => p.x), ys = all.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min(440 / Math.max(maxX - minX, 1), 270 / Math.max(maxY - minY, 1));
  const X = (p: Pt) => 48 + (p.x - minX) * scale, Y = (p: Pt) => 42 + (maxY - p.y) * scale;
  const w = (maxX - minX) * scale + 96, h = (maxY - minY) * scale + 84;
  const vp: SvgViewport = { originX: 0, originY: 0, scale };
  const p = figure.points;
  const point = (name: string) => ({ x: X(p[name]), y: Y(p[name]) });
  const hidden = new Set(figure.hiddenLabels ?? []);
  const text = (name: string, at: Pt, dx = 0, dy = 0) => <text key={`label-${name}`} x={at.x + dx} y={at.y + dy} textAnchor="middle" fontSize="16" fill="#111827" fontFamily="serif" fontStyle="italic">{labelText(name)}</text>;
  const draw = (primitive: U4Primitive, index: number) => {
    const color = COLORS[("color" in primitive ? primitive.color : undefined) ?? "ink"];
    switch (primitive.kind) {
      case "segment": return <line key={index} x1={X(p[primitive.a])} y1={Y(p[primitive.a])} x2={X(p[primitive.b])} y2={Y(p[primitive.b])} stroke={color} strokeWidth="2.2" strokeDasharray={primitive.dash ? "5 5" : undefined} />;
      case "line": {
        const a = point(primitive.a), b = point(primitive.b); const dx = b.x - a.x, dy = b.y - a.y; const len = Math.hypot(dx, dy); const ux = dx / len, uy = dy / len;
        return <line key={index} x1={a.x - ux * 40} y1={a.y - uy * 40} x2={b.x + ux * 40} y2={b.y + uy * 40} stroke={color} strokeWidth="2.2" strokeDasharray={primitive.dash ? "6 5" : undefined} />;
      }
      case "ray": {
        const a = point(primitive.from), b = point(primitive.through); const dx = b.x - a.x, dy = b.y - a.y; const len = Math.hypot(dx, dy); const ux = dx / len, uy = dy / len;
        return <line key={index} x1={a.x} y1={a.y} x2={a.x + ux * 90} y2={a.y + uy * 90} stroke={color} strokeWidth="2.2" />;
      }
      case "polygon": return <polygon key={index} points={primitive.points.map(name => `${X(p[name])},${Y(p[name])}`).join(" ")} fill={primitive.fill ? color : "none"} fillOpacity={primitive.fill ? 0.16 : undefined} stroke={color} strokeWidth="2.4" strokeLinejoin="round" />;
      case "circle": return <circle key={index} cx={X(p[primitive.center])} cy={Y(p[primitive.center])} r={primitive.radius * scale} fill="none" stroke={color} strokeWidth="2.2" strokeDasharray={primitive.dash ? "6 5" : undefined} />;
      case "arc": {
        const c = p[primitive.center], from = p[primitive.from], to = p[primitive.to];
        const a0 = Math.atan2(from.y - c.y, from.x - c.x), a1 = Math.atan2(to.y - c.y, to.x - c.x);
        const start = { x: X(c) + primitive.radius * scale * Math.cos(a0), y: Y(c) - primitive.radius * scale * Math.sin(a0) };
        const end = { x: X(c) + primitive.radius * scale * Math.cos(a1), y: Y(c) - primitive.radius * scale * Math.sin(a1) };
        const sweep = ((a1 - a0 + Math.PI * 2) % (Math.PI * 2)) <= Math.PI ? 0 : 1;
        return <path key={index} d={`M ${start.x} ${start.y} A ${primitive.radius * scale} ${primitive.radius * scale} 0 0 ${sweep} ${end.x} ${end.y}`} fill="none" stroke={color} strokeWidth="2.3" />;
      }
      case "tick": return <g key={index}>{svgTickMarks(point(primitive.a), point(primitive.b), primitive.count ?? 1).map(([a, b], i) => <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#111827" strokeWidth="1.7" />)}</g>;
      case "right": return <path key={index} d={svgRightAngleMark(point(primitive.a), point(primitive.vertex), point(primitive.b), 10)} fill="none" stroke="#111827" strokeWidth="1.6" />;
      case "dot": return <circle key={index} cx={X(p[primitive.at])} cy={Y(p[primitive.at])} r="3" fill={color} />;
      case "label": {
        const at = point(primitive.at); const [dx, dy] = [primitive.dx ?? 0, primitive.dy ?? 0];
        return <text key={index} x={at.x + dx} y={at.y + dy} textAnchor="middle" fontSize="14" fill="#111827">{primitive.text}</text>;
      }
    }
  };
  return <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto block max-h-80 w-full" role="img" aria-label={figure.title} direction="ltr">
    {figure.grid && <><defs><pattern id={`${figure.id}-grid`} x={X(p.O)} y={Y(p.O)} width={scale} height={scale} patternUnits="userSpaceOnUse"><path d={`M ${scale} 0 H 0 V ${scale}`} fill="none" stroke="#94b8cf" strokeWidth="0.7" strokeDasharray="1 3" /></pattern></defs><rect x="18" y="12" width={w-36} height={h-24} fill={`url(#${figure.id}-grid)`} stroke="#94b8cf" strokeWidth="0.8" /></>}
    {figure.primitives.map(draw)}
    {entries.map(([name, value]) => {
      if (hidden.has(name)) return null;
      const at = { x: X(value), y: Y(value) };
      const [dx, dy] = figure.labelOffsets?.[name] ?? LABEL_OFFSETS[name] ?? [12, -12];
      return <g key={name}><circle cx={at.x} cy={at.y} r="2.5" fill="#111827" />{text(name, at, dx, dy)}</g>;
    })}
  </svg>;
}

export default function UnitFourFigure({ id }: { id: string }) {
  if (id === "u4-01") return <UnitFourQuestionOneFigures />;
  if (id === "u4-02") return <UnitFourQuestionTwoFigures />;
  if (id === "u4-03") return <UnitFourQuestionThreeFigure />;
  if (id === "u4-04") return <UnitFourQuestionFourFigure />;
  if (id === "u4-16") return <UnitFourQuestionSixteenFigure />;
  if (id === "u4-17") return <UnitFourQuestionSeventeenFigure />;
  const figure = unitFourFigures().find(item => item.id === id);
  if (!figure) return null;
  return <figure className="min-w-0 rounded-xl border border-slate-200 bg-white p-3" data-geometry-figure={id}>
    <Diagram figure={figure} />
    <figcaption className="text-center text-xs leading-6 text-slate-600"><MathText text={figure.caption} /></figcaption>
  </figure>;
}
