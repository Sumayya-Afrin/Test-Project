// Generated from: features\logout.feature
import { test } from "../../src/fixtures/fixture.ts";

test.describe('Logout functionality', () => {

  test.describe('Checking logout functionality', () => {

    test('Example #1', async ({ Given, When, Then, And, logoutPage }) => { 
      await Given('user open the test page', null, { logoutPage }); 
      await When('user enter emailOrPassword for signin "student"', null, { logoutPage }); 
      await When('user enter password for signin "Password123"', null, { logoutPage }); 
      await And('user click on Signin button', null, { logoutPage }); 
      await When('user click logout button', null, { logoutPage }); 
      await Then('user should see login page', null, { logoutPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\logout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":9,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user open the test page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user enter emailOrPassword for signin \"student\"","stepMatchArguments":[{"group":{"start":38,"value":"\"student\"","children":[{"start":39,"value":"student","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enter password for signin \"Password123\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Password123\"","children":[{"start":32,"value":"Password123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user click on Signin button","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user click logout button","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user should see login page","stepMatchArguments":[]}]},
]; // bdd-data-end