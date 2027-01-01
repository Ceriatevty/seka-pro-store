const PRODUCTS = {
  "money-master": { name: "Money Master Planner", amount: 149 },
  "debt-free": { name: "Debt-Free Roadmap", amount: 99 },
  "business-control": { name: "Small Business Control Kit", amount: 249 },
  "profit-lab": { name: "Smart Pricing & Profit Lab", amount: 129 },
  "career-launch": { name: "Career Launch CV Kit", amount: 129 },
  "job-search": { name: "Job Search Command Center", amount: 99 },
  "study-sprint": { name: "Study Sprint Planner", amount: 79 },
  "home-command": { name: "Family & Home Command Planner", amount: 79 },
  "creator-kit": { name: "Content Creator Starter Kit", amount: 99 },
  "pet-care": { name: "Pet Care & Training Tracker", amount: 79 }
};
const DIGITAL_FILE_ALLOWLIST = {
  "money-master": ["money-master-bilingual-editable.docx", "money-master-editable-budget.xlsx"],
  "debt-free": ["debt-roadmap-bilingual-editable.docx"],
  "business-control": ["business-control-bilingual-editable.docx", "SEKA-Business-Control-Premium.xlsx"],
  "profit-lab": ["profit-lab-bilingual-editable.docx"],
  "career-launch": ["career-launch-bilingual-editable.docx"],
  "job-search": ["job-search-bilingual-editable.docx"],
  "study-sprint": ["study-sprint-bilingual-editable.docx"],
  "home-command": ["home-command-bilingual-editable.docx"],
  "creator-kit": ["creator-kit-bilingual-editable.docx"],
  "pet-care": ["pet-care-bilingual-editable.docx"],
  "free-weekly-reset": ["free-weekly-reset-bilingual.docx"],
  "free-content-calendar": ["free-content-calendar-bilingual.docx"],
  "free-pet-care-log": ["free-pet-care-log-bilingual.docx"]
};
async function ensureDigitalTables(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS digital_files (file_name TEXT PRIMARY KEY, product_slug TEXT NOT NULL, content_type TEXT NOT NULL, file_data BLOB NOT NULL, is_free INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
}
async function ensureOrderDeliveryColumns(db) {
  for (const sql of [
    "ALTER TABLE orders ADD COLUMN download_token TEXT",
    "ALTER TABLE orders ADD COLUMN download_expires_at TEXT",
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_download_token ON orders(download_token)"
  ]) { try { await db.prepare(sql).run(); } catch {} }
}
const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const cors = {"access-control-allow-origin":"*","access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"Content-Type,Authorization"};
function reply(data,status=200){const r=json(data,status);const h=new Headers(r.headers);Object.entries(cors).forEach(([k,v])=>h.set(k,v));return new Response(r.body,{status,headers:h});}
function clean(v,n){return String(v??"").trim().slice(0,n);}
function authorized(req,env){const h=req.headers.get("authorization")||"";return !!env.SEKA_ADMIN_TOKEN && h==="Bearer "+env.SEKA_ADMIN_TOKEN;}
export default {
 async fetch(req,env){
  const url=new URL(req.url);
  if(req.method==="OPTIONS") return new Response(null,{status:204,headers:cors});
  if(url.pathname==="/api/payment-info" && req.method==="GET") return reply({walletNumber:env.SEKA_WALLET_NUMBER||"",walletName:"e& money",available:!!env.SEKA_WALLET_NUMBER});
  if(url.pathname==="/api/orders" && req.method==="POST"){
   if(!env.DB) return reply({error:"قاعدة بيانات الطلبات غير متاحة."},503);
   if(!env.SEKA_WALLET_NUMBER) return reply({error:"الدفع غير مفعّل حاليًا. تواصل مع SEKA قبل التحويل."},503);
   try{
    const form=await req.formData();
    const name=clean(form.get("name"),100), phone=clean(form.get("phone"),30), slug=clean(form.get("product"),40), ref=clean(form.get("reference"),80);
    const product=PRODUCTS[slug];
    if(!name||!phone||!/^[-+0-9() ]{8,30}$/.test(phone)||!product||!ref) return reply({error:"راجع الاسم والهاتف ومرجع التحويل."},400);
    const id=crypto.randomUUID(), key="manual-verification";
    await env.DB.prepare("INSERT INTO orders (id, customer_name, customer_phone, product_slug, amount, transfer_reference, receipt_key, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now'))").bind(id,name,phone,slug,product.amount,ref,key).run();
    return reply({ok:true,orderId:id,message:"استلمنا طلبك للمراجعة. لن يتم إرسال الملف قبل تأكيد وصول التحويل."},201);
   }catch(e){return reply({error:"تعذر تسجيل الطلب الآن. حاول مرة أخرى لاحقًا."},500);}
  }
  if(url.pathname==="/api/orders/download" && req.method==="GET") return reply({error:"التسليم اليدوي مطلوب بعد تأكيد الدفع."},503);
  if(url.pathname==="/api/admin/receipt" && req.method==="GET") return reply({error:"رفع الإيصالات متوقف مؤقتًا."},410);
  if(url.pathname==="/api/admin/orders" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير مربوطة."},503);
   await ensureOrderDeliveryColumns(env.DB);
   const rows=await env.DB.prepare("SELECT id,customer_name,customer_phone,product_slug,amount,transfer_reference,status,created_at,reviewed_at,review_note,download_token,download_expires_at,receipt_key FROM orders ORDER BY created_at DESC LIMIT 100").all();
   const orders=(rows.results||[]).map(({receipt_key,...o})=>o);
   return reply({orders});
  }
  if(url.pathname==="/api/admin/review" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير مربوطة."},503);
   const body=await req.json().catch(()=>({})), id=clean(body.id,80), status=body.status, note=clean(body.note,500);
   if(!id||!["paid","rejected"].includes(status)) return reply({error:"بيانات المراجعة غير صحيحة."},400);
   await ensureOrderDeliveryColumns(env.DB);
   const token=status==="paid"?crypto.randomUUID():null;
   const expiry=status==="paid"?new Date(Date.now()+7*24*60*60*1000).toISOString().replace("T"," ").slice(0,19):null;
   const result=await env.DB.prepare("UPDATE orders SET status=?, reviewed_at=datetime('now'), review_note=?, download_token=?, download_expires_at=? WHERE id=? AND status='pending'").bind(status,note,token,expiry,id).run();
   if(!result.meta?.changes) return reply({error:"الطلب غير موجود أو تمت مراجعته."},409);
   return reply({ok:true,message:token?"تم اعتماد الدفع. رابط تنزيل المنتج صالح لمدة 7 أيام.":"تم تحديث حالة الطلب.",downloadUrl:token?"/digital/delivery.html?token="+encodeURIComponent(token):null});
  }

  if(url.pathname==="/api/admin/digital-files" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await ensureDigitalTables(env.DB);
   const rows=await env.DB.prepare("SELECT file_name,product_slug,content_type,is_free,updated_at FROM digital_files ORDER BY product_slug,file_name").all();
   return reply({files:rows.results||[]});
  }
  if(url.pathname==="/api/admin/digital-files" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    const form=await req.formData(), slug=clean(form.get("slug"),40), file=form.get("file");
    if(!file||typeof file.arrayBuffer!=="function"||!DIGITAL_FILE_ALLOWLIST[slug]||!DIGITAL_FILE_ALLOWLIST[slug].includes(file.name)) return reply({error:"اسم الملف أو المنتج غير مسموح."},400);
    if(file.size>1500000) return reply({error:"حجم الملف أكبر من الحد المسموح."},413);
    await ensureDigitalTables(env.DB);
    const isFree=slug.startsWith("free-")?1:0, bytes=await file.arrayBuffer();
    await env.DB.prepare("INSERT INTO digital_files (file_name,product_slug,content_type,file_data,is_free,updated_at) VALUES (?,?,?,?,?,datetime('now')) ON CONFLICT(file_name) DO UPDATE SET product_slug=excluded.product_slug,content_type=excluded.content_type,file_data=excluded.file_data,is_free=excluded.is_free,updated_at=datetime('now')").bind(file.name,slug,file.type||"application/octet-stream",bytes,isFree).run();
    return reply({ok:true,fileName:file.name,productSlug:slug,isFree:!!isFree},201);
   }catch(e){return reply({error:"تعذر حفظ الملف في قاعدة البيانات."},500);}
  }
  if(url.pathname==="/api/digital/sample" && req.method==="GET"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   const slug=clean(url.searchParams.get("slug"),40);
   await ensureDigitalTables(env.DB);
   const file=await env.DB.prepare("SELECT file_name,content_type,file_data FROM digital_files WHERE product_slug=? AND is_free=1").bind(slug).first();
   if(!file) return reply({error:"العينة غير مرفوعة بعد."},404);
   return new Response(file.file_data,{headers:{...cors,"content-type":file.content_type,"content-disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(file.file_name),"cache-control":"public, max-age=3600"}});
  }
  if(url.pathname==="/api/digital/order-files" && req.method==="GET"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   const token=clean(url.searchParams.get("token"),100);
   await ensureOrderDeliveryColumns(env.DB);
   const order=await env.DB.prepare("SELECT product_slug FROM orders WHERE status='paid' AND download_token=? AND (download_expires_at IS NULL OR download_expires_at>datetime('now'))").bind(token).first();
   if(!order) return reply({error:"رابط التنزيل غير صالح أو انتهت صلاحيته."},403);
   await ensureDigitalTables(env.DB);
   const rows=await env.DB.prepare("SELECT file_name,content_type FROM digital_files WHERE product_slug=? AND is_free=0 ORDER BY file_name").bind(order.product_slug).all();
   return reply({productSlug:order.product_slug,files:rows.results||[]});
  }
  if(url.pathname==="/api/digital/download" && req.method==="GET"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   const token=clean(url.searchParams.get("token"),100), fileName=clean(url.searchParams.get("file"),180);
   await ensureOrderDeliveryColumns(env.DB);
   const order=await env.DB.prepare("SELECT product_slug FROM orders WHERE status='paid' AND download_token=? AND (download_expires_at IS NULL OR download_expires_at>datetime('now'))").bind(token).first();
   if(!order) return reply({error:"رابط التنزيل غير صالح أو انتهت صلاحيته."},403);
   await ensureDigitalTables(env.DB);
   const file=await env.DB.prepare("SELECT file_name,content_type,file_data FROM digital_files WHERE product_slug=? AND file_name=? AND is_free=0").bind(order.product_slug,fileName).first();
   if(!file) return reply({error:"الملف غير متاح لهذا الطلب."},404);
   return new Response(file.file_data,{headers:{...cors,"content-type":file.content_type,"content-disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(file.file_name),"cache-control":"private, no-store"}});
  }
  if(url.pathname==="/api/marketplace/listings" && req.method==="GET"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS marketplace_listings (id TEXT PRIMARY KEY, seller_type TEXT NOT NULL, seller_name TEXT NOT NULL, seller_phone TEXT NOT NULL, city TEXT NOT NULL, product_name TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL, price REAL NOT NULL, image_url TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', commission_rate REAL, created_at TEXT NOT NULL DEFAULT (datetime('now')), reviewed_at TEXT)").run();
    const rows=await env.DB.prepare("SELECT id,seller_type,seller_name,city,product_name,category,description,price,image_url,created_at FROM marketplace_listings WHERE status='approved' ORDER BY created_at DESC LIMIT 100").all();
    return reply({listings:rows.results||[]});
   }catch(e){return reply({error:"تعذر تحميل منتجات Marketplace."},500);}
  }
  if(url.pathname==="/api/marketplace/listings" && req.method==="POST"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    const body=await req.json().catch(()=>({}));
    const sellerType=clean(body.sellerType,20), sellerName=clean(body.sellerName,100), phone=clean(body.phone,30), city=clean(body.city,80);
    const productName=clean(body.productName,120), category=clean(body.category,40), description=clean(body.description,1200), imageUrl=clean(body.imageUrl,1000);
    const price=Number(body.price);
    let image;
    try{image=new URL(imageUrl);}catch{image=null;}
    if(!["individual","merchant","company"].includes(sellerType)||!sellerName||!/^[-+0-9() ]{8,30}$/.test(phone)||!city||!productName||!category||description.length<20||!Number.isFinite(price)||price<=0||price>100000000||!image||image.protocol!=="https:"||body.agree!==true){
     return reply({error:"راجع البيانات، ورابط الصورة https، والموافقة على شروط العرض."},400);
    }
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS marketplace_listings (id TEXT PRIMARY KEY, seller_type TEXT NOT NULL, seller_name TEXT NOT NULL, seller_phone TEXT NOT NULL, city TEXT NOT NULL, product_name TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL, price REAL NOT NULL, image_url TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', commission_rate REAL, created_at TEXT NOT NULL DEFAULT (datetime('now')), reviewed_at TEXT)").run();
    const id=crypto.randomUUID();
    await env.DB.prepare("INSERT INTO marketplace_listings (id,seller_type,seller_name,seller_phone,city,product_name,category,description,price,image_url,status) VALUES (?,?,?,?,?,?,?,?,?,?,'pending')").bind(id,sellerType,sellerName,phone,city,productName,category,description,price,imageUrl).run();
    return reply({ok:true,id,message:"استلمنا منتجك. سيظهر بعد المراجعة والاتفاق على نسبة العمولة وشروط البيع."},201);
   }catch(e){return reply({error:"تعذر إرسال المنتج الآن. حاول مرة أخرى."},500);}
  }

  if(url.pathname==="/api/marketplace/leads" && req.method==="POST"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    const body=await req.json().catch(()=>({})), listingId=clean(body.listingId,80), name=clean(body.name,100), phone=clean(body.phone,30), message=clean(body.message,500);
    if(!listingId||!name||!/^[-+0-9() ]{8,30}$/.test(phone)) return reply({error:"اكتب الاسم ورقم هاتف صحيح."},400);
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS marketplace_leads (id TEXT PRIMARY KEY, listing_id TEXT NOT NULL, customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL, message TEXT, status TEXT NOT NULL DEFAULT 'new', sale_amount REAL, commission_amount REAL, created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
    const exists=await env.DB.prepare("SELECT id FROM marketplace_listings WHERE id=? AND status='approved'").bind(listingId).first();
    if(!exists) return reply({error:"المنتج غير متاح حاليًا."},404);
    const id=crypto.randomUUID();
    await env.DB.prepare("INSERT INTO marketplace_leads (id,listing_id,customer_name,customer_phone,message) VALUES (?,?,?,?,?)").bind(id,listingId,name,phone,message).run();
    return reply({ok:true,message:"وصل طلبك. فريق SEKA هيراجع الطلب ويتابع التواصل."},201);
   }catch(e){return reply({error:"تعذر إرسال طلب التواصل."},500);}
  }
  if(url.pathname==="/api/admin/marketplace/listings" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await env.DB.prepare("CREATE TABLE IF NOT EXISTS marketplace_listings (id TEXT PRIMARY KEY, seller_type TEXT NOT NULL, seller_name TEXT NOT NULL, seller_phone TEXT NOT NULL, city TEXT NOT NULL, product_name TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL, price REAL NOT NULL, image_url TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', commission_rate REAL, created_at TEXT NOT NULL DEFAULT (datetime('now')), reviewed_at TEXT)").run();
   const rows=await env.DB.prepare("SELECT * FROM marketplace_listings ORDER BY created_at DESC LIMIT 200").all();
   return reply({listings:rows.results||[]});
  }


  if(url.pathname==="/api/admin/marketplace/lead-sale" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   const body=await req.json().catch(()=>({})), id=clean(body.id,80), saleAmount=Number(body.saleAmount);
   if(!id||!Number.isFinite(saleAmount)||saleAmount<=0) return reply({error:"أدخل قيمة بيع صحيحة."},400);
   const lead=await env.DB.prepare("SELECT l.id,p.commission_rate FROM marketplace_leads l JOIN marketplace_listings p ON p.id=l.listing_id WHERE l.id=? AND l.status='new' AND p.status='approved'").bind(id).first();
   if(!lead||!lead.commission_rate) return reply({error:"الطلب غير موجود أو لا توجد عمولة متفق عليها."},404);
   const commission=Math.round(saleAmount*lead.commission_rate)/100;
   const result=await env.DB.prepare("UPDATE marketplace_leads SET status='sold',sale_amount=?,commission_amount=? WHERE id=? AND status='new'").bind(saleAmount,commission,id).run();
   if(!result.meta?.changes) return reply({error:"تم تحديث الطلب مسبقًا."},409);
   return reply({ok:true,saleAmount,commissionAmount:commission,commissionRate:lead.commission_rate});
  }
  if(url.pathname==="/api/admin/marketplace/leads" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await env.DB.prepare("CREATE TABLE IF NOT EXISTS marketplace_leads (id TEXT PRIMARY KEY, listing_id TEXT NOT NULL, customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL, message TEXT, status TEXT NOT NULL DEFAULT 'new', sale_amount REAL, commission_amount REAL, created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
   const rows=await env.DB.prepare("SELECT l.*,p.product_name,p.seller_name,p.seller_phone FROM marketplace_leads l JOIN marketplace_listings p ON p.id=l.listing_id ORDER BY l.created_at DESC LIMIT 200").all();
   return reply({leads:rows.results||[]});
  }
  if(url.pathname==="/api/admin/marketplace/review" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   const body=await req.json().catch(()=>({})), id=clean(body.id,80), status=body.status, rate=Number(body.commissionRate);
   if(!id||!["approved","rejected"].includes(status)||(status==="approved"&&(!Number.isFinite(rate)||rate<=0||rate>50))) return reply({error:"للنشر، حدد نسبة عمولة متفقًا عليها بين 0 و50%."},400);
   const result=await env.DB.prepare("UPDATE marketplace_listings SET status=?, commission_rate=?, reviewed_at=datetime('now') WHERE id=? AND status='pending'").bind(status,status==="approved"?rate:null,id).run();
   if(!result.meta?.changes) return reply({error:"الطلب غير موجود أو تمت مراجعته."},409);
   return reply({ok:true});
  }

  // Product images are stored as bounded image blobs in D1 for the starter deployment.
  async function ensureOwnImageTables(db){
   await db.prepare("CREATE TABLE IF NOT EXISTS own_product_images (id TEXT PRIMARY KEY, content_type TEXT NOT NULL, image_data BLOB NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
  }
  if(url.pathname==="/api/admin/own-product-image" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    const form=await req.formData(), file=form.get("image");
    if(!file||typeof file.arrayBuffer!=="function") return reply({error:"اختر صورة أولًا."},400);
    const allowed=["image/jpeg","image/png","image/webp"];
    if(!allowed.includes(file.type)) return reply({error:"الصيغ المدعومة: JPG وPNG وWebP."},415);
    if(file.size<1||file.size>900000) return reply({error:"حجم الصورة بعد الضغط يجب ألا يتجاوز 900 كيلوبايت."},413);
    const bytes=new Uint8Array(await file.arrayBuffer());
    const isJpeg=bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff;
    const isPng=bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47;
    const isWebp=String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP";
    if(!(isJpeg||isPng||isWebp)) return reply({error:"محتوى الملف لا يطابق صيغة صورة مدعومة."},415);
    await ensureOwnImageTables(env.DB);
    const id=crypto.randomUUID();
    await env.DB.prepare("INSERT INTO own_product_images (id,content_type,image_data) VALUES (?,?,?)").bind(id,file.type,bytes).run();
    return reply({ok:true,imageUrl:"/api/own-product-image?id="+encodeURIComponent(id)},201);
   }catch(e){return reply({error:"تعذر رفع الصورة إلى التخزين."},500);}
  }
  if(url.pathname==="/api/own-product-image" && req.method==="GET"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   const id=clean(url.searchParams.get("id"),80);
   if(!id) return reply({error:"الصورة غير موجودة."},400);
   try{
    await ensureOwnImageTables(env.DB);
    const row=await env.DB.prepare("SELECT content_type,image_data FROM own_product_images WHERE id=?").bind(id).first();
    if(!row) return reply({error:"الصورة غير موجودة."},404);
    const stored=row.image_data;
    const imageBytes=Array.isArray(stored)?Uint8Array.from(stored):stored instanceof ArrayBuffer?new Uint8Array(stored):ArrayBuffer.isView(stored)?new Uint8Array(stored.buffer,stored.byteOffset,stored.byteLength):typeof stored==="string"?Uint8Array.from(atob(stored),c=>c.charCodeAt(0)):stored&&typeof stored==="object"&&Array.isArray(stored.data)?Uint8Array.from(stored.data):null;
    if(!imageBytes||imageBytes.byteLength<1){
     const meta=await env.DB.prepare("SELECT typeof(image_data) AS storage_type, length(image_data) AS stored_length FROM own_product_images WHERE id=?").bind(id).first();
     return reply({error:"تعذر قراءة بايتات الصورة المخزنة.",diagnostic:{js_type:typeof stored,constructor:stored?.constructor?.name||null,keys:stored&&typeof stored==="object"?Object.keys(stored).slice(0,8):[],storage_type:meta?.storage_type||null,stored_length:meta?.stored_length??null,content_type:row.content_type||null}},500);
    }
    const type=["image/jpeg","image/png","image/webp"].includes(row.content_type)?row.content_type:"application/octet-stream";
    return new Response(imageBytes,{status:200,headers:{...cors,"content-type":type,"content-length":String(imageBytes.byteLength),"x-content-type-options":"nosniff","cache-control":"public, max-age=3600"}});
   }catch(e){return reply({error:"تعذر تحميل الصورة."},500);}
  }

  // SEKA-owned physical products: separate from affiliate and seller Marketplace.
  async function ensureOwnTables(db){
   await db.prepare("CREATE TABLE IF NOT EXISTS own_products (id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL, price REAL NOT NULL, cost REAL NOT NULL DEFAULT 0, image_url TEXT NOT NULL, source TEXT NOT NULL, stock INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
   await db.prepare("CREATE TABLE IF NOT EXISTS own_orders (id TEXT PRIMARY KEY, product_id TEXT NOT NULL, product_name TEXT NOT NULL, quantity INTEGER NOT NULL, unit_price REAL NOT NULL, total REAL NOT NULL, customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL, city TEXT NOT NULL, address TEXT NOT NULL, payment_method TEXT NOT NULL, payment_status TEXT NOT NULL DEFAULT 'unpaid', order_status TEXT NOT NULL DEFAULT 'new', notes TEXT, shipping_fee REAL NOT NULL DEFAULT 0, delivery_reference TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
   const cols=await db.prepare("PRAGMA table_info(own_orders)").all();
   const names=new Set((cols.results||[]).map(c=>c.name));
   if(!names.has("shipping_fee")) await db.prepare("ALTER TABLE own_orders ADD COLUMN shipping_fee REAL NOT NULL DEFAULT 0").run();
   if(!names.has("delivery_reference")) await db.prepare("ALTER TABLE own_orders ADD COLUMN delivery_reference TEXT").run();
  }
  if(url.pathname==="/api/own-products" && req.method==="GET"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await ensureOwnTables(env.DB);
   const rows=await env.DB.prepare("SELECT id,name,category,description,price,image_url,source,stock FROM own_products WHERE active=1 AND (source='supplier' OR stock>0) ORDER BY created_at DESC LIMIT 200").all();
   return reply({products:rows.results||[]});
  }
  if(url.pathname==="/api/own-orders" && req.method==="POST"){
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    await ensureOwnTables(env.DB);
    let reservedProductId=null,reservedQty=0;
    const b=await req.json().catch(()=>({})), productId=clean(b.productId,80), qty=Number(b.quantity), name=clean(b.name,100), phone=clean(b.phone,30), city=clean(b.city,80), address=clean(b.address,300), method=b.paymentMethod, notes=clean(b.notes,500);
    if(!productId||!Number.isInteger(qty)||qty<1||qty>20||!name||!/^[-+0-9() ]{8,30}$/.test(phone)||!city||!address||!["cod","wallet"].includes(method)) return reply({error:"راجع بيانات العميل والكمية وطريقة الدفع."},400);
    const p=await env.DB.prepare("SELECT id,name,price,source,stock,active FROM own_products WHERE id=? AND active=1").bind(productId).first();
    if(!p) return reply({error:"المنتج غير متاح حاليًا."},404);
    if(p.source==="own"){
     const upd=await env.DB.prepare("UPDATE own_products SET stock=stock-?,updated_at=datetime('now') WHERE id=? AND active=1 AND stock>=?").bind(qty,productId,qty).run();
     if(!upd.meta?.changes) return reply({error:"الكمية المطلوبة غير متاحة في المخزون."},409);
     reservedProductId=productId;reservedQty=qty;
    }
    const id=crypto.randomUUID(), total=Number((p.price*qty).toFixed(2));
    await env.DB.prepare("INSERT INTO own_orders (id,product_id,product_name,quantity,unit_price,total,customer_name,customer_phone,city,address,payment_method,notes) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)").bind(id,p.id,p.name,qty,p.price,total,name,phone,city,address,method,notes).run();
    reservedProductId=null;reservedQty=0;
    return reply({ok:true,orderId:id,total,message:method==="wallet"?"تم تسجيل الطلب. حوّل المبلغ إلى محفظة SEKA وانتظر تأكيد الإدارة قبل التجهيز.":"تم تسجيل طلبك بنجاح. سيتواصل فريق SEKA لتأكيد التوافر والتوصيل والدفع عند الاستلام."},201);
   }catch(e){
    if(reservedProductId&&reservedQty){try{await env.DB.prepare("UPDATE own_products SET stock=stock+?,updated_at=datetime('now') WHERE id=?").bind(reservedQty,reservedProductId).run();}catch{}}
    return reply({error:"تعذر تسجيل الطلب. حاول مرة أخرى."},500);
   }
  }
  if(url.pathname==="/api/admin/own-products" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await ensureOwnTables(env.DB);
   const rows=await env.DB.prepare("SELECT * FROM own_products ORDER BY created_at DESC LIMIT 300").all();
   return reply({products:rows.results||[]});
  }
  if(url.pathname==="/api/admin/own-products" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   try{
    await ensureOwnTables(env.DB);
    const b=await req.json().catch(()=>({})), id=clean(b.id,80), name=clean(b.name,120), category=clean(b.category,40), description=clean(b.description,1200), imageUrl=clean(b.imageUrl,1000), price=Number(b.price), cost=Number(b.cost||0), stock=Number(b.stock), source=b.source, active=b.active!==false;
    const localImage=/^\/api\/own-product-image\?id=[0-9a-f-]{36}$/i.test(imageUrl);
    let image=null;try{image=new URL(imageUrl)}catch{}
    const validImage=localImage||!!(image&&image.protocol==="https:"&&image.username===""&&image.password==="");
    if(!name||!category||description.length<10||!validImage||!Number.isFinite(price)||price<=0||!Number.isFinite(cost)||cost<0||!Number.isInteger(stock)||stock<0||!["own","supplier"].includes(source)) return reply({error:"راجع الاسم والقسم والوصف والسعر والتكلفة والمخزون ورابط صورة صالح."},400);
    if(id){
     const result=await env.DB.prepare("UPDATE own_products SET name=?,category=?,description=?,price=?,cost=?,image_url=?,source=?,stock=?,active=?,updated_at=datetime('now') WHERE id=?").bind(name,category,description,price,cost,imageUrl,source,stock,active?1:0,id).run();
     if(!result.meta?.changes) return reply({error:"المنتج غير موجود."},404);
     return reply({ok:true,id});
    }
    const newId=crypto.randomUUID();
    await env.DB.prepare("INSERT INTO own_products (id,name,category,description,price,cost,image_url,source,stock,active) VALUES (?,?,?,?,?,?,?,?,?,?)").bind(newId,name,category,description,price,cost,imageUrl,source,stock,active?1:0).run();
    return reply({ok:true,id:newId},201);
   }catch(e){return reply({error:"تعذر حفظ المنتج."},500);}
  }
  if(url.pathname==="/api/admin/own-orders" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await ensureOwnTables(env.DB);
   const rows=await env.DB.prepare("SELECT * FROM own_orders ORDER BY created_at DESC LIMIT 300").all();
   return reply({orders:rows.results||[]});
  }
  if(url.pathname==="/api/admin/own-orders/status" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير متاحة."},503);
   await ensureOwnTables(env.DB);
   const b=await req.json().catch(()=>({})), id=clean(b.id,80), status=b.status, paymentStatus=b.paymentStatus, shippingFee=Number(b.shippingFee??0), deliveryReference=clean(b.deliveryReference,120);
   if(!id||!["new","confirmed","preparing","shipped","delivered","cancelled"].includes(status)||!["unpaid","paid"].includes(paymentStatus)||!Number.isFinite(shippingFee)||shippingFee<0||shippingFee>100000) return reply({error:"راجع حالة الطلب والدفع وتكلفة الشحن."},400);
   const order=await env.DB.prepare("SELECT * FROM own_orders WHERE id=?").bind(id).first();
   if(!order) return reply({error:"الطلب غير موجود."},404);
   if(order.order_status==="cancelled"&&status!=="cancelled") return reply({error:"لا يمكن إعادة تفعيل طلب ملغي؛ أنشئ طلبًا جديدًا حتى يُحجز المخزون بصورة صحيحة."},409);
   if(order.order_status==="delivered"&&status!=="delivered") return reply({error:"الطلب تم تسليمه بالفعل ولا يمكن تغيير مساره من هذه الشاشة."},409);
   if(status==="delivered"&&paymentStatus!=="paid") return reply({error:"لا تسجل الطلب تم تسليمه قبل تأكيد تحصيل المبلغ فعليًا."},409);
   if(order.payment_method==="wallet"&&status!=="cancelled"&&paymentStatus!=="paid"&&["confirmed","preparing","shipped","delivered"].includes(status)) return reply({error:"لا تعتمد تجهيز أو شحن طلب المحفظة قبل التحقق من وصول التحويل فعليًا."},409);
   if(status==="cancelled"&&order.payment_status==="paid") return reply({error:"هذا الطلب مدفوع. راجع إجراء رد المبلغ أولًا قبل إلغائه."},409);
   const changed=await env.DB.prepare("UPDATE own_orders SET order_status=?,payment_status=?,shipping_fee=?,delivery_reference=?,updated_at=datetime('now') WHERE id=? AND order_status!='cancelled'").bind(status,paymentStatus,shippingFee,deliveryReference||null,id).run();
   if(!changed.meta?.changes) return reply({error:"تم تحديث الطلب بالفعل؛ أعد تحميل اللوحة."},409);
   if(status==="cancelled"){
    const p=await env.DB.prepare("SELECT source FROM own_products WHERE id=?").bind(order.product_id).first();
    if(p?.source==="own") await env.DB.prepare("UPDATE own_products SET stock=stock+?,updated_at=datetime('now') WHERE id=?").bind(order.quantity,order.product_id).run();
   }
   return reply({ok:true});
  }
  if(url.pathname.startsWith("/api/")) return reply({error:"غير موجود."},404);
  return env.ASSETS.fetch(req);
 }
};