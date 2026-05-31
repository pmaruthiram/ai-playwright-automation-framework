const { test } = require('@playwright/test');
const { allure } = require('allure-playwright');
const healingTracker = require('./HealingTracker');

/* ===============================================
   🧪 Attach Healing Report After Each Test
=============================================== */
test.afterEach(async () => {

  const report = healingTracker.getTestReport();

  await allure.attachment(
    'Smart Locator Healing Report (Test Level)',
    JSON.stringify(report, null, 2),
    'application/json'
  );

  // reset per-test stats so next test starts fresh
  healingTracker.resetTestStats();
});


/* ===============================================
   📊 Attach Healing Dashboard Summary (Worker Level)
   (cumulative stats for the current worker; separate worker processes
    will each attach their own summary)
=============================================== */
test.afterAll(async () => {

  const summary = healingTracker.getReport();

  await allure.attachment(
    'Smart Locator Healing Dashboard Summary (Worker Level)',
    JSON.stringify(summary, null, 2),
    'application/json'
  );

  // also attach global report if available
  const fs = require('fs');
  const path = require('path');
  const globalPath = path.join(__dirname, 'healing-output', 'healing-report.json');
  if (fs.existsSync(globalPath)) {
    const globalReport = fs.readFileSync(globalPath, 'utf8');
    await allure.attachment(
      'Smart Locator Healing Dashboard Summary (Global)',
      globalReport,
      'application/json'
    );
  }
});