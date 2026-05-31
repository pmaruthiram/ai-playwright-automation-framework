// globalTeardown.js

const fs = require("fs");
const path = require("path");
const HealingAggregator = require("./utils/HealingAggregator");

module.exports = async () => {

  const summary = HealingAggregator.mergeReports();
  if (!summary) return;

  const outputPath = path.join(
    __dirname,
    "allure-results",
    "healing-summary.json"
  );

  fs.writeFileSync(
    outputPath,
    JSON.stringify(summary, null, 2)
  );
};