const { test, expect } = require('./baseTest');
const Homepage = require('../pages/HomePage');
const SoftAssert = require('../utils/SoftAssert');
const TestDataLoader = require('../utils/TestDataLoader');
const { ExpectEx } = require('../utils/ExpectEx');

test.describe('Login Tests @smoke', () => {

  test('Proceed to checkout', async ({ page }) => {

    const homepage = new Homepage(page);

    // 🔹 Load environment-based test data
    const envData = TestDataLoader.getEnvData('addtocartData.json');

    // 🔹 Navigate
    await homepage.navigate(process.env.BASE_URL);
    // 🔹 Search for a product
    await homepage.searchProduct(envData.productName);
    // 🔹 Add to cart
    await homepage.addProductToCart();
    await homepage.openCart();
    // 🔹 Assertions
    await new ExpectEx(homepage)
  .element(homepage.proceedToCheckoutButton)
  .toBeVisible();


  });

});