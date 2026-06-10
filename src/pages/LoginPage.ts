import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  username: Locator;
  password: Locator;
  signInButton: Locator;
  dashboardLink: Locator;
  IncorrectLoginMessage: Locator;
  constructor(public page: Page) {
    super(page);
    this.username = this.page.getByRole("textbox", {
      name: "Username",
    });
    this.password = this.page.getByRole("textbox", { name: "Password" });
    this.signInButton = this.page.getByRole("button", {
      name: "Submit",
      exact: true,
    });
    this.dashboardLink = this.page.getByText("Congratulations student. You");
    this.IncorrectLoginMessage = this.page.locator("#error");
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async fillEmailOrUsername(emailorusername: string) {
    await this.username.fill(emailorusername);
  }

  async fillPassword(password: string) {
    await this.password.fill(password);
  }

  async clickSignIn() {
    await this.signInButton.click();
  }

  async verifyDashboard() {
    await expect(this.dashboardLink).toHaveText(
      "Congratulations student. You successfully logged in!",
    );
  }

  async verifyIncorrectLogin() {
    await expect(this.IncorrectLoginMessage).toBeVisible();
  }
}
