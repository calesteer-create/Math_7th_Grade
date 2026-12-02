// Coordinate models for Unit 4 exercise diagrams. Multi-panel source figures use dedicated SVG components.
import { midpoint, pt, reflectPoint, type Pt } from "./geometry-core";

export type U4Primitive =
  | { kind: "segment"; a: string; b: string; color?: "ink" | "red" | "blue" | "muted"; dash?: boolean }
  | { kind: "polygon"; points: string[]; color?: "ink" | "red" | "blue"; fill?: boolean }
  | { kind: "circle"; center: string; radius: number; color?: "ink" | "red" | "blue"; dash?: boolean }
  | { kind: "arc"; center: string; radius: number; from: string; to: string; color?: "ink" | "red" | "blue" }
  | { kind: "ray"; from: string; through: string; color?: "ink" | "red" | "blue" }
  | { kind: "line"; a: string; b: string; color?: "ink" | "red" | "blue"; dash?: boolean }
  | { kind: "tick"; a: string; b: string; count?: 1 | 2 }
  | { kind: "right"; a: string; vertex: string; b: string }
  | { kind: "dot"; at: string; color?: "ink" | "red" | "blue" }
  | { kind: "label"; at: string; text: string; dx?: number; dy?: number };

export type U4Figure = {
  id: string;
  title: string;
  caption: string;
  points: Record<string, Pt>;
  primitives: U4Primitive[];
  hiddenLabels?: string[];
  labelOffsets?: Record<string, [number, number]>;
  grid?: boolean;
};

const P = (values: Record<string, [number, number]>) => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, pt(...v)]));
const base = (id: string, title: string, caption: string, points: Record<string, Pt>, primitives: U4Primitive[]): U4Figure => ({ id, title, caption, points, primitives });

