import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixture";
const { Given, When, Then } = createBdd(test);

Given("user open the login page", async ({ loginPage }) => {
  await loginPage.goto(
    "https://practicetestautomation.com/practice-test-login/",
  );
});

When(
  "user enter emailOrPassword {string}",
  async ({ loginPage }, emailorusername) => {
    await loginPage.fillEmailOrUsername(emailorusername);
  },
);

When("user enter password {string}", async ({ loginPage }, password) => {
  await loginPage.fillPassword(password);
});

When("user click on Sign In button", async ({ loginPage }) => {
  await loginPage.clickSignIn();
});

Then("user should see {string}", async ({ loginPage }, result) => {
  if (result === "dashboard") {
    await loginPage.verifyDashboard();
  } else if (result === "error message") {
    await loginPage.verifyIncorrectLogin();
  }
});
