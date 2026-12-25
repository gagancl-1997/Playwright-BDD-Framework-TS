Feature: Login Feature

  Scenario Outline: Successful login with valid credentials
    Given user is on the login page
    When user enters "<username>" and "<password>"
    And user clicks the login button
    Then user should be redirected to the dashboard page

    Examples:
      | username    | password    |
      | Admin       | admin123    |
      | InvalidUser | invalidPass |

#   Scenario: Verify login functionality
#     Given user is on the login page
#     When user enters "<username>" and "<password>"
#     Then user clicks the login button