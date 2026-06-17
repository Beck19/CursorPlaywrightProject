const { LoginPage } = require('../pages/LoginPage');
const { StoreFrontPage } = require('../pages/StoreFrontPage');
const testData = require('./testData');

/**
 * @param {import('@playwright/test').Page} page
 * @param {string} [username]
 * @param {string} [password]
 */
async function loginAsUser(page, username = testData.standardUser, password = testData.password) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  return {
    loginPage,
    storeFront: new StoreFrontPage(page),
  };
}

module.exports = { loginAsUser };
