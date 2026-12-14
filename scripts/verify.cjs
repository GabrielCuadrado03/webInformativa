const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const sections = ["inicio", "historia", "experiencia", "guia", "referencias"];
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
    await page.goto(process.env.TEST_URL || "http://127.0.0.1:5173/", {
      waitUntil: "domcontentloaded",
    });
    await page.evaluate(() =>
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 5000)),
      ]),
    );
    const active = async (id) =>
      page.waitForFunction(
        (id) =>
          document
            .querySelector('.navigation [aria-current="location"]')
            ?.getAttribute("href") ===
          "#" + id,
        id,
      );
    const navigate = async (hash, section = hash) => {
      await page.evaluate((id) => {
        location.hash = id;
      }, hash);
      await page
        .locator("#" + hash)
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await active(section);
    };
    assert.equal(await page.locator("main h1").count(), 1);
    assert.equal(await page.locator("[data-section]:visible").count(), 5);
    assert.equal(await page.locator("[data-section][hidden]").count(), 0);
    assert.deepEqual(
      await page.locator(".school-authors li").allTextContents(),
      authors,
    );
    for (const width of [1440, 1024, 820, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of sections) {
        await navigate(id);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `Overflow at ${width}, ${id}`,
        );
      }
      await navigate("video", "experiencia");
      const frame = await page.locator(".video-frame").boundingBox();
      assert(frame.height >= 200 && frame.width <= width);
      console.log(
        `PASS: continuous sections, scroll indicator and video dimensions at ${width}px.`,
      );
    }
    // Manual scrolling must change the highlighted section without hiding content.
    await page
      .locator('[data-section="historia"]')
      .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await active("historia");
    assert.equal(await page.locator("[data-section]:visible").count(), 5);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Abrir menú", exact: true }).click();
    await page
      .getByRole("navigation", { name: "Navegación principal" })
      .getByText("Guía del visitante", { exact: true })
      .click();
    await active("guia");
    assert.equal(
      await page
        .getByRole("button", { name: "Abrir menú", exact: true })
        .getAttribute("aria-expanded"),
      "false",
    );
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

    await navigate("inicio");
    const shortcuts = page.locator(".quick-navigation a");
    assert.equal(await shortcuts.count(), 4);
    for (let i = 0; i < 4; i++) {
      await shortcuts.nth(i).click();
      await active(sections[i + 1]);
    }
    await page.locator(".heritage-note .citation").click();
    await active("referencias");
    assert.equal(await page.evaluate(() => location.hash), "#ref-jamaiquinos");
    await page.goBack();
    assert.equal(await page.evaluate(() => location.hash), "#referencias");

    await navigate("galeria", "experiencia");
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

    await navigate("video", "experiencia");
    assert.equal(await page.locator(".video-frame iframe").count(), 0);
    // Avoid relying on YouTube availability for the local interaction tests.
    await page.route("https://www.youtube-nocookie.com/embed/**", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<!doctype html><title>Player test</title>",
      }),
    );
    await page
      .getByRole("button", {
        name: "Reproducir el recorrido de la Nariz del Diablo por SUCU",
      })
      .click();
    const player = page.locator(".video-frame iframe");
    assert(
      (await player.getAttribute("src")).includes("wwplpqDfvP4?autoplay=1"),
    );
    assert.equal(
      await player.getAttribute("referrerpolicy"),
      "strict-origin-when-cross-origin",
    );
    assert.notEqual(await player.getAttribute("allowfullscreen"), null);
    assert((await player.getAttribute("title")).includes("SUCU"));
    await page.locator(".video-after .citation").click();
    assert.equal(await page.evaluate(() => location.hash), "#ref-video");
    assert(
      (await page.locator("#ref-video").textContent()).includes(
        "2026, 8 de febrero",
      ),
    );

    await page.getByRole("button", { name: "Activar modo oscuro" }).click();
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await page.locator("[data-section]:visible").count(), 5);
    await page.getByRole("button", { name: "Activar modo claro" }).click();
    assert.equal(
      await page.locator(".apa-list:not(.image-references) > li").count(),
      13,
    );
    assert.equal(await page.locator(".image-references > li").count(), 4);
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
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => el.decode());
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await navigate("inicio");
    await page.screenshot({ path: "desktop-preview.png" });
    await navigate("video", "experiencia");
    await page.screenshot({ path: "video-desktop-preview.png" });
    await page.setViewportSize({ width: 390, height: 844 });
    await navigate("video", "experiencia");
    await page.screenshot({ path: "video-mobile-preview.png" });
    await navigate("inicio");
    await page.screenshot({ path: "mobile-preview.png" });
    assert.deepEqual(errors, []);
    console.log(
      "PASS: mobile menu, anchors, history, carousel, tariffs, directions, credits, bibliography, click-to-load video, persistent theme, images and no runtime errors.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
