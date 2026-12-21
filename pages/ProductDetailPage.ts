import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductDetailPage extends BasePage {
  constructor(page: Page) {
    super(page, "/inventory-item.html");
  }
  get productName(): Locator {
    return this.page.getByTestId("inventory-item-name");
  }
  get productDesc(): Locator {
    return this.page.getByTestId("inventory-item-desc");
  }
  get productPrice(): Locator {
    return this.page.getByTestId("inventory-item-price");
  }
  get addToCartBtn(): Locator {
    return this.page.getByTestId("add-to-cart");
  }
  get removeFromCartBtn(): Locator {
    return this.page.getByTestId("remove");
  }
  get backBtn(): Locator {
    return this.page.getByTestId("back-to-products");
  }
  async openById(id: number): Promise<void> {
    await this.page.goto(`/inventory-item.html?id=${id}`);
    await this.page.getByTestId("back-to-products").waitFor();
  }
  async getPrice(): Promise<number> {
    const text = await this.productPrice.innerText(); // "$29.99"
    return Number(text.replace("$", "")); // 29.99
  }
  async addToCart(): Promise<void> {
    await this.addToCartBtn.click();
  }
  async removeFromCart(): Promise<void> {
    await this.removeFromCartBtn.click();
  }
  async backToProducts(): Promise<void> {
    await this.backBtn.click();
  }
}