/** Coordinate-based figures; multi-panel source figures are registered separately. */
export function unitFourFigures(): U4Figure[] {
  const figures: U4Figure[] = [];

  // 5: two line-and-circle figures; their centre is to be found, not supplied.
  {
    const O=pt(0,0), head=pt(-0.1,1.1), hip=pt(-2.1,0.8), neck=pt(-1.3,0.95),
      hand1=pt(-1.2,1.35), hand2=pt(0.5,0.85), knee1=pt(-2.45,1.15), foot1=pt(-2.95,1.15),
      knee2=pt(-2.4,0.25), foot2=pt(-2.7,0.25);
    const points={O,head,hip,neck,hand1,hand2,knee1,foot1,knee2,foot2};
    const reflected=Object.fromEntries(Object.entries(points).filter(([k])=>k!=="O").map(([k,v])=>[`${k}p`,reflectPoint(v,O)]));
    const parts:U4Primitive[]=[];
    for(const suffix of ["","p"]) {
      for(const [a,b] of [["hip","head"],["hand1","hand2"],["hip","knee1"],["knee1","foot1"],["hip","knee2"],["knee2","foot2"]])
        parts.push({kind:"segment",a:a+suffix,b:b+suffix,color:"red"});
      parts.push({kind:"circle",center:"head"+suffix,radius:0.28,color:"red"});
    }
    const f=base("u4-05","الصورتان في السؤال 5","افحص تناظر الصورتين وعين المركز إذا وجد.",{...points,...reflected},parts);
    f.hiddenLabels=Object.keys(f.points);figures.push(f);
  }
  // 6: source quadrilateral and O inside; the image is left for the student.
  {
    const f=base("u4-06","الرباعي ABCD والنقطة O","أنشئ نظير كل رأس بالنسبة إلى O.",
      P({A:[-2.7,0.6], B:[-1.5,0.8], C:[1.8,0], D:[-0.9,-0.6], O:[-1,0.4]}),
      [{kind:"polygon",points:["A","B","C","D"],color:"blue"}]);
    f.labelOffsets={O:[-14,18]};figures.push(f);
  }
  // 7: printed numerals 1, 3 and 5 below the axis d, with O on d.
  {
    const f=base("u4-07","الأرقام 1 و3 و5", "أنشئ نظير كل رقم بالنسبة إلى O ثم بالنسبة إلى d.",
      P({O:[0,0],L:[-5,0],R:[5,0], a:[-4,-2],b:[-3,-1],c:[-3,-5],
         e:[-1,-1],f:[1,-1],g:[1,-3],h:[-1,-3],i:[1,-5],j:[-1,-5],
         k:[3,-1],l:[5,-1],m:[3,-3],n:[5,-3],o:[5,-5],p:[3,-5]}),
      [{kind:"segment",a:"L",b:"R",color:"red"},{kind:"segment",a:"a",b:"b",color:"blue"},{kind:"segment",a:"b",b:"c",color:"blue"},
       {kind:"segment",a:"e",b:"f",color:"blue"},{kind:"segment",a:"f",b:"i",color:"blue"},{kind:"segment",a:"h",b:"g",color:"blue"},{kind:"segment",a:"j",b:"i",color:"blue"},
       {kind:"segment",a:"k",b:"l",color:"blue"},{kind:"segment",a:"k",b:"m",color:"blue"},{kind:"segment",a:"m",b:"n",color:"blue"},{kind:"segment",a:"n",b:"o",color:"blue"},{kind:"segment",a:"o",b:"p",color:"blue"},
       {kind:"label",at:"R",text:"d",dy:-8}]);
    f.hiddenLabels=Object.keys(f.points).filter(k=>k!=="O");f.grid=true;figures.push(f);
  }

  // 8 and 9: original figures, before either reflection is constructed.
  {
    const f = base("u4-08", "الشكل F ومحوران متعامدان", "المستقيمان d وd′ متعامدان في O؛ أنشئ الصور بالتتابع.",
      P({ O: [0, 0], A: [-3, 2], B: [-1, 4], C: [0, 2], D: [-2, 0], L: [-5, 0], R: [5, 0], U: [0, 5], V: [0, -4] }),
      [{kind: "polygon", points: ["A", "B", "C", "D"], color: "blue"},
       {kind: "segment", a: "L", b: "R", color: "red"}, {kind: "segment", a: "U", b: "V", color: "red"},
       {kind: "label", at: "R", text: "d", dx: 12}, {kind: "label", at: "U", text: "d′", dx: 12},
       {kind: "label", at: "A", text: "F", dx: -12, dy: -12}]);
    f.hiddenLabels = ["A", "B", "C", "D", "L", "R", "U", "V"]; f.grid = true; figures.push(f);
  }
  {
    const f = base("u4-09", "المثلث F والمستقيم d", "النقطة O على d؛ أنشئ نظير F حول d ثم نظير الصورة حول O.",
      P({ O: [-3, 0], A: [-2.8, 2.4], B: [2.3, 1.7], C: [0, 0], L: [-4, 0], R: [4, 0] }),
      [{kind: "polygon", points: ["A", "B", "C"]}, {kind: "segment", a: "L", b: "R", color: "red"},
       {kind: "label", at: "R", text: "d", dy: -8}, {kind: "label", at: "B", text: "F", dx: -36, dy: 10}]);
    f.hiddenLabels = ["A", "B", "C", "L", "R"]; figures.push(f);
  }

  // 10: illustrative triangles accurately represent all six lengths (the source has no diagram).
  {
    const A=pt(0,0), B=pt(4,0), C=pt(0,3), D=pt(7,0), E=pt(11.3,0);
    const fx=(2.7**2+4.3**2-5**2)/(2*4.3), F=pt(7+fx,Math.sqrt(2.7**2-fx**2));
    const ab=midpoint(A,B), ac=midpoint(A,C), bc=midpoint(B,C), de=midpoint(D,E), df=midpoint(D,F), ef=midpoint(E,F);
    const f=base("u4-10", "مثلثان بأطوال مختلفة", "رسم توضيحي للأطوال المعطاة في السؤال؛ قارن الأضلاع المتناظرة.",
      {A,B,C,D,E,F,ab,ac,bc,de,df,ef},
      [{kind:"polygon",points:["A","B","C"],color:"red"},{kind:"polygon",points:["D","E","F"],color:"blue"},
       {kind:"label",at:"ab",text:"4 cm",dy:20},{kind:"label",at:"ac",text:"3 cm",dx:-30},{kind:"label",at:"bc",text:"5 cm",dx:18,dy:-10},
       {kind:"label",at:"de",text:"4.3 cm",dy:20},{kind:"label",at:"df",text:"2.7 cm",dx:-32},{kind:"label",at:"ef",text:"5 cm",dx:18,dy:-10}]);
    f.hiddenLabels=["ab","ac","bc","de","df","ef"];f.labelOffsets={C:[-14,-12]};figures.push(f);
  }

  // 11: measured point pairs B/D and E/G; other points have no drawn partner.
  figures.push(base("u4-11", "النقاط المرسومة حول O", "عيّن الأزواج باستعمال الاستقامة والقياس.",
    P({ O: [0,0], A: [-2.5,2.1], B: [-2.1,0], C: [0.65,-1.45], D: [2.1,0], E: [1.3,1.5], F: [0,2.6], G: [-1.3,-1.5] }), []));
  // 12: AB, CD and EF are symmetric pairs; G has no named counterpart.
  {
    const f=base("u4-12", "النقاط حول O", "استعمل العلامات والاستقامة لتعيين الأزواج المتناظرة.",
    P({ O:[0,0], A:[0,2], B:[0,-2], C:[-1.5,0.8], D:[1.5,-0.8], E:[1.4,1.5], F:[-1.4,-1.5], G:[1.8,0] }),
    [{kind:"segment",a:"A",b:"B"},{kind:"segment",a:"C",b:"D"},{kind:"segment",a:"E",b:"F"},{kind:"segment",a:"O",b:"G"},
     {kind:"tick",a:"A",b:"O"},{kind:"tick",a:"O",b:"B"},{kind:"tick",a:"E",b:"O"},{kind:"tick",a:"O",b:"F"},
     {kind:"tick",a:"C",b:"O",count:2},{kind:"tick",a:"O",b:"D",count:2},{kind:"tick",a:"O",b:"G",count:2}]);
    f.labelOffsets={C:[-16,-10], F:[-16,16], O:[-32,0]};figures.push(f);
  }

  // 13: an arbitrary triangle, without lengths or a constructed image.
  {
    const f=base("u4-13", "مثلث ABC", "مثال لرسم مثلث ABC قبل إنشاء الصور المطلوبة حول رؤوسه.",
      P({A:[0,2], B:[-2,0], C:[2.5,0]}),
      [{kind:"polygon",points:["A","B","C"],color:"blue"}]);
    f.labelOffsets={B:[-16,-8]};figures.push(f);
  }

  // 14: printed trapezium, without pre-drawing the requested images.
  {
    const D=pt(0,0), C=pt(5,0), A=pt(1.25,2.5*Math.sqrt(3)/2), B=pt(3.25,2.5*Math.sqrt(3)/2);
    const ab=midpoint(A,B), ad=midpoint(A,D), cd=midpoint(C,D);
    const f=base("u4-14", "شبه المنحرف ABCD", "القاعدتان AB وCD متوازيتان؛ انقل القياسات المعطاة قبل إنشاء النظائر.",
      {A,B,C,D,ab,ad,cd},
      [{kind:"polygon",points:["A","B","C","D"]}, {kind:"arc",center:"D",radius:0.55,from:"C",to:"A"},
       {kind:"label",at:"ab",text:"2 cm",dy:-12},{kind:"label",at:"ad",text:"2.5 cm",dx:-32},
       {kind:"label",at:"cd",text:"5 cm",dy:20},{kind:"label",at:"D",text:"60°",dx:25,dy:-12}]);
    f.hiddenLabels=["ab","ad","cd"];figures.push(f);
  }

  // 15: isosceles ADB and right-angled DCB, with O outside the figure.
  figures.push(base("u4-15", "مثلث متساوي الساقين وآخر قائم", "\\(AB=AD\\) والزاوية \\(DCB\\) قائمة؛ أنشئ النظير حول \\(O\\).",
    P({D:[0,0],C:[3,0],B:[3,1.5],A:[0.75,2.25],O:[4.1,1]}),
    [{kind:"polygon",points:["A","B","C","D"],color:"blue"},{kind:"segment",a:"B",b:"D"},
     {kind:"tick",a:"A",b:"B",count:2},{kind:"tick",a:"A",b:"D",count:2},{kind:"right",a:"D",vertex:"C",b:"B"}]));

  // 18: two triangles DAC and ACB, with semicircles on CD and AB.
  {
    const D=pt(-3,0), C=pt(1,0), A=pt(1.65,0.85), B=pt(3.1,-0.4), O=pt(-0.2,1.3);
    const M=midpoint(D,C), N=midpoint(A,B);
    const f=base("u4-18", "مثلثان ونصفا دائرتين", "نصفا الدائرتين قطراهما AB وCD؛ أنشئ نظير الشكل كاملًا بالنسبة إلى O.",
      {A,B,C,D,O,M,N},
      [{kind:"polygon",points:["D","A","C"],color:"blue"}, {kind:"polygon",points:["A","B","C"],color:"blue"},
       {kind:"arc",center:"M",radius:2,from:"D",to:"C",color:"blue"},
       {kind:"arc",center:"N",radius:Math.hypot(A.x-B.x,A.y-B.y)/2,from:"B",to:"A",color:"blue"}]);
    f.hiddenLabels=["M","N"]; f.labelOffsets={B:[16,12],C:[-10,16]}; figures.push(f);
  }

  // 19: rectangle ABCD, semicircle on CD centred O, DC = DE = 3 cm, BC = 2 cm.
  {
    const O = pt(1.5, 0);
    const A = pt(0, 2), B = pt(3, 2), C = pt(3, 0), D = pt(0, 0), E = pt(-3, 0);
    figures.push(base("u4-19", "مستطيل ونصف دائرة", "\\(ABCD\\) مستطيل، \\(BC=2\\,\\text{cm}\\) و\\(DC=DE=3\\,\\text{cm}\\)؛ نصف الدائرة قطره \\(CD\\) ومركزه \\(O\\).",
      { O, A, B, C, D, E },
      [
        { kind: "polygon", points: ["A", "B", "C", "D"], color: "red" },
        { kind: "segment", a: "D", b: "E", color: "red" },
        { kind: "segment", a: "E", b: "A", color: "red" },
        { kind: "arc", center: "O", radius: 1.5, from: "C", to: "D", color: "blue" },
        { kind: "right", a: "A", vertex: "D", b: "E" },
        { kind: "tick", a: "D", b: "O", count: 2 }, { kind: "tick", a: "O", b: "C", count: 2 },
      ]));
  }

  // 20: three marked points on corresponding sides of two symmetric triangles.
  {
    const O=pt(0,0), U=pt(-3,2), V=pt(-4,-2), W=pt(-0.5,3.5);
    const Up=reflectPoint(U,O), Vp=reflectPoint(V,O), Wp=reflectPoint(W,O);
    const A=pt(-1.5,2.9), B=pt(-1.9,1.3), C=pt(-3.6,-0.4);
    const f=base("u4-20","مثلثان متناظران", "النقاط A وB وC تقع على أضلاع المثلث الأزرق؛ أنشئ نظائرها بالفرجار فقط.",
      {O,U,V,W,Up,Vp,Wp,A,B,C}, [{kind:"polygon",points:["U","V","W"],color:"blue"},{kind:"polygon",points:["Up","Vp","Wp"],color:"red"}]);
    f.hiddenLabels=["U","V","W","Up","Vp","Wp"];f.labelOffsets={B:[16,12],C:[-16,10]};figures.push(f);
  }

  // 21: source marks BD = DO, OA = OC, and perpendicular diagonals.
  {
    const O=pt(0,0), A=pt(0,2), B=pt(-3,0), C=pt(0,-2), D=pt(-1.5,0);
    const Bp=reflectPoint(B,O), Dp=reflectPoint(D,O);
    const f=base("u4-21", "المضلع AB′D′CBD", "\\(OA=2\\,\\text{cm}\\) و\\(OD=1.5\\,\\text{cm}\\)؛ العلامتان على \\(BD\\) و\\(DO\\) تدلان على تساويهما.",
      {O,A,B,C,D,Bp,Dp},
      [{kind:"segment",a:"A",b:"Bp",color:"red"},{kind:"segment",a:"Dp",b:"C",color:"blue"},
       {kind:"segment",a:"C",b:"B",color:"red"},{kind:"segment",a:"D",b:"A",color:"blue"},
       {kind:"segment",a:"A",b:"C",color:"red"},{kind:"segment",a:"B",b:"Bp",color:"red"},
       {kind:"tick",a:"B",b:"D",count:2},{kind:"tick",a:"D",b:"O",count:2},
       {kind:"tick",a:"A",b:"O"},{kind:"tick",a:"O",b:"C"},
       {kind:"right",a:"A",vertex:"O",b:"Bp"}]);
    f.labelOffsets={O:[-16,-10]};figures.push(f);
  }
  // 22: both triangle correspondences share D; E,D,H are collinear.
  {
    // Construct triangle ABC exactly from A = 65°, B = 40°; rotate for source orientation.
    const rad = Math.PI / 180, angle = -57 * rad, ca = Math.cos(angle), sa = Math.sin(angle);
    const turn = (x: number, y: number) => pt(ca*x-sa*y, sa*x+ca*y);
    const A=turn(0,0), B=turn(3,0), side=3*Math.sin(40*rad)/Math.sin(75*rad);
    const C=turn(side*Math.cos(65*rad), -side*Math.sin(65*rad)), D=turn(2.1,1.5);
    const I=midpoint(A,D), O=midpoint(B,D);
    const E=reflectPoint(B,I), F=reflectPoint(C,I), G=reflectPoint(C,O), H=reflectPoint(A,O);
    const f=base("u4-22", "المثلثات ومركزا التناظر", "الزوايا المعطاة: \\(A=65^\\circ\\)، و\\(B=40^\\circ\\)، و\\(FDG=75^\\circ\\).",
      {A,B,C,D,E,F,G,H,I,O},
      [{kind:"polygon",points:["A","B","C"],color:"blue"}, {kind:"polygon",points:["D","E","F"],color:"red"},
       {kind:"polygon",points:["D","G","H"]},
       {kind:"arc",center:"A",radius:0.28,from:"B",to:"C",color:"red"},
       {kind:"arc",center:"B",radius:0.35,from:"C",to:"A",color:"red"},
       {kind:"arc",center:"D",radius:0.35,from:"F",to:"G",color:"red"},
       {kind:"label",at:"A",text:"65°",dx:0,dy:36},
       {kind:"label",at:"B",text:"40°",dx:-36,dy:-24}, {kind:"label",at:"D",text:"75°",dx:34,dy:-10}]);
    f.labelOffsets={C:[-18,12]}; figures.push(f);
  }

  // 23: original quadrilateral and oblique line d through O, before construction.
  {
    const f=base("u4-23", "الشكل F والمستقيم d", "ارسم النظيرين المطلوبين بالنسبة إلى d ثم O.",
      P({O:[3,0], A:[-3,1], B:[-1.4,2], C:[1.2,1.4], D:[-2,-0.6], L:[2,-2.5], R:[4,2.5]}),
      [{kind:"polygon",points:["A","B","C","D"]},{kind:"segment",a:"L",b:"R",color:"blue"},
       {kind:"right",a:"B",vertex:"A",b:"D"},{kind:"right",a:"A",vertex:"D",b:"C"},
       {kind:"label",at:"A",text:"F",dx:45,dy:15},{kind:"label",at:"L",text:"d",dx:-12}]);
    f.hiddenLabels=["A","B","C","D","L","R"]; figures.push(f);
  }

  // 24: each candidate is a pair of triangles; ② is a half-turn.
  {
    const pts=P({A:[-5,0],B:[-5,1],C:[-3,0],O2:[-3.5,0.75],D:[-2,1.5],E:[-2,0.5],F:[-4,1.5],
                 G:[1,0],H:[1,1],I:[3,0],O1:[2.5,0.75],J:[2,1.5],K:[2,2.5],L:[4,1.5]});
    const f=base("u4-24","زوجا المثلثات", "في أي حالة تتناظر المثلثات بالنسبة إلى O؟",pts,
      [{kind:"polygon",points:["A","B","C"],color:"blue"},{kind:"polygon",points:["D","E","F"],color:"blue"},
       {kind:"segment",a:"A",b:"D",dash:true},{kind:"segment",a:"B",b:"E",dash:true},{kind:"segment",a:"C",b:"F",dash:true},
       {kind:"tick",a:"A",b:"O2"},{kind:"tick",a:"O2",b:"D"},
       {kind:"tick",a:"C",b:"O2",count:2},{kind:"tick",a:"O2",b:"F",count:2},
       {kind:"right",a:"B",vertex:"A",b:"C"},{kind:"right",a:"F",vertex:"D",b:"E"},
       {kind:"polygon",points:["G","H","I"],color:"blue"},{kind:"polygon",points:["J","K","L"],color:"blue"},
       {kind:"segment",a:"G",b:"L",dash:true},{kind:"segment",a:"I",b:"J",dash:true},
       {kind:"tick",a:"G",b:"O1"},{kind:"tick",a:"O1",b:"L"},
       {kind:"tick",a:"I",b:"O1",count:2},{kind:"tick",a:"O1",b:"J",count:2},
       {kind:"right",a:"H",vertex:"G",b:"I"},{kind:"right",a:"K",vertex:"J",b:"L"},
       {kind:"dot",at:"O1",color:"red"},{kind:"dot",at:"O2",color:"red"},
       {kind:"label",at:"O1",text:"O",dx:5,dy:-23},{kind:"label",at:"O2",text:"O",dx:5,dy:-25},
       {kind:"label",at:"A",text:"2",dy:25},{kind:"label",at:"G",text:"1",dy:25}]);
    f.hiddenLabels=["A","B","C","D","E","F","G","H","I","J","K","L","O1","O2"];figures.push(f);
  }

  return figures;
}

export const UNIT_FOUR_CUSTOM_FIGURE_IDS = ["u4-01", "u4-02", "u4-03", "u4-04", "u4-16", "u4-17"] as const;
export const UNIT_FOUR_FIGURE_IDS = [...UNIT_FOUR_CUSTOM_FIGURE_IDS, ...unitFourFigures().map(figure => figure.id)].sort();
