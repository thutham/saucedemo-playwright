import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
  constructor(page: Page) {
    super(page, "/inventory.html");
  }

  /**
 * Converts a product name into the suffix used in its data-test attribute.
 *   "Sauce Labs Backpack"     → "sauce-labs-backpack"
 *   "Sauce Labs Bolt T-Shirt" → "sauce-labs-bolt-t-shirt"
 */
  protected toSlug(productName: string): string {
    return productName.toLowerCase().replace(/\s+/g, "-");
  }

  addToCartButton(productName: string): Locator {
    return this.page.getByTestId(`add-to-cart-${this.toSlug(productName)}`);
  }
  removeToCartButton(productName: string): Locator {
    return this.page.getByTestId(`remove-${this.toSlug(productName)}`);
  }

  async addToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }
  async removeFromCart(productName:string):Promise<void> {
    await this.removeToCartButton(productName).click();
  }
}
