const { BasePage } = require('./BasePage');
const { getSelector } = require('../utils/selectors');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = this.locator(getSelector('login.username'));
    this.passwordInput = this.locator(getSelector('login.password'));
    this.loginButton = this.locator(getSelector('login.loginButton'));
    this.errorMessage = this.locator(getSelector('login.errorMessage'));
    this.credentialsContainer = this.locator(getSelector('login.credentialsContainer'));
  }

  async goto() {
    await super.goto('/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async submitLoginForm() {
    await this.loginButton.click();
  }

  async clearForm() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  async isDisplayed() {
    return this.loginButton.isVisible();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }
}

module.exports = { LoginPage };
