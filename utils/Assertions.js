const { expect } = require('@playwright/test');

class Assertions {

  /* ============================================================
     🧠 CORE ASSERTION WRAPPERS
  ============================================================ */

  static async hardAssert(callback, message = "Assertion Failed") {
    try {
      await callback();
    } catch (error) {
      console.error(`❌ HARD ASSERTION FAILED: ${message}`);
      throw error;
    }
  }

  static async softAssert(callback, message = "Soft Assertion Failed") {
    try {
      await callback();
    } catch (error) {
      console.warn(`⚠️ SOFT ASSERTION FAILED: ${message}`);
    }
  }

  /* ============================================================
     🌐 UI ASSERTIONS
  ============================================================ */

  static async isVisible(locator, message = "Element not visible") {
    await this.hardAssert(async () => {
      await expect(locator).toBeVisible();
    }, message);
  }

  static async isHidden(locator, message = "Element should be hidden") {
    await this.hardAssert(async () => {
      await expect(locator).toBeHidden();
    }, message);
  }

  static async hasText(locator, expectedText, message = "Text mismatch") {
    await this.hardAssert(async () => {
      await expect(locator).toHaveText(expectedText);
    }, message);
  }

  static async containsText(locator, expectedText, message = "Text not found") {
    await this.hardAssert(async () => {
      await expect(locator).toContainText(expectedText);
    }, message);
  }

  static async hasAttribute(locator, attr, value, message = "Attribute mismatch") {
    await this.hardAssert(async () => {
      await expect(locator).toHaveAttribute(attr, value);
    }, message);
  }

  static async isEnabled(locator, message = "Element not enabled") {
    await this.hardAssert(async () => {
      await expect(locator).toBeEnabled();
    }, message);
  }

  static async isDisabled(locator, message = "Element not disabled") {
    await this.hardAssert(async () => {
      await expect(locator).toBeDisabled();
    }, message);
  }

  static async isChecked(locator, message = "Checkbox not checked") {
    await this.hardAssert(async () => {
      await expect(locator).toBeChecked();
    }, message);
  }

  static async hasValue(locator, value, message = "Value mismatch") {
    await this.hardAssert(async () => {
      await expect(locator).toHaveValue(value);
    }, message);
  }

  static async urlContains(page, partialUrl, message = "URL mismatch") {
    await this.hardAssert(async () => {
      await expect(page).toHaveURL(new RegExp(partialUrl));
    }, message);
  }

  static async titleIs(page, expectedTitle, message = "Title mismatch") {
    await this.hardAssert(async () => {
      await expect(page).toHaveTitle(expectedTitle);
    }, message);
  }

  /* ============================================================
     🔁 RETRYABLE UI ASSERTION (FLAKY PROTECTION)
  ============================================================ */

  static async retryAssert(callback, retries = 3, delay = 1000) {
    for (let i = 0; i < retries; i++) {
      try {
        await callback();
        return;
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise(res => setTimeout(res, delay));
      }
    }
  }

  /* ============================================================
     🌍 API ASSERTIONS
  ============================================================ */

  static statusCode(response, expectedStatus) {
    expect(response.status()).toBe(expectedStatus);
  }

  static async responseBodyContains(response, expectedValue) {
    const body = await response.text();
    expect(body).toContain(expectedValue);
  }

  static async responseJsonContains(response, key, value) {
    const json = await response.json();
    expect(json[key]).toBe(value);
  }

  static async responseHasProperty(response, property) {
    const json = await response.json();
    expect(json).toHaveProperty(property);
  }

  static async responseTimeLessThan(response, maxTimeMs) {
    expect(response.request().timing().responseEnd)
      .toBeLessThan(maxTimeMs);
  }

  /* ============================================================
     📦 JSON SCHEMA VALIDATION
  ============================================================ */

  static async matchSchema(response, schema) {
    const Ajv = require("ajv");
    const ajv = new Ajv();
    const validate = ajv.compile(schema);

    const data = await response.json();
    const valid = validate(data);

    if (!valid) {
      console.error(validate.errors);
      throw new Error("Schema validation failed");
    }
  }

  /* ============================================================
     🔢 GENERIC DATA ASSERTIONS
  ============================================================ */

  static equals(actual, expected, message = "Values not equal") {
    expect(actual).toBe(expected);
  }

  static notEquals(actual, expected, message = "Values should not match") {
    expect(actual).not.toBe(expected);
  }

  static greaterThan(actual, value) {
    expect(actual).toBeGreaterThan(value);
  }

  static lessThan(actual, value) {
    expect(actual).toBeLessThan(value);
  }

  static contains(collection, value) {
    expect(collection).toContain(value);
  }

  static arrayLength(array, expectedLength) {
    expect(array.length).toBe(expectedLength);
  }

  static isTrue(value) {
    expect(value).toBeTruthy();
  }

  static isFalse(value) {
    expect(value).toBeFalsy();
  }

}

module.exports = Assertions;