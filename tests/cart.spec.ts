import { test } from '../src/fixtures/test-fixtures';
import { credentials } from '../src/test-data/credentials';

test.describe('Shopping cart functionality', () => {

  test.beforeEach(async ({
    loginPage,
    inventoryPage,
  }) => {

    await loginPage.navigateToLoginPage();

    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );

    await inventoryPage.addProductToCart(
      'Sauce Labs Backpack'
    );

    await inventoryPage.openCart();
  });

  test('TC08 - Remove product from cart', async ({
    cartPage,
  }) => {

    await cartPage.verifyCartItemCount(1);

    await cartPage.removeProduct(
      'Sauce Labs Backpack'
    );

    await cartPage.verifyCartItemCount(0);
  });

  test('TC09 - Verify checkout navigation', async ({
    cartPage,
    page,
  }) => {

    await cartPage.verifyCartItemCount(1);

    await cartPage.proceedToCheckout();

    await page.waitForURL(/checkout-step-one.html/);
  });

});
