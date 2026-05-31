const fs = require("fs");
const path = require("path");

class HealingAggregator {

  static mergeReports() {

    const dir = path.join(__dirname, "healing-output");

    if (!fs.existsSync(dir)) return null;

    const files = fs.readdirSync(dir);

    const finalStats = {
      total: 0,
      primary: 0,
      fallback: 0,
      failed: 0
    };

    for (const file of files) {

      const data = JSON.parse(
        fs.readFileSync(path.join(dir, file), "utf-8")
      );

      finalStats.total += data.total;
      finalStats.primary += data.primary;
      finalStats.fallback += data.fallback;
      finalStats.failed += data.failed;
    }

    const healingPercent =
      finalStats.total === 0
        ? 0
        : ((finalStats.fallback / finalStats.total) * 100).toFixed(2);

    return {
      ...finalStats,
      healingPercent: `${healingPercent}%`
    };
  }
}

module.exports = HealingAggregator;