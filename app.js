// SEKA affiliate catalog — Egypt first, Saudi Arabia next.
// Only verified products with an approved HTTPS affiliate URL can go live.
const products = [];
let activeFilter = "all";
let query = "";
const grid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const money = (n, c = "EGP") => new Intl.NumberFormat("ar-EG", { style: "currency", currency: c, maximumFractionDigits: 2 }).format(n);
const categoryIcons = { tech: "⚡", home: "⌂", fashion: "✦", beauty: "✿", sports: "◉", auto: "◈", pets: "♡" };
const safeUrl = value => {
  try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; }
  catch { return ""; }
};
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function renderProducts() {
  // Never expose draft items or products without a verified affiliate destination.
  const liveProducts = products.filter(p => p.status === "active" && safeUrl(p.affiliateUrl));
  const shown = liveProducts.filter(p =>
    (activeFilter === "all" || p.category === activeFilter) &&
    [p.name, p.categoryName, p.brand, p.retailer].join(" ").toLowerCase().includes(query.toLowerCase())
  );

  grid.innerHTML = shown.map(p => {
    const imageUrl = safeUrl(p.imageUrl);
    const image = imageUrl
      ? `<img class="product-image" src="${imageUrl}" alt="${escapeHTML(p.name)}" loading="lazy">`
      : `<div class="product-visual product-photo-placeholder"><span class="symbol">${categoryIcons[p.category] || "✦"}</span><small>${escapeHTML(p.brand || "SEKA PICK")}</small></div>`;
    return `<article class="product-card">
      ${image}
      <div class="product-info"><span class="product-category">${escapeHTML(p.categoryName)}</span><h3>${escapeHTML(p.name)}</h3>
      <p class="product-description">${escapeHTML(p.description || "")}</p>
      <div class="product-meta"><span>${escapeHTML(p.retailer || "المتجر الأصلي")}</span>${p.rating ? `<span>★ ${escapeHTML(p.rating)}</span>` : ""}</div>
      <div class="product-bottom"><span class="price">${Number.isFinite(Number(p.price)) && p.price !== "" ? money(Number(p.price), p.currency || "EGP") : "تحقق من السعر"}</span></div>
      <a class="outbound-button" href="${safeUrl(p.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener">اشترِ من المتجر الأصلي <span>↗</span></a>
    </div></article>`;
  }).join("");

  if (shown.length) {
    emptyState.hidden = true;
  } else {
    emptyState.hidden = false;
    emptyState.textContent = liveProducts.length
      ? "ملقيناش منتجات مطابقة لبحثك. جرّب كلمة تانية أو اختار قسم مختلف."
      : "بنراجع أول مجموعة من المنتجات وروابط العمولة والصور قبل نشرها. قريبًا هتلاقي هنا اختيارات SEKA الموثوقة — من غير روابط شراء غير مؤكدة.";
  }
}

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", e => { query = e.target.value.trim(); renderProducts(); });
document.getElementById("searchFocus").addEventListener("click", () => {
  document.getElementById("searchInput").focus();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
