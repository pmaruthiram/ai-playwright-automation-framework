const fs = require('fs');
const path = require('path');

class HealingTracker {

  constructor() {
    // cumulative stats across the whole worker
    this.stats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };

    // stats for the current test only
    this.testStats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };

    this.outputDir = path.join(__dirname, "healing-output");

    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
  }

  resetReport() {
    // clear both cumulative and per-test stats
    this.stats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };
    this.testStats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };

    const files = fs.readdirSync(this.outputDir);

    for (const file of files) {
      fs.unlinkSync(path.join(this.outputDir, file));
    }
  }

  getReport() {
    return this.stats;
  }

  getTestReport() {
    return this.testStats;
  }

  resetTestStats() {
    this.testStats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };
  }

  recordFallback(locatorKey, fallback) {
    this.stats.fallback++;
    this.stats.total++;
    this.testStats.fallback++;
    this.testStats.total++;
  }

  recordPrimary(locatorKey) {
    this.stats.primary++;
    this.stats.total++;
    this.testStats.primary++;
    this.testStats.total++;
  }

  recordFailure(locatorKey) {
    this.stats.failed++;
    this.stats.total++;
    this.testStats.failed++;
    this.testStats.total++;
  }

  flush(workerIndex) {
    const fileName = `healing-stats-worker-${workerIndex}.json`;
    const filePath = path.join(this.outputDir, fileName);
    fs.writeFileSync(filePath, JSON.stringify(this.stats, null, 2));
  }

  generateReport() {
    const files = fs.readdirSync(this.outputDir).filter(file => file.startsWith('healing-stats-worker-') && file.endsWith('.json'));
    const aggregatedStats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };

    for (const file of files) {
      const filePath = path.join(this.outputDir, file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      aggregatedStats.total += data.total;
      aggregatedStats.primary += data.primary;
      aggregatedStats.fallback += data.fallback;
      aggregatedStats.failed += data.failed;
    }

    const reportPath = path.join(this.outputDir, 'healing-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(aggregatedStats, null, 2));
  }
}

module.exports = new HealingTracker();