const inventoryPage = require('../../../cypress/pages/InventoryPage');
const cartPage = require('../../../cypress/pages/CartPage');
const checkoutPage = require('../../../cypress/pages/CheckoutPage');

describe('Negative Scenario', () => {
  beforeEach(() => {
    const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.login(user.username, user.password);
    cy.url().should('include', '/inventory.html');
  });

  it('Invalid checkout data should display an error message', () => {
    inventoryPage.addProductToCart('sauce-labs-bike-light');
    inventoryPage.openCart();
    cartPage.clickCheckout();

    checkoutPage.enterCustomerInformation('Jane', '', '');
    checkoutPage.continue();

    checkoutPage.getErrorMessage().should('be.visible').and('contain.text', 'Error: Last Name is required');
  });
});
