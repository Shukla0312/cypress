const checkoutLocators = require('../locators/checkout');

class CheckoutPage {
  verifyCheckoutInfoTitle() {
    return cy.get(checkoutLocators.checkoutInfoTitle);
  }

  enterCustomerInformation(firstName, lastName, postalCode) {
    if (firstName) cy.get(checkoutLocators.firstNameInput).clear().type(firstName);
    if (lastName) cy.get(checkoutLocators.lastNameInput).clear().type(lastName);
    if (postalCode) cy.get(checkoutLocators.postalCodeInput).clear().type(postalCode);
  }

  continue() {
    cy.get(checkoutLocators.continueButton).click();
  }

  finish() {
    cy.get(checkoutLocators.finishButton).click();
  }

  getSuccessMessage() {
    return cy.get(checkoutLocators.successMessage);
  }

  getErrorMessage() {
    return cy.get(checkoutLocators.errorMessage);
  }
}

module.exports = new CheckoutPage();
