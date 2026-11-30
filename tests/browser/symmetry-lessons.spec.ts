import { expect, test, type Page } from "@playwright/test";
import assessment14 from "../../src/content/assessments/central-symmetry.json";
import assessment15 from "../../src/content/assessments/point-image.json";
import assessment16 from "../../src/content/assessments/center-axis.json";

const BASE = "/Math_7th_Grade";
const stages = [
  "التهيئة والاستكشاف",
  "اكتشف المفهوم",
  "الشرح التفصيلي",
  "المختبر التفاعلي",
  "افهم وتحقق",
  "طبّق",
  "اختبر نفسك",
  "الملخص",
  "دفتر الطالب",
];

const lessons = [
  { id: 14, title: "التناظر المركزي", discoverFigure: "csLaunchZ", assessmentCount: assessment14.questions.length },
  { id: 15, title: "إيجاد النظير بالنسبة إلى نقطة", discoverFigure: "piLaunchGrid", assessmentCount: assessment15.questions.length },
  { id: 16, title: "مركز ومحور التناظر", discoverFigure: "caLaunchCircles", assessmentCount: assessment16.questions.length },
];

async function stage(page: Page, index: number) {
  await page.getByRole("navigation", { name: "مراحل الدرس" }).getByRole("button", { name: new RegExp(stages[index]) }).click();
  await expect(page.locator("#lesson-content > .stage-heading h2")).toHaveText(stages[index]);
}

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
}

