const { test, expect } = require('./baseTest');
const HomePage = require('../pages/HomePage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const OrderPage = require('../pages/OrderPage');
const { ExpectEx } = require('../utils/ExpectEx');
const TestDataLoader = require('../utils/TestDataLoader');

test.describe('Order Placement Tests @smoke', () => {

  test('Verify user can place an order successfully', async ({ page }) => {

    // 🔹 Load environment-based test data
    const envData = TestDataLoader.getEnvData('addtocartData.json');

    // Initialize page objects
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const orderPage = new OrderPage(page);

    // Step 1: Navigate to the application URL
    await homePage.navigate();

    // Step 2: Add 2 vegetables to the cart
    await homePage.addMultipleProductsToCart(2);

    // Step 3: Click cart icon
    await cartPage.openCart();

    // Step 4: Click "PROCEED TO CHECKOUT"
    await cartPage.proceedToCheckout();

    // Step 5: Verify items are present in checkout page
    await checkoutPage.verifyItemsInCheckout();

    // Step 6: Enter promo code "rahulshettyacademy"
    await checkoutPage.applyPromoCode("rahulshettyacademy");

    // Step 7: Click Apply
    // (Already done in applyPromoCode method)

    // Step 8: Verify promo code applied successfully
    await checkoutPage.verifyPromoCodeApplied();

    // Step 9: Click "Place Order"
    await checkoutPage.placeOrder();

    // Step 10: Select country from dropdown
    await orderPage.selectCountry("India");

    // Step 11: Accept terms and conditions
    await orderPage.acceptTermsAndConditions();

    // Step 12: Click Proceed
    await orderPage.proceedWithOrder();

    // Step 13: Verify success message
    await orderPage.verifyOrderSuccess(envData.successMessage);

  });

});