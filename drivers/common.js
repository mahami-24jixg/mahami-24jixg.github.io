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
function fmt(t){if(!t)return"";const d=new Date(t);return d.toLocaleString("ar-EG",{hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"});}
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
const CSS=`*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#0f172a;color:#e2e8f0;padding:14px;max-width:560px;margin:auto}
h1{font-size:20px;margin:6px 0 12px}h2{font-size:16px;margin:0 0 10px;color:#93c5fd}
.card{background:#1e293b;border-radius:14px;padding:14px;margin-bottom:12px}
input,textarea,select{width:100%;padding:12px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:16px;margin-bottom:8px;font-family:inherit}
button{background:#2563eb;color:#fff;border:0;border-radius:10px;padding:12px 16px;font-size:16px;font-family:inherit;cursor:pointer}
button.g{background:#16a34a}button.r{background:#dc2626}button.s{background:#334155;padding:8px 12px;font-size:14px}button.big{width:100%;padding:16px;font-size:18px}
.item{border-top:1px solid #334155;padding:10px 0}.item:first-child{border-top:0}.small{font-size:13px;color:#94a3b8}
.new{border-right:4px solid #f59e0b;padding-right:8px}.ok{color:#4ade80}.warn{color:#fbbf24}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.chip{background:#334155;border-radius:20px;padding:6px 12px;font-size:14px}.msg{white-space:pre-wrap;font-size:17px}
#toast{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);background:#000;color:#fff;padding:12px 18px;border-radius:12px;display:none;z-index:9}`;
document.head.insertAdjacentHTML("beforeend","<style>"+CSS+"</style>");
function toast(t){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e);}e.textContent=t;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",3500);}
