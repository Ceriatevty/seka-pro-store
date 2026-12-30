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
   const result=await env.DB.prepare("UPDATE orders SET status=?, reviewed_at=datetime('now'), review_note=? WHERE id=? AND status='pending'").bind(status,note,id).run();
   if(!result.meta?.changes) return reply({error:"الطلب غير موجود أو تمت مراجعته."},409);
   return reply({ok:true});
  }
  if(url.pathname.startsWith("/api/")) return reply({error:"غير موجود."},404);
  return env.ASSETS.fetch(req);
 }
};