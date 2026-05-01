const inventoryLocators = require('../locators/inventory');

class InventoryPage {
  getTitle() {
    return cy.get(inventoryLocators.pageTitle);
  }

  addProductToCart(productId) {
    cy.get(inventoryLocators.addToCartButton(productId)).click();
    cy.task('log', { category: 'UI', action: 'addProductToCart', productId });
  }

  removeProductFromCart(productId) {
    cy.get(inventoryLocators.removeButton(productId)).click();
  }

  getCartBadge() {
    return cy.get(inventoryLocators.cartBadge);
  }

  openCart() {
    cy.get(inventoryLocators.cartLink).click();
    cy.waitForStableUI();
  }

  openMenu() {
    cy.get(inventoryLocators.burgerMenu).click();
  }

  logout() {
    this.openMenu();
    cy.get(inventoryLocators.logoutLink).click();
  }

  getProductCard(productName) {
    return cy.get(inventoryLocators.productCard).contains(inventoryLocators.productName, productName);
  }

  searchByName(productName) {
    return cy.get(inventoryLocators.productCard).filter((index, element) => {
      return Cypress.$(element).find(inventoryLocators.productName).text() === productName;
    });
  }

  getProducts() {
    return cy.get(inventoryLocators.productCard);
  }
}

module.exports = new InventoryPage();
