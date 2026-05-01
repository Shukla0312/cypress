const loginLocators = require('../locators/login');

class LoginPage {
  visit() {
    cy.visit('/', {
      timeout: 60000,
      retryOnNetworkFailure: true,
      retryOnStatusCodeFailure: true
    });
    cy.get(loginLocators.usernameInput, { timeout: 20000 }).should('be.visible');
  }

  login(username, password) {
    cy.get(loginLocators.usernameInput).clear().type(username);
    cy.get(loginLocators.passwordInput).clear().type(password);
    cy.get(loginLocators.loginButton).click();
    cy.get('body', { timeout: 20000 }).should('be.visible');
  }

  getErrorMessage() {
    return cy.get(loginLocators.errorMessage);
  }
}

module.exports = new LoginPage();
