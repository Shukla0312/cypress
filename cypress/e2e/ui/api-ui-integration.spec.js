const inventoryPage = require('../../../cypress/pages/InventoryPage');

describe('API + UI Integration', () => {
  it('validates inventory UI after backend API health check', () => {
    cy.step('Checking backend API health');
    cy.apiRequest({ method: 'GET', url: '/posts' }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.be.an('array').and.have.length.greaterThan(0);
    });

    const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
    cy.step('Logging into Sauce Demo for UI verification', { username: user.username });
    cy.login(user.username, user.password);
    cy.step('Validating inventory is visible in UI');
    inventoryPage.getProducts().should('have.length.greaterThan', 0);
  });
});
