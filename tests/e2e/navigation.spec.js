const { test, expect } = require('@playwright/test');
const { loginAsUser } = require('../../utils/authHelper');
const { LoginPage } = require('../../pages/LoginPage');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const { ProfilePage } = require('../../pages/ProfilePage');
const { CartPage } = require('../../pages/CartPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Navigation and profile menu', { tag: tags.navigation }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsUser(page);
  });

  test('user can open and close the burger menu', { tag: tags.happy }, async ({ page }) => {
    const profilePage = new ProfilePage(page);

    await profilePage.openMenu();
    await expect(profilePage.menuPanel).toBeVisible();
    await expect(profilePage.allItemsLink).toBeVisible();
    await expect(profilePage.aboutLink).toBeVisible();
    await expect(profilePage.logoutLink).toBeVisible();
    await expect(profilePage.resetAppStateLink).toBeVisible();

    await profilePage.closeMenu();
    await expect(profilePage.menuPanel).toBeHidden();
  });

  test('user can logout from the menu', { tag: tags.happy }, async ({ page }) => {
    const profilePage = new ProfilePage(page);
    const loginPage = new LoginPage(page);

    await profilePage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });

  test('user can navigate to All Items from the menu', { tag: tags.happy }, async ({ page }) => {
    const profilePage = new ProfilePage(page);
    const storeFront = new StoreFrontPage(page);
    const { backpack } = testData.products;

    await storeFront.openProductDetail(backpack.itemId);
    await profilePage.navigateToAllItems();

    await expect(storeFront.inventoryList).toBeVisible();
    await expect(storeFront.pageTitle).toHaveText('Products');
  });

  test('reset app state clears the cart', { tag: tags.happy }, async ({ page }) => {
    const profilePage = new ProfilePage(page);
    const storeFront = new StoreFrontPage(page);
    const cartPage = new CartPage(page);
    const { backpack } = testData.products;

    await storeFront.addProductToCart(backpack.id);
    await expect(storeFront.cartBadge).toHaveText('1');

    await profilePage.resetAppState();

    await expect(storeFront.cartBadge).toBeHidden();
    await storeFront.openCart();
    await expect(cartPage.cartItems).toHaveCount(0);
  });
});
