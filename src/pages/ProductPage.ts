import { Page, Locator, expect } from '@playwright/test';
export class InventoryPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly shoppingCart: Locator;
  readonly cartBadge: Locator;
  readonly pageTitle: Locator;
  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.shoppingCart = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.pageTitle = page.locator('.title');
  }
  async verifyInventoryPage() {
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
  }
  async verifyProductCount(count: number) {
    await expect(this.inventoryItems).toHaveCount(count);
  }
  async addProductToCart(productName: string) {
    const product = this.inventoryItems.filter({
      hasText: productName,
    });
    await expect(product).toHaveCount(1);
    await product.getByRole('button', {
      name: 'Add to cart',
    }).click();
  }
  async verifyCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }
  async openCart() {
    await this.shoppingCart.click();
  }
  async sortProducts(value: string) {
    await this.page.locator('.product_sort_container')
      .selectOption(value);
  }
}
