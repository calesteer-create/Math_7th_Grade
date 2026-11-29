import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import bank from "../src/content/unit-exercises/unit-3.json";
import frozen from "./fixtures/unit-three-legacy-sha256.json";
import { validateUnitExercises, gradeUnitExercise } from "../src/lib/unit-exercises";
import { gradeGeometryText, type GeometryExercise } from "../src/lib/unit-three-exercises";
import { unitThreeFigures, GRID_POINTS, sameMidpoint } from "../src/lib/unit-three-figures";
import { pt, dist, areParallel, arePerpendicular, reflectPoint, midpoint, dot, vec, type Pt } from "../src/lib/geometry-core";
const data=validateUnitExercises(bank),exercises=data.exercises as GeometryExercise[];
const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);

test("21 source questions remain in order, with all 69 response areas and exact branch counts",()=>{
 assert.deepEqual(exercises.map(e=>e.number),Array.from({length:21},(_,i)=>i+1));
 assert.deepEqual(exercises.map(e=>e.fields.length),[6,3,2,2,4,4,5,3,5,4,3,3,2,4,1,1,6,1,1,3,6]);
 assert.equal(exercises.flatMap(e=>e.fields).length,69);
 assert.equal(exercises.flatMap(e=>e.fields).filter(f=>f.type==='construction').length,15);
 for(const e of exercises){assert.match(e.source,/رقم الصفحة غير ظاهر/);for(const f of e.fields)assert.ok(f.review.length>=2);}
});
test("Strict unit-3 validation rejects lost branches, invalid identities and automatic proof answers",()=>{
 for(const mutate of [(x:typeof bank)=>{x.exercises.pop();},(x:typeof bank)=>{x.exercises[1].fields.pop();},(x:typeof bank)=>{x.exercises[0].number=7;},(x:typeof bank)=>{Object.assign(x.exercises[1].expected,{p1:'نعم'});}]){
  const copy=structuredClone(bank);mutate(copy);assert.throws(()=>validateUnitExercises(copy));
 }
 const legacy={...structuredClone(bank),unitId:2};assert.throws(()=>validateUnitExercises(legacy));
});
test("Short answers are exact and proofs/constructions never report automatic correctness",()=>{
 for(const e of exercises)for(const f of e.fields){
  if(f.type==='text'){
   for(const a of f.accepted??[])assert.equal(gradeGeometryText(f,a),true);
   assert.equal(gradeGeometryText(f,'إجابة غير صحيحة'),false);
  }else assert.equal(gradeGeometryText(f,'برهان طويل لكنه غير مثبت'),null);
 }
 assert.equal(gradeGeometryText(exercises[0].fields[5],'c'),false);
 assert.equal(gradeGeometryText(exercises[0].fields[5],'a,b,c'),true);
 assert.throws(()=>gradeUnitExercise(data.exercises[1],{}));
});
test("Frozen lessons, banks, notebook, styles, references and previous unit interfaces are byte-identical",()=>{
 for(const [path,sha] of Object.entries(frozen))assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),sha,path);
});
test("Source figures have exact midpoint, length, perpendicular and incidence constraints",()=>{
 const p=unitThreeFigures(1)[0].points;assert.ok(sameMidpoint(p.A,p.C,p.B,p.D));assert.ok(!arePerpendicular(p.A,p.C,p.B,p.D));assert.notEqual(dist(p.A,p.C),dist(p.B,p.D));
 const cases=unitThreeFigures(2);assert.ok(sameMidpoint(cases[0].points.A,cases[0].points.B,cases[0].points.C,cases[0].points.D));
 close(dist(cases[0].points.C,pt(0,0)),2);close(dist(cases[0].points.A,pt(0,0)),1.5);
 assert.ok(!sameMidpoint(cases[1].points.A,cases[1].points.B,cases[1].points.C,cases[1].points.D));
 assert.ok(sameMidpoint(cases[2].points.A,cases[2].points.B,cases[2].points.C,cases[2].points.D));
 const q=unitThreeFigures(4)[0].points;close(dist(q.D,q.T),dist(q.C,q.J));close(dist(q.T,q.H),dist(q.B,q.J));assert.ok(areParallel(q.T,q.B,q.H,q.J));
 const s=unitThreeFigures(6)[0].points;assert.ok(arePerpendicular(s.D,s.A,s.A,s.B));assert.ok(areParallel(s.A,s.B,s.D,s.C));
 for(const n of [15,16]){const q=unitThreeFigures(n)[0].points;close(dist(q.B,q.E),dist(q.D,q.F));assert.ok(sameMidpoint(q.A,q.C,q.E,q.F));assert.ok(areParallel(q.A,q.E,q.C,q.F));}
 const r=unitThreeFigures(18)[0].points;close(dist(r.B,r.A),dist(r.B,r.D));close(dist(r.D,r.C),dist(r.B,r.D));assert.ok(sameMidpoint(r.A,r.C,r.B,r.D));assert.ok(arePerpendicular(r.A,r.C,r.B,r.D));
 const t=unitThreeFigures(19)[0].points;close(dist(t.D,t.E),dist(t.B,t.F));assert.ok(sameMidpoint(t.A,t.C,t.E,t.F));close(dist(t.M,t.E),dist(t.M,t.F));
 const u=unitThreeFigures(21)[0].points;for(const k of ['A','B','C','D','P','Q','E','F'])close(dist(u[k],u.M),5);assert.ok(sameMidpoint(u.A,u.C,u.B,u.D));assert.ok(arePerpendicular(u.A,u.B,u.A,u.D));assert.ok(arePerpendicular(u.P,u.Q,u.E,u.F));
});
function combinations<T>(a:T[],n:number):T[][]{if(n===0)return [[]];return a.flatMap((v,i)=>combinations(a.slice(i+1),n-1).map(rest=>[v,...rest]));}
function square(points:Pt[]){const d=combinations(points,2).map(([a,b])=>dist(a,b)**2).sort((a,b)=>a-b);return d[0]>0&&d.slice(0,4).every(x=>Math.abs(x-d[0])<1e-8)&&d.slice(4).every(x=>Math.abs(x-2*d[0])<1e-8);}
test("Q20 independently enumerates exactly 10 parallelograms and exactly 3 A relocations",()=>{
 const pairs=combinations(Object.keys(GRID_POINTS),2),answers:string[]=[];
 for(const [i,[a,c]] of pairs.entries())for(const [b,d] of pairs.slice(i+1))if(new Set([a,b,c,d]).size===4&&GRID_POINTS[a].y!==GRID_POINTS[c].y&&sameMidpoint(GRID_POINTS[a],GRID_POINTS[c],GRID_POINTS[b],GRID_POINTS[d]))answers.push([a,b,c,d].sort().join(''));
 assert.equal(new Set(answers).size,10);
 const named=['ABFE','ABHG','CDHG','CDFE','BCGF','ADHE','ACGE','ACHF','BDGE','BDHF'];
 assert.deepEqual(new Set(named.map(a=>a.split('').sort().join(''))),new Set(answers));
 const remaining=Object.entries(GRID_POINTS).filter(([k])=>k!=='A').map(([,p])=>p),positions:Pt[]=[];
 for(let x=0;x<=10;x++)for(let y=0;y<=2;y++){
  const a=pt(x,y);if(remaining.some(p=>dist(a,p)<1e-8))continue;
  if(combinations(remaining,3).some(three=>square([...three,a])))positions.push(a);
 }
 assert.deepEqual(positions,[pt(4,2),pt(6,0),pt(10,2)]);
});
test("Q3,5,7,9,12,13,17 construction solutions obey the claimed geometry",()=>{
 const A=pt(1,3),B=pt(7,1),C=pt(0,0),O=midpoint(A,C),D=reflectPoint(B,O);
 assert.ok(areParallel(A,B,C,D));assert.ok(sameMidpoint(A,C,B,D));
 const H=reflectPoint(B,O);assert.ok(areParallel(A,B,C,H));
 const center=pt(0,0),a=pt(-3,1),c=pt(-3,-1),ap=reflectPoint(a,center),cp=reflectPoint(c,center);
 assert.ok(sameMidpoint(a,ap,c,cp));close(dist(a,ap),dist(c,cp));
 const a9=pt(-2.5,0),b9=pt(2.5,0),c9=pt(-1.25,2.5*Math.sqrt(3)/2),d9=reflectPoint(c9,center);
 close(dist(a9,b9),5);close(dist(c9,d9),5);close(dot(vec(center,a9),vec(center,c9))/(2.5**2),.5);assert.ok(arePerpendicular(a9,c9,c9,b9));
 const a12=pt(-4,2),b12=pt(4,2),h12=pt(0,4);close(dist(a12,center),dist(b12,center));assert.ok(sameMidpoint(a12,b12,center,h12));assert.ok(arePerpendicular(a12,b12,center,h12));
 for(const a13 of [pt(0,Math.sqrt(3)),pt(0,1)]){const b=pt(-1,0),d=pt(1,0),c=pt(a13.x,-a13.y);close(dist(a13,b),dist(b,c));close(dist(c,d),dist(d,a13));if(a13.y===1)assert.ok(arePerpendicular(b,a13,a13,d));}
 const m=pt(0,5*Math.sqrt(3)/2),b=pt(-2.5,0),c17=pt(2.5,0),a17=reflectPoint(c17,m),d17=reflectPoint(b,m),mp=pt(m.x,-m.y),g=reflectPoint(b,c17),h=reflectPoint(m,c17);
 close(dist(m,b),5);close(dist(m,c17),5);close(dist(a17,c17),dist(b,d17));assert.ok(sameMidpoint(a17,c17,b,d17));
 for(const [first,second] of [[m,b],[b,mp],[mp,c17],[c17,m]])close(dist(first,second),5);
 assert.ok(sameMidpoint(m,h,b,g));close(dist(m,h),dist(b,g));
});
