const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class OrderPage extends BasePage {
  constructor(page) {
    super(page);

    // Order placement locators
    this.countryDropdown = "countryDropdown";
    this.agreeTermsCheckbox = "agreeTermsCheckbox";
    this.proceedFinalButton = "proceedFinalButton";
    this.successMessage = "successMessage";
  }

  async selectCountry(country = "India") {
    await this.selectByLabel(this.countryDropdown, country);
    console.log(`Selected country: ${country}`);
  }

  async acceptTermsAndConditions() {
    await this.click(this.agreeTermsCheckbox);
    console.log("Accepted terms and conditions");
  }

  async proceedWithOrder() {
    await this.click(this.proceedFinalButton);
  }

  async verifyOrderSuccess(expectedMessage = "Thank you, your order has been placed successfully") {
    const message = await this.getText(this.successMessage);
    expect(message).toContain(expectedMessage);
    console.log("Order placed successfully!");
  }
}

module.exports = OrderPage;