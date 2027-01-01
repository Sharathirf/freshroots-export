import { test, expect } from '../fixtures/test';
test('CART-01 @regression @retail add and remove locally', async ({ storefront, page }) => {
  await storefront.product();
  await page.getByRole('button', { name: /Add to Cart/i }).click();
  await expect(page.getByRole('heading', { name: /Your Shopping Cart/i })).toBeVisible();
  await page.getByRole('button', { name: /Remove item from cart/i }).click();
  await expect(page.getByRole('heading', { name: /Your Shopping Cart/i })).toBeVisible();
});
