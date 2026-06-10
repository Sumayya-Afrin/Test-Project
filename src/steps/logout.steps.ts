import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixture";
const { Given, When, Then } = createBdd(test);

Given("user open the test page", async ({ logoutPage }) => {
  await logoutPage.goto(
    "https://practicetestautomation.com/practice-test-login/",
  );
});

When(
  "user enter emailOrPassword for signin {string}",
  async ({ logoutPage }, emailorusername) => {
    await logoutPage.fillEmailOrUsername(emailorusername);
  },
);

When(
  "user enter password for signin {string}",
  async ({ logoutPage }, password) => {
    await logoutPage.fillPassword(password);
  },
);

When("user click on Signin button", async ({ logoutPage }) => {
  await logoutPage.clickSignInButton();
});

When("user click logout button", async ({ logoutPage }) => {
  await logoutPage.clickLogout();
});

Then("user should see login page", async ({ logoutPage }) => {
  await logoutPage.verifyLoginPage();
});
