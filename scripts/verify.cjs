const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const pages = ["inicio", "historia", "experiencia", "guia", "referencias"];
const authors = [
  "Hannah Carrillo",
  "Romina Loaiza",
  "Anita Luzuriaga",
  "Karis Alvarado",
  "Alexis Espín",
];

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.setDefaultTimeout(15000);
    await page.goto(process.env.TEST_URL || "http://127.0.0.1:5173/", {waitUntil: "domcontentloaded"});
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 5000))]));
    console.log("Loaded app.");
    const navigate = async (hash, expected = hash) => {
      await page.evaluate((id) => {
        window.location.hash = id;
      }, hash);
      await page
        .locator(`.site-page[data-page="${expected}"]:not([hidden])`)
        .waitFor();
      assert.equal(await page.locator(".site-page:not([hidden])").count(), 1);
      assert.equal(await page.locator("main h1:visible").count(), 1);
    };
    for (const width of [1440, 1024, 820, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of pages) {
        await navigate(id);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `Overflow at ${width}, ${id}`,
        );
        assert.deepEqual(
          await page.locator(".school-authors li").allTextContents(),
          authors,
        );
        for (const img of await page.locator("img:visible").all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate((el) => el.decode());
        }
      }
      console.log(`Checked five pages at ${width}px.`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Abrir menú", exact: true }).click();
    await page
      .getByRole("navigation", { name: "Navegación principal" })
      .getByText("Historia y cultura", { exact: true })
      .click();
    await page.locator('[data-page="historia"]:not([hidden])').waitFor();
    assert.equal(
      await page
        .getByRole("button", { name: "Abrir menú", exact: true })
        .getAttribute("aria-expanded"),
      "false",
    );
    assert.equal(
      await page.locator('.navigation [aria-current="page"]').textContent(),
      "Historia y cultura",
    );
    assert.equal(await page.locator(".culture-grid article").count(), 3);

    await page.locator(".heritage-note .citation").click();
    await page.locator('[data-page="referencias"]:not([hidden])').waitFor();
    assert.equal(await page.evaluate(() => location.hash), "#ref-jamaiquinos");
    await page.goBack();
    await page.locator('[data-page="historia"]:not([hidden])').waitFor();

    await navigate("inicio");
    const shortcuts = page.locator(".quick-navigation a");
    assert.equal(await shortcuts.count(), 4);
    for (let i = 0; i < 4; i++) {
      await navigate("inicio");
      await shortcuts.nth(i).click();
      await page
        .locator(`[data-page="${pages[i + 1]}"]:not([hidden])`)
        .waitFor();
    }

    await navigate("guia");
    await page
      .getByRole("button", { name: "Extranjeros", exact: true })
      .click();
    assert.deepEqual(await page.locator(".price-row b").allTextContents(), [
      "30",
      "15",
    ]);
    await page
      .getByRole("button", { name: "Ecuatorianos", exact: true })
      .click();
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
    assert(
      (await page.locator(".map-card iframe").getAttribute("src")).includes(
        "Alausi",
      ),
    );

    await navigate("experiencia");
    await page
      .getByRole("button", { name: "Fotografía siguiente", exact: true })
      .click();
    assert.equal(
      await page.locator(".carousel-caption h3").textContent(),
      "El viaje empieza en Alausí",
    );
    await page
      .getByRole("button", { name: "Fotografía anterior", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Fotografía anterior", exact: true })
      .click();
    assert.equal(
      await page.locator(".carousel-caption h3").textContent(),
      "El paisaje del Chanchán",
    );
    await page
      .getByRole("button", {
        name: "Ver fotografía 1: Una vía entre montañas",
        exact: true,
      })
      .click();
    await page
      .getByRole("button", {
        name: "Ampliar: Una vía entre montañas",
        exact: true,
      })
      .click();
    assert(await page.locator("dialog").evaluate((el) => el.open));
    await page.keyboard.press("Escape");
    assert(!(await page.locator("dialog").evaluate((el) => el.open)));
    assert.equal(
      await page.evaluate(() => document.activeElement.className),
      "carousel-expand",
    );
    await page.getByRole("button", { name: "Activar modo oscuro" }).click();
    await page.reload({waitUntil: "domcontentloaded"});
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(
      await page.locator(".site-page:not([hidden])").getAttribute("data-page"),
      "experiencia",
    );
    await page.getByRole("button", { name: "Activar modo claro" }).click();

    await navigate("referencias");
    assert.equal(
      await page.locator(".apa-list:not(.image-references) > li").count(),
      12,
    );
    assert.equal(await page.locator(".image-references > li").count(), 3);
    const officialPages = await page
      .locator(".bibliography a")
      .evaluateAll((links) => [
        ...new Set(
          links
            .filter(
              (a) =>
                a.target === "_blank" &&
                [
                  "www.alausi.gob.ec",
                  "www.mit.gob.ec",
                  "www.patrimoniocultural.gob.ec",
                  "www.viajaecuador.com.ec",
                ].includes(new URL(a.href).hostname),
            )
            .map((a) => a.href),
        ),
      ]);
    assert(officialPages.length >= 4);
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
    assert.equal(
      await page
        .locator('a[href^="https://"]')
        .evaluateAll(
          (links) =>
            links.filter(
              (a) => a.target !== "_blank" || !a.rel.includes("noreferrer"),
            ).length,
        ),
      0,
    );

    for (const id of pages) {
      await navigate(id);
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.screenshot({ path: `${id}-preview.png`, fullPage: true });
    }
    await navigate("inicio");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: "mobile-preview.png" });
    await page
      .locator(".school-credits")
      .screenshot({ path: "credits-mobile-preview.png" });
    assert.deepEqual(errors, []);
    console.log(
      "PASS: five pages at six widths, shared school credits, quick navigation, bibliography links, history/back navigation, carousel, tariffs, directions, gallery focus, theme and image loading.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
