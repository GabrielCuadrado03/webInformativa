const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("http://127.0.0.1:5173/");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "desktop-preview.png" });
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Overflow at ${width}`,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Abrir menú", exact: true }).click();
  await page
    .getByRole("navigation")
    .getByText("La historia", { exact: true })
    .click();
  assert.equal(
    await page
      .getByRole("button", { name: "Abrir menú", exact: true })
      .getAttribute("aria-expanded"),
    "false",
  );
  await page.getByRole("button", { name: "Extranjeros", exact: true }).click();
  assert.deepEqual(await page.locator(".price-row b").allTextContents(), [
    "30",
    "15",
  ]);
  await page.getByRole("button", { name: "Ecuatorianos", exact: true }).click();
  assert.deepEqual(await page.locator(".price-row b").allTextContents(), [
    "18",
    "9",
  ]);
  await page.selectOption("#origin", "Quito");
  assert(
    (
      await page
        .getByRole("link", { name: "Cómo llegar desde Quito" })
        .getAttribute("href")
    ).includes("Quito"),
  );
  await page
    .getByRole("button", { name: "Ampliar: Una vía entre montañas" })
    .click();
  assert(await page.locator("dialog").evaluate((el) => el.open));
  await page.keyboard.press("Escape");
  assert(!(await page.locator("dialog").evaluate((el) => el.open)));
  await page.getByRole("button", { name: "Activar modo oscuro" }).click();
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.getByRole("button", { name: "Activar modo claro" }).click();
  await page.locator(".source-details summary").click();
  assert((await page.locator(".source-details").getAttribute("open")) !== null);
  for (const img of await page.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate((el) => el.decode());
  }
  assert.deepEqual(errors, []);
  assert.equal(
    await page
      .locator('a[href^="#"]')
      .evaluateAll(
        (links) =>
          links.filter((a) => !document.querySelector(a.getAttribute("href")))
            .length,
      ),
    0,
  );
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({ path: "mobile-preview.png" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: "full-preview.png", fullPage: true });
  console.log(
    "PASS: 4 viewport widths, mobile menu, both tariffs, directions, gallery + Escape, persistent theme, image decoding, anchors and no runtime errors.",
  );
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
