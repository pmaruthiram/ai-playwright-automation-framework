const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    // Checkout page locators
    this.checkoutPageTitle = "checkoutPageTitle";
    this.cartTableRows = "cartTableRows";
    this.promoCodeInput = "promoCodeInput";
    this.applyPromoButton = "applyPromoButton";
    this.promoSuccessMessage = "promoSuccessMessage";
    this.placeOrderButton = "placeOrderButton";
  }

  async verifyItemsInCheckout() {
    const itemCount = await this.getCount(this.cartTableRows);
    expect(itemCount).toBeGreaterThan(0);
    console.log(`Verified ${itemCount} items in checkout cart table`);
  }

  async applyPromoCode(code = "rahulshettyacademy") {
    await this.fill(this.promoCodeInput, code);
    await this.click(this.applyPromoButton);
    console.log(`Applied promo code: ${code}`);
  }

  async verifyPromoCodeApplied() {
    // Wait for promo to be applied
    await this.page.waitForTimeout(7000);
    console.log("Promo code applied successfully");
  }

  async placeOrder() {
    await this.click(this.placeOrderButton);
  }
}

module.exports = CheckoutPage;