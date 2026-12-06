import { test, expect } from "@playwright/test";

const BASE = "/Math_7th_Grade";

test("Teacher area is a lesson picker, not a long narrative list", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(BASE + "/teacher/");

  // بطاقة واحدة لكل درس منشور، والحلول نفسها لا تُعرض في هذه الصفحة.
  await expect(page.locator("[data-teacher-lesson]")).toHaveCount(21);
  await expect(page.locator("[data-teacher-solution]")).toHaveCount(0);
  await expect(page.locator("details")).toHaveCount(0);

  // كل بطاقة درس تعرض عدد الحلول ورابط فتح صفحة الدرس.
  await expect(page.locator("[data-teacher-lesson] a[href*=\"/teacher/\"]")).toHaveCount(21);
  const first = page.locator("[data-teacher-lesson]").first();
  await expect(first).toContainText("حلول مصدر");
  await expect(first.locator('a[href*="/teacher/"]')).toHaveCount(1);

  await expect(page.locator(".katex-error, .math-error")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  expect(errors).toEqual([]);
});

test("Each lesson page shows its solutions as separate cards behind tabs", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(BASE + "/teacher/1/");

  // لا بطاقات دروس ولا قوائم سردية في صفحة الدرس: الحلول فقط.
  await expect(page.locator("[data-teacher-lesson]")).toHaveCount(0);
  await expect(page.locator("[data-teacher-solution]")).toHaveCount(7);
  await expect(page.locator("details")).toHaveCount(0);

  // ثلاث تبويبات أقسام، ولوحة واحدة ظاهرة في كل مرة.
  const tabs = page.locator('[role="tab"]');
  await expect(tabs).toHaveCount(3);
  await expect(page.locator('[role="tabpanel"]')).toHaveCount(3);
  await expect(page.locator('[role="tabpanel"][hidden]')).toHaveCount(2);

  // كل بطاقة حل لها حدود وظل وشريط لون الوحدة.
  const styles = await page.locator("[data-teacher-solution]").evaluateAll(nodes => nodes.map(node => {
    const style = getComputedStyle(node);
    const bar = node.querySelector(":scope > span");
    return { border: style.borderTopWidth, shadow: style.boxShadow, bar: bar ? getComputedStyle(bar).backgroundColor : "transparent" };
  }));
  expect(styles).toHaveLength(7);
  for (const style of styles) {
    expect(Number.parseFloat(style.border)).toBeGreaterThan(0);
    expect(style.shadow).not.toBe("none");
    expect(style.bar).not.toBe("transparent");
  }

  // تبويب الأخطاء الشائعة يخفي لوحة الحلول ويعرض الحلول التي لها أخطاء فقط.
  await tabs.nth(1).click();
  await expect(page.locator("[data-teacher-solutions]")).toBeHidden();
  await expect(page.locator("[data-teacher-mistakes]")).toHaveCount(6);

  // تبويب ملاحظات المعلّم يعرض النقاط لا فقرة سردية واحدة.
  await tabs.nth(2).click();
  await expect(page.locator("[data-teacher-notes]")).toHaveCount(6);
  const notes = page.locator("[data-teacher-notes]").first();
  expect(await notes.locator("ul li").count()).toBeGreaterThanOrEqual(1);

  await expect(page.locator(".katex-error, .math-error")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  expect(errors).toEqual([]);
});

test("Every published lesson has its own teacher page and unpublished lessons 404", async ({ page }) => {
  for (const id of [1, 9, 16, 17, 21]) {
    await page.goto(`${BASE}/teacher/${id}/`);
    await expect(page.locator("[data-teacher-solution]").first()).toBeVisible();
  }
  for (const id of [22, 23]) {
    const response = await page.goto(`${BASE}/teacher/${id}/`);
    expect(response?.status()).toBe(404);
  }
});
