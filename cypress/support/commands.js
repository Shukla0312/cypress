const loginPage = require('../pages/LoginPage');

function executeLogin(username, password) {
  cy.task('log', { category: 'UI', action: 'login', username });
  loginPage.visit();
  loginPage.login(username, password);
}

Cypress.Commands.add('login', (username, password) => {
  return executeLogin(username, password);
});

Cypress.Commands.add('logout', () => {
  cy.task('log', { category: 'UI', action: 'logout' });
  const inventoryPage = require('../pages/InventoryPage');
  inventoryPage.logout();
});

Cypress.Commands.add('getByTestId', (testId) => {
  return cy.get(`[data-test="${testId}"], [data-testid="${testId}"]`);
});

Cypress.Commands.add('waitForStableUI', () => {
  cy.document().its('readyState').should('eq', 'complete');
  cy.get('body', { timeout: 20000 }).should('be.visible');
});

Cypress.Commands.add('clearAppState', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.window().then((win) => win.sessionStorage.clear());
});

Cypress.Commands.add('step', (message, context = {}) => {
  cy.task('log', {
    category: 'STEP',
    message,
    ...context
  });
});
