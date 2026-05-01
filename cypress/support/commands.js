const loginPage = require('../pages/LoginPage');

Cypress.Commands.add('login', (username, password) => {
  cy.task('log', { category: 'UI', action: 'login', username });
  loginPage.visit();
  loginPage.login(username, password);
});

Cypress.Commands.add('logout', () => {
  cy.task('log', { category: 'UI', action: 'logout' });
  const inventoryPage = require('../pages/InventoryPage');
  inventoryPage.logout();
});

Cypress.Commands.add('getByTestId', (testId) => {
  return cy.get(`[data-test="${testId}"]`);
});

Cypress.Commands.add('waitForStableUI', () => {
  cy.document().its('readyState').should('eq', 'complete');
  cy.get('body').should('be.visible');
});
