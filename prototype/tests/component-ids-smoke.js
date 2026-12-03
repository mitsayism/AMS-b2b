const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(3000);
    await page.goto("http://127.0.0.1:8770/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1000);

    assert.equal(await page.locator("#hub-header").count(), 1);
    assert.equal(await page.locator("#hub-primary-nav").count(), 1);
    assert.equal(await page.locator("#overview-card-flow").count(), 1);
    assert.equal(await page.locator("#flow-editor-iframe").count(), 1);

    await page.locator('.nav button[data-view="usecase"]').click();
    await page.waitForTimeout(500);
    assert.equal(await page.locator("#usecase-search").count(), 1);
    assert.equal(await page.locator('[data-component-id="usecase-item-UC-05"]').count(), 1);

    await page.locator('.nav button[data-view="ia"]').click();
    await page.waitForTimeout(500);
    assert.equal(await page.locator("#ia-toolbar").count(), 1);
    assert.ok(await page.locator('[data-component-id^="ia-function-"]').count() > 0);

    await page.locator('.nav button[data-view="business-rules"]').click();
    await page.waitForTimeout(500);
    assert.equal(await page.locator("#br-table").count(), 1);
    assert.equal(await page.locator('[data-component-id="br-row-BR-01"]').count(), 1);

    await page.locator('.nav button[data-view="cr"]').click();
    await page.waitForTimeout(500);
    assert.equal(await page.locator("#cr-list").count(), 1);
    assert.equal(await page.locator("#cr-detail").count(), 1);

    await page.locator('.nav button[data-view="prototype"]').click();
    await page.waitForTimeout(1000);
    assert.equal(await page.locator("#prototype-iframe").count(), 1);
    const prototype = page.frames().find((frame) => frame.url().includes("smt-ratio-prototype"));
    assert.ok(prototype, "prototype iframe must load");
    assert.equal(await prototype.locator("#smt-sidebar").count(), 1);
    assert.ok(await prototype.locator('[data-component-id^="smt-case-row-"]').count() > 0);

    console.log("component ids smoke: PASS");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
