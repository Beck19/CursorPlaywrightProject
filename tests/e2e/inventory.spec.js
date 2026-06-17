const { test, expect } = require('@playwright/test');
const { loginAsUser } = require('../../utils/authHelper');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Inventory page', { tag: tags.inventory }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsUser(page);
  });

  test('displays all products on the inventory page', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);

    await expect(storeFront.inventoryList).toBeVisible();
    await expect(storeFront.inventoryItems).toHaveCount(6);
    await expect(storeFront.pageTitle).toHaveText('Products');
  });

  test('user can add item to cart from inventory', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const { backpack } = testData.products;

    await storeFront.addProductToCart(backpack.id);

    await expect(storeFront.cartBadge).toHaveText('1');
    await expect(storeFront.addToCartButton(backpack.id)).toBeHidden();
    await expect(storeFront.removeFromInventoryButton(backpack.id)).toBeVisible();
  });

  test('user can add multiple items to cart', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const { backpack, bikeLight } = testData.products;

    await storeFront.addProductToCart(backpack.id);
    await storeFront.addProductToCart(bikeLight.id);

    await expect(storeFront.cartBadge).toHaveText('2');
  });

  test('user can remove item from inventory after adding to cart', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const { backpack } = testData.products;

    await storeFront.addProductToCart(backpack.id);
    await storeFront.removeProductFromInventory(backpack.id);

    await expect(storeFront.cartBadge).toBeHidden();
    await expect(storeFront.addToCartButton(backpack.id)).toBeVisible();
  });

  test('user can sort products by price low to high', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);

    await storeFront.sortBy(testData.sortOptions.priceLowHigh);

    const prices = await storeFront.getProductPrices();
    expect(prices).toEqual(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
  });

  test('user can sort products by name A to Z', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);

    await storeFront.sortBy(testData.sortOptions.nameAsc);

    const names = await storeFront.getProductNames();
    expect(names[0]).toBe('Sauce Labs Backpack');
    expect(names[names.length - 1]).toContain('Test.allTheThings()');
  });

  test.describe('Unhappy paths', { tag: tags.unhappy }, () => {
    test('does not show cart badge before any items are added', async ({ page }) => {
      const storeFront = new StoreFrontPage(page);

      await expect(storeFront.cartBadge).toBeHidden();
      await expect(await storeFront.getCartItemCount()).toBe(0);
    });

    test('does not allow adding the same item twice from inventory', async ({ page }) => {
      const storeFront = new StoreFrontPage(page);
      const { backpack } = testData.products;

      await storeFront.addProductToCart(backpack.id);
      await expect(storeFront.cartBadge).toHaveText('1');

      await expect(storeFront.addToCartButton(backpack.id)).toBeHidden();
      await expect(storeFront.removeFromInventoryButton(backpack.id)).toBeVisible();
      await expect(storeFront.cartBadge).toHaveText('1');
    });
  });
});
