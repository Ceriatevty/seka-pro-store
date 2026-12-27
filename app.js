// SEKA affiliate catalog — Egypt first, Saudi Arabia next.
// Add only verified products and approved affiliate URLs before publishing a product.
const products = [
  {
    id: "anker-pd20",
    name: "شاحن Anker PowerPort III USB-C PD",
    category: "tech",
    categoryName: "إلكترونيات وموبايلات",
    brand: "Anker",
    price: 320.10,
    currency: "EGP",
    rating: "4.5/5",
    reviews: "نحو 5 آلاف تقييم",
    retailer: "نون مصر",
    image: "",
    affiliateUrl: "",
    originalUrl: "https://www.noon.com/ar-eg/N53355498A/p/",
    description: "شاحن USB-C بقدرة 20 وات. تحقق من توافقه مع جهازك ومن تفاصيل البائع والضمان قبل الشراء.",
    status: "pending"
  }
];
let activeFilter = "all";
let query = "";
const grid = document.getElementById("productGrid");
const money = (n, c = "EGP") => new Intl.NumberFormat("ar-EG", { style: "currency", currency: c, maximumFractionDigits: 2 }).format(n);
const categoryIcons = { tech: "⚡", home: "⌂", fashion: "✦", beauty: "✿", sports: "◉", auto: "◈", pets: "♡" };

function renderProducts() {
  const shown = products.filter(p =>
    (activeFilter === "all" || p.category === activeFilter) &&
    [p.name, p.categoryName, p.brand, p.retailer].join(" ").toLowerCase().includes(query.toLowerCase())
  );
  grid.innerHTML = shown.map(p => {
    const ready = Boolean(p.affiliateUrl) && p.status === "active";
    const href = ready ? p.affiliateUrl : p.originalUrl;
    const action = ready ? "اشترِ من المتجر الأصلي" : p.originalUrl ? `عرض المنتج على ${p.retailer}` : "قريبًا — رابط الشراء قيد التجهيز";
    return `<article class="product-card">
      <div class="product-visual product-photo-placeholder"><span class="tag">${p.status === "active" ? "اختيار SEKA" : "قيد التجهيز"}</span><span class="symbol">${categoryIcons[p.category] || "✦"}</span><small>${p.brand || "اختيار SEKA"}</small></div>
      <div class="product-info"><span class="product-category">${p.categoryName}</span><h3>${p.name}</h3>
      <p class="product-description">${p.description || ""}</p>
      <div class="product-meta"><span>${p.retailer || "المتجر الأصلي"}</span>${p.rating ? `<span>★ ${p.rating}</span>` : ""}</div>
      <div class="product-bottom"><span class="price">${p.price ? money(p.price, p.currency) : "تحقق من السعر"}</span></div>
      <a class="outbound-button ${ready ? "" : "pending"}" href="${href || "#"}" ${href ? 'target="_blank" rel="sponsored nofollow noopener"' : 'aria-disabled="true"'}>${action}<span>↗</span></a>
    </div></article>`;
  }).join("");
  document.getElementById("emptyState").hidden = shown.length > 0;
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
