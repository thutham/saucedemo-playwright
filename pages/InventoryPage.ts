import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
  constructor(page: Page) {
    super(page, "/inventory.html");
  }

  /**
   * Đổi tên sản phẩm thành phần đuôi của data-test.
   *   "Sauce Labs Backpack"     → "sauce-labs-backpack"
   *   "Sauce Labs Bolt T-Shirt" → "sauce-labs-bolt-t-shirt"
   */
  protected toSlug(productName: string): string {
    return productName.toLowerCase().replace(/\s+/g, "-");
  }

  addToCartButton(productName: string): Locator {
    return this.page.getByTestId(`add-to-cart-${this.toSlug(productName)}`);
  }

  async addToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }
}
