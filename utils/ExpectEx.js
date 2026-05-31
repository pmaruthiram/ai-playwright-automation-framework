const { expect } = require('@playwright/test');

class ExpectEx {

  constructor(contextOrResponse) {
    this.context = null;
    this.response = null;
    this.locatorOrKey = null;

    if (contextOrResponse && typeof contextOrResponse.status === "function") {
      this.response = contextOrResponse;
    } else {
      this.context = contextOrResponse;
    }
  }

  /* ============================================================
     🔍 SMART LOCATOR RESOLUTION
  ============================================================ */

  element(locatorOrKey) {
    if (!this.context) {
      throw new Error("Context required for element assertions");
    }

    this.locatorOrKey = locatorOrKey;
    return this; // 🔥 IMPORTANT: return instance, NOT Promise
  }

  async _resolveLocator() {
    if (!this.locatorOrKey) {
      throw new Error("No locator provided");
    }

    if (typeof this.locatorOrKey === "string") {
      if (typeof this.context._resolve !== "function") {
        throw new Error("_resolve() missing in context");
      }
      return await this.context._resolve(this.locatorOrKey);
    }

    return this.locatorOrKey;
  }

  /* ============================================================
     🌐 UI ASSERTIONS
  ============================================================ */

  async toBeVisible() {
    const locator = await this._resolveLocator();
    await expect(locator).toBeVisible();
  }

  async toBeHidden() {
    const locator = await this._resolveLocator();
    await expect(locator).toBeHidden();
  }

  async toHaveText(text) {
    const locator = await this._resolveLocator();
    await expect(locator).toHaveText(text);
  }

  async toContainText(text) {
    const locator = await this._resolveLocator();
    await expect(locator).toContainText(text);
  }

  async toHaveAttribute(attr, value) {
    const locator = await this._resolveLocator();
    await expect(locator).toHaveAttribute(attr, value);
  }

  async toBeEnabled() {
    const locator = await this._resolveLocator();
    await expect(locator).toBeEnabled();
  }

  async toBeDisabled() {
    const locator = await this._resolveLocator();
    await expect(locator).toBeDisabled();
  }

  async toBeChecked() {
    const locator = await this._resolveLocator();
    await expect(locator).toBeChecked();
  }

  async toHaveValue(value) {
    const locator = await this._resolveLocator();
    await expect(locator).toHaveValue(value);
  }

  async toHaveCount(count) {
    const locator = await this._resolveLocator();
    await expect(locator).toHaveCount(count);
  }

  /* ============================================================
     🌍 PAGE ASSERTIONS
  ============================================================ */

  async urlContains(partial) {
    await expect(this.context.page || this.context)
      .toHaveURL(new RegExp(partial));
  }

  async titleIs(title) {
    await expect(this.context.page || this.context)
      .toHaveTitle(title);
  }

  /* ============================================================
     🌍 API ASSERTIONS
  ============================================================ */

  async toHaveStatus(status) {
    if (!this.response) {
      throw new Error("API response required");
    }
    expect(this.response.status()).toBe(status);
  }

  async toContainBody(value) {
    const body = await this.response.text();
    expect(body).toContain(value);
  }

  async toHaveJsonProperty(key, value) {
    const json = await this.response.json();
    expect(json[key]).toBe(value);
  }
}

module.exports = { ExpectEx };