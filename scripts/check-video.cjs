const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 900 },
      reducedMotion: "reduce",
    });
    await page.goto("http://127.0.0.1:5173/#video", {
      waitUntil: "domcontentloaded",
    });
    await page
      .getByRole("button", {
        name: "Reproducir el recorrido de la Nariz del Diablo por SUCU",
      })
      .click();
    const frame = page.frameLocator(".video-frame iframe");
    await frame.locator("body").waitFor({ timeout: 20000 });
    const video = frame.locator("video");
    await video.waitFor({ state: "attached", timeout: 20000 });
    await video.evaluate(
      (v) =>
        new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            v.removeEventListener("timeupdate", check);
            reject(new Error("Playback did not start"));
          }, 20000);
          function check() {
            if (v.currentTime > 1 && !v.paused) {
              clearTimeout(timeout);
              v.removeEventListener("timeupdate", check);
              resolve();
            }
          }
          v.addEventListener("timeupdate", check);
          check();
        }),
    );
    const state = await video.evaluate((v) => ({
      currentTime: v.currentTime,
      paused: v.paused,
      readyState: v.readyState,
    }));
    assert(state.currentTime > 1 && !state.paused);
    console.log("PASS: real YouTube playback inside the local site.", state);
    await page
      .locator(".video-card")
      .screenshot({ path: "playback-desktop-preview.png" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator(".video-card").scrollIntoViewIfNeeded();
    await page
      .locator(".video-card")
      .screenshot({ path: "playback-mobile-preview.png" });
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
