import { test, expect } from '../fixtures/test';
test('TRUST-01 @regression retail delivery and unsupported discounts', async ({ storefront, page }) => {
  await storefront.product();
  await expect(page.getByTestId('delivery-promise')).toContainText('serviceable PIN codes');
  await expect(page.getByText('15% OFF', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: /Commercial \/ Bulk Lot/ }).click();
  await expect(page.getByTestId('bulk-price-panel')).toHaveText('Request Current Bulk Price');
  await expect(page.getByText(/Indicative Rate:/)).toHaveCount(0);
});
test('TRUST-02 @regression cart avoids unsupported reservation', async ({ storefront, page }) => {
  await storefront.product();
  await page.getByRole('button', { name: /Add to Cart/i }).click();
  await expect(page.getByText(/Harvest inventory reserved/i)).toHaveCount(0);
  await expect(page.getByTestId('reservation-expiry')).toContainText('Cart session');
});
test('TRUST-03 @regression unverified testimonial panel absent', async ({ storefront, page }) => {
  await storefront.home();
  await expect(page.getByText('Verified Customer Reviews by Product')).toHaveCount(0);
});
