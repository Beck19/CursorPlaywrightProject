const { BasePage } = require('./BasePage');
const { getSelector } = require('../utils/selectors');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartList = this.locator(getSelector('cart.cartList'));
    this.cartItems = this.locator(getSelector('cart.cartItem'));
    this.cartItemNames = this.locator(getSelector('cart.cartItemName'));
    this.cartQuantities = this.locator(getSelector('cart.cartQuantity'));
    this.checkoutButton = this.locator(getSelector('cart.checkoutButton'));
    this.continueShoppingButton = this.locator(getSelector('cart.continueShoppingButton'));
    this.pageTitle = this.locator(getSelector('common.pageTitle'));
    this.cartLink = this.locator(getSelector('common.cartLink'));
    this.cartBadge = this.locator(getSelector('common.cartBadge'));
  }

  removeButton(productId) {
    return this.locator(getSelector('cart.removeButton', { productId }));
  }

  async isLoaded() {
    return this.cartList.isVisible();
  }

  async getItemCount() {
    return this.cartItems.count();
  }

  async getItemNames() {
    return this.cartItemNames.allTextContents();
  }

  async removeItem(productId) {
    await this.removeButton(productId).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };
