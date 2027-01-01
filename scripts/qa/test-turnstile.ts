import assert from 'node:assert/strict';
import { verifyTurnstile } from '../../src/lib/turnstile';
import pool from '../../src/lib/db';
async function main() {
  const db = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : null;
  if (!db || !['localhost', '127.0.0.1'].includes(db.hostname) || !db.pathname.startsWith('/freshroots_turnstile_qa_')) {
    throw new Error('Use an isolated local database named freshroots_turnstile_qa_* for this test.');
  }
  delete process.env.TURNSTILE_SECRET_KEY;
  assert.equal((await verifyTurnstile('token')).valid, false, 'missing secret must fail closed');
  process.env.TURNSTILE_SECRET_KEY = 'isolated-test-secret';
  const original = globalThis.fetch;
  try {
    for (const token of [undefined, '', 'turnstile-fallback-bypass', 'x'.repeat(2049)]) {
      assert.equal((await verifyTurnstile(token)).valid, false, 'missing or fallback token must be rejected');
    }
    for (const code of ['invalid-input-response', 'timeout-or-duplicate']) {
      globalThis.fetch = async () => Response.json({ success: false, 'error-codes': [code] });
      assert.equal((await verifyTurnstile('test-token')).valid, false, `${code} must be rejected`);
    }
    globalThis.fetch = async () => new Response('unavailable', { status: 503 });
    assert.equal((await verifyTurnstile('test-token')).valid, false, 'provider error must fail closed');
    globalThis.fetch = async () => { throw new Error('network unavailable'); };
    assert.equal((await verifyTurnstile('test-token')).valid, false, 'network error must fail closed');
    globalThis.fetch = async () => Response.json({ success: true });
    assert.equal((await verifyTurnstile('test-token')).valid, true, 'provider verified token should pass');
    console.log('Turnstile: missing, invalid, expired/replayed, fallback and provider failure cases passed.');
  } finally { globalThis.fetch = original; await pool.end(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
