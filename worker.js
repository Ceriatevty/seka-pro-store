const PRODUCTS = {
  "business-control": { name: "Business Control Kit", amount: 249 },
  "money-master": { name: "Money Master Bundle", amount: 149 },
  "career-launch": { name: "Career Launch Kit", amount: 129 }
};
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
   if(!env.DB||!env.PRIVATE_FILES) return reply({error:"نظام الطلبات لم يكتمل ربطه بعد."},503);
   try{
    const form=await req.formData();
    const name=clean(form.get("name"),100), phone=clean(form.get("phone"),30), slug=clean(form.get("product"),40), ref=clean(form.get("reference"),80), file=form.get("receipt");
    const product=PRODUCTS[slug];
    if(!name||!phone||!/^[-+0-9() ]{8,30}$/.test(phone)||!product||!ref||!(file instanceof File)) return reply({error:"راجع البيانات المطلوبة وإيصال التحويل."},400);
    if(file.size<1||file.size>4*1024*1024||!["image/jpeg","image/png","application/pdf","image/webp"].includes(file.type)) return reply({error:"الإيصال يجب أن يكون JPG أو PNG أو WEBP أو PDF وبحد أقصى 4MB."},400);
    const id=crypto.randomUUID(), key="receipts/"+id;
    await env.PRIVATE_FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
    await env.DB.prepare("INSERT INTO orders (id, customer_name, customer_phone, product_slug, amount, transfer_reference, receipt_key, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now'))").bind(id,name,phone,slug,product.amount,ref,key).run();
    return reply({ok:true,orderId:id,message:"استلمنا طلبك للمراجعة. لن يتم إرسال الملف قبل تأكيد وصول التحويل."},201);
   }catch(e){return reply({error:"تعذر تسجيل الطلب الآن. حاول مرة أخرى لاحقًا."},500);}
  }
  if(url.pathname==="/api/orders/download" && req.method==="GET"){
   if(!env.DB||!env.PRIVATE_FILES) return reply({error:"خدمة التسليم غير مهيأة."},503);
   const token=clean(url.searchParams.get("token"),100);
   if(!/^[0-9a-f-]{36}$/i.test(token)) return reply({error:"رابط التنزيل غير صالح."},400);
   const row=await env.DB.prepare("SELECT product_slug,download_expires_at FROM orders WHERE download_token=? AND status='paid'").bind(token).first();
   if(!row) return reply({error:"الرابط غير موجود أو لم يتم اعتماد الدفع."},404);
   if(!row.download_expires_at||Date.parse(row.download_expires_at.replace(" ","T")+"Z")<Date.now()) return reply({error:"انتهت صلاحية رابط التنزيل. تواصل مع دعم SEKA."},410);
   const files={"business-control":"digital-deliveries/business-control.zip","money-master":"digital-deliveries/money-master.zip","career-launch":"digital-deliveries/career-launch.zip"};
   const key=files[row.product_slug];
   if(!key) return reply({error:"ملف المنتج غير مربوط بعد."},503);
   const obj=await env.PRIVATE_FILES.get(key);
   if(!obj) return reply({error:"ملف المنتج لم يُرفع إلى التخزين الخاص بعد."},503);
   return new Response(obj.body,{headers:{"content-type":"application/zip","content-disposition":'attachment; filename="SEKA-PRO-'+row.product_slug+'.zip"',"cache-control":"private, no-store","x-content-type-options":"nosniff"}});
  }
  if(url.pathname==="/api/admin/receipt" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB||!env.PRIVATE_FILES) return reply({error:"التخزين غير مربوط."},503);
   const id=clean(url.searchParams.get("id"),80);
   const row=await env.DB.prepare("SELECT receipt_key FROM orders WHERE id=?").bind(id).first();
   if(!row) return reply({error:"الإيصال غير موجود."},404);
   const obj=await env.PRIVATE_FILES.get(row.receipt_key);
   if(!obj) return reply({error:"الإيصال غير موجود."},404);
   const headers=new Headers({"content-type":obj.httpMetadata?.contentType||"application/octet-stream","cache-control":"no-store","content-disposition":"inline"});
   return new Response(obj.body,{headers});
  }
  if(url.pathname==="/api/admin/orders" && req.method==="GET"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB||!env.PRIVATE_FILES) return reply({error:"قاعدة البيانات أو التخزين غير مربوط."},503);
   const rows=await env.DB.prepare("SELECT id,customer_name,customer_phone,product_slug,amount,transfer_reference,status,created_at,reviewed_at,review_note,receipt_key FROM orders ORDER BY created_at DESC LIMIT 100").all();
   const orders=(rows.results||[]).map(({receipt_key,...o})=>({...o,receiptUrl:"/api/admin/receipt?id="+encodeURIComponent(o.id)}));
   return reply({orders});
  }
  if(url.pathname==="/api/admin/review" && req.method==="POST"){
   if(!authorized(req,env)) return reply({error:"غير مصرح."},401);
   if(!env.DB) return reply({error:"قاعدة البيانات غير مربوطة."},503);
   const body=await req.json().catch(()=>({})), id=clean(body.id,80), status=body.status, note=clean(body.note,500);
   if(!id||!["paid","rejected"].includes(status)) return reply({error:"بيانات المراجعة غير صحيحة."},400);
   const token=status==="paid"?crypto.randomUUID():null;
   const expiry=status==="paid"?new Date(Date.now()+7*24*60*60*1000).toISOString().replace("T"," ").slice(0,19):null;
   const result=await env.DB.prepare("UPDATE orders SET status=?, reviewed_at=datetime('now'), review_note=?, download_token=?, download_expires_at=? WHERE id=? AND status='pending'").bind(status,note,token,expiry,id).run();
   if(!result.meta?.changes) return reply({error:"الطلب غير موجود أو تمت مراجعته."},409);
   return reply({ok:true,...(token?{downloadUrl:"/api/orders/download?token="+token,expiresAt:expiry}: {})});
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
  if(url.pathname.startsWith("/api/")) return reply({error:"غير موجود."},404);
  return env.ASSETS.fetch(req);
 }
};