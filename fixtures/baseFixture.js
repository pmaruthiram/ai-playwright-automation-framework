const base = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const TestDataLoader = require('../utils/TestDataLoader');
const logger = require('../utils/Logger');
const healingTracker = require('../utils/HealingTracker');
const SoftAssert = require('../utils/SoftAssert');
const logger = require('../utils/Logger');

const fs = require('fs');
const path = require('path');

exports.test = base.test.extend({

  // 🔹 Custom Page Objects
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // 🔹 Soft Assertions
  softAssert: async ({}, use) => {
    await use(new SoftAssert());
  },

  // 🔹 API Request Context
  apiContext: async ({ request }, use) => {
    await use(request);
  },

  // e.g. if you want a HomePage instance everywhere
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  // or a shared loader/logger/healingTracker, etc.
  testData: async ({}, use) => {
    await use(TestDataLoader);
  },

  logger: async ({}, use) => {
    await use(logger);
  },

  healingTracker: async ({}, use) => {
    await use(healingTracker);
  }

});

exports.expect = base.expect;


/* ======================================================
   GLOBAL HOOKS
====================================================== */

// Before each test
exports.test.beforeEach(async ({ page }, testInfo) => {
  logger.info(`Starting Test: ${testInfo.title}`);

  await page.context().clearCookies();

  // Optional: Navigate automatically
  if (process.env.AUTO_NAVIGATE === 'true') {
    await page.goto(process.env.BASE_URL);
  }
});

// After each test
exports.test.afterEach(async ({ page }, testInfo) => {

  const screenshotDir = path.join(__dirname, '../screenshots');

  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir);
  }

  if (testInfo.status !== testInfo.expectedStatus) {

    const screenshotPath = `screenshots/${testInfo.title}.png`;

    await page.screenshot({ path: screenshotPath, fullPage: true });

    logger.error(`Test Failed: ${testInfo.title}`);

    await testInfo.attach('screenshot', {
      path: screenshotPath,
      contentType: 'image/png'
    });

  }

  logger.info(`Finished Test: ${testInfo.title}`);
});