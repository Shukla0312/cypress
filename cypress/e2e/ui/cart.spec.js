const inventoryPage = require('../../../cypress/pages/InventoryPage');
const cartPage = require('../../../cypress/pages/CartPage');

describe('Cart Scenarios', () => {
  beforeEach(() => {
    const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.login(user.username, user.password);
    cy.url().should('include', '/inventory.html');
  });

  it('Add Item to Cart - should update cart badge count', () => {
    inventoryPage.addProductToCart('sauce-labs-backpack');
    inventoryPage.getCartBadge().should('contain.text', '1');
    inventoryPage.openCart();
    cartPage.verifyCartTitle().should('contain.text', 'Your Cart');
  });

  it('Remove Item from Cart - should remove product and update cart state', () => {
    inventoryPage.addProductToCart('sauce-labs-backpack');
    inventoryPage.openCart();
    cartPage.removeItemByName('Sauce Labs Backpack');
    cartPage.getCartItems().should('have.length', 0);
    cy.get('body').find('.shopping_cart_badge').should('not.exist');
  });
});
