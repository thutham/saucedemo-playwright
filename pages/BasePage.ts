import type { Locator, Page } from "@playwright/test";

/**
 * Base class for all page objects.
 * Holds what every page shares: the open() method
 * and the header (shopping cart, menu).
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
