class CustomReporter {
  onBegin(config, suite) {
    console.log(`Starting test suite: ${suite.title}`);
  }

  onTestEnd(test, result) {
    console.log(`${test.title} - ${result.status}`);
  }

  onEnd() {
    console.log('Test Execution Completed');
  }
}

module.exports = CustomReporter;