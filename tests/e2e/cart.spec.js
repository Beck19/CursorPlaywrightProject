const { test, expect } = require('@playwright/test');
const { loginAsUser } = require('../../utils/authHelper');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const { CartPage } = require('../../pages/CartPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Cart page', { tag: tags.cart }, () => {
  test.beforeEach(async ({ page }) => {
    const { storeFront } = await loginAsUser(page);
    await storeFront.addProductToCart(testData.products.backpack.id);
    await storeFront.openCart();
  });

  test('displays added items in the cart', { tag: tags.happy }, async ({ page }) => {
    const cartPage = new CartPage(page);
    const { backpack } = testData.products;

    await expect(cartPage.cartList).toBeVisible();
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItemNames).toHaveText([backpack.name]);
    await expect(cartPage.cartQuantities).toHaveText(['1']);
  });

  test('user can remove item from cart', { tag: tags.happy }, async ({ page }) => {
    const cartPage = new CartPage(page);
    const { backpack } = testData.products;

    await cartPage.removeItem(backpack.id);

    await expect(cartPage.cartItems).toHaveCount(0);
  });

  test('user can continue shopping from cart', { tag: tags.happy }, async ({ page }) => {
    const cartPage = new CartPage(page);
    const storeFront = new StoreFrontPage(page);

    await cartPage.continueShopping();

    await expect(storeFront.inventoryList).toBeVisible();
    await expect(storeFront.pageTitle).toHaveText('Products');
  });

  test('user can proceed to checkout from cart', { tag: tags.happy }, async ({ page }) => {
    const cartPage = new CartPage(page);
    const { CheckoutPage } = require('../../pages/CheckoutPage');
    const checkoutPage = new CheckoutPage(page);

    await cartPage.proceedToCheckout();

    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Your Information');
  });
});

test.describe('Cart page unhappy paths', { tag: [tags.cart, tags.unhappy] }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsUser(page);
  });

  test('displays empty cart when no items are added', async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const cartPage = new CartPage(page);

    await storeFront.openCart();

    await expect(cartPage.cartList).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });

  test('allows checkout with an empty cart but shows no items in overview', async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const cartPage = new CartPage(page);
    const { CheckoutPage } = require('../../pages/CheckoutPage');
    const checkoutPage = new CheckoutPage(page);

    await storeFront.openCart();
    await expect(cartPage.cartItems).toHaveCount(0);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo(testData.checkout);
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
    await expect(checkoutPage.cartItems).toHaveCount(0);
  });
});
