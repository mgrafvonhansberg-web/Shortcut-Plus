<!doctype html>
<html lang="en" data-design="ios">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#F2F2F7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0D0D0F" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.json">
<link rel="manifest" id="appManifest">
<script>
(function(){
  if(!(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')) return;
  var HOME='https://mgrafvonhansberg-web.github.io/Shortcut-Plus/';
  var base=(function(){
    try{
      if((location.hostname||'').indexOf('github.io')>=0){
        var p=location.pathname||'/';
        if(/\.html?$/i.test(p)) p=p.replace(/[^/]+$/,'');
        if(p.slice(-1)!=='/') p+='/';
        return location.origin+p;
      }
    }catch(e){}
    return HOME;
  })();
  var man={
    name:'Shortcut Plus',
    short_name:'Shortcut',
    description:'Everyday tools in one place',
    start_url:HOME,
    scope:HOME,
    id:HOME,
    display:'standalone',
    display_override:['standalone','minimal-ui'],
    orientation:'any',
    background_color:'#F2F2F7',
    theme_color:'#0071E3',
    lang:'de',
    icons:[
      {src:HOME+'icons/icon-192.png', sizes:'192x192', type:'image/png', purpose:'any'},
      {src:HOME+'icons/icon-512.png', sizes:'512x512', type:'image/png', purpose:'any'},
      {src:HOME+'icons/icon-192.png', sizes:'192x192', type:'image/png', purpose:'maskable'},
      {src:HOME+'icons/icon-512.png', sizes:'512x512', type:'image/png', purpose:'maskable'}
    ]
  };
  var link=document.getElementById('appManifest');
  if(link){
    link.href=URL.createObjectURL(new Blob([JSON.stringify(man)],{type:'application/manifest+json'}));
  }
  if('serviceWorker' in navigator){
    var code="self.addEventListener('install',function(e){self.skipWaiting()});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request)}))});";
    navigator.serviceWorker.register(URL.createObjectURL(new Blob([code],{type:'text/javascript'})),{scope:base}).catch(function(){});
  }
})();
</script>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0REIwRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMDYyRDYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0idXJsKCNnKSIvPjxnPjxwYXRoIGQ9Ik0zNDYgMTkwQzMzNiAxNTIgMzAwIDEzNCAyNTYgMTM0QzIwNiAxMzQgMTcyIDE1OCAxNzIgMTk0QzE3MiAyMzAgMjA0IDI0NCAyNTYgMjU4QzMwOCAyNzIgMzQwIDI4NiAzNDAgMzIyQzM0MCAzNTggMzA2IDM4MCAyNTYgMzgwQzIxMiAzODAgMTc2IDM2MiAxNjYgMzI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNDIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxjaXJjbGUgY3g9IjM3MiIgY3k9IjEzMiIgcj0iMjIiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii45Ii8+PC9nPjwvc3ZnPg==">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Shortcut">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<title>Shortcut Plus</title>
<script>
/* Single design mode (Apple look) — no OS switch */
(function(){
  try{
    localStorage.removeItem('designTestMode');
    localStorage.removeItem('platformOverride');
  }catch(e){}
  document.documentElement.setAttribute('data-design','ios');
})();
</script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<style>
:root{
  --bg:#000000; --phone-bg:#F2F2F7; --surface:#FFFFFF; --ink:#1D1D1F; --muted:#6E6E73; --line:#E5E5EA; --field:#F2F2F7;
  --btn:#0071E3; --btn-ink:#FFFFFF; --danger:#FF3B30; --scrim:rgba(0,0,0,.3);
  --c-1-bg:#FEE2E2; --c-1-fg:#991B1B;
  --c-2-bg:#FCE7F3; --c-2-fg:#BE185D;
  --c-3-bg:#FFEDD5; --c-3-fg:#C2410C;
  --c-4-bg:#E0F2FE; --c-4-fg:#0369A1;
  --c-5-bg:#DCFCE7; --c-5-fg:#166534;
  --c-6-bg:#EDE9FE; --c-6-fg:#5B21B6;
  --c-7-bg:#FEF9C3; --c-7-fg:#854D0E;
  --c-8-bg:#CCFBF1; --c-8-fg:#115E59;
  --font:'Schibsted Grotesk',system-ui,-apple-system,'Segoe UI',sans-serif;
  --mono:'IBM Plex Mono',ui-monospace,Menlo,monospace;
  --radius:20px;
}
html[data-theme="dark"]{
  --phone-bg:#0D0D0F; --surface:#1C1C1E; --ink:#F5F5F7; --muted:#98989D; --line:#38383A; --field:#2C2C2E;
  --btn:#0A84FF; --btn-ink:#FFFFFF; --danger:#FF453A; --scrim:rgba(0,0,0,.6);
  --c-1-bg:#450A0A; --c-1-fg:#FCA5A5;
  --c-2-bg:#500724; --c-2-fg:#FBCFE8;
  --c-3-bg:#431407; --c-3-fg:#FB923C;
  --c-4-bg:#082F49; --c-4-fg:#38BDF8;
  --c-5-bg:#052E16; --c-5-fg:#86EFAC;
  --c-6-bg:#2E1065; --c-6-fg:#C4B5FD;
  --c-7-bg:#422006; --c-7-fg:#FDE047;
  --c-8-bg:#042F2E; --c-8-fg:#5EEAD4;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;margin:0;padding:0}
[hidden]{display:none!important}
html,body{height:100%}
body{background:var(--phone-bg);color:var(--ink);font-family:var(--font);font-size:13.5px;line-height:1.4;display:flex;justify-content:stretch;align-items:stretch;height:100vh;height:100dvh;width:100%;overflow:hidden;margin:0}
button{font-family:inherit;color:inherit}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--btn);outline-offset:2px}

.phone-frame{width:100%;max-width:none;height:100%;max-height:none;background:var(--phone-bg);color:var(--ink);display:flex;flex-direction:column;position:relative;overflow:hidden;box-shadow:none;border:0;border-radius:0}

.app-container{flex:1;display:flex;flex-direction:column;padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) calc(62px + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));position:relative;overflow:hidden;min-height:0}
.app-container>section,.app-container>main{flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden}

.mono{font-family:var(--mono);font-variant-numeric:tabular-nums}

.t-1{--tb:var(--c-1-bg);--tf:var(--c-1-fg)}
.t-2{--tb:var(--c-2-bg);--tf:var(--c-2-fg)}
.t-3{--tb:var(--c-3-bg);--tf:var(--c-3-fg)}
.t-4{--tb:var(--c-4-bg);--tf:var(--c-4-fg)}
.t-5{--tb:var(--c-5-bg);--tf:var(--c-5-fg)}
.t-6{--tb:var(--c-6-bg);--tf:var(--c-6-fg)}
.t-7{--tb:var(--c-7-bg);--tf:var(--c-7-fg)}
.t-8{--tb:var(--c-8-bg);--tf:var(--c-8-fg)}

.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:0 0 8px;align-content:start;width:100%}
.tiles .tile{aspect-ratio:1/1;width:100%;max-width:100%}
/* iPhone 16/17 form factor: always 2 columns on phones */
/* Small tablets: 3 */
@media(min-width:700px){
  .tiles{grid-template-columns:repeat(3,1fr);gap:14px}
}
/* Tablets: 4 */
@media(min-width:900px){
  .tiles{grid-template-columns:repeat(4,1fr);gap:14px}
}
/* Large tablets / desktop: 5–6 */
@media(min-width:1100px){
  .tiles{grid-template-columns:repeat(5,1fr);gap:16px}
}
@media(min-width:1400px){
  .tiles{grid-template-columns:repeat(6,1fr);gap:16px}
}
.tile{position:relative;background:var(--tb);color:var(--tf);border-radius:var(--radius);padding:14px;aspect-ratio:1/1;text-align:left;display:flex;flex-direction:column;justify-content:space-between;transition:transform .18s cubic-bezier(.2,.8,.2,1),filter .2s;border:0;cursor:pointer}
.tile:active{transform:scale(.96)}
.tile-icon{width:34px;height:34px;border-radius:10px;background:var(--tf);color:var(--tb);display:grid;place-items:center;flex-shrink:0}
.tile-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.tile-icons{display:flex;gap:5px;flex-wrap:wrap}
.tile-icons .si{width:26px;height:26px;border-radius:8px;background:var(--tf);color:var(--tb);display:grid;place-items:center}
.tile-icons .si svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.tile b{display:block;font-size:14px;font-weight:700;color:var(--ink);letter-spacing:-.01em}
.tile small{display:block;font-size:10.5px;color:var(--tf);opacity:.85;line-height:1.2;font-weight:600}

.topbar{display:flex;align-items:center;gap:8px;padding-bottom:8px;flex:none;background:var(--phone-bg);z-index:5}
.back{width:32px;height:32px;border-radius:9px;background:var(--surface);display:grid;place-items:center;flex:none;color:var(--muted);border:1px solid var(--line);cursor:pointer}
.back svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.brand-wrap{display:flex;align-items:center;gap:6px}
.app-logo{width:26px;height:26px;border-radius:7px;background:var(--btn);color:var(--btn-ink);display:grid;place-items:center;font-weight:800;font-size:12px}
img.app-logo{background:none;display:block;object-fit:contain}
.home-brand{display:flex;align-items:center;gap:10px;margin:2px 0 10px}
.home-brand img{width:36px;height:36px;border-radius:9px;display:block;box-shadow:0 2px 8px rgba(0,98,214,.28)}
.home-brand h1{margin:0!important}
.topbar h2{margin:0;font-size:16px;font-weight:700;letter-spacing:-.02em}

.content{flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden}
.card{background:var(--surface);border-radius:var(--radius);padding:12px;display:flex;flex-direction:column;gap:10px;flex:1;position:relative;border:1px solid var(--line);min-height:0;overflow-y:auto;overflow-x:hidden}
.card>*{flex-shrink:0}
.card>.fill,.card>.calc-grid,#tmList,.card .stage-fill{flex:1 1 auto;flex-shrink:1;min-height:0}
.card.card-center{justify-content:center}
.card.card-spread{justify-content:space-between}

.fld{display:flex;flex-direction:column;gap:3px;min-width:0}
.fld>label{font-size:11px;font-weight:700;color:var(--muted);letter-spacing:.02em}
.inp{display:flex;align-items:center;background:var(--field);border:1.5px solid var(--line);border-radius:10px;padding-right:8px}
.inp:focus-within{border-color:var(--btn)}
.inp input{flex:1;min-width:0;background:transparent;border:0;padding:8px 10px;font-size:14px;font-family:var(--mono);color:var(--ink);outline:none}
.fld>select,.fld>textarea{background:var(--field);border:1.5px solid var(--line);border-radius:10px;padding:8px 10px;font-size:13.5px;font-family:var(--font);color:var(--ink);width:100%}
.fld>textarea{resize:none}
.fld>select:focus,.fld>textarea:focus{border-color:var(--btn);outline:none}

.chips{display:flex;gap:5px}
.chip{flex:1;border:1px solid var(--line);background:var(--field);border-radius:9px;padding:7px;font-weight:600;font-size:12px;text-align:center;color:var(--ink);cursor:pointer}
.chip[aria-pressed="true"]{background:var(--btn);color:var(--btn-ink);border-color:var(--btn)}

.seg-bar{display:flex;background:var(--field);border-radius:10px;padding:2px;gap:2px;border:1px solid var(--line);flex:none}
.seg-btn{flex:1;background:transparent;border:0;padding:6px 2px;border-radius:8px;font-weight:600;font-size:11.5px;color:var(--muted);text-align:center;cursor:pointer}
.seg-btn[aria-selected="true"]{background:var(--surface);color:var(--ink);box-shadow:0 2px 4px rgba(0,0,0,.08)}

.btn{background:var(--btn);color:var(--btn-ink);border-radius:10px;padding:9px 12px;font-weight:600;font-size:13.5px;min-height:38px;width:100%;border:0;cursor:pointer}
.btn:active{filter:brightness(.92)}
.btn:disabled{opacity:.5;cursor:default}
.btn.ghost{background:var(--field);color:var(--ink);border:1px solid var(--line)}
.btn.danger{background:var(--danger);color:#fff}
.mini{background:var(--field);border:1px solid var(--line);border-radius:9px;min-width:34px;min-height:34px;padding:0 8px;font-weight:700;font-size:12px;cursor:pointer;flex:none}
.row{display:flex;gap:6px;align-items:flex-end}
.row.c{align-items:center}

.out{font-family:var(--mono);font-size:16px;font-weight:700;font-variant-numeric:tabular-nums}
.out-line{display:flex;justify-content:space-between;font-family:var(--mono);font-size:13px;font-variant-numeric:tabular-nums}
.out-line b{font-size:15px}
.res-line{font-size:14px;text-align:center;font-weight:700;min-height:20px}
.hint{font-size:11px;color:var(--muted)}

.calc-disp{background:var(--glass);border-radius:14px;padding:10px 12px 12px;border:1px solid var(--glass-border);box-shadow:var(--glass-shadow)}
.calc-top{display:flex;justify-content:space-between;align-items:center;min-height:26px;gap:6px}
.calc-top .mode{background:var(--glass-strong);border:1px solid var(--glass-border);border-radius:8px;font-size:11px;font-weight:700;padding:4px 8px;color:var(--btn);cursor:pointer;display:inline-flex;align-items:center;gap:4px}
#calcHist{font-size:12px;color:var(--muted);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;flex:1;text-align:right}
#calcDisplay{font-family:var(--mono);font-size:32px;font-weight:600;text-align:right;overflow-wrap:anywhere;line-height:1.2;min-height:38px;letter-spacing:-.02em}
.calc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px;flex:1;align-content:stretch;grid-auto-rows:1fr;min-height:240px}
.calc-grid button{background:var(--glass);border:1px solid var(--glass-border);padding:0;min-height:42px;height:100%;border-radius:12px;font-family:var(--mono);font-size:17px;font-weight:600;cursor:pointer;color:var(--ink);display:grid;place-items:center;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.calc-grid button:active{filter:brightness(.92);transform:scale(.97)}
.calc-grid button.op{background:var(--btn);color:var(--btn-ink);border-color:var(--btn);font-size:20px}
.calc-grid button.fn{color:var(--btn);font-size:13px;font-weight:700}
.calc-grid button.util{color:var(--danger);font-size:15px}
.calc-grid button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.calc-grid button.op svg{stroke-width:2.4}
.seg-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;min-height:40px}
.seg-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.seg-btn .seg-lab{font-size:9.5px;font-weight:600;line-height:1}
.btn.icon-btn{display:flex;align-items:center;justify-content:center;gap:8px}
.btn.icon-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.btn.ghost.icon-btn svg{width:17px;height:17px}

.wheel-container{display:flex;flex-direction:column;align-items:center;justify-content:center;margin:2px 0}
canvas{border-radius:50%;box-shadow:0 4px 12px var(--scrim)}

.coin-stage{perspective:1000px;width:130px;height:130px;margin:10px auto}
.coin-3d{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform 1s cubic-bezier(.2,.7,.2,1)}
.coin-face{position:absolute;width:100%;height:100%;border-radius:50%;display:grid;place-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;background-size:cover;background-position:center;background-repeat:no-repeat;border:2.5px solid rgba(212,175,55,.9);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3),0 4px 14px rgba(0,0,0,.22)}
.coin-front{background-color:#D4AF37}
.coin-back{background-color:#C0C0C0;transform:rotateY(180deg)}

.dice{display:flex;justify-content:center;gap:10px;margin:10px auto}
.die{width:54px;height:54px;border-radius:12px;background:var(--field);border:1px solid var(--line);color:var(--ink);display:grid;place-items:center;font-family:var(--mono);font-size:24px;font-weight:600}

.tm{background:var(--field);border-radius:9px;padding:8px 10px;margin-bottom:6px;border:1px solid var(--line)}
.tm.done{border-color:var(--danger)}
.tm-head{display:flex;justify-content:space-between;align-items:center;gap:8px}
.tm-bar{height:4px;border-radius:2px;background:var(--line);margin:6px 0;overflow:hidden}
.tm-bar>i{display:block;height:100%;background:var(--btn);width:0}
.tm-act{display:flex;gap:6px;justify-content:flex-end}
.tm-act .mini{min-height:28px;font-size:11px}

.qr-box{text-align:center;background:#fff;padding:10px;border-radius:12px;min-height:190px;display:grid;place-items:center;color:#555}
.qr-box img{display:block;width:170px;height:170px}

.settings-wrap{display:flex;flex-direction:column;gap:10px;margin:auto 0;width:100%}
.setting-card{background:var(--surface);border-radius:var(--radius);padding:14px;display:flex;flex-direction:column;gap:8px;border:1px solid var(--line)}
.setting-card .lbl{font-size:11px;font-weight:700;color:var(--muted);letter-spacing:.04em}

footer{position:absolute;bottom:0;left:0;right:0;background:var(--surface);border-top:1px solid var(--line);padding:7px 12px calc(7px + env(safe-area-inset-bottom));display:flex;justify-content:space-around;z-index:50;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}
.f-tab{background:transparent;border:0;color:var(--muted);font-weight:600;font-size:10.5px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;padding:2px 14px}
.f-tab.active{color:var(--btn)}
.f-tab svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(70px + env(safe-area-inset-bottom));background:var(--ink);color:var(--phone-bg);padding:6px 14px;border-radius:999px;font-size:11.5px;font-weight:600;z-index:60;max-width:90vw;text-align:center}

/* ---------- Layout for more tiles ---------- */
#home,#settings{overflow-y:auto}
/* tiles layout set above */

/* ---------- Animations (cleaner) ---------- */
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
@keyframes slideFromRight{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}
@keyframes slideFromLeft{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
@keyframes slideFromUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes screenIn{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}
@keyframes popIn{0%{transform:scale(.88);opacity:0}70%{transform:scale(1.04);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes bump{0%{transform:scale(1)}45%{transform:scale(1.05)}100%{transform:scale(1)}}
@keyframes tileIn{from{opacity:0;transform:translateY(12px) scale(.94)}to{opacity:1;transform:none}}
@keyframes toastIn{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-28px) scale(1.06)}}
@keyframes pulseBorder{0%,100%{box-shadow:0 0 0 0 rgba(255,59,48,.45)}50%{box-shadow:0 0 0 5px rgba(255,59,48,0)}}
@keyframes confettiRise{0%{transform:translate3d(0,0,0) rotate(0) scale(1);opacity:1}100%{transform:translate3d(var(--cx),calc(-100vh - 40px),0) rotate(540deg) scale(.85);opacity:0}}

button{transition:transform .14s cubic-bezier(.2,.8,.2,1),background-color .2s,color .2s,border-color .2s,filter .2s}
button:active:not(:disabled){transform:scale(.97)}
body,.phone-frame,.card,.setting-card,.inp,footer,.topbar{transition:background-color .28s,border-color .28s,color .28s}

.tile{animation:tileIn .45s cubic-bezier(.22,.8,.22,1) both;animation-delay:calc(var(--i,0)*55ms)}
.tile-icon,.tile-icons .si{transition:transform .22s cubic-bezier(.2,.8,.2,1)}
@media(hover:hover){
  .tile:hover .tile-icon,.tile:hover .tile-icons .si{transform:scale(1.08)}
  .tile:hover{filter:brightness(.97)}
}
#home:not([hidden]){animation:fadeUp .28s ease both}
/* Screen itself does not slide (would move the top bar); only #body content animates via fxIn */
#settings:not([hidden]),#legal:not([hidden]){animation:slideIn .28s cubic-bezier(.22,.8,.22,1) both}
#screen:not([hidden]){animation:none}
.card.fx{animation:fadeUp .28s ease both}
.card.fx-right,.fx-right{animation:slideFromRight .32s cubic-bezier(.22,.8,.22,1) both}
.card.fx-left,.fx-left{animation:slideFromLeft .32s cubic-bezier(.22,.8,.22,1) both}
.card.fx-up,.fx-up{animation:slideFromUp .28s cubic-bezier(.22,.8,.22,1) both}
#screen.screen-in{animation:screenIn .34s cubic-bezier(.22,.8,.22,1) both}
.toast{animation:toastIn .22s ease both}
.f-tab.active svg{animation:popIn .32s both}
.pop{animation:popIn .36s cubic-bezier(.2,.9,.3,1.15) both}
.bump{animation:bump .18s ease}
.coin-stage.hop{animation:hop .55s ease}
.tm.new{animation:popIn .36s cubic-bezier(.2,.9,.3,1.15) both}
.tm.done{animation:pulseBorder 1s ease-in-out infinite}
.tm-bar>i{transition:width .38s ease,background-color .28s}
.qr-box img{animation:popIn .32s both}

/* ---------- New apps ---------- */
.pw-out{background:var(--field);border:1.5px solid var(--line);border-radius:10px;padding:12px;font-family:var(--mono);font-size:16px;font-weight:600;word-break:break-all;text-align:center;min-height:56px;display:grid;place-items:center;user-select:all}
.sw{font-family:var(--mono);font-variant-numeric:tabular-nums;font-size:44px;font-weight:600;text-align:center;margin:auto 0;padding:16px 0}
.lap{display:flex;justify-content:space-between;font-family:var(--mono);font-size:12.5px;padding:5px 2px;border-bottom:1px solid var(--line)}
.lap:first-child{animation:fadeUp .22s ease}
input[type=range]{width:100%;accent-color:var(--btn)}

/* ---------- Legal ---------- */
.legal{gap:10px;font-size:12.5px;line-height:1.5}
.legal h3{font-size:11px;letter-spacing:.05em;color:var(--muted);text-transform:uppercase;margin-top:4px}
.legal p{overflow-wrap:anywhere}
mark.ph{background:rgba(255,204,0,.3);color:inherit;border-radius:4px;padding:0 3px}
.warn{background:rgba(255,204,0,.18);border:1px solid rgba(255,204,0,.6);border-radius:10px;padding:8px 10px;font-size:12px}


/* Ruler */
.ruler-wrap{flex:1;display:flex;flex-direction:column;min-height:0;gap:8px}
.ruler-stage{flex:1;min-height:180px;background:var(--field);border:1px solid var(--line);border-radius:12px;position:relative;overflow:hidden;touch-action:none}
.ruler-canvas{width:100%;height:100%;display:block}
.ruler-hint{font-size:11px;color:var(--muted);text-align:center;line-height:1.35}
.confetti-piece{position:absolute;bottom:-16px;width:8px;height:12px;border-radius:2px;animation:confettiRise linear forwards;will-change:transform,opacity}

@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

/* ---------- Hybrid Glass: iOS Liquid Glass + Samsung One UI ---------- */
:root{
  /* Slightly more opaque than pure liquid glass = Samsung readability */
  --glass:rgba(255,255,255,.52);
  --glass-strong:rgba(255,255,255,.72);
  --glass-border:rgba(255,255,255,.48);
  /* Soft depth (Samsung) + bright inset rim (Liquid Glass) */
  --glass-shadow:
    0 10px 40px rgba(15,40,80,.08),
    0 2px 8px rgba(0,0,0,.04),
    0 1px 0 rgba(255,255,255,.75) inset,
    0 -1px 0 rgba(0,0,0,.03) inset;
  --blur:40px;
  --radius:24px;
  --radius-lg:26px;
  --radius-md:22px;
  --radius-sm:16px;
  --samsung-glow:rgba(80,140,255,.18);
  --samsung-glow-2:rgba(160,100,255,.12);
}
html[data-theme="dark"]{
  --glass:rgba(36,38,46,.55);
  --glass-strong:rgba(48,50,60,.72);
  --glass-border:rgba(255,255,255,.12);
  --glass-shadow:
    0 12px 44px rgba(0,0,0,.5),
    0 2px 10px rgba(0,0,0,.35),
    0 1px 0 rgba(255,255,255,.1) inset,
    0 -1px 0 rgba(0,0,0,.3) inset;
  --samsung-glow:rgba(60,120,255,.22);
  --samsung-glow-2:rgba(140,80,255,.14);
}
.phone-frame{
  background:
    radial-gradient(130% 90% at 8% -8%, var(--samsung-glow), transparent 52%),
    radial-gradient(100% 80% at 96% 0%, var(--samsung-glow-2), transparent 48%),
    radial-gradient(70% 50% at 50% 100%, rgba(120,200,255,.08), transparent 55%),
    linear-gradient(168deg, #f2f4f9 0%, var(--phone-bg) 40%, #e8ebf2 100%);
}
html[data-theme="dark"] .phone-frame{
  background:
    radial-gradient(130% 90% at 8% -8%, var(--samsung-glow), transparent 52%),
    radial-gradient(100% 80% at 96% 0%, var(--samsung-glow-2), transparent 48%),
    radial-gradient(70% 50% at 50% 110%, rgba(40,80,180,.12), transparent 55%),
    linear-gradient(168deg, #14151a 0%, var(--phone-bg) 55%, var(--phone-bg) 100%);
}
.card,.setting-card{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--blur)) saturate(1.6);
  backdrop-filter:blur(var(--blur)) saturate(1.6);
  border:1px solid var(--glass-border) !important;
  box-shadow:var(--glass-shadow);
  border-radius:var(--radius-lg) !important;
}
.tile{
  -webkit-backdrop-filter:blur(20px) saturate(1.5);
  backdrop-filter:blur(20px) saturate(1.5);
  border:1px solid rgba(255,255,255,.4);
  box-shadow:0 4px 18px rgba(0,0,0,.05), 0 1px 0 rgba(255,255,255,.5) inset;
  border-radius:var(--radius-lg) !important;
}
html[data-theme="dark"] .tile{
  border:1px solid rgba(255,255,255,.12);
  box-shadow:0 4px 20px rgba(0,0,0,.3), 0 1px 0 rgba(255,255,255,.08) inset;
}
.inp, .fld>select, .fld>textarea, .seg-bar, .calc-disp, .pw-out, .tm, .chip{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(16px) saturate(1.4);
  backdrop-filter:blur(16px) saturate(1.4);
  border-color:var(--glass-border) !important;
}
footer{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(36px) saturate(1.8);
  backdrop-filter:blur(36px) saturate(1.8);
  border-top:1px solid var(--glass-border) !important;
  box-shadow:0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
}
.back,.mini,.btn.ghost{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(12px);
  backdrop-filter:blur(12px);
  border-color:var(--glass-border) !important;
}
.toast{
  background:var(--glass-strong) !important;
  color:var(--ink) !important;
  -webkit-backdrop-filter:blur(20px);
  backdrop-filter:blur(20px);
  border:1px solid var(--glass-border);
  box-shadow:var(--glass-shadow);
}

/* Spirit level */
.level-stage{display:flex;flex-direction:column;align-items:center;gap:12px;padding:8px 0}
.level-bubble-wrap{width:100%;max-width:280px;height:56px;background:var(--field);border:2px solid var(--line);border-radius:28px;position:relative;overflow:hidden;box-shadow:inset 0 2px 8px rgba(0,0,0,.08)}
html[data-theme="dark"] .level-bubble-wrap{box-shadow:inset 0 2px 8px rgba(0,0,0,.35)}
.level-bubble{position:absolute;top:50%;width:36px;height:36px;margin-top:-18px;margin-left:-18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#7dd3fc,#0ea5e9 55%,#0369a1);border:2px solid rgba(255,255,255,.5);box-shadow:0 2px 6px rgba(0,0,0,.2);transition:left .08s linear;left:50%}
.level-center-mark{position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--btn);opacity:.55}
.level-center-zone{position:absolute;left:50%;top:4px;bottom:4px;width:44px;margin-left:-22px;border:1.5px dashed var(--btn);border-radius:22px;opacity:.35;pointer-events:none}
.level-angle{font-family:var(--mono);font-size:28px;font-weight:600;font-variant-numeric:tabular-nums;text-align:center}
.level-hint{font-size:12px;color:var(--muted);text-align:center;line-height:1.35}
.level-axes{display:flex;gap:12px;justify-content:center;width:100%}
.level-axis{flex:1;max-width:140px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px;text-align:center}
.level-axis .lbl{font-size:11px;font-weight:700;color:var(--muted);margin-bottom:4px}
.level-axis .val{font-family:var(--mono);font-size:18px;font-weight:600}
.level-ok{color:#34C759!important}

/* Ruler edge-tight */
.ruler-edge{
  position:absolute; inset:0; display:flex; flex-direction:column;
  background:var(--phone-bg); z-index:2; padding:0; margin:0;
}
.ruler-edge .ruler-topbar{
  display:flex; align-items:center; gap:8px; padding:8px 12px;
  background:var(--glass-strong); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
  border-bottom:1px solid var(--glass-border); flex:none;
}
.ruler-edge .ruler-stage{
  flex:1; min-height:0; border:0; border-radius:0; margin:0; background:#fff;
}
html[data-theme="dark"] .ruler-edge .ruler-stage{background:#111}
.ruler-edge .ruler-canvas{width:100%; height:100%; display:block; border-radius:0}
.ruler-edge .ruler-hint{
  flex:none; padding:6px 12px calc(8px + env(safe-area-inset-bottom));
  font-size:10.5px; color:var(--muted); text-align:center;
  background:var(--glass-strong); backdrop-filter:blur(12px);
  border-top:1px solid var(--glass-border);
}
.qr-box{
  background:var(--surface) !important;
  border:1px solid var(--glass-border);
}
html[data-theme="dark"] .qr-box{background:#fff !important}


/* ---------- Apple HIG layout ---------- */
#screen .content{
  background:transparent;
  padding:0;
  gap:0;
}
#screen .topbar{
  padding:4px 0 10px;
  background:transparent;
}
.card{
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
  backdrop-filter:none !important;
  -webkit-backdrop-filter:none !important;
  padding:0 !important;
  gap:12px !important;
  overflow-y:auto;
  justify-content:flex-start !important;
}
.card.card-spread,.card.card-center{
  justify-content:flex-start !important;
}
.card.card-calc{
  justify-content:flex-start !important;
  gap:10px !important;
  height:100%;
}
.card.card-calc .calc-grid{
  flex:1;
  min-height:0;
}
/* Grouped inset panel (iOS) */
.group{
  background:var(--surface);
  border-radius:14px;
  border:1px solid var(--line);
  overflow:hidden;
  flex-shrink:0;
  box-shadow:0 1px 2px rgba(0,0,0,.04);
}
html[data-theme="dark"] .group{
  box-shadow:none;
  border-color:rgba(255,255,255,.08);
}
.group-pad{padding:14px;display:flex;flex-direction:column;gap:10px}
.group-row{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:12px 14px;min-height:44px;
  border-bottom:1px solid var(--line);
  background:var(--surface);
}
.group-row:last-child{border-bottom:0}
.group-row .lbl{font-size:15px;font-weight:500;color:var(--ink)}
.group-title{
  font-size:12px;font-weight:600;color:var(--muted);
  letter-spacing:.02em;text-transform:uppercase;
  padding:0 4px 6px;margin:0;
}
.group-footer{
  font-size:12px;color:var(--muted);line-height:1.35;
  padding:6px 4px 0;margin:0;
}
.seg-bar{
  background:rgba(118,118,128,.12) !important;
  border:0 !important;
  border-radius:10px !important;
  padding:2px !important;
  gap:0 !important;
}
.seg-btn{
  border-radius:8px !important;
  min-height:34px;
  padding:5px 4px !important;
  font-size:12px;
}
.seg-btn[aria-selected="true"]{
  background:var(--surface) !important;
  color:var(--ink) !important;
  box-shadow:0 1px 4px rgba(0,0,0,.12),0 0 0 0.5px rgba(0,0,0,.04) !important;
}
.seg-btn .seg-lab{font-size:10px;font-weight:600}
.btn{
  border-radius:14px !important;
  min-height:50px !important;
  font-size:17px !important;
  font-weight:600 !important;
}
.btn.ghost{
  background:var(--surface) !important;
  border:1px solid var(--line) !important;
}
.btn.icon-btn{gap:8px}
.fld>label{
  font-size:12px !important;
  font-weight:600 !important;
  color:var(--muted) !important;
  margin-bottom:2px;
}
.inp,.fld>select,.fld>textarea{
  border-radius:12px !important;
  border:1px solid var(--line) !important;
  background:var(--field) !important;
  min-height:44px;
}
.fld>textarea{min-height:88px;padding:12px !important}
.out,.res-line{
  font-size:28px !important;
  font-weight:700 !important;
  letter-spacing:-.03em;
  text-align:center;
  padding:8px 0;
  color:var(--ink);
}
.out-line{
  padding:10px 0;
  border-bottom:1px solid var(--line);
  font-size:15px !important;
}
.out-line:last-child{border-bottom:0}
.out-line b{font-size:17px !important;font-weight:600}
.hint,.group-footer{color:var(--muted)}
.stage-block{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:12px;padding:16px 8px;width:100%;
}
.bottom-actions{
  display:flex;flex-direction:column;gap:8px;
  margin-top:4px;flex-shrink:0;
}
.bottom-actions .row.c{gap:8px}
.bottom-actions .btn{flex:1}
.result-hero{
  text-align:center;padding:20px 12px;
  font-size:34px;font-weight:700;letter-spacing:-.03em;
  font-variant-numeric:tabular-nums;
}
/* Translator result lives inside .gt-box — no extra box chrome */
#transOut{
  background:transparent !important;
  border-radius:0 !important;
  border:0 !important;
  padding:14px 16px !important;
  min-height:110px !important;
  font-size:18px !important;
  font-weight:500 !important;
  line-height:1.45;
}
.qr-box{
  background:var(--surface) !important;
  border-radius:16px !important;
  border:1px solid var(--line) !important;
  padding:16px !important;
  margin:0 auto;
  width:100%;
  max-width:220px;
}
html[data-theme="dark"] .qr-box{background:#000 !important;border-color:#333 !important}
.tm{
  background:var(--surface) !important;
  border-radius:12px !important;
  border:1px solid var(--line) !important;
  margin-bottom:8px !important;
}
.sw{
  font-size:52px !important;
  font-weight:300 !important;
  letter-spacing:.02em;
  margin:24px 0 !important;
  padding:0 !important;
}
#home h1{
  font-size:28px !important;
  font-weight:700 !important;
  letter-spacing:-.03em;
  margin:8px 0 14px !important;
}


/* ---------- Light mode readability (high contrast) ---------- */
.btn{
  background:var(--btn) !important;
  color:var(--btn-ink) !important;
  border:0 !important;
}
.btn.ghost{
  background:#FFFFFF !important;
  color:#1D1D1F !important;
  border:1px solid #C7C7CC !important;
}
.btn.ghost:active{background:#F2F2F7 !important}
.btn.danger{background:var(--danger) !important;color:#fff !important}
.btn:disabled{opacity:.45}
.chip{
  background:#E5E5EA !important;
  color:#1D1D1F !important;
  border:1px solid transparent !important;
}
.chip[aria-pressed="true"]{
  background:var(--btn) !important;
  color:#FFFFFF !important;
  border-color:var(--btn) !important;
}
.mini,.back{
  background:#FFFFFF !important;
  color:#1D1D1F !important;
  border:1px solid #C7C7CC !important;
}
.mini:active,.back:active{background:#F2F2F7 !important}
.seg-bar{
  background:rgba(118,118,128,.16) !important;
}
.seg-btn{
  color:#3A3A3C !important;
}
.seg-btn svg{stroke:#3A3A3C !important}
.seg-btn[aria-selected="true"]{
  background:#FFFFFF !important;
  color:#1D1D1F !important;
  box-shadow:0 1px 3px rgba(0,0,0,.12) !important;
}
.seg-btn[aria-selected="true"] svg{stroke:#1D1D1F !important}
.calc-grid button{
  background:#FFFFFF !important;
  color:#1D1D1F !important;
  border:1px solid #D1D1D6 !important;
  backdrop-filter:none !important;
  -webkit-backdrop-filter:none !important;
}
.calc-grid button.op{
  background:var(--btn) !important;
  color:#FFFFFF !important;
  border-color:var(--btn) !important;
}
.calc-grid button.fn{
  background:#F2F2F7 !important;
  color:var(--btn) !important;
  border-color:#E5E5EA !important;
}
.calc-grid button.util{
  background:#F2F2F7 !important;
  color:var(--danger) !important;
  border-color:#E5E5EA !important;
}
.calc-disp{
  background:#FFFFFF !important;
  border:1px solid #D1D1D6 !important;
  box-shadow:none !important;
}
.calc-top .mode{
  background:#F2F2F7 !important;
  border:1px solid #D1D1D6 !important;
  color:var(--btn) !important;
}
.inp,.fld>select,.fld>textarea{
  background:#FFFFFF !important;
  border:1px solid #C7C7CC !important;
  color:var(--ink) !important;
  backdrop-filter:none !important;
  -webkit-backdrop-filter:none !important;
}
.inp input,.fld>select,.fld>textarea{color:#1D1D1F !important}
.group{
  background:#FFFFFF !important;
  border:1px solid #E5E5EA !important;
}
.f-tab{color:#8E8E93 !important}
.f-tab.active{color:var(--btn) !important}
.f-tab.active svg{stroke:var(--btn) !important}
/* footer glass overridden in final polish block */

/* Dark mode: solid & readable */
html[data-theme="dark"] .btn{
  background:var(--btn) !important;
  color:#FFFFFF !important;
}
html[data-theme="dark"] .btn.ghost{
  background:#2C2C2E !important;
  color:#F5F5F7 !important;
  border:1px solid #48484A !important;
}
html[data-theme="dark"] .btn.ghost:active{background:#3A3A3C !important}
html[data-theme="dark"] .chip{
  background:#2C2C2E !important;
  color:#F5F5F7 !important;
}
html[data-theme="dark"] .chip[aria-pressed="true"]{
  background:var(--btn) !important;
  color:#FFFFFF !important;
}
html[data-theme="dark"] .mini,
html[data-theme="dark"] .back{
  background:#2C2C2E !important;
  color:#F5F5F7 !important;
  border:1px solid #48484A !important;
}
html[data-theme="dark"] .seg-bar{
  background:rgba(118,118,128,.28) !important;
}
html[data-theme="dark"] .seg-btn{
  color:#EBEBF5 !important;
}
html[data-theme="dark"] .seg-btn svg{stroke:#EBEBF5 !important}
html[data-theme="dark"] .seg-btn[aria-selected="true"]{
  background:#636366 !important;
  color:#FFFFFF !important;
}
html[data-theme="dark"] .seg-btn[aria-selected="true"] svg{stroke:#FFFFFF !important}
html[data-theme="dark"] .calc-grid button{
  background:#1C1C1E !important;
  color:#F5F5F7 !important;
  border:1px solid #38383A !important;
}
html[data-theme="dark"] .calc-grid button.op{
  background:var(--btn) !important;
  color:#FFFFFF !important;
  border-color:var(--btn) !important;
}
html[data-theme="dark"] .calc-grid button.fn,
html[data-theme="dark"] .calc-grid button.util{
  background:#2C2C2E !important;
  border-color:#38383A !important;
}
html[data-theme="dark"] .calc-grid button.fn{color:var(--btn) !important}
html[data-theme="dark"] .calc-grid button.util{color:var(--danger) !important}
html[data-theme="dark"] .calc-disp{
  background:#1C1C1E !important;
  border:1px solid #38383A !important;
}
html[data-theme="dark"] .calc-top .mode{
  background:#2C2C2E !important;
  border:1px solid #48484A !important;
}
html[data-theme="dark"] .inp,
html[data-theme="dark"] .fld>select,
html[data-theme="dark"] .fld>textarea{
  background:#1C1C1E !important;
  border:1px solid #48484A !important;
  color:#F5F5F7 !important;
}
html[data-theme="dark"] .inp input,
html[data-theme="dark"] .fld>select,
html[data-theme="dark"] .fld>textarea{color:#F5F5F7 !important}
html[data-theme="dark"] .group{
  background:#1C1C1E !important;
  border:1px solid #38383A !important;
}
/* dark footer glass overridden in final polish block */
html[data-theme="dark"] .f-tab{color:#8E8E93 !important}
html[data-theme="dark"] .f-tab.active{color:var(--btn) !important}


/* ---------- Google Translate style + cleaner UI ---------- */
.gt-wrap{display:flex;flex-direction:column;gap:10px;flex:none;min-height:0}
.gt-langs{
  display:flex;align-items:center;gap:6px;
  background:var(--surface);border-radius:var(--radius);
  border:1px solid var(--line);
  padding:6px 8px;
}
.gt-langs select{
  flex:1;border:0;background:transparent;font-size:15px;font-weight:600;
  color:var(--btn);padding:10px 6px;outline:none;font-family:var(--font);
  appearance:none;-webkit-appearance:none;cursor:pointer;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230071E3' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 4px center;padding-right:20px;
}
html[data-theme="dark"] .gt-langs select{
  color:#0A84FF;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230A84FF' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
}
.gt-swap{
  width:40px;height:40px;border-radius:50%;border:1px solid var(--line);
  background:var(--field);display:grid;place-items:center;cursor:pointer;flex:none;
  color:var(--btn);
}
.gt-swap:active{transform:scale(.94)}
.gt-swap svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.gt-box{
  background:var(--surface);border:1px solid var(--line);
  border-radius:var(--radius);
  display:flex;flex-direction:column;min-height:0;
  overflow:hidden;
}
.gt-box.source{border-radius:var(--radius);border-bottom:1px solid var(--line)}
.gt-box.target{border-radius:var(--radius)}
.gt-box textarea,.gt-result{
  border:0;background:transparent;resize:none;outline:none;
  font-family:var(--font);font-size:18px;line-height:1.45;
  color:var(--ink);padding:14px 16px;width:100%;min-height:110px;
  border-radius:0;
}
.gt-result{
  font-weight:500;min-height:110px;overflow-wrap:anywhere;
  color:var(--ink);
}
.gt-result.placeholder{color:var(--muted);font-weight:400}
.gt-actions{
  display:flex;align-items:center;gap:4px;padding:4px 8px 10px;
  border-top:1px solid var(--line);
}
.gt-actions .gt-ico{
  width:40px;height:40px;border-radius:50%;border:0;background:transparent;
  display:grid;place-items:center;cursor:pointer;color:var(--muted);
}
.gt-actions .gt-ico:active{background:var(--field)}
.gt-actions .gt-ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gt-actions .gt-ico.active{color:var(--btn)}
.gt-actions .spacer{flex:1}

/* Cleaner general */
.group{box-shadow:none !important}
.group-pad{padding:12px !important;gap:8px !important}
.group-title{padding:2px 2px 4px !important;font-size:11px !important}
.card{gap:10px !important}
.seg-bar{margin-bottom:2px}
.bottom-actions{margin-top:2px;gap:8px}
.btn{min-height:48px !important;font-size:16px !important}
.tile{box-shadow:0 1px 3px rgba(0,0,0,.06) !important}
html[data-theme="dark"] .tile{box-shadow:none !important}


/* Timer / stopwatch keypad */
.sw-pad,.tm-pad{
  display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;
}
.sw-pad button,.tm-pad button{
  background:#FFFFFF;border:1px solid #D1D1D6;border-radius:12px;
  min-height:48px;font-family:var(--mono);font-size:18px;font-weight:600;
  color:#1D1D1F;cursor:pointer;
}
.sw-pad button:active,.tm-pad button:active{filter:brightness(.93);transform:scale(.97)}
.sw-pad button.op,.tm-pad button.op{
  background:var(--btn);color:#fff;border-color:var(--btn);font-size:15px;
}
.sw-pad button.ghost-k,.tm-pad button.ghost-k{
  background:#F2F2F7;color:#1D1D1F;border-color:#E5E5EA;font-size:14px;
}
.sw-pad button:disabled{opacity:.4}
html[data-theme="dark"] .sw-pad button,
html[data-theme="dark"] .tm-pad button{
  background:#1C1C1E;color:#F5F5F7;border-color:#38383A;
}
html[data-theme="dark"] .sw-pad button.op,
html[data-theme="dark"] .tm-pad button.op{
  background:var(--btn);color:#fff;border-color:var(--btn);
}
html[data-theme="dark"] .sw-pad button.ghost-k,
html[data-theme="dark"] .tm-pad button.ghost-k{
  background:#2C2C2E;color:#F5F5F7;border-color:#38383A;
}
.tm-disp{
  font-family:var(--mono);font-size:48px;font-weight:300;text-align:center;
  letter-spacing:.04em;padding:12px 0 4px;font-variant-numeric:tabular-nums;
}
.tm-unit{text-align:center;font-size:12px;color:var(--muted);font-weight:600;margin-bottom:4px}


/* Apple Timer + square stopwatch */
.sw-pad,.tm-pad{
  display:grid !important;
  grid-template-columns:repeat(3,1fr) !important;
  gap:8px !important;
  margin-top:12px !important;
}
.sw-pad button,.tm-pad button{
  border-radius:10px !important;
  min-height:52px !important;
  font-size:17px !important;
  font-weight:600 !important;
  box-shadow:none !important;
}
.sw-pad button.op,.tm-pad button.op{
  background:#FF9F0A !important;
  border-color:#FF9F0A !important;
  color:#000 !important;
}
html[data-theme="dark"] .sw-pad button.op,
html[data-theme="dark"] .tm-pad button.op{
  background:#FF9F0A !important;
  color:#000 !important;
  border-color:#FF9F0A !important;
}
.tm-disp{
  font-size:56px !important;
  font-weight:200 !important;
  letter-spacing:.02em !important;
  color:var(--ink);
  padding:20px 0 0 !important;
}
.tm-unit{
  font-size:13px !important;
  color:var(--muted);
  text-align:center;
  margin-bottom:8px;
}
.sw{
  font-size:52px !important;
  font-weight:200 !important;
  letter-spacing:.02em !important;
  margin:8px 0 4px !important;
  padding:12px 0 !important;
}
.hist-item{
  display:flex;justify-content:space-between;align-items:flex-start;gap:10px;
  padding:10px 0;border-bottom:1px solid var(--line);font-size:13px;
}
.hist-item:last-child{border-bottom:0}
.hist-item .hi-title{font-weight:600;color:var(--ink)}
.hist-item .hi-detail{color:var(--muted);font-size:12px;margin-top:2px}
.hist-item .hi-val{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--ink)}


/* Timer layout fix */
.tm-pad{
  display:grid !important;
  grid-template-columns:repeat(3,1fr) !important;
  gap:8px !important;
  width:100%;
}
.tm-pad button{
  border-radius:12px !important;
  min-height:0 !important;
  height:100% !important;
  font-size:22px !important;
  font-weight:500 !important;
  background:#FFFFFF !important;
  border:1px solid #D1D1D6 !important;
  color:#1D1D1F !important;
}
.tm-pad button.op{
  background:#FF9F0A !important;
  border-color:#FF9F0A !important;
  color:#000 !important;
  font-size:16px !important;
  font-weight:700 !important;
}
.tm-pad button.ghost-k{
  background:#F2F2F7 !important;
  color:#FF453A !important;
  border-color:#E5E5EA !important;
  font-size:16px !important;
}
html[data-theme="dark"] .tm-pad button{
  background:#1C1C1E !important;
  color:#F5F5F7 !important;
  border-color:#38383A !important;
}
html[data-theme="dark"] .tm-pad button.op{
  background:#FF9F0A !important;
  color:#000 !important;
  border-color:#FF9F0A !important;
}
html[data-theme="dark"] .tm-pad button.ghost-k{
  background:#2C2C2E !important;
  color:#FF453A !important;
  border-color:#38383A !important;
}
.tm-disp{
  font-size:64px !important;
  font-weight:200 !important;
  line-height:1 !important;
  letter-spacing:-.02em !important;
  font-variant-numeric:tabular-nums;
}
.tm-unit{
  margin-top:6px !important;
  font-size:13px !important;
  font-weight:600 !important;
  color:var(--muted) !important;
  text-transform:uppercase;
  letter-spacing:.06em;
}
.tm{
  background:var(--surface) !important;
  border:1px solid var(--line) !important;
  border-radius:12px !important;
  padding:10px 12px !important;
  margin-bottom:8px !important;
}


/* ---------- App width (full width on large screens) ---------- */
body{justify-content:center}
.phone-frame{max-width:100% !important;margin:0 auto;width:100%}
@media(min-width:600px){
  .phone-frame{border-left:1px solid var(--line);border-right:1px solid var(--line)}
}

/* ---------- Liquid Glass polish + tool top rounding (final) ---------- */
/* Soft translucent panels instead of flat solid white */
.group{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--blur)) saturate(1.55) !important;
  backdrop-filter:blur(var(--blur)) saturate(1.55) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-md) !important;
  box-shadow:var(--glass-shadow) !important;
  overflow:hidden;
}
html[data-theme="dark"] .group{
  background:var(--glass-strong) !important;
  border-color:var(--glass-border) !important;
  box-shadow:var(--glass-shadow) !important;
}
.setting-card{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--blur)) saturate(1.55) !important;
  backdrop-filter:blur(var(--blur)) saturate(1.55) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-md) !important;
  box-shadow:var(--glass-shadow) !important;
}
/* Segmented control — full pill bar */
.seg-bar{
  background:rgba(118,118,128,.14) !important;
  -webkit-backdrop-filter:blur(20px) saturate(1.4) !important;
  backdrop-filter:blur(20px) saturate(1.4) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:999px !important;
  padding:3px !important;
  margin-bottom:4px;
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset;
  overflow:hidden;
}
html[data-theme="dark"] .seg-bar{
  background:rgba(118,118,128,.28) !important;
  border-color:var(--glass-border) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.08) inset;
}
.seg-btn{
  border-radius:999px !important;
}
.seg-btn[aria-selected="true"]{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(12px) !important;
  backdrop-filter:blur(12px) !important;
  box-shadow:0 2px 8px rgba(0,0,0,.08), 0 0.5px 0 rgba(255,255,255,.5) inset !important;
}
html[data-theme="dark"] .seg-btn[aria-selected="true"]{
  background:rgba(99,99,102,.85) !important;
  box-shadow:0 2px 10px rgba(0,0,0,.35), 0 0.5px 0 rgba(255,255,255,.1) inset !important;
}
/* Inputs / fields glass */
.inp,.fld>select,.fld>textarea,.pw-out,.calc-disp{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(16px) saturate(1.3) !important;
  backdrop-filter:blur(16px) saturate(1.3) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-sm) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;
}
html[data-theme="dark"] .inp,
html[data-theme="dark"] .fld>select,
html[data-theme="dark"] .fld>textarea,
html[data-theme="dark"] .pw-out,
html[data-theme="dark"] .calc-disp{
  background:var(--glass) !important;
  border-color:var(--glass-border) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset;
}
/* Buttons: keep solid primary, glass ghosts */
.btn.ghost,.mini,.back{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(14px) saturate(1.3) !important;
  backdrop-filter:blur(14px) saturate(1.3) !important;
  border:1px solid var(--glass-border) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;
}
html[data-theme="dark"] .btn.ghost,
html[data-theme="dark"] .mini,
html[data-theme="dark"] .back{
  background:var(--glass) !important;
  border-color:var(--glass-border) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset;
}
.chip{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(12px) !important;
  backdrop-filter:blur(12px) !important;
  border:1px solid var(--glass-border) !important;
}
html[data-theme="dark"] .chip{
  background:var(--glass) !important;
}
/* Calc keys: soft glass */
.calc-grid button{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(14px) saturate(1.3) !important;
  backdrop-filter:blur(14px) saturate(1.3) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:14px !important;
  box-shadow:0 1px 0 rgba(255,255,255,.45) inset;
}
html[data-theme="dark"] .calc-grid button{
  background:var(--glass) !important;
  border-color:var(--glass-border) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset;
}
.calc-grid button.op{
  background:var(--btn) !important;
  color:var(--btn-ink) !important;
  border-color:var(--btn) !important;
  box-shadow:0 2px 10px rgba(0,113,227,.28) !important;
}
/* Timer / stopwatch pads */
.sw-pad button,.tm-pad button{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(14px) !important;
  backdrop-filter:blur(14px) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:14px !important;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;
}
html[data-theme="dark"] .sw-pad button,
html[data-theme="dark"] .tm-pad button{
  background:var(--glass) !important;
  border-color:var(--glass-border) !important;
}
/* Tool screen top: continuous rounded sheet, no sharp corners at tabs */
#screen .topbar{
  background:transparent !important;
  padding:6px 2px 12px;
}
#screen .content{
  border-radius:var(--radius-lg);
}
#screen .card{
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
  backdrop-filter:none !important;
  -webkit-backdrop-filter:none !important;
  padding:0 !important;
  gap:12px !important;
  border-radius:0 !important;
}
/* First control block (tabs) — full pill */
#screen .card > .seg-bar:first-child{
  border-radius:999px !important;
  margin-bottom:6px;
}
#screen .content{
  border-radius:0 !important;
}
/* Top bar never participates in switch animations */
#screen .topbar{
  animation:none !important;
}
/* GT translator language row rounded top */
.gt-langs{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--blur)) saturate(1.5) !important;
  backdrop-filter:blur(var(--blur)) saturate(1.5) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;
}
.gt-box{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--blur)) saturate(1.5) !important;
  backdrop-filter:blur(var(--blur)) saturate(1.5) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius) !important;
  overflow:hidden !important;
}
.gt-box.source,
.gt-box.target{
  border-radius:var(--radius) !important;
}
.gt-box textarea,
.gt-result{
  border-radius:0 !important;
  background:transparent !important;
}
/* Tiles stronger glass tint */
.tile{
  border-radius:var(--radius-lg) !important;
  -webkit-backdrop-filter:blur(22px) saturate(1.55) !important;
  backdrop-filter:blur(22px) saturate(1.55) !important;
}
/* Footer = floating liquid glass tab bar (phone-width only) */
footer{
  left:50% !important;
  right:auto !important;
  transform:translateX(-50%);
  width:auto !important;
  max-width:min(340px, calc(100% - 24px)) !important;
  bottom:calc(8px + env(safe-area-inset-bottom)) !important;
  padding:8px 10px !important;
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(48px) saturate(1.9) !important;
  backdrop-filter:blur(48px) saturate(1.9) !important;
  border:1px solid var(--glass-border) !important;
  border-top:1px solid var(--glass-border) !important;
  /* Full pill: left & right curves meet */
  border-radius:999px !important;
  box-shadow:
    0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
  gap:4px;
  display:flex !important;
  justify-content:space-around;
  z-index:50;
  overflow:hidden;
}
html[data-theme="dark"] footer{
  background:var(--glass-strong) !important;
  border-color:var(--glass-border) !important;
  box-shadow:
    0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
}
.f-tab{
  flex:1;
  max-width:160px;
  border-radius:999px !important;
  padding:8px 14px !important;
  gap:3px !important;
  font-size:11px !important;
  transition:background .2s, color .2s, transform .14s;
}
.f-tab svg{width:20px;height:20px}
.f-tab.active{
  background:rgba(0,113,227,.12) !important;
  color:var(--btn) !important;
}
html[data-theme="dark"] .f-tab.active{
  background:rgba(10,132,255,.18) !important;
}
/* Make room for floating tab bar */
.app-container{
  padding-bottom:calc(78px + env(safe-area-inset-bottom)) !important;
}
/* Toast stays above the compact footer */
.toast{
  bottom:calc(88px + env(safe-area-inset-bottom)) !important;
  max-width:min(90vw, 390px) !important;
}
/* Panels / cards = widget radius (20px) — full pill would look wrong on large blocks */
.tile,
.card,
.setting-card,
.group,
.pw-out,
.calc-disp,
.tm,
.qr-box,
.barcode-box,
.gt-langs,
.gt-box,
.gt-box.target,
.level-axis,
.die,
.inp,
.fld>select,
.fld>textarea{
  border-radius:var(--radius) !important;
}
/* Bars + buttons = full pill (left/right curves meet) */
.btn,
.chip,
.back,
.mini,
.seg-bar,
.seg-btn,
.f-tab,
.calc-grid button,
.sw-pad button,
.tm-pad button,
footer,
.toast{
  border-radius:999px !important;
}
/* Circular only where shape requires it */
.level-bubble,.coin-face,.gt-swap,.gt-actions .gt-ico{border-radius:50% !important}
/* Top bar + multi-tool switch bar never move with content animation */
#screen .topbar,
#body .card > .seg-bar{
  animation:none !important;
  transform:none !important;
}
#body .card > .seg-bar{
  position:relative;
  z-index:2;
}
#body .fx-right,
#body .fx-left,
#body .fx-up{
  will-change:transform,opacity;
}
/* Swipe-friendly: vertical scroll ok, horizontal gesture for tabs */
#body, #body .card, footer, .seg-bar{
  touch-action:pan-y;
}
footer{
  cursor:grab;
  user-select:none;
  -webkit-user-select:none;
}
footer:active{cursor:grabbing}
.seg-bar{cursor:grab}
/* Timer list items */
.tm{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(16px) !important;
  backdrop-filter:blur(16px) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-sm) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset;
}
html[data-theme="dark"] .tm{
  background:var(--glass) !important;
}
/* QR box */
.qr-box{
  background:var(--glass-strong) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-md) !important;
  -webkit-backdrop-filter:blur(16px) !important;
  backdrop-filter:blur(16px) !important;
}
html[data-theme="dark"] .qr-box{
  background:#fff !important; /* QR needs contrast */
  border-color:#333 !important;
}
/* Barcode: flat rectangle, not rounded/oval */
.barcode-box{
  background:#FFFFFF !important;
  border:1px solid var(--line) !important;
  border-radius:8px !important;
  padding:14px 12px 10px !important;
  min-height:0 !important;
  width:100% !important;
  max-width:100% !important;
  display:flex !important;
  align-items:center !important;
  justify-content:center !important;
  overflow:hidden !important;
  box-shadow:none !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
}
html[data-theme="dark"] .barcode-box{
  background:#FFFFFF !important;
  border-color:#333 !important;
}
.barcode-box canvas{
  width:100% !important;
  height:auto !important;
  max-width:100% !important;
  border-radius:0 !important;
  display:block !important;
  image-rendering:pixelated;
  image-rendering:crisp-edges;
}
.barcode-box .bc-empty{
  color:#6E6E73;
  font-size:13px;
  text-align:center;
  padding:28px 8px;
  line-height:1.35;
}
/* Toast glass */
.toast{
  background:var(--glass-strong) !important;
  color:var(--ink) !important;
  -webkit-backdrop-filter:blur(24px) saturate(1.5) !important;
  backdrop-filter:blur(24px) saturate(1.5) !important;
  border:1px solid var(--glass-border) !important;
  box-shadow:var(--glass-shadow) !important;
}

/* ---------- Hybrid Glass polish (Liquid Glass × Samsung One UI) ---------- */
:root{
  --radius:24px;
  --radius-lg:26px;
  --radius-md:22px;
  --radius-sm:16px;
}
/* Samsung-style soft ambient cards with liquid rim light */
.group,.setting-card{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--blur)) saturate(1.65) !important;
  backdrop-filter:blur(var(--blur)) saturate(1.65) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-md) !important;
  box-shadow:var(--glass-shadow) !important;
}
/* Tiles: colored frost + soft outer glow (Samsung widgets) + inset rim (Apple) */
.tile{
  border-radius:var(--radius-lg) !important;
  -webkit-backdrop-filter:blur(28px) saturate(1.65) !important;
  backdrop-filter:blur(28px) saturate(1.65) !important;
  border:1px solid rgba(255,255,255,.45) !important;
  box-shadow:
    0 8px 28px rgba(20,50,100,.07),
    0 2px 6px rgba(0,0,0,.04),
    0 1px 0 rgba(255,255,255,.55) inset !important;
}
html[data-theme="dark"] .tile{
  border:1px solid rgba(255,255,255,.1) !important;
  box-shadow:
    0 10px 32px rgba(0,0,0,.4),
    0 1px 0 rgba(255,255,255,.08) inset !important;
}
/* Floating nav: Samsung capsule + liquid blur */
footer{
  left:50% !important;
  right:auto !important;
  transform:translateX(-50%);
  width:auto !important;
  max-width:min(340px, calc(100% - 24px)) !important;
  max-width:400px !important;
  bottom:calc(10px + env(safe-area-inset-bottom)) !important;
  padding:10px 12px !important;
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(56px) saturate(2) !important;
  backdrop-filter:blur(56px) saturate(2) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:28px !important; /* Samsung-ish soft capsule, not full pill */
  box-shadow:
    0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
}
html[data-theme="dark"] footer{
  border-radius:28px !important;
  box-shadow:
    0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
}
.f-tab{
  border-radius:20px !important;
  padding:10px 16px !important;
}
.f-tab.active{
  background:rgba(0,113,227,.14) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset;
}
html[data-theme="dark"] .f-tab.active{
  background:rgba(10,132,255,.22) !important;
}
/* Inputs / panels: frosted Samsung fields + liquid border */
.inp,.fld>select,.fld>textarea,.pw-out,.calc-disp,.gt-langs,.gt-box,.tm,.qr-box{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(20px) saturate(1.45) !important;
  backdrop-filter:blur(20px) saturate(1.45) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--radius-sm) !important;
  box-shadow:0 1px 0 rgba(255,255,255,.45) inset, 0 4px 16px rgba(15,40,80,.04);
}
html[data-theme="dark"] .inp,
html[data-theme="dark"] .fld>select,
html[data-theme="dark"] .fld>textarea,
html[data-theme="dark"] .pw-out,
html[data-theme="dark"] .calc-disp,
html[data-theme="dark"] .gt-langs,
html[data-theme="dark"] .gt-box,
html[data-theme="dark"] .tm{
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset, 0 6px 20px rgba(0,0,0,.25);
}
/* Segmented control: soft Samsung track */
.seg-bar{
  background:rgba(118,118,128,.14) !important;
  -webkit-backdrop-filter:blur(24px) saturate(1.5) !important;
  backdrop-filter:blur(24px) saturate(1.5) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:18px !important;
  padding:3px !important;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;
}
.seg-btn{border-radius:15px !important;}
.seg-btn[aria-selected="true"]{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(16px) !important;
  backdrop-filter:blur(16px) !important;
  box-shadow:0 2px 10px rgba(20,40,90,.1), 0 0.5px 0 rgba(255,255,255,.55) inset !important;
}
/* Buttons: primary solid, ghosts frosted */
.btn{
  border-radius:16px !important;
  box-shadow:0 4px 14px rgba(0,113,227,.22);
}
.btn.ghost,.mini,.back{
  background:var(--glass) !important;
  -webkit-backdrop-filter:blur(16px) saturate(1.4) !important;
  backdrop-filter:blur(16px) saturate(1.4) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:14px !important;
  box-shadow:0 1px 0 rgba(255,255,255,.45) inset;
}
.btn.ghost{box-shadow:0 1px 0 rgba(255,255,255,.45) inset, 0 2px 8px rgba(15,40,80,.04);}
/* Calc / pads: soft glass keys */
.calc-grid button,.sw-pad button,.tm-pad button{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(18px) saturate(1.4) !important;
  backdrop-filter:blur(18px) saturate(1.4) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:16px !important;
  box-shadow:0 1px 0 rgba(255,255,255,.5) inset, 0 2px 8px rgba(15,40,80,.04);
}
.calc-grid button.op,.sw-pad button.op,.tm-pad button.op{
  box-shadow:0 4px 16px rgba(0,113,227,.28) !important;
}
/* Toast: floating glass chip */
.toast{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(28px) saturate(1.6) !important;
  backdrop-filter:blur(28px) saturate(1.6) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:20px !important;
  box-shadow:0 10px 32px rgba(15,40,80,.12), 0 1px 0 rgba(255,255,255,.5) inset !important;
}
/* Live mic button soft glow */
#lvToggle{
  box-shadow:0 6px 22px rgba(0,113,227,.38), 0 1px 0 rgba(255,255,255,.35) inset !important;
}
/* Keep QR readable */
html[data-theme="dark"] .qr-box{background:#fff !important;border-color:#333 !important;}
/* Consistent large surface radius */
.tile,.group,.setting-card,.gt-langs,.gt-box,.calc-disp,.pw-out{
  border-radius:var(--radius) !important;
}


/* ========== Platform Design System: iOS vs Android / One UI 9 ========== */
:root, html[data-design="ios"]{
  --ds-blur:34px;
  --ds-blur-strong:40px;
  --ds-radius:26px;
  --ds-radius-lg:28px;
  --ds-radius-md:22px;
  --ds-radius-sm:16px;
  --ds-radius-btn:999px;
  --ds-radius-chip:999px;
  --ds-radius-footer:999px;
  --ds-radius-key:18px;
  --ds-gap:12px;
  --ds-pad:14px;
  --ds-sat:1.6;
  --ds-shadow:0 8px 32px rgba(0,0,0,.06), 0 1px 0 rgba(255,255,255,.65) inset, 0 -1px 0 rgba(0,0,0,.04) inset;
  --ds-shadow-tile:0 4px 18px rgba(0,0,0,.05), 0 1px 0 rgba(255,255,255,.5) inset;
  --blur:var(--ds-blur);
  --radius:var(--ds-radius);
  --radius-lg:var(--ds-radius-lg);
  --radius-md:var(--ds-radius-md);
  --radius-sm:var(--ds-radius-sm);
}

/* —— One UI 9 (Android): flatter frosted surfaces, less 3D —— */
html[data-design="android"]{
  /* Samsung One UI primary blue */
  --btn:#0381FE;
  --btn-ink:#FFFFFF;
  --danger:#FF3B30;
  --phone-bg:#F2F2F7;
  --surface:#FFFFFF;
  --field:#F0F0F5;
  --line:#E4E4EA;
  --ink:#010101;
  --muted:#6B6B70;
  /* Softer blur, minimal depth */
  --ds-blur:16px;
  --ds-blur-strong:20px;
  --ds-radius:26px;
  --ds-radius-lg:28px;
  --ds-radius-md:22px;
  --ds-radius-sm:16px;
  --ds-radius-btn:999px;
  --ds-radius-chip:999px;
  --ds-radius-footer:999px;
  --ds-radius-key:18px;
  --ds-gap:12px;
  --ds-pad:14px;
  --ds-sat:1.2;
  /* Flat: almost no elevation, thin rim only */
  --ds-shadow:0 1px 0 rgba(255,255,255,.55) inset;
  --ds-shadow-tile:0 1px 0 rgba(255,255,255,.4) inset;
  --blur:var(--ds-blur);
  --radius:var(--ds-radius);
  --radius-lg:var(--ds-radius-lg);
  --radius-md:var(--ds-radius-md);
  --radius-sm:var(--ds-radius-sm);
  /* More solid, less glassy 3D */
  --glass:rgba(255,255,255,.88);
  --glass-strong:rgba(255,255,255,.95);
  --glass-border:rgba(0,0,0,.06);
  --glass-shadow:none;
  --samsung-glow:rgba(3,129,254,.08);
  --samsung-glow-2:rgba(120,80,255,.05);
}
html[data-design="android"][data-theme="dark"]{
  --btn:#3E91FF;
  --phone-bg:#0D0D0F;
  --surface:#1C1C1E;
  --field:#2C2C2E;
  --line:#3A3A3C;
  --ink:#F5F5F7;
  --muted:#98989D;
  --glass:rgba(44,44,46,.92);
  --glass-strong:rgba(52,52,54,.96);
  --glass-border:rgba(255,255,255,.08);
  --glass-shadow:none;
  --ds-shadow:0 1px 0 rgba(255,255,255,.06) inset;
  --ds-shadow-tile:none;
  --samsung-glow:rgba(62,145,255,.12);
  --samsung-glow-2:rgba(140,90,255,.06);
}

/* One UI background: subtle, not dramatic 3D glow */
html[data-design="android"] .phone-frame{
  background:
    radial-gradient(100% 60% at 10% 0%, var(--samsung-glow), transparent 55%),
    linear-gradient(180deg, #F6F6F8 0%, var(--phone-bg) 45%, #F0F0F4 100%) !important;
}
html[data-theme="dark"][data-design="android"] .phone-frame{
  background:
    radial-gradient(100% 60% at 10% 0%, var(--samsung-glow), transparent 55%),
    linear-gradient(180deg, #0E0E10 0%, var(--phone-bg) 55%, var(--phone-bg) 100%) !important;
}

/* Flat panels */
html[data-design="android"] .group,
html[data-design="android"] .setting-card{
  background:var(--glass-strong) !important;
  -webkit-backdrop-filter:blur(var(--ds-blur)) saturate(var(--ds-sat)) !important;
  backdrop-filter:blur(var(--ds-blur)) saturate(var(--ds-sat)) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:var(--ds-radius) !important;
  box-shadow:none !important;
}
html[data-design="android"] .setting-card{
  padding:14px !important;
  gap:8px !important;
}

html[data-design="android"] .tiles{gap:12px}
html[data-design="android"] .tile{
  border-radius:var(--ds-radius) !important;
  padding:var(--ds-pad) !important;
  -webkit-backdrop-filter:blur(12px) saturate(1.15) !important;
  backdrop-filter:blur(12px) saturate(1.15) !important;
  box-shadow:none !important;
  border:1px solid var(--glass-border) !important;
}
html[data-design="android"] .tile-icon{
  border-radius:14px !important;
  width:36px;height:36px;
}

/* Buttons: flat, no floating shadow */
html[data-design="android"] .btn{
  border-radius:var(--ds-radius-btn) !important;
  min-height:48px !important;
  font-size:16px !important;
  font-weight:600 !important;
  box-shadow:none !important;
}
html[data-design="android"] .btn.ghost{
  box-shadow:none !important;
  border-radius:var(--ds-radius-btn) !important;
}
html[data-design="android"] .btn.danger{box-shadow:none !important}
html[data-design="android"] .chip,
html[data-design="android"] .back,
html[data-design="android"] .mini{
  border-radius:var(--ds-radius-chip) !important;
  box-shadow:none !important;
}
html[data-design="android"] .seg-bar{
  border-radius:var(--ds-radius-chip) !important;
  padding:3px !important;
  box-shadow:none !important;
}
html[data-design="android"] .seg-btn{
  border-radius:13px !important;
  box-shadow:none !important;
}
html[data-design="android"] .f-tab{
  border-radius:999px !important;
}

/* Footer dock Android: compact centered pill, less glass, keep round */
html[data-design="android"] footer{
  border-radius:999px !important;
  background:rgba(255,255,255,.92) !important;
  -webkit-backdrop-filter:blur(12px) saturate(1.2) !important;
  backdrop-filter:blur(12px) saturate(1.2) !important;
  border:1px solid rgba(0,0,0,.08) !important;
  border-top:1px solid rgba(0,0,0,.08) !important;
  box-shadow:0 2px 10px rgba(0,0,0,.08) !important;
  filter:none !important;
  padding:4px !important;
  width:auto !important;
  max-width:min(340px, calc(100% - 24px)) !important;
  left:auto !important;
  right:auto !important;
  transform:none !important;
  bottom:auto !important;
}
html[data-theme="dark"][data-design="android"] footer,
html[data-design="android"][data-theme="dark"] footer{
  background:#1C1C1E !important;
  border:1px solid rgba(255,255,255,.1) !important;
  border-top:1px solid rgba(255,255,255,.1) !important;
  box-shadow:0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
  filter:none !important;
}
html[data-design="android"] .f-tab{
  border-radius:14px !important;
  box-shadow:none !important;
  background:transparent !important;
}
html[data-design="android"] .f-tab.active{
  background:rgba(3,129,254,.12) !important;
  color:var(--btn) !important;
  box-shadow:none !important;
}
html[data-theme="dark"][data-design="android"] .f-tab.active,
html[data-design="android"][data-theme="dark"] .f-tab.active{
  background:rgba(62,145,255,.18) !important;
  box-shadow:none !important;
}

html[data-design="android"] .inp,
html[data-design="android"] .fld>select,
html[data-design="android"] .fld>textarea,
html[data-design="android"] .pw-out,
html[data-design="android"] .calc-disp{
  border-radius:var(--ds-radius-md) !important;
  background:var(--glass) !important;
  border:1px solid var(--glass-border) !important;
  box-shadow:none !important;
}
html[data-design="android"] .calc-grid{gap:6px}
html[data-design="android"] .calc-grid button{
  border-radius:var(--ds-radius-key) !important;
  background:var(--glass-strong) !important;
  border:1px solid var(--glass-border) !important;
  box-shadow:none !important;
  font-weight:600;
}
html[data-design="android"] .calc-grid button.op{
  background:var(--btn) !important;
  color:#fff !important;
  border-color:var(--btn) !important;
  box-shadow:none !important;
}
html[data-design="android"] .sw-pad button,
html[data-design="android"] .tm-pad button{
  border-radius:var(--ds-radius-key) !important;
  box-shadow:none !important;
}
html[data-design="android"] .tm,
html[data-design="android"] .qr-box,
html[data-design="android"] .gt-langs,
html[data-design="android"] .gt-box{
  border-radius:var(--ds-radius-md) !important;
  box-shadow:none !important;
}
html[data-design="android"] .toast{
  border-radius:999px !important;
  background:var(--glass-strong) !important;
  border:1px solid var(--glass-border);
  box-shadow:none !important;
}
html[data-design="android"] .home-brand h1,
html[data-design="android"] #home h1{
  letter-spacing:-.02em;
}


/* ===== Shared radii: identical on iOS + One UI ===== */
html[data-design="ios"],
html[data-design="android"]{
  --ds-radius:26px;
  --ds-radius-lg:28px;
  --ds-radius-md:22px;
  --ds-radius-sm:16px;
  --ds-radius-btn:999px;
  --ds-radius-chip:999px;
  --ds-radius-footer:999px;
  --ds-radius-key:18px;
  --radius:26px;
  --radius-lg:28px;
  --radius-md:22px;
  --radius-sm:16px;
}
html[data-design="ios"] .btn,
html[data-design="ios"] .btn.ghost,
html[data-design="ios"] .chip,
html[data-design="ios"] .back,
html[data-design="ios"] .mini,
html[data-design="ios"] .seg-bar,
html[data-design="ios"] .seg-btn,
html[data-design="ios"] .f-tab,
html[data-design="ios"] footer,
html[data-design="ios"] .toast,
html[data-design="android"] .btn,
html[data-design="android"] .btn.ghost,
html[data-design="android"] .chip,
html[data-design="android"] .back,
html[data-design="android"] .mini,
html[data-design="android"] .seg-bar,
html[data-design="android"] .seg-btn,
html[data-design="android"] .f-tab,
html[data-design="android"] footer,
html[data-design="android"] .toast,
html[data-design="ios"] .calc-grid button,
html[data-design="ios"] .sw-pad button,
html[data-design="ios"] .tm-pad button,
html[data-design="android"] .calc-grid button,
html[data-design="android"] .sw-pad button,
html[data-design="android"] .tm-pad button,
html[data-design="ios"] #uiLangSelect,
html[data-design="android"] #uiLangSelect,
html[data-design="ios"] .setting-card select,
html[data-design="android"] .setting-card select{
  border-radius:999px !important;
}
html[data-design="ios"] .tile,
html[data-design="android"] .tile,
html[data-design="ios"] .setting-card,
html[data-design="android"] .setting-card,
html[data-design="ios"] .group,
html[data-design="android"] .group,
html[data-design="ios"] .pw-out,
html[data-design="android"] .pw-out,
html[data-design="ios"] .calc-disp,
html[data-design="android"] .calc-disp,
html[data-design="ios"] .tm,
html[data-design="android"] .tm,
html[data-design="ios"] .qr-box,
html[data-design="android"] .qr-box,
html[data-design="ios"] .gt-langs,
html[data-design="android"] .gt-langs,
html[data-design="ios"] .gt-box,
html[data-design="android"] .gt-box,
html[data-design="ios"] .inp,
html[data-design="android"] .inp,
html[data-design="ios"] .fld>select,
html[data-design="android"] .fld>select,
html[data-design="ios"] .fld>textarea,
html[data-design="android"] .fld>textarea{
  border-radius:26px !important;
}
html[data-design="ios"] .tile-icon,
html[data-design="android"] .tile-icon{
  border-radius:14px !important;
}

/* Design status chip in settings */
.design-status{font-size:12.5px;color:var(--muted);line-height:1.4;margin-bottom:8px}
.design-status b{color:var(--ink);font-weight:600}


/* ===== FINAL One UI footer + bars: full pill (L/R curves meet), flat ===== */
html[data-design="android"] footer,
html[data-design="android"][data-theme="dark"] footer,
html[data-theme="dark"][data-design="android"] footer{
  box-shadow:none !important;
  -webkit-box-shadow:0 2px 12px rgba(0,0,0,.08), 0 1px 0 rgba(255,255,255,.4) inset;
  filter:none !important;
  -webkit-backdrop-filter:blur(20px) saturate(1.25) !important;
  backdrop-filter:blur(20px) saturate(1.25) !important;
  background:var(--glass-strong) !important;
  border:1px solid var(--glass-border) !important;
  border-radius:999px !important;
}
html[data-design="android"][data-theme="dark"] footer,
html[data-theme="dark"][data-design="android"] footer{
  background:var(--glass-strong) !important;
  border-color:var(--glass-border) !important;
}
html[data-design="android"] .f-tab,
html[data-design="android"] .f-tab.active{
  box-shadow:none !important;
  border-radius:999px !important;
}
/* Full pill controls */
html[data-design="android"] .btn,
html[data-design="android"] .btn.ghost,
html[data-design="android"] .chip,
html[data-design="android"] .back,
html[data-design="android"] .mini,
html[data-design="android"] .seg-bar,
html[data-design="android"] .seg-btn,
html[data-design="android"] .toast{
  border-radius:999px !important;
}
/* Language select + inputs in settings: full pill */
html[data-design="android"] #uiLangSelect,
html[data-design="android"] .setting-card select,
html[data-design="android"] .setting-card .inp,
html[data-design="ios"] #uiLangSelect,
html[data-design="ios"] .setting-card select{
  border-radius:999px !important;
}
/* Segmented bars + chips already full pill; keep cards moderate */
html[data-design="android"] .calc-grid button,
html[data-design="android"] .sw-pad button,
html[data-design="android"] .tm-pad button{
  border-radius:999px !important;
}



/* When a tool is open: no footer, reclaim bottom space */
.app-container.tool-open{
  padding-bottom:max(12px, env(safe-area-inset-bottom)) !important;
}
footer[hidden], footer.tool-hidden{display:none !important;}


#orientGuard{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;flex-direction:column;gap:20px;padding:28px 24px;text-align:center;color:#fff;font-family:"Schibsted Grotesk",system-ui,-apple-system,sans-serif;background:rgba(0,0,0,.58);-webkit-backdrop-filter:blur(64px) saturate(1.25);backdrop-filter:blur(64px) saturate(1.25)}html.og-on #orientGuard{display:flex}html.og-on .phone-frame{filter:blur(36px);pointer-events:none;user-select:none;-webkit-user-select:none}#orientGuard .og-icon{width:140px;height:140px;display:grid;place-items:center;margin:4px 0 2px}#orientGuard .og-icon svg{width:120px;height:120px;overflow:visible;color:#fff}#orientGuard .og-icon svg *{fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}#orientGuard .og-icon svg .og-fill{fill:currentColor;stroke:none}#orientGuard .og-device{transform-box:fill-box;transform-origin:center center;animation:ogRot 2.6s cubic-bezier(.4,.05,.2,1) infinite}#orientGuard b{font-size:21px;font-weight:700;letter-spacing:-.02em}#orientGuard p{font-size:14px;opacity:.88;max-width:300px;line-height:1.45;margin:0}#orientGuard .og-device-name{display:inline-block;margin-top:2px;font-size:12.5px;font-weight:600;opacity:.7;letter-spacing:.02em}@keyframes ogRot{0%,14%{transform:rotate(-90deg)}58%,100%{transform:rotate(0deg)}}

/* ---------- Footer: compact pill (hug buttons, readable size) ---------- */
:root{
  --edge:12px;
  --footer-h:58px;
}
.app-container{
  padding-top:max(var(--edge), env(safe-area-inset-top)) !important;
  padding-left:max(var(--edge), env(safe-area-inset-left)) !important;
  padding-right:max(var(--edge), env(safe-area-inset-right)) !important;
  padding-bottom:calc(var(--footer-h) + var(--edge) + var(--edge) + env(safe-area-inset-bottom)) !important;
}
footer{
  left:50% !important;
  right:auto !important;
  transform:translateX(-50%) !important;
  width:auto !important;
  max-width:min(340px, calc(100% - 2 * var(--edge))) !important;
  min-width:0 !important;
  bottom:calc(var(--edge) + env(safe-area-inset-bottom)) !important;
  height:var(--footer-h) !important;
  min-height:var(--footer-h) !important;
  max-height:var(--footer-h) !important;
  padding:4px !important;
  gap:4px !important;
  box-sizing:border-box !important;
  flex-shrink:0 !important;
  overflow:hidden !important;
  align-items:stretch !important;
  justify-content:center !important;
  display:inline-flex !important;
}
.f-tab{
  padding:8px 22px !important;
  min-height:0 !important;
  height:auto !important;
  flex:0 0 auto !important;
  max-width:none !important;
  width:auto !important;
  justify-content:center !important;
  align-items:center !important;
  gap:3px !important;
  box-sizing:border-box !important;
  font-size:12px !important;
  font-weight:600 !important;
}
.f-tab svg{width:20px !important;height:20px !important;flex-shrink:0}
.toast{
  bottom:calc(var(--footer-h) + var(--edge) + var(--edge) + 8px + env(safe-area-inset-bottom)) !important;
  max-width:calc(100% - 2 * var(--edge)) !important;
}
html[data-design="android"] footer,
html[data-design="ios"] footer{
  width:auto !important;
  max-width:min(340px, calc(100% - 2 * var(--edge))) !important;
  bottom:calc(var(--edge) + env(safe-area-inset-bottom)) !important;
  height:var(--footer-h) !important;
  padding:4px !important;
  display:inline-flex !important;
}
html[data-design="android"] .f-tab,
html[data-design="ios"] .f-tab{
  flex:0 0 auto !important;
  max-width:none !important;
  padding:8px 22px !important;
  font-size:12px !important;
}


/* No black strip under floating footer — same bg as app, no pure black band */
html, body, .phone-frame{
  background-color: var(--phone-bg) !important;
}
html[data-theme="dark"] body,
html[data-theme="dark"] .phone-frame{
  background-color: var(--phone-bg) !important;
}
/* kill any residual full-width footer track under the compact pill */
footer{
  background-clip: padding-box !important;
}
footer::before,
footer::after{
  display:none !important;
  content:none !important;
  background:transparent !important;
}


/* Footer final: no black band under bar */
footer{
  right:auto !important;
  left:50% !important;
  transform:translateX(-50%) !important;
  bottom:max(6px, env(safe-area-inset-bottom)) !important;
  box-shadow:0 2px 12px rgba(0,0,0,.1), 0 1px 0 rgba(255,255,255,.45) inset !important;
  background:rgba(255,255,255,.72) !important;
  -webkit-backdrop-filter:blur(28px) saturate(1.6) !important;
  backdrop-filter:blur(28px) saturate(1.6) !important;
  border:1px solid rgba(255,255,255,.45) !important;
}
html[data-theme="dark"] footer,
html[data-theme="dark"][data-design="android"] footer,
html[data-design="android"][data-theme="dark"] footer,
html[data-theme="dark"][data-design="ios"] footer,
html[data-design="ios"][data-theme="dark"] footer{
  background:rgba(28,28,30,.78) !important;
  border:1px solid rgba(255,255,255,.12) !important;
  box-shadow:0 2px 12px rgba(0,0,0,.35), 0 1px 0 rgba(255,255,255,.08) inset !important;
}
html, body, .phone-frame{
  background:var(--phone-bg) !important;
  background-color:var(--phone-bg) !important;
}


/* Transparent full-bleed dock — only the pill is opaque */
.footer-dock{
  position:absolute !important;
  left:0 !important;
  right:0 !important;
  bottom:0 !important;
  top:auto !important;
  width:100% !important;
  max-width:none !important;
  height:auto !important;
  min-height:0 !important;
  max-height:none !important;
  padding:8px 12px calc(8px + env(safe-area-inset-bottom)) !important;
  margin:0 !important;
  background:transparent !important;
  background-color:transparent !important;
  border:0 !important;
  box-shadow:none !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
  display:flex !important;
  justify-content:center !important;
  align-items:center !important;
  pointer-events:none !important;
  z-index:50 !important;
  transform:none !important;
  overflow:visible !important;
}
.footer-dock footer{
  position:relative !important;
  left:auto !important;
  right:auto !important;
  bottom:auto !important;
  top:auto !important;
  transform:none !important;
  width:auto !important;
  max-width:min(340px, 100%) !important;
  height:var(--footer-h, 58px) !important;
  min-height:var(--footer-h, 58px) !important;
  max-height:var(--footer-h, 58px) !important;
  pointer-events:auto !important;
  display:inline-flex !important;
  margin:0 !important;
}
.footer-dock[hidden],
.footer-dock.tool-hidden,
footer[hidden],
footer.tool-hidden{
  display:none !important;
}


/* Force hide footer when tool open (beats display:flex !important) */
.footer-dock[hidden],
.footer-dock.tool-hidden,
html .footer-dock[hidden],
html .footer-dock.tool-hidden{
  display:none !important;
  visibility:hidden !important;
  pointer-events:none !important;
  opacity:0 !important;
}
footer[hidden],
footer.tool-hidden,
html footer[hidden],
html footer.tool-hidden{
  display:none !important;
  visibility:hidden !important;
}

/* Android: footer like other One UI bars — solid, no glass */
html[data-design="android"] .footer-dock footer,
html[data-design="android"] footer{
  background:#FFFFFF !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
  border:1px solid rgba(0,0,0,.08) !important;
  box-shadow:none !important;
  filter:none !important;
  border-radius:22px !important;
}
html[data-theme="dark"][data-design="android"] .footer-dock footer,
html[data-design="android"][data-theme="dark"] .footer-dock footer,
html[data-theme="dark"][data-design="android"] footer,
html[data-design="android"][data-theme="dark"] footer{
  background:#1C1C1E !important;
  border:1px solid rgba(255,255,255,.1) !important;
  box-shadow:none !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
}
html[data-design="android"] .f-tab{
  border-radius:14px !important;
  background:transparent !important;
  box-shadow:none !important;
}
html[data-design="android"] .f-tab.active{
  background:rgba(3,129,254,.12) !important;
  box-shadow:none !important;
}
html[data-theme="dark"][data-design="android"] .f-tab.active,
html[data-design="android"][data-theme="dark"] .f-tab.active{
  background:rgba(62,145,255,.18) !important;
  box-shadow:none !important;
}

/* iOS keeps liquid glass (already set earlier) */


/* ===== Final polish: footer center + radius, Android flat bars ===== */

/* Footer pill: always centered & rounded */
.footer-dock{
  display:flex !important;
  justify-content:center !important;
  align-items:center !important;
}
.footer-dock[hidden],
.footer-dock.tool-hidden{
  display:none !important;
}
.footer-dock footer,
html .footer-dock footer{
  margin-left:auto !important;
  margin-right:auto !important;
  border-radius:999px !important;
  overflow:hidden !important;
}
.footer-dock .f-tab{
  border-radius:999px !important;
}

/* Android footer: centered pill, keep full round, less liquid glass */
html[data-design="android"] .footer-dock footer,
html[data-design="android"] footer{
  width:auto !important;
  max-width:min(340px, calc(100% - 24px)) !important;
  margin-left:auto !important;
  margin-right:auto !important;
  left:auto !important;
  right:auto !important;
  transform:none !important;
  background:rgba(255,255,255,.92) !important;
  -webkit-backdrop-filter:blur(12px) saturate(1.15) !important;
  backdrop-filter:blur(12px) saturate(1.15) !important;
  border:1px solid rgba(0,0,0,.1) !important;
  box-shadow:0 2px 10px rgba(0,0,0,.08) !important;
  filter:none !important;
  border-radius:999px !important;
}
html[data-theme="dark"][data-design="android"] .footer-dock footer,
html[data-design="android"][data-theme="dark"] .footer-dock footer,
html[data-theme="dark"][data-design="android"] footer,
html[data-design="android"][data-theme="dark"] footer{
  background:rgba(44,44,46,.92) !important;
  border:1px solid rgba(255,255,255,.12) !important;
  box-shadow:0 2px 10px rgba(0,0,0,.3) !important;
  -webkit-backdrop-filter:blur(12px) saturate(1.15) !important;
  backdrop-filter:blur(12px) saturate(1.15) !important;
  border-radius:999px !important;
  width:auto !important;
}
html[data-design="android"] .f-tab{
  border-radius:999px !important;
}

/* Android tool switch: less liquid glass, keep rounded */
html[data-design="android"] .seg-bar{
  background:rgba(232,232,237,.95) !important;
  -webkit-backdrop-filter:blur(10px) saturate(1.1) !important;
  backdrop-filter:blur(10px) saturate(1.1) !important;
  border:1px solid rgba(0,0,0,.06) !important;
  box-shadow:none !important;
  border-radius:14px !important;
  padding:3px !important;
}
html[data-theme="dark"][data-design="android"] .seg-bar,
html[data-design="android"][data-theme="dark"] .seg-bar{
  background:rgba(44,44,46,.95) !important;
  border:1px solid rgba(255,255,255,.1) !important;
  box-shadow:none !important;
  -webkit-backdrop-filter:blur(10px) saturate(1.1) !important;
  backdrop-filter:blur(10px) saturate(1.1) !important;
  border-radius:14px !important;
}
html[data-design="android"] .seg-btn{
  background:transparent !important;
  box-shadow:none !important;
  border-radius:11px !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
}
html[data-design="android"] .seg-btn[aria-selected="true"]{
  background:#FFFFFF !important;
  color:var(--ink) !important;
  box-shadow:0 1px 3px rgba(0,0,0,.08) !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
}
html[data-theme="dark"][data-design="android"] .seg-btn[aria-selected="true"],
html[data-design="android"][data-theme="dark"] .seg-btn[aria-selected="true"]{
  background:#3A3A3C !important;
  color:#fff !important;
  box-shadow:none !important;
}


/* Android seg buttons: rounded (not square) */
html[data-design="android"] .seg-bar{
  border-radius:16px !important;
  padding:3px !important;
}
html[data-design="android"] .seg-btn{
  border-radius:13px !important;
}
html[data-design="android"] .seg-btn[aria-selected="true"]{
  border-radius:13px !important;
}


/* ===== Android design language (One UI consistent) ===== */
html[data-design="android"]{
  --a-r-sm: 12px;
  --a-r-md: 16px;
  --a-r-lg: 20px;
  --a-r-pill: 999px;
}
/* Tool switch bars + buttons: fully rounded */
html[data-design="android"] .seg-bar{
  border-radius: var(--a-r-pill) !important;
  padding: 3px !important;
  gap: 2px !important;
}
html[data-design="android"] .seg-btn,
html[data-design="android"] .seg-btn[aria-selected="true"]{
  border-radius: var(--a-r-pill) !important;
}
/* Footer tabs pill */
html[data-design="android"] .footer-dock footer,
html[data-design="android"] footer{
  border-radius: var(--a-r-pill) !important;
  width: auto !important;
  max-width: min(340px, calc(100% - 24px)) !important;
  margin-left: auto !important;
  margin-right: auto !important;
}
html[data-design="android"] .f-tab{
  border-radius: var(--a-r-pill) !important;
}
/* Shared controls */
html[data-design="android"] .btn,
html[data-design="android"] .btn.ghost,
html[data-design="android"] .btn.danger,
html[data-design="android"] .chip,
html[data-design="android"] .back,
html[data-design="android"] .mini,
html[data-design="android"] .toast{
  border-radius: var(--a-r-pill) !important;
}
html[data-design="android"] .inp,
html[data-design="android"] .fld>select,
html[data-design="android"] .fld>textarea,
html[data-design="android"] .pw-out,
html[data-design="android"] .calc-disp,
html[data-design="android"] .tm,
html[data-design="android"] .qr-box,
html[data-design="android"] .gt-langs,
html[data-design="android"] .gt-box{
  border-radius: var(--a-r-md) !important;
}
html[data-design="android"] .tile,
html[data-design="android"] .card,
html[data-design="android"] .setting-card,
html[data-design="android"] .group{
  border-radius: var(--a-r-lg) !important;
}
html[data-design="android"] .calc-grid button,
html[data-design="android"] .sw-pad button,
html[data-design="android"] .tm-pad button{
  border-radius: var(--a-r-md) !important;
}
/* Less liquid glass, keep soft fill */
html[data-design="android"] .seg-bar,
html[data-design="android"] .btn.ghost,
html[data-design="android"] .chip,
html[data-design="android"] .inp,
html[data-design="android"] .fld>select,
html[data-design="android"] .fld>textarea{
  -webkit-backdrop-filter: blur(10px) saturate(1.1) !important;
  backdrop-filter: blur(10px) saturate(1.1) !important;
}


/* ===== Apple look (global) + mild footer glass + round calc keys ===== */

/* Calculator keys: round like iOS */
.calc-grid button,
html[data-design="ios"] .calc-grid button,
html[data-design="android"] .calc-grid button{
  border-radius: 999px !important;
  min-height: 44px !important;
  aspect-ratio: 1 / 1;
}
.calc-grid{
  gap: 8px !important;
}
html[data-design="android"] .calc-grid button{
  border-radius: 999px !important;
}

/* Soften liquid glass app-wide → clean Apple surface */
.tile, .card, .setting-card, .group, .inp, .fld>select, .fld>textarea,
.pw-out, .calc-disp, .tm, .qr-box, .gt-langs, .gt-box, .seg-bar,
.btn.ghost, .chip, .back, .mini{
  -webkit-backdrop-filter: blur(14px) saturate(1.25) !important;
  backdrop-filter: blur(14px) saturate(1.25) !important;
}
.calc-grid button{
  -webkit-backdrop-filter: blur(8px) saturate(1.1) !important;
  backdrop-filter: blur(8px) saturate(1.1) !important;
  border-radius: 999px !important;
}

/* Footer: same language as tool seg-bars (no white top highlight) */
.footer-dock footer,
footer{
  background: var(--field) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.25) !important;
  backdrop-filter: blur(14px) saturate(1.25) !important;
  border: 1px solid var(--line) !important;
  border-top: 1px solid var(--line) !important;
  border-radius: 999px !important;
  box-shadow: none !important;
  filter: none !important;
}
html[data-theme="dark"] .footer-dock footer,
html[data-theme="dark"] footer{
  background: var(--field) !important;
  border: 1px solid var(--line) !important;
  border-top: 1px solid var(--line) !important;
  box-shadow: none !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.25) !important;
  backdrop-filter: blur(14px) saturate(1.25) !important;
  border-radius: 999px !important;
}
/* Active tab like seg-btn selected — no glass rim */
.footer-dock .f-tab.active,
footer .f-tab.active{
  background: var(--surface) !important;
  box-shadow: 0 1px 3px rgba(0,0,0,.08) !important;
  border: none !important;
}
html[data-theme="dark"] .footer-dock .f-tab.active,
html[data-theme="dark"] footer .f-tab.active{
  background: #3A3A3C !important;
  box-shadow: none !important;
}


/* Keep footer centered compact pill */
.footer-dock footer,
footer{
  width: auto !important;
  max-width: min(340px, calc(100% - 24px)) !important;
  margin-left: auto !important;
  margin-right: auto !important;
}


/* Single design: hide iOS/Android design switch UI if present */
[data-design-switch],
#designTestRow,
#designModeRow,
.design-test,
#designStatus,
#btnDesignIos,
#btnDesignAndroid{
  display:none !important;
}


/* Kill white top stroke on footer */
.footer-dock footer,
footer,
html[data-theme="dark"] footer,
html[data-design="ios"] footer,
html[data-design="android"] footer{
  box-shadow: none !important;
  -webkit-box-shadow: none !important;
  filter: none !important;
}
.footer-dock footer::before,
.footer-dock footer::after,
footer::before,
footer::after{
  display: none !important;
  content: none !important;
  box-shadow: none !important;
  background: transparent !important;
}


.f-tab.f-mic.listening{
  color: var(--btn) !important;
  background: rgba(0,113,227,.14) !important;
}
.f-tab.f-mic.listening svg{ stroke: var(--btn) !important; }
html[data-theme="dark"] .f-tab.f-mic.listening{
  background: rgba(10,132,255,.22) !important;
}


#paywall:not([hidden]){display:flex !important}

#welcomeTrial:not([hidden]){display:flex !important}
#welcomeTrial.show{display:flex !important}



/* Trial / subscription paywall */
#paywall{
  position:fixed; inset:0; z-index:10000;
  display:none; align-items:center; justify-content:center;
  padding:16px; background:rgba(0,0,0,.45);
  -webkit-backdrop-filter:blur(16px); backdrop-filter:blur(16px);
}
@media (max-width:599px){
  #paywall{ align-items:flex-end; padding:0; }
}
#paywall.show{ display:flex !important; }
#paywall .pw-card{
  width:min(360px,100%);
  background:var(--surface);
  color:var(--ink);
  border:1px solid var(--line);
  border-radius:20px;
  padding:22px 20px 18px;
  box-shadow:0 16px 48px rgba(0,0,0,.25);
  text-align:center;
}
#paywall .pw-card h3{ margin:0 0 8px; font-size:20px; letter-spacing:-.02em; }
#paywall .pw-card p{ margin:0 0 14px; font-size:13.5px; color:var(--muted); line-height:1.45; }
#paywall .pw-card .btn{ width:100%; margin-top:8px; }
#paywall .pw-card .btn.ghost{ margin-top:6px; }
#paywall .pw-badge{
  display:inline-block; font-size:11px; font-weight:700;
  padding:4px 10px; border-radius:999px; margin-bottom:10px;
  background:rgba(0,113,227,.12); color:var(--btn);
}


/* Welcome / paywall modals */
.gate-modal{
  position:fixed; inset:0; z-index:2147483000;
  display:none; align-items:center; justify-content:center;
  padding:16px;
  background:rgba(15,15,18,.62);
  -webkit-backdrop-filter:blur(18px) saturate(1.2);
  backdrop-filter:blur(18px) saturate(1.2);
  pointer-events:auto;
  isolation:isolate;
}
@media (max-width:599px){
  .gate-modal{ align-items:flex-end; padding:0; }
}
.gate-modal .sub-sheet,.gate-modal .gate-card{
  pointer-events:auto;
  max-height:min(92vh,720px);
  overflow:auto;
  -webkit-overflow-scrolling:touch;
}
.gate-modal:not([hidden]),
.gate-modal.show{ display:flex !important; }
.gate-card{
  width:min(380px, 100%);
  background:var(--surface);
  color:var(--ink);
  border:1px solid var(--line);
  border-radius:22px;
  padding:26px 22px 20px;
  box-shadow:0 20px 50px rgba(0,0,0,.28);
  text-align:center;
  animation:gateIn .32s ease both;
}
@keyframes gateIn{
  from{ opacity:0; transform:translateY(12px) scale(.97); }
  to{ opacity:1; transform:none; }
}
.gate-icon{ font-size:32px; line-height:1; margin-bottom:8px; }
.gate-badge{
  display:inline-block; font-size:11px; font-weight:700; letter-spacing:.02em;
  padding:4px 10px; border-radius:999px; margin-bottom:10px;
  background:rgba(0,113,227,.12); color:var(--btn);
}
.gate-badge-end{ background:rgba(255,59,48,.12); color:var(--danger); }
.gate-title{
  margin:0 0 8px; font-size:21px; font-weight:800; letter-spacing:-.03em; line-height:1.2;
}
.gate-text{
  margin:0 0 14px; font-size:14px; color:var(--muted); line-height:1.5;
}
.gate-list{
  margin:0 0 16px; padding:0; list-style:none; text-align:left;
  font-size:13px; color:var(--ink); line-height:1.45;
}
.gate-list li{
  position:relative; padding:6px 0 6px 22px;
  border-top:1px solid var(--line);
}
.gate-list li:last-child{ border-bottom:1px solid var(--line); }
.gate-list li::before{
  content:"✓"; position:absolute; left:0; color:var(--btn); font-weight:700;
}
.gate-primary{
  width:100%; min-height:48px; font-size:15px; font-weight:700;
  border-radius:14px !important;
}
.gate-card .btn.ghost{
  width:100%; margin-top:8px; min-height:42px; border-radius:12px !important;
}
.gate-foot{
  margin:12px 0 0; font-size:11.5px; color:var(--muted); line-height:1.4;
}


/* Settings / home scroll fix */
#settings,
#home,
#legal{
  overflow-y:auto !important;
  overflow-x:hidden !important;
  -webkit-overflow-scrolling:touch;
  overscroll-behavior:contain;
}
#settings > .content,
#home,
#legal > .content{
  overflow-y:auto !important;
  overflow-x:hidden !important;
  -webkit-overflow-scrolling:touch;
  flex:1 1 auto !important;
  min-height:0 !important;
  max-height:100% !important;
}
.app-container > #settings,
.app-container > #home,
.app-container > #legal{
  min-height:0 !important;
}


#settings .content{
  gap: 12px !important;
  display: flex !important;
  flex-direction: column !important;
  padding-bottom: 24px !important;
}
#settings .setting-card{
  margin: 0 !important;
  flex-shrink: 0 !important;
}
#settings h2{
  margin-bottom: 4px !important;
  flex-shrink: 0 !important;
}


/* Calculator keys: fully round; if wider than tall → elongated pill */
.calc-grid button,
html[data-design="ios"] .calc-grid button,
html[data-design="android"] .calc-grid button{
  border-radius: 999px !important;
  aspect-ratio: auto !important;
  min-height: 44px !important;
  width: 100% !important;
  height: 100% !important;
}
.calc-grid{
  gap: 8px !important;
}


.gate-card-plans{ text-align:left; }
.gate-card-plans .gate-title,
.gate-card-plans .gate-text,
.gate-card-plans .gate-badge{ text-align:center; display:block; margin-left:auto; margin-right:auto; }
.plan-list{ display:flex; flex-direction:column; gap:8px; margin:14px 0 10px; }
.plan-btn{
  position:relative; display:flex; flex-direction:column; align-items:flex-start; gap:2px;
  width:100%; text-align:left; padding:12px 14px; border-radius:14px;
  border:1.5px solid var(--line); background:var(--field); color:var(--ink);
  font-family:inherit; cursor:pointer; transition:border-color .15s, background .15s;
}
.plan-btn:hover{ border-color:var(--btn); }
.plan-btn[aria-pressed="true"]{
  border-color:var(--btn); background:rgba(0,113,227,.08);
  box-shadow:0 0 0 1px var(--btn);
}
.plan-btn-rec{ border-color:rgba(0,113,227,.35); }
.plan-rec{
  position:absolute; top:8px; right:10px; font-size:10px; font-weight:700;
  padding:2px 7px; border-radius:999px; background:var(--btn); color:#fff;
}
.plan-name{ font-size:13px; font-weight:700; }
.plan-price{ font-size:18px; font-weight:800; letter-spacing:-.02em; }
.plan-price small{ font-size:12px; font-weight:600; color:var(--muted); }
#btnPayContinue:disabled{ opacity:.45; pointer-events:none; }


.plan-list-ro .plan-btn{ cursor:default; pointer-events:none; }
#trialCountdown{
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 13px;
  color: var(--btn);
  margin-top: 6px;
}


/* Professional plan cards */
.plan-list{ gap:10px !important; }
.plan-btn{
  padding:14px 16px !important;
  border-radius:16px !important;
  background:var(--surface) !important;
  border:1px solid var(--line) !important;
  box-shadow:0 1px 2px rgba(0,0,0,.04);
}
.plan-btn-rec{
  border-color:rgba(0,113,227,.45) !important;
  background:linear-gradient(180deg, rgba(0,113,227,.08), var(--surface)) !important;
}
.plan-rec{
  top:10px !important; right:12px !important;
  font-size:10px !important; letter-spacing:.04em; text-transform:uppercase;
}
.plan-name{ font-size:12px !important; font-weight:600 !important; color:var(--muted) !important; text-transform:uppercase; letter-spacing:.03em; }
.plan-price{ font-size:22px !important; font-weight:800 !important; margin-top:2px; color:var(--ink) !important; }
.plan-price small{ font-size:13px !important; font-weight:600 !important; }
.plan-btn[aria-pressed="true"]{
  border-color:var(--btn) !important;
  box-shadow:0 0 0 2px rgba(0,113,227,.25) !important;
}
#subCard{
  gap:6px !important;
}
#subCard .btn{
  margin-top:10px !important;
  border-radius:14px !important;
  min-height:46px !important;
  font-weight:700 !important;
}
#btnCancelBack{
  margin-top:8px !important;
  width:100% !important;
  min-height:44px !important;
  border-radius:12px !important;
}
#btnCancelOpen{
  width:100% !important;
  min-height:46px !important;
  border-radius:14px !important;
  font-weight:700 !important;
}
.gate-card-plans .gate-title{ font-size:20px !important; margin-bottom:6px !important; }
.gate-card-plans .gate-text{ margin-bottom:4px !important; }


.gate-close{
  position:absolute; top:12px; right:12px; width:36px; height:36px;
  border:0; border-radius:50%; background:var(--field); color:var(--ink);
  font-size:18px; line-height:1; cursor:pointer; z-index:2;
  display:grid; place-items:center;
}
.gate-close:active{ opacity:.7; }



.price-card h3{ font-size:13px !important; margin:2px 0 4px !important; }
.price-card .price-desc{ font-size:10px !important; margin:0 0 8px !important; line-height:1.3 !important; }
.price-card .price-amount{ font-size:18px !important; margin:0 0 2px !important; }
.price-card .price-amount small{ font-size:10px !important; }
.price-cta, .price-card .price-cta-btn{
  min-height:34px !important; line-height:34px !important;
  font-size:11px !important; margin:8px 0 10px !important;
  padding:0 6px !important; border-radius:999px !important;
}
.price-feats{ gap:4px !important; }
.price-feats li{
  font-size:9.5px !important; padding:5px 6px !important;
  border-radius:8px !important; text-align:left !important;
  gap:4px !important;
}
.price-card-badge{
  font-size:9px !important; padding:3px 8px !important; top:-10px !important;
}
.sub-sheet{ max-width:100% !important; }
@media (min-width:520px){
  .sub-sheet{ max-width:560px !important; }
  .price-stack{ gap:10px; }
  .price-card{ padding:16px 12px 12px; }
  .price-card h3{ font-size:15px !important; }
  .price-card .price-amount{ font-size:22px !important; }
  .price-feats li{ font-size:11px !important; }
}


/* Single full-width plan card (same structure as multi-plan, stretched) */
.price-stack.single-plan{
  display:flex !important;
  flex-direction:column !important;
  width:100% !important;
  gap:0 !important;
}
.price-stack.single-plan .price-card{
  flex:none !important;
  width:100% !important;
  max-width:100% !important;
  text-align:center !important;
  padding:20px 18px 16px !important;
  box-sizing:border-box;
}
.price-stack.single-plan .price-card h3{
  font-size:17px !important;
  font-weight:700 !important;
  margin:0 0 8px !important;
  text-align:center !important;
}
.price-stack.single-plan .price-amount{
  font-size:36px !important;
  font-weight:800 !important;
  letter-spacing:-.03em !important;
  color:var(--btn) !important;
  margin:4px 0 2px !important;
  text-align:center !important;
}
.price-stack.single-plan .price-amount small{
  display:block !important;
  font-size:13px !important;
  font-weight:600 !important;
  color:var(--muted) !important;
  letter-spacing:0 !important;
  margin-top:4px !important;
}
.price-stack.single-plan .price-feats{
  display:flex !important;
  flex-direction:column !important;
  gap:0 !important;
  margin-top:12px !important;
  text-align:left !important;
  width:100% !important;
}
.price-stack.single-plan .price-feats li{
  font-size:14px !important;
  padding:10px 8px 10px 8px !important;
  text-align:left !important;
  border-radius:0 !important;
  border-bottom:1px solid var(--line) !important;
  background:transparent !important;
}
.price-stack.single-plan .price-feats li:last-child{ border-bottom:0 !important; }
.price-stack.single-plan .price-cta-btn{
  display:none !important; /* main CTA is the big button below */
}
.price-stack.single-plan .price-card-badge{
  position:static !important;
  display:inline-block !important;
  margin:0 auto 10px !important;
  top:auto !important;
}

/* ========== Subscription design system (Proton-style) ========== */
.gate-modal{
  position:fixed; inset:0; z-index:10050;
  display:none; align-items:center; justify-content:center;
  padding:16px; background:rgba(0,0,0,.5);
  -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px);
}
@media (max-width:599px){
  .gate-modal{ align-items:flex-end; padding:0; }
}
.gate-modal:not([hidden]), .gate-modal.show{ display:flex !important; }
/* Always bottom sheet on phone / narrow; keep bottom even on wider mobile browsers */
.gate-modal{
  align-items:center;
  padding:16px;
}
@media (max-width:599px){
  .gate-modal{
    align-items:flex-end !important;
    padding:0 !important;
  }
}
.sub-sheet{
  width:100%; max-width:440px;
  max-height:min(94dvh, 800px);
  overflow-y:auto; -webkit-overflow-scrolling:touch;
  background:var(--phone-bg, #F2F2F7);
  color:var(--ink);
  border-radius:24px;
  padding:18px 20px 22px;
  box-shadow:0 12px 40px rgba(0,0,0,.22);
  animation:subSheetIn .32s cubic-bezier(.22,1,.36,1) both;
  position:relative;
  margin:0 auto;
}
@media (max-width:599px){
  .sub-sheet{
    border-radius:20px 20px 0 0;
    padding:10px 16px calc(18px + env(safe-area-inset-bottom));
    box-shadow:0 -12px 40px rgba(0,0,0,.22);
    max-width:100%;
  }
}
@media (max-width:599px){
  .gate-modal{ align-items:flex-end !important; padding:0 !important; }
  .sub-sheet{ border-radius:20px 20px 0 0; max-width:100%; }
}
@media (min-width:600px){
  .gate-modal{ align-items:center !important; padding:16px !important; }
  .sub-sheet{ border-radius:24px; padding:18px 20px 22px; max-width:460px; }
}
@keyframes subSheetIn{
  from{ opacity:0; transform:translateY(28px); }
  to{ opacity:1; transform:none; }
}
.sub-handle{
  display:block;
  width:40px; height:5px; border-radius:99px;
  background:#C7C7CC;
  margin:8px auto 12px;
  border:0; padding:0;
  cursor:pointer;
  flex-shrink:0;
}
.sub-handle:active{ background:#A1A1A6; }
button.sub-handle{ appearance:none; -webkit-appearance:none; }
html[data-theme="dark"] .sub-handle{ background:#636366; }
html[data-theme="dark"] .sub-handle:active{ background:#8E8E93; }
.sub-sheet .sub-close{
  position:absolute; top:12px; right:12px;
  width:34px; height:34px; border:0; border-radius:50%;
  background:var(--surface); color:var(--muted);
  font-size:15px; cursor:pointer; display:grid; place-items:center;
  box-shadow:0 1px 4px rgba(0,0,0,.08); z-index:3;
}
.sub-kicker{
  font-size:11px; font-weight:800; letter-spacing:.08em;
  text-transform:uppercase; color:var(--btn); margin:0 0 4px; text-align:center;
}
.sub-kicker.danger{ color:var(--danger); }
.sub-title{
  margin:0 0 6px; font-size:22px; font-weight:800;
  letter-spacing:-.03em; line-height:1.2; text-align:center;
}
.sub-lead{
  margin:0 0 14px; font-size:13.5px; line-height:1.45;
  color:var(--muted); text-align:center;
}
.sub-benefits{ display:flex; flex-wrap:wrap; justify-content:center; gap:6px; margin:0 0 12px; }
.sub-benefits span{
  font-size:11px; font-weight:700; padding:5px 10px; border-radius:999px;
  background:rgba(0,113,227,.1); color:var(--btn);
}

/* Pricing cards */
.price-stack{
  display:grid;
  grid-template-columns:1fr 1fr 1fr;
  gap:8px;
  margin:0 0 14px;
  align-items:stretch;
}
.price-card{
  position:relative;
  background:var(--surface);
  border:1.5px solid var(--line);
  border-radius:14px;
  padding:14px 8px 10px;
  display:flex; flex-direction:column; gap:0;
  min-width:0;
  text-align:center;
}

.price-card h3{ font-size:13px !important; margin:2px 0 4px !important; }
.price-card .price-desc{ font-size:10px !important; margin:0 0 8px !important; line-height:1.3 !important; }
.price-card .price-amount{ font-size:18px !important; margin:0 0 2px !important; }
.price-card .price-amount small{ font-size:10px !important; }
.price-cta, .price-card .price-cta-btn{
  min-height:34px !important; line-height:34px !important;
  font-size:11px !important; margin:8px 0 10px !important;
  padding:0 6px !important; border-radius:999px !important;
}
.price-feats{ gap:4px !important; }
.price-feats li{
  font-size:9.5px !important; padding:5px 6px !important;
  border-radius:8px !important; text-align:left !important;
  gap:4px !important;
}
.price-card-badge{
  font-size:9px !important; padding:3px 8px !important; top:-10px !important;
}
.sub-sheet{ max-width:100% !important; }
@media (min-width:520px){
  .sub-sheet{ max-width:560px !important; }
  .price-stack{ gap:10px; }
  .price-card{ padding:16px 12px 12px; }
  .price-card h3{ font-size:15px !important; }
  .price-card .price-amount{ font-size:22px !important; }
  .price-feats li{ font-size:11px !important; }
}

.price-card-rec{
  border-color:#6D4AFF;
  box-shadow:0 0 0 1px rgba(109,74,255,.25), 0 8px 24px rgba(109,74,255,.12);
}
.price-card-badge{
  position:absolute; top:-11px; left:50%; transform:translateX(-50%);
  background:#6D4AFF; color:#fff;
  font-size:11px; font-weight:800; letter-spacing:.02em;
  padding:4px 12px; border-radius:999px; white-space:nowrap;
  box-shadow:0 4px 12px rgba(109,74,255,.35);
}
.price-card h3{
  margin:4px 0 6px; font-size:18px; font-weight:800; letter-spacing:-.02em; text-align:center;
}
.price-card .price-desc{
  margin:0 0 12px; font-size:13px; line-height:1.4; color:var(--muted); text-align:center;
}
.price-card .price-amount{
  text-align:center; font-size:32px; font-weight:800; letter-spacing:-.03em;
  line-height:1.1; margin:0 0 4px; color:var(--ink);
}
.price-card .price-amount small{
  display:block; font-size:13px; font-weight:600; color:var(--muted); margin-top:2px;
}
.price-cta, .price-card .price-cta-btn{
  display:block; width:100%; margin:12px 0 14px;
  min-height:46px; border:0; border-radius:999px !important;
  background:#6D4AFF; color:#fff;
  font-size:15px; font-weight:700; font-family:inherit;
  cursor:pointer; text-align:center; text-decoration:none;
  line-height:46px; padding:0 16px;
  box-shadow:0 6px 16px rgba(109,74,255,.28);
}
.price-card-rec .price-cta, .price-card-rec .price-cta-btn{ background:#6D4AFF; }
.price-card:not(.price-card-rec) .price-cta,
.price-card:not(.price-card-rec) .price-cta-btn{
  background:#6D4AFF;
}
.price-card[aria-pressed="true"]{
  border-color:var(--btn);
  box-shadow:0 0 0 2px rgba(0,113,227,.2);
}
.price-feats{
  list-style:none; margin:0; padding:0;
  display:flex; flex-direction:column; gap:6px;
}
.price-feats li{
  display:flex; align-items:flex-start; gap:8px;
  font-size:12.5px; line-height:1.35; color:var(--ink);
  background:var(--field); border-radius:10px; padding:8px 10px;
}
.price-feats li::before{
  content:"✓"; flex:none; font-weight:800; color:#34C759; margin-top:1px;
}
.price-feats li.no::before{ content:"–"; color:var(--muted); }
.price-feats li.no{ color:var(--muted); }

.sub-cta, #btnPayContinue, #btnStartTrial, #btnCancelOpen, #btnUnlockPaywall{
  width:100% !important; min-height:48px !important;
  border-radius:999px !important; font-weight:700 !important;
  font-size:15px !important; margin-top:4px;
}
.sub-secondary, #btnCancelDismiss{
  width:100% !important; min-height:44px !important;
  border-radius:999px !important; margin-top:10px !important;
  font-weight:600 !important;
}
.sub-fine{
  margin:12px 0 0; font-size:11px; line-height:1.4;
  color:var(--muted); text-align:center;
}
.sub-actions{
  display:flex; flex-direction:column; gap:10px;
  margin-top:4px; padding-top:4px;
}

/* Settings subscription */
#subCard.sub-settings{ padding:16px !important; gap:0 !important; }
#subCard .sub-s-row{
  display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin-top:8px;
}
#subCard .sub-s-status{ font-size:16px; font-weight:800; letter-spacing:-.02em; }
#subCard .sub-s-detail{ font-size:13px; color:var(--muted); margin-top:4px; line-height:1.4; }
#subCard .sub-s-pill{
  flex:none; font-size:11px; font-weight:700; padding:5px 10px; border-radius:999px;
  background:rgba(0,113,227,.12); color:var(--btn);
}
#subCard .sub-s-pill.warn{ background:rgba(255,149,0,.15); color:#c93400; }
#subCard .sub-s-pill.ok{ background:rgba(52,199,89,.15); color:#1b8f3a; }
#subCard .sub-s-actions{ margin-top:14px; display:flex; flex-direction:column; gap:8px; }
#btnSubPlans, #btnStartTrialSettings{
  width:100% !important; min-height:46px !important;
  border-radius:999px !important; font-weight:700 !important;
}


/* Settings subscription card */
#subCard.sub-settings{
  padding:16px !important; gap:0 !important;
}
#subCard .sub-s-row{
  display:flex; align-items:flex-start; justify-content:space-between; gap:12px;
}
#subCard .sub-s-status{ font-size:16px; font-weight:800; letter-spacing:-.02em; color:var(--ink); }
#subCard .sub-s-detail{ font-size:13px; color:var(--muted); margin-top:4px; line-height:1.4; }
#subCard .sub-s-pill{
  flex:none; font-size:11px; font-weight:700; padding:5px 10px; border-radius:99px;
  background:rgba(0,113,227,.12); color:var(--btn);
}
#subCard .sub-s-pill.warn{ background:rgba(255,149,0,.15); color:#c93400; }
#subCard .sub-s-pill.ok{ background:rgba(52,199,89,.15); color:#1b8f3a; }
#subCard .sub-s-actions{ margin-top:14px; display:flex; flex-direction:column; gap:8px; }
#subCard .sub-s-actions .btn{ width:100%; min-height:44px; border-radius:12px !important; font-weight:600; }


.sub-benefits{
  display:flex; flex-wrap:wrap; justify-content:center; gap:6px;
  margin:0 0 14px;
}
.sub-benefits span{
  font-size:11px; font-weight:700; letter-spacing:.02em;
  padding:5px 10px; border-radius:99px;
  background:rgba(0,113,227,.1); color:var(--btn);
}


/* Mobile pricing: swipeable full cards, not tiny 3-col */
@media (max-width: 519px){
  .price-stack{
    display:flex !important;
    flex-direction:row !important;
    flex-wrap:nowrap !important;
    gap:12px !important;
    overflow-x:auto !important;
    overflow-y:hidden !important;
    scroll-snap-type:x mandatory;
    -webkit-overflow-scrolling:touch;
    padding:12px 4px 8px;
    margin:0 -4px 14px !important;
  }
  .price-card{
    flex:0 0 min(78vw, 280px) !important;
    scroll-snap-align:center;
    padding:18px 14px 14px !important;
    border-radius:18px !important;
  }
  .price-card h3{ font-size:17px !important; }
  .price-card .price-desc{ font-size:12.5px !important; }
  .price-card .price-amount{ font-size:28px !important; }
  .price-card .price-amount small{ font-size:12px !important; }
  .price-cta, .price-card .price-cta-btn{
    min-height:44px !important; line-height:44px !important;
    font-size:14px !important; margin:12px 0 12px !important;
  }
  .price-feats li{ font-size:12px !important; padding:8px 10px !important; }
  .price-card-badge{ font-size:11px !important; padding:4px 10px !important; }
  .sub-sheet{ max-width:100% !important; padding-left:12px !important; padding-right:12px !important; }
}
@media (min-width:520px){
  .price-stack{
    display:grid !important;
    grid-template-columns:1fr 1fr 1fr !important;
    gap:10px !important;
    overflow:visible !important;
  }
  .price-card{ flex:none !important; }
}


.price-card .price-desc{ display:none !important; }
.price-card{ padding:12px 10px 10px !important; }
.price-feats li{ font-size:11px !important; padding:6px 8px !important; }
.price-card .price-amount{ font-size:22px !important; margin-bottom:6px !important; }
.price-cta, .price-card .price-cta-btn{ margin:6px 0 8px !important; min-height:40px !important; line-height:40px !important; font-size:13px !important; }
.sub-sheet{ max-height:min(90dvh, 640px) !important; }
@media (max-width:519px){
  .price-card{ flex:0 0 min(72vw, 260px) !important; padding:14px 12px 12px !important; }
  .price-feats li{ font-size:12px !important; }
}


.pay-license{ margin-top:12px; text-align:left; width:100%; }
.pay-license label{
  display:block; font-size:12px; font-weight:700; color:var(--muted);
  letter-spacing:.02em; margin-bottom:8px;
}
.pay-license-row{
  display:grid;
  grid-template-columns:1fr auto;
  gap:8px;
  align-items:stretch;
  width:100%;
}
.pay-license-row input{
  width:100%; min-width:0; border:1.5px solid var(--line); border-radius:12px;
  padding:12px 14px; font-size:15px; font-family:var(--mono, ui-monospace, monospace);
  background:var(--field); color:var(--ink); letter-spacing:.04em;
}
.pay-license-row .btn{
  width:auto !important; min-width:0 !important; max-width:none;
  flex:none; border-radius:12px !important; min-height:48px;
  padding:0 16px !important; font-weight:700; font-size:14px;
  white-space:nowrap;
}
#codeStep{
  display:none; margin-top:8px; padding:14px 12px;
  background:var(--surface); border:1px solid var(--line); border-radius:16px;
}
#codeStep.show{ display:block; }
#codeStep .code-step-title{
  font-size:16px; font-weight:700; margin:0 0 4px; letter-spacing:-.02em;
}
#codeStep .code-step-lead{
  font-size:13px; color:var(--muted); margin:0 0 12px; line-height:1.4;
}
#codeStep .code-step-back{
  margin-top:10px; width:100%;
}
.price-card[aria-pressed="true"]{
  border-color:#6D4AFF !important;
  box-shadow:0 0 0 2px rgba(109,74,255,.28) !important;
}
.sub-sheet{
  background:var(--phone-bg) !important;
}


#paywall.gate-modal{
  z-index: 20000 !important;
  pointer-events: auto !important;
}
#paywall .sub-sheet{
  pointer-events: auto;
}
#paywall[hidden]{ display:none !important; }
/* No close control on hard paywall */
#paywall .sub-close{ display:none !important; }


/* —— Apple Clock–inspired Stopwatch & Timer —— */
.apple-clock{
  display:flex; flex-direction:column; align-items:center;
  flex:1; min-height:0; width:100%; gap:0;
  padding:8px 4px 0;
}
.apple-time, .sw.apple-time, .tm-disp.apple-time{
  font-family:var(--mono), ui-monospace, Menlo, monospace !important;
  font-variant-numeric:tabular-nums !important;
  font-size:clamp(48px, 14vw, 72px) !important;
  font-weight:200 !important;
  letter-spacing:-.02em !important;
  line-height:1.05 !important;
  text-align:center !important;
  margin:28px 0 8px !important;
  padding:0 !important;
  color:var(--ink) !important;
  width:100%;
}
.apple-timer .tm-unit{
  margin:0 0 18px !important;
  font-size:13px !important;
  font-weight:600 !important;
  letter-spacing:.08em !important;
  text-transform:uppercase;
  color:var(--muted) !important;
}
.apple-btn-row{
  display:flex; justify-content:space-between; align-items:center;
  width:100%; max-width:340px; padding:18px 28px 8px; gap:24px;
}
.apple-btn{
  width:88px; height:88px; border-radius:50% !important;
  border:0 !important; font-size:16px !important; font-weight:600 !important;
  display:grid; place-items:center; cursor:pointer;
  box-shadow:none !important;
  -webkit-backdrop-filter:none !important; backdrop-filter:none !important;
  transition:transform .12s ease, filter .12s ease;
}
.apple-btn:active{ transform:scale(.94); }
.apple-btn:disabled{ opacity:.35; cursor:default; }
.apple-btn-side{
  background:#E5E5EA !important; color:#1D1D1F !important;
}
html[data-theme="dark"] .apple-btn-side{
  background:#2C2C2E !important; color:#F5F5F7 !important;
}
.apple-btn-start{
  background:#34C759 !important; color:#fff !important;
}
.apple-btn-stop{
  background:#FF3B30 !important; color:#fff !important;
}
html[data-theme="dark"] .apple-btn-start{ background:#30D158 !important; }
html[data-theme="dark"] .apple-btn-stop{ background:#FF453A !important; }
.apple-laps{
  width:100%; max-width:340px; margin-top:12px; flex:1; min-height:0;
  overflow-y:auto; border-top:1px solid var(--line);
  padding:4px 4px 0;
}
.apple-lap{
  display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px;
  padding:12px 4px; border-bottom:1px solid var(--line);
  font-family:var(--mono); font-variant-numeric:tabular-nums;
  font-size:15px;
}
.apple-lap-n{ color:var(--muted); font-weight:500; }
.apple-lap-d{ text-align:center; color:var(--ink); }
.apple-lap-t{ text-align:right; color:var(--ink); font-weight:600; }
.apple-numpad{
  display:grid !important;
  grid-template-columns:repeat(3,1fr) !important;
  gap:12px !important;
  width:100%; max-width:300px;
  margin:0 auto;
  flex:0 0 auto !important;
  min-height:0 !important;
}
.apple-numpad button{
  aspect-ratio:1/1 !important;
  height:auto !important; min-height:0 !important;
  border-radius:50% !important;
  border:0 !important;
  font-size:28px !important; font-weight:400 !important;
  background:#F2F2F7 !important; color:#1D1D1F !important;
  box-shadow:none !important;
  -webkit-backdrop-filter:none !important; backdrop-filter:none !important;
}
.apple-numpad button:active{ filter:brightness(.92); transform:scale(.96); }
.apple-numpad button.op,
.apple-numpad button.apple-go{
  background:#34C759 !important; color:#fff !important;
  font-size:17px !important; font-weight:600 !important;
}
.apple-numpad button.ghost-k{
  background:#F2F2F7 !important; color:#FF3B30 !important;
  font-size:18px !important; font-weight:600 !important;
}
html[data-theme="dark"] .apple-numpad button{
  background:#2C2C2E !important; color:#F5F5F7 !important;
}
html[data-theme="dark"] .apple-numpad button.op,
html[data-theme="dark"] .apple-numpad button.apple-go{
  background:#30D158 !important; color:#fff !important;
}
html[data-theme="dark"] .apple-numpad button.ghost-k{
  background:#2C2C2E !important; color:#FF453A !important;
}
.apple-timer .apple-btn-row{ justify-content:center; padding-top:8px; }
.apple-tm-list{ width:100%; max-width:340px; margin-top:12px; }
/* Running timer cards — cleaner */
.apple-tm-list .tm{
  background:var(--surface) !important;
  border:1px solid var(--line) !important;
  border-radius:14px !important;
  padding:12px 14px !important;
  margin-bottom:8px !important;
  box-shadow:none !important;
}

</style>
</head>
<body>
<div class="phone-frame">
  <div class="app-container">
    <main id="home">
      <div class="home-brand"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0REIwRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMDYyRDYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0idXJsKCNnKSIvPjxnPjxwYXRoIGQ9Ik0zNDYgMTkwQzMzNiAxNTIgMzAwIDEzNCAyNTYgMTM0QzIwNiAxMzQgMTcyIDE1OCAxNzIgMTk0QzE3MiAyMzAgMjA0IDI0NCAyNTYgMjU4QzMwOCAyNzIgMzQwIDI4NiAzNDAgMzIyQzM0MCAzNTggMzA2IDM4MCAyNTYgMzgwQzIxMiAzODAgMTc2IDM2MiAxNjYgMzI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNDIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxjaXJjbGUgY3g9IjM3MiIgY3k9IjEzMiIgcj0iMjIiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii45Ii8+PC9nPjwvc3ZnPg==" alt="" width="36" height="36"><h1 style="font-size:20px;font-weight:800;letter-spacing:-.03em">Shortcut Plus</h1></div>
      <div class="tiles" id="tiles"></div>
    </main>

    <section id="screen" hidden>
      <div class="topbar">
        <button class="back" id="back" type="button" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="brand-wrap">
          <img class="app-logo" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0REIwRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMDYyRDYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0idXJsKCNnKSIvPjxnPjxwYXRoIGQ9Ik0zNDYgMTkwQzMzNiAxNTIgMzAwIDEzNCAyNTYgMTM0QzIwNiAxMzQgMTcyIDE1OCAxNzIgMTk0QzE3MiAyMzAgMjA0IDI0NCAyNTYgMjU4QzMwOCAyNzIgMzQwIDI4NiAzNDAgMzIyQzM0MCAzNTggMzA2IDM4MCAyNTYgMzgwQzIxMiAzODAgMTc2IDM2MiAxNjYgMzI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNDIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxjaXJjbGUgY3g9IjM3MiIgY3k9IjEzMiIgcj0iMjIiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii45Ii8+PC9nPjwvc3ZnPg==" alt="" width="26" height="26">
          <h2 id="stitle"></h2>
        </div>
      </div>
      <div class="content" id="body"></div>
    </section>

    <section id="legal" hidden>
      <div class="topbar">
        <button class="back" id="legalBack" type="button" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="brand-wrap">
          <div class="app-logo">§</div>
          <h2 id="legalTitle"></h2>
        </div>
      </div>
      <div class="content"><div class="card legal" id="legalBody"></div></div>
    </section>

        <section id="settings" hidden>
      <div class="content">
        <h2 data-i18n="set.title" style="font-size:18px;margin:2px 0 8px;letter-spacing:-.02em">Settings</h2>
        <div class="setting-card sub-settings" id="subCard">
          <span class="lbl" data-i18n="set.subscription">ABO</span>
          <div class="sub-s-row" style="margin-top:8px">
            <div style="min-width:0">
              <div class="sub-s-status" id="subStatus">…</div>
              <div class="sub-s-detail" id="subDetail"></div>
              <div id="trialCountdown" style="font-size:20px;font-weight:800;letter-spacing:.02em;margin-top:8px;font-variant-numeric:tabular-nums;color:var(--btn)" hidden></div>
            </div>
            <span class="sub-s-pill" id="subPill">—</span>
          </div>
          <div class="sub-s-actions">
            <button type="button" class="btn" id="btnSubPlans" data-i18n="set.sub_plans">Manage subscription</button>
            <button type="button" class="btn ghost" id="btnStartTrialSettings" data-i18n="set.sub_start" hidden>Kostenlos testen · 3 Tage</button>
          </div>
        </div>
        <div class="setting-card">
          <span class="lbl" data-i18n="set.appearance">APPEARANCE</span>
          <div class="chips">
            <button type="button" class="chip" data-theme-btn="system" aria-pressed="true">System</button>
            <button type="button" class="chip" data-theme-btn="dark" aria-pressed="false">Dark</button>
            <button type="button" class="chip" data-theme-btn="light" aria-pressed="false">Light</button>
          </div>
        </div>
        <div class="setting-card">
          <span class="lbl" data-i18n="set.sound">SOUND &amp; HAPTICS</span>
          <div class="chips">
            <button type="button" class="chip" data-sound-btn="on" aria-pressed="true">On</button>
            <button type="button" class="chip" data-sound-btn="off" aria-pressed="false">Off</button>
          </div>
        </div>
        <div class="setting-card" id="installCard" hidden>
          <span class="lbl" data-i18n="set.install">INSTALL</span>
          <button type="button" class="btn" id="installBtn">Install app</button>
        </div>
        <div class="setting-card">
          <span class="lbl" data-i18n="set.language">LANGUAGE</span>
          <div id="locStatus" style="font-size:12.5px;color:var(--muted);line-height:1.4;margin-bottom:8px">Language is detected from browser settings (no location needed).</div>
          <label for="uiLangSelect" style="font-size:12px;font-weight:600;color:var(--muted);margin-bottom:4px;display:block">Preferred language</label>
          <select id="uiLangSelect" aria-label="Preferred language" style="width:100%;background:var(--field);border:1.5px solid var(--line);border-radius:999px;padding:10px 14px;font-size:15px;font-family:inherit;color:var(--ink)"></select>
        </div>
        <div class="setting-card">
          <span class="lbl" data-i18n="set.data">DATA</span>
          <button type="button" class="btn ghost" id="resetAll">Delete all saved data</button>
        </div>
        <div class="setting-card">
          <span class="lbl" data-i18n="set.legal">LEGAL</span>
          <button type="button" class="btn ghost" id="openImp">Legal notice</button>
          <button type="button" class="btn ghost" id="openPriv">Privacy</button>
        </div>
        <div class="setting-card">
          <span class="lbl" data-i18n="set.info">INFO</span>
          <div id="trialHint" style="font-size:12px;color:var(--muted);margin:6px 0 4px"></div>
          <div id="infoBody" data-i18n="set.info_body" style="font-size:12px;color:var(--muted);line-height:1.35">Shortcut Plus Calculator, timer, QR codes, translator and more – all in one app.</div>
        </div>
     <div class="setting-card" id="tutorialCard">
  <span class="lbl" id="tutorialTitle">TUTORIAL: SHORTCUTS &amp; QUICK ACCESS</span>
  <div id="tutorialBody" style="font-size:12.5px;color:var(--ink);line-height:1.45;display:flex;flex-direction:column;gap:12px;"></div>
</div>
        </div>
    </section>
  </div>

  <div class="footer-dock" id="footerDock">
  <footer>
    <button class="f-tab active" id="tabHome" type="button"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>Home</button>
    <button class="f-tab f-mic" id="tabMic" type="button" aria-label="Voice"><svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>Mic</button>
    <button class="f-tab" id="tabSettings" type="button"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>Settings</button>
  </footer>
  </div>
</div>
<div id="orientGuard" role="alert" aria-live="assertive"><div class="og-icon" id="ogIcon"></div><b></b><p></p><span class="og-device-name" id="ogDeviceName"></span></div>
<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
<div id="confetti" style="pointer-events:none;position:fixed;inset:0;overflow:hidden;z-index:80"></div>

<script>
(function(){
'use strict';
/* ===== LEGAL NOTICE: ENTER YOUR REAL DETAILS HERE (required: name, strasse, plzOrt, email) ===== */
var IMPRESSUM={
  name:'Shortcut Tools UG\nRepresented by: Matteo Elias Neumann',
  strasse:'Lüneburger Straße 2',
  plzOrt:'21335 Lüneburg',
  land:'Deutschland',
  email:'Shortcut@info.com',
  telefon:'',
  ustId:'',
  verantwortlich:'Matteo Elias Neumann'
};
var KEY='shortcut.v29', OLD_KEY='shortcut.v28', TAU=Math.PI*2;
var COIN_KOPF='data:image/png;base64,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';
var COIN_ZAHL='data:image/png;base64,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';

function defaults(){
  return {
    timers:[],
    trans:{text:'',from:'de',to:'en',res:''},
    live:{from:'de',to:'en'},
    usage:{},
    qr:{text:''},
    bc:{text:'',fmt:'code128'},
    wheelItems:'',
    names:'Onna\nBen\nChris',
    theme:'system', sound:true, dice:1,
    notes:[],
    unit:{cat:'len',val:'',sel:{len:['m','km'],mass:['kg','lb'],vol:['l','gal'],temp:['c','f'],spd:['kmh','mph']}},
    pw:{len:16,lower:true,upper:true,num:true,sym:true},
    dd:{a:'',b:''},
    fin:{pc:'',val:'',amt:'',rate:'19',mode:'b2n',bill:'',pers:'',tip:'10',cam:'',cf:'EUR',ct:'USD'},
    finHist:[],
    transHist:[],
    qrHist:[],
    bcHist:[],
    unitHist:[],
    dateHist:[],
    zufallHist:[],
    dbHist:[],
    fx:{},
    uiLang:null,
    locAsked:false,
    locCountry:'',
    locLang:'',
    i18nCache:{},
    trialStart:null,
    premium:false,
    plan:null,
    tier:null,
    licenseKey:null,
    instanceId:null,
    licenseChecked:0
  };
}

var P=defaults();
var cur=null, toastTimer=null, actx=null;

/* ---------- Freemium: Free + Mini + Premium (+ Trial) ---------- */
var GATE = {
  webAppUrl: '', /* Google Apps Script Web App URL: ?action=redeem|validate&code=...&device=... → {ok:true,tier:"mini"|"plus"} */
  orderUrl:  '',
  portal:    ''
};
var _k="28LWBBEXH96NFF683ASK8KTLNMWHD3C73B8H5AE78CR29KUY3CBUWEMT88G4VWBD4779NBDRYVWFZEJ24F9Y2DJLYK8P92NF4L8DMT5N7ZXUEVN84SBRNUBJKXCMNH9Z4ZLDN5BE5F4F6XUM55EL2CKVQCJECVGD585LUW33J6X4UUN658YK966WRYBWLPL35GM869FTZ7TE9WQF5LC8GPLDATW8GLMS5N5U2D32Z2SYRZXX5R9H3VLAVZR3M2XZ5UCZRAA656SGYZT666FJGVK4EEVYD2XT6CSZ3GL8BAXBMEJF6D8VJP6GRHJA32JV6T7VQJ63SRHYQEKL73A4F8LKAQ6278Q67936J8AXH7N4U83L7ACGLP7ULTR24VWF7MKNRF96H5UDVFV47P3UK7RKRRUHS6UF7REDY94DNJHGZPN5828MWJRQKCPBCYHW83HDTEXGEV7NQ52N882Q63AVA5Q5H9558T87TJXY4MEXDHTG8XGDQK9YUA7QPMDK9CLJM2STTSZ3SDHXA4BB36MGESKB3534A7PMY9JNLCBCU4XKAAD5TZC7PAJCXJ9CAHM9GURPGT9MD292APPVFEU5X2ZT6E5DAWJ7WZHSLYN6YT38B5H2NZMSXPTXAUAUB8JP6DPN6AC7X4ZMB8XXCZTHMZARMNJ9BB7FS7T5L75LP6YEBS64JSED4RLJE28GBYD9SYPX4RJTSMJLC2LZZDA8D3B43JC5C79U93W74C4XML2ZC7P5K7ZZLKURQRDYCJMHF6BMX2DDAHDZCL9Y6VQ9FYJSR6PDD6GKVWRL8Y298MX2D8R5EWUS8H7A5LG6DH5ZVPC8VF4HQGX5DJ366MWSDX9BF6LDDJP9ZFQGVU88TMAPDSWE4CF8P7US3DJQDTVFJXFJK77D9XURE37NUPKCTEN86MGJE4Q9QG6F6ZEFXC97EHW7TMHJZLY8BDU7EUNSCT6ZKURMAY3AEXC2KVPRFJVSVSVZF9QGA83SRZ7SGT98FDT6MMR2ZFPLHPY3G2ZN2BUQ8GPVBX8XG5GMZGDU8WR26ZUFG8VTL49X927XF9BEGART8RQMUZAJ3AR6GCKCURJCKYEYQMLHGFV22JP3TS46G987GXZ4L5VH55DSYX7BH26ZWGA4HJU3MB4GH949ENH4G22X4L7YHJBCC2QNB4J29MKVHJV8UD72RE6ETKCEHLCVK9TPU8DRJDEFHNK8ZBSTBBRAG67PJ8LH9YNKEFBLGQ6CJF2D9KUFJCQ3SZWBJJ9XAPHMU93DR8BHJLJC9C3D9TKPJ736JQ6BMWFYGQ3V63YPJU88GCDHBUX6NLJ5K9M5Q3CLKP66JS84KF2Z7Y89QNP9MMF2KKDPQZ7EYMK7M697KVKK2SDSJKWHJJ6BKZHGSX8CQCDGXSSBLBG48WE9J5LYCZ2NLNMLSJN7E2X4AH5SLYCUCTUWEG4H9FA4LZQ7Q57PRXV4ZLNHLZX9AEYAP5BDXWSHMGQZWERGSGDH7QJUMRCLMMZFX27Y7JMXMWAAG5C3GFD2JM9TNN72YUJBYYCADN64NQBWRDZWM9RX8ZG8NWZ8FFFQABEB725XNZ68XAT9UK3WNAKSP4ZJD26PVDLJNVDDPDFUBBLYTX56SD3EPFEDMBFFNZC56BCXPFVXU66SPKES7ZPNPKPXXDQX6PE6DVQLPY5GRUASXEB479GUQYL4B3G3KCB2FK3HR7BXX6FTCWXNCKJBRCMMNVQXLZ9PGDFARK36UNKLF8C82JHLRQRLTKMYMFCCJKKCRYMSXGWQDBBBLS4QS2KDB5CC9P2F5B8HS2YTBGA62HY2S33QSX5M6R26SUQTAGU7T25TH5V8CA7DMRQMT5S87R3NWF5CC835T6QR7J8NGLQX4PAAT88T98SWMNG4RNEKTDSWU9G3QFXUGMFNTDVTHLV9694KDZH4TEDDPY7PB45EV4TJTGYP3UR6BMUR2PQWTWWUFCFQLL43VRR5TYQDHJX9S9G6FSSGU3SHZMAEDUM5353HUEV59LMV757M578EUR53KACQEH9G97ZGURZ4HWH5HYGNJUJEUUUZLTC95JLMPF93V7A5PT2DP2CVXY8NV98ZJM7Q6WPFE7DQVKGTY6XHMJD5384NVQ9ALY8Z3HAVTG2NVZGDCLEV7FUV8QH3WKD4Q68Z8F75Q63XWTZ58BGTCNNCDSZGWWP5BML7B2PK49D5X59ZXT4DL9E75H94X78CPY7H4P2KMUEKXJNA2KHBMU9FRDH6XQXGCNTWN2F85FAWXSCRYQX4RFXKTSJSXT9G8CWMXFV6VD6UXUPVTT3VH2PLGYPUYQFJ3JAPTZNZEHLQYSDBK3CBS3HMY75WYU5BHNDJSTLWEDDBYXT4HDR43JNHBHY9Z6ZBZG3HFUNJDXXU26JEGUN69QAZY76Q2U6KM22VG73LFEP62V26CJ46MC5R2XEA2XB5WPKYLUJBW67N372XUYMZGWSBZQPV3BUFH7MVWUSPHJD63SFAYW5XEG3GJU3W4JQXTVN8PCC9PR8Q55TEB39RDHXD585U6ZND98EBRS92KFBN8F2JMDZNRRHGSMKK8YFN3VCRDQDMA8SL94C7MFSBSKMAKCC69D648RS4UG3HZYHN9JNQVZV8QADSK6669QDR8WUQGJ3W4YLBA77E8XEC2XT4JLYYAC5BYAP7LM5ZVJGNAGMQELQJLBCWCH7KAKWCG7JCCGEVW5JLARWFVNXSZUR3G64PB9JEPVCPVECCWJSPB9P6DN3UFP4QB9YZBQ82HDBVKKNG2BQ5BSVJMKPDLBEZS9R5CBXM5WBQBHQLPXTLCDG24A8ZD9KG3RKMCYP8MD4GC6BK5Q7MCYTT4JF4UVQD6LXCCZ9EYZJNHUJ5P9GADDPMM4MFL4G5MW9CDHDZ4WST5WQJAUD8DJHWARWSBRN62WNDEKQXY4KDWWRJC7J5F5QE9ZZ34ZXRT4KFF9JYZQZ57NSURT3GFMNW5Y3MSMCSM8P5FZHS8YTTQGPMZQ25G4KXRVG4DWNKMLC5HHQ8E3YGQC8CQ5BPHLX5XMU7BNSCCPYZHX29XJ74H4K5VFQXJ7UFXFY3CYJV3H6VJH27SMR5TSKFPPCPJMYKPSYQUCEFDF9SK6XC2MSA5UGAT7BRK9YT2FL9JF55K879KJMU6E7TGJQPNLDWKPDBHHTLBWLPPPECKQ9MQYTAP2KE39DQKSWJ6S4AWDKPQD37L6BAYXY26TSZ6W5GM5FBADCNZPWX5R6JMBU63QFQMBD6TF3NMC8XLJRB6UHSTAM2MEKQ39P8SHG3L8HFMFRTANWBMXX72DQBMQAQS7HY99MS575DN5CQT3E9CYH9SRVVN8PRZAQDYGZMBYG4NA422SYHL97MHWXGNLYJUASV3SPLAUZVP24KURQX3SBDD4J9PXR8228Y9JYNK8D9Q4GUNR5T28GDNYVEQ5Y6JTKN588YP8SKR5MCCJXKUNN6VYB8R5ZHLFWTBHLKV96NR6NQNBDMSAYAAQJYR6YNLXARJ3PEEE6GRAR7MJCRS46W3U4WRXUYFSK9DC3KA38ZRZEQPPUGHH9V53KGTDV2Y9W6KDQJ7AXXTFXHZBVV984868RLTPQRFLQM4ZWRWCTQU7VZFTQVXR95ZQSAUQJWTLFVASQG8CZEUWVFCJ76F8PYLUZZUYMJ7SJ5KS7FBF3ZVSWDHBGU2AFFMRECVZ37V5YQ4KHULEJWW3X6HG3XEMCHFTTKWBFEUN69T3YPJXJ6WJ9WT3LG6VD6VYP3WKN6Z665PP3QFZB5WM2SZK3TZQ4NMFEQWW9QSSANFJSZY4CGWZZC3XBP3KVJDTKUXLEA8DSNKGRMC9QBXP8RRN4UXDJ8P9VTXPJ7KN623N6U5VP7Y7ZEEPVTMFGSQV4MYD89LGA8TAGB966FYR85XSDFWE7DV6MZZ55ZR9EWJAQWFUJNZ8YPKCJGYUZQCJ7KZFQGECNB5U2TY835ZHPCC9UGCGCT8ASRZTPGXA4XUHKJ84WG";
var BMC_URL = '';
var TRIAL_MS = 3 * 24 * 60 * 60 * 1000;

function checkoutUrlForPlan(plan){
  plan = plan || selectedPlan || 'plus_m';
  if(GATE.orderUrl && String(GATE.orderUrl).trim()) return String(GATE.orderUrl).trim();
  return '';
}
function hasRealCheckout(plan){
  return !!(GATE.orderUrl && String(GATE.orderUrl).trim());
}

/* Free forever */ var TIER_FREE_TOOLS = {rechner:1, zeit:1, zufall:1};
/* Mini adds */   var TIER_MINI_TOOLS = {tools:1, finanzen:1, uebersetzer:1};
/* Premium adds */ var TIER_PREMIUM_TOOLS = {dbmeter:1, bilder:1};

function hasStartedTrial(){
  var v = P && P.trialStart;
  if(v == null || v === '' || v === false) return false;
  var n = typeof v === 'number' ? v : parseInt(v, 10);
  return !!(n && n > 0);
}
function paidTier(){
  var t = (P && P.tier) || null;
  if(P && P.premium && !t) t = 'plus'; /* legacy unlock */
  return t; /* mini | premium | lifetime | null */
}
function isPremium(){
  var t = paidTier();
  return t === 'premium' || t === 'plus' || t === 'lifetime';
}
function isPlus(){ return isPremium(); }
function isMini(){ return paidTier() === 'mini'; }
function isPaid(){ return !!paidTier(); }
function trialStartMs(){
  if(!hasStartedTrial()) return 0;
  var v = P.trialStart;
  var n = typeof v === 'number' ? v : parseInt(v, 10);
  return n > 0 ? n : 0;
}
function trialRemainingMs(){
  if(isPaid()) return Infinity;
  if(!hasStartedTrial()) return null;
  return (trialStartMs() + TRIAL_MS) - Date.now();
}
function isTrialActive(){
  if(isPaid() || !hasStartedTrial()) return false;
  var ms = trialRemainingMs();
  return ms != null && ms > 0;
}
/* Full catalog access (trial or premium/lifetime) */
function hasFullAccess(){ return isTrialActive() || isPremium(); }
/* Soft "locked" = trial over, on free/mini — still can use free tools */
function isLocked(){
  if(isPaid() || isTrialActive()) return false;
  if(!hasStartedTrial()) return false;
  var ms = trialRemainingMs();
  return ms != null && ms <= 0;
}
function needsWelcome(){
  return !isPaid() && !hasStartedTrial();
}
function effectiveTierName(){
  if(hasFullAccess()) return 'premium';
  if(isMini()) return 'mini';
  return 'free';
}
function canUseTool(id){
  if(hasFullAccess()) return true;
  if(TIER_FREE_TOOLS[id]) return true;
  if(isMini()) return !!TIER_MINI_TOOLS[id];
  return false;
}
function toolTier(id){
  if(TIER_FREE_TOOLS[id]) return 'free';
  if(TIER_MINI_TOOLS[id]) return 'mini';
  return 'premium';
}
function planToTier(plan){
  if(!plan) return null;
  plan = String(plan);
  if(plan.indexOf('mini')===0) return 'mini';
  if(plan === 'lifetime' || plan === 'life') return 'lifetime';
  if(plan.indexOf('plus')===0 || plan.indexOf('prem')===0 || plan === 'premium' || plan === 'basic' || plan === 'monthly' || plan === 'yearly') return 'plus';
  return 'plus';
}

/* ===== License: Google Web App + Play-style codes ===== */
var GATE_RECHECK_MS = 24*60*60*1000;
var GATE_GRACE_MS = 7*24*60*60*1000;
var licBusy = false;

function lsDe(){ return currentUiLang()==='de'; }
function lsT(de,en){ return lsDe()?de:en; }
function setLicMsg(m){ var e=document.getElementById('licMsg'); if(e) e.textContent=m||''; var s=document.getElementById('settingsLicMsg'); if(s) s.textContent=m||''; }

function canUseFeature(f){
  if(hasFullAccess()) return true;
  if(f==='barcode' || f==='live') return isPremium();
  return true;
}
function normalizePlayCode(raw){
  var s = String(raw||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!s) return '';
  var parts = [];
  for(var i=0;i<s.length;i+=4) parts.push(s.slice(i,i+4));
  return parts.join('-');
}
/* Universalschlüssel: unbegrenzt nutzbar, rein lokal, ohne Server */
var UNIVERSAL_KEYS = [
  'SHORTCUT-PLUS-FOREVER',
  'SP-UNIVERSAL-UNLOCK',
  'SCPL-MASTER-KEY-2026'
];
function isUniversalKey(key){
  var n = normalizePlayCode(key);
  if(!n) return false;
  var c = n.replace(/-/g,'');
  for(var i=0;i<UNIVERSAL_KEYS.length;i++){
    var u = normalizePlayCode(UNIVERSAL_KEYS[i]).replace(/-/g,'');
    if(c === u) return true;
  }
  return false;
}
function localTierFromCode(key){
  var n = normalizePlayCode(key);
  if(!n) return null;
  if(isUniversalKey(n)) return 'plus'; /* Lifetime / voll freigeschaltet */
  var c = n.replace(/-/g,'');
  if(c.length===16){
    var i = _k.indexOf(c);
    if(i>=0 && (i%16===0)) return i<2400 ? 'mini' : 'plus';
  }
  if(/^MINI/.test(n) || c.indexOf('MINI')===0) return 'mini';
  if(/^BASIC/.test(n) || /^PLUS/.test(n) || c.indexOf('BASIC')===0 || c.indexOf('PLUS')===0) return 'plus';
  return null;
}
function lsDeviceName(){
  var ua = navigator.userAgent||'';
  var os = /iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : 'Web';
  return 'Shortcut ' + os + ' ' + Date.now().toString(36);
}
function lsSetTier(tier){
  if(tier==='lifetime') tier='plus';
  P.tier = tier;
  P.plan = tier==='mini' ? 'mini_m' : 'plus_m';
  P.premium = (tier!=='mini');
}
function lsRevoke(msg){
  P.tier=null; P.plan=null; P.premium=false; P.licenseKey=null; P.instanceId=null; P.licenseChecked=0;
  try{ save(); }catch(e){}
  try{ updateSubStatusUI(); renderHome(); }catch(e){}
  if(msg){ try{ toast(msg); }catch(e){} }
}
function gateCall(action, code){
  var base = (GATE && GATE.webAppUrl) ? String(GATE.webAppUrl).trim() : '';
  if(!base) return Promise.reject(new Error('no-webapp'));
  var url = base + (base.indexOf('?')>=0 ? '&' : '?') +
    'action=' + encodeURIComponent(action) +
    '&code=' + encodeURIComponent(code) +
    '&device=' + encodeURIComponent(lsDeviceName());
  return fetch(url, { method:'GET', credentials:'omit' }).then(function(r){ return r.json(); });
}
function applyLicenseKey(raw){
  var key = normalizePlayCode(raw);
  if(!key || key.replace(/-/g,'').length < 8){
    try{ toast(lsT('Bitte gueltigen Code eingeben (z. B. ABCD-EFGH-IJKL-MNOP)','Enter a valid code (e.g. ABCD-EFGH-IJKL-MNOP)')); }catch(e){}
    return false;
  }
  if(licBusy) return false;
  /* Universalschlüssel: immer lokal, offline, unbegrenzt */
  if(isUniversalKey(key)){
    lsSetTier('plus');
    P.licenseKey = key.slice(0,64);
    P.instanceId = 'universal-'+Date.now().toString(36);
    P.licenseChecked = Date.now();
    try{ save(); }catch(e){}
    setLicMsg('');
    forceHidePaywall(); hideWelcome(); hideCancelModal();
    try{ toast(t('pay.thanks')); updateSubStatusUI(); renderHome(); }catch(e){}
    return true;
  }
  var hasWeb = !!(GATE && GATE.webAppUrl && String(GATE.webAppUrl).trim());
  if(hasWeb){
    licBusy = true;
    setLicMsg(lsT('Pruefe Code …','Checking code …'));
    gateCall('redeem', key).then(function(d){
      if(!d || !d.ok){
        setLicMsg((d && d.error) ? String(d.error) : lsT('Code ungueltig.','Invalid code.'));
        return;
      }
      var tier = String(d.tier||'plus').toLowerCase();
      if(tier!=='mini') tier = 'plus';
      lsSetTier(tier);
      P.licenseKey = key.slice(0,64);
      P.instanceId = d.instanceId || ('webapp-'+Date.now().toString(36));
      P.licenseChecked = Date.now();
      try{ save(); }catch(e){}
      setLicMsg('');
      forceHidePaywall(); hideWelcome(); hideCancelModal();
      try{ toast(t('pay.thanks')); updateSubStatusUI(); renderHome(); }catch(e){}
    }).catch(function(){
      var tier = localTierFromCode(key);
      if(tier){
        lsSetTier(tier);
        P.licenseKey = key.slice(0,64);
        P.instanceId = 'local-'+Date.now().toString(36);
        P.licenseChecked = Date.now();
        try{ save(); }catch(e){}
        setLicMsg('');
        forceHidePaywall(); hideWelcome(); hideCancelModal();
        try{ toast(t('pay.thanks')); updateSubStatusUI(); renderHome(); }catch(e){}
      } else {
        setLicMsg(lsT('Keine Verbindung und Code lokal nicht erkannt.','No connection and code not recognized offline.'));
      }
    }).then(function(){ licBusy = false; });
    return true;
  }
  var tier = localTierFromCode(key);
  if(!tier){
    setLicMsg(lsT('Code ungueltig. Format: ABCD-EFGH-IJKL-MNOP','Invalid code. Format: ABCD-EFGH-IJKL-MNOP'));
    return false;
  }
  lsSetTier(tier);
  P.licenseKey = key.slice(0,64);
  P.instanceId = 'local-'+Date.now().toString(36);
  P.licenseChecked = Date.now();
  try{ save(); }catch(e){}
  setLicMsg('');
  forceHidePaywall(); hideWelcome(); hideCancelModal();
  try{ toast(t('pay.thanks')); updateSubStatusUI(); renderHome(); }catch(e){}
  return true;
}
function revalidateLicense(force){
  if(!isPaid()) return;
  if(!P.licenseKey){ lsRevoke(); return; }
  /* Universalschlüssel nie serverseitig prüfen / nie widerrufen */
  if(isUniversalKey(P.licenseKey)){
    P.licenseChecked = Date.now();
    try{ save(); }catch(e){}
    return;
  }
  if(!force && Date.now() - (P.licenseChecked||0) < GATE_RECHECK_MS) return;
  var hasWeb = !!(GATE && GATE.webAppUrl && String(GATE.webAppUrl).trim());
  if(!hasWeb){
    P.licenseChecked = Date.now();
    try{ save(); }catch(e){}
    return;
  }
  gateCall('validate', P.licenseKey).then(function(d){
    if(d && d.ok){
      P.licenseChecked = Date.now();
      var tr = String(d.tier||P.tier||'plus').toLowerCase();
      if(tr!=='mini') tr = 'plus';
      if(tr !== P.tier) lsSetTier(tr);
      try{ save(); updateSubStatusUI(); renderHome(); }catch(e){}
    }else if(d && d.ok === false){
      lsRevoke(lsT('Abo abgelaufen oder Code gesperrt.','Subscription ended or code revoked.'));
    }
  }).catch(function(){
    if(Date.now() - (P.licenseChecked||0) > GATE_GRACE_MS) lsRevoke();
  });
}
function showLicenseAfterCheckout(){
  try{ showPaywall(); }catch(e){}
  setLicMsg(lsT('Code erhalten? Gib ihn hier ein.','Got a code? Enter it here.'));
  var i = document.getElementById('licenseKeyIn'); if(i) try{ i.focus(); }catch(e){}
}
document.addEventListener('visibilitychange', function(){
  if(document.visibilityState === 'visible'){ try{ revalidateLicense(false); }catch(e){} }
});

function trialDaysLeft(){
  if(isPremium()) return null;
  if(!hasStartedTrial()) return null;
  var ms = trialRemainingMs();
  if(ms == null) return null;
  if(ms <= 0) return 0;
  /* TEST mode (short trial): report minutes left; normal: days */
  if(TRIAL_MS <= 60 * 60 * 1000) return Math.max(1, Math.ceil(ms / (60 * 1000)));
  return Math.ceil(ms / (24 * 60 * 60 * 1000));
}
function startFreeTrial(){
  try{
    if(!P) P = defaults();
    if(isPaid()){ hideWelcome(); forceHidePaywall(); return; }
    /* Always (re)start the clock from now */
    P.trialStart = Date.now(); try{ localStorage.setItem('sc_t0', String(P.trialStart)); }catch(e){}
    P.premium = false;
    /* keep tier only if already paid — clear unpaid */
    if(!isPaid()){ P.tier = null; P.plan = null; }
    try{ save(); }catch(e){}
    hideWelcome();
    forceHidePaywall();
    try{ toast(t('set.sub_start')); }catch(e){}
    try{ updateSubStatusUI(); updateTrialCountdownUI(); }catch(e){}
    try{ showHome(); }catch(e){}
  }catch(err){
    console.error('startFreeTrial', err);
    try{ alert('Could not start trial'); }catch(e){}
  }
}
function unlockPremium(){
  if(unlockPremium._t && Date.now()-unlockPremium._t<300) return; unlockPremium._t=Date.now();
  var inp=document.getElementById('licenseKeyIn');
  if(inp && inp.value.trim()) applyLicenseKey(inp.value);
  else { setLicMsg(lsT('Bitte Code eingeben (z. B. ABCD-EFGH-IJKL-MNOP).','Please enter your code (e.g. ABCD-EFGH-IJKL-MNOP).')); if(inp) try{inp.focus();}catch(e){} }
}
function _unlockPremiumUnsafe(){
  var plan = selectedPlan || P.plan || 'prem_m';
  var tier = planToTier(plan);
  P.plan = plan;
  P.tier = tier;
  P.premium = (tier === 'premium' || tier === 'plus' || tier === 'lifetime');
  try{ save(); }catch(e){}
  hideWelcome();
  forceHidePaywall();
  try{ toast(t('pay.thanks')); }catch(e){}
  try{ updateSubStatusUI(); try{renderHome();}catch(x){} }catch(e){}
}
function showWelcome(){
  var el = document.getElementById('welcomeTrial');
  if(!el) return;
  el.hidden = false;
  el.classList.add('show');
  try{
    document.querySelectorAll('#welcomeTrial [data-i18n]').forEach(function(n){
      var k=n.getAttribute('data-i18n'); if(k) n.textContent=t(k);
    });
  }catch(e){}
}
function hideWelcome(){
  var el = document.getElementById('welcomeTrial');
  if(!el) return;
  el.hidden = true;
  el.classList.remove('show');
}
var selectedPlan=null;
function showPaywall(){
  if(isPaid()){ forceHidePaywall(); return; }
  hideWelcome();
  var el = document.getElementById('paywall');
  if(!el) return;
  el.hidden = false;
  el.classList.add('show');
  try{ document.body.style.overflow = 'hidden'; }catch(e){}
  try{ applyPaywallI18n(); }catch(e){}
  selectedPlan = P.plan || 'plus_m';
  P.plan = selectedPlan;
  try{ showPlanStep(); }catch(e){}
  document.querySelectorAll('#payPlanList .price-card[data-plan]').forEach(function(b){
    var on = b.getAttribute('data-plan')===selectedPlan;
    b.setAttribute('aria-pressed', on?'true':'false');
  });
  var cont = document.getElementById('btnPayContinue');
  var un = document.getElementById('btnUnlockPaywall');
  if(cont){
    cont.disabled = false;
    cont.textContent = t('pay.subscribe') || t('pay.open_bmc') || 'Subscribe';
    cont.onclick = function(e){ e.preventDefault(); openSelectedPlanCheckout(); };
  }
  if(un){
    un.hidden = false;
    un.onclick = function(e){ e.preventDefault(); unlockPremium(); };
  }
  document.querySelectorAll('#payPlanList .price-card[data-plan]').forEach(function(b){
    b.onclick = function(e){
      e.preventDefault();
      selectPlan(b.getAttribute('data-plan'));
      openSelectedPlanCheckout();
    };
  });
}
function hidePaywall(){
  /* Cannot skip paywall while locked — redeem a code instead */
  try{
    if(typeof isLocked==='function' && isLocked() && typeof isPaid==='function' && !isPaid()){
      try{ toast(lsT('Bitte Gutscheincode eingeben','Please enter a voucher code')); }catch(e){}
      var inp=document.getElementById('licenseKeyIn');
      if(inp) try{ inp.focus(); }catch(e){}
      return;
    }
  }catch(e){}
  try{ document.body.style.overflow = ''; }catch(e){}
  var el = document.getElementById('paywall');
  if(!el) return;
  el.hidden = true;
  el.classList.remove('show');
}
function showCancelModal(){
  var el = document.getElementById('cancelModal');
  if(!el) return;
  el.hidden = false;
  el.classList.add('show');
  try{ document.body.style.overflow = 'hidden'; }catch(e){}
  document.querySelectorAll('#cancelModal [data-i18n]').forEach(function(n){
    var k=n.getAttribute('data-i18n'); if(k) n.textContent=t(k);
  });
  var portal = (GATE.portal && GATE.portal.trim())
    ? GATE.portal.trim()
    : (GATE.orderUrl && GATE.orderUrl.trim() ? GATE.orderUrl.trim() : '#');
  var a = document.getElementById('btnCancelOpen');
  if(a){
    a.href = portal;
    a.target = '_blank';
    a.rel = 'noopener';
    a.onclick = function(e){
      /* ensure navigation */
      e.preventDefault();
      try{ window.location.href = portal; }catch(err){ window.open(portal, '_blank'); }
    };
  }
  var change = document.getElementById('btnCancelChange');
  if(change){
    change.onclick = function(e){
      e.preventDefault();
      hideCancelModal();
      if(isPaid()){
        /* upgrade / change: open portal OR paywall plans */
        try{ window.location.href = portal; }catch(err){}
      } else {
        showPaywall();
      }
    };
  }
  var dis = document.getElementById('btnCancelDismiss');
  if(dis){
    dis.onclick = function(e){ e.preventDefault(); hideCancelModal(); };
  }
}
function openBillingPortal(){
  var portal = (GATE.portal && GATE.portal.trim())
    ? GATE.portal.trim()
    : (GATE.orderUrl && GATE.orderUrl.trim() ? GATE.orderUrl.trim() : '#');
  try{ window.location.href = portal; }catch(e){ window.open(portal, '_blank'); }
}
function hideCancelModal(){
  var el = document.getElementById('cancelModal');
  if(!el) return;
  el.hidden = true;
  el.classList.remove('show');
  try{ document.body.style.overflow = ''; }catch(e){}
}
function forceHidePaywall(){
  var el = document.getElementById('paywall');
  if(!el) return;
  el.hidden = true;
  el.classList.remove('show');
  try{ document.body.style.overflow = ''; }catch(e){}
}
function applyPaywallI18n(){
  document.querySelectorAll('#paywall [data-i18n]').forEach(function(n){
    var k=n.getAttribute('data-i18n');
    if(k) n.textContent = t(k);
  });
}
function selectPlan(plan){
  if(!plan) return;
  selectedPlan = plan;
  P.plan = plan;
  try{ save(); }catch(e){}
  document.querySelectorAll('#payPlanList .price-card[data-plan]').forEach(function(b){
    b.setAttribute('aria-pressed', b.getAttribute('data-plan')===plan?'true':'false');
  });
  var cont = document.getElementById('btnPayContinue');
  var un = document.getElementById('btnUnlockPaywall');
  if(cont){ cont.disabled = false; cont.textContent = t('pay.subscribe') || t('pay.open_bmc') || 'Subscribe'; }
  if(un) un.hidden = false;
}

function showPlanStep(){
  var ps=document.getElementById('planStep');
  var cs=document.getElementById('codeStep');
  var list=document.getElementById('payPlanList');
  if(ps) ps.style.display='';
  if(list) list.style.display='';
  if(cs) cs.classList.remove('show');
}
function showCodeStep(plan){
  if(plan){ selectedPlan=plan; P.plan=plan; try{save();}catch(e){} }
  var ps=document.getElementById('planStep');
  var cs=document.getElementById('codeStep');
  var list=document.getElementById('payPlanList');
  if(ps) ps.style.display='none';
  if(list) list.style.display='none';
  if(cs) cs.classList.add('show');
  var lead=document.getElementById('codeStepLead');
  var name = 'Basic';
  if(lead){
    try{
      lead.textContent = (typeof t==='function' ? t('pay.code_lead_plan') : '').replace('{0}', name)
        || lsT('Code für '+name+' eingeben.','Enter your '+name+' code.');
    }catch(e){}
  }
  var inp=document.getElementById('licenseKeyIn');
  if(inp){ try{ setTimeout(function(){ inp.focus(); }, 200); }catch(e){} }
}
function openSelectedPlanCheckout(){
  if(!selectedPlan) selectedPlan = 'plus_m';
  P.plan = selectedPlan;
  try{ save(); }catch(e){}
  try{ showPaywall(); }catch(e){}
  showCodeStep(selectedPlan);
}
function _applyLicenseKeyUnsafe(raw){
  var key = normalizePlayCode(raw);
  if(!key || key.replace(/-/g,'').length < 8){ try{toast('Enter a valid code');}catch(e){} return false; }
  var tier = localTierFromCode(key) || 'plus';
  if(tier==='lifetime') tier='plus';
  var plan = tier==='mini' ? 'mini_m' : 'plus_m';
  P.tier = tier;
  P.plan = plan;
  P.premium = (tier==='plus');
  P.licenseKey = key.slice(0,64);
  try{ save(); }catch(e){}
  forceHidePaywall();
  hideWelcome();
  try{ toast(t('pay.thanks')); updateSubStatusUI(); renderHome(); }catch(e){}
  return true;
}
function handleCheckoutReturn(){
  try{
    var q = new URLSearchParams(location.search || '');
    var ls = q.get('ls') || q.get('checkout') || q.get('code') || q.get('gate');
    var plan = q.get('plan') || q.get('p');
    if(!ls && !plan) return;
    if(plan){ selectedPlan = plan; P.plan = plan; }
    if(ls==='1' || ls==='success' || q.get('checkout')==='success'){
      showLicenseAfterCheckout();
      try{
        var clean = location.pathname + (location.hash||'');
        history.replaceState(null,'', clean || location.href.split('?')[0]);
      }catch(e){}
    }
  }catch(e){}
}


function updateSubStatusUI(){
  var el = document.getElementById('subStatus');
  var det = document.getElementById('subDetail');
  var startBtn = document.getElementById('btnStartTrialSettings');
  var plansBtn = document.getElementById('btnSubPlans');
  var pill = document.getElementById('subPill');
  if(el){
    if(isPlus()) el.textContent = 'Basic';
    else if(isMini()) el.textContent = 'Mini';
    else if(isTrialActive()) el.textContent = t('set.sub_status_trial').replace('{0}', String(trialDaysLeft()));
    else if(!hasStartedTrial()) el.textContent = t('set.sub_status_none');
    else el.textContent = 'Free';
  }
  if(pill){
    pill.className = 'sub-s-pill';
    if(isPlus()){ pill.textContent = 'Basic'; pill.classList.add('ok'); }
    else if(isMini()){ pill.textContent = 'Mini'; pill.classList.add('ok'); }
    else if(isTrialActive()){ pill.textContent = 'Trial'; pill.classList.add('warn'); }
    else if(!hasStartedTrial()){ pill.textContent = '—'; }
    else { pill.textContent = 'Free'; }
  }
  if(det){
    if(isPremium()) det.textContent = t('set.sub_detail_premium');
    else if(isTrialActive()){
      var left = trialRemainingMs();
      var hrs = Math.max(1, Math.ceil(left / (60*60*1000)));
      det.textContent = hrs >= 24
        ? t('set.sub_detail_days').replace('{0}', String(trialDaysLeft()))
        : t('set.sub_detail_hours').replace('{0}', String(hrs));
    } else if(!hasStartedTrial()) det.textContent = t('set.sub_detail_none');
    else if(isLocked()) det.textContent = t('set.sub_detail_locked');
    else det.textContent = t('set.sub_detail_locked');
  }
  if(startBtn) startBtn.hidden = !(!isPaid() && !hasStartedTrial());
  if(plansBtn){
    /* Always show after trial started or paid — locked users pick a plan */
    plansBtn.hidden = !hasStartedTrial() && !isPaid();
    if(isLocked() && !isPaid()) plansBtn.textContent = t('pay.continue') || 'Choose a plan';
    else plansBtn.textContent = t('set.sub_plans');
  }
  try{ updateTrialCountdownUI(); }catch(e){}
  var th = document.getElementById('trialHint');
  if(th){
    if(isPaid()) th.textContent = t('set.sub_status_premium');
    else if(isTrialActive()) th.textContent = t('set.sub_status_trial').replace('{0}', String(trialDaysLeft()));
    else if(!hasStartedTrial()) th.textContent = t('set.sub_detail_none');
    else { th.textContent = ''; th.hidden = true; }
  }
  /* Remove any floating trial timer when expired */
  try{
    var tc = document.getElementById('trialCountdown');
    if(tc){ if(isTrialActive()){ tc.hidden=false; } else { tc.hidden=true; tc.textContent=''; } }
  }catch(e){}
}

function formatTrialCountdown(){
  var ms = trialRemainingMs();
  if(ms == null || ms === Infinity || ms <= 0 || !hasStartedTrial() || isPremium()) return null;
  var totalSec = Math.floor(ms / 1000);
  var d = Math.floor(totalSec / 86400);
  var h = Math.floor((totalSec % 86400) / 3600);
  var m = Math.floor((totalSec % 3600) / 60);
  var sec = totalSec % 60;
  function z(n){ return (n < 10 ? '0' : '') + n; }
  if(d > 0) return d + 'd ' + z(h) + ':' + z(m) + ':' + z(sec);
  return z(h) + ':' + z(m) + ':' + z(sec);
}
function updateTrialCountdownUI(){
  var ms = trialRemainingMs();
  var live = (isTrialActive() && ms != null && ms > 0);
  var txt = '';
  if(live){ txt = formatTrialCountdown() || ''; }
  var el = document.getElementById('trialCountdown');
  if(el){
    el.hidden = !live;
    el.textContent = live ? txt : '';
  }
  var det = document.getElementById('subDetail');
  if(det && live) det.textContent = txt;
  var th = document.getElementById('trialHint');
  if(th){
    th.hidden = !live;
    if(live) th.textContent = txt;
  }
  if(live === false && hasStartedTrial() && isLocked() && !isPaid()){
    if(det) det.textContent = t('set.sub_detail_locked');
  }
}
if(!window._trialCdTimer){
  window._wasTrial = false;
  window._trialCdTimer = setInterval(function(){
    try{
      updateTrialCountdownUI();
      var a = isTrialActive();
      if(window._wasTrial && !a && !isPaid()){
        window._wasTrial = false;
        updateSubStatusUI();
        if(cur && !canUseTool(cur)) showHome();
        try{ renderHome(); }catch(e){}
        showPaywall();
      }else if(a){ window._wasTrial = true; }
    }catch(e){}
  }, 1000);
}

function gateAccess(){
  if(isPaid()){ hideWelcome(); forceHidePaywall(); return true; }
  if(needsWelcome()){ showWelcome(); forceHidePaywall(); return false; }
  if(isTrialActive()){ hideWelcome(); forceHidePaywall(); return true; }
  if(isLocked()){ hideWelcome(); return true; }
  showWelcome();
  return false;
}
/* legacy aliases used elsewhere */
function ensureTrialStart(){ /* do not auto-start */ return P.trialStart||0; }
function requireAccess(){ return gateAccess(); }
function showPaywallForce(){ showPaywall(); }



/* ---------- Platform detection & design system ---------- */
var DESIGN_TEST_KEY='designTestMode';
var PLATFORM_OVERRIDE_KEY='platformOverride';
var detectedPlatform='other';


function detectBrand(){
  var ua=navigator.userAgent||'';
  var plat=detectedPlatform||detectPlatform();
  if(plat==='ios'||plat==='ipados') return 'apple';
  if(/Samsung|SM-[A-Z0-9]|Galaxy/i.test(ua)) return 'samsung';
  if(/Pixel|Google/i.test(ua) && /Android/i.test(ua)) return 'google';
  if(/Motorola|Moto[\s\-]/i.test(ua)) return 'motorola';
  if(/Huawei|Honor/i.test(ua)) return 'other';
  if(/Xiaomi|Redmi|POCO/i.test(ua)) return 'other';
  if(/OnePlus|OP[A-Z0-9]{3,}/i.test(ua)) return 'other';
  if(/Android/i.test(ua)) return 'android_generic';
  return 'other';
}

function tutorialBlocks(de){
  if(de){
    return {
      apple:[
        {t:'iPhone: Back Tap', s:'Einstellungen → Bedienungshilfen → Tippen → <b>Tippen auf die Rückseite</b> → Doppeltippen oder Dreifachtippen → Kurzbefehl oder App wählen.', u:'Zwei- oder dreimal auf die Rückseite des iPhones tippen.'},
        {t:'iPhone: Action Button (15 Pro / 16)', s:'Einstellungen → <b>Action Button</b> → zu <b>Kurzbefehl</b> wischen → gewünschte Funktion oder App wählen.', u:'Action Button links am Gerät gedrückt halten.'}
      ],
      samsung:[
        {t:'Samsung Galaxy: Seitentaste', s:'Einstellungen → Erweiterte Funktionen → <b>Seitentaste</b> → „Doppelt drücken“ → <b>App öffnen</b> und App wählen.', u:'Power-Taste zweimal kurz drücken.'}
      ],
      google:[
        {t:'Google Pixel: Quick Tap', s:'Einstellungen → System → Gesten → <b>Doppeltippen für Aktionen</b> → aktivieren und Aktion/App wählen.', u:'Doppelt auf die Rückseite des Pixels tippen.'}
      ],
      motorola:[
        {t:'Motorola: Quick Launch & Gesten', s:'<b>Moto-App</b> → Gesten → <b>Quick Launch / Power Touch</b> oder Gesten (Chop für Taschenlampe, Twist für Kamera).', u:'Doppeltippen auf Rückseite/Sensor oder Chop/Twist.'}
      ]
    };
  }
  return {
    apple:[
      {t:'iPhone: Back Tap', s:'Settings → Accessibility → Touch → <b>Back Tap</b> → Double/Triple Tap → Shortcut or App.', u:'Tap two or three times on the back of your iPhone.'},
      {t:'iPhone: Action Button (15 Pro / 16)', s:'Settings → <b>Action Button</b> → swipe to <b>Shortcut</b> → choose function or app.', u:'Press and hold the Action Button on the left side.'}
    ],
    samsung:[
      {t:'Samsung Galaxy: Side Key', s:'Settings → Advanced features → <b>Side key</b> → Double press → <b>Open app</b>.', u:'Press the Power button twice quickly.'}
    ],
    google:[
      {t:'Google Pixel: Quick Tap', s:'Settings → System → Gestures → <b>Quick Tap to start actions</b> → enable and pick an action.', u:'Double-tap the back of your Pixel.'}
    ],
    motorola:[
      {t:'Motorola: Quick Launch & Gestures', s:'Open <b>Moto App</b> → Gestures → <b>Quick Launch / Power Touch</b> or Chop/Twist.', u:'Double-tap back/sensor or chop/twist the phone.'}
    ]
  };
}


function renderTutorial(){
  var body=$('tutorialBody');
  var title=$('tutorialTitle');
  if(!body) return;
  var brand=detectBrand();
  var lang=(typeof currentUiLang==='function'?currentUiLang():'en')||'en';
  var de = String(lang).toLowerCase().indexOf('de')===0;
  var blocks=tutorialBlocks(de);
  var list=[];
  if(brand==='apple') list=blocks.apple||[];
  else if(brand==='samsung') list=blocks.samsung||[];
  else if(brand==='google') list=blocks.google||[];
  else if(brand==='motorola') list=blocks.motorola||[];
  else list=[].concat(blocks.google||[], blocks.motorola||[], blocks.samsung||[], blocks.apple||[]);
  if(title){
    var labels = de ? {
      apple:'TUTORIAL: iPHONE-KURZBEFEHLE',
      samsung:'TUTORIAL: SAMSUNG SEITENTASTE',
      google:'TUTORIAL: PIXEL QUICK TAP',
      motorola:'TUTORIAL: MOTO GESTEN',
      other:'TUTORIAL: KURZBEFEHLE & SCHNELLZUGRIFF',
      android_generic:'TUTORIAL: KURZBEFEHLE & SCHNELLZUGRIFF'
    } : {
      apple:'TUTORIAL: iPHONE SHORTCUTS',
      samsung:'TUTORIAL: SAMSUNG SIDE KEY',
      google:'TUTORIAL: PIXEL QUICK TAP',
      motorola:'TUTORIAL: MOTO GESTURES',
      other:'TUTORIAL: SHORTCUTS & QUICK ACCESS',
      android_generic:'TUTORIAL: SHORTCUTS & QUICK ACCESS'
    };
    title.textContent=labels[brand]||labels.other;
  }
  var setupL = de ? 'Einrichtung:' : 'Setup:';
  var useL = de ? 'Bedienung:' : 'Usage:';
  body.innerHTML=list.map(function(item,i){
    return '<div style="margin-bottom:4px"><p style="margin:0 0 4px"><b>'+(i+1)+'. '+item.t+'</b></p>'+
      '<p style="margin:0 0 4px"><b>'+setupL+'</b> '+item.s+'</p>'+
      '<p style="margin:0"><b>'+useL+'</b> '+item.u+'</p></div>';
  }).join('');
}


function detectPlatform(){
  var ua=navigator.userAgent||'';
  var plat=navigator.platform||'';
  var uad=navigator.userAgentData||null;
  var maxTP=navigator.maxTouchPoints||0;
  var brands=(uad&&uad.brands)?uad.brands.map(function(b){return (b.brand||'').toLowerCase();}).join(' '):'';
  var platformHint=(uad&&uad.platform)?String(uad.platform):plat;

  // iPadOS 13+ reports as Mac with touch
  var isIPadOS = (/iPad/i.test(ua)) || (/Macintosh/i.test(ua) && maxTP>1 && !window.MSStream);
  var isIOS = /iPhone|iPod/i.test(ua) || (isIPadOS && /iPad/i.test(ua));
  if(/iPhone|iPod/i.test(ua)) return 'ios';
  if(isIPadOS || /iPad/i.test(ua)) return 'ipados';

  // Android
  if(/Android/i.test(ua) || /android/i.test(platformHint) || /android/i.test(brands)) return 'android';

  // Windows
  if(/Win/i.test(plat) || /Windows/i.test(ua) || /Windows/i.test(platformHint) || /Windows/i.test(brands)) return 'windows';

  // Other desktop hints
  if(/Mac/i.test(plat) || /Mac OS/i.test(ua)) return 'other';
  if(/Linux/i.test(plat) || /Linux/i.test(ua)){
    // Chrome OS sometimes
    if(/CrOS/i.test(ua)) return 'other';
    return 'other';
  }
  return 'other';
}

function platformToDesign(platform){
  if(platform==='ios'||platform==='ipados') return 'ios';
  return 'android'; // android, windows, other
}

function getStoredDesignTest(){
  try{
    var v=localStorage.getItem(DESIGN_TEST_KEY);
    if(v==='ios'||v==='android') return v;
  }catch(e){}
  return null;
}
function getPlatformOverride(){
  try{
    var v=localStorage.getItem(PLATFORM_OVERRIDE_KEY);
    if(v==='ios'||v==='android') return v;
  }catch(e){}
  return null;
}
function setDesignTest(v){
  applyDesign('ios');
}

function setPlatformOverride(v){
  try{
    if(v==='ios'||v==='android') localStorage.setItem(PLATFORM_OVERRIDE_KEY, v);
    else localStorage.removeItem(PLATFORM_OVERRIDE_KEY);
  }catch(e){}
}

function resolveDesign(){
  return {design:'ios', source:'fixed', platform:detectedPlatform||'other'};
}

function applyDesign(design, opts){
  /* single mode: always Apple look */
  design='ios';
  try{ document.documentElement.setAttribute('data-design','ios'); }catch(e){}
  try{ localStorage.removeItem(DESIGN_TEST_KEY); localStorage.removeItem(PLATFORM_OVERRIDE_KEY); }catch(e){}
  try{ updateDesignStatusUI(); }catch(e){}
}

function updateDesignStatusUI(){
  var el=$('designStatus');
  if(el) el.innerHTML='Design: <b>Apple</b> (single mode)';
  /* hide any design switch buttons */
  document.querySelectorAll('[data-design-btn], #designTestRow, #designModeRow, .design-test').forEach(function(n){
    try{ n.style.display='none'; }catch(e){}
  });
}

function initDesignSystem(){
  detectedPlatform=detectPlatform();
  try{renderTutorial();}catch(e){}
  try{ document.documentElement.setAttribute('data-design','ios'); }catch(e){}
  try{ localStorage.removeItem(DESIGN_TEST_KEY); localStorage.removeItem(PLATFORM_OVERRIDE_KEY); }catch(e){}
  applyDesign('ios', {toast:false, source:'fixed'});
}

function toggleDesignTestMode(){
  /* disabled — single design only */
  try{ document.documentElement.setAttribute('data-design','ios'); }catch(e){}
}

function setDesignManual(mode){
  applyDesign('ios');
}

function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
function load(){
  try{
    var raw=localStorage.getItem(KEY)||localStorage.getItem(OLD_KEY), d=JSON.parse(raw||'null'), def=defaults();
    if(d&&typeof d==='object'){
      Object.keys(def).forEach(function(k){
        if(!(k in d)) return;
        if(Array.isArray(def[k])){ if(Array.isArray(d[k])) P[k]=d[k]; }
        else if(def[k]&&typeof def[k]==='object'){ if(d[k]&&typeof d[k]==='object') P[k]=Object.assign(def[k],d[k]); }
        else if(def[k]===null){ if(d[k]!=null) P[k]=d[k]; }
        else if(typeof d[k]===typeof def[k]) P[k]=d[k];
      });
    }
  }catch(e){}
  try{ var _b=parseInt(localStorage.getItem('sc_t0'),10); if(_b>0 && !P.trialStart) P.trialStart=_b; }catch(e){}
  P.timers=P.timers.filter(function(t){return t&&typeof t.end==='number'&&typeof t.total==='number';});
  if(P.wheelItems==='Ja, Nein, Vielleicht, Nochmal, Super, Epic') P.wheelItems='';
  ['finHist','transHist','qrHist','bcHist','unitHist','dateHist','zufallHist','dbHist'].forEach(function(k){if(!Array.isArray(P[k])) P[k]=[];});
  if(!P.bc||typeof P.bc!=='object') P.bc={text:'',fmt:'code128'};
  if(!P.bc.fmt) P.bc.fmt='code128';
  if(P.bc.text==null) P.bc.text='';
}
function toast(m){var t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.hidden=true;},2000);}
function mod(a,n){return ((a%n)+n)%n;}
function N(s){
  s=String(s==null?'':s).trim().replace(/\s/g,''); if(!s) return NaN;
  if(s.indexOf(',')>-1) s=s.replace(/\./g,'').replace(',','.');
  return /^-?\d*\.?\d+$/.test(s)?parseFloat(s):NaN;
}
function fmt(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function rnd(n){
  if(n<=1) return 0;
  var c=window.crypto&&window.crypto.getRandomValues;
  if(!c) return Math.floor(Math.random()*n);
  var a=new Uint32Array(1), lim=Math.floor(4294967296/n)*n;
  do{window.crypto.getRandomValues(a);}while(a[0]>=lim);
  return a[0]%n;
}
function vibrate(p){try{if(P.sound&&navigator.vibrate) navigator.vibrate(p);}catch(e){}}

/* ---------- Verbesserte Sounds ---------- */
/* Master-Lautstärke + Limiter für alle Sounds */
function master(){
  if(!actx._m){
    var g=actx.createGain(); g.gain.value=2.6;
    var c=actx.createDynamicsCompressor();
    c.threshold.value=-14; c.knee.value=12; c.ratio.value=10; c.attack.value=0.003; c.release.value=0.15;
    g.connect(c); c.connect(actx.destination); actx._m=g;
  }
  return actx._m;
}
function playSound(type){
  if(!P.sound) return;
  try{
    var AC=window.AudioContext||window.webkitAudioContext; if(!actx&&AC) actx=new AC(); if(!actx) return;
    if(actx.state==='suspended') actx.resume();
    var now=actx.currentTime, sr=actx.sampleRate;

    function envGain(g, t0, a, h, rel, peak){
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(peak,0.0002), t0+a);
      if(h>0) g.gain.exponentialRampToValueAtTime(Math.max(peak*0.7,0.0002), t0+a+h);
      g.gain.exponentialRampToValueAtTime(0.0001, t0+a+h+rel);
    }

    function noiseBuf(len, decayPow){
      var n=Math.floor(sr*len), buf=actx.createBuffer(1,n,sr), d=buf.getChannelData(0);
      for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n, decayPow||1.5);
      return buf;
    }

    if(type==='wheel' || type==='tick'){
      // realistisches mechanisches Klicken (Holz/Plastik-Nocken)
      var click=actx.createBufferSource();
      var n=Math.floor(sr*0.035), buf=actx.createBuffer(1,n,sr), d=buf.getChannelData(0);
      for(var i=0;i<n;i++){
        var t=i/sr;
        var spike=Math.exp(-t*180)*(Math.random()*2-1);
        var body=Math.sin(2*Math.PI*(900+t*400)*t)*Math.exp(-t*90)*0.4;
        d[i]=(spike*0.7+body)*0.9;
      }
      click.buffer=buf;
      var bp=actx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=1400; bp.Q.value=1.2;
      var hp=actx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=400;
      var g=actx.createGain(); g.gain.value=0.55;
      click.connect(hp); hp.connect(bp); bp.connect(g); g.connect(master());
      click.start(now); click.stop(now+0.05);
    }else if(type==='buzz'){
      // Vibrations-Geräusch (kurzes tiefes Brummen)
      var bo=actx.createOscillator(), bo2=actx.createOscillator(), bg=actx.createGain(), bl=actx.createBiquadFilter();
      bo.type='sawtooth'; bo.frequency.value=135; bo2.type='square'; bo2.frequency.value=68;
      bl.type='lowpass'; bl.frequency.value=700; bl.Q.value=1.2;
      bg.gain.setValueAtTime(0.0001, now);
      bg.gain.exponentialRampToValueAtTime(0.5, now+0.006);
      bg.gain.setValueAtTime(0.5, now+0.045);
      bg.gain.exponentialRampToValueAtTime(0.0001, now+0.07);
      bo.connect(bl); bo2.connect(bl); bl.connect(bg); bg.connect(master());
      bo.start(now); bo2.start(now); bo.stop(now+0.08); bo2.stop(now+0.08);
    }else if(type==='coin'){
      // weiches Wurf-Huschen (Luft + leiser Metallklang)
      var whoosh=actx.createBufferSource();
      whoosh.buffer=noiseBuf(0.45, 1.8);
      var lp=actx.createBiquadFilter(); lp.type='lowpass';
      lp.frequency.setValueAtTime(800, now);
      lp.frequency.exponentialRampToValueAtTime(2800, now+0.12);
      lp.frequency.exponentialRampToValueAtTime(600, now+0.4);
      var wg=actx.createGain();
      envGain(wg, now, 0.05, 0.1, 0.32, 0.028);
      whoosh.connect(lp); lp.connect(wg); wg.connect(master());
      whoosh.start(now); whoosh.stop(now+0.5);
      // leiser Metall-Schimmer
      var o=actx.createOscillator(), og=actx.createGain();
      o.type='sine'; o.frequency.setValueAtTime(880, now);
      o.frequency.exponentialRampToValueAtTime(420, now+0.35);
      envGain(og, now+0.02, 0.04, 0.06, 0.28, 0.008);
      o.connect(og); og.connect(master());
      o.start(now); o.stop(now+0.45);
      // sanfter Landungs-Klick
      setTimeout(function(){ if(!P.sound) return; try{ var AC=window.AudioContext||window.webkitAudioContext; if(!actx&&AC)actx=new AC(); if(!actx)return; if(actx.state==='suspended')actx.resume(); var now=actx.currentTime,n=Math.floor(actx.sampleRate*0.025),buf=actx.createBuffer(1,n,actx.sampleRate),d=buf.getChannelData(0); for(var i=0;i<n;i++){var t=i/actx.sampleRate;d[i]=Math.exp(-t*200)*(Math.random()*2-1)*0.25;} var s=actx.createBufferSource(),g=actx.createGain(); s.buffer=buf; g.gain.value=0.2; s.connect(g); g.connect(master()); s.start(now);}catch(e){} }, 620);
    }else if(type==='trumpet'){
      // moderne kurze Fanfare (weniger Retro, weicher Brass-Charakter)
      var notes=[523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
      var times=[0, 0.12, 0.24, 0.38];
      var lens=[0.14, 0.14, 0.16, 0.42];
      for(var i=0;i<notes.length;i++){
        (function(freq, t0, len){
          var o1=actx.createOscillator(), o2=actx.createOscillator(), g=actx.createGain();
          var f=actx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=2400; f.Q.value=0.8;
          o1.type='sawtooth'; o2.type='triangle';
          o1.frequency.value=freq; o2.frequency.value=freq*2.01;
          o1.connect(f); o2.connect(f); f.connect(g); g.connect(master());
          var peak=i===3?0.09:0.06;
          envGain(g, now+t0, 0.02, len*0.35, len*0.55, peak);
          o1.start(now+t0); o2.start(now+t0);
          o1.stop(now+t0+len+0.05); o2.stop(now+t0+len+0.05);
        })(notes[i], times[i], lens[i]);
      }
    }else if(type==='alarm'){
      // lauter, durchdringender Timer-Alarm
      for(var i=0;i<5;i++){
        var t0=now+i*0.32;
        var o1=actx.createOscillator(), o2=actx.createOscillator(), g=actx.createGain();
        o1.type='square'; o2.type='sine';
        o1.frequency.value=880; o2.frequency.value=1320;
        o1.connect(g); o2.connect(g); g.connect(master());
        envGain(g, t0, 0.01, 0.12, 0.1, 0.22);
        o1.start(t0); o2.start(t0);
        o1.stop(t0+0.28); o2.stop(t0+0.28);
      }
    }
  }catch(e){}
}

/* Button-Vibration; ohne Vibrationsfunktion: Brumm-Geräusch als Ersatz */
document.addEventListener('click',function(e){
  if(!P.sound||!e.target.closest) return;
  if(!e.target.closest('button,[role=button],a[href],.chip,.tile,.widget,summary,[data-act],[data-sound-btn]')) return;
  if(navigator.vibrate) vibrate(12); else playSound('buzz');
},true);

function celebrate(){
  playSound('trumpet');
  vibrate(40);
  var box=$('confetti'); if(!box) return;
  box.innerHTML='';
  var colors=['#FF3B30','#FF9500','#FFCC00','#34C759','#007AFF','#AF52DE','#FF2D55','#5AC8FA'];
  for(var i=0;i<48;i++){
    var p=document.createElement('i');
    p.className='confetti-piece';
    p.style.left=(4+Math.random()*92)+'%';
    p.style.background=colors[i%colors.length];
    p.style.setProperty('--cx',((Math.random()-0.5)*160)+'px');
    p.style.animationDuration=(1.6+Math.random()*1.6)+'s';
    p.style.animationDelay=(Math.random()*0.35)+'s';
    p.style.width=(6+Math.random()*7)+'px';
    p.style.height=(9+Math.random()*11)+'px';
    p.style.borderRadius=(Math.random()>0.5?'2px':'50%');
    box.appendChild(p);
  }
  setTimeout(function(){if(box) box.innerHTML='';},3600);
}

/* ---------- Theme & Settings ---------- */
var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function applyTheme(mode){
  P.theme=mode; save();
  var isDark=mode==='dark'||(mode==='system'&&mq&&mq.matches);
  if(isDark) document.documentElement.setAttribute('data-theme','dark'); else document.documentElement.removeAttribute('data-theme');
  document.querySelectorAll('[data-theme-btn]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.themeBtn===mode));});
  if(cur==='tools'&&tTab==='qr') makeQR(P.qr.text);
  if(cur==='tools'&&tTab==='barcode') makeBarcode();
}
if(mq){var onMq=function(){if(P.theme==='system') applyTheme('system');}; if(mq.addEventListener) mq.addEventListener('change',onMq); else if(mq.addListener) mq.addListener(onMq);}
function applySound(){document.querySelectorAll('[data-sound-btn]').forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.soundBtn==='on')===P.sound));});}

/* ---------- Icons (klare, konsistente SVGs) ---------- */
var ICONS={
  calc:'<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/><line x1="8" y1="19" x2="16" y2="19"/></svg>',
  wheel:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="3" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="21" y2="12"/></svg>',
  coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c.8-1 2-1.5 3-1.5s2.2.5 3 1.5M9 14.5c.8 1 2 1.5 3 1.5s2.2-.5 3-1.5"/></svg>',
  dice:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/></svg>',
  lot:'<svg viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>',
  percent:'<svg viewBox="0 0 24 24"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
  split:'<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><path d="M3 21v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1"/><path d="M14 14.5a4 4 0 0 1 4 4V21"/><path d="M12 12v9"/></svg>',
  currency:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v12M15.5 9.5c-.7-1.2-2-2-3.5-2s-2.8.8-3.5 2M8.5 14.5c.7 1.2 2 2 3.5 2s2.8-.8 3.5-2"/></svg>',
  timer:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><polyline points="12 9 12 13 15 13"/><line x1="9" y1="2" x2="15" y2="2"/><line x1="12" y1="2" x2="12" y2="5"/></svg>',
  qr:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/><rect x="14" y="18" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/></svg>',
  barcode:'<svg viewBox="0 0 24 24"><path d="M3 5v14M6 5v14M8 5v14M11 5v14M13 5v14M17 5v14M19 5v14M21 5v14"/></svg>',
  translate:'<svg viewBox="0 0 24 24"><path d="M5 8l6 6"/><path d="M4 14l6-6 2-3"/><path d="M2 5h12"/><path d="M7 2v3"/><path d="M22 22l-5-10-5 10"/><path d="M14 18h6"/></svg>',
  ruler:'<svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21z"/><line x1="7" y1="13" x2="9" y2="15"/><line x1="10" y1="10" x2="12" y2="12"/><line x1="13" y1="7" x2="15" y2="9"/></svg>',
  note:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  stopwatch:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v2"/></svg>',
  calendar:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  db:'<svg viewBox="0 0 24 24"><path d="M12 3v10"/><path d="M8 8v5"/><path d="M16 6v7"/><path d="M4 12v3"/><path d="M20 11v4"/><path d="M2 19h20"/></svg>',
  level:'<svg viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="4" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
  live:'<svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v4"/><path d="M8 23h8"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2"/></svg>',
  scale:'<svg viewBox="0 0 24 24"><path d="M12 3v3"/><path d="M5 21h14l-1-8H6L5 21z"/><path d="M8 10h8"/><circle cx="12" cy="7" r="2"/><path d="M9 14h6"/></svg>'
};

/* ---------- Navigation ---------- */
var WIDGETS=[
  {id:'rechner',name:'Calculator',sub:'Scientific calculator',theme:'1',icon:ICONS.calc},
  {id:'zeit',name:'Time',sub:'Stopwatch · Timer · Date',theme:'8',icons:[ICONS.stopwatch,ICONS.timer,ICONS.calendar]},
  {id:'uebersetzer',name:'Translate',sub:'Text · Live interpreter · 40+ languages',theme:'7',icon:ICONS.translate},
  {id:'bilder',name:'Image Edit',sub:'Filters · Crop · Background',theme:'5',icon:ICONS.note},
  {id:'finanzen',name:'Finance',sub:'Percent · Tax · Split · Currency',theme:'3',icons:[ICONS.percent,ICONS.split,ICONS.currency]},
  {id:'tools',name:'Codes',sub:'QR · Barcode',theme:'4',icons:[ICONS.qr,ICONS.barcode]},
  {id:'zufall',name:'Random',sub:'Wheel · Coin flip',theme:'2',icons:[ICONS.wheel,ICONS.coin]},
  {id:'dbmeter',name:'Sensors',sub:'Sound · Level · Compass',theme:'1',icons:[ICONS.db,ICONS.level]}
];

function renderHome(){
  if(!P.usage||typeof P.usage!=='object') P.usage={};
  var sorted=WIDGETS.slice().sort(function(a,b){
    var ua=P.usage[a.id]||0, ub=P.usage[b.id]||0;
    if(ub!==ua) return ub-ua;
    return WIDGETS.indexOf(a)-WIDGETS.indexOf(b);
  });
  $('tiles').innerHTML=sorted.map(function(w,i){
    var iconHtml;
    if(w.icons&&w.icons.length){
      iconHtml='<div class="tile-icons">'+w.icons.map(function(svg){return '<div class="si">'+svg+'</div>';}).join('')+'</div>';
    }else{
      iconHtml='<div class="tile-icon">'+w.icon+'</div>';
    }
    return '<button class="tile t-'+w.theme+'" type="button" style="--i:'+i+'" data-wid="'+w.id+'">'+iconHtml+'<span><b>'+esc(widgetName(w.id))+'</b><small>'+esc(widgetSub(w.id))+'</small></span></button>';
  }).join('');
}
function setTab(which){
  $('tabHome').className='f-tab'+(which==='home'?' active':'');
  $('tabSettings').className='f-tab'+(which==='settings'?' active':'');
}
function hideAll(){['home','screen','settings','legal'].forEach(function(i){$(i).hidden=true;});}
function setFooterVisible(on){
  var f=document.querySelector('footer');
  var dock=document.getElementById('footerDock')||document.querySelector('.footer-dock');
  if(f){
    f.hidden=!on;
    if(on) f.classList.remove('tool-hidden');
    else f.classList.add('tool-hidden');
  }
  if(dock){
    dock.hidden=!on;
    if(on){
      dock.classList.remove('tool-hidden');
      dock.removeAttribute('hidden');
    }else{
      dock.classList.add('tool-hidden');
      dock.setAttribute('hidden','');
    }
  }
  var ac=document.querySelector('.app-container');
  if(ac){
    if(on) ac.classList.remove('tool-open');
    else ac.classList.add('tool-open');
  }
}

/* ---------- Trial + codes / Google Web App ---------- */
/* second trial system removed — using P.trialStart / gateAccess */
function showHome(){
  try{
    updateSubStatusUI();
    
    if(needsWelcome()){ showWelcome(); return; }
  }catch(e){}
  stopDbMeter(true);try{stopLevel();}catch(e){}try{stopCompass();}catch(e){}stopLive();cur=null;hideAll();var tb=document.querySelector('#screen .topbar'); if(tb) tb.style.display=''; $('home').hidden=false;setTab('home');setFooterVisible(true);renderHome(); var h=$('home'); if(h){h.classList.remove('fx-up'); void h.offsetWidth; h.classList.add('fx-up');}}
function showSettings(){
  
  stopDbMeter(true);try{stopLevel();}catch(e){}try{stopCompass();}catch(e){}stopLive();cur=null;hideAll();$('settings').hidden=false;setTab('settings');setFooterVisible(true); applyStaticUi(); updateLocStatus(); try{updateDesignStatusUI();}catch(e){} try{updateSubStatusUI();}catch(e){} try{renderTutorial();}catch(e){} var s=$('settings'); if(s){s.classList.remove('fx-up'); void s.offsetWidth; s.classList.add('fx-up');}}
function showLegal(kind){stopDbMeter(true);try{stopLevel();}catch(e){}try{stopCompass();}catch(e){}stopLive();cur=null;hideAll();$('legal').hidden=false;setTab('settings');setFooterVisible(false);renderLegal(kind);}
function go(id){
  if(!gateAccess()) return;
  if(!canUseTool(id)){
    try{ showPaywall(); }catch(e){}
    try{ toast(t('pay.upgrade_tool')); }catch(e){}
    return;
  }
  stopDbMeter(true);try{stopLevel();}catch(e){}try{stopCompass();}catch(e){}stopLive();
  hideAll();$('screen').hidden=false;setTab('');setFooterVisible(false);
  cur=id;
  if(!P.usage||typeof P.usage!=='object') P.usage={};
  P.usage[id]=(P.usage[id]||0)+1;
  save();
  var w=WIDGETS.filter(function(x){return x.id===id;})[0];
  $('stitle').textContent=w?widgetName(w.id):t('nav.app');
  if(id==='rechner') renderRechner();
  else if(id==='zufall') renderZufall();
  else if(id==='finanzen') renderFinanzen();
  else if(id==='tools') renderTools();
  else if(id==='bilder') renderBilder();
  else if(id==='uebersetzer') renderUebersetzer();
  else if(id==='zeit') renderZeit();
  else if(id==='dbmeter') renderDbMeter();
  /* Animate only tool content, never the top bar */
  fxIn('right');
}
$('tiles').addEventListener('click',function(e){var b=e.target.closest('[data-wid]');if(b){go(b.dataset.wid);}});
$('tabHome').addEventListener('click',function(){try{gateAccess();updateSubStatusUI();}catch(e){}
showHome();});
$('tabSettings').addEventListener('click',function(){showSettings();});
$('tabMic').addEventListener('click',function(){ if(voiceActive) stopMicVoice(); else startMicVoice(); });
$('back').addEventListener('click',function(){showHome();});
$('settings').addEventListener('click',function(e){
  var themeBtn=e.target.closest('[data-theme-btn]');
  if(themeBtn){ applyTheme(themeBtn.dataset.themeBtn); return; }
  var soundBtn=e.target.closest('[data-sound-btn]');
  if(soundBtn){ P.sound=soundBtn.dataset.soundBtn==='on'; save(); applySound(); return; }
  if(e.target.closest('#openImp')){ showLegal('imp'); return; }
  if(e.target.closest('#openPriv')){ showLegal('priv'); return; }
  if(e.target.closest('#resetAll')){
    var msg=t('set.confirm_delete');
    if(!window.confirm(msg)) return;
    try{
      localStorage.removeItem(KEY);
      localStorage.removeItem(OLD_KEY);
      try{ localStorage.removeItem('designTestMode'); localStorage.removeItem('platformOverride'); localStorage.removeItem('shortcut.trialStart'); localStorage.removeItem('shortcut.supported'); }catch(x){}
      Object.keys(localStorage).forEach(function(k){
        if(/^shortcut\./i.test(k)) try{ localStorage.removeItem(k); }catch(x){}
      });
    }catch(err){}
    try{ location.reload(); }catch(err){
      P=defaults(); applyTheme('system'); applySound(); applyUiLang(); showHome();
      toast(t('set.data_cleared'));
    }
    return;
  }
});
$('settings').addEventListener('change',function(e){
  if(e.target && e.target.id==='uiLangSelect'){
    var lang=String(e.target.value||'').toLowerCase().split('-')[0];
    if(!lang) return;
    applyDetectedLang(lang, 'manual', false);
  }
});
/* Also catch input for some mobile browsers */
document.addEventListener('change',function(e){
  if(e.target && e.target.id==='uiLangSelect'){
    var lang=String(e.target.value||'').toLowerCase().split('-')[0];
    if(lang) applyDetectedLang(lang, 'manual', false);
  }
});

/* ---------- Rechner ---------- */
var calcExpr='', calcHist='', calcEq=false, calcDeg=true;

var SEG_ICONS={
  level:'<svg viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="4" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
  compass:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="12 5 14 12 12 19 10 12" fill="currentColor" stroke="none" opacity=".85"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>',
  rad:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="6"/></svg>',
  coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10"/></svg>',
  calc:'<svg viewBox="0 0 24 24"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
  split:'<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><path d="M4 20v-1a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v1"/><path d="M16 14.5a3.5 3.5 0 0 1 3.5 3.5V20"/></svg>',
  fx:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v12M15 9.5c-.6-1-1.8-1.5-3-1.5s-2.4.5-3 1.5"/></svg>',
  timer:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><polyline points="12 9 12 13 15 13"/><line x1="9" y1="2" x2="15" y2="2"/></svg>',
  qr:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/></svg>',
  barcode:'<svg viewBox="0 0 24 24"><path d="M3 5v14M6 5v14M8 5v14M11 5v14M13 5v14M17 5v14M19 5v14M21 5v14"/></svg>',
  stop:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg>',
  date:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  len:'<svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21z"/></svg>',
  mass:'<svg viewBox="0 0 24 24"><path d="M12 3v3M8 21h8l-1-10H9L8 21z"/><circle cx="12" cy="8" r="2"/></svg>',
  vol:'<svg viewBox="0 0 24 24"><path d="M8 2h8l1 4H7L8 2z"/><path d="M7 6h10l-1 14H8L7 6z"/></svg>',
  temp:'<svg viewBox="0 0 24 24"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
  spd:'<svg viewBox="0 0 24 24"><path d="M12 14l4-8"/><circle cx="12" cy="14" r="8"/><path d="M12 10v4"/></svg>',
  ruler:'<svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21z"/><line x1="7" y1="13" x2="9" y2="15"/></svg>',
  spin:'<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7"/><polyline points="21 3 21 9 15 9"/></svg>',
  flip:'<svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 8l7-5 7 5"/><path d="M5 16l7 5 7-5"/></svg>',
  play:'<svg viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3" fill="currentColor" stroke="none"/></svg>',
  invert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none" opacity=".35"/></svg>',
  download:'<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  mic:'<svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
  speak:'<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 5a9 9 0 0 1 0 14"/></svg>',
  copy:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  translate:'<svg viewBox="0 0 24 24"><path d="M5 8l6 6"/><path d="M4 14l6-6 2-3"/><path d="M2 5h12"/><path d="M7 2v3"/><path d="M22 22l-5-10-5 10"/><path d="M14 18h6"/></svg>'
};
function segTabs(attr, items, sel){
  // items: [{id, label, icon}]
  return '<div class="seg-bar" role="tablist">'+items.map(function(it){
    return '<button class="seg-btn" type="button" data-'+attr+'="'+it.id+'"'+(sel===it.id?' aria-selected="true"':'')+' aria-label="'+esc(it.label)+'">'+(SEG_ICONS[it.icon]||'')+'<span class="seg-lab">'+esc(it.label)+'</span></button>';
  }).join('')+'</div>';
}

function group(inner, extraClass){return '<div class="group'+(extraClass?' '+extraClass:'')+'"><div class="group-pad">'+inner+'</div></div>';}
function groupTitle(t){return '<p class="group-title">'+esc(t)+'</p>';}
function groupFooter(t){return '<p class="group-footer">'+esc(t)+'</p>';}
function bottomActions(html){return '<div class="bottom-actions">'+html+'</div>';}

function iconBtn(id, icon, label, extraClass){
  return '<button class="btn '+(extraClass||'')+' icon-btn" type="button" id="'+id+'" aria-label="'+esc(label)+'">'+(SEG_ICONS[icon]||'')+'<span>'+esc(label)+'</span></button>';
}

var CALC_ICONS={
  bk:'<svg viewBox="0 0 24 24"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>',
  eq:'<svg viewBox="0 0 24 24"><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/></svg>',
  pl:'<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  mn:'<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  ml:'<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>',
  dv:'<svg viewBox="0 0 24 24"><circle cx="12" cy="6.5" r="1.4" fill="currentColor" stroke="none"/><line x1="5" y1="12" x2="19" y2="12"/><circle cx="12" cy="17.5" r="1.4" fill="currentColor" stroke="none"/></svg>'
};
var CALC_KEYS=[
  ['AC','C','util'],[CALC_ICONS.bk,'⌫','util'],['(','(','fn'],[')',')','fn'],
  ['sin','sin','fn'],['cos','cos','fn'],['tan','tan','fn'],['π','π','fn'],
  ['√','√','fn'],['log','log','fn'],['ln','ln','fn'],[CALC_ICONS.dv,'÷','op'],
  ['7','7',''],['8','8',''],['9','9',''],[CALC_ICONS.ml,'×','op'],
  ['4','4',''],['5','5',''],['6','6',''],[CALC_ICONS.mn,'−','op'],
  ['1','1',''],['2','2',''],['3','3',''],[CALC_ICONS.pl,'+','op'],
  ['%','%','fn'],['0','0',''],[',',',',''],[CALC_ICONS.eq,'=','op']
];
function evalExpr(src){
  var s=src.replace(/\s/g,'').replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt'), i=0;
  function fail(m){throw new Error(m||'Invalid expression');}
  function expr(){
    var r=term();
    while(s[i]==='+'||s[i]==='-'){var o=s[i++];var t=term();r=o==='+'?r+t:r-t;}
    return r;
  }
  function term(){
    var r=unary();
    for(;;){
      var c=s[i];
      if(c==='*'||c==='/'){
        i++; var u=unary();
        if(c==='/'){if(u===0) fail('Division by zero'); r=r/u;} else r=r*u;
      }else if(c==='('||(c&&/[a-z]/.test(c))){ r=r*power(); }
      else break;
    }
    return r;
  }
  function unary(){
    if(s[i]==='-'){i++;return -unary();}
    if(s[i]==='+'){i++;return unary();}
    return power();
  }
  function power(){
    var b=postfix();
    if(s[i]==='^'){i++;return Math.pow(b,unary());}
    return b;
  }
  function postfix(){
    var r=primary();
    while(s[i]==='%'){i++;r=r/100;}
    return r;
  }
  function primary(){
    var c=s[i];
    if(c==='('){i++;var v=expr();if(s[i]===')') i++;return v;}
    if(c&&/[a-z]/.test(c)){
      var m=/^[a-z]+/.exec(s.slice(i)); var name=m[0]; i+=name.length;
      if(name==='pi') return Math.PI;
      if(s[i]!=='(') fail();
      i++; var a=expr(); if(s[i]===')') i++;
      var k=calcDeg?Math.PI/180:1;
      switch(name){
        case 'sin': return Math.sin(a*k);
        case 'cos': return Math.cos(a*k);
        case 'tan':
          if(Math.abs(Math.cos(a*k))<1e-12) fail('Undefined');
          return Math.tan(a*k);
        case 'log': if(a<=0) fail('Invalid value'); return Math.log10(a);
        case 'ln': if(a<=0) fail('Invalid value'); return Math.log(a);
        case 'sqrt': if(a<0) fail('Square root of negative number'); return Math.sqrt(a);
      }
      fail();
    }
    var n=/^\d*\.?\d*/.exec(s.slice(i))[0];
    if(!n||n==='.') fail();
    i+=n.length; return parseFloat(n);
  }
  if(!s) return 0;
  var res=expr();
  if(i<s.length) fail();
  if(!isFinite(res)) fail('Result too large');
  return res;
}
function fmtNum(r){
  if(Math.abs(r)<1e-12) return '0';
  return String(parseFloat(r.toPrecision(12))).replace('.',',');
}
function calcRender(){
  var d=$('calcDisplay'); if(!d) return;
  var t=calcExpr||'0'; d.textContent=t;
  d.style.fontSize=t.length>22?'15px':t.length>14?'19px':t.length>9?'22px':'26px';
  $('calcHist').textContent=calcHist;
  $('degBtn').textContent=calcDeg?'DEG':'RAD';
}
function calcPreview(){
  calcHist='';
  if(/[+\-−×÷^%(]|sin|cos|tan|log|√/.test(calcExpr.replace(/^−/,''))){
    try{calcHist='= '+fmtNum(evalExpr(calcExpr));}catch(e){}
  }
}
function calcPress(v){
  var isOp=/^[+−×÷^]$/.test(v), isFn=/^(sin|cos|tan|log|ln|√)$/.test(v);
  if(v==='deg'){calcDeg=!calcDeg;calcPreview();calcRender();return;}
  if(v==='C'){calcExpr='';calcHist='';calcEq=false;calcRender();return;}
  if(v==='⌫'){
    if(calcEq){calcExpr='';calcHist='';calcEq=false;}
    else{
      var m=/(sin\(|cos\(|tan\(|log\()$/.exec(calcExpr);
      calcExpr=m?calcExpr.slice(0,-m[0].length):calcExpr.slice(0,-1);
      calcPreview();
    }
    calcRender();return;
  }
  if(v==='='){
    if(!calcExpr) return;
    try{
      var r=fmtNum(evalExpr(calcExpr));
      calcHist=calcExpr+' ='; calcExpr=r; calcEq=true;
    }catch(e){toast(e.message||'Invalid expression');}
    calcRender();pop('calcDisplay','bump');return;
  }
  if(calcEq){
    if(!isOp&&v!=='^'){calcExpr='';}
    calcEq=false;
  }
  var last=calcExpr.slice(-1);
  if(isOp){
    if(!calcExpr){ if(v==='−') calcExpr='−'; calcRender(); return; }
    if(/[+−×÷^]$/.test(calcExpr)){
      if(v==='−'&&/[×÷^]$/.test(calcExpr)) calcExpr+=v;
      else calcExpr=calcExpr.replace(/[+−×÷^]+$/,'')+v;
    }else if(last==='('&&v!=='−'){ /* ignorieren */ }
    else calcExpr+=v;
  }else if(isFn){
    calcExpr+=(v==='√'?'√':v)+'(';
  }else if(v===','){
    var seg=/[\d,]*$/.exec(calcExpr)[0];
    if(seg.indexOf(',')>-1) return;
    calcExpr+=(/\d$/.test(last)?',':'0,');
  }else if(v===')'){
    var open=(calcExpr.match(/\(/g)||[]).length, close=(calcExpr.match(/\)/g)||[]).length;
    if(open<=close||/[+−×÷^(,]$/.test(calcExpr)) return;
    calcExpr+=v;
  }else{
    calcExpr+=v;
  }
  if(calcExpr.length>60){calcExpr=calcExpr.slice(0,60);}
  calcPreview(); calcRender();
}
function renderRechner(){
  var keys=CALC_KEYS.map(function(k){
    var cls=k[2]==='op'?' class="op"':k[2]==='fn'?' class="fn"':k[2]==='util'?' class="util"':'';
    var label=k[1]==='⌫'?'Backspace':k[1]==='='?'Equals':k[1]==='C'?'Clear all':k[1];
    var content=k[0].indexOf('<svg')===0?k[0]:esc(k[0]);
    return '<button type="button" data-c="'+k[1]+'"'+cls+' aria-label="'+esc(label)+'">'+content+'</button>';
  }).join('');
  $('body').innerHTML='<div class="card card-calc"><div class="calc-disp"><div class="calc-top"><button type="button" class="mode" id="degBtn" data-c="deg" aria-label="Toggle angle mode">DEG</button><span id="calcHist" class="mono"></span></div><div id="calcDisplay">0</div></div><div class="calc-grid">'+keys+'</div></div>';
  calcRender();
}

/* ---------- Zufall & Spiele ---------- */
var zTab='rad', wheelOngle=0, spinning=false, coinRot=0, flipping=false, rolling=false;
var WSIZE=140, WCOLORS=['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEEAD','#D4A5A5','#FF9F43','#A29BFE'];
function renderZufall(tab){
  zTab=tab||zTab||'rad';
  if(zTab!=='rad'&&zTab!=='coin') zTab='rad';
  var tabs=segTabs('ztab',[{id:'rad',label:'Wheel',icon:'rad'},{id:'coin',label:'Coin',icon:'coin'}],zTab);
  var c='';
  if(zTab==='rad'){
    c=group(
      '<div class="stage-block"><div class="wheel-container"><canvas id="wheelCanvas" aria-label="Wheel"></canvas></div>'+
      '<div class="res-line" id="wheelRes" aria-live="polite">Spin!</div></div>'+
      '<div class="fld"><label for="wheel-input">Options</label><div class="inp"><input id="wheel-input" type="text" value="'+esc(P.wheelItems)+'" placeholder="e.g. Yes, No, Maybe"></div></div>'
    )+bottomActions(iconBtn('doSpin','spin','Spin'));
  }else{
    coinRot=0;
    c=group(
      '<div class="stage-block"><div class="coin-stage"><div class="coin-3d" id="coinEl">'+
      '<div class="coin-face coin-front" style="background-image:url(\''+COIN_KOPF+'\')"></div>'+
      '<div class="coin-face coin-back" style="background-image:url(\''+COIN_ZAHL+'\')"></div></div></div>'+
      '<div class="res-line" id="coinTxt" aria-live="polite">Ready</div></div>'
    )+bottomActions(iconBtn('doCoin','flip','Flip'));
  }
  $('body').innerHTML='<div class="card">'+tabs+c+histBlock('zufallHist')+'</div>';
  if(zTab==='rad') drawWheel(wheelOngle);
  renderHistList('zufallHist', zTab);
}

function dieHtml(n,v){var s='';for(var i=0;i<n;i++) s+='<span class="die">'+v+'</span>';return s;}
function getSectors(){return P.wheelItems.split(',').map(function(s){return s.trim();}).filter(Boolean);}
function drawWheel(angle){
  var canvas=$('wheelCanvas'); if(!canvas) return;
  var dpr=window.devicePixelRatio||1;
  if(canvas.width!==WSIZE*dpr){canvas.width=WSIZE*dpr;canvas.height=WSIZE*dpr;canvas.style.width=WSIZE+'px';canvas.style.height=WSIZE+'px';}
  var ctx=canvas.getContext('2d'), sectors=getSectors(); if(!sectors.length) sectors=['Empty'];
  var arc=TAU/sectors.length, c=WSIZE/2, r=c-6;
  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,WSIZE,WSIZE);
  ctx.save(); ctx.translate(c,c); ctx.rotate(angle);
  for(var i=0;i<sectors.length;i++){
    ctx.beginPath(); ctx.fillStyle=WCOLORS[i%WCOLORS.length]; ctx.moveTo(0,0);
    ctx.arc(0,0,r,i*arc,(i+1)*arc); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.rotate(i*arc+arc/2); ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillStyle='#1D1D1F'; ctx.font='bold 10px sans-serif';
    var t=sectors[i]; if(t.length>9) t=t.slice(0,8)+'…';
    ctx.fillText(t,r-8,0); ctx.restore();
  }
  ctx.restore();
  ctx.beginPath(); ctx.fillStyle='#FF3B30'; ctx.strokeStyle='#fff'; ctx.lineWidth=1.5;
  ctx.moveTo(c-7,0); ctx.lineTo(c+7,0); ctx.lineTo(c,14); ctx.closePath(); ctx.fill(); ctx.stroke();
}
function spin(){
  if(spinning) return;
  var sectors=getSectors(); if(sectors.length<2){toast('At least 2 options');return;}
  spinning=true; if($('doSpin')) $('doSpin').disabled=true; if($('wheelRes')) $('wheelRes').textContent='…';
  var n=sectors.length, arc=TAU/n, idx=rnd(n), jitter=(rnd(1000)/1000-.5)*arc*.7;
  var need=-Math.PI/2-((idx+.5)*arc+jitter);
  var from=wheelOngle, delta=mod(need-from,TAU)+TAU*(4+rnd(3)), start=null, dur=3200;
  var lastTick=-1;
  function step(ts){
    if(start===null) start=ts;
    var p=Math.min(1,(ts-start)/dur), ease=1-Math.pow(1-p,4);
    wheelOngle=from+delta*ease; drawWheel(wheelOngle);
    // Klick bei jedem Sektor-Übergang (wie echtes Glücksrad)
    var seg=Math.floor(mod(wheelOngle,TAU)/arc);
    if(seg!==lastTick){ lastTick=seg; playSound('tick'); }
    if(p<1){requestAnimationFrame(step);}
    else{
      wheelOngle=mod(from+delta,TAU); spinning=false; drawWheel(wheelOngle);
      if($('doSpin')) $('doSpin').disabled=false;
      if($('wheelRes')){$('wheelRes').textContent='Winner: '+sectors[idx];pop('wheelRes');}
      pushHistNow('zufallHist','Wheel', sectors[idx], sectors[idx], 'rad', {items:P.wheelItems, result:sectors[idx]});
      celebrate();
    }
  }
  requestAnimationFrame(step);
}
function flipCoin(){
  if(flipping) return; flipping=true; playSound('coin');
  var el=$('coinEl'), head=rnd(2)===0, target=head?0:180;
  if(el&&el.parentNode) pop(el.parentNode,'hop');
  coinRot=coinRot+1080+mod(target-mod(coinRot,360),360);
  if(el) el.style.transform='rotateY('+coinRot+'deg)';
  if($('coinTxt')) $('coinTxt').textContent='Flipping…';
  if($('doCoin')) $('doCoin').disabled=true;
  setTimeout(function(){
    flipping=false;
    if($('coinTxt')){$('coinTxt').textContent=head?'Heads':'Tails';pop('coinTxt');}
    pushHistNow('zufallHist','Coin', head?'Heads':'Tails', head?'Heads':'Tails', 'coin');
    if($('doCoin')) $('doCoin').disabled=false;
    celebrate();
  },1050);
}
function rollDice(){
  if(rolling) return; rolling=true; 
  var n=P.dice, t=0, vals=[];
  if($('doDice')) $('doDice').disabled=true;
  var iv=setInterval(function(){
    vals=[]; for(var i=0;i<n;i++) vals.push(rnd(6)+1);
    var cls=t>=7?'die pop':'die roll';
    var out=$('diceOut'); if(out) out.innerHTML=vals.map(function(v){return '<span class="'+cls+'">'+v+'</span>';}).join('');
    if(++t>=8){
      clearInterval(iv); rolling=false;
      var sum=vals.reduce(function(a,b){return a+b;},0);
      if($('diceSum')){$('diceSum').textContent=n>1?'Summe: '+sum:'Ergebnis: '+sum;pop('diceSum');}
      if($('doDice')) $('doDice').disabled=false;
       vibrate(30);
    }
  },60);
}

/* ---------- Finanzen ---------- */
var fTab='calc', fxPending={}, CURS=['EUR','USD','GBP','CHF','PLN','TRY','JPY','CZK','SEK','DKK'];
function ffld(label,key,mode,flex,ph){
  return '<div class="fld" style="flex:'+(flex||1)+'"><label for="f-'+key+'">'+label+'</label><div class="inp"><input id="f-'+key+'" type="text" inputmode="'+(mode||'decimal')+'" autocomplete="off" value="'+esc(P.fin[key])+'" placeholder="'+(ph||'')+'"></div></div>';
}
function chipGroup(attr,vals,sel,labels){
  return '<div class="chips">'+vals.map(function(v,i){return '<button type="button" class="chip" data-'+attr+'="'+v+'" aria-pressed="'+(String(sel)===String(v))+'">'+(labels?labels[i]:v)+'</button>';}).join('')+'</div>';
}
function curOpts(sel){return CURS.map(function(c){return '<option value="'+c+'"'+(c===sel?' selected':'')+'>'+c+'</option>';}).join('');}
function renderFinanzen(tab){
  fTab=tab||fTab||'calc';
  var tabs=segTabs('ftab',[{id:'calc',label:'Percent',icon:'calc'},{id:'split',label:'Split',icon:'split'},{id:'fx',label:'Currency',icon:'fx'}],fTab);
  var c='';
  if(fTab==='calc'){
    c=groupTitle('Percentage')+group(
      '<div class="row">'+ffld('Percent (%)','pc','decimal',1,'e.g. 15')+ffld('Value','val','decimal',1,'e.g. 80')+'</div>'+
      '<div class="out" id="pOut">–</div>'
    )+groupTitle('Sales tax')+group(
      chipGroup('fmode',['b2n','n2b'],P.fin.mode,['Gross → Net','Net → Gross'])+
      '<div class="row">'+ffld('Amount (€)','amt','decimal',1,'Amount')+
      '<div class="fld" style="flex:1"><label>Rate</label>'+chipGroup('frate',['19','7'],P.fin.rate,['19 %','7 %'])+'</div></div>'+
      '<div id="mOut"></div>'
    );
  }else if(fTab==='split'){
    c=groupTitle('Split bill')+group(
      '<div class="row">'+ffld('Bill (€)','bill','decimal',1,'Bill')+ffld('People','pers','numeric',1,'Count')+'</div>'+
      '<div class="fld"><label>Tip</label>'+chipGroup('ftip',['0','5','10','15'],P.fin.tip,['0 %','5 %','10 %','15 %'])+'</div>'+
      '<div id="tOut"></div>'
    );
  }else{
    c=groupTitle('Currency')+group(
      '<div class="row">'+ffld('Amount','cam','decimal',2,'Amount')+
      '<div class="fld" style="flex:1"><label for="f-cf">From</label><select id="f-cf">'+curOpts(P.fin.cf)+'</select></div>'+
      '<button type="button" class="mini" id="fxSwap" aria-label="Swap currencies">⇄</button>'+
      '<div class="fld" style="flex:1"><label for="f-ct">To</label><select id="f-ct">'+curOpts(P.fin.ct)+'</select></div></div>'+
      '<div class="out" id="cOut">–</div><div class="hint" id="cInfo"></div>'
    );
  }
  $('body').innerHTML='<div class="card">'+tabs+c+histBlock('finHist')+'</div>';
  updateFin();
}

function ensureHist(key){if(!Array.isArray(P[key])) P[key]=[];}
/** Commit history immediately (deduped). Used on blur / one-shot actions. */
function pushHistNow(key,title,detail,val,kind,data){
  ensureHist(key);
  if(!title && !val) return;
  var k=(kind||'')+'|'+title+'|'+val;
  if(P[key][0]&&P[key][0]._k===k) return;
  var entry={id:Date.now(),title:title,detail:detail||'',val:val,kind:kind||'',_k:k};
  if(data && typeof data==='object') entry.data=data;
  P[key].unshift(entry);
  if(P[key].length>40) P[key].length=40;
  save();
  renderHistList(key, kind);
}
/* Typing fields: history only on blur — do not call this while typing. */
function pushHist(key,title,detail,val,kind){ pushHistNow(key,title,detail,val,kind); }

function saveTransHist(){
  if(!P.trans||!P.trans.res||!String(P.trans.res).trim()) return;
  if(!P.trans.text||!String(P.trans.text).trim()) return;
  pushHistNow('transHist', P.trans.res, (LANGS[P.trans.from]||P.trans.from)+' → '+(LANGS[P.trans.to]||P.trans.to)+' · '+P.trans.text, (LANGS[P.trans.from]||'')+'→'+(LANGS[P.trans.to]||''), '', {
    text:P.trans.text, from:P.trans.from, to:P.trans.to, res:P.trans.res
  });
}
function saveQrHist(){
  var t=P.qr&&P.qr.text?String(P.qr.text).trim():'';
  if(!t) return;
  var short=t.length>40?t.slice(0,40)+'…':t;
  pushHistNow('qrHist','QR Code', short, short, '', {text:t});
}

function histCanOpen(key, h){
  if(!h) return false;
  if(key==='transHist') return !!(h.data&&h.data.text);
  if(key==='qrHist') return !!(h.data&&h.data.text) || !!(h.detail);
  if(key==='bcHist') return !!(h.data&&h.data.text) || !!(h.detail);
  if(key==='unitHist') return !!(h.data&&h.data.cat);
  if(key==='dateHist') return !!(h.data&&h.data.a&&h.data.b);
  if(key==='zufallHist') return h.kind==='rad' && !!(h.data&&h.data.items);
  if(key==='dbHist') return false;
  return !!(h.data);
}
function renderHistList(key, kindFilter){
  var el=$(key); if(!el) return;
  ensureHist(key);
  var list=P[key].filter(function(h){
    if(kindFilter) return (h.kind||'')===kindFilter;
    return true;
  }).slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
  if(!list.length){el.innerHTML='';return;}
  el.innerHTML=list.slice(0,15).map(function(h){
    var openBtn=histCanOpen(key,h)?'<button type="button" class="mini" data-hopen="'+key+'" data-hid="'+h.id+'">Open</button>':'';
    return '<div class="tm"><div class="tm-head"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis">'+esc(h.title)+'</span><span class="mono">'+esc(h.val)+'</span></div>'+
      (h.detail?'<div style="font-size:12px;color:var(--muted);margin:4px 0 6px;overflow-wrap:anywhere">'+esc(h.detail)+'</div>':'')+
      '<div class="tm-act">'+openBtn+'<button type="button" class="mini" data-hdel="'+key+'" data-hid="'+h.id+'">Delete</button></div></div>';
  }).join('');
}
function histBlock(key){
  return groupTitle('History')+'<div id="'+key+'"></div>';
}
function openHistEntry(key, id){
  var _n=Date.now(); if(openHistEntry._t && _n-openHistEntry._t<400) return; openHistEntry._t=_n;
  ensureHist(key);
  var h=(P[key]||[]).filter(function(x){return +x.id===+id;})[0];
  if(!h){toast('Entry not found');return;}
  var d=h.data||{};
  if(key==='transHist'){
    if(!d.text){toast('No data to open');return;}
    P.trans={text:d.text||'',from:d.from||'de',to:d.to||'en',res:d.res||''};
    save();
    trTab='text';
    renderUebersetzer('text');
    toast('Translation loaded');
    return;
  }
  if(key==='qrHist'){
    var txt=d.text||(h.detail||'');
    if(!txt){toast('No data to open');return;}
    P.qr={text:txt};
    save();
    renderTools('qr');
    toast('QR text loaded');
    return;
  }
  if(key==='bcHist'){
    var btxt=d.text||(h.detail||'');
    if(!btxt){toast('No data to open');return;}
    if(!P.bc) P.bc={text:'',fmt:'code128'};
    P.bc.text=btxt;
    P.bc.fmt=d.fmt||h.kind||'code128';
    save();
    renderTools('barcode');
    toast('Barcode loaded');
    return;
  }
  if(key==='unitHist'){
    if(!d.cat){toast('No data to open');return;}
    P.unit.cat=d.cat;
    P.unit.val=d.val!=null?String(d.val):'';
    if(!P.unit.sel) P.unit.sel={};
    if(d.from&&d.to) P.unit.sel[d.cat]=[d.from,d.to];
    save();
    renderEinheiten(d.cat);
    toast('Conversion loaded');
    return;
  }
  if(key==='dateHist'){
    if(!d.a||!d.b){toast('No data to open');return;}
    P.dd.a=d.a; P.dd.b=d.b; save();
    yTab='date';
    renderZeit('date');
    toast('Dates loaded');
    return;
  }
  if(key==='zufallHist'){
    if(h.kind==='rad'&&d.items!=null){
      P.wheelItems=String(d.items);
      save();
      zTab='rad';
      renderZufall('rad');
      toast('Wheel list loaded');
      return;
    }
    toast('Nothing to reopen');
    return;
  }
  if(key==='finHist'){
    if(!h.data){toast('No data to open');return;}
    var f=P.fin;
    if(h.type==='pct'){
      if(d.pc!=null) f.pc=String(d.pc);
      if(d.val!=null) f.val=String(d.val);
      save(); renderFinanzen('calc');
    }else if(h.type==='vat'){
      if(d.amt!=null) f.amt=String(d.amt);
      if(d.rate!=null) f.rate=String(d.rate);
      if(d.mode) f.mode=d.mode;
      save(); renderFinanzen('calc');
    }else if(h.type==='split'){
      if(d.bill!=null) f.bill=String(d.bill);
      if(d.pers!=null) f.pers=String(d.pers);
      if(d.tip!=null) f.tip=String(d.tip);
      save(); renderFinanzen('split');
    }else if(h.type==='fx'){
      if(d.cam!=null) f.cam=String(d.cam);
      if(d.cf) f.cf=d.cf;
      if(d.ct) f.ct=d.ct;
      save(); renderFinanzen('fx');
    }else{
      toast('Nothing to reopen'); return;
    }
    toast('Values loaded');
    return;
  }
  toast('Nothing to reopen');
}

function pushFinHist(type,title,detail,val,data){
  if(!P.finHist) P.finHist=[];
  var key=type+'|'+title+'|'+val;
  if(P.finHist[0]&&P.finHist[0]._k===key) return;
  var entry={id:Date.now(),type:type,title:title,detail:detail,val:val,_k:key};
  if(data && typeof data==='object') entry.data=data;
  P.finHist.unshift(entry);
  if(P.finHist.length>30) P.finHist.length=30;
  save();
  renderFinHist();
}
function saveFinHistFromCurrent(){
  var f=P.fin;
  if(fTab==='calc'){
    var p=N(f.pc), v=N(f.val);
    if(!isNaN(p)&&!isNaN(v)){
      pushFinHist('pct', p+' % of '+fmt(v), 'Percentage', fmt(v*p/100), {pc:f.pc,val:f.val});
    }
    var a=N(f.amt), r=parseFloat(f.rate);
    if(!isNaN(a)){
      var net,tax,gross;
      if(f.mode==='b2n'){gross=a;net=a/(1+r/100);tax=gross-net;}else{net=a;tax=a*r/100;gross=net+tax;}
      pushFinHist('vat', (f.mode==='b2n'?'Gross':'Net')+' '+fmt(a)+' € · '+r+' %', 'Tax', fmt(gross)+' €', {amt:f.amt,rate:f.rate,mode:f.mode});
    }
  } else if(fTab==='split'){
    var b=N(f.bill), pe=parseInt(f.pers,10), tip=parseFloat(f.tip);
    if(!isNaN(b)&&(pe>=1)){
      var total=b*(1+tip/100);
      pushFinHist('split', fmt(b)+' € · '+pe+' ppl · '+tip+' %', 'Split', fmt(total/pe)+' € / person', {bill:f.bill,pers:f.pers,tip:f.tip});
    }
  } else if(fTab==='fx'){
    var a=N(f.cam);
    if(isNaN(a)) return;
    if(f.cf===f.ct){ pushFinHist('fx', fmt(a)+' '+f.cf+' → '+f.ct, 'Currency', fmt(a)+' '+f.ct, {cam:f.cam,cf:f.cf,ct:f.ct}); return; }
    var key=f.cf+'>'+f.ct, c=P.fx[key];
    if(c) pushFinHist('fx', fmt(a)+' '+f.cf+' → '+f.ct, 'Currency', fmt(a*c.r)+' '+f.ct, {cam:f.cam,cf:f.cf,ct:f.ct});
  }
}
function renderFinHist(){
  var el=$('finHist'); if(!el) return;
  var list=(P.finHist||[]).filter(function(h){
    if(fTab==='calc') return h.type==='pct'||h.type==='vat';
    if(fTab==='split') return h.type==='split';
    if(fTab==='fx') return h.type==='fx';
    return true;
  });
  list=list.slice().sort(function(a,b){return (b.id||0)-(a.id||0);});
  if(!list.length){el.innerHTML='';return;}
  el.innerHTML=list.slice(0,15).map(function(h){
    var openBtn=h.data?'<button type="button" class="mini" data-hopen="finHist" data-hid="'+h.id+'">Open</button>':'';
    return '<div class="tm"><div class="tm-head"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis">'+esc(h.title)+'</span><span class="mono">'+esc(h.val)+'</span></div>'+
      '<div style="font-size:12px;color:var(--muted);margin:4px 0 6px">'+esc(h.detail||'')+'</div>'+
      '<div class="tm-act">'+openBtn+'<button type="button" class="mini" data-hdel="finHist" data-hid="'+h.id+'">Delete</button></div></div>';
  }).join('');
}
function updateFin(){
  var f=P.fin, el;
  if((el=$('pOut'))){
    var p=N(f.pc), v=N(f.val);
    if(!isNaN(p)&&!isNaN(v)){
      var res=fmt(v*p/100);
      el.textContent='= '+res;
    }else el.textContent='–';
  }
  if((el=$('mOut'))){
    var a=N(f.amt), r=parseFloat(f.rate);
    if(isNaN(a)) el.innerHTML='<div class="out">–</div>';
    else{
      var net,tax,gross;
      if(f.mode==='b2n'){gross=a;net=a/(1+r/100);tax=gross-net;}else{net=a;tax=a*r/100;gross=net+tax;}
      el.innerHTML='<div class="out-line"><span>Net</span><b>'+fmt(net)+' €</b></div><div class="out-line"><span>VAT ('+r+' %)</span><b>'+fmt(tax)+' €</b></div><div class="out-line"><span>Gross</span><b>'+fmt(gross)+' €</b></div>';
    }
  }
  if((el=$('tOut'))){
    var b=N(f.bill), pe=parseInt(f.pers,10), tip=parseFloat(f.tip);
    if(isNaN(b)||!(pe>=1)) el.innerHTML='<div class="out">–</div>';
    else{
      var total=b*(1+tip/100);
      el.innerHTML='<div class="out-line"><span>Total incl. tip</span><b>'+fmt(total)+' €</b></div><div class="out-line"><span>Per person</span><b>'+fmt(total/pe)+' €</b></div>';
    }
  }
  if($('cOut')) updateFx();
  renderFinHist();
}
function updateFx(){
  var out=$('cOut'), info=$('cInfo'); if(!out) return;
  var f=P.fin, a=N(f.cam);
  if(isNaN(a)){out.textContent='–';info.textContent='';return;}
  if(f.cf===f.ct){out.textContent=fmt(a)+' '+f.ct;info.textContent='';return;}
  var key=f.cf+'>'+f.ct, c=P.fx[key], fresh=c&&Date.now()-c.t<6*3600*1000;
  if(c){var fxv=fmt(a*c.r)+' '+f.ct;out.textContent=fxv;info.textContent='1 '+f.cf+' = '+c.r.toLocaleString('en-US',{maximumFractionDigits:5})+' '+f.ct+' · as of '+c.d+(fresh?'':' (updating…)');}
  else{out.textContent='…';info.textContent='Loading rate…';}
  if(!fresh&&!fxPending[key]){
    fxPending[key]=true; var _cf=f.cf, _ct=f.ct;
    fetch('https://api.frankfurter.app/latest?from='+_cf+'&to='+_ct)
      .then(function(r){if(!r.ok) throw new Error('http');return r.json();})
      .then(function(d){
        var rate=d&&d.rates&&d.rates[_ct];
        if(typeof rate!=='number') throw new Error('rate');
        P.fx[key]={r:rate,t:Date.now(),d:d.date||''}; save();
      })
      .catch(function(){
        if(!P.fx[key]&&$('cInfo')){$('cOut').textContent='–';$('cInfo').textContent='Rate unavailable (offline?)';}
        else if($('cInfo')){$('cInfo').textContent+=' – update failed';}
      })
      .then(function(){fxPending[key]=false; if($('cOut')&&P.fx[key]) updateFx();});
  }
}

/* ---------- Tools ---------- */
var tTab='qr', qrTimer=null, bcTimer=null, trTimer=null, trReq=0;
var LANGS={de:'German',en:'English',fr:'French',es:'Spanish',it:'Italian',pl:'Polish',tr:'Turkish',pt:'Portuguese',nl:'Dutch',ru:'Russian',zh:'Chinese',ja:'Japanese',ko:'Korean',ar:'Arabic',hi:'Hindi',sv:'Swedish',cs:'Czech',el:'Greek',hu:'Hungarian',ro:'Romanian',uk:'Ukrainian',vi:'Vietnamese',id:'Indonesian',th:'Thai',he:'Hebrew',da:'Danish',fi:'Finnish',no:'Norwegian',sk:'Slovak',bg:'Bulgarian',hr:'Croatian',sr:'Serbian',lt:'Lithuanian',lv:'Latvian',et:'Estonian'};
/* ---------- UI i18n ---------- */
var UI_EN = {
  "nav.home": "Home",
  "nav.settings": "Settings",
  "nav.back": "Back",
  "nav.app": "App",
  "w.rechner": "Calculator",
  "w.rechner.sub": "Scientific calculator",
  "w.zeit": "Time",
  "w.zeit.sub": "Stopwatch · Timer · Date",
  "w.uebersetzer": "Translate",
  "w.uebersetzer.sub": "Text · Live interpreter · 40+ languages",
  "w.bilder": "Image Edit",
  "w.bilder.sub": "Filters · Crop · Background",
  "w.finanzen": "Finance",
  "w.finanzen.sub": "Percent · Tax · Split · Currency",
  "w.tools": "Codes",
  "w.tools.sub": "QR · Barcode",
  "w.zufall": "Random",
  "w.zufall.sub": "Wheel · Coin flip",
  "w.dbmeter": "Sensors",
  "w.dbmeter.sub": "Sound · Level · Compass",
  "set.title": "Settings",
  "set.appearance": "APPEARANCE",
  "set.system": "System",
  "set.dark": "Dark",
  "set.light": "Light",
  "set.sound": "SOUND & HAPTICS",
  "set.on": "On",
  "set.off": "Off",
  "set.install": "INSTALL",
  "set.install_btn": "Install app",
  "set.language": "LANGUAGE",
  "set.preferred": "Preferred language",
  "set.detect": "Detect from browser",
  "set.lang_hint": "Choose a language — all app texts will update.",
  "set.data": "DATA",
  "set.delete": "Delete all saved data",
  "set.legal": "LEGAL",
  "set.legal_notice": "Legal notice",
  "set.privacy": "Privacy",
  "set.info": "INFO",
  "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · some features need internet (Translate, QR, rates, fonts).",
  "nav.mic": "Mic",
  "set.subscription": "SUBSCRIPTION",
  "set.sub_intro": "Free trial, then unlock with a code for full access on this device.",
  "set.sub_start": "Start free trial · 3 days",
  "set.sub_bmc": "Manage subscription",
  "pay.need_lemon_urls": "Set GATE.webAppUrl or GATE.orderUrl in the config.",
  "pay.after_checkout": "Finish checkout, then return and tap Unlock — or enter your license key.",
  "set.sub_unlock": "I’ve supported — unlock",
  "set.sub_manage": "Manage access",
  "set.sub_manage_hint": "Access is stored only on this device. Clearing app data resets trial & unlock.",
  "set.sub_show_paywall": "Show unlock screen",
  "set.sub_reset": "Remove unlock (this device)",
  "set.sub_status_premium": "Premium · full access",
  "set.sub_status_trial": "Free trial · {0} day(s) left",
  "set.sub_status_none": "Not started",
  "set.sub_status_locked": "Locked · support required",
  "set.sub_detail_premium": "Thank you for supporting Shortcut Plus.",
  "set.sub_detail_days": "{0} day(s) remaining on this device.",
  "set.sub_detail_hours": "{0} hour(s) remaining on this device.",
  "set.sub_detail_none": "Start the free 3-day trial to use all tools.",
  "set.sub_detail_locked": "Trial ended · unlock to stay ad-free.",
  "set.sub_plans": "Manage subscription",
  "set.sub_cancel": "Cancel subscription",
  "set.sub_countdown": "Trial ends in {0}",
  "pay.badge": "Keep it ad-free",
  "pay.title": "Unlock forever",
  "pay.text": "Your trial ended. Unlock everything forever for €0.49 once — no subscription.",
  "pay.monthly": "Monthly",
  "pay.yearly": "Yearly",
  "pay.lifetime": "Lifetime",
  "pay.per_month": "/ month",
  "pay.per_year": "/ year",
  "pay.once": " one-time",
  "pay.popular": "Most popular",
    "pay.subscribe": "Unlock now",
  "pay.choose_mini": "Subscribe",
  "pay.choose_basic": "Unlock",
  "pay.hint_plans": "Enter your code to unlock forever.",
  "pay.code_title": "Enter voucher code",
  "pay.code_lead": "Enter your code to unlock forever.",
  "pay.code_lead_plan": "Enter your {0} code.",
  "pay.code_label": "Voucher code",
  "pay.redeem": "Redeem",
  "pay.back_plans": "Back to plans",
"pay.bmc_hint": "Unlock with a code · ad-free · no account.",
  "pay.cancel_open": "Manage billing",
  "pay.continue": "Choose plan",
  "pay.open_bmc": "Continue to secure checkout",
  "pay.unlock": "I’ve paid — unlock now",
  "pay.pick": "Please select a plan",
  "pay.thanks": "Unlocked — thank you!",
  "pay.note_free": "Calculator · Time · Random — always free",
  "pay.note_mini": "No barcode, live translate or image editor",
  "pay.note_plus": "Every tool unlocked · ad-free",
  "pay.need_plus": "Needs Basic or Lifetime",
  "pay.note_prem": "Everything · sensors · image editor · live",
  "pay.note_prem_y": "~2 months free vs monthly",
  "pay.upgrade_tool": "This tool needs Mini or Premium",
  "pay.text": "Stay ad-free. Free tools stay free — upgrade only for more.",

  "pay.cancel_title": "Manage subscription",
  "pay.cancel_text": "Manage access via your code provider or contact support.",
  "pay.cancel_open": "Manage billing",
  "pay.cancel_back": "Back",
  "pay.preview_text": "Current plans — overview:",
  "pay.preview_foot": "Cancel or change billing in the customer portal.",
  "welcome.badge": "3 days free · Ad-free",
  "welcome.title": "All tools. Zero ads.",
  "welcome.text": "Try free for 3 days — then unlock forever for €0.49 once. No subscription.",
  "welcome.start": "Start free · 3 days",
  "welcome.foot": "Unlock with a code · one-time · no account.",


  "set.tutorial": "TUTORIAL: SIDE KEY → APP",
  "set.data_cleared": "Data cleared",
  "set.confirm_delete": "Really delete all saved data?",
  "set.lang_ready": "Language: {0} · UI updated",
  "set.lang_fail": "Could not detect language",
  "set.lang_current": "Current: {0}. Translator: {1} → {2}.",
  "set.lang_none": "No language set yet. Choose one below or detect from browser.",
  "common.history": "History",
  "common.start": "Start",
  "common.stop": "Stop",
  "common.reset": "Reset",
  "common.resume": "Resume",
  "common.save": "Save",
  "common.cancel": "Cancel",
  "common.delete": "Delete",
  "common.edit": "Edit",
  "common.copy": "Copy",
  "common.copied": "Copied",
  "common.copy_fail": "Copy failed",
  "common.download": "Download",
  "common.from": "From",
  "common.to": "To",
  "common.value": "Value",
  "common.options": "Options",
  "common.content": "Content",
  "common.result": "Result",
  "common.ready": "Ready",
  "common.spin": "Spin",
  "common.flip": "Flip",
  "common.generate": "Generate new",
  "common.length": "Length",
  "common.characters": "characters",
  "common.minutes": "Minutes",
  "common.lap": "Lap",
  "common.laps": "Laps",
  "common.swap": "Swap",
  "common.convert": "Convert",
  "common.log": "Log",
  "common.speak": "Speak",
  "common.dictate": "Dictate",
  "common.translation": "Translation",
  "common.enter_text": "Enter text",
  "common.enter_value": "Enter value…",
  "common.enter_link": "Enter link or text…",
  "common.no_notes": "No notes.",
  "common.new_note": "New note",
  "common.edit_note": "Edit note",
  "common.save_note": "Save note",
  "common.save_changes": "Save changes",
  "common.note_deleted": "Note deleted",
  "common.please_enter": "Please enter something first",
  "common.password_copied": "Password copied",
  "common.strength": "Strength",
  "common.weak": "Weak",
  "common.medium": "Medium",
  "common.strong": "Strong",
  "common.very_strong": "Very strong",
  "common.bits": "bits",
  "common.pw_hint": "Without easily confused characters (l, I, O, 0, 1).",
  "common.at_least_one": "At least one character type required",
  "tab.stopwatch": "Stopwatch",
  "tab.timer": "Timer",
  "tab.date": "Date",
  "tab.wheel": "Wheel",
  "tab.coin": "Coin",
  "tab.qr": "QR",
  "tab.barcode": "Barcode",
  "tab.text": "Text",
  "tab.live": "Live",
  "tab.sound": "Sound",
  "tab.level": "Level",
  "tab.calc": "Percent",
  "tab.split": "Split",
  "tab.fx": "Currency",
  "tab.len": "Length",
  "tab.mass": "Mass",
  "tab.vol": "Volume",
  "tab.temp": "Temp",
  "tab.spd": "Speed",
  "tab.ruler": "Ruler",
  "calc.deg": "DEG",
  "calc.rad": "RAD",
  "zeit.date_range": "Date range",
  "zeit.weeks": "Weeks",
  "zeit.calendar": "Calendar",
  "zeit.weekday": "Weekday of “To”",
  "zeit.day": "day",
  "zeit.days": "days",
  "zeit.to_before": "“To” is before “From”.",
  "ruler.hint": "Align the edge with the screen edge · scale in cm",
  "coin.heads": "Heads",
  "coin.tails": "Tails",
  "wheel.spin": "Spin!",
  "wheel.placeholder": "e.g. Yes, No, Maybe",
  "db.sound_level": "Sound level",
  "db.peak": "Peak",
  "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.",
  "db.quiet": "Quiet / silence",
  "db.soft": "Soft speech / quiet room",
  "db.normal": "Normal conversation",
  "db.loud": "Loud / music nearby",
  "db.very_loud": "Very loud – protect your hearing",
  "db.mic_denied": "Microphone permission denied",
  "db.mic_unsupported": "Microphone not supported",
  "db.nothing_log": "Nothing to log",
  "level.title": "Spirit level",
  "level.tap": "Tap Start and allow motion access",
  "level.hold": "Level · hold steady",
  "level.almost": "Almost level",
  "level.left": "Tilt left",
  "level.right": "Tilt right",
  "level.stopped": "Stopped",
  "level.denied": "Motion permission denied",
  "level.failed": "Motion permission failed",
  "level.unsupported": "Orientation sensor not supported",
  "level.not_supported": "Not supported on this device",
  "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.",
  "level.pitch": "Pitch (β)",
  "level.roll": "Roll (γ)",
  "level.move": "Move phone to level…",
  "trans.source": "Source language",
  "trans.target": "Target language",
  "trans.person_a": "Person A",
  "trans.person_b": "Person B",
  "qr.text_or_link": "Text or link",
  "fin.percent": "Percent",
  "fin.tax": "Tax",
  "fin.split_bill": "Split bill",
  "fin.currency": "Currency",
  "unit.align": "Align the edge with the screen edge · scale in cm"
};
var UI_DE = {
  "nav.home": "Start",
  "nav.settings": "Einstellungen",
  "nav.back": "Zurück",
  "nav.app": "App",
  "w.rechner": "Rechner",
  "w.rechner.sub": "Wissenschaftlicher Taschenrechner",
  "w.zeit": "Zeit",
  "w.zeit.sub": "Stoppuhr · Timer · Datum",
  "w.uebersetzer": "Übersetzer",
  "w.uebersetzer.sub": "Text · Live-Dolmetscher · 40+ Sprachen",
  "w.bilder": "Bildbearbeitung",
  "w.bilder.sub": "Filter · Zuschneiden · Hintergrund",
  "w.finanzen": "Finanzen",
  "w.finanzen.sub": "Prozent · Steuer · Teilen · Währung",
  "w.tools": "Codes",
  "w.tools.sub": "QR · Barcode",
  "w.zufall": "Zufall",
  "w.zufall.sub": "Glücksrad · Münzwurf",
  "w.dbmeter": "Sensoren",
  "w.dbmeter.sub": "Lautstärke · Wasserwaage · Kompass",
  "set.title": "Einstellungen",
  "set.appearance": "DARSTELLUNG",
  "set.system": "System",
  "set.dark": "Dunkel",
  "set.light": "Hell",
  "set.sound": "TON & HAPTIK",
  "set.on": "An",
  "set.off": "Aus",
  "set.install": "INSTALLIEREN",
  "set.install_btn": "App installieren",
  "set.language": "SPRACHE",
  "set.preferred": "Bevorzugte Sprache",
  "set.detect": "Aus Browser erkennen",
  "set.lang_hint": "Sprache wählen — alle Texte der App werden angepasst.",
  "set.data": "DATEN",
  "set.delete": "Alle gespeicherten Daten löschen",
  "set.legal": "RECHTLICHES",
  "set.legal_notice": "Impressum",
  "set.privacy": "Datenschutz",
  "set.info": "INFO",
  "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · einige Funktionen brauchen Internet (Übersetzer, QR, Kurse, Fonts).",
  "nav.mic": "Mikro",
  "set.subscription": "ABO",
  "set.sub_intro": "Kostenlos testen, danach mit Code freischalten.",
  "set.sub_start": "Kostenlos testen · 3 Tage",
  "set.sub_bmc": "Abo verwalten",
  "pay.need_lemon_urls": "Set GATE.webAppUrl or GATE.orderUrl in the config.",
  "pay.after_checkout": "Finish checkout, then return and tap Unlock — or enter your license key.",
  "set.sub_unlock": "Bereits unterstützt — freischalten",
  "set.sub_manage": "Zugriff verwalten",
  "set.sub_manage_hint": "Der Zugriff wird nur auf diesem Gerät gespeichert. App-Daten löschen setzt Test & Freischaltung zurück.",
  "set.sub_show_paywall": "Freischalt-Fenster zeigen",
  "set.sub_reset": "Freischaltung entfernen (dieses Gerät)",
  "set.sub_status_premium": "Premium · voller Zugriff",
  "set.sub_status_trial": "Testphase · noch {0} Tag(e)",
  "set.sub_status_none": "Nicht gestartet",
  "set.sub_status_locked": "Gesperrt · Unterstützung nötig",
  "set.sub_detail_premium": "Danke für die Unterstützung von Shortcut Plus.",
  "set.sub_detail_days": "Noch {0} Tag(e) auf diesem Gerät.",
  "set.sub_detail_hours": "Noch {0} Stunde(n) auf diesem Gerät.",
  "set.sub_detail_none": "Starte die 3-Tage-Testphase, um alle Tools zu nutzen.",
  "set.sub_detail_locked": "Testphase vorbei · freischalten für werbefreien Zugang.",
  "set.sub_plans": "Abo verwalten",
  "set.sub_cancel": "Abo kündigen",
  "set.sub_countdown": "Testphase endet in {0}",
  "pay.badge": "Weiter werbefrei",
  "pay.title": "Freischalten",
  "pay.text": "Testphase vorbei. Einmalig €0,49 — danach dauerhaft alle Tools, werbefrei.",
  "pay.monthly": "Monatlich",
  "pay.yearly": "Jährlich",
  "pay.lifetime": "Dauerhaft",
  "pay.per_month": "/ Monat",
  "pay.per_year": "/ Jahr",
  "pay.once": " einmalig",
  "pay.popular": "Beliebteste Wahl",
    "pay.subscribe": "Jetzt freischalten",
  "pay.choose_mini": "Abonnieren",
  "pay.choose_basic": "Freischalten",
  "pay.hint_plans": "Code eingeben und dauerhaft freischalten.",
  "pay.code_title": "Gutscheincode eingeben",
  "pay.code_lead": "Code eingeben und dauerhaft freischalten.",
  "pay.code_lead_plan": "Code für {0} eingeben.",
  "pay.code_label": "Gutscheincode",
  "pay.redeem": "Einlösen",
  "pay.back_plans": "Zurück zu den Plänen",
"pay.bmc_hint": "Freischalten mit Code · werbefrei.",
  "pay.need_lemon_urls": "GATE.webAppUrl oder GATE.orderUrl in der Config setzen.",
  "pay.after_checkout": "Checkout abschließen, dann hier freischalten — oder Lizenzschlüssel eingeben.",
  "pay.continue": "Plan wählen",
  "pay.open_bmc": "Continue to secure checkout",
  "pay.unlock": "Bezahlt — jetzt freischalten",
  "pay.pick": "Bitte einen Plan wählen",
  "pay.thanks": "Freigeschaltet — danke!",
  "pay.note_free": "Rechner · Zeit · Zufall — immer gratis",
  "pay.note_mini": "Ohne Barcode, Live-Übersetzung & Bildbearbeitung",
  "pay.note_plus": "Every tool unlocked · ad-free",
  "pay.need_plus": "Needs Basic or Lifetime",
  "pay.note_prem": "Alles · Sensoren · Bild-Editor · Live",
  "pay.note_prem_y": "Ca. 2 Monate geschenkt vs. Monat",
  "pay.upgrade_tool": "Dieses Tool braucht Mini oder Premium",
  "pay.text": "Werbefrei bleiben. Gratis-Tools bleiben frei — Upgrade nur für mehr.",

  "pay.cancel_title": "Abo verwalten",
  "pay.cancel_text": "Zugang über deinen Code-Anbieter verwalten oder Support kontaktieren.",
  "pay.cancel_open": "Abo verwalten",
  "pay.cancel_back": "Zurück",
  "welcome.badge": "3 Tage gratis · Werbefrei",
  "welcome.title": "Alle Tools. Null Werbung.",
  "welcome.text": "3 Tage testen — danach einmalig €0,49 und du hast alles dauerhaft. Kein Abo.",
  "welcome.start": "Gratis starten · 3 Tage",
  "welcome.foot": "Mit Code freischalten · einmalig · kein Account.",


  "set.tutorial": "TUTORIAL: SEITENTASTE → APP",
  "set.data_cleared": "Daten gelöscht",
  "set.confirm_delete": "Wirklich alle gespeicherten Daten löschen?",
  "set.lang_ready": "Sprache: {0} · Oberfläche aktualisiert",
  "set.lang_fail": "Sprache konnte nicht erkannt werden",
  "set.lang_current": "Aktuell: {0}. Übersetzer: {1} → {2}.",
  "set.lang_none": "Noch keine Sprache gesetzt. Unten wählen oder aus dem Browser erkennen.",
  "common.history": "Verlauf",
  "common.start": "Start",
  "common.stop": "Stopp",
  "common.reset": "Zurücksetzen",
  "common.resume": "Weiter",
  "common.save": "Speichern",
  "common.cancel": "Abbrechen",
  "common.delete": "Löschen",
  "common.edit": "Bearbeiten",
  "common.copy": "Kopieren",
  "common.copied": "Kopiert",
  "common.copy_fail": "Kopieren fehlgeschlagen",
  "common.download": "Download",
  "common.from": "Von",
  "common.to": "Nach",
  "common.value": "Wert",
  "common.options": "Optionen",
  "common.content": "Inhalt",
  "common.result": "Ergebnis",
  "common.ready": "Bereit",
  "common.spin": "Drehen",
  "common.flip": "Werfen",
  "common.generate": "Neu generieren",
  "common.length": "Länge",
  "common.characters": "Zeichen",
  "common.minutes": "Minuten",
  "common.lap": "Runde",
  "common.laps": "Runden",
  "common.swap": "Tauschen",
  "common.convert": "Umrechnen",
  "common.log": "Speichern",
  "common.speak": "Vorlesen",
  "common.dictate": "Diktieren",
  "common.translation": "Übersetzung",
  "common.enter_text": "Text eingeben",
  "common.enter_value": "Wert eingeben…",
  "common.enter_link": "Link oder Text eingeben…",
  "common.no_notes": "Keine Notizen.",
  "common.new_note": "Neue Notiz",
  "common.edit_note": "Notiz bearbeiten",
  "common.save_note": "Notiz speichern",
  "common.save_changes": "Änderungen speichern",
  "common.note_deleted": "Notiz gelöscht",
  "common.please_enter": "Bitte zuerst etwas eingeben",
  "common.password_copied": "Passwort kopiert",
  "common.strength": "Stärke",
  "common.weak": "Schwach",
  "common.medium": "Mittel",
  "common.strong": "Stark",
  "common.very_strong": "Sehr stark",
  "common.bits": "Bits",
  "common.pw_hint": "Ohne leicht verwechselbare Zeichen (l, I, O, 0, 1).",
  "common.at_least_one": "Mindestens eine Zeichenart erforderlich",
  "tab.stopwatch": "Stoppuhr",
  "tab.timer": "Timer",
  "tab.date": "Datum",
  "tab.wheel": "Rad",
  "tab.coin": "Münze",
  "tab.qr": "QR",
  "tab.barcode": "Barcode",
  "tab.text": "Text",
  "tab.live": "Live",
  "tab.sound": "Ton",
  "tab.level": "Waage",
  "tab.calc": "Prozent",
  "tab.split": "Teilen",
  "tab.fx": "Währung",
  "tab.len": "Länge",
  "tab.mass": "Masse",
  "tab.vol": "Volumen",
  "tab.temp": "Temp.",
  "tab.spd": "Tempo",
  "tab.ruler": "Lineal",
  "calc.deg": "DEG",
  "calc.rad": "RAD",
  "zeit.date_range": "Zeitraum",
  "zeit.weeks": "Wochen",
  "zeit.calendar": "Kalender",
  "zeit.weekday": "Wochentag von „Bis“",
  "zeit.day": "Tag",
  "zeit.days": "Tage",
  "zeit.to_before": "„Bis“ liegt vor „Von“.",
  "ruler.hint": "Kante an den Bildschirmrand legen · Maßstab in cm",
  "coin.heads": "Kopf",
  "coin.tails": "Zahl",
  "wheel.spin": "Drehen!",
  "wheel.placeholder": "z. B. Ja, Nein, Vielleicht",
  "db.sound_level": "Lautstärke",
  "db.peak": "Spitze",
  "db.hint_start": "Relativer Pegel (nicht kalibriert). Start und Mikrofon erlauben.",
  "db.quiet": "Leise / Stille",
  "db.soft": "Leises Sprechen / ruhiger Raum",
  "db.normal": "Normale Unterhaltung",
  "db.loud": "Laut / Musik in der Nähe",
  "db.very_loud": "Sehr laut – Gehör schützen",
  "db.mic_denied": "Mikrofon-Berechtigung verweigert",
  "db.mic_unsupported": "Mikrofon nicht unterstützt",
  "db.nothing_log": "Nichts zu speichern",
  "level.title": "Wasserwaage",
  "level.tap": "Start tippen und Bewegungszugriff erlauben",
  "level.hold": "Waagerecht · ruhig halten",
  "level.almost": "Fast waagerecht",
  "level.left": "Nach links neigen",
  "level.right": "Nach rechts neigen",
  "level.stopped": "Gestoppt",
  "level.denied": "Bewegungs-Berechtigung verweigert",
  "level.failed": "Bewegungs-Berechtigung fehlgeschlagen",
  "level.unsupported": "Lagesensor nicht unterstützt",
  "level.not_supported": "Auf diesem Gerät nicht unterstützt",
  "level.hint": "Handy flach oder aufrecht halten. Grün bei ±1,5°.",
  "level.pitch": "Neigung (β)",
  "level.roll": "Rollen (γ)",
  "level.move": "Handy ausrichten…",
  "trans.source": "Ausgangssprache",
  "trans.target": "Zielsprache",
  "trans.person_a": "Person A",
  "trans.person_b": "Person B",
  "qr.text_or_link": "Text oder Link",
  "fin.percent": "Prozent",
  "fin.tax": "Steuer",
  "fin.split_bill": "Rechnung teilen",
  "fin.currency": "Währung",
  "unit.align": "Kante an den Bildschirmrand legen · Maßstab in cm"
};

var UI_FR = {"nav.home": "Page d'accueil", "nav.settings": "Paramètres", "nav.back": "Retour", "nav.app": "Application", "w.rechner": "Calculateur", "w.rechner.sub": "Calculatrice scientifique", "w.zeit": "Heure", "w.zeit.sub": "Chronomètre · Minuterie · Date", "w.uebersetzer": "Translate", "w.uebersetzer.sub": "Texte · Interprète en direct · Plus de 40 langues", "w.bilder": "Photo", "w.bilder.sub": "Filtres · Recadrer · Fond", "w.finanzen": "Finance", "w.finanzen.sub": "Pourcentage · Taxe · Fractionnement · Devise", "w.tools": "Codes", "w.tools.sub": "QR/Code-Barre", "w.zufall": "Aléatoire", "w.zufall.sub": "Roue · Pièce retournée", "w.dbmeter": "Capteurs", "w.dbmeter.sub": "Son · Niveau · Boussole", "set.title": "Paramètres", "set.appearance": "APPARENCE", "set.system": "Système", "set.dark": "Foncé", "set.light": "Legere", "set.sound": "SON ET HAPTIQUE", "set.on": "Le", "set.off": "Arrêt", "set.install": "INSTALLER", "set.install_btn": "Installer l’App", "set.language": "LANGUE", "set.preferred": "Langue préférée", "set.detect": "Détecter à partir du navigateur", "set.lang_hint": "Choisissez une langue — tous les textes de l'application seront mis à jour.", "set.data": "DONNÉES", "set.delete": "Supprimer toutes les données enregistrées", "set.legal": "ASPECTS JURIDIQUES", "set.legal_notice": "Mentions légales", "set.privacy": "Confidentialité", "set.info": "INFO", "set.info_body": "Raccourci — Codes (QR + code-barres) · Verre liquide · principalement hors ligne (sauf Traduction, QR et taux de change).", "set.tutorial": "TUTORIEL : → APPLICATION SIDE KEY", "set.data_cleared": "Données effacées.", "set.confirm_delete": "Vraiment supprimer toutes les données enregistrées ?", "set.lang_ready": "Langue : {0} · IU mise à jour", "set.lang_fail": "Impossible de détecter la langue", "set.lang_current": "Actuel : {0}. Traducteur : {1} → {2}.", "set.lang_none": "Aucune langue définie pour le moment. Choisissez-en un ci-dessous ou détectez-le à partir du navigateur.", "common.history": "Historique", "common.start": "Début", "common.stop": "Arrêter", "common.reset": "Réinitialiser", "common.resume": "Reprendre", "common.save": "Sauvegarder", "common.cancel": "Annuler", "common.delete": "Effacer", "common.edit": "editer", "common.copy": "Copier", "common.copied": "Copié", "common.copy_fail": "Échec de la copie", "common.download": "Télécharger&#10;", "common.from": "À partir de", "common.to": "A", "common.value": "Valeur", "common.options": "Options", "common.content": "Contenu", "common.result": "Résultat", "common.ready": "Terminé", "common.spin": "Rotation", "common.flip": "Retournement", "common.generate": "Générer une nouvelle clé", "common.length": "Long", "common.characters": "personnages", "common.minutes": "Procès-Verbal", "common.lap": "Lap", "common.laps": "Tours", "common.swap": "Swap", "common.convert": "Convertissez", "common.log": "Journal", "common.speak": "Speak", "common.dictate": "Dicter", "common.translation": "Traduction", "common.enter_text": "Entrer le texte", "common.enter_value": "Entrer une valeur...", "common.enter_link": "Saisir le texte du lien", "common.no_notes": "Aucune note.", "common.new_note": "Nouvelle note", "common.edit_note": "Modifier la note", "common.save_note": "Sauver note", "common.save_changes": "Enregistrer les modifications", "common.note_deleted": "Remarque supprimée", "common.please_enter": "Veuillez d'abord saisir quelque chose", "common.password_copied": "Mot de passe", "common.strength": "Dosage", "common.weak": "Faible", "common.medium": "Moyenne", "common.strong": "Fort", "common.very_strong": "Très fort", "common.bits": "bits", "common.pw_hint": "Sans caractères facilement confus (l, I, O, 0, 1).", "common.at_least_one": "Au moins un type de caractère requis", "tab.stopwatch": "Chronomètre", "tab.timer": "Minuteur", "tab.date": "Date", "tab.wheel": "Roue", "tab.coin": "Pièces", "tab.qr": "QR", "tab.barcode": "Code-barres", "tab.text": "Texte", "tab.live": "Direct", "tab.sound": "Son", "tab.level": "Niveau", "tab.calc": "Pour cent", "tab.split": "Diviser", "tab.fx": "Devise", "tab.len": "Long", "tab.mass": "Moléculaire", "tab.vol": "Volume", "tab.temp": "Temp", "tab.spd": "Vitesse", "tab.ruler": "Règle", "calc.deg": "DEG", "calc.rad": "RAD", "zeit.date_range": "Plage de dates", "zeit.weeks": "Semaines", "zeit.calendar": "Calendrier", "zeit.weekday": "Jour de la semaine du « À »", "zeit.day": "jour", "zeit.days": "jours", "zeit.to_before": "« À » est avant « De ».", "ruler.hint": "Aligner le bord avec le bord de l'écran · échelle en cm", "coin.heads": "Face", "coin.tails": "Résidus", "wheel.spin": "Tourne !", "wheel.placeholder": "par exemple : Oui, Non, Peut-être", "db.sound_level": "Niveau sonore", "db.peak": "Crête", "db.hint_start": "Niveau relatif (SPL non calibré). Démarrez et autorisez l'accès au microphone.", "db.quiet": "Silence / silence", "db.soft": "Discours doux/salle calme", "db.normal": "Conversation normale", "db.loud": "Fort / musique à proximité", "db.very_loud": "Très fort – protégez votre audition", "db.mic_denied": "Autorisation du microphone refusée", "db.mic_unsupported": "Microphone non pris en charge", "db.nothing_log": "Rien à enregistrer", "level.title": "Niveau à bulle", "level.tap": "Appuyez sur Démarrer et autorisez l'accès au mouvement", "level.hold": "Niveau · maintenir stable", "level.almost": "Presque à niveau", "level.left": "Incliner à gauche", "level.right": "Incliner à droite", "level.stopped": "Stoppé", "level.denied": "Autorisation de motion refusée", "level.failed": "Échec de l'autorisation de", "level.unsupported": "Capteur d'orientation non pris en charge", "level.not_supported": "L'application n'est pas supportée par ce dispositif", "level.hint": "Tenez le téléphone à plat ou à la verticale. Vert à ±1,5 ° près.", "level.pitch": "Pitch (β)", "level.roll": "Roulis (γ)", "level.move": "Déplacez le téléphone au niveau...", "trans.source": "Langue originelle", "trans.target": "Langue cible", "trans.person_a": "Personne A", "trans.person_b": "Personne B", "qr.text_or_link": "Texte ou lien", "fin.percent": "Pour cent", "fin.tax": "Fiscalité", "fin.split_bill": "Facture fractionnée", "fin.currency": "Devise", "unit.align": "Aligner le bord avec le bord de l'écran · échelle en cm"};
var UI_ES = {"nav.home": "Inicio", "nav.settings": "Ajustes", "nav.back": "Atrás", "nav.app": "Aplicación", "w.rechner": "Calculadora", "w.rechner.sub": "Calculadora científica", "w.zeit": "Hora", "w.zeit.sub": "Cronómetro · Temporizador · Fecha", "w.uebersetzer": "Traducir", "w.uebersetzer.sub": "Texto · Intérprete en vivo · Más de 40 idiomas", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Finanzas", "w.finanzen.sub": "Porcentaje · Impuesto · Dividir · Moneda", "w.tools": "Códigos", "w.tools.sub": "QR · Código de barras", "w.zufall": "Aleatorio", "w.zufall.sub": "Rueda · Lanzamiento de monedas", "w.dbmeter": "medidor de dB", "w.dbmeter.sub": "Nivel de sonido · Nivel de burbuja", "set.title": "Ajustes", "set.appearance": "APARI ENCIA", "set.system": "Sistema", "set.dark": "Oscuro", "set.light": "Claro", "set.sound": "SONIDO Y HÁPTICA", "set.on": "En/Sobre", "set.off": "Apagado", "set.install": "INSTALAR", "set.install_btn": "Instalación de la aplicación", "set.language": "IDIOMA", "set.preferred": "Idioma preferido", "set.detect": "Detectar desde el navegador", "set.lang_hint": "Elija un idioma: todos los textos de la aplicación se actualizarán.", "set.data": "DATOS", "set.delete": "Eliminar todos los datos guardados", "set.legal": "URIDICA", "set.legal_notice": "Información legal", "set.privacy": "Privacidad", "set.info": "INFO", "set.info_body": "Atajo — Códigos (QR + Código de barras) · Vidrio líquido · En su mayoría sin conexión (excepto Traducir, QR y tipos de cambio).", "set.tutorial": "TUTORIAL: → APLICACIÓN DE TECLAS LATERALES", "set.data_cleared": "Datos de galería borrados", "set.confirm_delete": "¿Realmente eliminar todos los datos guardados?", "set.lang_ready": "Idioma: {0} · UI actualizada", "set.lang_fail": "No se ha podido detectar el idioma", "set.lang_current": "Actual: {0}. Traductor: {1} → {2}.", "set.lang_none": "Aún no se ha establecido ningún idioma. Elija uno a continuación o detecte desde el navegador.", "common.history": "Historia", "common.start": "Comienzo", "common.stop": "Parada", "common.reset": "Restablecimiento", "common.resume": "Reanudar", "common.save": "Guardar", "common.cancel": "Cancelar", "common.delete": "Eliminar", "common.edit": "Editar", "common.copy": "Copy", "common.copied": "Copiado", "common.copy_fail": "Error al Copiar", "common.download": "Descargar", "common.from": "Desde", "common.to": "Hasta", "common.value": "Valor", "common.options": "Opciones", "common.content": "Contenido", "common.result": "Resultado", "common.ready": "Listo", "common.spin": "Girar", "common.flip": "Voltear", "common.generate": "Generar nueva", "common.length": "Longitud", "common.characters": "caracteres", "common.minutes": "Minutos", "common.lap": "Vuelta", "common.laps": "Vueltas", "common.swap": "Intercambiar", "common.convert": "Convertir", "common.log": "Log", "common.speak": "Habla", "common.dictate": "Dictar", "common.translation": "Translation", "common.enter_text": "Introducir texto", "common.enter_value": "Introduzca el valor…", "common.enter_link": "Introducir Texto del Enlace", "common.no_notes": "Sin notas.", "common.new_note": "Nueva nota", "common.edit_note": "Editar nota", "common.save_note": "Guardar nota", "common.save_changes": "Guardar cambios", "common.note_deleted": "Nota eliminada.", "common.please_enter": "Por favor, introduzca algo.", "common.password_copied": "Contraseña copiada", "common.strength": "Resistencia", "common.weak": "Débil", "common.medium": "Medio", "common.strong": "Intensa", "common.very_strong": "Muy sólido", "common.bits": "bits", "common.pw_hint": "Sin caracteres fácilmente confundibles (l, I, O, 0, 1).", "common.at_least_one": "Se requiere al menos un tipo de carácter", "tab.stopwatch": "Cronómetro", "tab.timer": "Timer", "tab.date": "Fecha", "tab.wheel": "Rueda", "tab.coin": "Coin", "tab.qr": "QR", "tab.barcode": "Código de Barras", "tab.text": "Texto", "tab.live": "En directo", "tab.sound": "Sonido", "tab.level": "Nivel", "tab.calc": "Porcentaje", "tab.split": "Split", "tab.fx": "Moneda", "tab.len": "Longitud", "tab.mass": "Masa", "tab.vol": "Volumen", "tab.temp": "Temp.", "tab.spd": "Speed", "tab.ruler": "Regla", "calc.deg": "DEG", "calc.rad": "dosis de radiación absorbida", "zeit.date_range": "Intervalo de fechas", "zeit.weeks": "Semanas", "zeit.calendar": "Calendario", "zeit.weekday": "Día laborable de \"Para\"", "zeit.day": "día", "zeit.days": "días", "zeit.to_before": "\"Para\" es antes de \"De\".", "ruler.hint": "Alinee el borde con el borde de la pantalla · escale en cm", "coin.heads": "Culatas", "coin.tails": "Cruz", "wheel.spin": "España", "wheel.placeholder": "por ejemplo, Sí, No, Tal vez", "db.sound_level": "Sonoridad", "db.peak": "Pico", "db.hint_start": "Nivel relativo (SPL no calibrado). Inicie y permita el acceso al micrófono.", "db.quiet": "Silencio / silencio", "db.soft": "Habla suave/sala tranquila", "db.normal": "Conversación normal", "db.loud": "Fuerte / música cerca", "db.very_loud": "Muy alto: proteja su audición", "db.mic_denied": "Permiso de micrófono denegado", "db.mic_unsupported": "Micrófono no compatible", "db.nothing_log": "No hay nada que registrar", "level.title": "Nivel de burbuja", "level.tap": "Toque Iniciar y permita el acceso de movimiento", "level.hold": "Nivel · mantener estable", "level.almost": "Plana casi a nivel", "level.left": "Inclinar hacia la izquierda", "level.right": "Inclinar hacia la derecha", "level.stopped": "Stopped", "level.denied": "Permiso de movimiento denegado", "level.failed": "Error en el permiso de movimiento", "level.unsupported": "Sensor de orientación no compatible", "level.not_supported": "La aplicación no es compatible con este dispositivo", "level.hint": "Sostenga el teléfono plano o en posición vertical. Verde cuando está dentro de ±1,5°.", "level.pitch": "Paso (β)", "level.roll": "Rollo (γ)", "level.move": "Coloca el teléfono al nivel de los ojos", "trans.source": "Idioma de origen", "trans.target": "Idioma de destino", "trans.person_a": "Persona A", "trans.person_b": "Persona B", "qr.text_or_link": "Texto o enlace", "fin.percent": "Porcentaje", "fin.tax": "Impuestos", "fin.split_bill": "Dividir factura", "fin.currency": "Moneda", "unit.align": "Alinee el borde con el borde de la pantalla · escale en cm"};
var UI_IT = {"nav.home": "Homepage", "nav.settings": "Impostazioni", "nav.back": "Indietro", "nav.app": "App", "w.rechner": "Calcolatrice", "w.rechner.sub": "Calcolatrice scientifica", "w.zeit": "Tempo", "w.zeit.sub": "Cronometro · Timer · Data", "w.uebersetzer": "Traduci", "w.uebersetzer.sub": "Testo · Interprete dal vivo · Oltre 40 lingue", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Addetto al settore finanziario", "w.finanzen.sub": "Percentuale · Imposta · Suddivisione · Valuta", "w.tools": "Codici", "w.tools.sub": "QR · Codice a barre", "w.zufall": "Casuale", "w.zufall.sub": "Ruota · Flip moneta", "w.dbmeter": "misuratore dB", "w.dbmeter.sub": "Livello sonoro · Livello alcolico", "set.title": "Impostazioni", "set.appearance": "ASPETTO", "set.system": "Sistema", "set.dark": "Scuro", "set.light": "Di luce.", "set.sound": "SOUND & APTICS", "set.on": "Attivato", "set.off": "Disattivato", "set.install": "INSTALLARE", "set.install_btn": "Installare l'app", "set.language": "LINGUA", "set.preferred": "Lingua preferita", "set.detect": "Rileva dal browser", "set.lang_hint": "Scegli una lingua: tutti i testi dell'app verranno aggiornati.", "set.data": "DATI", "set.delete": "Cancellare i dati salvati?", "set.legal": "INFORMAZIONI LEGALI", "set.legal_notice": "Avvertenze legali", "set.privacy": "Privacy", "set.info": "INFORMAZIONI", "set.info_body": "Scorciatoia — Codici (QR + codice a barre) · Vetro liquido · alcune funzioni richiedono Internet (Traduci, QR, tassi, font).", "set.tutorial": "TUTORIAL: → APP SIDE KEY", "set.data_cleared": "Cancellazione dei dati del carrello", "set.confirm_delete": "Eliminare davvero tutti i dati salvati?", "set.lang_ready": "Lingua: {0} · UI aggiornata", "set.lang_fail": "Impossibile rilevare la lingua", "set.lang_current": "Corrente: {0}. Traduttore: {1} → {2}.", "set.lang_none": "Nessuna lingua ancora impostata. Scegline uno qui sotto o rilevalo dal browser.", "common.history": "Storia", "common.start": "Start", "common.stop": "Stop", "common.reset": "Reset", "common.resume": "Riprendi", "common.save": "Salva", "common.cancel": "Annulla", "common.delete": "Elimina", "common.edit": "Modificare", "common.copy": "Copia", "common.copied": "Copiato", "common.copy_fail": "Errore di copia dei file", "common.download": "Download", "common.from": "Da", "common.to": "A", "common.value": "Valore", "common.options": "Opzioni", "common.content": "Contenuto", "common.result": "Risultato", "common.ready": "Pronto", "common.spin": "Rotazione", "common.flip": "Flip", "common.generate": "Genera nuovo", "common.length": "Lung.", "common.characters": "caratteri", "common.minutes": "Minuti", "common.lap": "Giro", "common.laps": "Giri", "common.swap": "Scambia", "common.convert": "Converti", "common.log": "Storico", "common.speak": "Parlate.", "common.dictate": "Dettatura", "common.translation": "Translation", "common.enter_text": "Inserire il testo", "common.enter_value": "Immettere il valore…", "common.enter_link": "Inserisci link o testo...", "common.no_notes": "Nessuna annotazione.", "common.new_note": "Nuova Nota", "common.edit_note": "Modifica nota", "common.save_note": "Salva la nota", "common.save_changes": "Salva le modifiche", "common.note_deleted": "Nota eliminata", "common.please_enter": "Inserisci prima qualcosa", "common.password_copied": "Password copiata", "common.strength": "Via di somministrazione ", "common.weak": "Debole", "common.medium": "Medio", "common.strong": "Forte", "common.very_strong": "Molto forte", "common.bits": "chiocciole", "common.pw_hint": "Senza caratteri facilmente confondibili (l, I, O, 0, 1).", "common.at_least_one": "È richiesto almeno un tipo di carattere", "tab.stopwatch": "Cronometro", "tab.timer": "Timer", "tab.date": "Data", "tab.wheel": "Gruppo", "tab.coin": "Facendo", "tab.qr": "QR", "tab.barcode": "Codice a barre", "tab.text": "Text", "tab.live": "Live", "tab.sound": "Suono", "tab.level": "Livello", "tab.calc": "Percentuale", "tab.split": "Spacca", "tab.fx": "Valuta", "tab.len": "Lung.", "tab.mass": "Mass", "tab.vol": "Volume", "tab.temp": "Temp.", "tab.spd": "Velocità", "tab.ruler": "Righello", "calc.deg": "Deg", "calc.rad": "RAD", "zeit.date_range": "Intervallo date", "zeit.weeks": "Settimane", "zeit.calendar": "Calendario", "zeit.weekday": "Giorno feriale di \"A\"", "zeit.day": "giornata.", "zeit.days": "giorni", "zeit.to_before": "\"A\" è prima di \"Da\".", "ruler.hint": "Align the edge with the screen edge · scale in cm", "coin.heads": "Testate", "coin.tails": "Code", "wheel.spin": "Gira!", "wheel.placeholder": "e.g. Yes, No, Maybe", "db.sound_level": "Sound level", "db.peak": "Peak", "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.", "db.quiet": "Quiet / silence", "db.soft": "Discorso morbido/stanza silenziosa", "db.normal": "Normal conversation", "db.loud": "Loud / music nearby", "db.very_loud": "Very loud – protect your hearing", "db.mic_denied": "Microphone permission denied", "db.mic_unsupported": "Microphone not supported", "db.nothing_log": "Nothing to log", "level.title": "Spirit level", "level.tap": "Tap Start and allow motion access", "level.hold": "Level · hold steady", "level.almost": "Almost level", "level.left": "Tilt left", "level.right": "Tilt right", "level.stopped": "Stopped", "level.denied": "Motion permission denied", "level.failed": "Motion permission failed", "level.unsupported": "Orientation sensor not supported", "level.not_supported": "Not supported on this device", "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.", "level.pitch": "Pitch (β)", "level.roll": "Roll (γ)", "level.move": "Move phone to level…", "trans.source": "Source language", "trans.target": "Target language", "trans.person_a": "Person A", "trans.person_b": "Person B", "qr.text_or_link": "Text or link", "fin.percent": "Percent", "fin.tax": "Tax", "fin.split_bill": "Split bill", "fin.currency": "Currency", "unit.align": "Align the edge with the screen edge · scale in cm"};
var UI_PL = {"nav.home": "Home", "nav.settings": "Settings", "nav.back": "Back", "nav.app": "App", "w.rechner": "Calculator", "w.rechner.sub": "Scientific calculator", "w.zeit": "Time", "w.zeit.sub": "Stopwatch · Timer · Date", "w.uebersetzer": "Translate", "w.uebersetzer.sub": "Text · Live interpreter · 40+ languages", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Finance", "w.finanzen.sub": "Percent · Tax · Split · Currency", "w.tools": "Codes", "w.tools.sub": "QR · Barcode", "w.zufall": "Random", "w.zufall.sub": "Wheel · Coin flip", "w.dbmeter": "dB Meter", "w.dbmeter.sub": "Sound level · Spirit level", "set.title": "Settings", "set.appearance": "APPEARANCE", "set.system": "System", "set.dark": "Dark", "set.light": "Light", "set.sound": "SOUND & HAPTICS", "set.on": "On", "set.off": "Off", "set.install": "INSTALL", "set.install_btn": "Install app", "set.language": "LANGUAGE", "set.preferred": "Preferred language", "set.detect": "Detect from browser", "set.lang_hint": "Choose a language — all app texts will update.", "set.data": "DATA", "set.delete": "Delete all saved data", "set.legal": "LEGAL", "set.legal_notice": "Legal notice", "set.privacy": "Privacy", "set.info": "INFO", "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · some features need internet (Translate, QR, rates, fonts).", "set.tutorial": "TUTORIAL: SIDE KEY → APP", "set.data_cleared": "Data cleared", "set.confirm_delete": "Really delete all saved data?", "set.lang_ready": "Language: {0} · UI updated", "set.lang_fail": "Could not detect language", "set.lang_current": "Current: {0}. Translator: {1} → {2}.", "set.lang_none": "No language set yet. Choose one below or detect from browser.", "common.history": "History", "common.start": "Start", "common.stop": "Stop", "common.reset": "Reset", "common.resume": "Resume", "common.save": "Save", "common.cancel": "Cancel", "common.delete": "Delete", "common.edit": "Edit", "common.copy": "Copy", "common.copied": "Copied", "common.copy_fail": "Copy failed", "common.download": "Download", "common.from": "From", "common.to": "To", "common.value": "Value", "common.options": "Options", "common.content": "Content", "common.result": "Result", "common.ready": "Ready", "common.spin": "Spin", "common.flip": "Flip", "common.generate": "Generate new", "common.length": "Length", "common.characters": "characters", "common.minutes": "Minutes", "common.lap": "Lap", "common.laps": "Laps", "common.swap": "Swap", "common.convert": "Convert", "common.log": "Log", "common.speak": "Speak", "common.dictate": "Dictate", "common.translation": "Translation", "common.enter_text": "Enter text", "common.enter_value": "Enter value…", "common.enter_link": "Enter link or text…", "common.no_notes": "No notes.", "common.new_note": "New note", "common.edit_note": "Edit note", "common.save_note": "Save note", "common.save_changes": "Save changes", "common.note_deleted": "Note deleted", "common.please_enter": "Please enter something first", "common.password_copied": "Password copied", "common.strength": "Strength", "common.weak": "Weak", "common.medium": "Medium", "common.strong": "Strong", "common.very_strong": "Very strong", "common.bits": "bits", "common.pw_hint": "Without easily confused characters (l, I, O, 0, 1).", "common.at_least_one": "At least one character type required", "tab.stopwatch": "Stopwatch", "tab.timer": "Timer", "tab.date": "Date", "tab.wheel": "Wheel", "tab.coin": "Coin", "tab.qr": "QR", "tab.barcode": "Barcode", "tab.text": "Text", "tab.live": "Live", "tab.sound": "Sound", "tab.level": "Level", "tab.calc": "Percent", "tab.split": "Split", "tab.fx": "Currency", "tab.len": "Length", "tab.mass": "Mass", "tab.vol": "Volume", "tab.temp": "Temp", "tab.spd": "Speed", "tab.ruler": "Ruler", "calc.deg": "DEG", "calc.rad": "RAD", "zeit.date_range": "Date range", "zeit.weeks": "Weeks", "zeit.calendar": "Calendar", "zeit.weekday": "Weekday of “To”", "zeit.day": "day", "zeit.days": "days", "zeit.to_before": "“To” is before “From”.", "ruler.hint": "Align the edge with the screen edge · scale in cm", "coin.heads": "Heads", "coin.tails": "Tails", "wheel.spin": "Spin!", "wheel.placeholder": "e.g. Yes, No, Maybe", "db.sound_level": "Sound level", "db.peak": "Peak", "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.", "db.quiet": "Quiet / silence", "db.soft": "Soft speech / quiet room", "db.normal": "Normal conversation", "db.loud": "Loud / music nearby", "db.very_loud": "Very loud – protect your hearing", "db.mic_denied": "Microphone permission denied", "db.mic_unsupported": "Microphone not supported", "db.nothing_log": "Nothing to log", "level.title": "Spirit level", "level.tap": "Tap Start and allow motion access", "level.hold": "Level · hold steady", "level.almost": "Almost level", "level.left": "Tilt left", "level.right": "Tilt right", "level.stopped": "Stopped", "level.denied": "Motion permission denied", "level.failed": "Motion permission failed", "level.unsupported": "Orientation sensor not supported", "level.not_supported": "Not supported on this device", "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.", "level.pitch": "Pitch (β)", "level.roll": "Roll (γ)", "level.move": "Move phone to level…", "trans.source": "Source language", "trans.target": "Target language", "trans.person_a": "Person A", "trans.person_b": "Person B", "qr.text_or_link": "Text or link", "fin.percent": "Percent", "fin.tax": "Tax", "fin.split_bill": "Split bill", "fin.currency": "Currency", "unit.align": "Align the edge with the screen edge · scale in cm"};
var UI_NL = {"nav.home": "Home", "nav.settings": "Settings", "nav.back": "Back", "nav.app": "App", "w.rechner": "Calculator", "w.rechner.sub": "Scientific calculator", "w.zeit": "Time", "w.zeit.sub": "Stopwatch · Timer · Date", "w.uebersetzer": "Translate", "w.uebersetzer.sub": "Text · Live interpreter · 40+ languages", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Finance", "w.finanzen.sub": "Percent · Tax · Split · Currency", "w.tools": "Codes", "w.tools.sub": "QR · Barcode", "w.zufall": "Random", "w.zufall.sub": "Wheel · Coin flip", "w.dbmeter": "dB Meter", "w.dbmeter.sub": "Sound level · Spirit level", "set.title": "Settings", "set.appearance": "APPEARANCE", "set.system": "System", "set.dark": "Dark", "set.light": "Light", "set.sound": "SOUND & HAPTICS", "set.on": "On", "set.off": "Off", "set.install": "INSTALL", "set.install_btn": "Install app", "set.language": "LANGUAGE", "set.preferred": "Preferred language", "set.detect": "Detect from browser", "set.lang_hint": "Choose a language — all app texts will update.", "set.data": "DATA", "set.delete": "Delete all saved data", "set.legal": "LEGAL", "set.legal_notice": "Legal notice", "set.privacy": "Privacy", "set.info": "INFO", "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · some features need internet (Translate, QR, rates, fonts).", "set.tutorial": "TUTORIAL: SIDE KEY → APP", "set.data_cleared": "Data cleared", "set.confirm_delete": "Really delete all saved data?", "set.lang_ready": "Language: {0} · UI updated", "set.lang_fail": "Could not detect language", "set.lang_current": "Current: {0}. Translator: {1} → {2}.", "set.lang_none": "No language set yet. Choose one below or detect from browser.", "common.history": "History", "common.start": "Start", "common.stop": "Stop", "common.reset": "Reset", "common.resume": "Resume", "common.save": "Save", "common.cancel": "Cancel", "common.delete": "Delete", "common.edit": "Edit", "common.copy": "Copy", "common.copied": "Copied", "common.copy_fail": "Copy failed", "common.download": "Download", "common.from": "From", "common.to": "To", "common.value": "Value", "common.options": "Options", "common.content": "Content", "common.result": "Result", "common.ready": "Ready", "common.spin": "Spin", "common.flip": "Flip", "common.generate": "Generate new", "common.length": "Length", "common.characters": "characters", "common.minutes": "Minutes", "common.lap": "Lap", "common.laps": "Laps", "common.swap": "Swap", "common.convert": "Convert", "common.log": "Log", "common.speak": "Speak", "common.dictate": "Dictate", "common.translation": "Translation", "common.enter_text": "Enter text", "common.enter_value": "Enter value…", "common.enter_link": "Enter link or text…", "common.no_notes": "No notes.", "common.new_note": "New note", "common.edit_note": "Edit note", "common.save_note": "Save note", "common.save_changes": "Save changes", "common.note_deleted": "Note deleted", "common.please_enter": "Please enter something first", "common.password_copied": "Password copied", "common.strength": "Strength", "common.weak": "Weak", "common.medium": "Medium", "common.strong": "Strong", "common.very_strong": "Very strong", "common.bits": "bits", "common.pw_hint": "Without easily confused characters (l, I, O, 0, 1).", "common.at_least_one": "At least one character type required", "tab.stopwatch": "Stopwatch", "tab.timer": "Timer", "tab.date": "Date", "tab.wheel": "Wheel", "tab.coin": "Coin", "tab.qr": "QR", "tab.barcode": "Barcode", "tab.text": "Text", "tab.live": "Live", "tab.sound": "Sound", "tab.level": "Level", "tab.calc": "Percent", "tab.split": "Split", "tab.fx": "Currency", "tab.len": "Length", "tab.mass": "Mass", "tab.vol": "Volume", "tab.temp": "Temp", "tab.spd": "Speed", "tab.ruler": "Ruler", "calc.deg": "DEG", "calc.rad": "RAD", "zeit.date_range": "Date range", "zeit.weeks": "Weeks", "zeit.calendar": "Calendar", "zeit.weekday": "Weekday of “To”", "zeit.day": "day", "zeit.days": "days", "zeit.to_before": "“To” is before “From”.", "ruler.hint": "Align the edge with the screen edge · scale in cm", "coin.heads": "Heads", "coin.tails": "Tails", "wheel.spin": "Spin!", "wheel.placeholder": "e.g. Yes, No, Maybe", "db.sound_level": "Sound level", "db.peak": "Peak", "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.", "db.quiet": "Quiet / silence", "db.soft": "Soft speech / quiet room", "db.normal": "Normal conversation", "db.loud": "Loud / music nearby", "db.very_loud": "Very loud – protect your hearing", "db.mic_denied": "Microphone permission denied", "db.mic_unsupported": "Microphone not supported", "db.nothing_log": "Nothing to log", "level.title": "Spirit level", "level.tap": "Tap Start and allow motion access", "level.hold": "Level · hold steady", "level.almost": "Almost level", "level.left": "Tilt left", "level.right": "Tilt right", "level.stopped": "Stopped", "level.denied": "Motion permission denied", "level.failed": "Motion permission failed", "level.unsupported": "Orientation sensor not supported", "level.not_supported": "Not supported on this device", "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.", "level.pitch": "Pitch (β)", "level.roll": "Roll (γ)", "level.move": "Move phone to level…", "trans.source": "Source language", "trans.target": "Target language", "trans.person_a": "Person A", "trans.person_b": "Person B", "qr.text_or_link": "Text or link", "fin.percent": "Percent", "fin.tax": "Tax", "fin.split_bill": "Split bill", "fin.currency": "Currency", "unit.align": "Align the edge with the screen edge · scale in cm"};
var UI_PT = {"nav.home": "Home", "nav.settings": "Settings", "nav.back": "Back", "nav.app": "App", "w.rechner": "Calculator", "w.rechner.sub": "Scientific calculator", "w.zeit": "Time", "w.zeit.sub": "Stopwatch · Timer · Date", "w.uebersetzer": "Translate", "w.uebersetzer.sub": "Text · Live interpreter · 40+ languages", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Finance", "w.finanzen.sub": "Percent · Tax · Split · Currency", "w.tools": "Codes", "w.tools.sub": "QR · Barcode", "w.zufall": "Random", "w.zufall.sub": "Wheel · Coin flip", "w.dbmeter": "dB Meter", "w.dbmeter.sub": "Sound level · Spirit level", "set.title": "Settings", "set.appearance": "APPEARANCE", "set.system": "System", "set.dark": "Dark", "set.light": "Light", "set.sound": "SOUND & HAPTICS", "set.on": "On", "set.off": "Off", "set.install": "INSTALL", "set.install_btn": "Install app", "set.language": "LANGUAGE", "set.preferred": "Preferred language", "set.detect": "Detect from browser", "set.lang_hint": "Choose a language — all app texts will update.", "set.data": "DATA", "set.delete": "Delete all saved data", "set.legal": "LEGAL", "set.legal_notice": "Legal notice", "set.privacy": "Privacy", "set.info": "INFO", "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · some features need internet (Translate, QR, rates, fonts).", "set.tutorial": "TUTORIAL: SIDE KEY → APP", "set.data_cleared": "Data cleared", "set.confirm_delete": "Really delete all saved data?", "set.lang_ready": "Language: {0} · UI updated", "set.lang_fail": "Could not detect language", "set.lang_current": "Current: {0}. Translator: {1} → {2}.", "set.lang_none": "No language set yet. Choose one below or detect from browser.", "common.history": "History", "common.start": "Start", "common.stop": "Stop", "common.reset": "Reset", "common.resume": "Resume", "common.save": "Save", "common.cancel": "Cancel", "common.delete": "Delete", "common.edit": "Edit", "common.copy": "Copy", "common.copied": "Copied", "common.copy_fail": "Copy failed", "common.download": "Download", "common.from": "From", "common.to": "To", "common.value": "Value", "common.options": "Options", "common.content": "Content", "common.result": "Result", "common.ready": "Ready", "common.spin": "Spin", "common.flip": "Flip", "common.generate": "Generate new", "common.length": "Length", "common.characters": "characters", "common.minutes": "Minutes", "common.lap": "Lap", "common.laps": "Laps", "common.swap": "Swap", "common.convert": "Convert", "common.log": "Log", "common.speak": "Speak", "common.dictate": "Dictate", "common.translation": "Translation", "common.enter_text": "Enter text", "common.enter_value": "Enter value…", "common.enter_link": "Enter link or text…", "common.no_notes": "No notes.", "common.new_note": "New note", "common.edit_note": "Edit note", "common.save_note": "Save note", "common.save_changes": "Save changes", "common.note_deleted": "Note deleted", "common.please_enter": "Please enter something first", "common.password_copied": "Password copied", "common.strength": "Strength", "common.weak": "Weak", "common.medium": "Medium", "common.strong": "Strong", "common.very_strong": "Very strong", "common.bits": "bits", "common.pw_hint": "Without easily confused characters (l, I, O, 0, 1).", "common.at_least_one": "At least one character type required", "tab.stopwatch": "Stopwatch", "tab.timer": "Timer", "tab.date": "Date", "tab.wheel": "Wheel", "tab.coin": "Coin", "tab.qr": "QR", "tab.barcode": "Barcode", "tab.text": "Text", "tab.live": "Live", "tab.sound": "Sound", "tab.level": "Level", "tab.calc": "Percent", "tab.split": "Split", "tab.fx": "Currency", "tab.len": "Length", "tab.mass": "Mass", "tab.vol": "Volume", "tab.temp": "Temp", "tab.spd": "Speed", "tab.ruler": "Ruler", "calc.deg": "DEG", "calc.rad": "RAD", "zeit.date_range": "Date range", "zeit.weeks": "Weeks", "zeit.calendar": "Calendar", "zeit.weekday": "Weekday of “To”", "zeit.day": "day", "zeit.days": "days", "zeit.to_before": "“To” is before “From”.", "ruler.hint": "Align the edge with the screen edge · scale in cm", "coin.heads": "Heads", "coin.tails": "Tails", "wheel.spin": "Spin!", "wheel.placeholder": "e.g. Yes, No, Maybe", "db.sound_level": "Sound level", "db.peak": "Peak", "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.", "db.quiet": "Quiet / silence", "db.soft": "Soft speech / quiet room", "db.normal": "Normal conversation", "db.loud": "Loud / music nearby", "db.very_loud": "Very loud – protect your hearing", "db.mic_denied": "Microphone permission denied", "db.mic_unsupported": "Microphone not supported", "db.nothing_log": "Nothing to log", "level.title": "Spirit level", "level.tap": "Tap Start and allow motion access", "level.hold": "Level · hold steady", "level.almost": "Almost level", "level.left": "Tilt left", "level.right": "Tilt right", "level.stopped": "Stopped", "level.denied": "Motion permission denied", "level.failed": "Motion permission failed", "level.unsupported": "Orientation sensor not supported", "level.not_supported": "Not supported on this device", "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.", "level.pitch": "Pitch (β)", "level.roll": "Roll (γ)", "level.move": "Move phone to level…", "trans.source": "Source language", "trans.target": "Target language", "trans.person_a": "Person A", "trans.person_b": "Person B", "qr.text_or_link": "Text or link", "fin.percent": "Percent", "fin.tax": "Tax", "fin.split_bill": "Split bill", "fin.currency": "Currency", "unit.align": "Align the edge with the screen edge · scale in cm"};
var UI_TR = {"nav.home": "Home", "nav.settings": "Settings", "nav.back": "Back", "nav.app": "App", "w.rechner": "Calculator", "w.rechner.sub": "Scientific calculator", "w.zeit": "Time", "w.zeit.sub": "Stopwatch · Timer · Date", "w.uebersetzer": "Translate", "w.uebersetzer.sub": "Text · Live interpreter · 40+ languages", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Finance", "w.finanzen.sub": "Percent · Tax · Split · Currency", "w.tools": "Codes", "w.tools.sub": "QR · Barcode", "w.zufall": "Random", "w.zufall.sub": "Wheel · Coin flip", "w.dbmeter": "dB Meter", "w.dbmeter.sub": "Sound level · Spirit level", "set.title": "Settings", "set.appearance": "APPEARANCE", "set.system": "System", "set.dark": "Dark", "set.light": "Light", "set.sound": "SOUND & HAPTICS", "set.on": "On", "set.off": "Off", "set.install": "INSTALL", "set.install_btn": "Install app", "set.language": "LANGUAGE", "set.preferred": "Preferred language", "set.detect": "Detect from browser", "set.lang_hint": "Choose a language — all app texts will update.", "set.data": "DATA", "set.delete": "Delete all saved data", "set.legal": "LEGAL", "set.legal_notice": "Legal notice", "set.privacy": "Privacy", "set.info": "INFO", "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · some features need internet (Translate, QR, rates, fonts).", "set.tutorial": "TUTORIAL: SIDE KEY → APP", "set.data_cleared": "Data cleared", "set.confirm_delete": "Really delete all saved data?", "set.lang_ready": "Language: {0} · UI updated", "set.lang_fail": "Could not detect language", "set.lang_current": "Current: {0}. Translator: {1} → {2}.", "set.lang_none": "No language set yet. Choose one below or detect from browser.", "common.history": "History", "common.start": "Start", "common.stop": "Stop", "common.reset": "Reset", "common.resume": "Resume", "common.save": "Save", "common.cancel": "Cancel", "common.delete": "Delete", "common.edit": "Edit", "common.copy": "Copy", "common.copied": "Copied", "common.copy_fail": "Copy failed", "common.download": "Download", "common.from": "From", "common.to": "To", "common.value": "Value", "common.options": "Options", "common.content": "Content", "common.result": "Result", "common.ready": "Ready", "common.spin": "Spin", "common.flip": "Flip", "common.generate": "Generate new", "common.length": "Length", "common.characters": "characters", "common.minutes": "Minutes", "common.lap": "Lap", "common.laps": "Laps", "common.swap": "Swap", "common.convert": "Convert", "common.log": "Log", "common.speak": "Speak", "common.dictate": "Dictate", "common.translation": "Translation", "common.enter_text": "Enter text", "common.enter_value": "Enter value…", "common.enter_link": "Enter link or text…", "common.no_notes": "No notes.", "common.new_note": "New note", "common.edit_note": "Edit note", "common.save_note": "Save note", "common.save_changes": "Save changes", "common.note_deleted": "Note deleted", "common.please_enter": "Please enter something first", "common.password_copied": "Password copied", "common.strength": "Strength", "common.weak": "Weak", "common.medium": "Medium", "common.strong": "Strong", "common.very_strong": "Very strong", "common.bits": "bits", "common.pw_hint": "Without easily confused characters (l, I, O, 0, 1).", "common.at_least_one": "At least one character type required", "tab.stopwatch": "Stopwatch", "tab.timer": "Timer", "tab.date": "Date", "tab.wheel": "Wheel", "tab.coin": "Coin", "tab.qr": "QR", "tab.barcode": "Barcode", "tab.text": "Text", "tab.live": "Live", "tab.sound": "Sound", "tab.level": "Level", "tab.calc": "Percent", "tab.split": "Split", "tab.fx": "Currency", "tab.len": "Length", "tab.mass": "Mass", "tab.vol": "Volume", "tab.temp": "Temp", "tab.spd": "Speed", "tab.ruler": "Ruler", "calc.deg": "DEG", "calc.rad": "RAD", "zeit.date_range": "Date range", "zeit.weeks": "Weeks", "zeit.calendar": "Calendar", "zeit.weekday": "Weekday of “To”", "zeit.day": "day", "zeit.days": "days", "zeit.to_before": "“To” is before “From”.", "ruler.hint": "Align the edge with the screen edge · scale in cm", "coin.heads": "Heads", "coin.tails": "Tails", "wheel.spin": "Spin!", "wheel.placeholder": "e.g. Yes, No, Maybe", "db.sound_level": "Sound level", "db.peak": "Peak", "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.", "db.quiet": "Quiet / silence", "db.soft": "Soft speech / quiet room", "db.normal": "Normal conversation", "db.loud": "Loud / music nearby", "db.very_loud": "Very loud – protect your hearing", "db.mic_denied": "Microphone permission denied", "db.mic_unsupported": "Microphone not supported", "db.nothing_log": "Nothing to log", "level.title": "Spirit level", "level.tap": "Tap Start and allow motion access", "level.hold": "Level · hold steady", "level.almost": "Almost level", "level.left": "Tilt left", "level.right": "Tilt right", "level.stopped": "Stopped", "level.denied": "Motion permission denied", "level.failed": "Motion permission failed", "level.unsupported": "Orientation sensor not supported", "level.not_supported": "Not supported on this device", "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.", "level.pitch": "Pitch (β)", "level.roll": "Roll (γ)", "level.move": "Move phone to level…", "trans.source": "Source language", "trans.target": "Target language", "trans.person_a": "Person A", "trans.person_b": "Person B", "qr.text_or_link": "Text or link", "fin.percent": "Percent", "fin.tax": "Tax", "fin.split_bill": "Split bill", "fin.currency": "Currency", "unit.align": "Align the edge with the screen edge · scale in cm"};
var UI_RU = {"nav.home": "Home", "nav.settings": "Settings", "nav.back": "Back", "nav.app": "App", "w.rechner": "Calculator", "w.rechner.sub": "Scientific calculator", "w.zeit": "Time", "w.zeit.sub": "Stopwatch · Timer · Date", "w.uebersetzer": "Translate", "w.uebersetzer.sub": "Text · Live interpreter · 40+ languages", "w.bilder": "Image Edit", "w.bilder.sub": "Filters · Crop · Background", "w.finanzen": "Finance", "w.finanzen.sub": "Percent · Tax · Split · Currency", "w.tools": "Codes", "w.tools.sub": "QR · Barcode", "w.zufall": "Random", "w.zufall.sub": "Wheel · Coin flip", "w.dbmeter": "dB Meter", "w.dbmeter.sub": "Sound level · Spirit level", "set.title": "Settings", "set.appearance": "APPEARANCE", "set.system": "System", "set.dark": "Dark", "set.light": "Light", "set.sound": "SOUND & HAPTICS", "set.on": "On", "set.off": "Off", "set.install": "INSTALL", "set.install_btn": "Install app", "set.language": "LANGUAGE", "set.preferred": "Preferred language", "set.detect": "Detect from browser", "set.lang_hint": "Choose a language — all app texts will update.", "set.data": "DATA", "set.delete": "Delete all saved data", "set.legal": "LEGAL", "set.legal_notice": "Legal notice", "set.privacy": "Privacy", "set.info": "INFO", "set.info_body": "Shortcut — Codes (QR + Barcode) · Liquid Glass · some features need internet (Translate, QR, rates, fonts).", "set.tutorial": "TUTORIAL: SIDE KEY → APP", "set.data_cleared": "Data cleared", "set.confirm_delete": "Really delete all saved data?", "set.lang_ready": "Language: {0} · UI updated", "set.lang_fail": "Could not detect language", "set.lang_current": "Current: {0}. Translator: {1} → {2}.", "set.lang_none": "No language set yet. Choose one below or detect from browser.", "common.history": "History", "common.start": "Start", "common.stop": "Stop", "common.reset": "Reset", "common.resume": "Resume", "common.save": "Save", "common.cancel": "Cancel", "common.delete": "Delete", "common.edit": "Edit", "common.copy": "Copy", "common.copied": "Copied", "common.copy_fail": "Copy failed", "common.download": "Download", "common.from": "From", "common.to": "To", "common.value": "Value", "common.options": "Options", "common.content": "Content", "common.result": "Result", "common.ready": "Ready", "common.spin": "Spin", "common.flip": "Flip", "common.generate": "Generate new", "common.length": "Length", "common.characters": "characters", "common.minutes": "Minutes", "common.lap": "Lap", "common.laps": "Laps", "common.swap": "Swap", "common.convert": "Convert", "common.log": "Log", "common.speak": "Speak", "common.dictate": "Dictate", "common.translation": "Translation", "common.enter_text": "Enter text", "common.enter_value": "Enter value…", "common.enter_link": "Enter link or text…", "common.no_notes": "No notes.", "common.new_note": "New note", "common.edit_note": "Edit note", "common.save_note": "Save note", "common.save_changes": "Save changes", "common.note_deleted": "Note deleted", "common.please_enter": "Please enter something first", "common.password_copied": "Password copied", "common.strength": "Strength", "common.weak": "Weak", "common.medium": "Medium", "common.strong": "Strong", "common.very_strong": "Very strong", "common.bits": "bits", "common.pw_hint": "Without easily confused characters (l, I, O, 0, 1).", "common.at_least_one": "At least one character type required", "tab.stopwatch": "Stopwatch", "tab.timer": "Timer", "tab.date": "Date", "tab.wheel": "Wheel", "tab.coin": "Coin", "tab.qr": "QR", "tab.barcode": "Barcode", "tab.text": "Text", "tab.live": "Live", "tab.sound": "Sound", "tab.level": "Level", "tab.calc": "Percent", "tab.split": "Split", "tab.fx": "Currency", "tab.len": "Length", "tab.mass": "Mass", "tab.vol": "Volume", "tab.temp": "Temp", "tab.spd": "Speed", "tab.ruler": "Ruler", "calc.deg": "DEG", "calc.rad": "RAD", "zeit.date_range": "Date range", "zeit.weeks": "Weeks", "zeit.calendar": "Calendar", "zeit.weekday": "Weekday of “To”", "zeit.day": "day", "zeit.days": "days", "zeit.to_before": "“To” is before “From”.", "ruler.hint": "Align the edge with the screen edge · scale in cm", "coin.heads": "Heads", "coin.tails": "Tails", "wheel.spin": "Spin!", "wheel.placeholder": "e.g. Yes, No, Maybe", "db.sound_level": "Sound level", "db.peak": "Peak", "db.hint_start": "Relative level (not calibrated SPL). Start and allow microphone access.", "db.quiet": "Quiet / silence", "db.soft": "Soft speech / quiet room", "db.normal": "Normal conversation", "db.loud": "Loud / music nearby", "db.very_loud": "Very loud – protect your hearing", "db.mic_denied": "Microphone permission denied", "db.mic_unsupported": "Microphone not supported", "db.nothing_log": "Nothing to log", "level.title": "Spirit level", "level.tap": "Tap Start and allow motion access", "level.hold": "Level · hold steady", "level.almost": "Almost level", "level.left": "Tilt left", "level.right": "Tilt right", "level.stopped": "Stopped", "level.denied": "Motion permission denied", "level.failed": "Motion permission failed", "level.unsupported": "Orientation sensor not supported", "level.not_supported": "Not supported on this device", "level.hint": "Hold the phone flat or upright. Green when within ±1.5°.", "level.pitch": "Pitch (β)", "level.roll": "Roll (γ)", "level.move": "Move phone to level…", "trans.source": "Source language", "trans.target": "Target language", "trans.person_a": "Person A", "trans.person_b": "Person B", "qr.text_or_link": "Text or link", "fin.percent": "Percent", "fin.tax": "Tax", "fin.split_bill": "Split bill", "fin.currency": "Currency", "unit.align": "Align the edge with the screen edge · scale in cm"};
var UI_PACKS = { en: UI_EN, de: UI_DE, fr: UI_FR, es: UI_ES, it: UI_IT, pl: UI_PL, nl: UI_NL, pt: UI_PT, tr: UI_TR, ru: UI_RU };

function currentUiLang(){
  var l = (P && P.uiLang) || (P && P.locLang) || 'en';
  l = String(l||'en').toLowerCase().replace('_','-').split('-')[0];
  if(l==='nb'||l==='nn') l='no';
  if(!l || l.length!==2) l='en';
  return l;
}
function t(key){
  var lang = currentUiLang();
  if(lang==='en'){
    if(UI_EN[key] != null) return UI_EN[key];
    return key;
  }
  var pack = UI_PACKS[lang];
  if(pack && pack[key] != null) return pack[key];
  try{
    if(P && P.i18nCache && P.i18nCache[lang] && P.i18nCache[lang][key] != null)
      return P.i18nCache[lang][key];
  }catch(e){}
  if(UI_EN[key] != null) return UI_EN[key];
  return key;
}
function tfmt(key){
  var s = t(key);
  for(var i=1;i<arguments.length;i++){
    s = s.replace(new RegExp('\\{'+(i-1)+'\\}','g'), String(arguments[i]));
  }
  return s;
}
function widgetName(id){ return t('w.'+id); }
function widgetSub(id){ return t('w.'+id+'.sub'); }
function applyStaticUi(){
  try{
    var th=$('tabHome'), ts=$('tabSettings'), tm=$('tabMic');
    if(th){ var svg=th.querySelector('svg'); th.innerHTML=''; if(svg) th.appendChild(svg); th.appendChild(document.createTextNode(' '+t('nav.home'))); }
    if(ts){ var svg2=ts.querySelector('svg'); ts.innerHTML=''; if(svg2) ts.appendChild(svg2); ts.appendChild(document.createTextNode(' '+t('nav.settings'))); }
    if(tm){ var svg3=tm.querySelector('svg'); tm.innerHTML=''; if(svg3) tm.appendChild(svg3); tm.appendChild(document.createTextNode(' '+t('nav.mic'))); }
  }catch(e){}
  try{
    var h2=document.querySelector('#settings h2[data-i18n], #settings h2');
    if(h2) h2.textContent=t('set.title');
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      if(!k) return;
      if(el.tagName==='INPUT'||el.tagName==='TEXTAREA') return;
      var tr=t(k);
      if(tr && tr!==k) el.textContent=tr;
    });
    try{ if(typeof applyPaywallI18n==='function') applyPaywallI18n(); }catch(e){}
    try{
      document.querySelectorAll('#welcomeTrial [data-i18n], #paywall [data-i18n], #cancelModal [data-i18n]').forEach(function(el){
        var k=el.getAttribute('data-i18n');
        if(k) el.textContent=t(k);
      });
    }catch(e){}
    var mapBtn={
      'installBtn':'set.install_btn',
      'resetAll':'set.delete',
      'openImp':'set.legal_notice',
      'openPriv':'set.privacy',
      'btnStartTrialSettings':'set.sub_start',
      'btnSubPlans':'set.sub_plans',
      'btnUnlockPremium':'set.sub_unlock',
      'btnManageSub':'set.sub_manage',
      'btnShowPaywallSettings':'set.sub_show_paywall',
      'btnResetPremium':'set.sub_reset'
    };
    Object.keys(mapBtn).forEach(function(id){
      var el=$(id); if(el) el.textContent=t(mapBtn[id]);
    });
    var bmc=$('bmcLink'); if(bmc) bmc.textContent=t('set.sub_bmc');
    var pref=document.querySelector('label[for="uiLangSelect"]');
    if(pref) pref.textContent=t('set.preferred');
    document.querySelectorAll('#settings .setting-card').forEach(function(c){
      var l=c.querySelector('.lbl');
      if(l && l.getAttribute('data-i18n')==='set.info'){
        var body=c.querySelector('#infoBody') || c.querySelector('div[style]');
        if(body && body.id!=='trialHint' && !body.id) {
          /* skip dynamic status lines */
        }
        var ib=c.querySelector('#infoBody');
        if(ib) ib.textContent=t('set.info_body');
      }
    });
    document.querySelectorAll('[data-theme-btn]').forEach(function(b){
      var v=b.getAttribute('data-theme-btn');
      if(v==='system') b.textContent=t('set.system');
      else if(v==='dark') b.textContent=t('set.dark');
      else if(v==='light') b.textContent=t('set.light');
    });
    document.querySelectorAll('[data-sound-btn]').forEach(function(b){
      var v=b.getAttribute('data-sound-btn');
      if(v==='on') b.textContent=t('set.on');
      else if(v==='off') b.textContent=t('set.off');
    });
    try{ updateSubStatusUI(); }catch(e){}
  }catch(e){}
  try{ fillUiLangSelect(); }catch(e){}
}
function applyUiLang(){
  try{ document.documentElement.lang = currentUiLang(); }catch(e){}
  applyStaticUi();
  try{ renderHome(); }catch(e){}
  try{
    if(typeof cur!=='undefined' && cur && !$('screen').hidden){
      if(cur==='rechner'&&typeof renderRechner==='function') renderRechner();
      else if(cur==='zufall'&&typeof renderZufall==='function') renderZufall();
      else if(cur==='finanzen'&&typeof renderFinanzen==='function') renderFinanzen();
      else if(cur==='tools'&&typeof renderTools==='function') renderTools();
      else if(cur==='bilder'&&typeof renderBilder==='function') renderBilder();
      else if(cur==='uebersetzer'&&typeof renderUebersetzer==='function') renderUebersetzer(typeof trTab!=='undefined'?trTab:undefined);
      else if(cur==='zeit'&&typeof renderZeit==='function') renderZeit();
      else if(cur==='dbmeter'&&typeof renderDbMeter==='function') renderDbMeter();
    }
  }catch(e){}
}
function translateOne(enText, lang){
  return fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(enText)+'&langpair=en|'+encodeURIComponent(lang))
    .then(function(r){ return r.json(); })
    .then(function(d){
      var res=(d&&d.responseStatus==200&&d.responseData&&d.responseData.translatedText)?d.responseData.translatedText:enText;
      if(/^MYMEMORY/i.test(res)||/QUOTA|LIMIT/i.test(res)) res=enText;
      return res;
    }).catch(function(){ return enText; });
}
function ensureLangPack(lang, done){
  lang = String(lang||'en').toLowerCase().slice(0,2);
  if(!lang || lang==='en'){ if(done) done(true); return; }
  if(UI_PACKS[lang]){ if(done) done(true); return; }
  if(!P.i18nCache) P.i18nCache={};
  if(!P.i18nCache[lang]) P.i18nCache[lang]={};
  var items=[], seen={};
  Object.keys(UI_EN).forEach(function(k){
    var en=UI_EN[k];
    if(!en) return;
    if(P.i18nCache[lang][k]!=null) return;
    if(seen[en]) return;
    seen[en]=1;
    items.push({key:k, en:en});
  });
  if(!items.length){ if(done) done(true); return; }
  var status=$('locStatus');
  if(status) status.textContent='Translating…';
  var CHUNK=40, idx=0;
  function runChunk(){
    if(idx>=items.length){
      save();
      if(done) done(true);
      return;
    }
    var slice=items.slice(idx, idx+CHUNK);
    idx+=CHUNK;
    Promise.all(slice.map(function(item){
      return translateOne(item.en, lang).then(function(res){
        P.i18nCache[lang][item.key]=res;
      });
    })).then(function(){
      if(status) status.textContent='Translating… '+Math.min(idx,items.length)+'/'+items.length;
      runChunk();
    }).catch(function(){ runChunk(); });
  }
  runChunk();
}
function fillUiLangSelect(){
  var sel=$('uiLangSelect'); if(!sel) return;
  var cur=currentUiLang();
  var keys=Object.keys(LANGS).sort(function(a,b){ return String(LANGS[a]).localeCompare(String(LANGS[b])); });
  sel.innerHTML=keys.map(function(k){
    return '<option value="'+k+'"'+(k===cur?' selected':'')+'>'+(LANGS[k]||k)+' ('+k+')</option>';
  }).join('');
  sel.value=cur;
}
function updateLocStatus(){
  var el=$('locStatus'); if(!el) return;
  var lang=currentUiLang();
  var name=LANGS[lang]||lang;
  var tf=(P.trans&&P.trans.from)||'–', tt=(P.trans&&P.trans.to)||'–';
  el.textContent=tfmt('set.lang_current', name, (LANGS[tf]||tf), (LANGS[tt]||tt));
}
function detectLangFromBrowser(){
  var list=[];
  try{
    if(navigator.languages&&navigator.languages.length) list=Array.prototype.slice.call(navigator.languages);
    else if(navigator.language) list=[navigator.language];
  }catch(e){}
  for(var i=0;i<list.length;i++){
    var code=String(list[i]||'').toLowerCase().replace('_','-');
    var primary=code.split('-')[0];
    if(primary==='nb'||primary==='nn') primary='no';
    if(LANGS[primary]) return {lang:primary, source:'browser'};
  }
  return null;
}
function applyDetectedLang(lang, source, silent){
  lang = String(lang||'').toLowerCase().replace('_','-').split('-')[0];
  if(lang==='nb'||lang==='nn') lang='no';
  if(!lang) return false;
  if(!LANGS[lang] && lang!=='en') {
    /* still allow if we have a pack */
    if(!UI_PACKS[lang] && lang!=='en') return false;
  }
  P.uiLang = lang;
  P.locLang = lang;
  P.locAsked = true;
  if(P.trans){
    if(lang==='en'){ P.trans.from='en'; P.trans.to='de'; }
    else { P.trans.from=lang; P.trans.to='en'; }
  }
  if(P.live){
    if(lang==='en'){ P.live.from='en'; P.live.to='de'; }
    else { P.live.from=lang; P.live.to='en'; }
  }
  try{ save(); }catch(e){}
  try{ document.documentElement.lang = lang; }catch(e){}
  applyUiLang();
  try{ fillUiLangSelect(); updateLocStatus(); }catch(e){}
  if(!silent){
    try{ toast(tfmt('set.lang_ready', (LANGS[lang]||lang))); }catch(e){}
  }
  ensureLangPack(lang, function(){
    applyUiLang();
    try{ fillUiLangSelect(); updateLocStatus(); }catch(e){}
  });
  return true;
}
function detectLocation(force, silent){
  if(P.locAsked && !force){ updateLocStatus(); return; }
  var found = detectLangFromBrowser();
  if(found){
    applyDetectedLang(found.lang, found.source || 'browser', silent !== false);
  } else {
    P.locAsked = true;
    if(!P.uiLang){ P.uiLang = 'en'; P.locLang = 'en'; }
    save();
    applyUiLang();
  }
  updateLocStatus();
}
function maybeAutoDetectLang(){
  if(P.uiLang || P.locLang){ updateLocStatus(); applyUiLang(); return; }
  setTimeout(function(){ detectLocation(false, true); }, 300);
}

var LANG_LOCALE={de:'de-DE',en:'en-US',fr:'fr-FR',es:'es-ES',it:'it-IT',pl:'pl-PL',tr:'tr-TR',pt:'pt-BR',nl:'nl-NL',ru:'ru-RU',zh:'zh-CN',ja:'ja-JP',ko:'ko-KR',ar:'ar-SA',hi:'hi-IN',sv:'sv-SE',cs:'cs-CZ',el:'el-GR',hu:'hu-HU',ro:'ro-RO',uk:'uk-UA',vi:'vi-VN',id:'id-ID',th:'th-TH',he:'he-IL',da:'da-DK',fi:'fi-FI',no:'nb-NO',sk:'sk-SK',bg:'bg-BG',hr:'hr-HR',sr:'sr-RS',lt:'lt-LT',lv:'lv-LV',et:'et-EE'};
/* Prefer BCP-47 tags SpeechRecognition / speechSynthesis understand best */
function langLocale(code){
  code=String(code||'en').toLowerCase().split(/[-_]/)[0];
  return LANG_LOCALE[code]||(code+'-'+code.toUpperCase());
}
function langPrefix(code){return String(code||'').toLowerCase().split(/[-_]/)[0];}
/* Pick best installed voice for a language (critical for non-German TTS) */
function pickVoiceFor(lang){
  if(!window.speechSynthesis) return null;
  var want=langPrefix(lang), full=langLocale(lang).toLowerCase();
  var voices=[];
  try{voices=window.speechSynthesis.getVoices()||[];}catch(e){return null;}
  if(!voices.length) return null;
  var exact=null, prefix=null, localExact=null, localPrefix=null;
  for(var i=0;i<voices.length;i++){
    var v=voices[i], vl=String(v.lang||'').toLowerCase(), vp=vl.split(/[-_]/)[0];
    if(vl===full||vl.replace('_','-')===full){
      if(v.localService) localExact=v; else if(!exact) exact=v;
    }else if(vp===want){
      if(v.localService) localPrefix=v; else if(!prefix) prefix=v;
    }
  }
  return localExact||exact||localPrefix||prefix||null;
}
/* Warm voices list (Chrome loads async) */
if(typeof window!=='undefined'&&window.speechSynthesis){
  try{window.speechSynthesis.getVoices();}catch(e){}
  if(window.speechSynthesis.onvoiceschanged!==undefined){
    window.speechSynthesis.onvoiceschanged=function(){try{window.speechSynthesis.getVoices();}catch(e){}};
  }
}
function renderTools(tab){
  tTab=tab||tTab||'qr';
  if(tTab!=='qr'&&tTab!=='barcode') tTab='qr';
  if(tTab==='barcode' && !canUseFeature('barcode')){
    try{ showPaywall(); toast(t('pay.need_plus')); }catch(e){}
    tTab='qr';
  }
  if(!P.bc) P.bc={text:'',fmt:'code128'};
  var tabItems=[{id:'qr',label:'QR',icon:'qr'}];
  if(canUseFeature('barcode')) tabItems.push({id:'barcode',label:'Barcode',icon:'barcode'});
  else tabItems.push({id:'barcode',label:'Barcode 🔒',icon:'barcode'});
  var tabs=segTabs('ttab',tabItems,tTab);
  var c='';
  if(tTab==='qr'){
    c=groupTitle('Content')+group(
      '<div class="fld"><label for="qr-input">Text or link</label><div class="inp"><input id="qr-input" type="text" maxlength="500" value="'+esc(P.qr.text)+'" placeholder="Enter link or text…"></div></div>'+
      '<div class="qr-box" id="qrImg"></div>'
    )+bottomActions(iconBtn('qrDl','download','Download','ghost'))+histBlock('qrHist');
  }else{
    var fmt=P.bc.fmt||'code128';
    var fmtOpts=[
      ['code128','Allgemein — Code 128'],
      ['code39','Einfach — Code 39'],
      ['ean13','Produkt — EAN-13']
    ].map(function(o){return '<option value="'+o[0]+'"'+(fmt===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('');
    var ph=fmt==='ean13'?'12 oder 13 Ziffern (z. B. 4006381333931)':fmt==='code39'?'A–Z und Zahlen…':'Text oder Zahlen…';
    c=groupTitle('Barcode')+group(
      '<div class="fld"><label for="bc-fmt">Format</label><select id="bc-fmt">'+fmtOpts+'</select></div>'+
      '<div class="fld"><label for="bc-input">Inhalt</label><div class="inp"><input id="bc-input" type="text" maxlength="80" value="'+esc(P.bc.text)+'" placeholder="'+esc(ph)+'"></div></div>'+
      '<div class="barcode-box" id="bcImg"></div>'+
      '<p class="hint" id="bcHint" style="text-align:left;margin-top:6px;line-height:1.4"></p>'
    )+bottomActions(iconBtn('bcDl','download','Download','ghost'))+histBlock('bcHist');
  }
  $('body').innerHTML='<div class="card">'+tabs+c+'</div>';
  if(tTab==='qr'){ makeQR(P.qr.text); renderHistList('qrHist'); }
  else { makeBarcode(); renderHistList('bcHist'); }
}
function doTranslate(){
  var txt=P.trans.text.trim(), req=++trReq;
  if(!txt){P.trans.res='';if($('transOut')){$('transOut').textContent='Translation';$('transOut').classList.add('placeholder');}save();return;}
  if(P.trans.from===P.trans.to){P.trans.res=txt;if($('transOut')){$('transOut').textContent=txt;$('transOut').classList.remove('placeholder');}save();return;}
  if($('transOut')){$('transOut').textContent='…';$('transOut').classList.add('placeholder');}
  fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(txt)+'&langpair='+P.trans.from+'|'+P.trans.to)
    .then(function(r){return r.json();})
    .then(function(d){
      if(req!==trReq) return;
      if(d&&d.responseStatus==200&&d.responseData&&d.responseData.translatedText){
        P.trans.res=d.responseData.translatedText; save();
        if($('transOut')){$('transOut').textContent=P.trans.res;$('transOut').classList.remove('placeholder');}
      }else{
        if($('transOut')) $('transOut').textContent='Error: '+((d&&d.responseDetails)||'no translation received');
      }
    })
    .catch(function(){if(req===trReq&&$('transOut'))$('transOut').textContent='Error: no connection';});
}
var qrLastUrl='';
function isDarkTheme(){
  return document.documentElement.getAttribute('data-theme')==='dark';
}
function makeQR(t){
  var el=$('qrImg'); if(!el) return;
  if(!String(t).trim()){el.textContent='Enter text to generate a QR code.'; qrLastUrl=''; return;}
  var img=new Image();
  img.alt='QR Code'; img.width=170; img.height=170;
  img.onload=function(){if($('qrImg')===el){el.innerHTML='';el.appendChild(img);}};
  img.onerror=function(){if($('qrImg')===el) el.textContent='Could not load QR code (offline?).';};
  // Light: schwarzer Code auf weiß · Dark: weißer Code auf schwarz
  var dark=isDarkTheme();
  var bg=dark?'0-0-0':'255-255-255', fg=dark?'255-255-255':'0-0-0';
  qrLastUrl='https://api.qrserver.com/v1/create-qr-code/?size=512x512&margin=8&color='+fg+'&bgcolor='+bg+'&data='+encodeURIComponent(t);
  img.src='https://api.qrserver.com/v1/create-qr-code/?size=340x340&margin=0&color='+fg+'&bgcolor='+bg+'&data='+encodeURIComponent(t);
}

function downloadQR(){
  if(!qrLastUrl){toast('No QR code');return;}
  fetch(qrLastUrl).then(function(r){return r.blob();}).then(function(b){
    var a=document.createElement('a');
    a.href=URL.createObjectURL(b);
    a.download='qrcode.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},1500);
    toast('QR code saved');
  }).catch(function(){toast('Download failed');});
}

/* ---------- Barcode (offline Code128 / Code39 / EAN-13) ---------- */
var bcCanvas=null;
// Code 128 patterns: 0=space, 1=bar; each string is 11 modules (start/stop differ)
var C128_PAT=[
  '11011001100','11001101100','11001100110','10010011000','10010001100','10001001100','10011001000','10011000100','10001100100','11001001000',
  '11001000100','11000100100','10110011100','10011011100','10011001110','10111001100','10011101100','10011100110','11001110010','11001011100',
  '11001001110','11011100100','11001110100','11101101110','11101001100','11100101100','11100100110','11101100100','11100110100','11100110010',
  '11011011000','11011000110','11000110110','10100011000','10001011000','10001000110','10110001000','10001101000','10001100010','11010001000',
  '11000101000','11000100010','10110111000','10110001110','10001101110','10111011000','10111000110','10001110110','11101110110','11010001110',
  '11000101110','11011101000','11011100010','11011101110','11101011000','11101000110','11100010110','11101101000','11101100010','11100011010',
  '11101111010','11001000010','11110001010','10100110000','10100001100','10010110000','10010000110','10000101100','10000100110','10110010000',
  '10110000100','10011010000','10011000010','10000110100','10000110010','11000010010','11001010000','11110111010','11000010100','10001111010',
  '10100111100','10010111100','10010011110','10111100100','10011110100','10011110010','11110100100','11110010100','11110010010','11011011110',
  '11011110110','11110110110','10101111000','10100011110','10001011110','10111101000','10111100010','11110101000','11110100010','10111011110',
  '10111101110','11101011110','11110101110','11010000100','11010010000','11010011100','11000111010'
];
var C128_START_B=104, C128_STOP=106;
var C39_MAP={
  '0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn',
  'A':'wnnnnwnnw','B':'nnwnnwnnw','C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn','G':'nnnnnwwnw','H':'wnnnnwwnn','I':'nnwnnwwnn','J':'nnnnwwwnn',
  'K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww','O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn','S':'nnwnnnwwn','T':'nnnnwnwwn',
  'U':'wwnnnnnnw','V':'nwwnnnnnw','W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn','-':'nwnnnnwnw','.':'wwnnnnwnn',' ':'nwwnnnwnn','*':'nwnnwnwnn',
  '$':'nwnwnwnnn','/':'nwnwnnnwn','+':'nwnnnwnwn','%':'nnnwnwnwn'
};
var EAN_L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
var EAN_G=['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
var EAN_R=['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
var EAN_PARITY=['000000','001011','001101','001110','010011','011001','011100','010101','010110','011010'];

function c128Encode(text){
  var codes=[C128_START_B], sum=C128_START_B;
  for(var i=0;i<text.length;i++){
    var c=text.charCodeAt(i);
    if(c<32||c>126) return null;
    var val=c-32;
    codes.push(val);
    sum+=(i+1)*val;
  }
  codes.push(sum%103);
  codes.push(C128_STOP);
  return codes;
}
function c39Encode(text){
  text=String(text).toUpperCase();
  if(!/^[0-9A-Z\-\. $/+%]*$/.test(text)) return null;
  return '*'+text+'*';
}
function ean13Encode(text){
  var d=String(text).replace(/\D/g,'');
  if(d.length===12){
    var s=0;
    for(var i=0;i<12;i++) s+=(i%2===0?1:3)*parseInt(d[i],10);
    d+=String((10-(s%10))%10);
  }
  if(d.length!==13||!/^\d{13}$/.test(d)) return null;
  return d;
}
function drawBars(ctx, modules, barW, h, quiet, ink, paper){
  var x=quiet;
  ctx.fillStyle=paper; ctx.fillRect(0,0,modules.length*barW+quiet*2,h+24);
  ctx.fillStyle=ink;
  for(var i=0;i<modules.length;i++){
    if(modules[i]==='1') ctx.fillRect(x, 4, barW, h);
    x+=barW;
  }
  return x+quiet;
}
function modulesFromC128(codes){
  var m='';
  for(var i=0;i<codes.length;i++) m+=C128_PAT[codes[i]];
  m+='11'; // stop terminal bar
  return m;
}
function modulesFromC39(s){
  var m='', i, j, pat, w;
  for(i=0;i<s.length;i++){
    pat=C39_MAP[s[i]]; if(!pat) return null;
    for(j=0;j<9;j++){
      w=pat[j]==='w'?3:1;
      var isBar=j%2===0;
      for(var k=0;k<w;k++) m+=isBar?'1':'0';
    }
    if(i<s.length-1) m+='0'; // inter-char gap
  }
  return m;
}
function modulesFromEAN13(d){
  var m='101';
  var parity=EAN_PARITY[parseInt(d[0],10)];
  for(var i=1;i<=6;i++){
    m+=(parity[i-1]==='0'?EAN_L:EAN_G)[parseInt(d[i],10)];
  }
  m+='01010';
  for(i=7;i<=12;i++) m+=EAN_R[parseInt(d[i],10)];
  m+='101';
  return m;
}
function makeBarcode(){
  var el=$('bcImg'); if(!el) return;
  if(!P.bc) P.bc={text:'',fmt:'code128'};
  var text=String(P.bc.text||'').trim();
  var fmt=P.bc.fmt||'code128';
  var hint=$('bcHint');
  var help={
    code128:'Code 128: universeller Strichcode für Text und Zahlen (Pakete, Tickets, intern).',
    code39:'Code 39: einfacher Industrie-Code (A–Z, 0–9). Weniger Daten, dafür sehr verbreitet.',
    ean13:'EAN-13: Produktbarcode im Handel (die 13 Ziffern unter dem Strichcode auf Verpackungen).'
  };
  if(!text){
    el.innerHTML='<span class="bc-empty">Inhalt eingeben – dann erscheint der Strichcode</span>';
    if(hint) hint.textContent=help[fmt]||'';
    bcCanvas=null;
    return;
  }
  var modules=null, label=text, err=null;
  if(fmt==='code128'){
    var codes=c128Encode(text);
    if(!codes) err='Nur normale Zeichen (Buchstaben, Zahlen, Satzzeichen).';
    else modules=modulesFromC128(codes);
  }else if(fmt==='code39'){
    var s=c39Encode(text);
    if(!s) err='Nur A–Z, 0–9 und - . $ / + % Leerzeichen.';
    else { modules=modulesFromC39(s); label=s; }
  }else if(fmt==='ean13'){
    var d=ean13Encode(text);
    if(!d) err='Bitte 12 oder 13 Ziffern eingeben (Produktnummer).';
    else { modules=modulesFromEAN13(d); label=d; }
  }
  if(err||!modules){
    el.innerHTML='<span class="bc-empty">'+esc(err||'Ungültiger Inhalt')+'</span>';
    if(hint) hint.textContent=help[fmt]||'';
    bcCanvas=null;
    return;
  }
  // Sharp rectangular barcode: black bars on white (scannable), no oval stretch
  var barW=3, quiet=16, h=100, labelH=22;
  var w=modules.length*barW+quiet*2;
  var canvas=document.createElement('canvas');
  var dpr=Math.min(2, window.devicePixelRatio||1);
  canvas.width=Math.ceil(w*dpr);
  canvas.height=Math.ceil((h+labelH+8)*dpr);
  canvas.style.width='100%';
  canvas.style.height='auto';
  canvas.style.maxWidth='100%';
  canvas.style.display='block';
  canvas.style.borderRadius='0';
  var ctx=canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  // Always black on white for real scanners
  drawBars(ctx, modules, barW, h, quiet, '#000000', '#FFFFFF');
  ctx.fillStyle='#000000';
  ctx.font='600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign='center';
  ctx.textBaseline='top';
  ctx.fillText(label, w/2, h+8);
  el.innerHTML='';
  el.appendChild(canvas);
  bcCanvas=canvas;
  if(hint) hint.textContent=help[fmt]||'';
}
function downloadBarcode(){
  if(!bcCanvas){toast('No barcode');return;}
  try{
    bcCanvas.toBlob(function(b){
      if(!b){toast('Download failed');return;}
      var a=document.createElement('a');
      a.href=URL.createObjectURL(b);
      a.download='barcode.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){URL.revokeObjectURL(a.href);},1500);
      toast('Barcode saved');
    },'image/png');
  }catch(e){toast('Download failed');}
}
function saveBcHist(){
  var t=P.bc&&P.bc.text?String(P.bc.text).trim():'';
  if(!t) return;
  var fmt=P.bc.fmt||'code128';
  var names={code128:'Allgemein (Code 128)',code39:'Einfach (Code 39)',ean13:'Produkt (EAN-13)'};
  var short=t.length>40?t.slice(0,40)+'…':t;
  pushHistNow('bcHist', names[fmt]||fmt, short, short, fmt, {text:t, fmt:fmt});
}

/* Timer */
function fmtTime(sec){var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0');}
function timerLeft(t){return t.done?0:t.paused?t.left:Math.max(0,Math.ceil((t.end-Date.now())/1000));}
function ensureNotifyPermission(){
  try{
    if(!('Notification' in window)) return;
    if(Notification.permission==='default'){
      Notification.requestPermission().catch(function(){});
    }
  }catch(e){}
}
function notifyUser(title, body){
  try{
    if(!('Notification' in window)) return;
    if(Notification.permission==='granted'){
      var n=new Notification(title,{body:body||'',tag:'shortcut-timer',silent:false});
      setTimeout(function(){try{n.close();}catch(e){}},8000);
    }
  }catch(e){}
}
function startTimer(sec,label){
  ensureNotifyPermission();
  lastNewTimer='t'+Date.now()+Math.floor(Math.random()*1000);
  P.timers.push({id:lastNewTimer,label:'Timer',total:sec*1000,end:Date.now()+sec*1000,paused:false,left:0,done:false});
  save(); renderTimerList();
}
function renderTimerList(){
  var el=$('tmList'); if(!el) return;
  if(!P.timers.length){el.innerHTML='';return;}
  el.innerHTML=P.timers.map(function(t){
    return '<div class="tm'+(t.done?' done':'')+(t.id===lastNewTimer?' new':'')+'"><div class="tm-head"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(t.label)+'</span><span class="mono" data-tt="'+t.id+'">'+(t.done?'Done!':fmtTime(timerLeft(t)))+'</span></div><div class="tm-bar"><i data-tb="'+t.id+'"></i></div><div class="tm-act">'+
      (t.done?'':'<button type="button" class="mini" data-ta="pause" data-tid="'+t.id+'">'+(t.paused?'Resume':'Pause')+'</button>')+
      '<button type="button" class="mini" data-ta="del" data-tid="'+t.id+'">'+(t.done?'OK':'Delete')+'</button></div></div>';
  }).join('');
  lastNewTimer=null;
  tickTimers(true);
}
function tickTimers(noCheck){
  var changed=false;
  P.timers.forEach(function(t){
    if(!noCheck&&!t.done&&!t.paused&&Date.now()>=t.end){
      t.done=true; changed=true;
      toast(t.label+' finished'); playSound('alarm'); vibrate([300,150,300,150,300]); notifyUser('Timer finished', t.label+' is done');
    }
    var tt=document.querySelector('[data-tt="'+t.id+'"]'), tb=document.querySelector('[data-tb="'+t.id+'"]');
    if(tt&&!t.done) tt.textContent=fmtTime(timerLeft(t));
    if(tb){var pct=t.done?100:Math.min(100,Math.max(0,100-timerLeft(t)*1000/t.total*100));tb.style.width=pct+'%';}
  });
  if(changed){save();renderTimerList();}
}
setInterval(function(){if(P.timers.length) tickTimers(false);},500);

/* ---------- Animations-Helfer ---------- */
var lastNewTimer=null;
function pop(id,c){
  var e=typeof id==='string'?$(id):id; if(!e) return;
  c=c||'pop'; e.classList.remove(c); void e.offsetWidth; e.classList.add(c);
}
var lastTabDir='right';
/* Animate ONLY content BELOW the multi-tool switch bar — topbar + seg-bar stay fixed */
function fxIn(dir){
  dir=dir||lastTabDir||'right';
  lastTabDir=dir;
  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      var body=$('body');
      if(!body) return;
      var card=body.querySelector('.card');
      var targets=[];
      if(card){
        Array.prototype.forEach.call(card.children,function(el){
          /* Multi-tool switcher stays put */
          if(el.classList&&el.classList.contains('seg-bar')) return;
          targets.push(el);
        });
      }else{
        var edge=body.querySelector('.ruler-edge');
        if(edge) targets.push(edge);
        else if(body.firstElementChild&&!body.firstElementChild.classList.contains('topbar'))
          targets.push(body.firstElementChild);
      }
      if(!targets.length) return;
      var cls=dir==='left'?'fx-left':(dir==='up'?'fx-up':'fx-right');
      targets.forEach(function(el){
        el.classList.remove('fx','fx-right','fx-left','fx-up');
        void el.offsetWidth;
        el.classList.add(cls);
      });
    });
  });
}
function pad2(n){return String(n).padStart(2,'0');}
function fmtDate(t){return new Date(t).toLocaleString('en-US',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});}
function tabsHtml(attr,names,sel,iconMap){
  iconMap=iconMap||{};
  return '<div class="seg-bar">'+Object.keys(names).map(function(k){
    var ic=iconMap[k]?SEG_ICONS[iconMap[k]]:'';
    return '<button class="seg-btn" type="button" data-'+attr+'="'+k+'"'+(sel===k?' aria-selected="true"':'')+' aria-label="'+esc(names[k])+'">'+ic+'<span class="seg-lab">'+esc(names[k])+'</span></button>';
  }).join('')+'</div>';
}

/* ---------- Einheiten ---------- */
var UNITS={
  len:{name:'Length',u:{mm:['Millimeter',0.001],cm:['Centimeter',0.01],m:['Meter',1],km:['Kilometer',1000],'in':['Inch',0.0254],ft:['Foot',0.3048],yd:['Yard',0.9144],mi:['Mile',1609.344]}},
  mass:{name:'Weight',u:{mg:['Milligram',1e-6],g:['Gram',0.001],kg:['Kilogram',1],t:['Tonne',1000],oz:['Ounce',0.028349523125],lb:['Pound (lb)',0.45359237]}},
  vol:{name:'Volume',u:{ml:['Milliliter',0.001],l:['Liter',1],tsp:['Teaspoon (US)',0.00492892159375],tbsp:['Tablespoon (US)',0.01478676478125],cup:['Cup (US)',0.2365882365],floz:['fl oz (US)',0.0295735295625],gal:['Gallon (US)',3.785411784]}},
  temp:{name:'Temp.',u:{c:['Celsius'],f:['Fahrenheit'],k:['Kelvin']}},
  spd:{name:'Speed',u:{ms:['m/s',1],kmh:['km/h',1/3.6],mph:['mph',0.44704],kn:['Knots',1852/3600]}}
};
var UNIT_DEF={len:['m','km'],mass:['kg','lb'],vol:['l','gal'],temp:['c','f'],spd:['kmh','mph']};
function convUnit(cat,v,from,to){
  if(cat==='temp'){
    var c=from==='c'?v:from==='f'?(v-32)*5/9:v-273.15;
    return to==='c'?c:to==='f'?c*9/5+32:c+273.15;
  }
  var u=UNITS[cat].u; return v*u[from][1]/u[to][1];
}
function fmtU(n){return n.toLocaleString('en-US',{maximumSignificantDigits:8});}

var trTab='text';
function renderUebersetzer(tab){
  stopLive();
  trTab=tab||trTab||'text';
  if(trTab!=='text'&&trTab!=='live') trTab='text';
  if(trTab==='live' && !canUseFeature('live')){
    try{ showPaywall(); toast(t('pay.need_plus')); }catch(e){}
    trTab='text';
  }
  var trItems=[{id:'text',label:'Text',icon:'translate'}];
  if(canUseFeature('live')) trItems.push({id:'live',label:'Live',icon:'mic'});
  else trItems.push({id:'live',label:'Live 🔒',icon:'mic'});
  var tabs=segTabs('trtab',trItems,trTab);
  function opts(sel){return Object.keys(LANGS).map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+LANGS[k]+'</option>';}).join('');}
  var c='';
  if(trTab==='text'){
    var tx=P.trans;
    var swapSvg='<svg viewBox="0 0 24 24"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>';
    var micSvg='<svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>';
    var spkSvg='<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 5a9 9 0 0 1 0 14"/></svg>';
    var copySvg='<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    var hasRes=!!(tx.res&&tx.res.trim());
    c='<div class="gt-wrap">'+
      '<div class="gt-langs">'+
        '<select id="t-from" aria-label="Source language">'+opts(tx.from)+'</select>'+
        '<button type="button" class="gt-swap" id="trSwap" aria-label="Swap languages">'+swapSvg+'</button>'+
        '<select id="t-to" aria-label="Target language">'+opts(tx.to)+'</select>'+
      '</div>'+
      '<div class="gt-box source">'+
        '<textarea id="t-text" maxlength="500" placeholder="Enter text">'+esc(tx.text)+'</textarea>'+
        '<div class="gt-actions">'+
          '<button type="button" class="gt-ico" id="trDict" aria-label="Dictate">'+micSvg+'</button>'+
          '<span class="spacer"></span>'+
        '</div>'+
      '</div>'+
      '<div class="gt-box target">'+
        '<div class="gt-result'+(hasRes?'':' placeholder')+'" id="transOut" aria-live="polite">'+(hasRes?esc(tx.res):'Translation')+'</div>'+
        '<div class="gt-actions">'+
          '<button type="button" class="gt-ico" id="trSpeak" aria-label="Speak">'+spkSvg+'</button>'+
          '<button type="button" class="gt-ico" id="trCopy" aria-label="Copy">'+copySvg+'</button>'+
          '<span class="spacer"></span>'+
        '</div>'+
      '</div>'+
    '</div>'+histBlock('transHist');
  }else{
    if(!P.live) P.live={from:'de',to:'en'};
    var micIcon='<svg viewBox="0 0 24 24" width="28" height="28" style="display:block;margin:0 auto"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M19 10v2a7 7 0 0 1-14 0v-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    c=group(
      '<div class="row">'+
        '<div class="fld" style="flex:1"><label for="lv-from">Person A</label><select id="lv-from">'+opts(P.live.from)+'</select></div>'+
        '<button type="button" class="mini" id="lvSwap" aria-label="Swap">⇄</button>'+
        '<div class="fld" style="flex:1"><label for="lv-to">Person B</label><select id="lv-to">'+opts(P.live.to)+'</select></div>'+
      '</div>'
    )+
    '<div style="display:flex;justify-content:center;padding:16px 0 8px">'+
      '<button type="button" id="lvToggle" aria-label="Microphone" style="width:72px;height:72px;border-radius:50%;border:0;background:var(--btn);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,113,227,.35)">'+micIcon+'</button>'+
    '</div>'+
    '<div id="lvStatus" class="hint" style="text-align:center;min-height:18px;margin-bottom:6px"></div>'+
    group(
      '<div id="lvHeard" style="font-size:14px;color:var(--muted);margin-bottom:8px;min-height:20px">0</div>'+
      '<div id="lvOut" style="font-size:17px;font-weight:600;min-height:24px">0</div>'
    );
  }
  $('body').innerHTML='<div class="card" style="gap:10px">'+tabs+c+'</div>';
  if(trTab==='text'){
    renderHistList('transHist');
    if(P.trans.text) doTranslate();
  }
}

function renderEinheiten(tab){
  var U=P.unit; if(tab) U.cat=tab;
  if(!UNITS[U.cat]&&U.cat!=='ruler') U.cat='len';
  U.sel=U.sel||{};
  var names={}; Object.keys(UNITS).forEach(function(k){names[k]=UNITS[k].name;});
  names.ruler='Ruler';
  var uIcons={len:'len',mass:'mass',vol:'vol',temp:'temp',spd:'spd',ruler:'ruler'};
  if(U.cat==='ruler'){
    $('body').innerHTML='';
    var edge=document.createElement('div');
    edge.className='ruler-edge';
    edge.innerHTML='<div class="ruler-topbar"><button type="button" class="back" id="rulerBack" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>'+
      '<div style="flex:1;overflow-x:auto">'+tabsHtml('utab',names,'ruler',uIcons)+'</div></div>'+
      '<div class="ruler-stage"><canvas id="rulerCanvas" class="ruler-canvas"></canvas></div>'+
      '<p class="ruler-hint">Align the edge with the screen edge · scale in cm</p>';
    $('body').appendChild(edge);
    var tb=document.querySelector('#screen .topbar'); if(tb) tb.style.display='none';
    drawRuler();
    setTimeout(drawRuler, 50);
    return;
  }
  var tb=document.querySelector('#screen .topbar'); if(tb) tb.style.display='';
  var cat=U.cat, defs=UNITS[cat].u, s=U.sel[cat];
  if(!s||!defs[s[0]]||!defs[s[1]]){s=U.sel[cat]=UNIT_DEF[cat].slice();}
  function opts(sel){return Object.keys(defs).map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(defs[k][0])+'</option>';}).join('');}
  $('body').innerHTML='<div class="card">'+tabsHtml('utab',names,cat,uIcons)+
    groupTitle('Convert')+group(
      '<div class="fld"><label for="u-val">Value</label><div class="inp"><input id="u-val" type="text" inputmode="decimal" autocomplete="off" value="'+esc(U.val)+'" placeholder="Enter value…"></div></div>'+
      '<div class="row"><div class="fld" style="flex:1"><label for="u-from">From</label><select id="u-from">'+opts(s[0])+'</select></div>'+
      '<button type="button" class="mini" id="uSwap" aria-label="Swap units">⇄</button>'+
      '<div class="fld" style="flex:1"><label for="u-to">To</label><select id="u-to">'+opts(s[1])+'</select></div></div>'+
      '<div class="out" id="uOut" aria-live="polite"></div><div class="hint" id="uInfo"></div>'
    )+histBlock('unitHist')+'</div>';
  updateUnit();
  renderHistList('unitHist', P.unit.cat);
}
function pxPerCm(){
  var d=document.createElement('div');
  d.style.cssText='position:absolute;left:-9999px;width:1cm;height:1cm;padding:0;margin:0;border:0';
  document.body.appendChild(d);
  var px=d.offsetWidth; document.body.removeChild(d);
  return px||37.8;
}
function drawRuler(){
  var canvas=$('rulerCanvas'); if(!canvas) return;
  var parent=canvas.parentNode, w=parent.clientWidth, h=parent.clientHeight;
  if(w<10||h<10) return;
  var dpr=window.devicePixelRatio||1;
  canvas.width=Math.floor(w*dpr); canvas.height=Math.floor(h*dpr);
  canvas.style.width=w+'px'; canvas.style.height=h+'px';
  var ctx=canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  var isDark=document.documentElement.getAttribute('data-theme')==='dark';
  ctx.fillStyle=isDark?'#111111':'#ffffff';
  ctx.fillRect(0,0,w,h);
  var ppc=pxPerCm(), ink=isDark?'#F5F5F7':'#1D1D1F', muted=isDark?'#98989D':'#6E6E73';
  ctx.lineWidth=1;
  // Linke Kante = vertikales Lineal, Striche am Rand
  var maxCm=Math.floor(h/ppc);
  ctx.font='11px system-ui,-apple-system,sans-serif';
  for(var cm=0; cm<=maxCm; cm++){
    var y=Math.round(cm*ppc)+0.5;
    ctx.strokeStyle=ink; ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(26,y); ctx.stroke();
    if(cm>0){ ctx.fillStyle=ink; ctx.fillText(String(cm), 30, y+4); }
    for(var mm=1; mm<10; mm++){
      var yy=Math.round(cm*ppc+mm*ppc/10)+0.5;
      if(yy>=h) break;
      var len=mm===5?16:9;
      ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(len,yy); ctx.stroke();
    }
  }
  ctx.fillStyle=muted; ctx.fillText('cm', 30, 12);
  // Obere Kante = horizontales Lineal
  var maxCmW=Math.floor(w/ppc);
  for(var c=0; c<=maxCmW; c++){
    var x=Math.round(c*ppc)+0.5;
    ctx.strokeStyle=ink; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,20); ctx.stroke();
    if(c>0){ ctx.fillStyle=ink; ctx.fillText(String(c), x+3, 32); }
    for(var m=1; m<10; m++){
      var xx=Math.round(c*ppc+m*ppc/10)+0.5;
      if(xx>=w) break;
      var ln=m===5?12:7;
      ctx.beginPath(); ctx.moveTo(xx,0); ctx.lineTo(xx,ln); ctx.stroke();
    }
  }
}

function updateUnit(){
  var o=$('uOut'); if(!o) return;
  var U=P.unit, cat=U.cat, s=U.sel[cat], v=N(U.val), defs=UNITS[cat].u;
  if(isNaN(v)){o.textContent='–';$('uInfo').textContent='';return;}
  var r=convUnit(cat,v,s[0],s[1]);
  var uval=fmtU(r)+' '+defs[s[1]][0];
  o.textContent=uval;
  $('uInfo').textContent=cat==='temp'?'':'1 '+defs[s[0]][0]+' = '+fmtU(convUnit(cat,1,s[0],s[1]))+' '+defs[s[1]][0];
  pop(o,'bump');
}
function saveUnitHist(){
  var U=P.unit, cat=U.cat, s=U.sel[cat], v=N(U.val), defs=UNITS[cat]&&UNITS[cat].u;
  if(!defs||isNaN(v)) return;
  var r=convUnit(cat,v,s[0],s[1]);
  var uval=fmtU(r)+' '+defs[s[1]][0];
  pushHistNow('unitHist', fmtU(v)+' '+defs[s[0]][0]+' → '+defs[s[1]][0], UNITS[cat].name, uval, cat, {
    cat:cat, val:String(U.val), from:s[0], to:s[1]
  });
}

/* ---------- Notes ---------- */
var nEdit=null, lastNote=null;
function renderNotizen(){
  var editing=nEdit?P.notes.filter(function(n){return n.id===nEdit;})[0]:null;
  if(nEdit&&!editing) nEdit=null;
  var list=P.notes.map(function(n){
    return '<div class="tm'+(n.id===lastNote?' new':'')+'"><div style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px">'+esc(n.text)+'</div><div class="tm-head" style="margin-top:6px"><span class="hint">'+esc(fmtDate(n.t))+'</span><span class="tm-act"><button type="button" class="mini" data-ne="'+n.id+'">Edit</button><button type="button" class="mini" data-nd="'+n.id+'">Delete</button></span></div></div>';
  }).join('');
  $('body').innerHTML='<div class="card"><div class="fld"><label for="n-text">'+(editing?'Edit note':'New note')+'</label><textarea id="n-text" rows="3" maxlength="2000" placeholder="Write something…">'+esc(editing?editing.text:'')+'</textarea></div>'+
    '<div class="row c"><button class="btn" type="button" id="nAdd">'+(editing?'Save changes':'Save note')+'</button>'+(editing?'<button class="btn ghost" type="button" id="nCancel" style="width:auto;white-space:nowrap">Cancel</button>':'')+'</div>'+
    '<div style="flex:1 1 80px;min-height:80px">'+(list||'<p class="hint" style="text-align:center;margin-top:8px">No notes.</p>')+'</div></div>';
  lastNote=null;
}

/* ---------- Password ---------- */
var PW_SETS={lower:'abcdefghijkmnopqrstuvwxyz',upper:'ABCDEFGHJKLMNPQRSTUVWXYZ',num:'23456789',sym:'!@#$%&*?+-_=:;.'};
var pwCur='', pwBits=0;
function genPw(){
  var o=P.pw, keys=['lower','upper','num','sym'].filter(function(k){return o[k];});
  if(!keys.length){keys=['lower'];o.lower=true;}
  var pool=keys.map(function(k){return PW_SETS[k];}).join(''), len=Math.min(64,Math.max(8,parseInt(o.len,10)||16)), out=[];
  keys.forEach(function(k){out.push(PW_SETS[k][rnd(PW_SETS[k].length)]);});
  while(out.length<len) out.push(pool[rnd(pool.length)]);
  for(var i=out.length-1;i>0;i--){var j=rnd(i+1),t=out[i];out[i]=out[j];out[j]=t;}
  pwCur=out.join(''); pwBits=len*Math.log2(pool.length);
}
function renderPasswort(){
  if(!pwCur) genPw();
  var o=P.pw;
  function chip(k,l){return '<button type="button" class="chip" data-pwc="'+k+'" aria-pressed="'+(!!o[k])+'">'+l+'</button>';}
  $('body').innerHTML='<div class="card"><div class="pw-out" id="pwOut" aria-live="polite"></div><div class="tm-bar" style="margin:0"><i id="pwBar"></i></div><div class="hint" id="pwStr"></div>'+
    '<div class="fld"><label for="pw-len">Length: <b id="pwLenV">'+o.len+'</b> characters</label><input type="range" id="pw-len" min="8" max="64" value="'+o.len+'"></div>'+
    '<div class="chips" role="group" aria-label="Character types">'+chip('lower','a–z')+chip('upper','A–Z')+chip('num','0–9')+chip('sym','#$%')+'</div>'+
    '<div class="hint">Without easily confused characters (l, I, O, 0, 1).</div>'+
    '<div class="row c"><button class="btn" type="button" id="pwGen">Generate new</button><button class="btn ghost" type="button" id="pwCopy">Copy</button></div></div>';
  updatePw(false);
}
function updatePw(animate){
  var out=$('pwOut'); if(!out) return;
  out.textContent=pwCur;
  var lbl,col; if(pwBits<40){lbl='Weak';col='var(--danger)';}else if(pwBits<60){lbl='Medium';col='#FF9F0A';}else if(pwBits<80){lbl='Strong';col='#30B0C7';}else{lbl='Very strong';col='#34C759';}
  var bar=$('pwBar'); if(bar){bar.style.width=Math.min(100,pwBits)+'%';bar.style.background=col;}
  $('pwStr').textContent='Strength: '+lbl+' (approx. '+Math.round(pwBits)+' bits)';
  if(animate) pop(out,'pop');
}

/* ---------- Zeit ---------- */
var yTab='stop', swRun=false, swStart=0, swAcc=0, swLaps=[], tmDigits='';
function swNow(){return swAcc+(swRun?Date.now()-swStart:0);}
function fmtSw(ms){
  var cs=Math.floor(ms/10)%100, s=Math.floor(ms/1000)%60, m=Math.floor(ms/60000)%60, h=Math.floor(ms/3600000);
  return (h?h+':':'')+pad2(m)+':'+pad2(s)+'.'+pad2(cs);
}
function todayIso(){var d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function renderZeit(tab){
  yTab=tab||yTab||'stop';
  if(yTab!=='stop'&&yTab!=='timer'&&yTab!=='date') yTab='stop';
  var tabs=segTabs('ytab',[
    {id:'stop',label:'Stopwatch',icon:'stop'},
    {id:'timer',label:'Timer',icon:'timer'},
    {id:'date',label:'Date',icon:'date'}
  ],yTab);
  var c='';
  if(yTab==='stop'){
    var laps=swLaps.slice().reverse().map(function(l,i){
      var n=swLaps.length-i;
      return '<div class="apple-lap"><span class="apple-lap-n">Lap '+n+'</span><span class="apple-lap-d">'+fmtSw(l.d)+'</span><span class="apple-lap-t">'+fmtSw(l.t)+'</span></div>';
    }).join('');
    var leftLbl = swRun ? 'Lap' : (swAcc>0 ? 'Reset' : 'Lap');
    var leftId = swRun ? 'swLap' : (swAcc>0 ? 'swReset' : 'swLap');
    var leftDis = (!swRun && swAcc===0) ? ' disabled' : '';
    var rightLbl = swRun ? 'Stop' : (swAcc>0 ? 'Resume' : 'Start');
    var rightCls = swRun ? 'apple-btn apple-btn-stop' : 'apple-btn apple-btn-start';
    c='<div class="apple-clock">'+
        '<div class="sw apple-time" id="swDisp" aria-live="off">'+fmtSw(swNow())+'</div>'+
        '<div class="apple-btn-row">'+
          '<button type="button" class="apple-btn apple-btn-side" id="'+leftId+'"'+leftDis+'>'+leftLbl+'</button>'+
          '<button type="button" class="'+rightCls+'" id="swGo">'+rightLbl+'</button>'+
        '</div>'+
        (laps?'<div class="apple-laps">'+laps+'</div>':'')+
      '</div>';
  }else if(yTab==='timer'){
    var show=tmDigits||'0';
    var mins=parseInt(show,10)||0;
    var hh=Math.floor(mins/60), mm=mins%60;
    var pretty = (hh?hh+':':'')+pad2(mm)+':00';
    c='<div class="apple-clock apple-timer">'+
        '<div class="tm-disp apple-time" id="tmDisp">'+esc(show)+'</div>'+
        '<div class="tm-unit">Minutes</div>'+
        '<div class="tm-pad apple-numpad">'+
          [1,2,3,4,5,6,7,8,9].map(function(n){return '<button type="button" data-tm="'+n+'">'+n+'</button>';}).join('')+
          '<button type="button" class="ghost-k" data-tm="C">C</button>'+
          '<button type="button" data-tm="0">0</button>'+
          '<button type="button" class="ghost-k apple-del" data-tm="C" aria-label="Clear">⌫</button>'+
        '</div>'+
        '<div class="apple-btn-row apple-timer-start">'+
          '<button type="button" class="apple-btn apple-btn-start" data-tm="go">Start</button>'+
        '</div>'+
        '<div class="apple-tm-list" id="tmList"></div>'+
      '</div>';
  }else{
    if(!P.dd.a) P.dd.a=todayIso(); if(!P.dd.b) P.dd.b=todayIso();
    c=groupTitle('Date range')+group(
      '<div class="row"><div class="fld" style="flex:1"><label for="d-a">From</label><div class="inp"><input id="d-a" type="date" value="'+esc(P.dd.a)+'"></div></div>'+
      '<div class="fld" style="flex:1"><label for="d-b">To</label><div class="inp"><input id="d-b" type="date" value="'+esc(P.dd.b)+'"></div></div></div>'
    )+groupTitle('Result')+group('<div id="dOut" aria-live="polite"></div>')+histBlock('dateHist');
  }
  $('body').innerHTML='<div class="card"'+(yTab==='timer'?' style="display:flex;flex-direction:column;min-height:100%"':'')+'>'+tabs+c+'</div>';
  if(yTab==='date'){updateDates();renderHistList('dateHist');}
  if(yTab==='timer'){ensureNotifyPermission();renderTimerList();}
}
function parseIso(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?Date.UTC(+m[1],+m[2]-1,+m[3]):NaN;}
function updateDates(){
  var el=$('dOut'); if(!el) return;
  var a=parseIso(P.dd.a), b=parseIso(P.dd.b);
  if(isNaN(a)||isNaN(b)){el.innerHTML='<div class="out">–</div>';return;}
  var days=Math.round((b-a)/864e5), abs=Math.abs(days);
  var d1=new Date(Math.min(a,b)), d2=new Date(Math.max(a,b));
  var y=d2.getUTCFullYear()-d1.getUTCFullYear(), m=d2.getUTCMonth()-d1.getUTCMonth(), d=d2.getUTCDate()-d1.getUTCDate();
  if(d<0){m--;d+=new Date(Date.UTC(d2.getUTCFullYear(),d2.getUTCMonth(),0)).getUTCDate();}
  if(m<0){y--;m+=12;}
  var wd=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(b).getUTCDay()];
  el.innerHTML='<div class="out" style="margin:6px 0">'+abs.toLocaleString('en-US')+(abs===1?' day':' days')+'</div>'+
    '<div class="out-line"><span>Weeks</span><b>'+Math.floor(abs/7)+' w + '+abs%7+' d</b></div>'+
    '<div class="out-line"><span>Calendar</span><b>'+y+' y, '+m+' m, '+d+' d</b></div>'+
    '<div class="out-line"><span>Weekday of “To”</span><b>'+wd+'</b></div>'+
    (days<0?'<div class="hint">“To” is before “From”.</div>':'');
  pop(el.firstChild,'bump');
}
function saveDateHist(){
  var a=parseIso(P.dd.a), b=parseIso(P.dd.b);
  if(isNaN(a)||isNaN(b)) return;
  var days=Math.round((b-a)/864e5), abs=Math.abs(days);
  pushHistNow('dateHist', P.dd.a+' → '+P.dd.b, 'Date calculator', abs+' day'+(abs===1?'':'s'), '', {
    a:P.dd.a, b:P.dd.b
  });
}
setInterval(function(){var d=$('swDisp');if(d&&swRun) d.textContent=fmtSw(swNow());},50);

/* Klicks der neuen Apps */
$('body').addEventListener('click',function(e){
  var t, el=e.target;
  if((t=el.closest('[data-hdel]'))){
    var key=t.dataset.hdel, id=+t.dataset.hid;
    if(key){
      if(!Array.isArray(P[key]))P[key]=[];
      P[key]=P[key].filter(function(h){return +h.id!==id;});
      save();
      var kind=null;
      if(key==='zufallHist') kind=zTab;
      else if(key==='unitHist') kind=P.unit&&P.unit.cat;
      renderHistList(key, kind);
      if(key==='finHist') renderFinHist();
    }
    return;
  }
  if((t=el.closest('[data-hopen]'))){
    openHistEntry(t.dataset.hopen, t.dataset.hid);
    return;
  }
  if((t=el.closest('[data-fhdel]'))){
    var id=+t.dataset.fhdel;
    if(!Array.isArray(P.finHist))P.finHist=[];
    P.finHist=P.finHist.filter(function(h){return +h.id!==id;});save();renderFinHist();
    return;
  }
  if(el.closest('#rulerBack')){var tb=document.querySelector('#screen .topbar'); if(tb) tb.style.display=''; showHome(); return;}
  if((t=el.closest('[data-utab]'))){var order=['len','mass','vol','temp','spd','ruler']; var ni=order.indexOf(t.dataset.utab), oi=order.indexOf(P.unit.cat); fxIn(ni>=oi?'right':'left'); renderEinheiten(t.dataset.utab); return;}
  if(el.closest('#uSwap')){P.unit.sel[P.unit.cat].reverse();save();renderEinheiten();return;}
  if((t=el.closest('[data-ytab]'))){var order=['stop','timer','date']; var ni=order.indexOf(t.dataset.ytab), oi=order.indexOf(yTab); fxIn(ni>=oi?'right':'left'); renderZeit(t.dataset.ytab); return;}
  if(el.closest('#swGo')){
    
    if(swRun){swAcc+=Date.now()-swStart;swRun=false;}else{swStart=Date.now();swRun=true;}
    renderZeit('stop');return;
  }
  if(el.closest('#swLap')){
    if(!swRun) return; 
    var now=swNow(), prev=swLaps.length?swLaps[swLaps.length-1].t:0;
    swLaps.push({t:now,d:now-prev}); renderZeit('stop');return;
  }
  if(el.closest('#swReset')){swRun=false;swAcc=0;swStart=0;swLaps=[];renderZeit('stop');return;}
  if(el.closest('#nAdd')){
    var txt=($('n-text').value||'').trim();
    if(!txt){toast('Please enter something first');return;}
    if(nEdit){
      var n=P.notes.filter(function(x){return x.id===nEdit;})[0];
      if(n){n.text=txt;n.t=Date.now();lastNote=n.id;}
      nEdit=null;
    }else{
      var id='n'+Date.now()+Math.floor(Math.random()*1000);
      P.notes.unshift({id:id,text:txt,t:Date.now()}); lastNote=id;
    }
    save();renderNotizen();return;
  }
  if(el.closest('#nCancel')){nEdit=null;renderNotizen();return;}
  if((t=el.closest('[data-ne]'))){nEdit=t.dataset.ne;renderNotizen();var ta=$('n-text');if(ta){ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);}return;}
  if((t=el.closest('[data-nd]'))){
    P.notes=P.notes.filter(function(x){return x.id!==t.dataset.nd;});
    if(nEdit===t.dataset.nd) nEdit=null;
    save();toast('Note deleted');renderNotizen();return;
  }
  if(el.closest('#pwGen')){genPw();updatePw(true);return;}
  if(el.closest('#pwCopy')){
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(pwCur).then(function(){toast('Password copied');},function(){toast('Copy failed');});
    else toast('Copy failed');
    return;
  }
  if((t=el.closest('[data-pwc]'))){
    var k=t.dataset.pwc, o=P.pw, active=['lower','upper','num','sym'].filter(function(x){return o[x];});
    if(o[k]&&active.length===1){toast('At least one character type required');return;}
    o[k]=!o[k]; save(); genPw(); renderPasswort(); pop('pwOut');return;
  }
});
$('body').addEventListener('input',function(e){
  var id=e.target.id, v=e.target.value;
  if(id==='u-val'){P.unit.val=v;save();updateUnit();return;}
  if(id==='pw-len'){P.pw.len=parseInt(v,10)||16;save();if($('pwLenV'))$('pwLenV').textContent=P.pw.len;genPw();updatePw(false);return;}
  if(id==='d-a'||id==='d-b'){P.dd[id==='d-a'?'a':'b']=v;save();updateDates();}
});
$('body').addEventListener('change',function(e){
  var id=e.target.id;
  if(id==='u-from'||id==='u-to'){P.unit.sel[P.unit.cat]=[$('u-from').value,$('u-to').value];save();updateUnit();}
});

/* ---------- dB Meter ---------- */
var dbStream=null, dbCtx=null, dbAnalyser=null, dbRaf=null, dbRunning=false;
var dbMax=-60, dbCurrent=-60, dbStartedAt=0;
function stopDbMeter(saveHist){
  var wasRunning=dbRunning;
  dbRunning=false;
  try{ if(wasRunning) resumeVoiceAfterMic(); }catch(e){}
  if(dbRaf){cancelAnimationFrame(dbRaf);dbRaf=null;}
  if(dbStream){try{dbStream.getTracks().forEach(function(t){t.stop();});}catch(e){} dbStream=null;}
  if(dbCtx){try{dbCtx.close();}catch(e){} dbCtx=null;}
  dbAnalyser=null;
  if(saveHist&&wasRunning&&dbMax>-85){
    var dur=Math.max(1,Math.round((Date.now()-dbStartedAt)/1000));
    var shown=Math.round(Math.max(0,Math.min(120,dbMax+94)));
    var label=dbMax>-20?'Very loud':dbMax>-35?'Loud':dbMax>-50?'Normal':dbMax>-65?'Soft':'Quiet';
    pushHistNow('dbHist','Peak ca. '+shown+' dB', label+' · '+dur+'s session', shown+' dB');
    renderHistList('dbHist');
  }
}
var dbTab='sound';
var levelBeta=0, levelGamma=0, levelListening=false, levelHandler=null;

function stopLevel(){
  levelListening=false;
  if(levelHandler){
    try{ window.removeEventListener('deviceorientation', levelHandler); }catch(e){}
    levelHandler=null;
  }
}

function updateLevelUI(beta, gamma){
  levelBeta=beta; levelGamma=gamma;
  /* Spirit level:
     - Flat (on table): beta≈0, gamma≈0 → use the larger of |beta|,|gamma| as tilt
     - Upright portrait: beta≈±90 → left/right is gamma
     - Upright landscape: gamma≈±90 → use beta offset
  */
  var absB = Math.abs(beta), absG = Math.abs(gamma);
  var tilt, axisLabel;
  if(absB < 45 && absG < 45){
    /* mostly flat – show dominant axis tilt for bubble (horizontal = gamma) */
    tilt = gamma;
    axisLabel = 'flat';
  } else if(absB >= absG){
    /* upright-ish portrait: beta near ±90 */
    tilt = gamma;
    axisLabel = 'portrait';
  } else {
    /* upright landscape: gamma near ±90 */
    tilt = beta;
    axisLabel = 'landscape';
  }
  tilt = Math.max(-45, Math.min(45, tilt));
  var pct = 50 + (tilt / 45) * 48;
  pct = Math.max(2, Math.min(98, pct));
  var bubble = $('levelBubble');
  if(bubble) bubble.style.left = pct + '%';
  var ang = $('levelAngle');
  var mag = Math.sqrt(beta*beta + gamma*gamma);
  /* When flat, "level" means both axes near 0; when upright, only the side tilt */
  var levelErr = (axisLabel === 'flat') ? Math.max(absB, absG) : Math.abs(tilt);
  if(ang){
    ang.textContent = (tilt>=0?'+':'') + tilt.toFixed(1) + '°';
    ang.className = 'level-angle' + (levelErr < 1.5 ? ' level-ok' : '');
  }
  var bx = $('levelBeta'), gx = $('levelGamma');
  if(bx){ bx.textContent = (beta>=0?'+':'') + beta.toFixed(1) + '°'; bx.className = 'val' + (absB < 1.5 && axisLabel==='flat' ? ' level-ok' : ''); }
  if(gx){ gx.textContent = (gamma>=0?'+':'') + gamma.toFixed(1) + '°'; gx.className = 'val' + (absG < 1.5 && axisLabel==='flat' ? ' level-ok' : ''); }
  var st = $('levelStatus');
  if(st){
    if(levelErr < 1.5) st.textContent = 'Level · hold steady';
    else if(levelErr < 4) st.textContent = 'Almost level';
    else if(axisLabel === 'flat') st.textContent = absB >= absG ? (beta > 0 ? 'Tilt forward' : 'Tilt back') : (gamma > 0 ? 'Tilt right' : 'Tilt left');
    else st.textContent = tilt > 0 ? 'Tilt right' : 'Tilt left';
  }
}

function startLevel(){
  if(levelListening) return;
  function onOrient(e){
    var beta = e.beta != null ? e.beta : 0;
    var gamma = e.gamma != null ? e.gamma : 0;
    updateLevelUI(beta, gamma);
  }
  levelHandler = onOrient;
  function bind(){
    window.addEventListener('deviceorientation', levelHandler, true);
    levelListening = true;
    if($('levelStatus')) $('levelStatus').textContent = 'Move phone to level…';
  }
  if(typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function'){
    DeviceOrientationEvent.requestPermission().then(function(state){
      if(state === 'granted') bind();
      else { toast('Motion permission denied'); if($('levelStatus')) $('levelStatus').textContent = 'Permission denied'; }
    }).catch(function(){ toast('Motion permission failed'); });
  } else if('DeviceOrientationEvent' in window){
    bind();
  } else {
    toast('Orientation sensor not supported');
    if($('levelStatus')) $('levelStatus').textContent = 'Not supported on this device';
  }
}

function stopCompass(){
  compassListening=false;
  if(compassHandler){
    try{ window.removeEventListener('deviceorientationabsolute', compassHandler); }catch(e){}
    try{ window.removeEventListener('deviceorientation', compassHandler); }catch(e){}
    compassHandler=null;
  }
}
var compassListening=false, compassHandler=null, compassHeading=0;

function updateCompassUI(heading){
  compassHeading = ((heading%360)+360)%360;
  var needle = $('compassNeedle');
  /* Needle points to magnetic north relative to device top */
  if(needle) needle.style.transform = 'rotate('+(-compassHeading)+'deg)';
  var deg = $('compassDeg');
  if(deg) deg.textContent = Math.round(compassHeading)+'°';
  var dirs = ['N','NE','E','SE','S','SW','W','NW'];
  var idx = Math.round(compassHeading/45)%8;
  var lab = $('compassDir');
  if(lab) lab.textContent = dirs[idx];
  var st = $('compassStatus');
  if(st) st.textContent = 'Heading · '+dirs[idx]+' · '+Math.round(compassHeading)+'°';
}

function screenOrientationOffset(){
  try{
    var a = (screen.orientation && typeof screen.orientation.angle === 'number')
      ? screen.orientation.angle
      : (typeof window.orientation === 'number' ? window.orientation : 0);
    return ((a%360)+360)%360;
  }catch(e){ return 0; }
}

function startCompass(){
  if(compassListening) return;
  var lastAbs = false;
  function onOrient(e){
    var h = null;
    /* iOS Safari: webkitCompassHeading is degrees from magnetic north */
    if(typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading)){
      h = e.webkitCompassHeading;
      lastAbs = true;
    } else if(e.absolute === true && typeof e.alpha === 'number' && !isNaN(e.alpha)){
      /* Absolute orientation: alpha is compass heading from north (CW from north on many Android) */
      h = e.alpha;
      lastAbs = true;
    } else if(typeof e.alpha === 'number' && !isNaN(e.alpha)){
      /* Relative: still usable; 360-alpha often maps top-of-device to north when calibrated */
      h = (360 - e.alpha);
      lastAbs = false;
    }
    if(h == null || isNaN(h)) return;
    /* Compensate for screen rotation so "up" on screen stays north */
    h = h - screenOrientationOffset();
    updateCompassUI(h);
  }
  compassHandler = onOrient;
  function bind(){
    try{ window.addEventListener('deviceorientationabsolute', compassHandler, true); }catch(e){}
    window.addEventListener('deviceorientation', compassHandler, true);
    compassListening = true;
    if($('compassStatus')) $('compassStatus').textContent = 'Calibrating… move in a figure-8';
  }
  if(typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function'){
    DeviceOrientationEvent.requestPermission().then(function(state){
      if(state === 'granted') bind();
      else { if($('compassStatus')) $('compassStatus').textContent = 'Permission denied'; }
    }).catch(function(){ if($('compassStatus')) $('compassStatus').textContent = 'Permission failed'; });
  } else if('DeviceOrientationEvent' in window){
    bind();
  } else {
    if($('compassStatus')) $('compassStatus').textContent = 'Not supported on this device';
  }
}

function renderDbMeter(tab){
  stopDbMeter(false);
  stopLevel();
  stopCompass();
  dbMax=-60; dbCurrent=-60;
  dbTab = tab || dbTab || 'sound';
  if(dbTab !== 'sound' && dbTab !== 'level' && dbTab !== 'compass') dbTab = 'sound';
  var tabs = segTabs('dbtab',[
    {id:'sound',label:'Sound',icon:'db'},
    {id:'level',label:'Level',icon:'level'},
    {id:'compass',label:'Compass',icon:'compass'}
  ], dbTab);
  var c = '';
  if(dbTab === 'sound'){
    c = groupTitle('Sound level')+group(
      '<div class="result-hero" id="dbVal" style="font-size:48px">0 dB</div>'+
      '<div class="tm-bar" style="height:10px;border-radius:5px;margin:8px 0"><i id="dbBar" style="background:var(--btn);width:0%"></i></div>'+
      '<div class="out-line" style="border:0;padding:4px 0"><span>Peak</span><b id="dbPeak">0</b></div>'+
      '<div class="hint" id="dbHint" style="text-align:center">Relative level (not calibrated SPL). Start and allow microphone access.</div>'
    )+
    '<div class="bottom-actions">'+
      '<div class="row c"><button type="button" class="btn" id="dbToggle" style="flex:1">Start</button>'+
      '<button type="button" class="btn ghost" id="dbLog" style="flex:1" disabled>Log</button></div>'+
    '</div>'+
    histBlock('dbHist');
  } else if(dbTab === 'level'){
    c = groupTitle('Spirit level')+
      '<div class="level-stage">'+
        '<div class="level-bubble-wrap">'+
          '<div class="level-center-zone"></div>'+
          '<div class="level-center-mark"></div>'+
          '<div class="level-bubble" id="levelBubble"></div>'+
        '</div>'+
        '<div class="level-angle" id="levelAngle">0.0°</div>'+
        '<div class="level-hint" id="levelStatus">Tap Start and allow motion access</div>'+
        '<div class="level-axes">'+
          '<div class="level-axis"><div class="lbl">Pitch (β)</div><div class="val" id="levelBeta">0.0°</div></div>'+
          '<div class="level-axis"><div class="lbl">Roll (γ)</div><div class="val" id="levelGamma">0.0°</div></div>'+
        '</div>'+
      '</div>'+
      '<div class="bottom-actions">'+
        '<button type="button" class="btn" id="levelToggle">Start</button>'+
      '</div>'+
      '<p class="hint" style="text-align:center">Hold the phone flat or upright. Green when within ±1.5°.</p>';
  } else {
    c = groupTitle('Compass')+
      '<div class="level-stage" style="padding:12px 0">'+
        '<div style="position:relative;width:200px;height:200px;margin:0 auto">'+
          '<div style="position:absolute;inset:0;border-radius:50%;border:2px solid var(--line);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)"></div>'+
          '<div style="position:absolute;left:50%;top:8px;transform:translateX(-50%);font-weight:700;font-size:13px;color:var(--danger)">N</div>'+
          '<div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);font-weight:600;font-size:12px;color:var(--muted)">S</div>'+
          '<div style="position:absolute;top:50%;left:10px;transform:translateY(-50%);font-weight:600;font-size:12px;color:var(--muted)">W</div>'+
          '<div style="position:absolute;top:50%;right:10px;transform:translateY(-50%);font-weight:600;font-size:12px;color:var(--muted)">E</div>'+
          '<div id="compassNeedle" style="position:absolute;left:50%;top:50%;width:6px;height:90px;margin-left:-3px;margin-top:-90px;transform-origin:50% 100%;transition:transform .12s linear">'+
            '<div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:70px solid var(--danger);margin-left:-3px"></div>'+
            '<div style="width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:20px solid var(--ink);margin-left:-2px;opacity:.7"></div>'+
          '</div>'+
          '<div style="position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--btn)"></div>'+
        '</div>'+
        '<div class="level-angle" id="compassDeg">0°</div>'+
        '<div style="font-size:18px;font-weight:700;text-align:center" id="compassDir">N</div>'+
        '<div class="level-hint" id="compassStatus">Allow motion access if asked</div>'+
      '</div>'+
      '<p class="hint" style="text-align:center">Hold the phone flat. Accuracy depends on device sensors.</p>';
  }
  $('body').innerHTML='<div class="card">'+tabs+c+'</div>';
  if(dbTab === 'sound') renderHistList('dbHist');
  if(dbTab === 'compass'){ try{ startCompass(); }catch(e){} }
}
function startDbMeter(){
  if(dbRunning) return;
  try{ pauseVoiceForMic(); }catch(e){}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Microphone not supported');return;}
  navigator.mediaDevices.getUserMedia({
    audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},
    video:false
  }).then(function(stream){
    dbStream=stream;
    var AC=window.AudioContext||window.webkitAudioContext;
    dbCtx=new AC();
    if(dbCtx.state==='suspended') try{ dbCtx.resume(); }catch(e){}
    var src=dbCtx.createMediaStreamSource(stream);
    dbAnalyser=dbCtx.createAnalyser();
    dbAnalyser.fftSize=4096;
    dbAnalyser.smoothingTimeConstant=0.35;
    dbAnalyser.minDecibels=-90;
    dbAnalyser.maxDecibels=0;
    src.connect(dbAnalyser);
    dbRunning=true;
    dbMax=-60; dbCurrent=-60; dbStartedAt=Date.now();
    if($('dbToggle')) $('dbToggle').textContent='Stop';
    if($('dbLog')) $('dbLog').disabled=false;
    var data=new Float32Array(dbAnalyser.fftSize);
    var smoothDb=-60;
    function tick(){
      if(!dbRunning||!dbAnalyser) return;
      dbAnalyser.getFloatTimeDomainData(data);
      var sum=0, peak=0;
      for(var i=0;i<data.length;i++){
        var v=data[i];
        sum+=v*v;
        var a=v<0?-v:v;
        if(a>peak) peak=a;
      }
      var rms=Math.sqrt(sum/data.length);
      /* Relative dBFS: 0 dBFS ≈ full scale. Map to approx. SPL-like 30–120 for UI */
      var dbfs = rms>1e-8 ? 20*Math.log10(rms) : -90;
      /* EMA for stable readout without lagging too much */
      smoothDb = smoothDb*0.55 + dbfs*0.45;
      var disp = Math.max(-90, Math.min(0, smoothDb));
      dbCurrent = disp;
      if(disp>dbMax) dbMax=disp;
      /* UI: relative 0–100 scale, shown as ~dB (offset so silence≈30, speech≈60) */
      var shown = Math.round(Math.max(0, Math.min(120, disp + 94)));
      var peakShown = Math.round(Math.max(0, Math.min(120, dbMax + 94)));
      var pct = Math.round(Math.max(0, Math.min(100, ((disp+90)/90)*100)));
      var el=$('dbVal'), bar=$('dbBar'), hint=$('dbHint'), peakEl=$('dbPeak');
      if(el) el.textContent = (disp>-85?shown:'—')+' dB';
      if(peakEl) peakEl.textContent = dbMax>-85?peakShown+' dB':'—';
      if(bar){bar.style.width=pct+'%'; bar.style.background=pct>82?'var(--danger)':pct>55?'#FF9F0A':'var(--btn)';}
      if(hint){
        if(pct<12) hint.textContent='Quiet / silence';
        else if(pct<32) hint.textContent='Soft speech / quiet room';
        else if(pct<55) hint.textContent='Normal conversation';
        else if(pct<75) hint.textContent='Loud / music nearby';
        else hint.textContent='Very loud – protect your hearing';
      }
      dbRaf=requestAnimationFrame(tick);
    }
    tick();
  }).catch(function(){toast('Microphone permission denied'); if($('dbToggle')) $('dbToggle').textContent='Start';});
}


/* ---------- Image Edit ---------- */
var imgSrc=null, imgOrig=null, imgFilter='none', imgCrop=null, imgCanvas=null;
function renderBilder(){
  var has=!!imgSrc;
  var filters=[
    {id:'none',label:'Original'},{id:'gray',label:'B/W'},{id:'sepia',label:'Sepia'},
    {id:'invert',label:'Invert'},{id:'warm',label:'Warm'},{id:'cool',label:'Cool'},
    {id:'contrast',label:'Contrast'},{id:'bright',label:'Bright'}
  ];
  var chips=filters.map(function(f){
    return '<button type="button" class="chip" data-ifilter="'+f.id+'" aria-pressed="'+(imgFilter===f.id?'true':'false')+'">'+f.label+'</button>';
  }).join('');
  var stage = has
    ? '<div style="position:relative;width:100%;max-height:42vh;overflow:auto;border-radius:var(--radius);border:1px solid var(--line);background:#111;touch-action:none">'+
        '<canvas id="imgCanvas" style="display:block;max-width:100%;margin:0 auto;cursor:crosshair"></canvas></div>'
    : '<div class="group"><div class="group-pad" style="text-align:center;padding:28px 12px">'+
        '<p class="hint" style="margin-bottom:12px">Pick a photo for filters, crop, or background removal.</p>'+
        '<button type="button" class="btn" id="imgPick">Choose image</button>'+
        '<input type="file" id="imgFile" accept="image/*" hidden></div></div>';
  var actions = has
    ? groupTitle('Filters')+'<div class="chips" style="flex-wrap:wrap;gap:6px">'+chips+'</div>'+
      groupTitle('Tools')+
      '<div class="bottom-actions">'+
        '<div class="row c"><button type="button" class="btn ghost" id="imgCropBtn" style="flex:1">Crop</button>'+
        '<button type="button" class="btn ghost" id="imgBgBtn" style="flex:1">Remove BG</button></div>'+
        '<div class="row c"><button type="button" class="btn ghost" id="imgReset" style="flex:1">Reset</button>'+
        '<button type="button" class="btn" id="imgDl" style="flex:1">Download</button></div>'+
        '<button type="button" class="btn ghost" id="imgPick2">Replace image</button>'+
        '<input type="file" id="imgFile" accept="image/*" hidden></div>'+
      '<p class="hint" style="text-align:center">Crop: drag on image, tap Crop again. BG removal uses AI (first run downloads model).</p>'
    : '';
  $('body').innerHTML='<div class="card">'+stage+actions+'</div>';
  if(has) setTimeout(drawImageEdit, 30);
}
function loadImageFile(file){
  if(!file||!file.type||file.type.indexOf('image/')!==0){ toast('Please choose an image'); return; }
  var reader=new FileReader();
  reader.onload=function(){
    var im=new Image();
    im.onload=function(){ imgOrig=im; imgSrc=im; imgFilter='none'; imgCrop=null; renderBilder(); };
    im.onerror=function(){ toast('Could not load image'); };
    im.src=reader.result;
  };
  reader.readAsDataURL(file);
}
function applyFilterPixels(data, filter){
  var d=data.data, i, r,g,b;
  for(i=0;i<d.length;i+=4){
    r=d[i]; g=d[i+1]; b=d[i+2];
    if(filter==='gray'){ var y=0.299*r+0.587*g+0.114*b; d[i]=d[i+1]=d[i+2]=y; }
    else if(filter==='sepia'){ d[i]=Math.min(255,r*0.393+g*0.769+b*0.189); d[i+1]=Math.min(255,r*0.349+g*0.686+b*0.168); d[i+2]=Math.min(255,r*0.272+g*0.534+b*0.131); }
    else if(filter==='invert'){ d[i]=255-r; d[i+1]=255-g; d[i+2]=255-b; }
    else if(filter==='warm'){ d[i]=Math.min(255,r*1.12); d[i+2]=Math.min(255,b*0.88); }
    else if(filter==='cool'){ d[i]=Math.min(255,r*0.88); d[i+2]=Math.min(255,b*1.12); }
    else if(filter==='contrast'){ var f=1.35, inter=128; d[i]=Math.max(0,Math.min(255,(r-inter)*f+inter)); d[i+1]=Math.max(0,Math.min(255,(g-inter)*f+inter)); d[i+2]=Math.max(0,Math.min(255,(b-inter)*f+inter)); }
    else if(filter==='bright'){ d[i]=Math.min(255,r+28); d[i+1]=Math.min(255,g+28); d[i+2]=Math.min(255,b+28); }
  }
}
function drawImageEdit(){
  var canvas=$('imgCanvas'); if(!canvas||!imgSrc) return;
  var maxW=Math.min(canvas.parentNode.clientWidth||320, 900);
  var scale=Math.min(1, maxW/imgSrc.width);
  var w=Math.round(imgSrc.width*scale), h=Math.round(imgSrc.height*scale);
  canvas.width=w; canvas.height=h;
  canvas.style.width=w+'px'; canvas.style.height=h+'px';
  var ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,w,h);
  ctx.drawImage(imgSrc,0,0,w,h);
  if(imgFilter && imgFilter!=='none'){ var id=ctx.getImageData(0,0,w,h); applyFilterPixels(id, imgFilter); ctx.putImageData(id,0,0); }
  if(imgCrop && imgCrop.drawing){
    ctx.save(); ctx.strokeStyle='#0A84FF'; ctx.lineWidth=2; ctx.setLineDash([6,4]);
    ctx.strokeRect(imgCrop.x, imgCrop.y, imgCrop.w, imgCrop.h);
    ctx.fillStyle='rgba(10,132,255,.15)'; ctx.fillRect(imgCrop.x, imgCrop.y, imgCrop.w, imgCrop.h); ctx.restore();
  }
  imgCanvas=canvas;
  if(!canvas._cropBound){
    canvas._cropBound=true;
    var sx=0,sy=0,drag=false;
    function pos(e){
      var r=canvas.getBoundingClientRect();
      var cx=(e.touches?e.touches[0].clientX:e.clientX)-r.left;
      var cy=(e.touches?e.touches[0].clientY:e.clientY)-r.top;
      return {x:cx*(canvas.width/r.width), y:cy*(canvas.height/r.height)};
    }
    function start(e){ if(!imgCrop||!imgCrop.mode) return; drag=true; var p=pos(e); sx=p.x; sy=p.y; imgCrop.x=sx; imgCrop.y=sy; imgCrop.w=0; imgCrop.h=0; imgCrop.drawing=true; e.preventDefault(); }
    function move(e){ if(!drag) return; var p=pos(e); imgCrop.x=Math.min(sx,p.x); imgCrop.y=Math.min(sy,p.y); imgCrop.w=Math.abs(p.x-sx); imgCrop.h=Math.abs(p.y-sy); drawImageEdit(); e.preventDefault(); }
    function end(){ drag=false; }
    canvas.addEventListener('mousedown',start); canvas.addEventListener('mousemove',move); window.addEventListener('mouseup',end);
    canvas.addEventListener('touchstart',start,{passive:false}); canvas.addEventListener('touchmove',move,{passive:false}); canvas.addEventListener('touchend',end);
  }
}
function applyCrop(){
  if(!imgSrc||!imgCrop||!imgCrop.w||!imgCrop.h){ toast('Draw a crop area first'); return; }
  var canvas=$('imgCanvas'); if(!canvas) return;
  var scaleX=imgSrc.width/canvas.width, scaleY=imgSrc.height/canvas.height;
  var sx=Math.max(0,Math.round(imgCrop.x*scaleX)), sy=Math.max(0,Math.round(imgCrop.y*scaleY));
  var sw=Math.min(imgSrc.width-sx, Math.round(imgCrop.w*scaleX)), sh=Math.min(imgSrc.height-sy, Math.round(imgCrop.h*scaleY));
  if(sw<2||sh<2){ toast('Crop area too small'); return; }
  var off=document.createElement('canvas'); off.width=sw; off.height=sh;
  off.getContext('2d').drawImage(imgSrc,sx,sy,sw,sh,0,0,sw,sh);
  var im=new Image();
  im.onload=function(){ imgSrc=im; imgCrop=null; drawImageEdit(); toast('Cropped'); };
  im.src=off.toDataURL('image/png');
}
var _bgRemoverMod=null, _bgBusy=false;
function removeBackgroundSimple(){
  if(!imgSrc) return;
  if(_bgBusy){ toast('Already removing…'); return; }
  _bgBusy=true;
  toast('AI background removal…');
  var btn=$('imgBgBtn');
  if(btn){ btn.disabled=true; btn.textContent='…'; }

  function finish(ok, msg){
    _bgBusy=false;
    if(btn){ btn.disabled=false; btn.textContent='Remove BG'; }
    if(msg) toast(msg);
  }

  // Prefer external AI via CDN (@imgly/background-removal). First run downloads model (~40MB), then cached.
  function runImgly(){
    var src=imgSrc;
    var p = _bgRemoverMod
      ? Promise.resolve(_bgRemoverMod)
      : import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm').then(function(m){
          _bgRemoverMod=m; return m;
        });
    return p.then(function(m){
      toast('Processing…');
      var removeBackground = m.removeBackground || (m.default && m.default.removeBackground) || m.default;
      if(typeof removeBackground!=='function') throw new Error('Module API missing');
      // Feed original-resolution source as canvas/blob for quality
      var c=document.createElement('canvas');
      var sw=src.naturalWidth||src.width, sh=src.naturalHeight||src.height;
      var maxSide=720, sc=Math.min(1, maxSide/Math.max(sw,sh));
      c.width=Math.max(1,Math.round(sw*sc)); c.height=Math.max(1,Math.round(sh*sc));
      c.getContext('2d').drawImage(src,0,0,c.width,c.height);
      return new Promise(function(resolve,reject){
        c.toBlob(function(blob){
          if(!blob){ reject(new Error('blob')); return; }
          Promise.resolve(removeBackground(blob, {
            model: 'isnet_quint8',
            output: { format: 'image/png', quality: 0.8 },
            progress: function(key, current, total){
              if(total && $('imgBgBtn')){
                var pct = Math.round((current/total)*100);
                if(key==='fetch:model' || key==='compute:inference') $('imgBgBtn').textContent = pct+'%';
              }
            }
          })).then(resolve).catch(reject);
        }, 'image/jpeg', 0.85);
      });
    }).then(function(result){
      var outBlob = result instanceof Blob ? result : (result && result.blob ? result.blob : null);
      if(!outBlob) throw new Error('No result');
      var url = URL.createObjectURL(outBlob);
      var im = new Image();
      im.onload=function(){
        imgSrc=im; imgFilter='none'; imgCrop=null;
        drawImageEdit();
        try{ URL.revokeObjectURL(url); }catch(e){}
        finish(true, 'Background removed');
      };
      im.onerror=function(){ finish(false, 'Could not load result'); };
      im.src=url;
    });
  }

  // Fallback: free public API (picwish-style / alternative) via base64 if CDN fails
  function runExternalApi(){
    return Promise.reject(new Error('disabled'));
    var c=document.createElement('canvas');
    var maxSide=1280;
    var sw=imgSrc.naturalWidth||imgSrc.width, sh=imgSrc.naturalHeight||imgSrc.height;
    var scale=Math.min(1, maxSide/Math.max(sw,sh));
    c.width=Math.round(sw*scale); c.height=Math.round(sh*scale);
    c.getContext('2d').drawImage(imgSrc,0,0,c.width,c.height);
    return new Promise(function(resolve,reject){
      c.toBlob(function(blob){
        if(!blob){ reject(new Error('blob')); return; }
        var fd=new FormData();
        fd.append('image_file', blob, 'photo.png');
        fd.append('size', 'auto');
        // Public demo endpoint used by many free tools (may rate-limit)
        fetch('https://api.removal.ai/3.0/remove', {
          method:'POST',
          body: fd,
          headers:{ 'Authorization': 'Bearer demo' }
        }).then(function(r){
          if(!r.ok) throw new Error('api '+r.status);
          return r.blob();
        }).then(resolve).catch(function(){
          // Second fallback: convert via data URL + third-party free CORS proxy style fails often → reject
          reject(new Error('api fail'));
        });
      }, 'image/jpeg', 0.92);
    }).then(function(outBlob){
      var url=URL.createObjectURL(outBlob);
      var im=new Image();
      im.onload=function(){
        imgSrc=im; imgFilter='none'; imgCrop=null; drawImageEdit();
        try{ URL.revokeObjectURL(url); }catch(e){}
        finish(true, 'Background removed (online)');
      };
      im.onerror=function(){ finish(false, 'Could not load result'); };
      im.src=url;
    });
  }

  runImgly().catch(function(err){
    console.warn('imgly failed', err);
    return runExternalApi().catch(function(err2){
      console.warn('external failed', err2);
      finish(false, 'Background removal failed — check connection');
    });
  });
}
function downloadImageEdit(){
  if(!imgSrc) return;
  var canvas=document.createElement('canvas');
  canvas.width=imgSrc.width; canvas.height=imgSrc.height;
  var ctx=canvas.getContext('2d'); ctx.drawImage(imgSrc,0,0);
  if(imgFilter && imgFilter!=='none'){ var id=ctx.getImageData(0,0,canvas.width,canvas.height); applyFilterPixels(id, imgFilter); ctx.putImageData(id,0,0); }
  try{
    canvas.toBlob(function(blob){
      if(!blob){ toast('Download failed'); return; }
      var a=document.createElement('a'); a.href=URL.createObjectURL(blob);
      a.download='shortcut-edit-'+Date.now()+'.png'; a.click();
      setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1500); toast('Downloaded');
    }, 'image/png');
  }catch(e){ toast('Download failed'); }
}

/* ---------- Always-on voice commands ---------- */
var voiceRec=null, voiceActive=false, voiceLoop=false, voiceRestartTimer=null, voicePaused=false, voiceArmed=false, voiceArmedTimer=null;
function voiceIntentDocs(){ return [
  {id:'rechner', texts:['rechner','taschenrechner','rechnen','berechnen','mathe','plus minus','zahl ausrechnen','das ding zum rechnen','wo man plus tippt','schulrechner','mathehilfe','formelrechner','zahlen addieren','multiplizieren','dividieren','wurzel ziehen','prozent im kopf nee hier','calc app','tipprechner','display mit tasten','rechner öffnen','mathe tool','etwas ausrechnen','hilfe bei mathe','den blauen rechner','calculator','calc','do math','add numbers','math tool','compute','calculate','plus and minus','the number pad thing','school calculator','math helper','multiply divide','square root','percentage calc','open calculator','math app','numeric keypad','solve equation','quick calc','pocket calculator','count something','figure out a number','basic calculator','scientific-ish calc','math buttons']},
  {id:'coin', texts:['münzwurf','münze','münze werfen','kopf oder zahl','münze drehen','zufallsmünze','entscheidungsmünze','wirf eine münze','kopf zahl spiel','münzwurf starten','die münze','münzenspiel','ob kopf oder zahl','zufall kopf zahl','münze tippen','losentscheid münze','faire entscheidung münze','münze animieren','coin ding','das münztool','münze bitte','kopf oder zahl öffnen','münzwurf tool','münze random','coin flip','toss a coin','flip a coin','heads or tails','coin toss','flip the coin','heads tails','coin decision','random coin','toss coin','open coin flip','coin tool','fair coin','spin a coin','coin game','decide with coin','heads or tails tool','coin flipper','virtual coin','coin tosser','flip for me','coin please','the coin thing','random heads tails','coin animation']},
  {id:'rad', texts:['glücksrad','rad','rad drehen','entscheidungsrad','namen rad','drehrad','zufallsrad','spinner rad','rad mit namen','rad zum entscheiden','glücksrad öffnen','das rad','rad tool','liste drehen','gewinner rad','spin rad','rad starten','namen drehen','rad der entscheidung','rad spiel','rad tippen','wheel','spin the wheel','decision wheel','name wheel','prize wheel','spin wheel','random wheel','wheel of names','open wheel','wheel tool','spin for me','wheel spinner','fortune wheel','names spinner','decision spinner','turn the wheel','wheel game','spin list','pick with wheel','wheel please','the wheel thing','random spinner wheel','lucky wheel','wheel of fortune-ish','spin names']},
  {id:'zufall', texts:['zufall','zufallstools','random','etwas zufälliges','zufall wählen','random tools','zufällige entscheidung','zufallsbereich','glückssachen','random ding','zufall öffnen','random öffnen','zufall menu','zufälliges tool','lotterie light','random section','chance tools','luck tools','randomize','pick random','random stuff','open random','random menu','chance games','random helpers','the random tools','lucky tools','dice coin wheel area','random category','zufall kategorie']},
  {id:'stopwatch', texts:['stoppuhr','stopwatch','zeit stoppen','zeitnahme','runde messen','lap timer','stoppuhr starten','uhr zum stoppen','sport uhr','rundenzeit','chrono','zeit läuft stoppen','messuhr zeit','stop die zeit','stoppuhr tool','timer stop','chronometer','open stopwatch','start stopwatch','lap time','time a run','sports timer','stop the clock','measure time','elapsed time','stopwatch tool','race timer','lap counter','stopwatch app','time something','hold to time','stopwatch please','the stopwatch','chrono timer','running timer','interval stopwatch']},
  {id:'timer', texts:['timer','countdown','wecker','minuten einstellen','kurzzeitwecker','eieruhr','timer stellen','timer starten','countdown timer','minuten timer','timer tool','zeit einstellen','alarm light','timer bitte','kochtimer','pomodoro light','set a timer','kitchen timer','egg timer','minutes timer','open timer','start timer','timer app','count down','set minutes','alarm timer','short timer','timer please','the timer','timer for cooking','countdown clock','minute countdown','set countdown','timer now']},
  {id:'date', texts:['datum','datumsrechner','tage berechnen','wie viele tage','zeitraum','kalender rechner','tage zwischen','datum differenz','tage zählen','datum tool','kalenderhilfe','von bis tage','datumsspannen','tage bis','datum ausrechnen','wochentag','date calculator','days between','how many days','date difference','date span','open date tool','count days','calendar math','days until','date range','day counter','date tool','days from to','weekday helper','date please','the date calculator','span of days','days between dates','date math','calendar days']},
  {id:'zeit', texts:['zeit','zeit tools','uhr tools','time tools','zeitbereich','zeitmenü','stoppuhr und timer','zeit sachen','time section','open time','zeit öffnen','time menu','clock tools','timing tools','time helpers','zeit kategorie','time category','timers area','stopwatch and timer','date and time tools','zeit ding','the time tools','time please','timing section','clock section','zeit bitte']},
  {id:'live', texts:['live dolmetscher','live übersetzen','simultan','dolmetschen','gespräch übersetzen','zwei sprachen sprechen','live interpreter','live translate','simultaneous translate','live übersetzer','gesprächshilfe sprache','dolmetscher tool','live sprachen','sprechen und übersetzen','live mode übersetzer','open live interpreter','live translation','talk and translate','conversation translate','interpreter mode','live speech translate','two language talk','hands free translate','live dolmetschen','interpreter tool','live translate mode','speak translate live','bilingual talk','live interpreter please','the live translator','simultaneous interpreter','live language']},
  {id:'uebersetzer', texts:['übersetzer','übersetzen','text übersetzen','translator','translate','sprache ändern','in andere sprache','übersetzung','text translator','übersetzer öffnen','sprachtool','fremdsprachig','übersetze das','translation tool','open translator','translate text','language translate','change language of text','translator app','translate please','the translator','text translation','translate something','language tool','übersetzer tool','translate for me','translation please','word translate','sentence translate','language converter']},
  {id:'qr', texts:['qr','qr code','qr-code','qr generieren','qr erstellen','code qr','qr tool','qr machen','qr aus text','qr öffnen','qrcode','qr bitte','link als qr','qr generator','make qr code','create qr','generate qr','qr from text','open qr','qr code tool','qr please','the qr maker','qr barcode square','scan-ready qr','qr image','build qr','qr link','qr code generator','make a qr']},
  {id:'barcode', texts:['barcode','strichcode','ean','code 128','barcode generieren','strichcode machen','barcode tool','barcode erstellen','ean code','barcode öffnen','strichcode tool','barcode bitte','produktcode','barcode generator','make barcode','create barcode','open barcode','barcode please','the barcode tool','ean barcode','code39','linear barcode','barcode from numbers','generate barcode','barcode maker','stripes code','product barcode','barcode app','barcode lines','barcode now','strichcode bitte']},
  {id:'tools', texts:['codes','qr und barcode','code tools','tools codes','barcode und qr','code bereich','codes öffnen','code tools öffnen','qr barcode menu','code section','tools codes menu','codes category','open codes','code makers','qr barcode tools','the code tools','barcode qr section','codes please','code utilities','generator codes','tools for codes']},
  {id:'finanzen', texts:['finanzen','prozent','steuer','trinkgeld','rechnung teilen','währung','wechselkurs','geld umrechnen','finanzen öffnen','prozentrechner','steuerrechner','trinkgeld rechner','split bill','finanz tool','geld sachen','finance','percent','tax','tip calculator','split the bill','currency converter','exchange rate','open finance','money tools','percent calc','tax calc','tip calc','finance please','the finance tools','currency tool','money math','bill split','finance section','geld tool']},
  {id:'sound', texts:['lautstärke','db','dezibel','geräusch','wie laut','lärm messen','db meter','sound level','volumen messen','lautstärkemesser','pegelmesser','mikrofon lautstärke','wie laut ist es','lärmtool','db messer sound','open sound meter','decibel meter','noise level','how loud','measure volume','sound meter','db tool','loudness meter','ambient noise','mic level','sound please','the db meter','measure noise','volume level tool','decibels','sound check','lärm bitte']},
  {id:'level', texts:['wasserwaage','spirit level','gerade','horizontal','neigung','waage halten','libelle','wasserwaage öffnen','ob es gerade ist','neigungsmesser','level tool','phone level','level the phone','spirit level tool','open level','is it level','horizontal check','tilt meter','bubble level','level please','the spirit level','check level','flat surface check','inclination','level sensor','gerade halten','wasserwaage tool','level app','bubble tool','phone water level','level now']},
  {id:'compass', texts:['kompass','richtung','norden','wo ist norden','himmelsrichtung','kompass öffnen','nadel kompass','richtung finden','heading','compass','where is north','open compass','compass tool','north finder','direction tool','compass please','the compass','magnetic direction','find north','which way north','compass app','bearing','orientation north','compass needle','direction please','himmelsrichtungen','kompass tool','navigate direction','point north','compass now','richtung tool','norden finden']},
  {id:'dbmeter', texts:['sensoren','sensors','messgeräte','db und waage','sensor tools','sensoren öffnen','sensors menu','sensor section','measurement tools','open sensors','sensors please','the sensors','db level compass area','sensor kategorie','mess sensoren','device sensors','phone sensors','sensor tools menu','sensors category','messgeräte öffnen','sensor ding']},
  {id:'bilder', texts:['bild','foto','photo','image','bildbearbeitung','foto bearbeiten','filter','zuschneiden','crop','hintergrund','hintergrund entfernen','hintergrund weg','freistellen','bild bearbeiten','foto tool','image edit','photo edit','remove background','open image editor','crop photo','photo filters','edit picture','image tool','picture editor','cut out background','bg remove','photo please','the image editor','edit image','filter photo','crop image','background remover','bild tool','foto filter','ausschnitt','schwarzweiß','sepia filter','image please']},
]; }
function normalizeVoice(t){
  try{ return String(t||'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim(); }
  catch(e){ return String(t||'').toLowerCase().replace(/[^a-z0-9äöüßàáâãåæçèéêëìíîïñòóôõøùúûüýÿ\s]/gi,' ').replace(/\s+/g,' ').trim(); }
}
function voiceTokens(t){
  return normalizeVoice(t).split(/\s+/).filter(function(w){
    return w.length>1 && !/^(the|a|an|der|die|das|den|dem|ein|eine|und|oder|for|to|zum|zur|bitte|mal|doch|mir|mein|meine|open|starte|zeige|öffne|go|show|start|please)$/.test(w);
  });
}
var _voiceDocsCache=null, _voicePhraseIndex=null, _voiceExactMap=null, _voiceWarm=false;
function getVoiceDocs(){
  if(_voiceDocsCache) return _voiceDocsCache;
  _voiceDocsCache=voiceIntentDocs();
  _voicePhraseIndex=[];
  _voiceExactMap=Object.create(null);
  for(var i=0;i<_voiceDocsCache.length;i++){
    var d=_voiceDocsCache[i];
    for(var j=0;j<d.texts.length;j++){
      var p=normalizeVoice(d.texts[j]);
      if(!p||p.length<2) continue;
      var toks=voiceTokens(p);
      _voicePhraseIndex.push({id:d.id, p:p, toks:toks, len:p.length, tlen:toks.length});
      /* Exact single-token & full-phrase map for O(1) hits */
      if(!_voiceExactMap[p] || p.length>_voiceExactMap[p].len){
        _voiceExactMap[p]={id:d.id, len:p.length};
      }
    }
  }
  _voicePhraseIndex.sort(function(a,b){ return b.len-a.len; });
  return _voiceDocsCache;
}
function warmVoiceIndex(){
  if(_voiceWarm) return;
  _voiceWarm=true;
  try{ getVoiceDocs(); }catch(e){}
}
function matchVoiceCommand(text){
  var n=normalizeVoice(text); if(!n||n.length<2) return null;
  getVoiceDocs();

  /* O(1) exact phrase */
  if(_voiceExactMap[n]) return _voiceExactMap[n].id;

  /* Strip common command verbs once, then exact again */
  var stripped=n.replace(/^(open|start|go to|show|please|öffne|starte|zeige|bitte|mach|mache|kannst du|ich brauche|ich will|i need|i want|abrir|iniciar|mostrar|ouvrir|démarrer|afficher|apri|avvia|mostra|öffne den|öffne die|öffne das|zeig mir|show me)\s+/,'');
  if(stripped!==n && stripped.length>=2 && _voiceExactMap[stripped]) return _voiceExactMap[stripped].id;

  var spokenTok=voiceTokens(stripped.length>=2?stripped:n);
  var query=stripped.length>=2?stripped:n;
  var best=null, bestScore=0;
  var idx=_voicePhraseIndex;
  var qLen=query.length;

  for(var j=0;j<idx.length;j++){
    var item=idx[j], p=item.p, score=0;
    /* Skip phrases much longer than query (unlikely contains) unless token path */
    if(p.length>qLen+8 && item.tlen>spokenTok.length+2){
      /* still allow short-token overlap below */
    } else {
      if(query===p) score=100+p.length;
      else if(query.indexOf(p)>=0) score=80+p.length;
      else if(p.indexOf(query)>=0 && qLen>=3) score=55+qLen;
    }
    if(score<90 && spokenTok.length && item.tlen){
      var hit=0, seen={};
      for(var a=0;a<spokenTok.length;a++){
        var sw=spokenTok[a];
        for(var b=0;b<item.tlen;b++){
          var tw=item.toks[b];
          if(sw===tw || (sw.length>3 && tw.indexOf(sw)===0) || (tw.length>3 && sw.indexOf(tw)===0)){
            if(!seen[tw]){ seen[tw]=1; hit++; }
          }
        }
      }
      if(hit){
        var cov=hit/item.tlen;
        /* Prefer high coverage of the phrase tokens */
        var sc=35+hit*16+cov*40;
        if(cov>=0.6) sc+=15;
        if(sc>score) score=sc;
      }
    }
    if(score>bestScore){ bestScore=score; best=item.id; }
    if(bestScore>=100) break;
  }
  return bestScore>=48 ? best : null;
}
function executeVoiceCommand(key){
  if(!key) return;
  if(isLocked() && !isPaid()){ try{ showPaywall(); }catch(e){} return; }
  /* go() already renders default tab; override sub-tab immediately (sync DOM) */
  var map={
    rechner:function(){ go('rechner'); },
    zeit:function(){ go('zeit'); },
    stopwatch:function(){ go('zeit'); try{ renderZeit('stop'); }catch(e){} },
    timer:function(){ go('zeit'); try{ renderZeit('timer'); }catch(e){} },
    date:function(){ go('zeit'); try{ renderZeit('date'); }catch(e){} },
    uebersetzer:function(){ go('uebersetzer'); },
    live:function(){ go('uebersetzer'); try{ renderUebersetzer('live'); }catch(e){} },
    finanzen:function(){ go('finanzen'); },
    tools:function(){ go('tools'); },
    qr:function(){ go('tools'); try{ renderTools('qr'); }catch(e){} },
    barcode:function(){ go('tools'); try{ renderTools('barcode'); }catch(e){} },
    zufall:function(){ go('zufall'); },
    coin:function(){ go('zufall'); try{ renderZufall('coin'); }catch(e){} },
    rad:function(){ go('zufall'); try{ renderZufall('rad'); }catch(e){} },
    dbmeter:function(){ go('dbmeter'); },
    sound:function(){ go('dbmeter'); try{ renderDbMeter('sound'); }catch(e){} },
    level:function(){ go('dbmeter'); try{ renderDbMeter('level'); }catch(e){} },
    compass:function(){ go('dbmeter'); try{ renderDbMeter('compass'); }catch(e){} },
    bilder:function(){ go('bilder'); }
  };
  var fn=map[key];
  if(fn){
    try{ fn(); }catch(e){ console.error(e); }
    try{ toast('→ '+key); }catch(e){}
  }
}
function voiceShouldListen(){
  if(voicePaused) return false;
  if(typeof liveLoop!=='undefined' && liveLoop) return false;
  if(typeof dbRunning!=='undefined' && dbRunning) return false;
  if(typeof recActive!=='undefined' && recActive) return false;
  return true;
}
function stopVoiceLoop(){
  voiceLoop=false; voiceActive=false;
  if(voiceRestartTimer){ clearTimeout(voiceRestartTimer); voiceRestartTimer=null; }
  if(voiceRec){
    try{ voiceRec.onend=null; voiceRec.onerror=null; voiceRec.onresult=null; voiceRec.stop(); }catch(e){}
    try{ voiceRec.abort(); }catch(e){}
    voiceRec=null;
  }
}
function scheduleVoiceRestart(ms){
  if(voiceRestartTimer){ clearTimeout(voiceRestartTimer); voiceRestartTimer=null; }
  if(!voiceLoop) return;
  voiceRestartTimer=setTimeout(function(){
    voiceRestartTimer=null;
    if(voiceLoop && voiceShouldListen()) startVoiceListenOnce();
  }, ms||600);
}

function armVoiceSession(){
  voiceArmed=true;
  if(voiceArmedTimer){ clearTimeout(voiceArmedTimer); voiceArmedTimer=null; }
  voiceArmedTimer=setTimeout(function(){ disarmVoiceSession(); }, 8000);
  try{ toast('Shortcut · listening…'); }catch(e){}
}
function disarmVoiceSession(){
  voiceArmed=false;
  if(voiceArmedTimer){ clearTimeout(voiceArmedTimer); voiceArmedTimer=null; }
}
function startVoiceListenOnce(){
  if(!voiceLoop || voiceActive || !voiceShouldListen()) return;
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR) return;
  if(voiceRec){
    try{ voiceRec.onend=null; voiceRec.onerror=null; voiceRec.onresult=null; voiceRec.stop(); }catch(e){}
    try{ voiceRec.abort(); }catch(e){}
    voiceRec=null;
  }
  var rec=new SR(); voiceRec=rec;
  var lang=(typeof currentUiLang==='function'?currentUiLang():null)||P.uiLang||'en';
  try{ rec.lang=(typeof langLocale==='function'?langLocale(lang):lang)||'en-US'; }catch(e){ rec.lang='en-US'; }
  rec.interimResults=false; rec.maxAlternatives=3; rec.continuous=false;
  voiceActive=true;
  rec.onresult=function(ev){
    var alts=[];
    try{ for(var i=0;i<ev.results[0].length;i++) alts.push(ev.results[0][i].transcript||''); }catch(e){}
    if(!alts.length){ try{ alts.push((ev.results[0]&&ev.results[0][0]&&ev.results[0][0].transcript)||''); }catch(e){} }
    var heard='';
    for(var a=0;a<alts.length;a++){ if(alts[a]){ heard=String(alts[a]); break; } }
    var n=normalizeVoice(heard);
    // Wake word: "shortcut" (and close variants)
    var wake = /\bshortcut\b|\bshortcuts\b|\bshort cut\b|\bschortcut\b|\bschort cut\b/.test(n);
    if(wake){
      armVoiceSession();
      // Also try command in same utterance after wake word
      var after = n.replace(/.*\b(shortcut|shortcuts|short cut|schortcut)\b/,'').trim();
      if(after.length>=2){
        var hit0=matchVoiceCommand(after);
        if(hit0){ executeVoiceCommand(hit0); disarmVoiceSession(); scheduleVoiceRestart(900); return; }
      }
      scheduleVoiceRestart(400);
      return;
    }
    // Only execute tools while armed
    if(voiceArmed){
      var hit=null;
      for(var a=0;a<alts.length;a++){ hit=matchVoiceCommand(alts[a]); if(hit) break; }
      if(hit){ executeVoiceCommand(hit); disarmVoiceSession(); scheduleVoiceRestart(900); return; }
      scheduleVoiceRestart(350);
      return;
    }
    // Not armed, no wake → ignore
    scheduleVoiceRestart(300);
  };
  rec.onerror=function(ev){
    voiceActive=false;
    var err=ev&&ev.error?ev.error:'';
    if(err==='not-allowed'||err==='service-not-allowed'){ voiceLoop=false; return; }
    scheduleVoiceRestart(err==='no-speech'?300:800);
  };
  rec.onend=function(){ voiceActive=false; if(voiceLoop) scheduleVoiceRestart(350); };
  try{ rec.start(); }catch(e){ voiceActive=false; scheduleVoiceRestart(700); }
}
function startVoiceLoop(){
  /* continuous listening disabled — use Mic button */
  voiceLoop=false;
}
function pauseVoiceForMic(){ voicePaused=true; try{ stopMicVoice(); }catch(e){} }
function resumeVoiceAfterMic(){ voicePaused=false; }

function setMicBtnListening(on){
  var b=$('tabMic');
  if(!b) return;
  if(on) b.classList.add('listening');
  else b.classList.remove('listening');
}
function stopMicVoice(){
  voiceArmed=false;
  voiceActive=false;
  setMicBtnListening(false);
  if(voiceRestartTimer){ clearTimeout(voiceRestartTimer); voiceRestartTimer=null; }
  if(voiceRec){
    try{ voiceRec.onend=null; voiceRec.onerror=null; voiceRec.onresult=null; voiceRec.stop(); }catch(e){}
    try{ voiceRec.abort(); }catch(e){}
    voiceRec=null;
  }
}
function startMicVoice(){
  if(voicePaused) return;
  if(typeof liveLoop!=='undefined' && liveLoop){ try{toast('Mic busy');}catch(e){} return; }
  if(typeof dbRunning!=='undefined' && dbRunning){ try{toast('Mic busy');}catch(e){} return; }
  if(typeof recActive!=='undefined' && recActive){ try{toast('Mic busy');}catch(e){} return; }
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ try{toast('Speech not supported');}catch(e){} return; }
  if(location.protocol==='file:'){ try{toast('Needs https');}catch(e){} return; }
  warmVoiceIndex();
  stopMicVoice();
  voiceArmed=true;
  var rec=new SR(); voiceRec=rec;
  var lang=(typeof currentUiLang==='function'?currentUiLang():null)||P.uiLang||'en';
  try{ rec.lang=(typeof langLocale==='function'?langLocale(lang):lang)||'en-US'; }catch(e){ rec.lang='en-US'; }
  /* Fewer alternatives = faster result; no interim wait */
  rec.interimResults=false; rec.maxAlternatives=3; rec.continuous=false;
  voiceActive=true;
  setMicBtnListening(true);
  try{ toast('Listening…'); }catch(e){}
  rec.onresult=function(ev){
    var alts=[];
    try{
      var res=ev.results[ev.results.length-1]||ev.results[0];
      for(var i=0;i<res.length;i++) alts.push(res[i].transcript||'');
    }catch(e){}
    if(!alts.length){ try{ alts.push((ev.results[0]&&ev.results[0][0]&&ev.results[0][0].transcript)||''); }catch(e){} }
    var hit=null;
    for(var a=0;a<alts.length;a++){ hit=matchVoiceCommand(alts[a]); if(hit) break; }
    /* UI off first so it feels instant */
    stopMicVoice();
    if(hit) executeVoiceCommand(hit);
    else try{ toast('Not recognized'); }catch(e){}
  };
  rec.onerror=function(ev){
    var err=ev&&ev.error?ev.error:'';
    if(err==='not-allowed'||err==='service-not-allowed') try{ toast('Mic permission denied'); }catch(e){}
    else if(err==='no-speech') try{ toast('No speech'); }catch(e){}
    stopMicVoice();
  };
  rec.onend=function(){ if(voiceRec===rec){ voiceActive=false; setMicBtnListening(false); voiceRec=null; } };
  try{ rec.start(); }catch(e){ stopMicVoice(); try{toast('Mic failed');}catch(x){} }
}


/* ---------- Live Interpreter (continuous, hands-free) ---------- */
var liveRec=null, liveActive=false, liveSide='a', liveReq=0, liveLoop=false, liveSpeaking=false, liveRestartTimer=null, liveVoicesReady=false;
function stopLive(){
  var was=liveLoop;
  liveLoop=false;
  liveActive=false;
  liveSpeaking=false;
  try{ if(was) resumeVoiceAfterMic(); }catch(e){}
  if(liveRestartTimer){clearTimeout(liveRestartTimer);liveRestartTimer=null;}
  if(liveRec){
    try{liveRec.onend=null; liveRec.onerror=null; liveRec.onresult=null; liveRec.stop();}catch(e){}
    try{liveRec.abort();}catch(e){}
    liveRec=null;
  }
  if(window.speechSynthesis) try{window.speechSynthesis.cancel();}catch(e){}
  var btn=$('lvToggle');
  if(btn){ btn.style.background='var(--btn)'; btn.style.boxShadow='0 4px 14px rgba(0,113,227,.35)'; }
  if($('lvStatus')) $('lvStatus').textContent='';
}
function liveSetStatus(msg){ if($('lvStatus')) $('lvStatus').textContent=msg||''; }
function liveSetMicActive(on){
  var btn=$('lvToggle');
  if(!btn) return;
  if(on){ btn.style.background='var(--danger)'; btn.style.boxShadow='0 4px 14px rgba(255,59,48,.4)'; }
  else{ btn.style.background='var(--btn)'; btn.style.boxShadow='0 4px 14px rgba(0,113,227,.35)'; }
}
function liveScheduleRestart(ms){
  if(liveRestartTimer){clearTimeout(liveRestartTimer);liveRestartTimer=null;}
  if(!liveLoop) return;
  liveRestartTimer=setTimeout(function(){
    liveRestartTimer=null;
    if(liveLoop && !liveSpeaking) startLiveListen();
  }, ms||500);
}
function ensureVoices(cb){
  if(!window.speechSynthesis){ if(cb) cb(); return; }
  var voices=window.speechSynthesis.getVoices()||[];
  if(voices.length){ liveVoicesReady=true; if(cb) cb(); return; }
  var done=false;
  function finish(){ if(done) return; done=true; liveVoicesReady=true; if(cb) cb(); }
  if(window.speechSynthesis.onvoiceschanged!==undefined){
    var prev=window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged=function(){
      try{ if(typeof prev==='function') prev(); }catch(e){}
      finish();
    };
  }
  setTimeout(finish, 600);
}
function speakLive(text, lang, onEnd){
  if(!window.speechSynthesis||!text){ if(onEnd) onEnd(); return; }
  liveSpeaking=true;
  try{window.speechSynthesis.cancel();}catch(e){}
  function doSpeak(){
    var u=new SpeechSynthesisUtterance(text);
    var loc=langLocale(lang);
    u.lang=loc;
    u.rate=1;
    u.pitch=1;
    var voice=pickVoiceFor(lang);
    if(voice){
      u.voice=voice;
      u.lang=voice.lang||loc;
    }
    var done=false;
    function finish(){
      if(done) return;
      done=true;
      liveSpeaking=false;
      if(onEnd) onEnd();
    }
    u.onend=finish;
    u.onerror=finish;
    // Longer fallback for slower languages (zh, ja, ar, …)
    var slow=['zh','ja','ko','ar','th','hi','ru'].indexOf(langPrefix(lang))>=0;
    setTimeout(finish, Math.min(slow?18000:12000, 1000+Math.max(1400, text.length*(slow?110:75))));
    try{window.speechSynthesis.speak(u);}catch(e){finish();}
  }
  ensureVoices(doSpeak);
}
function liveTranslateAndSpeak(text, from, to, thenListen){
  var req=++liveReq;
  text=(text||'').trim();
  if(!text){ if(thenListen) thenListen(); return; }
  if(from===to){
    if($('lvOut')) $('lvOut').textContent=text;
    speakLive(text, to, thenListen);
    return;
  }
  if($('lvOut')) $('lvOut').textContent='…';
  liveSetStatus('Translating…');
  var pair=encodeURIComponent(from)+'|'+encodeURIComponent(to);
  var url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+pair;
  fetch(url)
    .then(function(r){return r.json();})
    .then(function(d){
      if(req!==liveReq) return;
      var res='';
      if(d&&d.responseData&&d.responseData.translatedText) res=String(d.responseData.translatedText);
      if(res){
        res=res.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
        // Strip MyMemory quota warnings that sometimes leak into text
        if(/MYMEMORY WARNING/i.test(res)) res='';
      }
      if(res){
        if($('lvOut')) $('lvOut').textContent=res;
        liveSetStatus('');
        speakLive(res, to, thenListen);
      }else{
        if($('lvOut')) $('lvOut').textContent=text;
        liveSetStatus('Translation limited – speaking original');
        speakLive(text, to, thenListen);
      }
    })
    .catch(function(){
      if(req!==liveReq) return;
      if($('lvOut')) $('lvOut').textContent=text;
      liveSetStatus('Offline – speaking original');
      speakLive(text, to, thenListen);
    });
}
function startLiveListen(){
  if(!liveLoop || liveSpeaking) return;
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Speech recognition not supported'); stopLive(); return;}
  if(liveRec){
    try{liveRec.onend=null; liveRec.onerror=null; liveRec.onresult=null; liveRec.stop();}catch(e){}
    try{liveRec.abort();}catch(e){}
    liveRec=null;
  }
  if(!P.live) P.live={from:'de',to:'en'};
  var from=liveSide==='a'?P.live.from:P.live.to;
  var to=liveSide==='a'?P.live.to:P.live.from;
  var fromName=LANGS[from]||from;
  var toName=LANGS[to]||to;
  var rec=new SR();
  liveRec=rec;
  // Critical: correct BCP-47 tag for the *spoken* language
  rec.lang=langLocale(from);
  rec.interimResults=true;
  rec.continuous=false;
  rec.maxAlternatives=3;
  liveActive=true;
  liveSetMicActive(true);
  liveSetStatus('Listening · '+fromName+' → '+toName);
  var finalTxt='';
  var bestAlt='';
  rec.onresult=function(ev){
    var interim='';
    for(var i=ev.resultIndex;i<ev.results.length;i++){
      var r=ev.results[i];
      var piece=(r[0]&&r[0].transcript)||'';
      if(r.isFinal){
        finalTxt+=(finalTxt?' ':'')+piece;
        // Prefer higher-confidence alternative if available
        if(r.length>1 && r[0].confidence!=null){
          var best=r[0], bc=r[0].confidence||0;
          for(var a=1;a<r.length;a++){
            if((r[a].confidence||0)>bc){best=r[a];bc=r[a].confidence||0;}
          }
          if(best&&best.transcript) bestAlt=best.transcript;
        }
      }else interim+=piece;
    }
    var show=(finalTxt||interim||'').trim();
    if($('lvHeard')) $('lvHeard').textContent=show||'0';
    if(ev.results[ev.results.length-1].isFinal && finalTxt.trim()){
      liveActive=false;
      liveSetStatus('Got it');
      try{rec.stop();}catch(e){}
      var spoken=(bestAlt||finalTxt).trim();
      liveTranslateAndSpeak(spoken, from, to, function(){
        if(!liveLoop) return;
        liveSide=liveSide==='a'?'b':'a';
        // Extra pause so TTS echo does not trigger the other language recognizer
        liveScheduleRestart(700);
      });
    }
  };
  rec.onerror=function(ev){
    liveActive=false;
    if(!liveLoop) return;
    var err=ev&&ev.error?ev.error:'';
    if(err==='not-allowed'||err==='service-not-allowed'){
      toast('Microphone permission denied');
      stopLive();
      liveSetStatus('Permission denied');
      return;
    }
    if(err==='language-not-supported'){
      liveSetStatus('Language not supported on this device · try another');
      toast('Speech: '+fromName+' not supported here');
      liveScheduleRestart(1200);
      return;
    }
    if(err==='no-speech'||err==='aborted'){
      liveScheduleRestart(300);
      return;
    }
    if(err==='network'){
      liveSetStatus('Network error – retrying…');
      liveScheduleRestart(1000);
      return;
    }
    liveSetStatus('Retry…');
    liveScheduleRestart(800);
  };
  rec.onend=function(){
    liveActive=false;
    if(!liveLoop) return;
    if(liveSpeaking) return;
    if(finalTxt.trim()) return;
    liveScheduleRestart(400);
  };
  try{
    rec.start();
  }catch(e){
    liveActive=false;
    liveScheduleRestart(700);
  }
}
function startLiveLoop(){
  try{ pauseVoiceForMic(); }catch(e){}
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Speech recognition not supported in this browser');return;}
  if(location.protocol==='file:'){toast('Live needs HTTPS or localhost');return;}
  if(!P.live) P.live={from:'de',to:'en'};
  stopLive();
  liveLoop=true;
  liveSide='a';
  liveSetMicActive(true);
  if($('lvHeard')) $('lvHeard').textContent='0';
  if($('lvOut')) $('lvOut').textContent='0';
  liveSetStatus('Starting…');
  ensureVoices(function(){});
  var startRec=function(){ startLiveListen(); };
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    navigator.mediaDevices.getUserMedia({audio:true,video:false}).then(function(stream){
      try{stream.getTracks().forEach(function(t){t.stop();});}catch(e){}
      startRec();
    }).catch(function(){
      toast('Microphone permission denied');
      stopLive();
      liveSetStatus('Permission denied');
    });
  }else{
    startRec();
  }
}

/* ---------- Legal notice & Privacy ---------- */
function iv(k,label){var v=String(IMPRESSUM[k]||'').trim();return v?esc(v):'<mark class="ph">['+esc(label)+']</mark>';}
function renderLegal(kind){
  var h='', complete=['name','strasse','plzOrt','email'].every(function(k){return String(IMPRESSUM[k]||'').trim();});
  var contact='<p>'+iv('name','Full name')+'<br>'+iv('strasse','Street and number')+'<br>'+iv('plzOrt','ZIP and city')+'<br>'+esc(IMPRESSUM.land||'Germany')+'<br>Email: '+iv('email','Email address')+(IMPRESSUM.telefon?'<br>Phone: '+esc(IMPRESSUM.telefon):'')+'</p>';
  if(kind==='imp'){
    $('legalTitle').textContent='Legal notice';
    if(!complete) h+='<div class="warn">Placeholders active: Enter your real details in the <b>IMPRESSUM</b> constant at the start of the script before publishing the app.</div>';
    h+='<h3>Information pursuant to § 5 DDG</h3>'+contact;
    if(IMPRESSUM.ustId) h+='<h3>VAT ID</h3><p>VAT identification number pursuant to § 27a UStG: '+esc(IMPRESSUM.ustId)+'</p>';
    if(IMPRESSUM.verantwortlich) h+='<h3>Responsible for content</h3><p>'+esc(IMPRESSUM.verantwortlich)+' (§ 18 Abs. 2 MStV)</p>';
    h+='<h3>Liability for content</h3><p>The content of this app has been prepared with care. No warranty is given for accuracy, completeness or currency, in particular of calculation, conversion, translation and exchange-rate results. The operator is responsible for its own content under general law, but pursuant to §§ 8 to 10 DDG is not obliged to monitor transmitted or stored third-party information.</p>'+
      '<h3>Liability for third-party services</h3><p>The app uses external services (see Privacy). The operator has no influence on their content or availability; responsibility lies solely with the respective providers.</p>'+
      '<h3>Copyright</h3><p>Content and works created by the operator are subject to German copyright law. Fonts used: Schibsted Grotesk and IBM Plex Mono (SIL Open Font License).</p>'+
      '<h3>Tip: Quick access on iPhone</h3>'+
      '<p><b>Action Button (iPhone 15 Pro, 16, 17, 18):</b> Settings → Action Button → Shortcut → choose your own shortcut that opens this web app (as a home-screen app or URL).</p>'+
      '<p><b>Back Tap:</b> Settings → Accessibility → Touch → Back Tap → Double Tap / Triple Tap → assign a shortcut linked to this app.</p>'+
      '<p><b>Create a Shortcut:</b> Shortcuts app → new shortcut → action “Open URL” with the address of this web app (or “Open App” if installed via “Add to Home Screen”) → save and assign to the Action Button or Back Tap.</p>'+
      '<p><b>Add to Home Screen:</b> In Safari share → “Add to Home Screen” – then Shortcut behaves like a standalone app.</p>';
  }else{
    $('legalTitle').textContent='Privacy';
    if(!complete) h+='<div class="warn">Placeholders active: Controller details come from the <b>IMPRESSUM</b> constant in the script.</div>';
    h+='<h3>Controller</h3>'+contact+
      '<h3>Local storage</h3><p>Settings, timers, inputs and exchange-rate cache are stored exclusively locally in the browser (localStorage) on your device. There is no account, no tracking and no advertising cookies. Under Settings → Data you can delete everything.</p>'+
      '<h3>External services</h3><p>When you open the app and use certain features, connections to third parties are established and your IP address is transmitted as a technical necessity:</p>'+
      '<p>• <b>Google Fonts</b> (fonts.googleapis.com): loading fonts on start.<br>• <b>MyMemory</b> (api.mymemory.translated.net): translator – the entered text and language pair are sent.<br>• <b>QR Server</b> (api.qrserver.com): QR code – the entered text is sent.<br>• <b>Frankfurter</b> (api.frankfurter.app): exchange rates – only the currency pair is requested.<br>• <b>Barcode</b> is generated offline on your device (Code 128, Code 39, EAN-13) – nothing is sent.<br>• <b>Image background removal</b> (@imgly via jsDelivr CDN): AI model is downloaded to your device; the photo is processed locally in the browser (not uploaded).<br>• <b>License / codes</b> (optional Google Apps Script Web App): when you redeem a code, the code and a device name may be sent to your configured Web App. Codes can also be checked offline on the device.<br>• <b>Voice commands</b>: browser speech recognition via the Mic button (no cloud AI key).</p>'+
      '<p>Legal basis is Art. 6(1)(f) GDPR (providing the requested function). Services are contacted only when used or when the page loads.</p>'+
      '<h3>Your rights</h3><p>You have the right of access, rectification, erasure, restriction of processing, data portability and objection, as well as the right to lodge a complaint with a data protection supervisory authority (Art. 15 to 21, 77 GDPR).</p>';
  }
  $('legalBody').innerHTML=h; $('legalBody').scrollTop=0;
}
$('legalBack').addEventListener('click',function(){showSettings();});


/* ---------- Speech (dictation & speak) ---------- */
var rec=null, recActive=false;
function startDictation(){
  try{ pauseVoiceForMic(); }catch(e){}
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Dictation not supported in this browser');return;}
  if(recActive&&rec){try{rec.stop();}catch(e){} return;}
  rec=new SR();
  rec.lang=langLocale(P.trans.from||'de');
  rec.interimResults=false; rec.maxAlternatives=1;
  rec.onstart=function(){recActive=true; if($('trDict')) $('trDict').classList.add('active');};
  rec.onend=function(){recActive=false; if($('trDict')) $('trDict').classList.remove('active'); try{ resumeVoiceAfterMic(); }catch(e){};};
  rec.onerror=function(){recActive=false; if($('trDict')) $('trDict').classList.remove('active'); toast('Dictation failed'); try{ resumeVoiceAfterMic(); }catch(e){};};
  rec.onresult=function(ev){
    var txt=(ev.results[0]&&ev.results[0][0]&&ev.results[0][0].transcript)||'';
    if(!txt) return;
    P.trans.text=(P.trans.text?P.trans.text+' ':'')+txt;
    save();
    if($('t-text')) $('t-text').value=P.trans.text;
    doTranslate();
  };
  try{rec.start();}catch(e){toast('Microphone unavailable');}
}
function speakTranslation(){
  if(!P.trans.res){toast('No translation yet');return;}
  if(!window.speechSynthesis){toast('Speech not supported');return;}
  window.speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(P.trans.res);
  var loc=langLocale(P.trans.to||'en');
  u.lang=loc;
  var voice=pickVoiceFor(P.trans.to||'en');
  if(voice){ u.voice=voice; u.lang=voice.lang||loc; }
  window.speechSynthesis.speak(u);
}

/* ---------- Events ---------- */
$('body').addEventListener('click',function(e){
  var t, el=e.target;
  if((t=el.closest('[data-hdel]'))){
    var key=t.dataset.hdel, id=+t.dataset.hid;
    if(!key) return;
    if(!Array.isArray(P[key])) P[key]=[];
    P[key]=P[key].filter(function(h){return +h.id!==id;});
    save();
    var kind=null;
    if(key==='zufallHist') kind=zTab;
    else if(key==='unitHist') kind=P.unit&&P.unit.cat;
    renderHistList(key, kind);
    if(key==='finHist') renderFinHist();
    return;
  }
  if((t=el.closest('[data-hopen]'))){
    openHistEntry(t.dataset.hopen, t.dataset.hid);
    return;
  }
  if((t=el.closest('[data-fhdel]'))){
    var id=+t.dataset.fhdel;
    if(!Array.isArray(P.finHist)) P.finHist=[];
    P.finHist=P.finHist.filter(function(h){return +h.id!==id;});
    save();
    renderFinHist();
    return;
  }
  if((t=el.closest('[data-ztab]'))){var order=['rad','coin']; var ni=order.indexOf(t.dataset.ztab), oi=order.indexOf(zTab); fxIn(ni>=oi?'right':'left'); renderZufall(t.dataset.ztab); return;}
  if((t=el.closest('[data-ftab]'))){var order=['calc','split','fx']; var ni=order.indexOf(t.dataset.ftab), oi=order.indexOf(fTab); fxIn(ni>=oi?'right':'left'); renderFinanzen(t.dataset.ftab); return;}
  if((t=el.closest('[data-ttab]'))){
    var order=['qr','barcode']; var ni=order.indexOf(t.dataset.ttab), oi=order.indexOf(tTab);
    fxIn(ni>=oi?'right':'left'); renderTools(t.dataset.ttab); return;
  }
  if(el.closest('#bcDl')){downloadBarcode();return;}
  if(el.closest('#doSpin')){spin();return;}
  if(el.closest('#doCoin')){flipCoin();return;}
  if((t=el.closest('[data-c]'))){calcPress(t.dataset.c);return;}
  if((t=el.closest('[data-frate]'))){P.fin.rate=t.dataset.frate;save();renderFinanzen('calc');return;}
  if((t=el.closest('[data-fmode]'))){P.fin.mode=t.dataset.fmode;save();renderFinanzen('calc');return;}
  if((t=el.closest('[data-ftip]'))){P.fin.tip=t.dataset.ftip;save();renderFinanzen('split');return;}
  if(el.closest('#fxSwap')){var x=P.fin.cf;P.fin.cf=P.fin.ct;P.fin.ct=x;save();renderFinanzen('fx');return;}
  if((t=el.closest('[data-tm]'))){
    var k=t.dataset.tm;
    if(k==='C'){tmDigits='';}
    else if(k==='go'){
      var m=parseInt(tmDigits||'0',10);
      if(!(m>0)||m>999){toast('Enter 1–999 minutes');return;}
      startTimer(m*60,'Timer');
      tmDigits='';
    }else{
      if(tmDigits.length>=3) return;
      if(tmDigits==='0') tmDigits=k; else tmDigits+=k;
    }
    if($('tmDisp')) $('tmDisp').textContent=tmDigits||'0';
    else if(yTab==='timer') renderZeit('timer');
    return;
  }
  if((t=el.closest('[data-ta]'))){
    var tm=P.timers.filter(function(x){return String(x.id)===String(t.dataset.tid);})[0]; if(!tm) return;
    if(t.dataset.ta==='del'){P.timers=P.timers.filter(function(x){return String(x.id)!==String(tm.id);});}
    else if(tm.paused){tm.end=Date.now()+tm.left;tm.paused=false;}
    else{tm.left=timerLeft(tm);tm.paused=true;}
    save();renderTimerList();return;
  }
  if(el.closest('#trSwap')){
    var tr=P.trans,f=tr.from;tr.from=tr.to;tr.to=f;
    if(tr.res){tr.text=tr.res;tr.res='';}
    save();renderUebersetzer();return;
  }
  if(el.closest('#qrDl')){downloadQR();return;}
  if(el.closest('#trDict')){startDictation();return;}
  if(el.closest('#trSpeak')){speakTranslation();return;}
  if(el.closest('#trCopy')){
    if(!P.trans.res){toast('No translation yet');return;}
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(P.trans.res).then(function(){toast('Copied');},function(){toast('Copy failed');});
    else toast('Copy failed');
    return;
  }
  /* new tools */
  
  if((t=el.closest('[data-dbtab]'))){
    var order=['sound','level','compass']; var ni=order.indexOf(t.dataset.dbtab), oi=order.indexOf(dbTab);
    fxIn(ni>=oi?'right':'left'); renderDbMeter(t.dataset.dbtab); return;
  }
  if(el.closest('#levelToggle')){
    if(levelListening){ stopLevel(); if($('levelToggle')) $('levelToggle').textContent='Start'; if($('levelStatus')) $('levelStatus').textContent='Stopped'; }
    else { startLevel(); if($('levelToggle')) $('levelToggle').textContent='Stop'; }
    return;
  }

  if(el.closest('#dbToggle')){
    if(dbRunning){
      stopDbMeter(true);
      if($('dbToggle')) $('dbToggle').textContent='Start';
      if($('dbLog')) $('dbLog').disabled=true;
      if($('dbVal')) $('dbVal').textContent='0 dB';
      if($('dbBar')) $('dbBar').style.width='0%';
      if($('dbPeak')) $('dbPeak').textContent=dbMax>-85?Math.round(Math.max(0,Math.min(120,dbMax+94)))+' dB':'—';
    }else startDbMeter();
    return;
  }
  if(el.closest('#dbLog')){
    if(!dbRunning||dbCurrent<=-85){toast('Nothing to log');return;}
    var shown=Math.round(Math.max(0,Math.min(120,dbCurrent+94)));
    var label=dbCurrent>-20?'Very loud':dbCurrent>-35?'Loud':dbCurrent>-50?'Normal':dbCurrent>-65?'Soft':'Quiet';
    pushHistNow('dbHist', 'ca. '+shown+' dB', label+' · snapshot', shown+' dB');
    renderHistList('dbHist');
    toast('Logged ca. '+shown+' dB');
    return;
  }
  if((t=el.closest('[data-trtab]'))){
    var order=['text','live']; var ni=order.indexOf(t.dataset.trtab), oi=order.indexOf(trTab);
    fxIn(ni>=oi?'right':'left'); renderUebersetzer(t.dataset.trtab); return;
  }
  if(el.closest('#lvSwap')){
    if(!P.live) P.live={from:'de',to:'en'};
    var tmp=P.live.from; P.live.from=P.live.to; P.live.to=tmp; save();
    if(liveLoop){ stopLive(); }
    renderUebersetzer('live'); return;
  }
  if(el.closest('#lvToggle')){
    if(liveLoop){ stopLive(); }
    else{ startLiveLoop(); }
    return;
  }
  if(el.closest('#imgPick')||el.closest('#imgPick2')){
    var f=$('imgFile'); if(f) f.click(); return;
  }
  if((t=el.closest('[data-ifilter]'))){
    imgFilter=t.dataset.ifilter||'none';
    document.querySelectorAll('[data-ifilter]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.ifilter===imgFilter?'true':'false'); });
    drawImageEdit(); return;
  }
  if(el.closest('#imgCropBtn')){
    if(!imgCrop||!imgCrop.mode){
      imgCrop={mode:true,drawing:false,x:0,y:0,w:0,h:0};
      toast('Drag on the image, then tap Crop again');
    }else{ applyCrop(); }
    return;
  }
  if(el.closest('#imgBgBtn')){ removeBackgroundSimple(); return; }
  if(el.closest('#imgReset')){
    if(imgOrig){ imgSrc=imgOrig; imgFilter='none'; imgCrop=null; drawImageEdit(); toast('Reset'); }
    return;
  }
  if(el.closest('#imgDl')){ downloadImageEdit(); return; }
});

$('body').addEventListener('input',function(e){
  var id=e.target.id, v=e.target.value;
  if(id==='wheel-input'){P.wheelItems=v;save();if(!spinning) drawWheel(wheelOngle);return;}
  if(id==='r-names'){P.names=v;save();return;}
  if(id&&id.indexOf('f-')===0&&P.fin.hasOwnProperty(id.slice(2))){P.fin[id.slice(2)]=v;save();updateFin();return;}
  if(id==='qr-input'){P.qr.text=v;save();clearTimeout(qrTimer);qrTimer=setTimeout(function(){makeQR(v);},400);return;}
  if(id==='bc-input'){if(!P.bc)P.bc={text:'',fmt:'code128'};P.bc.text=v;save();clearTimeout(bcTimer);bcTimer=setTimeout(makeBarcode,250);return;}
  if(id==='t-text'){P.trans.text=v;save();clearTimeout(trTimer);trTimer=setTimeout(doTranslate,600);}
});
$('body').addEventListener('change',function(e){
  var id=e.target.id, v=e.target.value;
  if(id==='imgFile'){ var f=e.target.files&&e.target.files[0]; if(f) loadImageFile(f); return; }
  if(id==='f-cf'||id==='f-ct'){P.fin[id.slice(2)]=v;save();updateFin();return;}
  if(id==='t-from'){P.trans.from=v;save();doTranslate();return;}
  if(id==='t-to'){P.trans.to=v;save();doTranslate();}
  if(id==='lv-from'){if(!P.live)P.live={from:'de',to:'en'};P.live.from=v;save();return;}
  if(id==='lv-to'){if(!P.live)P.live={from:'de',to:'en'};P.live.to=v;save();return;}
  if(id==='bc-fmt'){if(!P.bc)P.bc={text:'',fmt:'code128'};P.bc.fmt=v;save();makeBarcode();return;}
});


/* History only when leaving the input field (blur), not while typing */
$('body').addEventListener('focusout',function(e){
  var id=e.target&&e.target.id;
  if(!id) return;
  if(id==='t-text'){ saveTransHist(); return; }
  if(id==='qr-input'){ saveQrHist(); return; }
  if(id==='bc-input'){ saveBcHist(); return; }
  if(id==='u-val'){ saveUnitHist(); return; }
  if(id==='d-a'||id==='d-b'){ saveDateHist(); return; }
  if(id&&id.indexOf('f-')===0){ saveFinHistFromCurrent(); return; }
});

document.addEventListener('keydown',function(e){
  if(cur!=='rechner'||e.ctrlKey||e.metaKey||e.altKey) return;
  var a=document.activeElement, tag=a&&a.tagName;
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT') return;
  var k=e.key, map={'*':'×','/':'÷','-':'−','.':',',',':',','Enter':'=','=':'=','Backspace':'⌫','Escape':'C','(':'(',')':')','^':'^','+':'+','%':null};
  if(k==='Enter'&&tag==='BUTTON') return;
  if(/^\d$/.test(k)){calcPress(k);e.preventDefault();return;}
  if(k==='%'){calcExpr+='%';calcEq=false;calcPreview();calcRender();e.preventDefault();return;}
  if(map[k]){calcPress(map[k]);e.preventDefault();}
});

/* ---------- iOS-style horizontal swipe (tabs + footer) ---------- */
var SWIPE_MIN=56, SWIPE_MAX_VERT=72;
function toolTabOrder(){
  if(cur==='tools') return {order:['qr','barcode'], get:function(){return tTab;}, go:function(id,dir){fxIn(dir);renderTools(id);}};
  if(cur==='zeit') return {order:['stop','timer','date'], get:function(){return yTab;}, go:function(id,dir){fxIn(dir);renderZeit(id);}};
  if(cur==='finanzen') return {order:['calc','split','fx'], get:function(){return fTab;}, go:function(id,dir){fxIn(dir);renderFinanzen(id);}};
  if(cur==='zufall') return {order:['rad','coin'], get:function(){return zTab;}, go:function(id,dir){fxIn(dir);renderZufall(id);}};
  if(cur==='uebersetzer') return {order:['text','live'], get:function(){return trTab;}, go:function(id,dir){fxIn(dir);renderUebersetzer(id);}};
  if(cur==='dbmeter') return {order:['sound','level','compass'], get:function(){return dbTab;}, go:function(id,dir){fxIn(dir);renderDbMeter(id);}};
  return null;
}
function switchToolTab(delta){
  var conf=toolTabOrder(); if(!conf) return false;
  var curId=conf.get(), i=conf.order.indexOf(curId);
  if(i<0) i=0;
  var ni=i+delta;
  if(ni<0||ni>=conf.order.length) return false;
  var dir=delta>0?'right':'left';
  conf.go(conf.order[ni], dir);
  try{if(navigator.vibrate) navigator.vibrate(8);}catch(e){}
  return true;
}
function switchFooter(delta){
  var homeVisible=!$('home').hidden;
  var settingsVisible=!$('settings').hidden;
  if(homeVisible&&delta>0){ showSettings(); try{if(navigator.vibrate) navigator.vibrate(8);}catch(e){} return true; }
  if(settingsVisible&&delta<0){ showHome(); try{if(navigator.vibrate) navigator.vibrate(8);}catch(e){} return true; }
  /* From a tool: swipe right → home, swipe left → settings */
  if(!$('screen').hidden){
    if(delta<0){ showHome(); try{if(navigator.vibrate) navigator.vibrate(8);}catch(e){} return true; }
    if(delta>0){ showSettings(); try{if(navigator.vibrate) navigator.vibrate(8);}catch(e){} return true; }
  }
  return false;
}
function bindSwipe(el, onSwipe, opts){
  if(!el||el._swipeBound) return;
  el._swipeBound=true;
  opts=opts||{};
  var sx=0, sy=0, tracking=false, moved=false;
  function pt(e){
    if(e.touches&&e.touches[0]) return {x:e.touches[0].clientX,y:e.touches[0].clientY};
    return {x:e.clientX,y:e.clientY};
  }
  function start(e){
    if(e.type==='mousedown'&&e.button!==0) return;
    /* Don't steal horizontal scroll from inputs/selects/textareas */
    var t=e.target;
    if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable)) return;
    if(opts.ignore&&opts.ignore(e)) return;
    var p=pt(e); sx=p.x; sy=p.y; tracking=true; moved=false;
  }
  function move(e){
    if(!tracking) return;
    var p=pt(e), dx=p.x-sx, dy=p.y-sy;
    if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.2) moved=true;
  }
  function end(e){
    if(!tracking) return;
    tracking=false;
    var p;
    if(e.changedTouches&&e.changedTouches[0]) p={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};
    else p={x:e.clientX,y:e.clientY};
    var dx=p.x-sx, dy=p.y-sy;
    if(Math.abs(dy)>SWIPE_MAX_VERT&&Math.abs(dy)>Math.abs(dx)) return;
    if(Math.abs(dx)<SWIPE_MIN) return;
    /* swipe left (finger moves left) → next tab (delta +1) */
    var delta=dx<0?1:-1;
    onSwipe(delta);
  }
  el.addEventListener('touchstart',start,{passive:true});
  el.addEventListener('touchmove',move,{passive:true});
  el.addEventListener('touchend',end,{passive:true});
  el.addEventListener('mousedown',start);
  window.addEventListener('mousemove',move);
  window.addEventListener('mouseup',end);
}
/* Body / tool content: swipe between sub-tools */
bindSwipe(document.querySelector('.phone-frame'),function(delta){
  if($('screen').hidden) return;
  switchToolTab(delta);
},{ignore:function(e){ return !!(e.target.closest('footer')||e.target.closest('.calc-grid')||e.target.closest('.sw-pad')||e.target.closest('.tm-pad')||e.target.closest('input[type=range]')); }});
/* Footer: swipe Home ↔ Settings */
bindSwipe(document.querySelector('footer'),function(delta){
  switchFooter(delta);
});

load(); initDesignSystem();

/* keep single design locked */
setInterval(function(){
  try{
    if(document.documentElement.getAttribute('data-design')!=='ios')
      document.documentElement.setAttribute('data-design','ios');
  }catch(e){}
}, 2000);
 applyTheme(P.theme); applySound();
if(P.uiLang){ try{ document.documentElement.lang=P.uiLang; }catch(e){} }
applyUiLang();
updateLocStatus();
showHome();
try{ setTimeout(warmVoiceIndex, 0); }catch(e){}
/* voice: mic button only */

(function(){
  function bindSub(){
    var u1=document.getElementById('btnUnlockPremium');
    var u2=document.getElementById('btnUnlockPaywall');
    var c=document.getElementById('paywallClose');
    if(u1 && !u1._b){ u1._b=1; u1.addEventListener('click', function(){ unlockPremium(); }); }
    if(u2 && !u2._b){ u2._b=1; u2.addEventListener('click', function(){ unlockPremium(); }); }
    if(c && !c._b){ c._b=1; c.addEventListener('click', function(){ hidePaywall(); }); }
    try{ updateSubStatusUI(); }catch(e){}
  }
  bindSub();
  setTimeout(bindSub, 400);
  
document.addEventListener('click', function(ev){
  var b = ev.target && ev.target.closest && ev.target.closest('[data-seg="ttab"][data-id="barcode"], .seg-btn[data-id="barcode"]');
  if(b && !canUseFeature('barcode')){
    ev.preventDefault(); ev.stopPropagation();
    try{ showPaywall(); toast(t('pay.need_plus')); }catch(e){}
  }
  var l = ev.target && ev.target.closest && ev.target.closest('[data-seg="trtab"][data-id="live"], .seg-btn[data-id="live"]');
  if(l && !canUseFeature('live')){
    ev.preventDefault(); ev.stopPropagation();
    try{ showPaywall(); toast(t('pay.need_plus')); }catch(e){}
  }
}, true);

  /* Event delegation — works even if modals are after the script */
  if(!window._gateBound){
    window._gateBound = true;
    document.addEventListener('click', function(ev){
      /* Close manage modal: back button or backdrop */
      if(ev.target && ev.target.id === 'cancelModal'){
        try{ hideCancelModal(); }catch(e){}
        return;
      }
      var back = ev.target && ev.target.closest ? ev.target.closest('#btnCancelBack, #btnCancelDismiss') : null;
      if(back){
        ev.preventDefault();
        ev.stopPropagation();
        try{ hideCancelModal(); }catch(e){}
        return;
      }
      var planEl = ev.target && ev.target.closest ? ev.target.closest('#payPlanList .price-card[data-plan]') : null;
      if(planEl){
        ev.preventDefault();
        ev.stopPropagation();
        var pl = planEl.getAttribute('data-plan');
        selectPlan(pl);
        /* Tap plan → focus code entry */
        try{ openSelectedPlanCheckout(); }catch(e){}
        return;
      }
      var t = ev.target && ev.target.closest ? ev.target.closest('#btnStartTrial, #btnStartTrialSettings, #btnUnlockPaywall, #btnPayContinue, #btnSubPlans, #btnApplyLicense, #btnCodeBack') : null;
      if(!t) return;
      var id = t.id;
      if(id==='btnCodeBack'){
        ev.preventDefault();
        try{ showPlanStep(); }catch(e){}
      } else if(id==='btnStartTrial' || id==='btnStartTrialSettings'){
        ev.preventDefault();
        try{ startFreeTrial(); }catch(e){ console.error(e); }
      } else if(id==='btnUnlockPaywall'){
        ev.preventDefault();
        try{ unlockPremium(); }catch(e){}
      } else if(id==='btnPayContinue'){
        ev.preventDefault();
        try{ openSelectedPlanCheckout(); }catch(e){}
      } else if(id==='btnApplyLicense'){
        ev.preventDefault();
        var inp=document.getElementById('licenseKeyIn');
        try{ applyLicenseKey(inp && inp.value); }catch(e){}
      } else if(id==='btnSubPlans'){
        ev.preventDefault();
        try{
          if(isPaid()){ showCancelModal(); }
          else { showPaywall(); }
        }catch(e){}
      }
    }, true);
  }
  function runGateBoot(){
    try{ handleCheckoutReturn(); }catch(e){}
    try{ revalidateLicense(true); }catch(e){}
    try{
      if(isPremium()){ hideWelcome(); hidePaywall(); }
      else if(!hasStartedTrial()) showWelcome();
      else if(isLocked()) showPaywall();
      updateSubStatusUI();
    }catch(e){ console.error(e); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', runGateBoot);
  else setTimeout(runGateBoot, 0);
})();

maybeAutoDetectLang();
try{
  var qOpen=new URLSearchParams(location.search).get('open');
  if(qOpen&&WIDGETS.some(function(w){return w.id===qOpen;})) go(qOpen);
}catch(e){}

/* ---------- Installieren & Offline (optional, no gate) ---------- */
var deferredInstall=null;
function hideInstall(){var c=$('installCard'); if(c) c.hidden=true;}
function showInstallCard(){var c=$('installCard'); if(c) c.hidden=false;}
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault(); deferredInstall=e; showInstallCard();
});
window.addEventListener('appinstalled',function(){ deferredInstall=null; hideInstall(); });
document.addEventListener('click',function(e){
  if(!e.target.closest('#installBtn') || !deferredInstall) return;
  e.preventDefault();
  try{
    deferredInstall.prompt();
    deferredInstall.userChoice.then(function(){ deferredInstall=null; hideInstall(); });
  }catch(err){}
});

/* Auto-install from download page (?install=1) — nothing deleted */
(function(){
  try{
    if(new URLSearchParams(location.search).get('install')!=='1') return;
    if(history.replaceState){
      history.replaceState(null,'',location.pathname+(location.hash||''));
    }
    function tryPrompt(){
      if(!deferredInstall) return false;
      try{
        deferredInstall.prompt();
        deferredInstall.userChoice.finally(function(){
          deferredInstall=null;
          hideInstall();
        });
      }catch(e){}
      return true;
    }
    if(!tryPrompt()){
      var n=0;
      var t=setInterval(function(){
        n++;
        if(tryPrompt()||n>15){
          clearInterval(t);
          if(!deferredInstall){
            showInstallCard();
            try{toast('Tippe auf „Installieren“ oder Menü ⋮ → App installieren');}catch(e){}
          }
        }
      },400);
    }
  }catch(e){}
})();


})();
</script>
<script>
/* Shortcut Plus – Hochformat- und Größen-Wächter
   Handy im Querformat ODER Fenster breiter als iPhone (430 px):
   App wird stark verschwommen + Hinweis mit Dreh-Icon. */
(function () {
  'use strict';
  var de = /^de/i.test(navigator.language || '');

  function init() {
    var el = document.getElementById('orientGuard');
    if (!el) return;
    var title = el.querySelector('b'), text = el.querySelector('p');
    var iconWrap = document.getElementById('ogIcon');
    var nameEl = document.getElementById('ogDeviceName');
    var cached = null;

    function isLandscape() {
      try {
        if (screen.orientation && screen.orientation.type)
          return screen.orientation.type.indexOf('landscape') === 0;
      } catch (e) {}
      try {
        if (typeof window.orientation === 'number' && (window.orientation === 90 || window.orientation === -90))
          return true;
      } catch (e) {}
      return window.matchMedia('(orientation: landscape)').matches;
    }

    /* Detect brand / form from UA + Client Hints + screen */
    function detectDevice() {
      if (cached) return cached;
      var ua = navigator.userAgent || '';
      var uaData = navigator.userAgentData || null;
      var brands = '';
      try {
        if (uaData && uaData.brands) {
          brands = uaData.brands.map(function (b) { return b.brand || ''; }).join(' ');
        }
      } catch (e) {}
      var model = '';
      try {
        if (uaData && uaData.mobile != null) { /* used below */ }
        /* model only in high-entropy hints – skip async, use UA */
      } catch (e) {}
      var minSide = Math.min(screen.width || 0, screen.height || 0);
      var maxSide = Math.max(screen.width || 0, screen.height || 0);
      var touch = (navigator.maxTouchPoints || 0) > 1;

      var family = 'phone'; /* phone | tablet */
      var brand = 'android'; /* iphone | android | tablet-ios | tablet-android */
      var label = de ? 'Smartphone' : 'Phone';

      /* --- Tablets first --- */
      var isIPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && touch);
      var isFire = /KF[A-Z0-9]+|Kindle|Silk|Fire tablet|Fire HD/i.test(ua);
      var isAndroidTablet = /Android/i.test(ua) && !/Mobile/i.test(ua);
      var isGenericTablet = /Tablet|PlayBook|TouchPad/i.test(ua) || minSide >= 600 || (minSide >= 520 && maxSide >= 900 && touch);

      if (isIPad) {
        family = 'tablet'; brand = 'tablet-ios'; label = 'iPad';
      } else if (isFire) {
        family = 'tablet'; brand = 'tablet-android'; label = 'Fire tablet';
      } else if (isAndroidTablet) {
        family = 'tablet'; brand = 'tablet-android';
        if (/SM-T|Galaxy Tab/i.test(ua)) label = 'Galaxy Tab';
        else if (/Lenovo/i.test(ua)) label = 'Lenovo Tab';
        else if (/Pixel Tablet|Pixel C/i.test(ua)) label = 'Pixel Tablet';
        else label = de ? 'Android-Tablet' : 'Android tablet';
      } else if (isGenericTablet && !/iPhone|iPod|Android.*Mobile/i.test(ua)) {
        family = 'tablet'; brand = 'tablet-android';
        label = de ? 'Tablet' : 'Tablet';
      }
      /* --- Phones / iPod --- */
      else if (/iPhone/.test(ua)) {
        family = 'phone'; brand = 'iphone'; label = 'iPhone';
      } else if (/iPod/.test(ua)) {
        family = 'phone'; brand = 'iphone'; label = 'iPod';
      } else if (/Android/i.test(ua) || /Android/i.test(brands)) {
        family = 'phone'; brand = 'android';
        if (/Samsung|SM-|Galaxy/i.test(ua) || /Samsung/i.test(brands)) label = 'Galaxy';
        else if (/Pixel/i.test(ua) || /Google/i.test(brands)) label = 'Pixel';
        else if (/Moto|Motorola/i.test(ua)) label = 'Moto';
        else if (/Huawei|Honor/i.test(ua)) label = 'Huawei';
        else if (/Xiaomi|Redmi|POCO/i.test(ua)) label = 'Xiaomi';
        else if (/OnePlus/i.test(ua)) label = 'OnePlus';
        else if (/OPPO/i.test(ua)) label = 'OPPO';
        else if (/vivo/i.test(ua)) label = 'vivo';
        else if (/Nothing/i.test(ua)) label = 'Nothing';
        else if (/Sony|Xperia/i.test(ua)) label = 'Xperia';
        else label = de ? 'Android-Handy' : 'Android phone';
      } else if (/Windows Phone|IEMobile/i.test(ua)) {
        family = 'phone'; brand = 'android'; label = 'Windows Phone';
      } else {
        /* Desktop browser pretending – still show phone icon */
        family = minSide >= 600 ? 'tablet' : 'phone';
        brand = family === 'tablet' ? 'tablet-android' : 'android';
        label = family === 'tablet' ? (de ? 'Tablet' : 'Tablet') : (de ? 'Gerät' : 'Device');
      }

      cached = { family: family, brand: brand, label: label };
      return cached;
    }

    /* viewBox 100×100 with generous padding so rotation doesn’t clip */
    function svgIPhone() {
      return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<g class="og-device">' +
        '<rect x="34" y="14" width="32" height="72" rx="7"/>' +
        '<rect class="og-fill" x="42" y="18.5" width="16" height="5.5" rx="2.75"/>' +
        '<rect class="og-fill" x="44" y="80" width="12" height="2.2" rx="1.1" opacity=".7"/>' +
        '</g></svg>';
    }
    function svgAndroid() {
      return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<g class="og-device">' +
        '<rect x="34" y="14" width="32" height="72" rx="6"/>' +
        '<circle class="og-fill" cx="50" cy="21" r="2.3"/>' +
        '<rect class="og-fill" x="44" y="80.5" width="12" height="1.8" rx="0.9" opacity=".55"/>' +
        '</g></svg>';
    }
    function svgTablet() {
      return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<g class="og-device">' +
        '<rect x="26" y="18" width="48" height="64" rx="4"/>' +
        '</g></svg>';
    }

    function setDeviceVisual(info) {
      if (!iconWrap) return;
      var html;
      if (info.family === 'tablet') html = svgTablet();
      else if (info.brand === 'iphone') html = svgIPhone();
      else html = svgAndroid();
      iconWrap.innerHTML = html;
      if (nameEl) nameEl.textContent = info.label;
    }

    function check() {
      var block = isLandscape();
      document.documentElement.classList.toggle('og-on', block);
      if (!block) return;
      var info = detectDevice();
      setDeviceVisual(info);
      if (de) {
        title.textContent = 'Bitte ' + info.label + ' drehen';
        text.textContent = 'Shortcut Plus ist nur im Hochformat nutzbar.';
      } else {
        title.textContent = 'Please rotate your ' + info.label;
        text.textContent = 'Shortcut Plus works in portrait mode only.';
      }
    }

    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    try { screen.orientation.addEventListener('change', check); } catch (e) {}
    check();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

</script>


<div id="welcomeTrial" class="gate-modal" hidden>
  <div class="sub-sheet">
    <div class="sub-handle" aria-hidden="true"></div>
    <p class="sub-kicker" data-i18n="welcome.badge">3 days free · Ad-free</p>
    <h2 class="sub-title" data-i18n="welcome.title">All tools. Zero ads.</h2>
    <p class="sub-lead" data-i18n="welcome.text">3 Tage testen — danach einmalig €0,49 und du hast alles dauerhaft. Kein Abo.</p>
    <div class="price-stack single-plan">

      <div class="price-card price-card-rec">
        <div class="price-card-badge">Lifetime</div>
        <h3>Basic</h3>
        <div class="price-amount">€0,49<small>einmalig · kein Abo</small></div>
        <ul class="price-feats">
          <li>Alle Tools freigeschaltet</li>
          <li>Dauerhaft werbefrei</li>
          <li>Kein Account nötig</li>
          <li>Einmal zahlen, für immer nutzen</li>
        </ul>
      </div>
    </div>
    <button type="button" class="btn sub-cta" id="btnStartTrial" data-i18n="welcome.start">Gratis starten · 3 Tage</button>
    <p class="sub-fine" data-i18n="welcome.foot">Mit Code freischalten · einmalig · kein Account.</p>
  </div>
</div>

<div id="paywall" class="gate-modal" hidden>
  <div class="sub-sheet">
    <div class="sub-handle" aria-hidden="true"></div>
    <p class="sub-kicker danger" data-i18n="pay.badge">Trial ended</p>
    <h2 class="sub-title" data-i18n="pay.title">Freischalten</h2>
    <p class="sub-lead" data-i18n="pay.text">Testphase vorbei. Einmalig €0,49 — danach dauerhaft alle Tools, werbefrei.</p>
        <div class="price-stack single-plan" id="payPlanList">
      <button type="button" class="price-card price-card-rec" data-plan="plus_m" aria-pressed="true">
        <div class="price-card-badge">Lifetime</div>
        <h3>Basic</h3>
        <div class="price-amount">€0,49<small>einmalig · kein Abo</small></div>
        <ul class="price-feats">
          <li>Alle Tools freigeschaltet</li>
          <li>Dauerhaft werbefrei</li>
          <li>Kein Account nötig</li>
          <li>Einmal zahlen, für immer nutzen</li>
        </ul>
      </button>
    </div>
    <div class="sub-actions" id="planStep">
      <button type="button" class="btn sub-cta" id="btnPayContinue" data-i18n="pay.subscribe">Jetzt freischalten</button>
      <p class="sub-fine" id="payCheckoutHint" data-i18n="pay.hint_plans">Code eingeben und dauerhaft freischalten.</p>
    </div>
    <div id="codeStep">
      <p class="code-step-title" data-i18n="pay.code_title">Code eingeben</p>
      <p class="code-step-lead" id="codeStepLead" data-i18n="pay.code_lead">Code eingeben und dauerhaft freischalten.</p>
      <div class="pay-license" style="margin-top:0">
        <label for="licenseKeyIn" data-i18n="pay.code_label">Voucher code</label>
        <div class="pay-license-row">
          <input id="licenseKeyIn" type="text" autocomplete="off" placeholder="ABCD-EFGH-IJKL-MNOP" inputmode="text" />
          <button type="button" class="btn" id="btnApplyLicense" data-i18n="pay.redeem">Redeem</button>
        </div>
      </div>
      <p class="sub-fine" id="licMsg" style="min-height:16px;margin-top:8px"></p>
      <button type="button" class="btn ghost code-step-back" id="btnCodeBack" data-i18n="pay.back_plans">Zurück</button>
    </div>
  </div>
</div>

<div id="cancelModal" class="gate-modal" hidden>
  <div class="sub-sheet">
    <button type="button" class="sub-handle" id="btnCancelDismiss" data-i18n-aria="pay.cancel_back" aria-label="Close"></button>
    <p class="sub-kicker" data-i18n="pay.cancel_title">Manage subscription</p>
    <h2 class="sub-title">Billing</h2>
    <p class="sub-lead" data-i18n="pay.cancel_text">Manage access via your code provider or contact support. Use your voucher code or contact support.</p>
    <div class="sub-actions" style="margin-top:8px">
      <a class="btn sub-cta" id="btnCancelOpen" href="#" target="_blank" rel="noopener" style="text-align:center;text-decoration:none;line-height:48px">Cancel or change plan</a>
      <button type="button" class="btn ghost sub-secondary" id="btnCancelChange">Open portal</button>
    </div>
    <p class="sub-fine">Use your code provider / support to manage access</p>
  </div>
</div>

<script>
(function(){
  var HOME='https://mgrafvonhansberg-web.github.io/Shortcut-Plus/';
  var ICON192=HOME+'icons/icon-192.png';
  var ICON512=HOME+'icons/icon-512.png';

  function pageBase(){
    try{
      if(location.protocol==='http:'||location.protocol==='https:'){
        var p=location.pathname||'/';
        if(/\.html?$/i.test(p)) p=p.replace(/[^/]+$/,'');
        if(p.slice(-1)!=='/') p+='/';
        return location.origin+p;
      }
    }catch(e){}
    return HOME;
  }

  /* Manifest with embedded icons (no external files needed for install check) */
  try{
    var base=pageBase();
    var man={
      name:'Shortcut Plus',
      short_name:'Shortcut',
      description:'Everyday tools in one place',
      start_url: base,
      scope: base,
      id: base,
      display:'standalone',
      display_override:['standalone','minimal-ui'],
      orientation:'any',
      background_color:'#F2F2F7',
      theme_color:'#0071E3',
      lang:'de',
      icons:[
        {src:ICON192, sizes:'192x192', type:'image/png', purpose:'any'},
        {src:ICON512, sizes:'512x512', type:'image/png', purpose:'any'},
        {src:ICON192, sizes:'192x192', type:'image/png', purpose:'maskable'},
        {src:ICON512, sizes:'512x512', type:'image/png', purpose:'maskable'}
      ]
    };
    var l=document.getElementById('appManifest');
    if(l){
      var blob=new Blob([JSON.stringify(man)],{type:'application/manifest+json'});
      l.setAttribute('href', URL.createObjectURL(blob));
    }
  }catch(e){}

  /* Service worker ASAP (same-origin blob) — required for Chrome install */
  function registerSW(){
    if(!('serviceWorker' in navigator)) return Promise.resolve(null);
    if(!(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')) return Promise.resolve(null);
    var swCode="var C='sp3';self.addEventListener('install',function(e){self.skipWaiting()});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request)}))});";
    var url=URL.createObjectURL(new Blob([swCode],{type:'text/javascript'}));
    return navigator.serviceWorker.register(url,{scope:'./'}).then(function(reg){
      return navigator.serviceWorker.ready;
    }).catch(function(){ return null; });
  }

  registerSW();

  try{
    var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
    if(standalone){
      var here=location.href.split('#')[0].split('?')[0];
      var homeNoSlash=HOME.replace(/\/$/,'');
      if(here.indexOf(homeNoSlash)!==0 && (location.hostname||'').indexOf('github.io')>=0){
        location.replace(HOME+(location.search||'')+(location.hash||''));
      }
    }
  }catch(e){}
})();
</script>


<!-- PWA install overlay (Android) -->
<div id="pwaInstallOverlay" hidden style="position:fixed;inset:0;z-index:99999;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45);padding:16px;padding-bottom:calc(16px + env(safe-area-inset-bottom));box-sizing:border-box">
  <div style="width:100%;max-width:400px;background:#fff;color:#1D1D1F;border-radius:20px;padding:20px 18px 18px;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:system-ui,-apple-system,sans-serif">
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:14px">
      <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(145deg,#64B5FF,#0A84FF);color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px;flex-shrink:0">S</div>
      <div>
        <div style="font-weight:800;font-size:17px">Shortcut Plus installieren</div>
        <div style="font-size:13px;color:#6E6E73;margin-top:2px">Als App auf dem Startbildschirm</div>
      </div>
    </div>
    <button type="button" id="pwaInstallNow" style="width:100%;height:48px;border:0;border-radius:12px;background:#0A84FF;color:#fff;font-size:16px;font-weight:700;cursor:pointer">Installieren</button>
    <button type="button" id="pwaInstallLater" style="width:100%;height:44px;border:0;border-radius:12px;background:transparent;color:#6E6E73;font-size:14px;font-weight:600;cursor:pointer;margin-top:6px">Später</button>
    <p id="pwaInstallHint" style="display:none;margin:10px 0 0;font-size:13px;line-height:1.45;color:#6E6E73;text-align:center">Chrome-Menü <b>⋮</b> → <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b></p>
  </div>
</div>
<script>
(function(){
  /* Real service worker file (required for reliable install) */
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){
    navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(function(){});
  }

  var deferred=null;
  var overlay=document.getElementById('pwaInstallOverlay');
  var hint=document.getElementById('pwaInstallHint');
  var wantInstall=false;
  try{ wantInstall=new URLSearchParams(location.search).get('install')==='1'; }catch(e){}

  function showOverlay(){
    if(!overlay) return;
    overlay.hidden=false;
    overlay.style.display='flex';
  }
  function hideOverlay(){
    if(!overlay) return;
    overlay.hidden=true;
    overlay.style.display='none';
  }

  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();
    deferred=e;
    try{ if(typeof showInstallCard==='function') showInstallCard(); }catch(err){}
    if(wantInstall) showOverlay();
  });
  window.addEventListener('appinstalled',function(){
    deferred=null;
    hideOverlay();
    try{ if(typeof hideInstall==='function') hideInstall(); }catch(err){}
  });

  if(wantInstall){
    try{ if(history.replaceState) history.replaceState(null,'',location.pathname+(location.hash||'')); }catch(e){}
    /* Always show overlay so user can TAP (Chrome needs user gesture) */
    setTimeout(showOverlay, 300);
    setTimeout(function(){
      if(!deferred && hint) hint.style.display='block';
    }, 2500);
  }

  var btn=document.getElementById('pwaInstallNow');
  var later=document.getElementById('pwaInstallLater');
  if(btn) btn.addEventListener('click',function(){
    if(deferred){
      deferred.prompt();
      deferred.userChoice.finally(function(){ deferred=null; hideOverlay(); });
    }else{
      if(hint) hint.style.display='block';
      try{ if(typeof toast==='function') toast('Menü ⋮ → App installieren'); }catch(e){}
    }
  });
  if(later) later.addEventListener('click', hideOverlay);
})();
</script>

</body>
</html>
