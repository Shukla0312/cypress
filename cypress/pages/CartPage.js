const cartLocators = require('../locators/cart');

class CartPage {
  verifyCartTitle() {
    return cy.get(cartLocators.cartTitle);
  }

  getCartItems() {
    return cy.get(cartLocators.cartItems);
  }

  removeItemByName(productName) {
    this.getCartItems()
      .contains(cartLocators.itemName, productName)
      .parents(cartLocators.cartItems)
      .find(cartLocators.removeButton)
      .click();
  }

  clickCheckout() {
    cy.get(cartLocators.checkoutButton).click();
  }

  continueShopping() {
    cy.get(cartLocators.continueShoppingButton).click();
  }
}

module.exports = new CartPage();
