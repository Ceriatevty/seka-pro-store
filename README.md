# SEKA product publishing rules

SEKA is an affiliate discovery storefront. Customers complete checkout on the original retailer website.

## A product may be published only when all are true
- The product page is checked and available for Egypt.
- A clear, authorized product image is available.
- The product name, category, retailer, and description are checked.
- The exact product-level affiliate URL is generated in the retailer's affiliate dashboard and tested.
- The record has `status: "active"`.

## Product record fields
Add verified records to the `products` array at the top of `app.js`:

```js
{
  name: "Product name",
  category: "tech",
  categoryName: "إلكترونيات وموبايلات",
  brand: "Brand",
  retailer: "Noon Egypt",
  description: "Short factual description",
  price: 0,
  currency: "EGP",
  rating: "4.5",
  imageUrl: "https://…",
  originalUrl: "https://…",
  affiliateUrl: "https://…",
  status: "active"
}
```

Use the exact product affiliate URL in `affiliateUrl`. Do not substitute a retailer homepage, category URL, or ordinary share URL. Draft records must not be shown to visitors.

## Current state
- Egypt is the first launch market; Saudi Arabia follows.
- Checkout, payment, delivery, and returns remain on the retailer's website.
- No product is published yet because product-level tracked links and image assets have not been verified.
- Candidate products and observed Noon Egypt listing signals are tracked in `CATALOG-REVIEW-EG.md`.
- The storefront intentionally refuses to render a product unless it has `status: "active"` and a valid HTTPS affiliate URL.
