const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const healingTracker = require("./utils/HealingTracker");

module.exports = async () => {

  console.log('🚀 Global Setup Started');
    healingTracker.resetReport();
    console.log("✅ Healing report reset complete");

  // ================================
  // 1️⃣ Validate Required ENV
  // ================================

  const requiredVars = ['BASE_URL'];
  requiredVars.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`❌ Missing required ENV variable: ${key}`);
    }
  });

  console.log(`🌍 Running tests in ENV: ${process.env.ENV || 'dev'}`);
  console.log(`🔗 Base URL: ${process.env.BASE_URL}`);

  // ================================
  // 2️⃣ Clean Old Reports
  // ================================

  const foldersToClean = ['allure-results', 'screenshots', 'logs'];

  foldersToClean.forEach(folder => {
    const folderPath = path.join(__dirname, folder);
    if (fs.existsSync(folderPath)) {
      fs.rmSync(folderPath, { recursive: true, force: true });
    }
    fs.mkdirSync(folderPath);
  });

  console.log('🧹 Cleaned old reports & logs');

  // ================================
  // 3️⃣ Optional: Generate Auth State
  // ================================

  if (process.env.GENERATE_AUTH === 'true') {

    console.log('🔐 Generating authentication state...');

    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(process.env.BASE_URL);

    await page.fill('#username', process.env.AUTH_USERNAME);
    await page.fill('#password', process.env.AUTH_PASSWORD);
    await page.click('#login');

    await page.waitForLoadState('networkidle');

    await page.context().storageState({ path: 'auth.json' });

    await browser.close();

    console.log('✅ Auth state saved to auth.json');
  }

  console.log('✅ Global Setup Completed');
};