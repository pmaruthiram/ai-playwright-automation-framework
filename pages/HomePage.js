const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Use Locator Keys (SmartLocator Strategy)
    // ===== Search =====
    this.searchInput = "searchInput";

    // ===== Product Section =====
    this.productCard = "productCard";
    this.productName = "productName";
    this.productPrice = "productPrice";
    this.addToCartButton = "addToCartButton";
    this.incrementButton = "incrementButton";
    this.decrementButton = "decrementButton";

    // ===== Cart =====
    this.cartIcon = "cartIcon";
    this.cartItemsContainer = "cartItemsContainer";
    this.proceedToCheckoutButton = "proceedToCheckoutButton";

    // ===== Checkout Page =====
    this.checkoutPageTitle = "checkoutPageTitle";
    this.promoCodeInput = "promoCodeInput";
    this.applyPromoButton = "applyPromoButton";
    this.placeOrderButton = "placeOrderButton";

    // ===== Order Placement =====
    this.countryDropdown = "countryDropdown";
    this.agreeTermsCheckbox = "agreeTermsCheckbox";
    this.proceedFinalButton = "proceedFinalButton";
    this.successMessage = "successMessage"; 
  }

  async navigate() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async searchProduct(productName) {
    await this.fill(this.searchInput, productName);
    await this.page.waitForTimeout(2000); // Wait for products to load
    console.log(`Products found for "${productName}": ${await this.getCount(this.productCard)}`);
  }

  async addProductToCart(index = 0) {
    // Use the existing addToCartButton locator which should handle multiple products
    await this.click(this.addToCartButton);
    console.log(`Added product to cart`);
  }

  async addMultipleProductsToCart(count = 2) {
    for (let i = 0; i < count; i++) {
      await this.addProductToCart();
      await this.page.waitForTimeout(500); // Small delay between adds
    }
  }
  async openCart() {
    await this.click(this.cartIcon);
  }

  async getCartCount() {
    return parseInt(await this.cartCount.textContent());
  }
}


module.exports = HomePage;