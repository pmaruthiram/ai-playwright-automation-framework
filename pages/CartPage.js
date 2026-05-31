const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);

    // Cart related locators
    this.cartIcon = "cartIcon";
    this.cartItemsContainer = "cartItemsContainer";
    this.proceedToCheckoutButton = "proceedToCheckoutButton";
  }

  async openCart() {
    await this.click(this.cartIcon);
  }

  async proceedToCheckout() {
    await this.click(this.proceedToCheckoutButton);
  }

  async getCartItemsCount() {
    return await this.getCount(this.cartItemsContainer);
  }

  async verifyCartHasItems() {
    const count = await this.getCartItemsCount();
    return count > 0;
  }
}

module.exports = CartPage;