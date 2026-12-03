const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const BASE_URL = "http://127.0.0.1:8770/";

async function pickCenter(page, locator) {
  const box = await locator.boundingBox();
  assert.ok(box, "target component must be visible");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.up();
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(3000);
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    if (await page.locator("#dc-panel").isHidden()) await page.locator("#dc-toggle").click();
    const item = page.locator("#dc-list article").first();
    assert.ok((await item.locator("p").textContent()).trim().length > 0);
    assert.equal(await item.locator("small").count(), 0);
    assert.equal(await item.getByRole("button", { name: "Đến vị trí" }).count(), 1);
    const businessRuleComment = page.locator("#dc-list article").filter({ hasText: "chế độ sửa đang bị co lại khiến nhiều text bị cắt" });
    if (await businessRuleComment.count()) {
      await businessRuleComment.first().getByRole("button", { name: "Đến vị trí" }).click();
      await page.waitForTimeout(450);
      assert.equal(await page.locator("#dc-panel").isHidden(), true);
      assert.equal(await page.locator("#business-rules").isVisible(), true);
    }

    if (await page.locator("#dc-panel").isHidden()) await page.locator("#dc-toggle").click();
    await page.locator("#dc-pick").click();
    await pickCenter(page, page.locator('button[data-view="usecase"]'));
    assert.match(await page.locator("#dc-location").textContent(), /Button/);
    assert.doesNotMatch(await page.locator("#dc-location").textContent(), /Use case/);
    await page.locator("#dc-cancel").click();

    await page.locator('button[data-view="overview"]').click();
    await page.locator("#dc-pick").click();
    const card = page.locator("article.card").first();
    const cardBox = await card.boundingBox();
    const cardText = card.locator("p");
    const textBox = await cardText.boundingBox();
    assert.ok(cardBox && textBox, "card and card text must be visible");
    await page.mouse.move(textBox.x + textBox.width / 2, textBox.y + textBox.height / 2);
    const hoverBox = await page.locator("#dc-hover").boundingBox();
    assert.ok(hoverBox, "hover outline must be visible");
    assert.ok(Math.abs(hoverBox.width - cardBox.width) < 2, "outline must cover the card");
    assert.ok(Math.abs(hoverBox.height - cardBox.height) < 2, "outline must cover the card");
    await page.keyboard.press("Escape");

    await page.locator('button[data-view="business-rules"]').click();
    await page.waitForTimeout(450);
    if (await page.locator("#dc-panel").isHidden()) await page.locator("#dc-toggle").click();
    await page.locator("#dc-pick").click();
    const rule = page.locator('[data-component-id="br-row-BR-01"]');
    const ruleText = rule.locator(".br-description");
    const ruleBox = await rule.boundingBox();
    const ruleTextBox = await ruleText.boundingBox();
    assert.ok(ruleBox && ruleTextBox, "business rule row must be visible");
    await page.mouse.move(ruleTextBox.x + ruleTextBox.width / 2, ruleTextBox.y + ruleTextBox.height / 2);
    await page.waitForTimeout(50);
    const ruleHoverBox = await page.locator("#dc-hover").evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return { hidden: element.hidden, width: rect.width, height: rect.height };
    });
    assert.equal(ruleHoverBox.hidden, false, "semantic component outline must be visible");
    assert.ok(ruleHoverBox.width > 0 && ruleHoverBox.height > 0, "semantic component outline must have size");
    assert.ok(Math.abs(ruleHoverBox.width - ruleBox.width) < 2, "semantic outline must cover the rule row");
    assert.ok(Math.abs(ruleHoverBox.height - ruleBox.height) < 2, "semantic outline must cover the rule row height");
    await page.keyboard.press("Escape");

    await page.locator('button[data-view="prototype"]').click();
    await page.waitForTimeout(700);
    if (await page.locator("#dc-panel").isHidden()) await page.locator("#dc-toggle").click();
    await page.locator("#dc-pick").click();
    const prototype = page.frames().find((frame) => frame.url().includes("smt-ratio-prototype"));
    assert.ok(prototype, "prototype iframe must be available for design comment picking");
    const sidebar = prototype.locator("#smt-sidebar");
    await sidebar.hover();
    assert.equal(await prototype.locator('[data-design-picker-hover]').count(), 1, "iframe hover outline must be visible");
    await sidebar.click();
    assert.match(await page.locator("#dc-location").textContent(), /prototype.*SMT Ratio navigation/i);
    await page.locator("#dc-cancel").click();
    console.log("design comments smoke: PASS");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
