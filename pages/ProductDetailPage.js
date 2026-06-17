const { BasePage } = require('./BasePage');
const { getSelector } = require('../utils/selectors');

class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);
    this.backToProductsButton = this.locator(getSelector('productDetail.backToProductsButton'));
    this.productName = this.locator(getSelector('productDetail.productName'));
    this.productDescription = this.locator(getSelector('productDetail.productDescription'));
    this.productPrice = this.locator(getSelector('productDetail.productPrice'));
    this.productImage = this.locator(getSelector('productDetail.productImage'));
    this.addToCartBtn = this.locator(getSelector('productDetail.addToCartButton'));
    this.removeBtn = this.locator(getSelector('productDetail.removeButton'));
  }

  async isLoaded() {
    return this.productName.isVisible();
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async backToProducts() {
    await this.backToProductsButton.click();
  }
}

module.exports = { ProductDetailPage };
