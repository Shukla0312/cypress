const inventoryPage = require('../../../cypress/pages/InventoryPage');

describe('Search and Product Lookup', () => {
  beforeEach(() => {
    const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.login(user.username, user.password);
    cy.url().should('include', '/inventory.html');
  });

  it('Search Functionality - should find product in inventory list by name', () => {
    const productName = 'Sauce Labs Bike Light';

    inventoryPage.searchByName(productName).should('be.visible');
    inventoryPage.searchByName(productName).find('button').click();
    inventoryPage.getCartBadge().should('contain.text', '1');
  });
});
