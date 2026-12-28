import { test, expect } from '../fixtures/test';

test('SM-01 @smoke @prod-smoke home and catalog', async ({ storefront, page }) => {
  await storefront.home();
  await expect(page.getByRole('heading', { name: 'Select Your Produce' })).toBeVisible();
});
test('SM-02 @smoke @prod-smoke search coconut', async ({ storefront, page }) => {
  await storefront.home();
  const search = page.getByRole('textbox').filter({ visible: true }).first();
  await search.fill('coconut');
  await expect(page.getByText(/Showing produce matching/i)).toBeVisible();
  await expect(page.getByRole('link', { name: /Mature Coconuts/i }).first()).toBeVisible();
});
test('SM-03 @smoke @prod-smoke product price and tax', async ({ storefront, page }) => {
  await storefront.product();
  await expect(page.getByText(/Inclusive of all taxes/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Add to Cart/i })).toBeVisible();
});
test('SM-04 @smoke @prod-smoke invalid pincode', async ({ request }) => {
  const response = await request.get('/api/pincode/check?pincode=abc');
  expect(response.status()).toBe(400);
  expect(await response.json()).toMatchObject({ success: false, serviceable: false });
});
test('SM-05 @smoke @prod-smoke sign-in dialog opens', async ({ storefront, page }) => {
  await storefront.home();
  await page.getByRole('button', { name: /Sign In \/ Up/i }).click();
  await expect(page.getByRole('heading', { name: /Customer Sign In/i })).toBeVisible();
});
