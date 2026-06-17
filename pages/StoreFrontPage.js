const { BasePage } = require('./BasePage');
const { getSelector } = require('../utils/selectors');

class StoreFrontPage extends BasePage {
  constructor(page) {
    super(page);
    this.inventoryList = this.locator(getSelector('storeFront.inventoryList'));
    this.inventoryItems = this.locator(getSelector('storeFront.inventoryItem'));
    this.inventoryItemNames = this.locator(getSelector('storeFront.inventoryItemName'));
    this.inventoryItemPrices = this.locator(getSelector('storeFront.inventoryItemPrice'));
    this.productSortDropdown = this.locator(getSelector('storeFront.productSortDropdown'));
    this.cartLink = this.locator(getSelector('common.cartLink'));
    this.cartBadge = this.locator(getSelector('common.cartBadge'));
    this.pageTitle = this.locator(getSelector('common.pageTitle'));
  }

  addToCartButton(productId) {
    return this.locator(getSelector('common.addToCartButton', { productId }));
  }

  removeFromInventoryButton(productId) {
    return this.locator(getSelector('common.removeFromInventoryButton', { productId }));
  }

  productTitleLink(itemId) {
    return this.locator(getSelector('storeFront.productTitleLink', { itemId }));
  }

  async isLoaded() {
    return this.inventoryList.isVisible();
  }

  async getProductCount() {
    return this.inventoryItems.count();
  }

  async addProductToCart(productId) {
    await this.addToCartButton(productId).click();
  }

  async removeProductFromInventory(productId) {
    await this.removeFromInventoryButton(productId).click();
  }

  async getCartItemCount() {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) {
      return 0;
    }
    const count = await this.cartBadge.textContent();
    return Number(count);
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(optionValue) {
    await this.productSortDropdown.selectOption(optionValue);
  }

  async getProductNames() {
    return this.inventoryItemNames.allTextContents();
  }

  async getProductPrices() {
    return this.inventoryItemPrices.allTextContents();
  }

  async openProductDetail(itemId) {
    await this.productTitleLink(itemId).click();
  }
}

module.exports = { StoreFrontPage };
