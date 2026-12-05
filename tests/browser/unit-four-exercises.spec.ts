import { test, expect } from "@playwright/test";
import bank from "../../src/content/unit-exercises/unit-4.json";

const BASE = "/Math_7th_Grade";

async function openTab(page: import("@playwright/test").Page, key: string) {
  await page.locator(`[data-unit-exercise-tab="${key}"]`).click();
  await expect(page.locator(`[data-unit-exercise-panel="${key}"]`)).toBeVisible();
}

test("Unit 4 entry, original order, 24 red questions, 52 black parts and all figures", async ({ page }) => {
  const errors: string[] = [];
  const consoleErrors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", msg => { if (msg.type() === "error") consoleErrors.push(msg.text()); });
  await page.goto(BASE + "/units/4/");
  await page.getByRole("link", { name: /تمرينات الوحدة/ }).click();
  await expect(page).toHaveURL(/units\/4\/exercises\//);
  await expect(page.locator("[data-unit-exercise]")).toHaveCount(24);
  await expect(page.locator("[data-unit-exercise-tab]")).toHaveCount(24);
  // MathText returns a fragment: the prompt must remain one flex item, not one column per segment.
  expect(await page.locator("[data-main-question]").evaluateAll(all => all.every(e => e.children.length === 2))).toBeTruthy();
  await expect(page.locator("[data-unit-part]")).toHaveCount(52);
  await expect(page.locator("[data-geometry-figure]")).toHaveCount(24);
  await openTab(page, "u4-03");
  await expect(page.locator('[data-unit-exercise="u4-03"] [data-main-question] [data-unit-circled-digit]')).toHaveCount(2);
  await openTab(page, "u4-02");
  await expect(page.locator('[data-unit-part="u4-02-p2"] [data-unit-circled-digit="2"]')).toBeVisible();
  expect(await page.locator("[data-main-question]").evaluateAll(all => all.every(e => getComputedStyle(e).color === "rgb(185, 28, 28)"))).toBeTruthy();
  expect(await page.locator("[data-sub-question]").evaluateAll(all => all.every(e => getComputedStyle(e).color === "rgb(0, 0, 0)"))).toBeTruthy();
  expect(await page.locator("[data-unit-exercise]").evaluateAll(all => all.map(e => e.getAttribute("data-unit-exercise")))).toEqual(bank.exercises.map(e => e.key));
  await expect(page.locator(".katex-error")).toHaveCount(0);
  await expect(page.locator(".math-error")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  expect(errors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("Every part gates its detailed solution behind an attempt, with honest grading and no persistence", async ({ page }) => {
  test.setTimeout(180000);
  await page.goto(BASE + "/units/4/exercises/");
  const before = await page.evaluate(() => JSON.stringify({ ...localStorage }));
  for (const e of bank.exercises) {
    await openTab(page, e.key);
    const panel = page.locator(`[data-unit-exercise-panel="${e.key}"]`);
    for (const f of e.fields) {
      const part = panel.locator(`[data-unit-part="${e.key}-${f.key}"]`);
      const reveal = part.getByRole("button", { name: "الحل ومعايير المراجعة", exact: true });
      await expect(reveal).toBeDisabled();
      await part.getByRole("textbox").fill(f.type === "text" ? ("accepted" in f ? f.accepted?.[0] ?? "" : "") : "المعطيات ثم الخاصية ثم الاستنتاج مع التعليل.");
      await part.getByRole("button", { name: f.type === "text" ? "تحقّق من إجابتي" : "سجّل محاولتي للمراجعة", exact: true }).click();
      await expect(part.locator("[data-geometry-feedback]")).toHaveAttribute("data-geometry-feedback", f.type === "text" ? "correct" : "review");
      await reveal.click();
      await expect(part.locator("[data-unit-solution]")).toBeVisible();
      await expect(part.locator("[data-unit-solution] li")).toHaveCount(f.review.length);
    }
  }
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).toEqual(before);
  await page.reload();
  await expect(page.locator("[data-unit-solution]")).toHaveCount(0);
});

test("Wrong short answer and editing never masquerade as a correct response", async ({ page }) => {
  await page.goto(BASE + "/units/4/exercises/");
  await openTab(page, "u4-01");
  const part = page.locator('[data-unit-part="u4-01-p3"]');
  await part.getByRole("textbox").fill("المربع");
  await part.getByRole("button", { name: "تحقّق من إجابتي" }).click();
  await expect(part.locator("[data-geometry-feedback]")).toHaveAttribute("data-geometry-feedback", "wrong");
  await part.getByRole("textbox").fill("المثلث المتساوي الأضلاع");
  await expect(part.getByRole("button", { name: "الحل ومعايير المراجعة" })).toBeDisabled();
  await part.getByRole("button", { name: "تحقّق من إجابتي" }).click();
  await expect(part.locator("[data-geometry-feedback]")).toHaveAttribute("data-geometry-feedback", "correct");
});

test("All figures have non-empty SVG geometry and no page errors at both desktop sizes", async ({ page }) => {
  for (const viewport of [{ width: 1366, height: 768 }, { width: 1920, height: 1080 }]) {
    await page.setViewportSize(viewport);
    await page.goto(BASE + "/units/4/exercises/");
    await expect(page.locator("[data-geometry-figure]")).toHaveCount(24);
    for (const exercise of bank.exercises) {
      await openTab(page, exercise.key);
      const figure = page.locator(`[data-unit-exercise-panel="${exercise.key}"] [data-geometry-figure]`);
      await expect(figure).toHaveCount(1);
      await figure.scrollIntoViewIfNeeded();
      const diagrams = figure.locator("svg");
      expect(await diagrams.count()).toBeGreaterThan(0);
      for (let j = 0; j < await diagrams.count(); j++) {
        const diagram = diagrams.nth(j);
        await diagram.scrollIntoViewIfNeeded();
        await expect(diagram).toBeVisible();
        const box = await diagram.boundingBox();
        expect(box && box.width > 100 && box.height > 80).toBeTruthy();
        expect(await diagram.evaluate(svg => svg.scrollWidth <= svg.clientWidth + 2)).toBeTruthy();
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});
