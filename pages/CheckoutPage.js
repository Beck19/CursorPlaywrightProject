const { BasePage } = require('./BasePage');
const { getSelector } = require('../utils/selectors');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstNameInput = this.locator(getSelector('checkout.firstName'));
    this.lastNameInput = this.locator(getSelector('checkout.lastName'));
    this.postalCodeInput = this.locator(getSelector('checkout.postalCode'));
    this.continueButton = this.locator(getSelector('checkout.continueButton'));
    this.cancelButton = this.locator(getSelector('checkout.cancelButton'));
    this.finishButton = this.locator(getSelector('checkout.finishButton'));
    this.completeHeader = this.locator(getSelector('checkout.completeHeader'));
    this.completeText = this.locator(getSelector('checkout.completeText'));
    this.backHomeButton = this.locator(getSelector('checkout.backHomeButton'));
    this.summaryInfoLabel = this.locator(getSelector('checkout.summaryInfoLabel'));
    this.summaryShippingLabel = this.locator(getSelector('checkout.summaryShippingLabel'));
    this.summaryTotalLabel = this.locator(getSelector('checkout.summaryTotalLabel'));
    this.summarySubtotalLabel = this.locator(getSelector('checkout.summarySubtotalLabel'));
    this.summaryTaxLabel = this.locator(getSelector('checkout.summaryTaxLabel'));
    this.summaryTotalLabelValue = this.locator(getSelector('checkout.summaryTotalLabelValue'));
    this.errorContainer = this.locator(getSelector('checkout.errorContainer'));
    this.errorButton = this.locator(getSelector('checkout.errorButton'));
    this.cartItems = this.locator(getSelector('cart.cartItem'));
    this.pageTitle = this.locator(getSelector('common.pageTitle'));
  }

  async fillShippingInfo({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async cancelCheckout() {
    await this.cancelButton.click();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async backHome() {
    await this.backHomeButton.click();
  }

  async isCheckoutComplete() {
    return this.completeHeader.isVisible();
  }

  async getCompleteHeaderText() {
    return this.completeHeader.textContent();
  }

  async submitEmptyCheckoutForm() {
    await this.continueButton.click();
  }

  async submitCheckoutForm() {
    await this.continueButton.click();
  }

  async dismissError() {
    await this.errorButton.click();
  }

  async completeCheckout(shippingInfo) {
    await this.fillShippingInfo(shippingInfo);
    await this.continueToOverview();
    await this.finishOrder();
  }
}

module.exports = { CheckoutPage };
