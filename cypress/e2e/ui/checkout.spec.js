const inventoryPage = require('../../../cypress/pages/InventoryPage');
const cartPage = require('../../../cypress/pages/CartPage');
const checkoutPage = require('../../../cypress/pages/CheckoutPage');

describe('Checkout Flow', () => {
  let checkoutInfo;

  beforeEach(() => {
    const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
    cy.fixture('checkoutInfo').then((data) => {
      checkoutInfo = data;
    });
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.login(user.username, user.password);
    cy.url().should('include', '/inventory.html');
  });

  it('Complete checkout flow with valid data', () => {
    inventoryPage.addProductToCart('sauce-labs-bike-light');
    inventoryPage.openCart();
    cartPage.clickCheckout();

    checkoutPage.verifyCheckoutInfoTitle().should('contain.text', 'Checkout: Your Information');
    checkoutPage.enterCustomerInformation(checkoutInfo.standardCheckout.firstName, checkoutInfo.standardCheckout.lastName, checkoutInfo.standardCheckout.postalCode);
    checkoutPage.continue();
    checkoutPage.finish();
    checkoutPage.getSuccessMessage().should('contain.text', 'Thank you for your order!');
  });

  it('Form Submission - should allow checkout information entry and finish order', () => {
    inventoryPage.addProductToCart('sauce-labs-bike-light');
    inventoryPage.openCart();
    cartPage.clickCheckout();

    checkoutPage.enterCustomerInformation(checkoutInfo.standardCheckout.firstName, checkoutInfo.standardCheckout.lastName, checkoutInfo.standardCheckout.postalCode);
    checkoutPage.continue();
    checkoutPage.getSuccessMessage().should('not.exist');
    checkoutPage.finish();
    checkoutPage.getSuccessMessage().should('contain.text', 'Thank you for your order!');
  });
});
