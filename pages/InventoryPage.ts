import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
export type SortOption = "az" | "za" | "lohi" | "hilo";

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
  removeFromCartButton(productName: string): Locator {
    return this.page.getByTestId(`remove-${this.toSlug(productName)}`);
  }
  get sortDropdown(): Locator {
    return this.page.getByTestId("product-sort-container");
  }
  get productNames(): Locator {
    return this.page.getByTestId("inventory-item-name");
  }
  get productPrices(): Locator {
    return this.page.getByTestId("inventory-item-price");
  }

  async addToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }
  async removeFromCart(productName: string): Promise<void> {
    await this.removeFromCartButton(productName).click();
  }
  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }
  async getAllNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }
  async getAllPrices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((t) => Number(t.replace("$", "")));
  }
}
