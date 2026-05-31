const fs = require('fs');
const path = require('path');
const logger = require('./Logger');

class TestDataLoader {

  // Cache to avoid reading file multiple times
  static _cache = {};

  /**
   * Load JSON file from test-data folder
   * @param {string} fileName
   */
  static load(fileName) {

    if (this._cache[fileName]) {
      return this._cache[fileName];
    }

    const filePath = path.join(__dirname, '..', 'test-data', fileName);

    if (!fs.existsSync(filePath)) {
      throw new Error(`❌ Test data file not found: ${filePath}`);
    }

    try {
      const rawData = fs.readFileSync(filePath, 'utf-8');
      const parsedData = JSON.parse(rawData);

      this._cache[fileName] = parsedData;

      logger.info(`Loaded test data file: ${fileName}`);

      return parsedData;

    } catch (error) {
      logger.error(`Failed to parse ${fileName}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get environment specific data
   * Automatically reads ENV from .env
   * @param {string} fileName
   */
  static getEnvData(fileName) {

    const env = (process.env.ENV || 'dev').trim();
    const data = this.load(fileName);

    if (!data[env]) {
      throw new Error(`❌ Environment '${env}' not found in ${fileName}`);
    }

    return data[env];
  }

  /**
   * Get nested value using dot notation
   * Example:
   * getValue('loginData.json', 'dev.validUsers.standardUser')
   */
  static getValue(fileName, keyPath) {

    const data = this.load(fileName);
    const keys = keyPath.split('.');

    let result = data;

    for (const key of keys) {
      if (result[key] === undefined) {
        throw new Error(`❌ Key '${keyPath}' not found in ${fileName}`);
      }
      result = result[key];
    }

    return result;
  }

  /**
   * Clear cache (useful if file updated during runtime)
   */
  static clearCache() {
    this._cache = {};
    logger.info('Test data cache cleared');
  }

}

module.exports = TestDataLoader;