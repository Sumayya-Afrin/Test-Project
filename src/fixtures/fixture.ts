import { test as base } from "playwright-bdd";
import * as Pages from "../pages/index";
import { Page } from "@playwright/test";

type Myfixtures = {
  loginPage: Pages.LoginPage;
  logoutPage: Pages.LogoutPage;
  
};

const createTestFunction =
  <T extends new (page: Page) => InstanceType<T>>(PageClass: T) =>
  (
    { page }: { page: Page },
    use: (fixture: InstanceType<T>) => Promise<void>,
  ) =>
    use(new PageClass(page));

export const test = base.extend<Myfixtures>({
  loginPage: createTestFunction(Pages.LoginPage),
  logoutPage: createTestFunction(Pages.LogoutPage),
  
});
