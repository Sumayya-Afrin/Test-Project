Feature: Logout functionality

  Scenario Outline: Checking logout functionality
    Given user open the test page
    When user enter emailOrPassword for signin "<emailOrusername>"
    When user enter password for signin "<password>"
    And user click on Signin button
    When user click logout button
    Then user should see login page

    Examples:
      | emailOrusername | password    | result    |
      | student         | Password123 | dashboard |
