import { randomUUID } from 'node:crypto';
import { loadIntegrationSettings } from './integration-settings';

type SiteverifyResult = {
  success: boolean;
  action?: string;
  hostname?: string;
  'error-codes'?: string[];
};

export async function verifyTurnstile(token: unknown, _request?: Request) {
  try {
    await loadIntegrationSettings();
  } catch {}

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { configured: false, valid: false };

  // Token must be a non-empty string within Cloudflare Turnstile token bounds
  if (typeof token !== 'string' || token === 'turnstile-fallback-bypass' || token.trim().length === 0 || token.length > 2048) {
    return { configured: true, valid: false };
  }

  try {
    // Cloudflare docs recommend omitting remoteip when operating behind reverse proxies / Vercel edge
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        secret: secret.trim(),
        response: token.trim(),
        idempotency_key: randomUUID(),
      }),
      signal: AbortSignal.timeout(8_000),
      cache: 'no-store',
    });

    if (!response.ok) {
      console.warn('Cloudflare Turnstile siteverify returned non-200 HTTP status:', response.status);
      return { configured: true, valid: false };
    }

    const result = (await response.json()) as SiteverifyResult;

    if (result.success) {
      return { configured: true, valid: true };
    }

    const errorCodes = result['error-codes'] || [];
    console.warn('Cloudflare Turnstile siteverify returned failed status:', errorCodes);

    return { configured: true, valid: false };

  } catch (err) {
    console.warn('Cloudflare Turnstile siteverify error or timeout:', err);
    return { configured: true, valid: false };
  }
}
