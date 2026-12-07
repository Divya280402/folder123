Feature:demoblaze login

Scenario:login with valid user id
  Given I open the demoblaze website
  When I click the login link
  Then I enter username "Divya28" and password "Divya*28"
  And I should see welcome message