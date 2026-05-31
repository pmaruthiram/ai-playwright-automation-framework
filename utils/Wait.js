const logger = require('./Logger');

class Wait {
  static async retry(action, retries = 3, delay = 1000) {
    for (let i = 1; i <= retries; i++) {
      try {
        logger.info(`Attempt ${i}`);
        return await action();
      } catch (error) {
        logger.warn(`Retry ${i} failed`);
        if (i === retries) throw error;
        await new Promise(res => setTimeout(res, delay));
      }
    }
  }

  static async click(locator) {
    return this.retry(async () => {
      await locator.waitFor({ state: 'visible' });
      await locator.click();
    });
  }

  static async type(locator, text) {
    return this.retry(async () => {
      await locator.waitFor({ state: 'visible' });
      await locator.fill(text);
    });
  }
}

module.exports = Wait;