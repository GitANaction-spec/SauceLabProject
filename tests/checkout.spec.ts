import { test } from '../src/fixtures/test-fixtures';
import { credentials } from '../src/test-data/credentials';
test.describe('E-commerce checkout workflow', () => {
  test('TC07 - Complete end-to-end purchase successfully', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
 // STEP 1: Navigate to application
    await loginPage.navigateToLoginPage();
    // STEP 2: Login
    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );
    // STEP 3: Verify inventory
    await inventoryPage.verifyInventoryPage();
    // STEP 4: Add product to cart
    await inventoryPage.addProductToCart(
      'Sauce Labs Backpack'
    );
    // STEP 5: Verify cart count
    await inventoryPage.verifyCartCount('1');
    // STEP 6: Open shopping cart
    await inventoryPage.openCart();
    // STEP 7: Verify selected product
    await cartPage.verifyCartItemCount(1);
    await cartPage.verifyProductInCart(
      'Sauce Labs Backpack'
    );
    // STEP 8: Proceed to checkout
    await cartPage.proceedToCheckout();
    await page.waitForURL(/checkout-step-one.html/);
    // STEP 9: Enter customer details
    await checkoutPage.enterCustomerDetails(
      'John',
      'Smith',
      '560001'
    );
    // STEP 10: Verify order overview
    await page.waitForURL(/checkout-step-two.html/);
    await checkoutPage.verifyOrderOverview(
      'Sauce Labs Backpack'
    );
    // STEP 11: Complete purchase
    await checkoutPage.completeOrder();
    // STEP 12: Verify confirmation
    await page.waitForURL(/checkout-complete.html/);
    await checkoutPage.verifyOrderConfirmation();
  });
});