test("lessons 14–16 render their source figures, activities, quizzes and embedded notebooks", async ({ page }, info) => {
  test.setTimeout(120000);
  const runtimeErrors: string[] = [];
  const consoleErrors: string[] = [];
  page.on("pageerror", error => runtimeErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });

  for (const lesson of lessons) {
    await page.goto(`${BASE}/lessons/${lesson.id}/`);
    await expect(page.locator(".lesson-hero h1")).toHaveText(lesson.title);
    await expect(page.getByRole("navigation", { name: "مراحل الدرس" }).getByRole("button")).toHaveCount(9);
    await expect(page.locator("#lesson-content > .stage-heading h2")).toHaveText(stages[0]);

    await stage(page, 1);
    await expect(page.locator(`[data-book-figure="${lesson.discoverFigure}"] svg[role="img"]`)).toBeVisible();

    await stage(page, 2);
    const explainTabs = page.getByRole("tablist", { name: "أفكار الشرح الموسّع" }).getByRole("tab");
    const explainCount = await explainTabs.count();
    expect(explainCount).toBeGreaterThan(0);
    let sawExample = false;
    let sawCheck = false;
    let sawRayDirectionNote = false;
    for (let i = 0; i < explainCount; i++) {
      await explainTabs.nth(i).click();
      if (lesson.id === 15 && await page.getByText("انتبه إلى اتجاه نصف المستقيم", { exact: true }).count()) {
        sawRayDirectionNote = true;
      }
      if (lesson.id === 16) {
        const example = page.locator('[data-book-figure="caExample"]');
        if (await example.count()) {
          await expect(example.locator("svg[role='img']")).toBeVisible();
          await example.screenshot({ path: info.outputPath("lesson-16-p76-example.png"), animations: "disabled" });
          sawExample = true;
        }
        const check = page.locator('[data-book-figure="caCheck"]');
        if (await check.count()) {
          await expect(check.locator("svg[role='img']")).toBeVisible();
          await check.screenshot({ path: info.outputPath("lesson-16-p76-check.png"), animations: "disabled" });
          sawCheck = true;
        }
      }
    }
    if (lesson.id === 15) expect(sawRayDirectionNote).toBeTruthy();
    if (lesson.id === 16) {
      expect(sawExample).toBeTruthy();
      expect(sawCheck).toBeTruthy();
    }

    await stage(page, 4);
    await expect(page.locator("#lesson-content [data-block-kind='check']").first()).toBeVisible();

    await stage(page, 5);
    const tasks = page.getByRole("tablist", { name: "مهمات تمارين الكتاب" }).getByRole("tab");
    await expect(tasks).toHaveCount(lesson.id === 14 ? 6 : 5);
    if (lesson.id === 15) {
      await tasks.nth(3).click();
      const circles = page.locator('[data-book-figure="piTrainCircle"]');
      await expect(circles.locator("svg[role='img']")).toBeVisible();
      const labels = await circles.locator("svg text").all();
      const xByLabel = new Map<string, number>();
      for (const label of labels) {
        const content = (await label.textContent())?.trim() ?? "";
        if (["①", "②", "③"].includes(content)) xByLabel.set(content, (await label.boundingBox())!.x);
      }
      expect(Array.from(xByLabel.keys()).sort()).toEqual(["①", "②", "③"]);
      expect(xByLabel.get("①")!).toBeGreaterThan(xByLabel.get("②")!);
      expect(xByLabel.get("②")!).toBeGreaterThan(xByLabel.get("③")!);
      await circles.screenshot({ path: info.outputPath("lesson-15-p74-circles.png"), animations: "disabled" });
    }
    if (lesson.id === 16) {
      await tasks.nth(0).click();
      const digits = page.locator('[data-book-figure="caTrainDigits"]');
      await expect(digits.locator("svg[role='img']")).toBeVisible();
      await expect(digits.locator("svg line")).toHaveCount(47);
      await digits.screenshot({ path: info.outputPath("lesson-16-p77-digits.png"), animations: "disabled" });
    }
    await noOverflow(page);

    await stage(page, 6);
    await expect(page.locator("[data-quiz-question]")).toHaveCount(lesson.assessmentCount);
    await expect(page.locator(".katex-error, .math-error")).toHaveCount(0);

    await stage(page, 8);
    await expect(page.locator("[data-student-copybook]")).toBeVisible();
    await expect(page.getByRole("tablist", { name: "أوراق دفتر الطالب" }).getByRole("tab")).toHaveCount(4);
    await noOverflow(page);
  }

  expect(runtimeErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("lesson 16 p.75 square drawing has four independent symmetry axes through O", async ({ page }, info) => {
  await page.goto(`${BASE}/lessons/16/`);
  await stage(page, 2);

  const figure = page.locator('[data-book-figure="caTableSquareRhombusRect"]');
  const svg = figure.locator("svg[role='img']");
  await expect(svg).toBeVisible();
  const expectedWidth = info.project.name === "desktop-1366" ? 1366 : 1920;
  expect(page.viewportSize()?.width).toBe(expectedWidth);

  const geometry = await svg.evaluate(node => {
    const outline = node.querySelector<SVGPolygonElement>("[data-square-outline]");
    const centerMark = node.querySelector<SVGCircleElement>("[data-square-center]");
    if (!outline || !centerMark) throw new Error("Square outline or center marker is missing.");
    const vertices = outline.getAttribute("points")!.trim().split(/\s+/).map(pair => {
      const [x, y] = pair.split(",").map(Number);
      return { x, y };
    });
    const center = { x: Number(centerMark.getAttribute("cx")), y: Number(centerMark.getAttribute("cy")) };
    const axes = Array.from(node.querySelectorAll<SVGLineElement>("line[data-square-axis]"), line => ({
      name: line.getAttribute("data-square-axis") ?? "",
      x1: Number(line.getAttribute("x1")),
      y1: Number(line.getAttribute("y1")),
      x2: Number(line.getAttribute("x2")),
      y2: Number(line.getAttribute("y2")),
    }));
    return { vertices, center, axes };
  });

  expect(geometry.vertices).toHaveLength(4);
  expect(geometry.axes).toHaveLength(4);
  const axes = new Map(geometry.axes.map(axis => [axis.name, axis]));
  expect([...axes.keys()].sort()).toEqual(["diagonal-AC", "diagonal-BD", "horizontal", "vertical"]);

  const [A, B, C, D] = geometry.vertices;
  const midpoint = (p: typeof A, q: typeof A) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
  const expectedEndpoints: Record<string, [typeof A, typeof A]> = {
    "diagonal-AC": [A, C],
    "diagonal-BD": [B, D],
    vertical: [midpoint(A, B), midpoint(C, D)],
    horizontal: [midpoint(A, D), midpoint(B, C)],
  };
  const directions = new Set<string>();
  for (const [name, [expectedStart, expectedEnd]] of Object.entries(expectedEndpoints)) {
    const axis = axes.get(name)!;
    expect(Math.hypot(axis.x2 - axis.x1, axis.y2 - axis.y1)).toBeGreaterThan(1);
    expect(Math.hypot(axis.x1 - expectedStart.x, axis.y1 - expectedStart.y)).toBeLessThan(0.01);
    expect(Math.hypot(axis.x2 - expectedEnd.x, axis.y2 - expectedEnd.y)).toBeLessThan(0.01);

    const dx = axis.x2 - axis.x1;
    const dy = axis.y2 - axis.y1;
    const length = Math.hypot(dx, dy);
    const offset = Math.abs((geometry.center.x - axis.x1) * dy - (geometry.center.y - axis.y1) * dx) / length;
    expect(offset).toBeLessThan(0.01);
    let ux = dx / length, uy = dy / length;
    if (ux < -1e-6 || (Math.abs(ux) <= 1e-6 && uy < 0)) { ux = -ux; uy = -uy; }
    directions.add(`${Math.round(ux * 1000)},${Math.round(uy * 1000)}`);
  }
  expect(directions.size).toBe(4);

  await figure.screenshot({ path: info.outputPath(`lesson-16-p75-square-axes-${info.project.name}.png`), animations: "disabled" });
});

test("interactive studios for lessons 14–16 respond across their source-aligned tabs", async ({ page }) => {
  test.setTimeout(90000);
  const runtimeErrors: string[] = [];
  page.on("pageerror", error => runtimeErrors.push(error.message));

  await page.goto(`${BASE}/lessons/14/?stage=lab`);
  const central = page.locator('[data-studio="central-symmetry"]');
  await expect(central).toBeVisible();
  const centralTabs = central.getByRole("tablist", { name: "أقسام مختبر التناظر المركزي" }).getByRole("tab");
  await expect(centralTabs).toHaveCount(3);
  const rotationNotice = central.getByText("انطبق تمامًا! هذا هو التناظر المركزي.", { exact: true });
  const angleSlider = central.getByRole("slider", { name: "زاوية الدوران" });
  await expect(rotationNotice).toBeVisible();
  await angleSlider.focus();
  await angleSlider.press("ArrowLeft");
  await expect(central).toContainText("175°");
  await expect(rotationNotice).toHaveCount(0);
  await angleSlider.press("ArrowRight");
  await expect(rotationNotice).toBeVisible();
  for (const index of [1, 2]) {
    await centralTabs.nth(index).click();
    await expect(central.locator("svg[role='img']")).toBeVisible();
  }

  await page.goto(`${BASE}/lessons/15/?stage=lab`);
  const point = page.locator('[data-studio="point-image"]');
  await expect(point).toBeVisible();
  const pointTabs = point.getByRole("tablist", { name: "أقسام مختبر النظير" }).getByRole("tab");
  await expect(pointTabs).toHaveCount(4);
  const pointA = point.locator("svg[role='img'] circle").first();
  const initialPointX = await pointA.getAttribute("cx");
  const pointXSlider = point.getByRole("slider", { name: "فاصلة A" });
  await pointXSlider.focus();
  await pointXSlider.press("ArrowRight");
  await expect(pointA).not.toHaveAttribute("cx", initialPointX!);
  for (const index of [1, 2, 3]) {
    await pointTabs.nth(index).click();
    await expect(point.locator("svg[role='img']")).toBeVisible();
  }

  await page.goto(`${BASE}/lessons/16/?stage=lab`);
  const centerAxis = page.locator('[data-studio="center-axis"]');
  await expect(centerAxis).toBeVisible();
  const axisTabs = centerAxis.getByRole("tablist", { name: "أقسام مختبر المركز والمحاور" }).getByRole("tab");
  await expect(axisTabs).toHaveCount(3);
  await axisTabs.nth(1).click();
  await expect(centerAxis.locator("svg[role='img']")).toBeVisible();
  const centerCheck = centerAxis.locator("[data-center-check]");
  const partnerX = centerAxis.getByRole("slider", { name: "فاصلة A′ للمركز" });
  await expect(centerCheck).toHaveAttribute("data-center-check", "confirmed");
  await partnerX.focus();
  await partnerX.press("ArrowRight");
  await expect(centerCheck).toHaveAttribute("data-center-check", "mismatch");
  await partnerX.press("ArrowLeft");
  await expect(centerCheck).toHaveAttribute("data-center-check", "confirmed");
  await axisTabs.nth(2).click();
  const digitResult = centerAxis.locator(".rounded-2xl.border-emerald-200");
  await expect(digitResult).toContainText("0 و 1 و 2 و 5 و 8");
  await expect(digitResult).toContainText("0 و 1 و 3 و 8");
  await centerAxis.getByRole("tab", { name: "8", exact: true }).click();
  await expect(digitResult).toContainText("مركز تناظر: نعم");
  await expect(digitResult).toContainText("محور تناظر: نعم");
  await noOverflow(page);
  expect(runtimeErrors).toEqual([]);
});
