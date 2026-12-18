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
  get hamburgerMenuBtn(): Locator{
    return this.page.getByRole("button", { name: "Open Menu" });
  }
  get logoutBtn(): Locator{
    return this.page.getByTestId("logout-sidebar-link");
  }
  async goToCart(): Promise<void> {
    await this.page.getByTestId("shopping-cart-link").click();
    await this.page.waitForURL(/cart\.html/);
  }
  async logout(): Promise<void>{
    await this.hamburgerMenuBtn.click();
    await this.logoutBtn.click();
    await this.page.getByTestId("login-button").waitFor();
  }
    /**
   * Converts a product name into the suffix used in its data-test attribute.
   *   "Sauce Labs Backpack"     → "sauce-labs-backpack"
   *   "Sauce Labs Bolt T-Shirt" → "sauce-labs-bolt-t-shirt"
   */
  protected toSlug(productName: string): string {
    return productName.toLowerCase().replace(/\s+/g, "-");
  }

}
