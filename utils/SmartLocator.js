const fs = require("fs");
const path = require("path");
const logger = require("./Logger");
const healingTracker = require("./HealingTracker");

class SmartLocator {
  constructor(page, testInfo = null, options = {}) {
    this.page = page;
    this.testInfo = testInfo; // optional (safe for parallel)
    this.timeout = options.timeout || 1500;

    this.repoPath = path.join(__dirname, "LocatorRepository.json");

    this.locators = JSON.parse(
      fs.readFileSync(this.repoPath, "utf-8")
    );
  }

  /* =====================================================
     🔍 PUBLIC METHOD
  ===================================================== */

  async find(locatorKey) {
    const locatorData = this.locators[locatorKey];

    if (!locatorData) {
      healingTracker.recordFailure(locatorKey);
      throw new Error(`Locator key '${locatorKey}' not found in repository`);
    }

    const { primary, fallbacks = [] } = locatorData;

    logger.info(`Resolving locator: ${locatorKey}`);
    await this._attachLog(`Resolving locator: ${locatorKey}`);

    // ===============================
    // 1️⃣ Try PRIMARY
    // ===============================
    let locator = await this._trySelector(primary);

    if (locator) {
      logger.info(`Primary locator used for: ${locatorKey}`);
      healingTracker.recordPrimary(locatorKey);

      await this._attachLog(`Primary locator used for: ${locatorKey}`);

      return locator;
    }

    // ===============================
    // 2️⃣ Try FALLBACKS
    // ===============================
    for (const fallback of fallbacks) {
      locator = await this._trySelector(fallback);

      if (locator) {
        logger.warn(
          `Fallback locator used for: ${locatorKey} → ${fallback}`
        );

        healingTracker.recordFallback(locatorKey, fallback);

        await this._attachLog(
          `Self-healing applied for: ${locatorKey}\nFallback used: ${fallback}`
        );

        return locator;
      }
    }

    // ===============================
    // 3️⃣ TOTAL FAILURE
    // ===============================
    logger.error(`All locators failed for key: ${locatorKey}`);
    healingTracker.recordFailure(locatorKey);

    await this._attachLog(`Healing failed for: ${locatorKey}`);

    throw new Error(`All locators failed for key: ${locatorKey}`);
  }

  /* =====================================================
     🧠 PRIVATE HELPERS
  ===================================================== */

  async _trySelector(selector) {
    try {
      const locator = this._buildLocator(selector);

      await locator.first().waitFor({
        state: "attached",
        timeout: this.timeout,
      });

      return locator;
    } catch (error) {
      return null;
    }
  }

  _buildLocator(selector) {

    // ===============================
    // 🎯 ROLE ENGINE
    // role=button[name='Login']
    // ===============================
    if (selector.toLowerCase().startsWith("role=")) {
      const roleMatch = selector.match(
        /role=(\w+)\[name=['"](.+?)['"]\]/i
      );

      if (roleMatch) {
        const [, role, name] = roleMatch;
        return this.page.getByRole(role, { name });
      }
    }

    // ===============================
    // 🏷 PLACEHOLDER
    // ===============================
    if (selector.startsWith("placeholder=")) {
      const value = selector.replace("placeholder=", "");
      return this.page.getByPlaceholder(value);
    }

    // ===============================
    // 🏷 LABEL
    // ===============================
    if (selector.startsWith("label=")) {
      const value = selector.replace("label=", "");
      return this.page.getByLabel(value);
    }

    // ===============================
    // 📝 TEXT
    // ===============================
    if (selector.startsWith("text=")) {
      return this.page.getByText(selector.replace("text=", ""));
    }

    // ===============================
    // 🆔 TESTID
    // ===============================
    if (selector.startsWith("testid=")) {
      const value = selector.replace("testid=", "");
      return this.page.getByTestId(value);
    }

    // ===============================
    // 🌐 DEFAULT (CSS / XPath)
    // ===============================
    return this.page.locator(selector);
  }

  /* =====================================================
     📎 SAFE TEST ATTACHMENT (Parallel Safe)
  ===================================================== */

  async _attachLog(message) {
    if (!this.testInfo) return;

    try {
      await this.testInfo.attach("SmartLocator", {
        body: message,
        contentType: "text/plain",
      });
    } catch (e) {
      // never break test because of reporting
      logger.warn("SmartLocator reporting skipped.");
    }
  }
}

module.exports = SmartLocator;