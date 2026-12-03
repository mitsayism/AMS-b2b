const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const BASE_URL = "http://127.0.0.1:8770/";

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(4000);
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    await page.locator('.nav button[data-view="business-rules"]').click();
    await page.locator('[data-br-row="BR-01"]').click();
    await page.locator('[data-br-edit]').click();
    const metaFields = page.locator(".br-edit-meta label");
    assert.equal(await metaFields.count(), 3);
    for (let i = 0; i < 3; i += 1) {
      const box = await metaFields.nth(i).boundingBox();
      assert.ok(box && box.width >= 200, "edit metadata field must not collapse");
    }
    const editBody = await page.locator("[data-br-sidebar-body]").boundingBox();
    const editHeader = await page.locator(".br-edit-header").boundingBox();
    assert.ok(editBody && editHeader && editHeader.y >= editBody.y, "edit header must stay inside drawer");
    assert.ok(Number.parseFloat(await page.locator(".br-edit-title").evaluate((el) => getComputedStyle(el).fontSize)) <= 16);

    await page.locator('.nav button[data-view="prototype"]').click();
    await page.waitForTimeout(700);
    assert.ok(Number.parseFloat(await page.locator("#prototype-context > h2").evaluate((el) => getComputedStyle(el).fontSize)) <= 20);
    assert.ok(Number.parseFloat(await page.locator("#prototype-uc .proto-section-head h3").evaluate((el) => getComputedStyle(el).fontSize)) <= 16);
    assert.ok((await page.locator("#prototype-uc .proto-row > button").first().boundingBox()).height <= 50);
    assert.ok((await page.locator("#prototype-comments .proto-comment summary").first().boundingBox()).height <= 52);
    await page.getByRole("button", { name: "Thêm use case" }).click();
    assert.equal(await page.locator("[data-prototype-usecase-picker]").count(), 1);
    assert.equal(await page.locator("[data-prototype-usecase-search]").count(), 1);
    await page.locator("[data-prototype-usecase-search]").fill("UC-01");
    assert.ok(await page.locator("[data-prototype-usecase-option]").count() >= 1);
    await page.getByRole("button", { name: "Đóng" }).click();

    await page.locator('.nav button[data-view="ia"]').click();
    await page.waitForTimeout(500);
    assert.ok((await page.locator("#ia > .view-head").boundingBox()).height <= 90);
    assert.ok(Number.parseFloat(await page.locator("#ia > .view-head h1").evaluate((el) => getComputedStyle(el).fontSize)) <= 24);
    assert.ok((await page.locator("#ia-search").boundingBox()).height <= 48);
    assert.equal(await page.locator("#ia-filter-module").count(), 1);
    assert.equal(await page.locator("#ia-filter-status").count(), 1);
    assert.equal(await page.locator(".ia-view-switch").isVisible(), true);
    assert.equal(await page.getByRole("button", { name: "Cây", exact: true }).count(), 1);
    assert.equal(await page.getByRole("button", { name: "Excel", exact: true }).count(), 1);
    await page.locator(".ia-column-head .ia-header-filter-button").first().click();
    assert.equal(await page.locator(".ia-header-filter").count(), 1);
    await page.keyboard.press("Escape");
    await page.locator(".ia-column-head .ia-header-filter-button").nth(1).click();
    assert.equal(await page.locator(".ia-header-filter").count(), 1);

    await page.locator('.nav button[data-view="usecase"]').click();
    await page.waitForTimeout(500);
    assert.equal(await page.locator(".uc-detail").evaluate((el) => getComputedStyle(el).overflowY), "auto");
    assert.equal(await page.locator(".uc-right-rail").evaluate((el) => getComputedStyle(el).overflowY), "auto");

    for (const view of ["prototype", "usecase", "flow", "ia", "business-rules", "cr"]) {
      await page.locator(`.nav button[data-view="${view}"]`).click();
      await page.waitForTimeout(150);
      const head = view === "usecase"
        ? page.locator("#usecase .uc-top-bar")
        : page.locator(`#${view} > .view-head`);
      assert.equal(await head.count(), 1);
      assert.ok((await head.boundingBox()).height <= 90, `${view} header must use shared height`);
      assert.ok(Number.parseFloat(await head.locator("h1").first().evaluate((el) => getComputedStyle(el).fontSize)) <= 24, `${view} title must use shared scale`);
    }

    console.log("comment fixes smoke: PASS");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
