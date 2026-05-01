const inventoryPage = require('../../../cypress/pages/InventoryPage');
const cartPage = require('../../../cypress/pages/CartPage');

describe('Navigation Flow', () => {
  beforeEach(() => {
    const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.login(user.username, user.password);
    cy.url().should('include', '/inventory.html');
  });

  it('Navigate across inventory, cart and checkout pages', () => {
    inventoryPage.openCart();
    cartPage.verifyCartTitle().should('contain.text', 'Your Cart');
    cartPage.continueShopping();
    inventoryPage.getTitle().should('contain.text', 'Products');
    inventoryPage.openCart();
    cy.go('back');
    inventoryPage.getTitle().should('contain.text', 'Products');
  });
});
