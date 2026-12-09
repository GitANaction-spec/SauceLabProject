import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly overviewItems: Locator;
  readonly orderConfirmation: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');

    this.continueButton = page.getByRole('button', {
      name: 'Continue',
    });

    this.finishButton = page.getByRole('button', {
      name: 'Finish',
    });

    this.overviewItems = page.locator('.cart_item');

    this.orderConfirmation = page.locator('.complete-header');
  }

  async enterCustomerDetails(
    first: string,
    last: string,
    postal: string
  ) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postal);

    await this.continueButton.click();
  }

  async verifyOrderOverview(productName: string) {
    const product = this.overviewItems.filter({
      hasText: productName,
    });

    await expect(product).toHaveCount(1);
    await expect(product).toBeVisible();

    await expect(
      this.page.locator('.summary_subtotal_label')
    ).toBeVisible();

    await expect(
      this.page.locator('.summary_tax_label')
    ).toBeVisible();

    await expect(
      this.page.locator('.summary_total_label')
    ).toBeVisible();
  }

  async completeOrder() {
    await this.finishButton.click();
  }

  async verifyOrderConfirmation() {
    await expect(this.orderConfirmation)
      .toHaveText('Thank you for your order!');
  }
}
