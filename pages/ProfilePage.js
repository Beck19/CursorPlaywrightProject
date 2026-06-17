const { BasePage } = require('./BasePage');
const { getSelector } = require('../utils/selectors');

class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.menuButton = this.locator(getSelector('profile.menuButton'));
    this.menuPanel = this.locator(getSelector('profile.menuPanel'));
    this.menuCloseButton = this.locator(getSelector('profile.menuCloseButton'));
    this.allItemsLink = this.locator(getSelector('profile.allItemsLink'));
    this.aboutLink = this.locator(getSelector('profile.aboutLink'));
    this.logoutLink = this.locator(getSelector('profile.logoutLink'));
    this.resetAppStateLink = this.locator(getSelector('profile.resetAppStateLink'));
  }

  async openMenu() {
    await this.menuButton.click();
    await this.menuPanel.waitFor({ state: 'visible' });
  }

  async closeMenu() {
    await this.menuCloseButton.click();
    await this.menuPanel.waitFor({ state: 'hidden' });
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async navigateToAllItems() {
    await this.openMenu();
    await this.allItemsLink.click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.resetAppStateLink.click();
    await this.page.waitForLoadState('load');
  }

  async isMenuOpen() {
    return this.menuPanel.isVisible();
  }
}

module.exports = { ProfilePage };
