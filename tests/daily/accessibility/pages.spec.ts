import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures/test';
for (const [name, path] of [['home', '/'], ['product', '/products/fresh-semi-husked-mature-coconuts-25-piece'], ['RFQ', '/wholesale/mature-coconuts']] as const) {
  test(`A11Y-01 @regression ${name} critical accessibility`, async ({ page }, info) => {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).analyze();
    await info.attach('accessibility-summary.json', { body: JSON.stringify(result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }))), contentType: 'application/json' });
    expect(result.violations.filter(v => v.impact === 'critical').map(v => v.id)).toEqual([]);
  });
}
