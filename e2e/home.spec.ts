import { expect, test, type Page } from "@playwright/test";
import {
  courseNarrow, courseWide, emailShape, frameTall, frameWide, keptIndex, nameShape, queries, remaining,
} from "../src/lib/tiles";

const jump = (page: Page, y: number) =>
  page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);

test("every shape uses exactly 204 or 72 tiles, none twice in one place", () => {
  for (const [shape, count] of [
    [nameShape, 204], [frameWide, 204], [frameTall, 204], [queries, 204],
    [remaining, 72], [courseWide, 72], [courseNarrow, 72], [emailShape, 72],
  ] as const) {
    expect(shape.cells).toHaveLength(count);
    expect(new Set(shape.cells.map(String)).size).toBe(count);
  }
  expect(keptIndex.filter((i) => i >= 0)).toHaveLength(72);
});

for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 650], [1280, 600], [1024, 768], [768, 1024], [390, 844], [320, 640]]) {
  test(`home fits ${width}x${height} without sideways scroll or errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && !m.text().includes("upgrade-insecure") && errors.push(m.text()));
    await page.setViewportSize({ width, height });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html[data-moving]")).toBeAttached();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    // Text, buttons and frames stay inside the window, and controls are big enough to tap.
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".home h2, .home p, .home a, .home button, .frame, .grid, .email")]
        .filter((e) => !e.closest(".sr-only") && e.offsetParent !== null)
        .flatMap((e) => {
          const r = e.getBoundingClientRect();
          const small = e.matches("a, button") && r.height < 43.5;
          return r.left < -1 || r.right > innerWidth + 1 || small ? [`${e.className || e.tagName} ${e.textContent?.slice(0, 20)} ${Math.round(r.left)}-${Math.round(r.right)} h${Math.round(r.height)}`] : [];
        }),
    );
    expect(bad).toEqual([]);
    // A held stage must fit the window, or its lower part could never be read.
    const cut = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".project-stage, .cut-stage")]
        .filter((e) => getComputedStyle(e).position === "sticky" && e.offsetHeight > innerHeight - 59)
        .map((e) => `${e.parentElement?.className} ${e.offsetHeight}`),
    );
    expect(cut).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("on a small laptop every project is held whole while its screen moves", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.goto("/");
  await expect(page.locator("[data-fits]")).toHaveCount(4);
});

test("204 queries become 72 while the section is held", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("html[data-moving]")).toBeAttached();
  const box = await page.evaluate(() => {
    const s = document.querySelector<HTMLElement>("[data-cut]")!;
    return { top: s.getBoundingClientRect().top + scrollY, spare: s.offsetHeight - innerHeight };
  });
  await jump(page, box.top);
  await expect(page.locator("[data-count]")).toHaveText("204");
  await jump(page, box.top + box.spare);
  await expect(page.locator("[data-count]")).toHaveText("72");
});

test("project screens switch between languages", async ({ page }) => {
  await page.goto("/");
  const bnh = page.locator(".bnh-beauty");
  await expect(bnh.getByRole("img", { name: /in English/ })).toBeVisible();
  await bnh.getByRole("button", { name: "العربية" }).click();
  await expect(bnh.getByRole("button", { name: "العربية" })).toHaveAttribute("aria-pressed", "true");
  await expect(bnh.getByRole("img", { name: /right to left/ })).toBeVisible();
  await expect(bnh.getByRole("img", { name: /in English/ })).toBeHidden();
});

test("with reduced motion the page is still and complete", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html[data-moving]")).toHaveCount(0);
  await expect(page.locator(".name svg")).toBeVisible();
  await expect(page.locator(".email svg")).toBeVisible();
  await expect(page.locator("[data-count]")).toHaveText("72");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("name, projects and contact links are all there", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Ahmad Kassar, full stack engineer/);
    await expect(page.locator(".name svg")).toBeVisible();
    await expect(page.getByRole("link", { name: /Open the/ })).toHaveCount(3);
    await expect(page.getByRole("link", { name: "Email Ahmad Kassar" })).toHaveAttribute("href", /^mailto:/);
  });
});

test("the CV and the five lab tools open", async ({ page, request }) => {
  await page.goto("/");
  const cv = await request.get((await page.getByRole("link", { name: "CV", exact: true }).getAttribute("href"))!);
  expect(cv.headers()["content-type"]).toContain("pdf");
  for (const slug of ["", "/helm", "/forge", "/fixtura", "/redacto", "/margin-lab"]) {
    expect((await request.get(`/lab${slug}`)).status()).toBe(200);
  }
});
