import { test, expect } from '../src/fixtures/test-fixtures';
import { credentials } from '../src/test-data/credentials';
test.describe('Login functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
  });
  test('TC01 - Verify successful login', async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title'))
      .toHaveText('Products');
  });
  test('TC02 - Verify login with invalid credentials', async ({
    loginPage,
  }) => {
    await loginPage.login(
      credentials.invalidUser.username,
      credentials.invalidUser.password
    );
    await loginPage.verifyLoginError(
      'Username and password do not match'
    );
  });
  test('TC03 - Verify login with empty credentials', async ({
    loginPage,
  }) => {
    await loginPage.login('', '');
    await loginPage.verifyLoginError(
      'Username is required'
    );
  });
});
