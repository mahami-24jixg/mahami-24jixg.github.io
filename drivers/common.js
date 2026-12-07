const LANG=localStorage.getItem("drvlang")==="en"?"en":"ar";
if(LANG==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr";}
const API="https://onmkxuulunsurfljuzgb.supabase.co/functions/v1/drivers/";
const VAPID="BEi6mIDGfKRyRz0QoE9xp_RyzF7qJM9MkLtAwkTj1dAx_mkpLEIPs75ZL8DEROrpxbNcG5zsSmjSTPRfAqxWJEU";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function api(a,body){
  try{const r=await fetch(API+a,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>({error:"server"}));j._status=r.status;return j;}
  catch(e){return {error:"net",_status:0};}
}
function u8(b){b=b.replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";const s=atob(b);return Uint8Array.from(s,c=>c.charCodeAt(0));}
function fmt(t){if(!t)return"";const d=new Date(t);return d.toLocaleString(LANG==="en"?"en-GB":"ar-EG",{hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"});}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent);}
function standalone(){return window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;}
async function enablePush(sendSub){
  if(isIOS()&&!standalone())return {err:"ios"};
  if(!("serviceWorker"in navigator)||!("PushManager"in window))return {err:"unsupported"};
  const perm=await Notification.requestPermission();
  if(perm!=="granted")return {err:"denied"};
  const reg=await navigator.serviceWorker.register("sw.js");await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)});
  const r=await sendSub(sub.toJSON());
  return r.ok?{ok:1}:{err:"server"};
}
function beep(){try{const c=new (window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.setValueAtTime(.2,c.currentTime);o.start();o.stop(c.currentTime+.35);}catch(e){}if(navigator.vibrate)navigator.vibrate([200,100,200]);}
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
const CSS=`*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#080c1c;color:#e6ebff;padding:16px 14px 40px;max-width:600px;margin:auto;min-height:100vh;position:relative}
body:before,body:after{content:"";position:fixed;z-index:-1;border-radius:50%;filter:blur(90px);opacity:.45;pointer-events:none}
body:before{width:320px;height:320px;background:#14b8a6;top:-80px;right:-80px}
body:after{width:340px;height:340px;background:#8b5cf6;bottom:-100px;left:-100px}
h1{font-size:22px;margin:8px 0 14px;background:linear-gradient(90deg,#5eead4,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent;display:inline-block}
h2{font-size:16px;margin:0 0 10px;color:#c4b5fd}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:18px;padding:16px;margin-bottom:14px;box-shadow:0 8px 30px rgba(0,0,0,.25)}
input,textarea,select{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(8,12,28,.6);color:#fff;font-size:16px;margin-bottom:8px;font-family:inherit}
input:focus,textarea:focus,select:focus{outline:2px solid #14b8a6;border-color:transparent}
button{background:linear-gradient(135deg,#14b8a6,#8b5cf6);color:#fff;border:0;border-radius:12px;padding:12px 16px;font-size:16px;font-family:inherit;cursor:pointer;font-weight:600}
button.g{background:linear-gradient(135deg,#10b981,#14b8a6)}button.r{background:linear-gradient(135deg,#ef4444,#f97316)}button.s{background:rgba(255,255,255,.12);padding:8px 12px;font-size:14px;font-weight:500}
button.g.s{background:linear-gradient(135deg,#10b981,#14b8a6)}button.r.s{background:linear-gradient(135deg,#ef4444,#f97316)}button.big{width:100%;padding:15px;font-size:17px}
.item{border-top:1px solid rgba(255,255,255,.09);padding:12px 0}.item:first-child{border-top:0}.small{font-size:13px;color:#8e9ac0}
.new{border-right:4px solid #f59e0b;padding-right:8px}.ok{color:#34d399}.warn{color:#fbbf24}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.chip{background:rgba(255,255,255,.1);border-radius:20px;padding:6px 12px;font-size:14px}.msg{white-space:pre-wrap;font-size:17px}
.plate{display:inline-block;background:#fff;color:#111;border:2px solid #111;border-radius:6px;padding:1px 8px;font-size:13px;font-weight:700;letter-spacing:1px;direction:ltr}
.tabs{display:flex;gap:6px;margin-bottom:14px;background:rgba(255,255,255,.06);border-radius:14px;padding:4px}
.tabs button{flex:1;background:transparent;font-weight:500;padding:10px}.tabs button.on{background:linear-gradient(135deg,#14b8a6,#8b5cf6);font-weight:700}
.kpis{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px}.kpi b{display:block;font-size:26px;background:linear-gradient(90deg,#5eead4,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent}
.lb{display:flex;align-items:center;gap:10px;margin:8px 0}.lb .n{flex:0 0 112px;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lb .bar{flex:1;height:12px;background:rgba(255,255,255,.08);border-radius:8px;overflow:hidden}.lb .bar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#14b8a6,#8b5cf6)}.lb .v{flex:0 0 74px;font-size:13px;color:#c4b5fd;text-align:left;direction:ltr}
#toast{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);background:#000;color:#fff;padding:12px 18px;border-radius:12px;display:none;z-index:9}`;
document.head.insertAdjacentHTML("beforeend","<style>"+CSS+"</style>");
function toast(t){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e);}e.textContent=t;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",3500);}

/* ===== Arabic / English ===== */
const EN={
"🏠 الرئيسية":"🏠 Home","📊 إحصائيات":"📊 Statistics","📊 إحصائيات السواقين":"📊 Driver statistics","كل الفترة":"All time","آخر 30 يوم":"Last 30 days","آخر 7 أيام":"Last 7 days","مشوار اتنفذ":"Trips completed","كيلو متر":"Kilometres","متوسط وقت المهمة":"Avg task time","مهام شغالة دلوقتي":"Open tasks now","🚚 أكتر سواق عمل مشاوير":"🚚 Most trips","📏 أكتر سواق قطع كيلومترات":"📏 Most kilometres","⚡ أسرع سواق في إنجاز المهمة":"⚡ Fastest to finish a task","📋 ملخص كل سواق":"📋 Per-driver summary","لسه مفيش بيانات.":"No data yet.","من لحظة قبول المهمة لحد ما يخلصها (متوسط).":"From accepting the task until finishing it (average).","الكيلومترات بتتحسب من اللي بتدخله في خانة (كم) في الطلب.":"Kilometres come from the km you enter on each order.","المسافة بالكيلو (اختياري)":"Distance in km (optional)","رقم لوحة السيارة (مثال: أ ب ج 1234)":"Car plate number (e.g. ABC 1234)","+ لوحة":"+ plate","📏 كم":"📏 km","المسافة بالكيلو للمهمة دي:":"Distance in km for this task:","رقم لوحة السيارة:":"Car plate number:","🚚 سواقين المشروع":"🚚 Project Drivers","سواقين المشروع":"Project Drivers","دخول السواق":"Driver login","اكتب الكود اللي المسؤول اداهولك.":"Enter the code the manager gave you.","الكود":"Code","دخول":"Log in","الكود غلط":"Wrong code","🔔 فعّل الإشعارات":"🔔 Enable notifications","📢 التعليمات":"📢 Instructions","مفيش تعليمات لسه.":"No instructions yet.","✔ تم الاستلام":"✔ Received","✔ استلمت":"✔ Received","📦 تسليم طلب":"📦 Deliver an order","امسح الباركود أو اكتب الكود اللي على الطلب.":"Scan the barcode or type the order code.","📷 مسح الباركود":"📷 Scan barcode","كود الطلب":"Order code","تم التسليم":"Delivered","طلباتي":"My orders","مفيش طلبات.":"No orders.","خروج":"Log out","👍 قبلت":"👍 Accept","مش متاح":"Not available","عندي مهمة تانية":"I have another task","✔ خلصت المهمة":"✔ Task done","⏳ مستنية ردك":"⏳ Waiting for your reply","👍 قبلتها":"👍 Accepted","🚚 أهلاً":"🚚 Hello",
"تم تفعيل الإشعارات ✅":"Notifications enabled ✅","الكاميرا مش مسموحة":"Camera not allowed","الكود مش موجود أو مش بتاعك":"Code not found or not yours","الطلب ده اتسلم قبل كده":"This order was already delivered","اكتب الكود":"Enter the code","حصلت مشكلة":"Something went wrong","حصلت مشكلة، جرب تاني.":"Something went wrong, try again.","حصلت مشكلة.":"Something went wrong.","تأكيد إنك خلصت المهمة؟":"Confirm you finished the task?","👍 اتسجل":"👍 Saved","اتسجل، اتبلغ المسؤول":"Saved, the manager was notified","المتصفح ده مش بيدعم الإشعارات.":"This browser does not support notifications.","المتصفح مش بيدعم الإشعارات.":"This browser does not support notifications.","الإشعارات متمنوعة. فعّلها من إعدادات المتصفح.":"Notifications are blocked. Enable them in browser settings.","الإشعارات متمنوعة من الإعدادات.":"Notifications are blocked in settings.",
"على الايفون: دوس زرار المشاركة ثم «إضافة إلى الشاشة الرئيسية»، وافتح التطبيق من الأيقونة وبعدين فعّل الإشعارات.":"On iPhone: tap Share, then “Add to Home Screen”, open the app from its icon, then enable notifications.",
"على الايفون: أضف الصفحة للشاشة الرئيسية وافتحها من الأيقونة وبعدين فعّل.":"On iPhone: add the page to the Home Screen, open it from the icon, then enable.",
"🧭 إدارة السواقين":"🧭 Drivers Admin","إدارة السواقين":"Drivers Admin","كلمة السر":"Password","كلمة السر غلط":"Wrong password","فعّل الإشعارات عشان يجيلك تنبيه لما سواق يسلم طلب.":"Enable notifications to get an alert when a driver finishes a task.","🔔 فعّل إشعاراتي":"🔔 Enable my notifications","📢 ابعت تعليمات":"📢 Send instructions","اكتب التعليمات...":"Write the instructions...","لمين؟ (سيبها فاضية = الكل)":"To whom? (leave empty = everyone)","ضيف سواقين الأول":"Add drivers first","إرسال":"Send","📋 التعليمات المرسلة":"📋 Sent instructions","لسه.":"None yet.","📦 طلب / مشوار جديد":"📦 New order / trip","اسم الطلب (مثال: تسليم مواسير للموقع 3)":"Order name (e.g. deliver pipes to site 3)","ملاحظة (اختياري)":"Note (optional)","كود/باركود الطلب (فاضي = يتولد تلقائي)":"Order code / barcode (empty = auto)","أي سواق":"Any driver","إضافة الطلب":"Add order","الطلبات":"Orders","👷 السواقين":"👷 Drivers","اسم السواق":"Driver name","رقم الموبايل (مع كود الدولة لو مش سعودي/مصري)":"Mobile number (with country code if not Saudi/Egyptian)","إضافة سواق":"Add driver","كل سواق ليه كود. ابعتله الكود + رابط التطبيق، يفتحه ويدخل الكود.":"Each driver has a code. Send him the code + the app link; he opens it and enters the code.","حذف":"Delete","مفيش سواقين.":"No drivers.","بدون إشعارات":"No notifications","↪ حوّلها لسواق تاني...":"↪ Reassign to another driver...","واتساب":"WhatsApp","⏳ لسه ما وصلتش":"⏳ Not delivered to the driver yet","حذف السواق؟":"Delete the driver?","حذف الطلب؟":"Delete the order?","تحويل المهمة للسواق ده بكود جديد؟":"Reassign the task to this driver with a new code?","تم ✅":"Done ✅","مخصوص":"Targeted","للكل":"To all","لسه":"never","✔ وصلت":"✔ Delivered to app","👁 شافها":"👁 Seen","👍 قبلها":"👍 Accepted","✔ ":"✔ ",
"اتبعتت":"Sent"};
const RULES=[
[/^استلم (\d+) من (\d+)( ✔)?$/,(m)=>"Received "+m[1]+" of "+m[2]+(m[3]||"")],
[/^لسه: (.*)$/,(m)=>"Pending: "+m[1].replace(/،/g,",")],
[/^(\d+) مشوار$/,m=>m[1]+" trips"],[/^(.*) كم$/,m=>m[1]+" km"],[/^السواق: (.*)$/,(m)=>"Driver: "+m[1]],[/^الكود: (.*)$/,(m)=>"Code: "+m[1]],[/^آخر ظهور: (.*)$/,(m)=>"Last seen: "+m[1]],
[/^✅ خلصها (.*)$/,(m)=>"✅ Finished "+m[1]],[/^✅ اتسلم (.*)$/,(m)=>"✅ Delivered "+m[1]],
[/^❌ اعتذر(?: \((.*)\))?$/,(m)=>"❌ Declined"+(m[1]?" ("+tr(m[1])+")":"")],[/^❌ اعتذرت(?: \((.*)\))?$/,(m)=>"❌ Declined"+(m[1]?" ("+tr(m[1])+")":"")],
[/^✅ تم تسجيل التسليم: (.*)$/,(m)=>"✅ Delivery recorded: "+m[1]],[/^✅ اتسجل: (.*)$/,(m)=>"✅ Saved: "+m[1]],
[/^تأكيد: (.*)؟$/,(m)=>"Confirm: "+tr(m[1])+"?"],
[/^اتبعتت ✅ \((\d+) إشعار\)$/,(m)=>"Sent ✅ ("+m[1]+" notifications)"],
[/^اتضاف\. الكود: (.*)$/,(m)=>"Added. Code: "+m[1]],[/^اتحولت ✅ الكود الجديد: (.*)$/,(m)=>"Reassigned ✅ New code: "+m[1]],
[/^🚚 أهلاً$/,()=>"🚚 Hello"]
];
const AR=/[\u0600-\u06FF]/;
function tr(s){
  if(LANG!=="en"||!AR.test(s))return s;
  const k=s.trim();if(EN[k])return EN[k];
  if(k.includes(" · "))return k.split(" · ").map(tr).join(" · ");
  for(const [re,f] of RULES){const m=k.match(re);if(m)return f(m);}
  if(k.includes(" · ")){return k.split(" · ").map(tr).join(" · ");}
  const f=s.replace(/السواق:/g,"Driver:").replace(/الكود:/g,"Code:").replace(/آخر ظهور:/g,"Last seen:").replace(/(Last seen:) لسه/,"$1 never").replace(/لسه:/g,"Pending:").replace(/،/g,",");
  return f;
}
if(LANG==="en"){
  const _c=window.confirm;window.confirm=m=>_c(tr(m));const _p=window.prompt;window.prompt=m=>_p(tr(m));
  let busy=false;const seen=new WeakMap();
  const scan=()=>{if(busy)return;busy=true;
    const w=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){const v=n.nodeValue;if(AR.test(v)){if(seen.get(n)===v)continue;const nv=v.replace(v.trim(),tr(v));if(nv!==v)n.nodeValue=nv;seen.set(n,nv);}}
    document.querySelectorAll("[placeholder]").forEach(e=>{const p=e.getAttribute("placeholder");if(AR.test(p)){const t=tr(p);if(t!==p)e.setAttribute("placeholder",t);}});
    if(AR.test(document.title))document.title=tr(document.title);
    busy=false;};
  new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  document.addEventListener("DOMContentLoaded",scan);
}
document.addEventListener("DOMContentLoaded",()=>{
  const b=document.createElement("button");b.className="s";b.textContent=LANG==="en"?"عربي":"EN";
  b.style.cssText="position:fixed;top:10px;"+(LANG==="en"?"right":"left")+":10px;z-index:9;padding:6px 12px";
  b.onclick=()=>{localStorage.setItem("drvlang",LANG==="en"?"ar":"en");location.reload();};
  document.body.appendChild(b);
});
