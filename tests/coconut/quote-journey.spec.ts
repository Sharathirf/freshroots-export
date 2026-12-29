import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('buyer and supplier enquiries retain their purpose and do not invent a postcode', async ({ page }) => {
  const googleEvents: string[] = [];
  await page.exposeFunction('recordGoogleEvent', (name: string) => googleEvents.push(name));
  const requests: Record<string, unknown>[] = [];
  const events: string[] = [];
  await page.route('**/api/rfq', async route => {
    requests.push(route.request().postDataJSON());
    await route.fulfill({ json: { success: true, quotation: { quote_number: 'TEST-123' } } });
  });
  await page.route('**/api/analytics/events', async route => {
    events.push(route.request().postDataJSON().event);
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/wholesale/mature-coconuts?utm_source=google&utm_medium=cpc&utm_campaign=coconut_buy');
  await expect(page.getByRole('heading', { name: 'Mature coconuts: buy or sell in bulk' })).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1);
  const form = page.locator('form').filter({ has: page.locator('#rfq-name') });
  await expect(form.locator('select').first().locator('option:checked')).toHaveText('Mature coconuts');
  await expect(form.locator('select').first().locator('option')).toHaveCount(1);
  await expect(form.locator('input[placeholder*="Bengaluru"]')).toHaveValue('');
  await form.locator('input[placeholder*="Bengaluru"]').fill('Mysuru');
  await form.locator('#rfq-name').fill('Test buyer');
  await form.getByLabel('WhatsApp Mobile Number').fill('9876543210');
  await page.evaluate(() => { (window as any).gtag = (type: string, name: string) => { if (type === 'event') (window as any).recordGoogleEvent(name); }; });
  await form.getByRole('button', { name: 'Request a quote' }).click();
  await expect(page).toHaveURL(/rfq-success/);
  expect(requests[0]).toMatchObject({ inquiry_type: 'buyer_request', destination_city: 'Mysuru', destination_pincode: null, company_name: '', campaign: { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'coconut_buy' } });
  await expect.poll(() => events.filter(e => e === 'rfq_submitted').length).toBe(1);
  expect(googleEvents.filter(e => e === 'generate_lead')).toHaveLength(1);

  await page.goto('/wholesale/mature-coconuts?intent=sell');
  const supplier = page.locator('form').filter({ has: page.locator('#rfq-name') });
  await expect(page.getByRole('button', { name: 'Sell coconuts', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await supplier.locator('input[placeholder*="Bengaluru"]').fill('Mandya');
  await supplier.locator('#rfq-name').fill('Test grower');
  await supplier.getByLabel('WhatsApp Mobile Number').fill('9876543210');
  await page.evaluate(() => { (window as any).gtag = (type: string, name: string) => { if (type === 'event') (window as any).recordGoogleEvent(name); }; });
  await supplier.getByRole('button', { name: 'Send my offer' }).click();
  await expect(page.getByText('Your supplier offer was received')).toBeVisible();
  expect(requests[1]).toMatchObject({ inquiry_type: 'supplier_offer', destination_city: 'Mandya', destination_pincode: null });
  await expect.poll(() => events.filter(e => e === 'supplier_offer_submitted').length).toBe(1);
  expect(googleEvents.filter(e => e === 'generate_lead')).toHaveLength(2);
});

test('WhatsApp buttons navigate in the same tab with the correct intent', async ({ page }) => {
  const events: Record<string, unknown>[] = [];
  await page.route('**/api/analytics/events', async route => {
    events.push(route.request().postDataJSON());
    await route.fulfill({ json: { success: true } });
  });
  await page.route('https://wa.me/**', async route => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>WhatsApp test</title>' }));
  for (const [name, intent, expected] of [
    ['Buy via WhatsApp', 'buy', 'wholesale quote'],
    ['Sell via WhatsApp', 'sell', 'to sell'],
  ] as const) {
    await page.goto('/wholesale/mature-coconuts');
    const link = page.getByRole('link', { name });
    await expect(link).not.toHaveAttribute('target', '_blank');
    await Promise.all([page.waitForURL('https://wa.me/**'), link.click()]);
    const destination = new URL(page.url());
    expect(destination.pathname).toBe('/919008462568');
    expect(destination.searchParams.get('text')).toContain(expected);
    await expect.poll(() => events.some(e => e.event === 'whatsapp_quote_clicked' && (e.properties as Record<string, unknown>).intent === intent)).toBeTruthy();
  }
});

test('general quotation list has no duplicate copra option', async ({ page }) => {
  await page.goto('/rfq');
  const form = page.locator('form').filter({ has: page.locator('#rfq-name') });
  const labels = await form.locator('select').first().locator('option').allTextContents();
  expect(labels.filter(x => x.includes('Ball Copra'))).toHaveLength(1);
});
