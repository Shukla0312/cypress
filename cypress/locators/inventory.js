module.exports = {
  inventoryContainer: '.inventory_list',
  productCard: '.inventory_item',
  productName: '.inventory_item_name',
  productDescription: '.inventory_item_desc',
  addToCartButton: (productId) => `[data-test="add-to-cart-${productId}"]`,
  removeButton: (productId) => `[data-test="remove-${productId}"]`,
  cartLink: '.shopping_cart_link',
  cartBadge: '.shopping_cart_badge',
  burgerMenu: '#react-burger-menu-btn',
  logoutLink: '#logout_sidebar_link',
  pageTitle: '.title'
};
