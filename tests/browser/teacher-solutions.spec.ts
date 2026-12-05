import { test, expect } from "@playwright/test";

const BASE = "/Math_7th_Grade";

test("Teacher solutions are grouped into one card per lesson, each solution its own card", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(BASE + "/teacher/");

  // لكل درس منشور بطاقة واحدة، وداخل كل بطاقة بطاقة مستقلة لكل حل مصدر.
  await expect(page.locator("[data-teacher-lesson]")).toHaveCount(16);
  await expect(page.locator("[data-teacher-solution]")).toHaveCount(103);

  // لا قائمة سردية طويلة: كل حل داخل بطاقة درس، ولا عنصر تفاصيل قابل للطي.
  await expect(page.locator("details")).toHaveCount(0);
  const orphans = await page.locator("[data-teacher-solution]").evaluateAll(
    nodes => nodes.filter(node => !node.closest("[data-teacher-lesson]")).length,
  );
  expect(orphans).toBe(0);

  // كل بطاقة حل لها حدود ولون مميز يعزلانها عن بطاقة الدرس وعن الحلول الأخرى.
  const cardStyles = await page.locator("[data-teacher-solution]").evaluateAll(nodes => nodes.map(node => {
    const style = getComputedStyle(node);
    const bar = node.querySelector(":scope > span");
    return {
      border: style.borderTopWidth,
      shadow: style.boxShadow,
      bar: bar ? getComputedStyle(bar).backgroundColor : "transparent",
    };
  }));
  expect(cardStyles).toHaveLength(103);
  for (const style of cardStyles) {
    expect(Number.parseFloat(style.border)).toBeGreaterThan(0);
    expect(style.shadow).not.toBe("none");
    expect(style.bar).not.toBe("transparent");
  }

  // بطاقة الدرس تعرض الوحدة ورابط الدرس.
  const first = page.locator("[data-teacher-lesson]").first();
  await expect(first).toContainText("الوحدة");
  await expect(first.locator('a[href*="/lessons/"]')).toHaveCount(1);

  // ملاحظات المعلم تُعرض كنقاط لا كم فقرة سردية واحدة.
  const notes = page.locator("[data-teacher-notes]");
  expect(await notes.count()).toBeGreaterThan(0);
  for (const box of await notes.all()) {
    expect(await box.locator("ul li").count()).toBeGreaterThanOrEqual(1);
    expect(await box.locator("p").count()).toBe(1);
  }

  await expect(page.locator(".katex-error, .math-error")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  expect(errors).toEqual([]);
});
