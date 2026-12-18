import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PASSWORD } from "../test-data/users";

/** Login page. Use this file as a reference when creating new page objects. */
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, "/");
  }

  get usernameInput(): Locator {
    return this.page.getByTestId("username");
  }

  get passwordInput(): Locator {
    return this.page.getByTestId("password");
  }

  get loginButton(): Locator {
    return this.page.getByTestId("login-button");
  }

  get errorMessage(): Locator {
    return this.page.getByTestId("error");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Mở trang rồi đăng nhập luôn, dùng cho các test cần đăng nhập trước. */
  async loginAs(username: string): Promise<void> {
    await this.open();
    await this.login(username, PASSWORD);
  }
}
