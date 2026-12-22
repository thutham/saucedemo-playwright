import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page, "/cart.html");
  }
  get itemNames(): Locator {
    return this.page.getByTestId(`inventory-item-name`);
  }
  removeFromCartBtn(productName: string): Locator {
    return this.page.getByTestId(`remove-${this.toSlug(productName)}`);
  }
  get continueShoppingBtn(): Locator {
    return this.page.getByTestId("continue-shopping");
  }
  get checkoutBtn(): Locator {
    return this.page.getByTestId("checkout");
  }
  async getAllNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }
  async removeFromCart(productName: string): Promise<void> {
    await this.removeFromCartBtn(productName).click();
  }
  async continueShopping(): Promise<void> {
    await this.continueShoppingBtn.click();
  }
  async checkout(): Promise<void> {
    await this.checkoutBtn.click();
  }
  get productPrices(): Locator {
    return this.page.getByTestId("inventory-item-price");
  }
  async getAllPrices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((t) => Number(t.replace("$", "")));
  }
  async getTotal(): Promise<number> {
    const prices = await this.getAllPrices();
    return prices.reduce((sum, price) => sum + price, 0);
  }
  // Put products into the cart via localStorage (skips clicking "Add to cart")
  async seedCart(productIds: number[]): Promise<void> {
    await this.page.addInitScript((ids) => {
      // This code runs INSIDE the browser, not in Node
      localStorage.setItem("cart-contents", JSON.stringify(ids));
    }, productIds);
  }
}