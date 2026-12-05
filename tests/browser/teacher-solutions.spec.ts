import { test, expect } from "@playwright/test";

const BASE = "/Math_7th_Grade";

test("Teacher solutions are grouped into one card per lesson, not a narrative list", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(BASE + "/teacher/");

  // لكل درس منشور بطاقة واحدة، وداخل كل بطاقة بطاقات الحلول المصدرية.
  await expect(page.locator("[data-teacher-lesson]")).toHaveCount(16);
  await expect(page.locator("[data-teacher-solution]")).toHaveCount(103);

  // لا قائمة سردية طويلة: كل حل داخل بطاقة درس.
  await expect(page.locator("details")).toHaveCount(0);
  const orphans = await page.locator("[data-teacher-solution]").evaluateAll(
    nodes => nodes.filter(node => !node.closest("[data-teacher-lesson]")).length,
  );
  expect(orphans).toBe(0);

  // بطاقة الدرس تعرض الوحدة ورابط الدرس.
  const first = page.locator("[data-teacher-lesson]").first();
  await expect(first).toContainText("الوحدة");
  await expect(first.locator('a[href*="/lessons/"]')).toHaveCount(1);

  await expect(page.locator(".katex-error, .math-error")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  expect(errors).toEqual([]);
});
