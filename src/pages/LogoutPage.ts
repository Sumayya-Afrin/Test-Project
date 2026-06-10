import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LogoutPage extends BasePage {
  username: Locator;
  password: Locator;
  signInButton: Locator;
  dashboardLink: Locator;

  logoutButton: Locator;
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

    this.logoutButton = this.page.getByRole("link", { name: "Log out" });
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

  async clickSignInButton() {
    await this.signInButton.click();
  }

  async clickLogout() {
    await this.logoutButton.click();
  }

  async verifyLoginPage() {
    await expect(this.page).toHaveURL(
      "https://practicetestautomation.com/practice-test-login/",
    );
  }
}
