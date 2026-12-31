# SEKA Digital — manual wallet workflow without R2

## Current scope
- Physical products remain affiliate referrals; customers buy on the original retailer website.
- Digital checkout uses manual e& money verification and D1 order records.
- R2 is not required for order submission or admin review.
- No card gateway, receipt storage, or automatic file delivery is enabled.

## Cloudflare setup
1. Keep the existing D1 binding named DB.
2. Apply migrations/0001_orders.sql and migrations/0002_paid_downloads.sql to the existing seka-pro1 database if not already applied.
3. Add Worker secret SEKA_WALLET_NUMBER with the receiving wallet number.
4. Add Worker secret SEKA_ADMIN_TOKEN with a long random admin-only token. Never share it.
5. Deploy the Worker. No R2 bucket or PRIVATE_FILES binding is needed for order intake and review.

## Customer flow
The customer transfers the displayed amount and submits name, phone, selected kit, and transfer reference. The order is saved as pending in D1. A transfer reference or screenshot is not proof of payment.

## Admin review and fulfillment
Open /digital/admin-orders.html and enter SEKA_ADMIN_TOKEN. Independently verify the incoming transfer in the wallet app before marking an order paid. After approval, deliver the matching paid kit manually through a private channel. Never send files before confirming payment.

## Limitations
- Receipt uploads and preview are disabled while R2 is unavailable.
- Paid-file downloads are not automated; manual fulfillment is required.
- Never place paid ZIP files in the public website directory or public GitHub repository.
- Add rate limiting and restrict CORS to the production origin before public promotion.
