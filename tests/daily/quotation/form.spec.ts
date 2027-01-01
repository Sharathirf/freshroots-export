import { test, expect } from '../fixtures/test';
test('RFQ-01 @smoke @quotation buyer and supplier options', async ({ storefront, page }) => {
  await storefront.quotation();
  await expect(page.getByRole('button', { name: 'Buy coconuts', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Sell coconuts', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Sell coconuts', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: /Send my offer/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Sell via WhatsApp/i })).toHaveAttribute('href', /wa\.me/);
});
