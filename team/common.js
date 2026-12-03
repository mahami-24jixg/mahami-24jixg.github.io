const LANG=localStorage.getItem("tqlang")==="en"?"en":"ar";
if(LANG==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr";}else{document.documentElement.lang="ar";document.documentElement.dir="rtl";}
const API="https://onmkxuulunsurfljuzgb.supabase.co/functions/v1/teamq/";
const VAPID="BEi6mIDGfKRyRz0QoE9xp_RyzF7qJM9MkLtAwkTj1dAx_mkpLEIPs75ZL8DEROrpxbNcG5zsSmjSTPRfAqxWJEU";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function api(a,body){try{const r=await fetch(API+a,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json().catch(()=>({error:"server"}));j._status=r.status;return j;}catch(e){return{error:"net",_status:0};}}
function u8(b){b=b.replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";const s=atob(b);return Uint8Array.from(s,c=>c.charCodeAt(0));}
const LOC=LANG==="en"?"en-GB":"ar-EG";
function fmt(t){if(!t)return"";return new Date(t).toLocaleString(LOC,{hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"});}
function fmtD(d){if(!d)return"";return new Date(d+"T00:00:00").toLocaleDateString(LOC,{day:"numeric",month:"short",year:"numeric"});}
function today(){const n=new Date();return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent);}
function standalone(){return window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;}
async function enablePush(sendSub){
  if(isIOS()&&!standalone())return{err:"ios"};
  if(!("serviceWorker"in navigator)||!("PushManager"in window))return{err:"unsupported"};
  const perm=await Notification.requestPermission();if(perm!=="granted")return{err:"denied"};
  const reg=await navigator.serviceWorker.register("sw.js");await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)});
  const r=await sendSub(sub.toJSON());return r.ok?{ok:1}:{err:"server"};}
function beep(){try{const c=new (window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=740;g.gain.setValueAtTime(.15,c.currentTime);o.start();o.stop(c.currentTime+.3);}catch(e){}if(navigator.vibrate)navigator.vibrate([150,80,150]);}
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
const LOGO='<svg viewBox="0 0 48 52" width="34" height="37"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><polygon points="24,2 45,14 45,38 24,50 3,38 3,14" fill="url(#lg)"/><circle cx="24" cy="25" r="9" fill="none" stroke="#070b1a" stroke-width="3.2"/><line x1="29" y1="30" x2="36" y2="37" stroke="#070b1a" stroke-width="3.2" stroke-linecap="round"/></svg>';
const CSS=`
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:root{--bg:#070b1a;--card:rgba(255,255,255,.055);--bd:rgba(255,255,255,.1);--tx:#e8ecf8;--mu:#8e9ac0;--teal:#14b8a6;--vio:#8b5cf6;--gold:#fbbf24;--red:#f43f5e;--org:#fb923c;--blue:#38bdf8;--grn:#34d399}
body{margin:0;min-height:100vh;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;color:var(--tx);padding:14px 14px 60px;max-width:640px;margin:auto;
 background:radial-gradient(900px 500px at 85% -10%,rgba(139,92,246,.28),transparent 60%),radial-gradient(700px 500px at -10% 10%,rgba(20,184,166,.22),transparent 60%),var(--bg);background-attachment:fixed}
.brand{display:flex;align-items:center;gap:10px;margin:4px 0 14px}.brand b{font-size:20px;letter-spacing:.3px;background:linear-gradient(90deg,#5eead4,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent}
.brand small{display:block;color:var(--mu);font-size:12px;-webkit-text-fill-color:var(--mu)}
.card{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:14px;margin-bottom:12px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
h2{font-size:15px;margin:0 0 12px;color:#c4b5fd;letter-spacing:.3px}
input,textarea,select{width:100%;padding:12px;border-radius:12px;border:1px solid var(--bd);background:rgba(7,11,26,.7);color:#fff;font-size:15px;margin-bottom:8px;font-family:inherit;outline:none}
input:focus,textarea:focus,select:focus{border-color:var(--teal)}
button{background:linear-gradient(135deg,var(--teal),var(--vio));color:#fff;border:0;border-radius:12px;padding:12px 16px;font-size:15px;font-family:inherit;cursor:pointer;font-weight:600}
button.big{width:100%;padding:14px}button.s{background:rgba(255,255,255,.1);padding:8px 12px;font-size:13px;font-weight:500}
button.g{background:linear-gradient(135deg,#10b981,#14b8a6)}button.r{background:rgba(244,63,94,.18);color:#fda4af;border:1px solid rgba(244,63,94,.35)}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.small{font-size:12.5px;color:var(--mu)}.ok{color:var(--grn)}.warn{color:var(--gold)}.bad{color:#fda4af}
.chip{display:inline-block;background:rgba(255,255,255,.09);border-radius:20px;padding:3px 10px;font-size:12px;color:#cbd5f5;margin:2px 0}
.task{border-radius:16px;padding:12px 14px;margin-bottom:10px;background:rgba(255,255,255,.05);border:1px solid var(--bd);border-inline-start:5px solid var(--blue)}
.task.p-urgent{border-inline-start-color:var(--red);box-shadow:0 0 22px rgba(244,63,94,.12)}.task.p-high{border-inline-start-color:var(--org)}.task.p-low{border-inline-start-color:#64748b}
.task.done{opacity:.62}.task h3{margin:0 0 4px;font-size:16px}.task .det{white-space:pre-wrap;font-size:14px;color:#cbd5f5;margin:6px 0}
.badge{font-size:11.5px;padding:2px 9px;border-radius:20px;font-weight:700;background:rgba(56,189,248,.16);color:var(--blue)}.badge.urgent{background:rgba(244,63,94,.18);color:#fda4af}.badge.high{background:rgba(251,146,60,.18);color:#fdba74}.badge.low{background:rgba(100,116,139,.25);color:#cbd5e1}
.kpis{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.kpi{border-radius:16px;padding:12px;background:rgba(255,255,255,.06);border:1px solid var(--bd)}
.kpi b{font-size:26px;display:block;line-height:1.1}.kpi span{font-size:12px;color:var(--mu)}
.kpi.red b{color:#fda4af}.kpi.gold b{color:var(--gold)}.kpi.teal b{color:#5eead4}.kpi.vio b{color:#c4b5fd}
.bar{height:8px;border-radius:8px;background:rgba(255,255,255,.1);overflow:hidden;display:flex}.bar i{display:block;height:100%}
.tabs{display:flex;gap:6px;margin-bottom:10px;overflow:auto}.tabs button{background:rgba(255,255,255,.08);font-weight:500;font-size:13px;padding:8px 14px;white-space:nowrap}.tabs button.on{background:linear-gradient(135deg,var(--teal),var(--vio))}
.seg{display:flex;gap:6px;margin-bottom:8px}.seg button{flex:1;background:rgba(255,255,255,.08);font-weight:500;padding:10px 4px;font-size:13px}.seg button.on{outline:2px solid var(--teal)}
#toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#000;color:#fff;padding:12px 18px;border-radius:14px;display:none;z-index:99;max-width:90%;border:1px solid var(--bd)}
.lang{position:fixed;top:10px;z-index:9;padding:6px 12px}
`;
document.head.insertAdjacentHTML("beforeend","<style>"+CSS+"</style>");
function toast(t){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e);}e.textContent=t;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",3500);}
const PRIO={urgent:"🔴 عاجل",high:"🟠 عالي",normal:"🔵 متوسط",low:"⚪ منخفض"};
const ROLE={engineer:"مهندس",dc:"DC (مراقب وثائق)",qa:"QA (ضمان الجودة)"};
function ticks(t){return[t.received_at?"✔ وصلت":"",t.seen_at?"👁 شافها":"",t.accepted_at?"👍 قبلها":"",t.status==="declined"?"❌ اعتذر"+(t.decline_reason?" ("+t.decline_reason+")":""):"",t.status==="done"?"✅ خلصها "+fmt(t.done_at):""].filter(Boolean).join(" · ")||"⏳ لسه ما وصلتش";}
/* ===== i18n ===== */
const EN={"🔑 استرجاع كلمة السر":"🔑 Reset password","إيميلك المسجّل":"Your registered email","ابعتلي كود على الإيميل":"Email me a code","الكود اللي جالك":"The code you received","كلمة السر الجديدة":"New password","غيّر كلمة السر":"Change password","لو الإيميل مسجّل عندنا هيوصلك كود خلال دقيقة (شوف الـ Spam كمان).":"If the email is registered you will get a code within a minute (check Spam too).","الاسترجاع بالإيميل لسه مش متاح. بلّغنا المدير وهيديك كلمة سر جديدة.":"Email reset is not available yet. We notified your manager, who will give you a new password.","كلمة السر قصيرة (٦ حروف أو أكتر)":"Password too short (6+ characters)","الكود غلط أو انتهى":"Wrong or expired code","✅ اتغيرت كلمة السر، سجّل دخول":"✅ Password changed, please log in","نسيت كلمة السر؟":"Forgot password?","اكتب اسم المستخدم":"Enter your username","بلّغنا المدير. هيديك كلمة سر جديدة، ممكن كمان تكلمه مباشرة.":"We notified your manager. They will give you a new password, you can also contact them directly.","اسم المستخدم":"Username","اكتب اسم المستخدم وكلمة السر اللي مدير الجودة اداهولك.":"Enter the username and password your quality manager gave you.","سجّل دخول تاني":"Please log in again","محاولات كتير، جرب بعد ١٠ دقايق":"Too many attempts, try again in 10 minutes","اسم المستخدم أو كلمة السر غلط":"Wrong username or password","🔑 تغيير اسم المستخدم / كلمة السر":"🔑 Change username / password","✅ اتغيرت":"✅ Changed","كلمة السر الحالية غلط":"Current password is wrong","كلمة السر قصيرة":"Password is too short","اسم المستخدم مش متاح":"Username not available","كلمة السر الحالية":"Current password","🔑 بيانات الدخول (بتظهر مرة واحدة)":"🔑 Login details (shown once)","📋 نسخ الرسالة":"📋 Copy message","💬 ابعتها واتساب":"💬 Send via WhatsApp","اتنسخت":"Copied","🔑 كلمة سر جديدة":"🔑 New password","تعمل كلمة سر جديدة للعضو؟":"Create a new password for this member?","المستخدم":"User","👥 Teams مربوط":"👥 Teams connected","👥 Teams مش مربوط":"👥 Teams not connected","📧 الإيميل شغال":"📧 Email active","📧 الإيميل مش متفعّل":"📧 Email not enabled yet","⚙️ إعدادات التنبيهات":"⚙️ Notification settings","رابط Teams Webhook (اختياري)":"Teams webhook URL (optional)","حفظ وتجربة":"Save and test","فصل":"Disconnect","اتربط وجربنا ✅":"Connected and tested ✅","اتحفظ بس التجربة فشلت":"Saved, but the test failed","الرابط غير صالح":"Invalid link","اتفصل":"Disconnected","قنوات التنبيه":"Notify via","🔔 السيستم":"\ud83d\udd14 In-system","📧 إيميل":"\ud83d\udce7 Email","💬 واتساب":"\ud83d\udcac WhatsApp","رقم الواتساب (لو مختلف عن الموبايل)":"WhatsApp number (if different from mobile)","الإيميل":"Email",
"Team Quality":"Team Quality","فريق الجودة":"Quality Team",
"دخول":"Log in","الكود":"Code","كلمة السر":"Password","الكود غلط":"Wrong code","كلمة السر غلط":"Wrong password","خروج":"Log out","حذف":"Delete","إرسال":"Send","حصلت مشكلة":"Something went wrong","تم ✅":"Done ✅",
"🔴 عاجل":"🔴 Urgent","🟠 عالي":"🟠 High","🔵 متوسط":"🔵 Medium","⚪ منخفض":"⚪ Low","عاجل":"Urgent","عالي":"High","متوسط":"Medium","منخفض":"Low","QA (ضمان الجودة)":"QA (Quality Assurance)","👥 الفرق":"👥 Teams","👤 الأفراد":"👤 People","اختار الجهة":"Choose recipients","📢 تعليمات للفريق":"📢 Team instructions","اكتب التعليمات...":"Write the instructions...","📢 أرسل تعليمات":"📢 Send instructions","اتبعتت ✅ للجميع":"Sent ✅","المسمى الوظيفي (مثال: Civil QC Engineer)":"Job title (e.g. Civil QC Engineer)","الفريق / التخصص (مثال: Electrical)":"Team / discipline (e.g. Electrical)","الأولوية":"Priority","الترتيب: الأولوية":"Sort: priority","الترتيب: الاستحقاق":"Sort: due date","الترتيب: الأحدث":"Sort: newest","📢 التعليمات":"📢 Instructions","✔ تم الاستلام":"✔ Received","✔ استلمت":"✔ Received","مفيش تعليمات لسه.":"No instructions yet.","للكل":"To all","اختار الجهة الأول":"Choose recipients first","اتسجلت ✅":"Saved ✅",
"مهندس":"Engineer","DC (مراقب وثائق)":"DC (Document Controller)",
"دخول الفريق":"Team login","اكتب الكودالذي اداهولك المدير.":"Enter the code your manager gave you.","اكتب الكود اللي مدير الجودة اداهولك.":"Enter the code the Quality manager gave you.",
"🔔 فعّل الإشعارات":"🔔 Enable notifications","🔔 فعّل إشعاراتي":"🔔 Enable my notifications","مهامي":"My tasks","جديدة":"New","شغالة":"In progress","خلصت":"Done","مفتوحة":"Open","الكل":"All","محتاجة قرار":"Needs action","متأخرة":"Overdue",
"مفيش مهام.":"No tasks.","👍 قبلت":"👍 Accept","اعتذار":"Decline","مش متاح":"Not available","عندي مهمة تانية":"I have another task","خارج تخصصي":"Outside my discipline","✔ خلصت":"✔ Mark done","⏳ مستنية ردك":"⏳ Waiting for your reply","👍 قبلتها":"👍 Accepted","📅 متأخرة":"📅 Overdue",
"اكتب ملاحظة الإنجاز (اختياري)":"Write a completion note (optional)","تأكيد إنك خلصت المهمة؟":"Confirm you finished the task?","👍 اتسجل":"👍 Saved","اتسجل، اتبلغ المدير":"Saved, the manager was notified","✅ اتسجل":"✅ Saved",
"تم تفعيل الإشعارات ✅":"Notifications enabled ✅","المتصفح مش بيدعم الإشعارات.":"This browser does not support notifications.","الإشعارات متمنوعة من الإعدادات.":"Notifications are blocked in settings.","حصلت مشكلة.":"Something went wrong.",
"على الايفون: أضف الصفحة للشاشة الرئيسية وافتحها من الأيقونة وبعدين فعّل.":"On iPhone: add the page to the Home Screen, open it from the icon, then enable.",
"فعّل الإشعارات عشان يوصلك تنبيه لما حد يقبل أو يخلص مهمة.":"Enable notifications to get an alert when someone accepts or finishes a task.",
"لوحة مدير الجودة":"Quality Manager Dashboard","نسبة الإنجاز":"Completion","مفتوحة الآن":"Open now","عاجلة مفتوحة":"Urgent open","محتاجة قرارك":"Need your decision","حمل الفريق":"Team workload","مفيش أعضاء.":"No members.",
"➕ مهمة جديدة":"➕ New task","عنوان المهمة":"Task title","التفاصيل (اختياري)":"Details (optional)","التخصص / المنطقة (مثال: Civil - Area 3)":"Discipline / area (e.g. Civil - Area 3)","تاريخ الاستحقاق":"Due date","اختار المسؤول":"Choose assignee","إرسال المهمة":"Send task","اختار المسؤول الأول":"Choose an assignee first",
"المهام":"Tasks","بحث...":"Search...","↪ حوّلها لـ...":"↪ Reassign to...","⏰ تذكير":"⏰ Remind","👥 الفريق":"👥 Team","الاسم":"Name","التخصص (اختياري)":"Discipline (optional)","رقم الموبايل (مع كود الدولة لو مش سعودي/مصري)":"Mobile number (with country code if not Saudi/Egyptian)","إضافة عضو":"Add member","واتساب":"WhatsApp","بدون إشعارات":"No notifications","كل عضو ليه كود. ابعتله الكود + رابط الفريق.":"Each member has a code. Send him the code + the team link.",
"حذف العضو؟":"Delete the member?","حذف المهمة؟":"Delete the task?","تحويل المهمة بتفاصيلها للشخص ده؟":"Reassign the task with its details to this person?","اتبعتت ✅":"Sent ✅","اتحولت ✅":"Reassigned ✅","اتبعت التذكير ✅":"Reminder sent ✅","التذكير اتسجل (مفيش إشعارات عنده)":"Reminder saved (he has no notifications)",
"✔ وصلت":"✔ Delivered","👁 شافها":"👁 Seen","👍 قبلها":"👍 Accepted","مخصوص":"Targeted","⏳ لسه ما وصلتش":"⏳ Not delivered yet","أدخل عنوان":"Enter a title","⏳ مستنية رد":"⏳ Awaiting reply","لسه":"never","اختار":"Choose"};
const RULES=[
[/^المستخدم: (.*)$/,m=>"User: "+m[1]],
[/^👥 Teams (مربوط|مش مربوط) · 📧 الإيميل (شغال|لسه مش متفعّل)$/,m=>"👥 Teams "+(m[1]==="مربوط"?"connected":"not connected")+" · 📧 Email "+(m[2]==="شغال"?"active":"not enabled yet")],
[/^👥 اتبعت على Teams$/,()=>"👥 Sent to Teams"],[/^⚠️ Teams مش مربوط$/,()=>"⚠️ Teams not connected"],[/^⚠️ Teams مش متاح دلوقتي$/,()=>"⚠️ Teams unavailable right now"],
[/^💬 ابعت لـ (.*)$/,m=>"💬 Send to "+m[1]],[/^📧 إيميل اتبعت \((\d+)\)$/,m=>"📧 Email sent ("+m[1]+")"],[/^⚠️ مفيش إيميل مسجّل \((\d+)\)$/,m=>"⚠️ No email on file ("+m[1]+")"],[/^⚠️ الإيميل مش متاح دلوقتي \((\d+)\)$/,m=>"⚠️ Email unavailable right now ("+m[1]+")"],[/^مفيش رقم واتساب: (.*)$/,m=>"No WhatsApp number: "+m[1]],
[/^استلم (\d+) من (\d+)$/,m=>"Received "+m[1]+" of "+m[2]],
[/^✅ خلصها (.*)$/,m=>"✅ Finished "+m[1]],[/^❌ اعتذر(?: \((.*)\))?$/,m=>"❌ Declined"+(m[1]?" ("+tr(m[1])+")":"")],
[/^✅ خلصت (.*)$/,m=>"✅ Done "+m[1]],[/^❌ اعتذرت(?: \((.*)\))?$/,m=>"❌ Declined"+(m[1]?" ("+tr(m[1])+")":"")],
[/^📅 (.*)$/,m=>"📅 "+m[1]],
[/^أهلاً$/,()=>"Hello"],[/^✅ اتسجل: (.*)$/,m=>"✅ Saved: "+m[1]],
[/^استلم (\d+) من (\d+) · لسه: (.*)$/,m=>"Received "+m[1]+" of "+m[2]+" · Pending: "+m[3]],
[/^اتبعتت ✅ \((\d+)\)$/,m=>"Sent ✅ ("+m[1]+")"],[/^👥 (.*) \((\d+)\)$/,m=>"👥 "+m[1]+" ("+m[2]+")"],[/^(\d+) أعضاء$/,m=>m[1]+" members"],
[/^(\d+) مهمة$/,m=>m[1]+" tasks"],[/^(\d+) مفتوحة$/,m=>m[1]+" open"],[/^(\d+) خلصت$/,m=>m[1]+" done"],
[/^ملاحظة الإنجاز: (.*)$/,m=>"Completion note: "+m[1]],[/^الكود: (.*)$/,m=>"Code: "+m[1]],[/^آخر ظهور: (.*)$/,m=>"Last seen: "+m[1]],
[/^المسؤول: (.*)$/,m=>"Assignee: "+m[1]],[/^تأكيد: (.*)؟$/,m=>"Confirm: "+tr(m[1])+"?"],
[/^الكود: (.*) \((.*)\)$/,m=>"Code: "+m[1]]
];
const AR=/[\u0600-\u06FF]/;
function tr(s){
  if(LANG!=="en"||!AR.test(s))return s;
  const k=s.trim();if(EN[k])return EN[k];
  if(k.includes(" · "))return k.split(" · ").map(tr).join(" · ");
  for(const [re,f] of RULES){const m=k.match(re);if(m)return f(m);}
  return s.replace(/آخر ظهور:/g,"Last seen:").replace(/الكود:/g,"Code:").replace(/المسؤول:/g,"Assignee:").replace(/لسه/g,"never").replace(/،/g,",");
}
if(LANG==="en"){
  const _c=window.confirm;window.confirm=m=>_c(tr(m));const _p=window.prompt;window.prompt=(m,d)=>_p(tr(m),d);
  let busy=false;const seen=new WeakMap();
  const scan=()=>{if(busy)return;busy=true;
    const w=document.createTreeWalker(document.body||document.documentElement,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){const v=n.nodeValue;if(AR.test(v)){if(seen.get(n)===v)continue;const nv=v.replace(v.trim(),tr(v));if(nv!==v)n.nodeValue=nv;seen.set(n,nv);}}
    document.querySelectorAll("[placeholder]").forEach(e=>{const p=e.getAttribute("placeholder");if(AR.test(p)){const t=tr(p);if(t!==p)e.setAttribute("placeholder",t);}});
    if(AR.test(document.title))document.title=tr(document.title);busy=false;};
  new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  document.addEventListener("DOMContentLoaded",scan);
}
document.addEventListener("DOMContentLoaded",()=>{const b=document.createElement("button");b.className="s lang";b.textContent=LANG==="en"?"عربي":"EN";
  b.style[LANG==="en"?"right":"left"]="10px";b.onclick=()=>{localStorage.setItem("tqlang",LANG==="en"?"ar":"en");location.reload();};document.body.appendChild(b);});
