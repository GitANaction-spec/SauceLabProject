import { test, expect } from '../src/fixtures/test-fixtures';
import { credentials } from '../src/test-data/credentials';
test.describe('Inventory functionality', () => {
  test.beforeEach(async ({
    loginPage,
  }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );
  });
  test('TC04 - Verify product inventory', async ({
    inventoryPage,
  }) => {
    await inventoryPage.verifyInventoryPage();
    await inventoryPage.verifyProductCount(6);
  });
  test('TC05 - Add product to cart', async ({
    inventoryPage,
  }) => {

    await inventoryPage.addProductToCart(
      'Sauce Labs Backpack'
    );
    await inventoryPage.verifyCartCount('1');
  });
  test('TC06 - Verify product sorting', async ({
    inventoryPage,
    page,
  }) => {
    await inventoryPage.sortProducts('za');
    const productNames = page.locator(
      '.inventory_item_name'
    );
    await expect(productNames).toHaveText([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);
  });
});
