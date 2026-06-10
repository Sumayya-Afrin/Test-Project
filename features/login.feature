Feature: Login functionality

  Scenario Outline: Checking login functionality with "<emailOrusername>" and "<password>"
    Given user open the login page
    When user enter emailOrPassword "<emailOrusername>"
    And user enter password "<password>"
    And user click on Sign In button
    Then user should see "<result>"

    Examples:
      | emailOrusername | password    | result        |
      | student         | Password123 | dashboard     |
      | incorrectUser   | Password123 | error message |
