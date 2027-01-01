import { test as base, expect } from '@playwright/test';
import { Storefront } from '../pages/storefront';

type Fixtures = { storefront: Storefront };
export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    // Product pages run tracking and preallocation code. Block all outgoing
    // non-read requests in this dedicated suite, even on staging.
    await page.route('**/*', async route => {
      if (!['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())) return route.abort();
      return route.continue();
    });
    await use(page);
  },
  storefront: async ({ page }, use) => { await use(new Storefront(page)); },
});
export { expect };
