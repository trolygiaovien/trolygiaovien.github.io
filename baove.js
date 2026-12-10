/* v15.9.151 – BẢO VỆ NỘI DUNG: mô phỏng, slide bài giảng, giáo án điện tử chỉ XEM TRỰC TIẾP trong ứng dụng (không tải về,
   không in); khi đang xem: dấu bản quyền động mang tên + SĐT tài khoản + thời gian (truy vết khi bị quay/chụp lại),
   che nội dung khi rời cửa sổ / mở công cụ chụp màn hình, chặn chuột phải, kéo thả, Ctrl+S/P/U, PrintScreen.
   Tài khoản quản trị không bị áp dụng.
   LƯU Ý KĨ THUẬT: trình duyệt không thể chặn tuyệt đối phần mềm quay màn hình chạy ngầm hay điện thoại quay lại màn hình;
   dấu bản quyền động là lớp răn đe – truy vết chính. */
(function(){
 if(window.TLGV_BV)return;
 const $=s=>document.querySelector(s);
 const qt=()=>{try{return typeof laAdmin==='function'&&!!laAdmin()}catch(e){return false}};
 const nguoi=()=>{try{const n=(typeof AU!=='undefined'&&AU&&AU.nd)||{};return [n.ten||'',n.sdt?String(n.sdt).replace(/^(\d{4})(\d{3})(\d+)$/,'$1.$2.$3'):''].filter(Boolean).join(' · ')||'Khách chưa đăng nhập'}catch(e){return 'Trợ lý Giáo viên'}};
 const gio=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`};
 const css=`.bv-wm{position:absolute;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden}
 .bv-wm .nen{position:absolute;inset:-50%;opacity:.13;transform:rotate(-24deg);background-repeat:repeat}
 .bv-wm .dong{position:absolute;padding:4px 10px;border-radius:8px;background:rgba(0,0,0,.18);color:rgba(255,255,255,.75);font:bold 15px Arial,sans-serif;white-space:nowrap;transition:left 1.2s,top 1.2s;text-shadow:0 0 2px #000}
 .bv-che{position:absolute;inset:0;z-index:2147483001;background:#0d1b2a;color:#fff;display:none;align-items:center;justify-content:center;text-align:center;font:16px Arial,sans-serif;padding:20px}
 .bv-bao.bv-an .bv-che{display:flex}
 .bv-bao{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
 #bv-xem{position:fixed;inset:0;z-index:10050;background:#000;display:flex;flex-direction:column}
 #bv-xem .thanh{display:flex;align-items:center;gap:8px;padding:6px 10px;background:#102a43;color:#fff;font:14px Arial,sans-serif}
 #bv-xem .thanh b{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bv-xem .thanh button{border:0;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold}
 #bv-xem .than{position:relative;flex:1}#bv-xem iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
 @media print{.bv-bao,#bv-xem,#mp-modal{display:none!important}body.bv-dangxem>*{visibility:hidden!important}}`;
 const st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);

 /* ----- dấu bản quyền động ----- */
 function gan(el){if(!el||el.querySelector(':scope>.bv-wm'))return;if(getComputedStyle(el).position==='static')el.style.position='relative';
  el.classList.add('bv-bao');const w=document.createElement('div');w.className='bv-wm';
  const ve=()=>{const t=nguoi()+' · '+gio()+' · trolygiaovienonline.vn';const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="520" height="150"><text x="10" y="60" font-family="Arial" font-size="20" fill="#000">${t.replace(/[&<>]/g,'')}</text><text x="10" y="62" font-family="Arial" font-size="20" fill="#fff" opacity=".6" dx="1">${t.replace(/[&<>]/g,'')}</text></svg>`;
   w.innerHTML=`<div class="nen" style="background-image:url('data:image/svg+xml;utf8,${encodeURIComponent(svg)}')"></div><div class="dong"></div>`;w.querySelector('.dong').textContent='© '+t};
  ve();el.appendChild(w);const ch=document.createElement('div');ch.className='bv-che';ch.innerHTML='🔒 Nội dung được bảo vệ – chỉ xem trực tiếp trên Trợ lý Giáo viên.<br>Bấm vào đây để tiếp tục.';ch.onclick=()=>el.classList.remove('bv-an');el.appendChild(ch);
  let k=0;const chay=()=>{const d=w.querySelector('.dong');if(!d||!el.isConnected){clearInterval(t1);return}if(++k%15===0)ve();const dd=w.querySelector('.dong');dd.style.left=(5+Math.random()*60)+'%';dd.style.top=(5+Math.random()*80)+'%'};const t1=setInterval(chay,4000);chay()}
 /* ----- chặn thao tác khi đang có nội dung được bảo vệ ----- */
 const dangBao=()=>!qt()&&!!document.querySelector('.bv-bao');
 const che=on=>document.querySelectorAll('.bv-bao').forEach(e=>e.classList.toggle('bv-an',on));
 document.addEventListener('contextmenu',e=>{if(dangBao()&&e.target.closest&&e.target.closest('.bv-bao,#bv-xem'))e.preventDefault()},true);
 document.addEventListener('dragstart',e=>{if(dangBao()&&e.target.closest&&e.target.closest('.bv-bao'))e.preventDefault()},true);
 document.addEventListener('keydown',e=>{if(!dangBao())return;const k=(e.key||'').toLowerCase();
  if((e.ctrlKey||e.metaKey)&&['s','p','u'].includes(k)){e.preventDefault();e.stopPropagation()}
  if(k==='f12'||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c','s'].includes(k))){e.preventDefault();e.stopPropagation()}
  if(e.metaKey&&e.shiftKey&&['3','4','5'].includes(k)){che(true)}},true);
 document.addEventListener('keyup',e=>{if(!dangBao())return;if(e.key==='PrintScreen'){che(true);try{navigator.clipboard&&navigator.clipboard.writeText('Nội dung được bảo vệ – trolygiaovienonline.vn')}catch(_){}}},true);
 document.addEventListener('visibilitychange',()=>{if(dangBao()&&document.hidden)che(true)});
 window.addEventListener('blur',()=>{if(!dangBao())return;setTimeout(()=>{const a=document.activeElement;if(a&&a.tagName==='IFRAME'&&a.closest('#bv-xem'))return;if(!document.hasFocus())che(true)},150)});
 window.addEventListener('beforeprint',()=>{if(dangBao())che(true)});
 /* mô phỏng: tự gắn bảo vệ khi cửa sổ mô phỏng mở */
 new MutationObserver(ms=>{if(qt())return;for(const mu of ms)for(const n of mu.addedNodes)if(n.id==='mp-modal'){gan(n.firstElementChild||n)}}).observe(document.body||document.documentElement,{childList:true});

 /* ----- trình chiếu trong ứng dụng ----- */
 function xemHTML(doc,tieuDe){const cu=$('#bv-xem');if(cu)cu.remove();
  const g=`<style>@media print{body{display:none!important}}</style><script>document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==='s'||k==='p'||k==='u'))e.preventDefault();if(k==='escape')parent.postMessage('bv-dong','*')});<\/script>`;
  doc=String(doc).replace(/<\/body>/i,g+'</body>');
  const o=document.createElement('div');o.id='bv-xem';
  o.innerHTML=`<div class="thanh"><b></b><button type="button" data-bv="tc">⛶ Toàn màn hình</button><button type="button" data-bv="dong" style="background:#ef5350;color:#fff">✕ Đóng</button></div><div class="than"><iframe sandbox="allow-scripts" allow="fullscreen;autoplay" referrerpolicy="no-referrer"></iframe></div>`;
  o.querySelector('b').textContent=tieuDe||'Trình chiếu';document.body.appendChild(o);document.body.classList.add('bv-dangxem');
  const f=o.querySelector('iframe');f.srcdoc=doc;if(!qt())gan(o.querySelector('.than'));
  const dong=()=>{try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}o.remove();document.body.classList.remove('bv-dangxem')};
  o.addEventListener('click',e=>{const b=e.target.closest('[data-bv]');if(!b)return;if(b.dataset.bv==='dong')dong();else{try{document.fullscreenElement?document.exitFullscreen():o.requestFullscreen()}catch(_){}setTimeout(()=>f.focus(),300)}});
  window.addEventListener('message',function h(e){if(e.data==='bv-dong'&&e.source===f.contentWindow){window.removeEventListener('message',h);dong()}});
  setTimeout(()=>f.focus(),400);return o}
 window.TLGV_BV={qt,gan,xemHTML};
})();
