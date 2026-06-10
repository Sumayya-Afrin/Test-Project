// Generated from: features\login.feature
import { test } from "../../src/fixtures/fixture.ts";

test.describe('Login functionality', () => {

  test.describe('Checking login functionality with "<emailOrusername>" and "<password>"', () => {

    test('Checking login functionality with "student" and "Password123"', async ({ Given, When, Then, And, loginPage }) => { 
      await Given('user open the login page', null, { loginPage }); 
      await When('user enter emailOrPassword "student"', null, { loginPage }); 
      await And('user enter password "Password123"', null, { loginPage }); 
      await And('user click on Sign In button', null, { loginPage }); 
      await Then('user should see "dashboard"', null, { loginPage }); 
    });

    test('Checking login functionality with "incorrectUser" and "Password123"', async ({ Given, When, Then, And, loginPage }) => { 
      await Given('user open the login page', null, { loginPage }); 
      await When('user enter emailOrPassword "incorrectUser"', null, { loginPage }); 
      await And('user enter password "Password123"', null, { loginPage }); 
      await And('user click on Sign In button', null, { loginPage }); 
      await Then('user should see "error message"', null, { loginPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":9,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user open the login page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user enter emailOrPassword \"student\"","stepMatchArguments":[{"group":{"start":27,"value":"\"student\"","children":[{"start":28,"value":"student","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user enter password \"Password123\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Password123\"","children":[{"start":21,"value":"Password123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user click on Sign In button","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user should see \"dashboard\"","stepMatchArguments":[{"group":{"start":16,"value":"\"dashboard\"","children":[{"start":17,"value":"dashboard","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":16,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":17,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user open the login page","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user enter emailOrPassword \"incorrectUser\"","stepMatchArguments":[{"group":{"start":27,"value":"\"incorrectUser\"","children":[{"start":28,"value":"incorrectUser","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user enter password \"Password123\"","stepMatchArguments":[{"group":{"start":20,"value":"\"Password123\"","children":[{"start":21,"value":"Password123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user click on Sign In button","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user should see \"error message\"","stepMatchArguments":[{"group":{"start":16,"value":"\"error message\"","children":[{"start":17,"value":"error message","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end