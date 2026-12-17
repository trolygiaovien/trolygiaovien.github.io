/* v15.9.216: NÚT − / + LỚN ở hai đầu mọi thanh trượt (bấm 1 lần = 1 bước; giữ chuột = chạy liên tục) */
(function(){if(window._tgOK)return;window._tgOK=1;
 var css=document.createElement('style');css.textContent='.tg-w{display:inline-flex;align-items:center;gap:5px;max-width:100%;min-width:0;flex:1 1 auto;vertical-align:middle}.tg-w input[type=range]{flex:1 1 auto;width:auto!important;min-width:40px}.sim-tt{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))!important}.tg-b{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:2px solid #0f766e;background:#ecfdf5;color:#0f766e;font:700 22px/1 Arial,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;user-select:none;-webkit-user-select:none;touch-action:manipulation}.tg-b:hover{background:#0f766e;color:#fff}.tg-b:active{transform:scale(.92)}@media print{.tg-b{display:none}}';
 (document.head||document.documentElement).appendChild(css);
 function buoc(r,d){var v=parseFloat(r.value),st=r.step==='any'?((parseFloat(r.max)-parseFloat(r.min))/100||1):(parseFloat(r.step)||1),mn=r.min!==''?parseFloat(r.min):0,mx=r.max!==''?parseFloat(r.max):100;
  var n=Math.min(mx,Math.max(mn,v+d*st));var dp=(String(st).split('.')[1]||'').length;n=+n.toFixed(dp);if(n===v)return;r.value=n;if(parseFloat(r.value)===v)return;
  r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}))}
 function nut(r,d){var b=document.createElement('button');b.type='button';b.className='tg-b';b.textContent=d<0?'−':'+';b.title=d<0?'Giảm':'Tăng';b.setAttribute('aria-label',b.title);
  var t1,t2;function dung(){clearTimeout(t1);clearInterval(t2)}
  b.addEventListener('pointerdown',function(e){e.preventDefault();buoc(r,d);t1=setTimeout(function(){t2=setInterval(function(){buoc(r,d)},90)},420)});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){b.addEventListener(ev,dung)});
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();buoc(r,d)}});return b}
 function gan(r){if(r._tg||r.closest('.tg-w')||r.offsetParent===null&&!r.isConnected)return;r._tg=1;var w=document.createElement('span');w.className='tg-w';
  var cs=getComputedStyle(r);if(cs.width&&r.style.width)w.style.width=r.style.width;r.parentNode.insertBefore(w,r);w.appendChild(nut(r,-1));w.appendChild(r);w.appendChild(nut(r,1))}
 function quet(root){(root||document).querySelectorAll('input[type=range]').forEach(gan)}
 var hen=0;new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)if(ms[i].addedNodes.length){clearTimeout(hen);hen=setTimeout(quet,120);break}}).observe(document.documentElement,{childList:true,subtree:true});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){quet()});else quet();
})();
