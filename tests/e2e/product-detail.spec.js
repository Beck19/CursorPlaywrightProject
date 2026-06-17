const { test, expect } = require('@playwright/test');
const { loginAsUser } = require('../../utils/authHelper');
const { ProductDetailPage } = require('../../pages/ProductDetailPage');
const { StoreFrontPage } = require('../../pages/StoreFrontPage');
const testData = require('../../utils/testData');
const tags = require('../../utils/testTags');

test.describe('Product detail page', { tag: tags.productDetail }, () => {
  test.beforeEach(async ({ page }) => {
    await loginAsUser(page);
  });

  test('displays product details when opened from inventory', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const productDetail = new ProductDetailPage(page);
    const { backpack } = testData.products;

    await storeFront.openProductDetail(backpack.itemId);

    await expect(productDetail.productName).toHaveText(backpack.name);
    await expect(productDetail.productPrice).toHaveText(backpack.price);
    await expect(productDetail.productDescription).toBeVisible();
    await expect(productDetail.productImage).toBeVisible();
  });

  test('user can add item to cart from product detail page', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const productDetail = new ProductDetailPage(page);
    const { backpack } = testData.products;

    await storeFront.openProductDetail(backpack.itemId);
    await productDetail.addToCart();

    await expect(storeFront.cartBadge).toHaveText('1');
    await expect(productDetail.removeBtn).toBeVisible();
  });

  test('user can navigate back to products from detail page', { tag: tags.happy }, async ({ page }) => {
    const storeFront = new StoreFrontPage(page);
    const productDetail = new ProductDetailPage(page);
    const { backpack } = testData.products;

    await storeFront.openProductDetail(backpack.itemId);
    await productDetail.backToProducts();

    await expect(storeFront.inventoryList).toBeVisible();
    await expect(storeFront.pageTitle).toHaveText('Products');
  });

  test.describe('Unhappy paths', { tag: tags.unhappy }, () => {
    test('does not allow adding the same item twice from product detail page', async ({ page }) => {
      const storeFront = new StoreFrontPage(page);
      const productDetail = new ProductDetailPage(page);
      const { backpack } = testData.products;

      await storeFront.openProductDetail(backpack.itemId);
      await productDetail.addToCart();

      await expect(storeFront.cartBadge).toHaveText('1');
      await expect(productDetail.addToCartBtn).toBeHidden();
      await expect(productDetail.removeBtn).toBeVisible();
    });
  });
});
