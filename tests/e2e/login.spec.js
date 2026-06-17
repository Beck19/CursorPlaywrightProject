const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Login page', { tag: tags.login }, () => {
  test('displays login form with accepted usernames info', { tag: tags.happy }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.credentialsContainer).toContainText('standard_user');
  });

  test('user can login with valid credentials', { tag: tags.happy }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const storeFront = new StoreFrontPage(page);

    await loginPage.goto();
    await loginPage.login(testData.standardUser, testData.password);

    await expect(storeFront.inventoryList).toBeVisible();
    await expect(storeFront.pageTitle).toHaveText('Products');
  });

  test('shows error for locked out user', { tag: tags.unhappy }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testData.lockedOutUser, testData.password);

    await expect(loginPage.errorMessage).toHaveText(testData.errors.lockedOut);
  });

  test('shows error for invalid credentials', { tag: tags.unhappy }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testData.standardUser, testData.invalidPassword);

    await expect(loginPage.errorMessage).toHaveText(testData.errors.invalidCredentials);
  });

  test.describe('Unhappy paths', { tag: tags.unhappy }, () => {
    test('shows error when submitting empty login form', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.submitLoginForm();

      await expect(loginPage.errorMessage).toHaveText(testData.errors.usernameRequired);
    });

    test('shows error when password is missing', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(testData.standardUser, '');

      await expect(loginPage.errorMessage).toHaveText(testData.errors.passwordRequired);
    });

    test('shows error when username is missing', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login('', testData.password);

      await expect(loginPage.errorMessage).toHaveText(testData.errors.usernameRequired);
    });

    test('shows error for unknown username', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(testData.unknownUser, testData.password);

      await expect(loginPage.errorMessage).toHaveText(testData.errors.invalidCredentials);
    });

    test('clears error message after correcting credentials', async ({ page }) => {
      const loginPage = new LoginPage(page);
      const storeFront = new StoreFrontPage(page);

      await loginPage.goto();
      await loginPage.login(testData.standardUser, testData.invalidPassword);
      await expect(loginPage.errorMessage).toBeVisible();

      await loginPage.clearForm();
      await loginPage.login(testData.standardUser, testData.password);

      await expect(loginPage.errorMessage).toBeHidden();
      await expect(storeFront.inventoryList).toBeVisible();
    });
  });
});
