import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/orders', async (route) => {
    if (route.request().method() === 'POST') return route.fulfill({ json: { success: true, order: { order_number: 'AUTO_TEST_ORDER' } } });
    return route.fulfill({ json: { orders: [] } });
  });
  await page.route('**/api/products', (route) => route.fulfill({ json: { products: [] } }));
  await page.addInitScript(() => {
    localStorage.setItem('tiptur_direct_cart', JSON.stringify([{ product_id: 'AUTO_TEST', sku: 'TEST', title: 'Test coconut', quantity: 1, unit_price_inr: 100, total_price_inr: 100, unit_of_measure: 'bag', tax_rate_percentage: 0 }]));
  });
});

test('guest checkout accepts a correctly formatted WhatsApp number without OTP', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /open cart with/i }).first().click();
  await page.getByRole('button', { name: /proceed to delivery/i }).click();
  await expect(page.getByText('Mobile (WhatsApp) *')).toBeVisible();
  await expect(page.getByText(/send otp|verify otp/i)).toHaveCount(0);
  await page.getByRole('button', { name: /UPI \/ QR Code/i }).click();
  await page.getByPlaceholder('e.g. Smt. Rajeshwari').fill('AUTO_TEST Buyer');
  await page.getByPlaceholder('e.g. 9845012345 or +91 9845012345').fill('123');
  await expect(page.getByText(/10-digit Mobile required/i)).toBeVisible();
  await page.getByPlaceholder('e.g. 9845012345 or +91 9845012345').fill('+91 98765 43210');
  await expect(page.getByText(/10-digit Mobile required/i)).toHaveCount(0);
  await page.getByPlaceholder('House/Apartment number, street, cross, near landmark').fill('AUTO_TEST address');
  await expect(page.getByText('QR Unlocked')).toBeVisible();
});

test('guest enquiry submits without OTP or fabricated identity', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let submitted: any;
  await page.route('**/api/rfq', async (route) => {
    submitted = route.request().postDataJSON();
    await route.fulfill({ json: { success: true, quotation: { quote_number: 'AUTO_TEST_QUOTE' } } });
  });
  await page.goto('/products/fresh-farm-ginger-50kg-bulk');
  await page.getByRole('button', { name: /request wholesale \/ bulk quote/i }).last().click();
  await expect(page.getByText('Enquiry Form')).toBeVisible();
  await expect(page.getByText(/truecaller/i)).toHaveCount(0);
  await page.getByPlaceholder('Full name').fill('AUTO_TEST Buyer');
  await page.getByPlaceholder('10-digit mobile number').fill('123');
  await page.getByRole('button', { name: 'Submit Enquiry' }).click();
  await expect(page.getByText(/valid 10-digit Indian mobile number/i)).toBeVisible();
  await page.getByPlaceholder('10-digit mobile number').fill('+91 98765 43210');
  await page.getByRole('button', { name: 'Submit Enquiry' }).click();
  await expect(page.getByText('Enquiry Received!')).toBeVisible();
  expect(submitted.contact_phone).toBe('9876543210');
  expect(submitted.customer_name).toBe('AUTO_TEST Buyer');
  await expect(page.getByText(/verify your mobile number/i)).toHaveCount(0);
});
