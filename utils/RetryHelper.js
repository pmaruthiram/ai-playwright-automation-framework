const logger = require('./Logger');

class RetryHelper {

  /**
   * Generic retry wrapper
   * @param {Function} action - async function to execute
   * @param {Object} options
   */
  static async retry(action, options = {}) {

    const {
      retries = parseInt(process.env.RETRY_COUNT) || 3,
      delay = parseInt(process.env.RETRY_DELAY) || 1000,
      backoff = false,
      stepName = 'Retry Action'
    } = options;

    let lastError;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        logger.info(`[${stepName}] Attempt ${attempt}/${retries}`);
        return await action();
      } catch (error) {

        lastError = error;

        logger.warn(
          `[${stepName}] Failed attempt ${attempt}: ${error.message}`
        );

        if (attempt === retries) {
          logger.error(`[${stepName}] All retries exhausted`);
          throw lastError;
        }

        const waitTime = backoff ? delay * attempt : delay;

        await this._wait(waitTime);
      }
    }
  }

  /**
   * Retry assertion until timeout
   */
  static async retryAssertion(assertionFn, options = {}) {

    const {
      timeout = 5000,
      interval = 500,
      stepName = 'Retry Assertion'
    } = options;

    const endTime = Date.now() + timeout;
    let lastError;

    while (Date.now() < endTime) {
      try {
        await assertionFn();
        return;
      } catch (error) {
        lastError = error;
        logger.warn(`[${stepName}] Retrying assertion...`);
        await this._wait(interval);
      }
    }

    logger.error(`[${stepName}] Assertion failed after timeout`);
    throw lastError;
  }

  /**
   * Retry API request
   */
  static async retryApi(apiCallFn, options = {}) {

    return this.retry(async () => {
      const response = await apiCallFn();

      if (!response.ok()) {
        throw new Error(`API failed with status ${response.status()}`);
      }

      return response;
    }, {
      ...options,
      stepName: options.stepName || 'Retry API Call'
    });
  }

  /**
   * Private wait helper
   */
  static async _wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

}

module.exports = RetryHelper;