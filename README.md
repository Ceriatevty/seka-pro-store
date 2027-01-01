# SEKA product publishing rules

SEKA is an affiliate discovery storefront. Customers complete checkout on the original retailer website. SEKA does not take payment for marketplace products.

## Publishing rules
- The exact product page must be checked and available for Egypt.
- Product name, category, retailer, description, current price and seller must be reviewed.
- A clear product image must match the exact product/variant.
- Use a product-level affiliate URL generated in the retailer's partner dashboard whenever the program supports it.
- If no verified affiliate URL is available, a clearly labelled direct retailer link may be used; do not claim or forecast commission on direct links.
- Draft candidates must not be presented as approved or tracked products.

## Current Egypt catalog audit — 1 January 2027
- The storefront source currently contains 33 configured product records.
- 12 Noon records contain SEKA's Noon tracking parameters.
- 21 records use direct retailer links (including Jumia, Amazon Egypt and PetsEgypt); these are not counted as verified SEKA affiliate links.
- 6 records have no product image URL and currently fall back to a placeholder visual.
- Product URLs, seller status, stock, price and exact image/variant still need a final live check before paid promotion.
- Four additional Noon candidates were added to `catalog-draft-eg.json` as pending only. They are not part of the public storefront.
- Internal catalog research files are excluded from public static assets.

## Product record fields
Add verified records to the `sourceProducts` array at the top of `app.js`:

```js
{
  name: "Product name",
  category: "tech",
  categoryName: "Electronics",
  brand: "Brand",
  retailer: "Noon Egypt",
  description: "Short factual description",
  price: "0",
  currency: "EGP",
  rating: "4.5",
  imageUrl: "https://…",
  affiliateUrl: "https://…",
  status: "active"
}
```

For Noon affiliate links, confirm the product-level tracking URL in the Noon partner dashboard before marking a draft as active. Prices are snapshots, not guarantees; refresh them before campaigns.
