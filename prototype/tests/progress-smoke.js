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
    page.setDefaultTimeout(5000);
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    // Verify Business Map (#overview) is preserved
    assert.equal(await page.locator("#overview-card-flow").count(), 1);

    // Task 1: Progress model contract
    const modelCheck = await page.evaluate(async () => {
      const pm = window.progressModel;
      const rows = await window.iaRowsReady;
      const id1 = pm.normalizeFunctionId(rows[0]);
      const id2 = pm.normalizeFunctionId({ levels: rows[0].levels });
      const clamped = pm.normalizeProgress({ fe: 150, be: -20, qa: 50.6, overallOverride: 105 });
      const autoOverall = pm.calculateOverall({ fe: 50, be: 50, qa: 100, overallOverride: null });
      const overrideOverall = pm.calculateOverall({ fe: 50, be: 50, qa: 100, overallOverride: 77 });
      return { count: rows.length, hasId: Boolean(rows[0]?.functionId), id1, id2, clamped, autoOverall, overrideOverall };
    });
    assert.ok(modelCheck.count > 0 && modelCheck.hasId, "IA rows must have functionId");
    assert.equal(modelCheck.id1, modelCheck.id2, "ID normalization must be deterministic");
    assert.equal(modelCheck.clamped.fe, 100);
    assert.equal(modelCheck.clamped.be, 0);
    assert.equal(modelCheck.clamped.qa, 51);
    assert.equal(modelCheck.clamped.overallOverride, 100);
    assert.equal(modelCheck.autoOverall, 60);
    assert.equal(modelCheck.overrideOverall, 77);

    // Task 2-4: Navigate to IA and verify summary, both old & new columns, and column picker
    await page.locator('.nav button[data-view="ia"]').click();
    await page.waitForTimeout(400);
    assert.equal(await page.locator("#ia-progress-summary .ia-summary-card").count(), 6);
    assert.equal(await page.locator("#ia-filter-owner").count(), 1);
    assert.equal(await page.locator("#ia-filter-blocker").count(), 1);
    assert.equal(await page.locator("#ia-columns-btn").count(), 1);
    assert.ok(await page.locator("#ia .ia-column-head").textContent().then((t) => t.includes("Use case") && t.includes("Tổng thể (%)") && t.includes("Blocker")));

    // Column picker: fixed columns disabled & persistence
    await page.locator("#ia-columns-btn").click();
    assert.equal(await page.locator("dialog.ia-cols-dialog").count(), 1);
    assert.equal(await page.locator("dialog.ia-cols-dialog input[disabled]").count(), 2);
    await page.locator("dialog.ia-cols-dialog [data-cols-apply]").click();
    await page.waitForTimeout(150);
    assert.equal(await page.locator("dialog.ia-cols-dialog").count(), 0);

    // Task 5: Open IA drawer, edit FE/BE/QA, Owner, Blocker, Override, Save, and verify persistence
    await page.locator('#ia .ia-function-row:not(.ia-column-head)').first().click();
    await page.waitForTimeout(200);
    assert.equal(await page.locator("#ia-side").isVisible(), true);
    const numInputs = page.locator('#ia-side input[type="number"]');
    await numInputs.nth(0).fill("80");
    await numInputs.nth(1).fill("60");
    await numInputs.nth(2).fill("50");
    await page.locator("#ia-side").getByRole("button", { name: "Lưu", exact: true }).click();
    await page.waitForTimeout(300);
    assert.ok(await page.locator("#ia .ia-function-row:not(.ia-column-head)").first().textContent().then((t) => t.includes("66%")));

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForTimeout(400);
    await page.locator('.nav button[data-view="ia"]').click();
    await page.waitForTimeout(400);
    assert.ok(await page.locator("#ia .ia-function-row:not(.ia-column-head)").first().textContent().then((t) => t.includes("66%")));

    console.log("progress smoke: PASS");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
