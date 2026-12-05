import { test, expect } from "@playwright/test";
import bank from "../../src/content/unit-exercises/unit-3.json";
const BASE="/Math_7th_Grade";
test("Unit 3 entry, original order, 21 green questions, 69 black parts and all figures",async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(BASE+'/units/3/');await page.getByRole('link',{name:/تمرينات الوحدة/}).click();
 await expect(page).toHaveURL(/units\/3\/exercises\//);
 await expect(page.locator('[data-unit-exercise]')).toHaveCount(21);
 await expect(page.locator('[data-unit-exercise-tab]')).toHaveCount(21);
 await expect(page.locator('[data-unit-part]')).toHaveCount(69);
 await expect(page.locator('[data-geometry-figure]')).toHaveCount(13);
 await expect(page.locator('[data-geometry-workspace]')).toHaveCount(15);
 expect(await page.locator('[data-main-question]').evaluateAll(all=>all.every(e=>getComputedStyle(e).color==='rgb(4, 120, 87)'))).toBeTruthy();
 expect(await page.locator('[data-sub-question]').evaluateAll(all=>all.every(e=>getComputedStyle(e).color==='rgb(0, 0, 0)'))).toBeTruthy();
 expect(await page.locator('[data-unit-exercise]').evaluateAll(all=>all.map(e=>e.getAttribute('data-unit-exercise')))).toEqual(bank.exercises.map(e=>e.key));
 await expect(page.locator('.katex-error')).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 expect(errors).toEqual([]);
});
test("Every part gates its detailed solution behind an attempt, with honest grading and no persistence",async({page})=>{
 test.setTimeout(180000);
 await page.goto(BASE+'/units/3/exercises/');
 const before=await page.evaluate(()=>JSON.stringify({...localStorage}));
 for(const e of bank.exercises){
  await page.locator(`[data-unit-exercise-tab="${e.key}"]`).click();
  const panel=page.locator(`[data-unit-exercise-panel="${e.key}"]`);
  await expect(panel).toBeVisible();
  for(const f of e.fields){
   const part=panel.locator(`[data-unit-part="${e.key}-${f.key}"]`);
   const reveal=part.getByRole('button',{name:'الحل ومعايير المراجعة',exact:true});
   await expect(reveal).toBeDisabled();
   await part.getByRole('textbox').fill(f.type==='text'?('accepted' in f?f.accepted[0]:''):'المعطيات ثم الخاصية ثم الاستنتاج مع التعليل.');
   await part.getByRole('button',{name:f.type==='text'?'تحقّق من إجابتي':'سجّل محاولتي للمراجعة',exact:true}).click();
   await expect(part.locator('[data-geometry-feedback]')).toHaveAttribute('data-geometry-feedback',f.type==='text'?'correct':'review');
   await reveal.click();await expect(part.locator('[data-unit-solution]')).toBeVisible();
   await expect(part.locator('[data-unit-solution] li')).toHaveCount(f.review.length);
  }
 }
 expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toEqual(before);
 await page.reload();await expect(page.locator('[data-unit-solution]')).toHaveCount(0);
});
test("Wrong short answer and editing never masquerade as a correct response",async({page})=>{
 await page.goto(BASE+'/units/3/exercises/');await page.locator('[data-unit-exercise-tab="u3-01"]').click();
 const part=page.locator('[data-unit-part="u3-01-p6"]');
 await part.getByRole('textbox').fill('c');await part.getByRole('button',{name:'تحقّق من إجابتي'}).click();
 await expect(part.locator('[data-geometry-feedback]')).toHaveAttribute('data-geometry-feedback','wrong');
 await part.getByRole('textbox').fill('a,b,c');await expect(part.getByRole('button',{name:'الحل ومعايير المراجعة'})).toBeDisabled();
 await part.getByRole('button',{name:'تحقّق من إجابتي'}).click();await expect(part.locator('[data-geometry-feedback]')).toHaveAttribute('data-geometry-feedback','correct');
});
test("Construction workspace is keyboard-accessible, supports circles, undo and retains honest review",async({page})=>{
 await page.goto(BASE+'/units/3/exercises/');await page.locator('[data-unit-exercise-tab="u3-03"]').click();
 const part=page.locator('[data-unit-part="u3-03-p1"]');const board=part.locator('[data-geometry-workspace]');
 const add=board.getByRole('button',{name:'إضافة نقطة الأداة بلوحة المفاتيح'});
 await board.getByLabel('x u3-03-p1',{exact:true}).fill('2');await board.getByLabel('y u3-03-p1',{exact:true}).fill('3');await add.click();
 await board.getByLabel('x u3-03-p1',{exact:true}).fill('12');await add.click();
 await expect(board.locator('svg line[stroke="#111"]')).toHaveCount(1);
 await part.getByRole('button',{name:'سجّل محاولتي للمراجعة'}).click();await expect(part.locator('[data-geometry-feedback]')).toHaveAttribute('data-geometry-feedback','review');
 await board.getByRole('button',{name:'دائرة',exact:true}).click();await add.click();await board.getByLabel('x u3-03-p1',{exact:true}).fill('18');await add.click();
 await expect(board.locator('svg circle[stroke]')).toHaveCount(1);
 await board.getByRole('button',{name:'تراجع',exact:true}).click();await expect(board.locator('svg circle[stroke]')).toHaveCount(0);
 await board.getByRole('button',{name:'مسح الرسم',exact:true}).click();await expect(board.locator('svg line[stroke="#111"]')).toHaveCount(0);
});
