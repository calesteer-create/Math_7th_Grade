import { pt, reflectPoint, midpoint, type Pt } from "./geometry-core";
export type GeometryModel = { points: Record<string, Pt>; edges: string[]; ticks?: [string, number][]; circles?: { center: Pt; radius: number }[]; right?: [string,string,string][]; angles?: [string,string,string][]; labels?: {at: Pt; text:string}[]; grid?: boolean };
const P = (coords: Record<string, [number,number]>) => Object.fromEntries(Object.entries(coords).map(([k,v])=>[k,pt(...v)]));
const model = (coords: Record<string,[number,number]>, edges: string[], extra: Partial<GeometryModel> = {}): GeometryModel => ({points:P(coords),edges,...extra});
/** Exact source constraints; coordinates are illustration models, never additional givens. */
export function unitThreeFigures(n: number): GeometryModel[] {
  switch(n) {
    case 1:return [model({A:[8,5],C:[0,1],B:[3.5,.5],D:[4.5,5.5]},['AC','BD'],{ticks:[['AO',2],['CO',2],['BO',1],['DO',1]],...{points:P({A:[8,5],C:[0,1],B:[3.5,.5],D:[4.5,5.5],O:[4,3]})}})];
    case 2:return [
      model({A:[-1.5,0],B:[1.5,0],C:[-1.2,-1.6],D:[1.2,1.6]},['AB','CD'],{labels:[{at:pt(-.8,.3),text:'1.5 cm'},{at:pt(.8,-.3),text:'1.5 cm'},{at:pt(-.85,-1),text:'2 cm'},{at:pt(.85,1),text:'2 cm'}]}),
      model({A:[-2,-2],B:[1,1],C:[-1,1],D:[2,-2],O:[0,0]},['AB','CD'],{ticks:[['AO',2],['BO',1],['CO',1],['DO',2]]}),
      model({A:[-4,-1],B:[4,1],C:[-2,1],D:[2,-1],O:[0,0]},['AB','CD'],{ticks:[['AO',2],['BO',2],['CO',1],['DO',1]]})];
    case 3:return [model({A:[4,3],B:[6,0],C:[0,0]},['AB','BC','CA'])];
    case 4:return [model({D:[0,3],B:[9,3],C:[9,0],H:[0,0],T:[3,3],J:[6,0]},['DB','BC','CH','HD','HT','JB'],{ticks:[['DT',2],['JC',2]]})];
    case 6:return [model({A:[0,4],B:[10,4],C:[10,0],D:[0,0],H:[3.2,4]},['AB','BC','CD','DA','DH'],{right:[['D','A','B'],['A','B','C']],angles:[['A','H','D'],['H','D','C']]})];
    case 7:return [model({A:[0,3],C:[0,-3],B:[10,0]},['AB','BC','CA'],{ticks:[['AB',2],['BC',2]]})];
    case 11:{const a=pt(1.5,Math.sqrt(25-2.25)),c=pt(-3,4),o=pt(0,0);return [{points:{A:a,B:reflectPoint(a,o),C:c,D:reflectPoint(c,o),G:o},edges:['AB','CD'],circles:[{center:o,radius:5}]}];}
    case 15:return [model({A:[3,4],B:[10,4],C:[7,0],D:[0,0],E:[6,2.4],F:[4,1.6]},['AB','BC','CD','DA','DB','AE','EC','CF','FA'],{ticks:[['BE',1],['DF',1]]})];
    case 16:return [model({A:[0,0],B:[6,0],C:[9,3],D:[3,3],F:[1.5,4.5],E:[7.5,-1.5]},['AB','BC','CD','DA','FE','AE','EC','CF','FA'])];
    case 18:return [model({B:[2,0],D:[-2,0],A:[0,Math.sqrt(12)],C:[0,-Math.sqrt(12)]},['AC','BD'],{circles:[{center:pt(2,0),radius:4},{center:pt(-2,0),radius:4}],labels:[{at:pt(5,3),text:'(L)'},{at:pt(-5,3),text:'(L′)'}]})];
    case 19:return [model({A:[8,4],B:[8,0],C:[0,0],D:[0,4],E:[0,6],F:[8,-2],M:[4,2]},['AB','BC','CD','DA','DE','BF','AC','EF'],{ticks:[['DE',1],['BF',1]]})];
    case 20:return [model({A:[0,2],B:[2,2],C:[6,2],D:[8,2],E:[2,0],F:[4,0],G:[8,0],H:[10,0]},[],{grid:true})];
    case 21:{const x=2.2,y=Math.sqrt(25-x*x);return [model({M:[0,0],P:[0,5],Q:[0,-5],E:[5,0],F:[-5,0],G:[x,0],H:[-x,0],A:[x,y],B:[x,-y],C:[-x,-y],D:[-x,y]},['EF','PQ','PE','EQ','QF','FP','AB','BC','CD','DA'],{circles:[{center:pt(0,0),radius:5}],right:[['P','M','E']]})];}
    default:return [];
  }
}
export const GRID_POINTS = P({A:[0,2],B:[2,2],C:[6,2],D:[8,2],E:[2,0],F:[4,0],G:[8,0],H:[10,0]});
export function sameMidpoint(a:Pt,b:Pt,c:Pt,d:Pt){const m=midpoint(a,b),n=midpoint(c,d);return Math.hypot(m.x-n.x,m.y-n.y)<1e-8;}
