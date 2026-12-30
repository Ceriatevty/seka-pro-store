# SEKA Digital — Manual e& money workflow

## What is in this release
- A Worker API for wallet information, order submission, private receipt storage, and admin review.
- A D1 migration at `migrations/0001_orders.sql`.
- Customer checkout page: `/digital/checkout.html`.
- Admin review page: `/digital/admin-orders.html`.

## Important: not live until Cloudflare resources are connected
The Worker deliberately returns a service-unavailable response until both bindings exist. Do not advertise paid checkout yet.

1. In Cloudflare Workers & Pages, open the `seka-pro-store` Worker and create a D1 database named `seka-orders`.
2. Run the SQL in `migrations/0001_orders.sql` in that database's console.
3. Create a private R2 bucket named `seka-private-digital`. Keep public access disabled.
4. Add these bindings to the Worker:
   - D1: variable name `DB`, database `seka-orders`.
   - R2: variable name `PRIVATE_FILES`, bucket `seka-private-digital`.
5. Add Worker secrets:
   - `SEKA_WALLET_NUMBER`: the e& money wallet number (never put it in GitHub).
   - `SEKA_ADMIN_TOKEN`: a long random admin-only password. Do not share it.
6. Deploy the Worker after bindings and secrets are saved.

## Customer flow
The customer chooses one of the three listed kits, transfers the displayed amount to the wallet, and submits their name, phone, transfer reference, and receipt. The order is saved as `pending`. Uploading a receipt is not proof of payment.

## Admin review
Open `/digital/admin-orders.html`, enter the `SEKA_ADMIN_TOKEN`, inspect the receipt and independently verify the incoming transfer in the e& money app. Only then mark the order paid. Reject invalid or unmatched transfers.

## Delivery is not enabled yet
This release does not expose paid product files and does not automatically deliver anything after approval. Before selling, upload the final paid files to the private R2 bucket and implement a paid-order-only, expiring download endpoint. Never put paid files in the public static directory or public GitHub repository.

## Security notes
- Receipts are stored in private R2 and served only through an authenticated admin endpoint.
- Maximum receipt size is 4 MB; accepted types are JPG, PNG, WEBP, and PDF.
- Admin endpoints require a bearer token.
- Add Cloudflare rate limiting/WAF rules before public promotion. Restrict CORS to the production origin if a separate origin is introduced.
