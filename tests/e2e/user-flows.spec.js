const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const { ProfilePage } = require('../../pages/ProfilePage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Sauce Demo user flows', { tag: [tags.userFlows, tags.happy] }, () => {
  test('user can login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const storeFront = new StoreFrontPage(page);

    await loginPage.goto();
    await expect(loginPage.isDisplayed()).resolves.toBeTruthy();
    await loginPage.login(testData.standardUser, testData.password);

    await expect(storeFront.inventoryList).toBeVisible();
  });

  test('user can logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const storeFront = new StoreFrontPage(page);
    const profilePage = new ProfilePage(page);

    await loginPage.goto();
    await loginPage.login(testData.standardUser, testData.password);
    await expect(storeFront.inventoryList).toBeVisible();

    await profilePage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });

  test('user can add item to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const storeFront = new StoreFrontPage(page);

    await loginPage.goto();
    await loginPage.login(testData.standardUser, testData.password);
    await expect(storeFront.inventoryList).toBeVisible();

    await storeFront.addProductToCart(testData.products.backpack.id);

    await expect(storeFront.cartBadge).toHaveText('1');
  });

  test('user can proceed to checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const storeFront = new StoreFrontPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(testData.standardUser, testData.password);
    await expect(storeFront.inventoryList).toBeVisible();

    await storeFront.addProductToCart(testData.products.backpack.id);
    await storeFront.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.completeCheckout(testData.checkout);

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
