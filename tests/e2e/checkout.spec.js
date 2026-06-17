const { test, expect } = require('@playwright/test');
const { loginAsUser } = require('../../utils/authHelper');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

async function goToCheckoutStepOne(page) {
  const { storeFront } = await loginAsUser(page);
  await storeFront.addProductToCart(testData.products.backpack.id);
  await storeFront.openCart();
  const cartPage = new CartPage(page);
  await cartPage.proceedToCheckout();
  return { storeFront, cartPage, checkoutPage: new CheckoutPage(page) };
}

test.describe('Checkout flow', { tag: tags.checkout }, () => {
  test('shows validation errors when submitting empty checkout form', { tag: tags.unhappy }, async ({ page }) => {
    const { checkoutPage } = await goToCheckoutStepOne(page);

    await checkoutPage.submitEmptyCheckoutForm();

    await expect(checkoutPage.errorContainer).toContainText(testData.errors.requiredFirstName);
  });

  test('user can cancel checkout and return to cart', { tag: tags.happy }, async ({ page }) => {
    const { checkoutPage } = await goToCheckoutStepOne(page);
    const cartPage = new CartPage(page);

    await checkoutPage.cancelCheckout();

    await expect(cartPage.cartList).toBeVisible();
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });

  test('displays order summary on checkout step two', { tag: tags.happy }, async ({ page }) => {
    const { checkoutPage } = await goToCheckoutStepOne(page);
    const { backpack } = testData.products;

    await checkoutPage.fillShippingInfo(testData.checkout);
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
    await expect(checkoutPage.summaryInfoLabel).toHaveText('Payment Information:');
    await expect(checkoutPage.summaryShippingLabel).toHaveText('Shipping Information:');
    await expect(checkoutPage.summaryTotalLabel).toHaveText('Price Total');
    await expect(checkoutPage.cartItems).toHaveCount(1);
    await expect(checkoutPage.cartItems).toContainText(backpack.name);
  });

  test('user can complete checkout', { tag: tags.happy }, async ({ page }) => {
    const { checkoutPage } = await goToCheckoutStepOne(page);

    await checkoutPage.completeCheckout(testData.checkout);

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(checkoutPage.completeText).toContainText('Your order has been dispatched');
  });

  test('user can return to inventory from checkout complete page', { tag: tags.happy }, async ({ page }) => {
    const { checkoutPage } = await goToCheckoutStepOne(page);
    const storeFront = new StoreFrontPage(page);

    await checkoutPage.completeCheckout(testData.checkout);
    await checkoutPage.backHome();

    await expect(storeFront.inventoryList).toBeVisible();
    await expect(storeFront.pageTitle).toHaveText('Products');
  });

  test.describe('Unhappy paths', { tag: tags.unhappy }, () => {
    test('shows error when last name is missing', async ({ page }) => {
      const { checkoutPage } = await goToCheckoutStepOne(page);

      await checkoutPage.fillShippingInfo(testData.invalidCheckout.firstNameOnly);
      await checkoutPage.submitCheckoutForm();

      await expect(checkoutPage.errorContainer).toContainText(testData.errors.requiredLastName);
    });

    test('shows error when postal code is missing', async ({ page }) => {
      const { checkoutPage } = await goToCheckoutStepOne(page);

      await checkoutPage.fillShippingInfo(testData.invalidCheckout.missingPostalCode);
      await checkoutPage.submitCheckoutForm();

      await expect(checkoutPage.errorContainer).toContainText(testData.errors.requiredPostalCode);
    });

    test('allows whitespace-only checkout fields to proceed to overview', async ({ page }) => {
      const { checkoutPage } = await goToCheckoutStepOne(page);

      await checkoutPage.fillShippingInfo(testData.invalidCheckout.whitespaceOnly);
      await checkoutPage.submitCheckoutForm();

      await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
    });

    test('dismisses checkout validation error when corrected', async ({ page }) => {
      const { checkoutPage } = await goToCheckoutStepOne(page);

      await checkoutPage.submitEmptyCheckoutForm();
      await expect(checkoutPage.errorContainer).toContainText(testData.errors.requiredFirstName);

      await checkoutPage.fillShippingInfo(testData.checkout);
      await checkoutPage.continueToOverview();

      await expect(checkoutPage.errorContainer).toBeHidden();
      await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
    });

    test('error_user cannot complete checkout order', async ({ page }) => {
      const { storeFront } = await loginAsUser(page, testData.errorUser);
      const checkoutPage = new CheckoutPage(page);
      const cartPage = new CartPage(page);

      await storeFront.addProductToCart(testData.products.backpack.id);
      await storeFront.openCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(testData.checkout);
      await checkoutPage.continueToOverview();
      await checkoutPage.finishOrder();

      await expect(checkoutPage.completeHeader).toBeHidden();
      await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
      await expect(checkoutPage.finishButton).toBeVisible();
    });
  });
});
