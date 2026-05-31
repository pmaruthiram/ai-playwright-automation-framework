const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const healingTracker = require("./utils/HealingTracker");

module.exports = async () => {

  console.log('🛑 Global Teardown Started');
  

  // ================================
  // 1️⃣ Generate Allure Report
  // ================================

  if (fs.existsSync('allure-results')) {

    console.log('📊 Generating Allure Report...');

    exec('allure generate ./allure-results --clean', (err) => {
      if (err) {
        console.error('❌ Failed to generate Allure report');
      } else {
        console.log('✅ Allure Report Generated');
      }
    });
  }

  // ================================
  // 2️⃣ Archive Logs (Optional)
  // ================================

  const logsPath = path.join(__dirname, 'logs');

  if (fs.existsSync(logsPath)) {
    console.log('🗂 Logs available at:', logsPath);
  }

  // ================================
  // 3️⃣ Optional: Send Slack Notification
  // ================================

  if (process.env.SLACK_WEBHOOK) {

    const https = require('https');

    const data = JSON.stringify({
      text: `✅ Playwright Execution Completed for ENV: ${process.env.ENV || 'dev'}`
    });

    const url = new URL(process.env.SLACK_WEBHOOK);

    const options = {
      hostname: url.hostname,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = https.request(options);
    req.write(data);
    req.end();
    
  }

  healingTracker.generateReport();

  // copy aggregated report into allure-results so the HTML report can show it
  const globalReportPath = path.join(__dirname, 'utils', 'healing-output', 'healing-report.json');
  if (fs.existsSync(globalReportPath)) {
    const dest = path.join(__dirname, 'allure-results', 'global-healing-report.json');
    try {
      fs.copyFileSync(globalReportPath, dest);
      console.log('📎 Global healing report attached to allure-results');
    } catch (err) {
      console.error('❌ Failed to copy global healing report:', err);
    }
  }

  console.log('✅ Global Teardown Completed');
};