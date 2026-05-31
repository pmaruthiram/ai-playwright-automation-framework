class SoftAssert {
  constructor() {
    this.errors = [];
  }

  async assert(condition, message) {
    try {
      if (!condition) throw new Error(message);
    } catch (err) {
      this.errors.push(err.message);
    }
  }

  assertAll() {
  if (this.errors.length > 0) {

    const formattedMessage = `
❌ Soft Assertion Failures (${this.errors.length}):

${this.errors
  .map((err, index) => `${index + 1}. ${err}`)
  .join('\n\n')}
`;

    throw new Error(formattedMessage);
  }
}
}

module.exports = SoftAssert;