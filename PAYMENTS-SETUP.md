# SEKA Digital Commerce — Payment & Delivery Setup

## Current release state
- Premium product cards are published as pre-launch only.
- No payment button is active and no customer payment is accepted yet.
- Do not publish downloadable paid workbooks in the public static assets directory.

## Recommended Egypt-first provider: Paymob
Paymob's current developer documentation offers Payment Links (no-code), Hosted Checkout, and an API flow. For automated digital fulfillment, use server-side Hosted Checkout / Create Intention and verify the final transaction with the Paymob server callback. Never trust a browser redirect as proof of payment.

Official docs:
- https://developers.paymob.com/paymob-docs/getting-started/overview
- https://developers.paymob.com/paymob-docs/developers/webhook-callbacks-and-hmac
- https://developers.paymob.com/paymob-docs/developers/quicklink-apis/create-quicklink

## Required account-side setup before enabling live checkout
1. Open a Paymob Egypt merchant account and complete business verification.
2. Obtain test and live API credentials, public key, integration ID(s), and webhook HMAC configuration from the dashboard.
3. Create a private Cloudflare R2 bucket for paid digital files. Do not expose the bucket publicly.
4. Add Worker secrets (never commit them to Git): PAYMOB_SECRET_KEY, PAYMOB_PUBLIC_KEY, PAYMOB_INTEGRATION_ID, PAYMOB_HMAC_SECRET.
5. Add a private R2 binding and an order store (KV or D1) to the Worker.
6. Test successful, failed, cancelled, duplicate-webhook, and expired-order cases in Paymob sandbox.
7. Only after the server verifies a paid transaction, issue a short-lived download URL or one-time token. Never deliver a file from the success redirect alone.

## Product release checklist
- Final proofread and version every workbook/PDF.
- Add a license / personal-use terms page.
- Add support and refund policy for digital products.
- Test mobile download and print-to-PDF on Android and desktop.
- Enable live mode only after Paymob approval and full end-to-end test.
