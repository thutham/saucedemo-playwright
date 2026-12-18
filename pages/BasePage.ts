import type { Locator, Page } from "@playwright/test";

/**
 * Lớp cha của mọi trang. Chứa những thứ trang nào cũng có:
 * hàm open() và phần header (giỏ hàng, menu).
 */
export class BasePage {
  constructor(
    protected readonly page: Page,
    protected readonly path: string,
  ) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  get title(): Locator {
    return this.page.getByTestId("title");
  }

  get cartBadge(): Locator {
    return this.page.getByTestId("shopping-cart-badge");
  }

  async goToCart(): Promise<void> {
    await this.page.getByTestId("shopping-cart-link").click();
  }
}
