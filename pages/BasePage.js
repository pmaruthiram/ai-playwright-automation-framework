const SmartWait = require("../utils/Wait");
const logger = require("../utils/Logger");
const { expect } = require("@playwright/test");
const SmartLocator = require("../utils/SmartLocator");

class BasePage {
  constructor(page) {
    this.page = page;
    this.smartLocator = new SmartLocator(page);
  }

    /* ===================================================
     Navigation Methods
  =================================================== */

  async navigate(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async reloadPage() {
    await this.page.reload();
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }



  /* ===================================================
     🔥 INTERNAL LOCATOR RESOLVER (Hybrid Support)
  =================================================== */

  async _resolve(locatorOrKey) {
    if (typeof locatorOrKey === "string") {
      return await this.smartLocator.find(locatorOrKey);
    }
    return locatorOrKey; // already Playwright locator
  }

  async _perform(action, stepName) {
    await SmartWait.retry(async () => {
      logger.info(stepName);
      await action();
    });
  }

  /* ===============================
     CLICK METHODS
  ================================ */

  async click(locatorOrKey, options = {}, stepName = "Click Action") {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.click(options), stepName);
  }

  async doubleClick(locatorOrKey, stepName = "Double Click Action") {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.dblclick(), stepName);
  }

  async rightClick(locatorOrKey, stepName = "Right Click Action") {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.click({ button: "right" }), stepName);
  }

  /* ===============================
     INPUT METHODS
  ================================ */

  async fill(locatorOrKey, text, stepName = "Fill Action") {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.fill(text), `${stepName}: ${text}`);
  }

  async type(locatorOrKey, text) {
    const locator = await this._resolve(locatorOrKey);
    await locator.type(text);
  }

  async clear(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await locator.clear();
  }

  async pressKey(locatorOrKey, key) {
    const locator = await this._resolve(locatorOrKey);
    await locator.press(key);
  }

  async uploadFile(locatorOrKey, filePath) {
    const locator = await this._resolve(locatorOrKey);
    await locator.setInputFiles(filePath);
  }

  /* ===============================
     GETTERS
  ================================ */

  async getText(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    return await locator.textContent();
  }

  async getAllTexts(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    return await locator.allInnerTexts();
  }

  async getAttribute(locatorOrKey, attribute) {
    const locator = await this._resolve(locatorOrKey);
    return await locator.getAttribute(attribute);
  }

  async getCount(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    return await locator.count();
  }

  /* ===============================
     DROPDOWN
  ================================ */

  async selectByValue(locatorOrKey, value) {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.selectOption({ value }), `Select value: ${value}`);
  }

  async selectByLabel(locatorOrKey, label) {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.selectOption({ label }), `Select label: ${label}`);
  }

  async selectByIndex(locatorOrKey, index) {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.selectOption({ index }), `Select index: ${index}`);
  }

  /* ===============================
     ADVANCED ACTIONS
  ================================ */

  async hover(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await this._perform(() => locator.hover(), "Hover action");
  }

  async dragAndDrop(sourceKey, targetKey) {
    const source = await this._resolve(sourceKey);
    const target = await this._resolve(targetKey);
    await this._perform(() => source.dragTo(target), "Drag and Drop");
  }

  async jsClick(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await locator.evaluate(el => el.click());
  }

  /* ===============================
     WAITS (Auto-Waiting)
  ================================ */

  async waitForVisible(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toBeVisible();
  }

  async waitForHidden(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toBeHidden();
  }

  async waitForText(locatorOrKey, text) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toHaveText(text);
  }

  /* ===============================
     ASSERTIONS
  ================================ */

  async verifyText(locatorOrKey, expectedText) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toHaveText(expectedText);
  }

  async verifyContainsText(locatorOrKey, expectedText) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toContainText(expectedText);
  }

  async verifyVisible(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toBeVisible();
  }

  async verifyDisabled(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toBeDisabled();
  }

  async verifyChecked(locatorOrKey) {
    const locator = await this._resolve(locatorOrKey);
    await expect(locator).toBeChecked();
  }

  /* ===============================
     SCREENSHOT
  ================================ */

  async takeElementScreenshot(locatorOrKey, filePath) {
    const locator = await this._resolve(locatorOrKey);
    await locator.screenshot({ path: filePath });
  }
}

module.exports = BasePage;