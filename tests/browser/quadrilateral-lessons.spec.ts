import { expect, test, type Locator, type Page } from '@playwright/test';
import assessments12 from '../../src/content/assessments/parallelogram-tests.json';
import assessments13 from '../../src/content/assessments/special-parallelograms.json';
import practice12 from '../../src/content/practice/parallelogram-tests.json';
import practice13 from '../../src/content/practice/special-parallelograms.json';

const BASE = '/Math_7th_Grade';
const stages = ['التهيئة والاستكشاف','اكتشف المفهوم','الشرح التفصيلي','المختبر التفاعلي','افهم وتحقق','طبّق','اختبر نفسك','الملخص','دفتر الطالب'];
async function stage(page: Page, i: number) {
  await page.getByRole('button', {name: new RegExp(stages[i])}).first().click();
  await expect(page.locator('#lesson-content h2')).toHaveText(stages[i]);
}
async function capture(page: Page, locator: Locator, name: string) {
  await expect(locator).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  if (process.env.QUAD_CAPTURE) await locator.screenshot({path:`${process.env.QUAD_CAPTURE}/${test.info().project.name}/${name}.png`, animations:'disabled'});
}

for (const [id, assessment, practice] of [[12,assessments12,practice12],[13,assessments13,practice13]] as const) {
  test(`lesson ${id}: all nine stages, every proof tab and all exercise and assessment prompts`, async ({page})=>{
    test.setTimeout(90000);
    const errors: string[]=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(`${BASE}/lessons/${id}/`);
    const content = page.locator('#lesson-content');
    await expect(content.getByRole('heading',{name:stages[0],exact:true})).toBeVisible();
    await capture(page,content,`${id}-intro`);
    await stage(page,1);
    await expect(content.locator('[data-quad-figure]')).toHaveCount(id===12?1:2);
    await capture(page,content,`${id}-discover`);
    await stage(page,2);
    const tabs=content.getByRole('tab');
    await expect(tabs).toHaveCount(id===12?4:3);
    for (let i=0;i<await tabs.count();i++) { await tabs.nth(i).click(); await capture(page,content,`${id}-proof-${i+1}`); }
    await stage(page,3);
    const lab=content.getByRole('region',{name:'مختبر الرباعيات'});
    await capture(page,content,`${id}-lab-before`);
    if(id===12) {
      await expect(lab.getByText('القطران لا يتناصفان؛ ليس متوازي أضلاع.')).toBeVisible();
      await lab.getByRole('slider').focus(); await page.keyboard.press('Home');
      await expect(lab.getByText('القطران متناصفان؛ متوازي أضلاع.')).toBeVisible();
    } else {
      await expect(lab.getByText('معيّن غير مربع.')).toBeVisible();
      await lab.getByRole('slider',{name:'ارتفاع الرأس B'}).focus(); await page.keyboard.press('ArrowRight');
      await expect(lab.getByText('مربع: مستطيل ومعيّن معًا.')).toBeVisible();
    }
    await capture(page,content,`${id}-lab-after`);
    await stage(page,4); await capture(page,content,`${id}-check`);
    await stage(page,5);
    const tasks=content.getByRole('tablist',{name:'مهمات تمارين الكتاب'}).getByRole('tab');
    await expect(tasks).toHaveCount(5);
    for (const [i,exercise] of practice.exercises.entries()) {
      await tasks.nth(i).click();
      const card=content.locator(`[data-practice-key="${exercise.key}"]`);
      await expect(card).toBeVisible();
      if (exercise.view.fields[0].type==='integer') await card.getByRole('textbox').fill(exercise.expected.answer);
      else await card.locator('button[data-choice]').evaluateAll((nodes,answer)=>{
        const button=nodes.find(node=>node.getAttribute('data-choice')===answer);
        if (!(button instanceof HTMLButtonElement)) throw Error('Missing expected choice');
        button.click();
      },exercise.expected.answer);
      await card.getByRole('button',{name:/تلميح صغير/}).click();
      await card.getByRole('button',{name:'تحقّق من خطواتي',exact:true}).click();
      await expect(card.locator('[data-practice-feedback]')).toHaveClass(/is-correct/);
      await card.getByRole('button',{name:'الحل خطوة بخطوة',exact:true}).click();
      await capture(page,card,`${id}-practice-${i+1}`);
    }
    await stage(page,6);
    await expect(content.locator('[data-quiz-question]')).toHaveCount(6);
    for (const [i,question] of assessment.questions.entries()) {
      const item=content.locator('[data-quiz-question]').nth(i);
      await capture(page,item,`${id}-quiz-${i+1}`);
      if (question.type === 'mcq') await item.getByRole('button').nth(Number(question.answer)).click();
      else await item.getByRole('textbox').fill(question.answer);
    }
    await content.getByRole('button',{name:'تسليم الاختبار وإظهار النتيجة'}).click();
    await expect(content.getByTestId('quiz-score')).toHaveText('6 / 6');
    await capture(page,content.getByRole('status'),`${id}-quiz-result`);
    await stage(page,7); await capture(page,content,`${id}-summary`);
    await stage(page,8);
    const sheets=content.getByRole('tablist',{name:'أوراق دفتر الطالب'}).getByRole('tab');
    await expect(sheets).toHaveCount(2);
    for (let i=0;i<2;i++) { await sheets.nth(i).click(); await capture(page,content,`${id}-notebook-${i+1}`); }
    const textbox=content.getByRole('textbox').filter({visible:true});
    await textbox.fill(`برهان الدرس ${id}`);
    await expect.poll(()=>page.evaluate(id=>localStorage.getItem(`math7:copybook:${id}`),id)).toContain(`برهان الدرس ${id}`);
    expect(await page.evaluate(()=>localStorage.getItem('math7:copybook:1'))).toBeNull();
    await page.goto(`${BASE}/quizzes/lesson/${id}/`);
    await expect(page.locator('[data-quiz-question]')).toHaveCount(6);
    expect(errors).toEqual([]);
  });
}
