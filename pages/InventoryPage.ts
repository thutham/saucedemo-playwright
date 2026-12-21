import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
export type SortOption = "az" | "za" | "lohi" | "hilo";

export class InventoryPage extends BasePage {
  constructor(page: Page) {
    super(page, "/inventory.html");
  }

  addToCartButton(productName: string): Locator {
    return this.page.getByTestId(`add-to-cart-${this.toSlug(productName)}`);
  }
  removeFromCartBtn(productName: string): Locator {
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
    await this.removeFromCartBtn(productName).click();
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
  async openProduct(productName: string): Promise<void> {
  await this.productNames.filter({ hasText: productName }).click();
  await this.page.waitForURL(/inventory-item\.html\?id=\d+/);
  // URL changes before React re-renders: wait for a detail-only element
  await this.page.getByTestId("back-to-products").waitFor();
}
  async getPriceOf(name: string): Promise<number> {
    const item = this.page
      .getByTestId("inventory-item")
      .filter({ hasText: name });
    const priceText = await item
      .getByTestId("inventory-item-price")
      .innerText();
    return Number(priceText.replace("$", ""));
  }
}
