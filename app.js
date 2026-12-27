const products = [
 {id:1,name:"منظم أدراج متعدد الاستخدام",category:"home",categoryName:"للبيت",price:145,icon:"▤",tone:"#edf1dc",tag:"اختيار عملي"},
 {id:2,name:"زجاجة مياه حرارية",category:"daily",categoryName:"استخدام يومي",price:220,icon:"♜",tone:"#e5eee8",tag:"لليوم كله"},
 {id:3,name:"مصباح مكتب LED",category:"tech",categoryName:"إلكترونيات",price:280,icon:"☼",tone:"#f3ead8",tag:"إضاءة مريحة"},
 {id:4,name:"علبة تنظيم للمطبخ",category:"home",categoryName:"للبيت",price:115,icon:"▣",tone:"#f1e9df",tag:"ترتيب أسهل"},
 {id:5,name:"حامل موبايل مكتبي",category:"tech",categoryName:"إلكترونيات",price:95,icon:"▱",tone:"#e9edf0",tag:"مفيد للشغل"},
 {id:6,name:"شنطة تسوق قابلة للطي",category:"daily",categoryName:"استخدام يومي",price:75,icon:"◇",tone:"#eee9f1",tag:"خفيفة وعملية"},
 {id:7,name:"طقم أدوات تنظيف صغير",category:"home",categoryName:"للبيت",price:130,icon:"✳",tone:"#e7eee2",tag:"للاستخدام اليومي"},
 {id:8,name:"كابل شحن متعدد",category:"tech",categoryName:"إلكترونيات",price:85,icon:"⌁",tone:"#eeeae1",tag:"حجم عملي"}
];
let activeFilter="all", query="", cart={};
const money=n=>new Intl.NumberFormat("ar-EG").format(n)+" ج.م";
const grid=document.getElementById("productGrid");
function renderProducts(){
 const shown=products.filter(p=>(activeFilter==="all"||p.category===activeFilter)&&(p.name.includes(query)||p.categoryName.includes(query)));
 grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-visual" style="--tone:${p.tone}"><span class="tag">${p.tag}</span><span class="symbol">${p.icon}</span></div><div class="product-info"><span class="product-category">${p.categoryName}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="أضف ${p.name} للسلة">+</button></div></div></article>`).join("");
 document.getElementById("emptyState").hidden=shown.length>0;
}
function renderCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0);
 document.getElementById("cartCount").textContent=entries.reduce((s,[,q])=>s+q,0);
 document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)} للقطعة</small></div><div class="quantity"><button data-change="${id}" data-delta="-1">−</button><b>${q}</b><button data-change="${id}" data-delta="1">+</button></div></div>`}).join(""):'<p class="empty-state">السلة لسه فاضية — اختار حاجة تعجبك ✦</p>';
 document.getElementById("cartTotal").textContent=money(entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0));
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");document.getElementById("overlay").classList.remove("show")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();b.textContent="✓";setTimeout(()=>b.textContent="+",650)});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const id=b.dataset.change;cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];renderCart()});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.trim();renderProducts()});
document.getElementById("searchFocus").addEventListener("click",()=>{document.getElementById("searchInput").focus();document.getElementById("products").scrollIntoView({behavior:"smooth"})});
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("copyOrder").addEventListener("click",async()=>{const entries=Object.entries(cart).filter(([,q])=>q>0);const lines=entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `${p.name} × ${q} = ${money(p.price*q)}`});const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);const msg="ملخص سلة SEKA (تجريبي)\n"+lines.join("\n")+"\nالإجمالي التقديري: "+money(total)+"\nهذا ملخص فقط وليس طلب شراء مؤكد.";const out=document.getElementById("copyFeedback");try{await navigator.clipboard.writeText(msg);out.textContent="تم نسخ الملخص بنجاح."}catch(e){out.textContent="المتصفح لم يسمح بالنسخ. حاول تاني."}
document.getElementById("year").textContent=new Date().getFullYear();
});renderProducts();renderCart();