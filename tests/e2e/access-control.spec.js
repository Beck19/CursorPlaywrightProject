const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { loginAsUser } = require('../../utils/authHelper');
const { ProfilePage } = require('../../pages/ProfilePage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Access control', { tag: [tags.accessControl, tags.unhappy] }, () => {
  test('redirects unauthenticated user from inventory page to login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto(testData.routes.inventory);

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('redirects unauthenticated user from cart page to login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto(testData.routes.cart);

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('redirects unauthenticated user from checkout page to login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto(testData.routes.checkoutStepOne);

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('redirects logged-out user from inventory page to login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profilePage = new ProfilePage(page);

    await loginAsUser(page);
    await profilePage.logout();
    await page.goto(testData.routes.inventory);

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
