import assert from 'node:assert/strict';

async function main() {
  process.env.GOOGLE_CLIENT_ID = 'test-google-client';
  process.env.GOOGLE_CLIENT_SECRET = 'test-google-secret';
  process.env.FACEBOOK_CLIENT_ID = 'test-facebook-client';
  process.env.FACEBOOK_CLIENT_SECRET = 'test-facebook-secret';
  const { socialAuthOptions } = await import('../lib/social-auth');
  assert.deepEqual(socialAuthOptions.providers.map((provider) => provider.id), ['google', 'facebook']);
  assert.equal(socialAuthOptions.session?.strategy, 'jwt');
  console.log('Social provider configuration: 2 checks passed');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
