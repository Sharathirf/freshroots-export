import { expect, type Page } from '@playwright/test';
export class Storefront {
  constructor(readonly page: Page) {}
  async home() { await this.page.goto('/'); await expect(this.page.getByRole('heading', { name: /Direct.From.Farm Karnataka/i })).toBeVisible(); }
  async product() { await this.page.goto('/products/fresh-semi-husked-mature-coconuts-25-piece'); await expect(this.page.getByRole('heading', { name: /Mature Coconuts/i, level: 1 })).toBeVisible(); }
  async quotation() { await this.page.goto('/wholesale/mature-coconuts'); await expect(this.page.getByRole('heading', { name: /Mature coconuts: buy or sell/i })).toBeVisible(); }
}
