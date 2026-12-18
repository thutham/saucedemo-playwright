import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page, "/checkout-step-one.html");
  }
  get firstNameInput(): Locator {
    return this.page.getByTestId("firstName");
  }
  get lastNameInput(): Locator {
    return this.page.getByTestId("lastName");
  }
  get postalCodeInput(): Locator {
    return this.page.getByTestId("postalCode");
  }
  get continueBtn(): Locator {
    return this.page.getByTestId("continue");
  }
  get cancelBtn(): Locator {
    return this.page.getByTestId("cancel");
  }
  get finishBtn(): Locator {
    return this.page.getByTestId("finish");
  }
  get errorMessage(): Locator {
    return this.page.getByTestId("error");
  }
  get itemNames(): Locator {
    return this.page.getByTestId("inventory-item-name");
  }
  get subtotalLabel(): Locator {
    return this.page.getByTestId("subtotal-label");
  }
  get completeHeader(): Locator {
    return this.page.getByTestId("complete-header");
  }
  async fillInfo(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }
  async continue(): Promise<void> {
    await this.continueBtn.click();
  }
  async finish(): Promise<void> {
    await this.finishBtn.click();
  }
  async cancel(): Promise<void> {
    await this.cancelBtn.click();
  }
  async getAllNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }
  async getSubtotal(): Promise<number> {
    const text = await this.subtotalLabel.textContent();
    return Number(text?.replace("Item total: $", ""));
  }
}
