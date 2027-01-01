# Social sign-in preparation

This branch prepares Auth.js for Google and Facebook. It does **not** yet connect the existing customer-account UI or authorize the legacy customer APIs and must not be presented as a complete or production-ready sign-in integration. Guest name and WhatsApp-number entry remain independent of social authentication.

Before release, replace client-controlled customer sessions with server-verified sessions, authorize every customer profile/address/order endpoint by a server-side identity, disable the legacy demo OTP bypass, and migrate existing account data only through a verified account-linking flow. Do not automatically link an account by a claimed phone number or email. Existing accounts and customer data must not be modified by the trial.

For staging register separate OAuth applications with Google and Meta. Register callbacks `https://<staging-domain>/api/auth/callback/google` and `https://<staging-domain>/api/auth/callback/facebook` respectively. Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, FACEBOOK_CLIENT_ID, FACEBOOK_CLIENT_SECRET, NEXTAUTH_URL and a unique NEXTAUTH_SECRET in the hosting environment. Production requires its own credentials and callback URLs. Never commit secrets. Google and Meta may require app review, privacy and data-deletion information, and testing-mode setup.

Use only name/email/profile scopes as necessary. Google/Facebook authentication proves control of the provider account, not the customer's phone number or intent. A signed-in identity must not be called phone verified without separate proof of control.
