import { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async isLoaded(): Promise<boolean> {
    return this.page.locator('.dashboard').isVisible();
  }

  async getWelcomeText(): Promise<string> {
    return this.page.locator('.welcome-msg').innerText();
  }
}