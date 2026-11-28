import assert from 'node:assert/strict';
import test from 'node:test';
import { bisectTrial, properties, QUAD_FIGURES, specialTrial, type Quad } from '../src/lib/quadrilateral-classification';
import { lessonPackage } from '../src/lib/curriculum';
import { gradePractice } from '../src/lib/practice-grading';

// Independent scalar calculations: no calls to the renderer or geometry-core.
const close = (a: number, b: number) => Math.abs(a-b) < 1e-8;
function measure(q: Quad) {
  const [a,b,c,d] = q;
  const sides = q.map((v,i) => [q[(i+1)%4].x-v.x,q[(i+1)%4].y-v.y] as const);
  const crosses = sides.map(([x,y],i) => x*sides[(i+1)%4][1]-y*sides[(i+1)%4][0]);
  const squared = sides.map(([x,y]) => x*x+y*y);
  const onePair = close(sides[0][0]*sides[2][1],sides[0][1]*sides[2][0]);
  const otherPair = close(sides[1][0]*sides[3][1],sides[1][1]*sides[3][0]);
  const mid = close(a.x+c.x,b.x+d.x) && close(a.y+c.y,b.y+d.y);
  const right = close(sides[0][0]*sides[3][0]+sides[0][1]*sides[3][1],0);
  const allEqual = squared.every(s => close(s,squared[0]));
  const diagonal1 = (a.x-c.x)**2+(a.y-c.y)**2;
  const diagonal2 = (b.x-d.x)**2+(b.y-d.y)**2;
  const perpendicular = close((a.x-c.x)*(b.x-d.x)+(a.y-c.y)*(b.y-d.y),0);
  assert.ok(crosses.every(v=>v>0) || crosses.every(v=>v<0), 'vertices form a strictly convex cyclic order');
  return { onePair, otherPair, mid, right, allEqual, diagonal1, diagonal2, perpendicular, equalPair: close(squared[0],squared[2]) };
}
const expected = {
  quadCenters: [true,false,false], quadParallel: [true,false,false], quadOnePair: [true,false,false],
  quadTrapezoid: [false,false,false], quadRectangle: [true,true,false], quadRhombus: [true,false,true],
  quadSquare: [true,true,true], quadKite: [false,false,false],
};
for (const [name, figure] of Object.entries(QUAD_FIGURES)) test(`exact coordinates and ${figure.marks} marks: ${name}`, () => {
  const r = measure(figure.quad);
  const [parallelogram,rectangle,rhombus] = expected[name as keyof typeof expected];
  assert.equal(r.onePair && r.otherPair, parallelogram);
  assert.equal(r.mid, parallelogram);
  assert.equal(r.right && parallelogram, rectangle);
  assert.equal(r.allEqual, rhombus);
  if (figure.marks === 'pair') assert.ok(r.onePair && r.equalPair);
  if (figure.marks === 'parallel') assert.ok(r.onePair);
  if (figure.marks === 'corner') assert.ok(r.right);
  if (figure.marks === 'midpoints') assert.ok(r.mid);
  if (figure.marks === 'perpendicular') assert.ok(r.perpendicular);
  const specified: Record<string, number[]> = {quadCenters:[25,9], quadRhombus:[36,16], quadSquare:[16,16]};
  if (specified[name]) assert.ok(specified[name].every((value,i)=>close(value,[r.diagonal1,r.diagonal2][i])));
  if (name === 'quadTrapezoid') assert.ok(close(r.diagonal1,r.diagonal2) && !r.otherPair && !r.equalPair);
});

test('bisect lab: for all offsets, AC is bisected and BD is bisected only at zero', () => {
  for (let offset=0; offset<=4; offset++) {
    const quad=bisectTrial(offset), r=measure(quad), p=properties(quad);
    assert.equal(r.mid,offset===0);
    assert.equal(p.parallelogram,r.mid);
    assert.ok(p.intersection && close(p.intersection.x,0) && close(p.intersection.y,0));
  }
});

test('classification lab: all 80 states agree with independent side/angle criteria', () => {
  const seen = new Set<string>();
  for (let p=2;p<=5;p++) for (let q=2;q<=5;q++) for (let slant=0;slant<=4;slant++) {
    const quad=specialTrial(p,q,slant), r=measure(quad), x=properties(quad);
    assert.ok(r.mid && r.onePair && r.otherPair);
    assert.equal(x.rectangle,r.right);
    assert.equal(x.rhombus,r.allEqual);
    assert.equal(x.square,r.right && r.allEqual);
    seen.add(`${x.rectangle}/${x.rhombus}`);
  }
  assert.equal(seen.size,4);
});

for (const [id, sourcePage] of [[12,55],[13,59]]) test(`lesson ${id}: publication, independent sheets, and five graded tasks`, () => {
  const bundle=lessonPackage(id)!;
  assert.equal(bundle.entry.sourcePage,sourcePage);
  assert.equal(bundle.content.sourcePage,sourcePage);
  assert.equal(bundle.content.notebook.length,2);
  assert.equal(bundle.assessment.questions.length,6);
  assert.equal(bundle.practice?.exercises.length,5);
  for (const exercise of bundle.practice!.exercises) {
    assert.ok(gradePractice(exercise,exercise.expected).correct);
    const field=exercise.view.fields[0];
    const wrong=field.choices?.find(choice=>choice!==exercise.expected.answer) ?? '1';
    assert.equal(gradePractice(exercise,{answer:wrong}).correct,false);
  }
});
