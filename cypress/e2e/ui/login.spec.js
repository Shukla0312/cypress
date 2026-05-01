const loginPage = require('../../../cypress/pages/LoginPage');
const inventoryPage = require('../../../cypress/pages/InventoryPage');

describe('Login Scenarios', () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.fixture('users').as('users');
  });

  it('Login Success - valid credentials should reach dashboard', function () {
    const user = Cypress.env('defaultUser') || this.users.validUser;

    cy.login(user.username, user.password);
    inventoryPage.getTitle().should('contain.text', 'Products');
  });

  it('Login Failure - invalid credentials should show error', function () {
    const invalidUser = this.users.invalidUser;

    cy.login(invalidUser.username, invalidUser.password);
    loginPage.getErrorMessage().should('be.visible').and('contain.text', 'Username and password do not match');
  });
});
