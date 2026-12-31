# SEKA PRO DIGITAL — manual wallet payment + private D1 delivery

## What is implemented
- Ten bilingual digital products with individual checkout prices.
- Customer orders are saved in D1 as pending.
- Payment is manual through the configured e& money wallet; a reference number is collected.
- An admin must independently confirm that the transfer arrived before approving an order.
- Paid files are stored as private BLOB records in D1 (no R2 bucket required).
- Approval creates a private download token that expires after 7 days.
- Three free samples are served publicly from the same D1 file store.

## Cloudflare requirements
1. Keep the D1 binding named `DB` pointing to `seka-pro1`.
2. Add Worker secret `SEKA_WALLET_NUMBER` with the receiving wallet number. The checkout remains disabled if this is missing.
3. Add Worker secret `SEKA_ADMIN_TOKEN` with a long random admin-only token. Never share it with customers.
4. Deploy the Worker. No R2 bucket or `PRIVATE_FILES` binding is required.
5. The Worker creates the `digital_files` table when the admin uploads the product bundle and adds the order download-token columns if they are missing.

## One-time product file upload
1. Download the launch ZIP: `SEKA-PRO-DIGITAL-FULL-BUNDLE.zip`.
2. Open `/digital/admin-files.html`.
3. Enter `SEKA_ADMIN_TOKEN`, select the ZIP, and upload it.
4. The page extracts the ten paid product files, the Money Master budget spreadsheet, the Business Control operations workbook, and the three free sample files in the browser, then stores them in private D1 records. Paid files are not placed in the public website directory or public GitHub repository. The supplied full launch archive contains 15 uploadable files in total.

## Customer flow
1. Customer chooses one of the ten products and opens checkout.
2. Checkout displays the configured wallet number and the exact price.
3. Customer transfers the amount and submits name, phone, product, and transfer reference.
4. The order is stored as `pending`. A transfer reference or screenshot is not proof of payment.

## Admin review and delivery
1. Open `/digital/admin-orders.html` and enter `SEKA_ADMIN_TOKEN`.
2. Independently verify the incoming transfer in the wallet app.
3. Only then mark the order as paid. The Worker creates a private seven-day download link.
4. Copy and send that link to the customer through the phone/WhatsApp contact they supplied.
5. Customers can download only files belonging to the approved product order. Never approve an unverified transfer.

## Important limitations
- This is a real manual-payment store, not an automated card-payment gateway.
- Payment verification and sending the download link remain manual.
- Private download links expire after seven days.
- Prices are launch defaults and should be reviewed before promotion.
- Keep `SEKA_ADMIN_TOKEN` secret. Do not put it in public source code or share it with customers.
