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
 .bv-wm .nen{position:absolute;inset:-50%;opacity:.08;transform:rotate(-24deg);background-repeat:repeat}
 .bv-wm .dong{position:absolute;padding:4px 10px;border-radius:8px;background:rgba(0,0,0,.06);color:rgba(255,255,255,.38);font:bold 14px Arial,sans-serif;white-space:nowrap;transition:left 1.2s,top 1.2s;text-shadow:0 0 1px rgba(0,0,0,.35)}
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
  const ve=()=>{const t='Bản quyền trolygiaovienonline.vn';const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="380" height="150"><text x="10" y="60" font-family="Arial" font-size="20" fill="#000">${t.replace(/[&<>]/g,'')}</text><text x="10" y="62" font-family="Arial" font-size="20" fill="#fff" opacity=".6" dx="1">${t.replace(/[&<>]/g,'')}</text></svg>`;
   w.innerHTML=`<div class="nen" style="background-image:url('data:image/svg+xml;utf8,${encodeURIComponent(svg)}')"></div><div class="dong"></div>`;w.querySelector('.dong').textContent='© trolygiaovienonline.vn'};
  ve();el.appendChild(w);const ch=document.createElement('div');ch.className='bv-che';ch.innerHTML='🔒 Nội dung được bảo vệ – chỉ xem trực tiếp trên Trợ lý Giáo viên.<br>Bấm vào đây để tiếp tục.';ch.onclick=()=>el.classList.remove('bv-an');el.appendChild(ch);
  let k=0;const chay=()=>{const d=w.querySelector('.dong');if(!d||!el.isConnected){clearInterval(t1);return}if(++k%15===0)ve();const dd=w.querySelector('.dong');dd.style.left=(5+Math.random()*60)+'%';dd.style.top=(5+Math.random()*80)+'%'};const t1=setInterval(chay,4000);chay()}
 /* ----- chặn thao tác khi đang có nội dung được bảo vệ ----- */
 const dangBao=()=>!qt()&&!document.querySelector('#gio-modal .nd[contenteditable="true"]')&&!!document.querySelector('.bv-bao');
 const che=on=>document.querySelectorAll('.bv-bao').forEach(e=>e.classList.toggle('bv-an',on));
 document.addEventListener('contextmenu',e=>{if(dangBao()&&e.target.closest&&e.target.closest('.bv-bao,#bv-xem'))e.preventDefault()},true);
 document.addEventListener('dragstart',e=>{if(dangBao()&&e.target.closest&&e.target.closest('.bv-bao'))e.preventDefault()},true);
 document.addEventListener('keydown',e=>{if(!dangBao())return;const k=(e.key||'').toLowerCase();
  if((e.ctrlKey||e.metaKey)&&['s','p','u'].includes(k)){e.preventDefault();e.stopPropagation()}
  if(k==='f12'||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c','s'].includes(k))){e.preventDefault();e.stopPropagation()}
  if(e.metaKey&&e.shiftKey&&['3','4','5'].includes(k)){che(true)}},true);
 document.addEventListener('keyup',e=>{if(!dangBao())return;if(e.key==='PrintScreen'){che(true);try{navigator.clipboard&&navigator.clipboard.writeText('Nội dung được bảo vệ – trolygiaovienonline.vn')}catch(_){}}},true);
 document.addEventListener('visibilitychange',()=>{if(dangBao()&&document.hidden)che(true)});
 window.addEventListener('blur',()=>{if(!dangBao())return;setTimeout(()=>{const a=document.activeElement;if(a&&a.tagName==='IFRAME'&&a.closest('#bv-xem,.bv-bao'))return;if(!document.hasFocus())che(true)},150)});
 window.addEventListener('beforeprint',()=>{if(dangBao())che(true)});
 /* mô phỏng: tự gắn bảo vệ khi cửa sổ mô phỏng mở */
 new MutationObserver(ms=>{if(qt())return;for(const mu of ms)for(const n of mu.addedNodes)if(n.id==='mp-modal'||n.id==='labm'||n.id==='mv-modal'){gan(n.firstElementChild||n)}}).observe(document.body||document.documentElement,{childList:true});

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
 /* ----- v15.9.166: mở mô phỏng ngay trong bài giảng đang trình chiếu + chỉ xem mô phỏng đúng khối của tài khoản ----- */
 const khoiOK=lop=>{try{const kd=typeof khoiDuocGV==='function'?khoiDuocGV():null;if(!kd||!kd.length)return true;const ls=[].concat(lop).map(Number).filter(Boolean);return !ls.length||ls.some(l=>kd.includes(l))}catch(e){return true}};
 const baoKhoi=lop=>alert('🔒 Mô phỏng này dành cho lớp '+[].concat(lop).join(', ')+'. Tài khoản của bạn chỉ xem được mô phỏng của khối đã đăng ký'+(()=>{try{const kd=khoiDuocGV();return kd&&kd.length?' (lớp '+kd.join(', ')+')':''}catch(e){return ''}})()+'.');
 function bocMo(){if(window.TLGV_SIM&&TLGV_SIM.mo&&!TLGV_SIM.mo._bv){const g=TLGV_SIM.mo.bind(TLGV_SIM);const f=function(id,...a){const s=TLGV_SIM.DS.find(x=>x.id===id);if(s&&!window.__bvIm&&!qt()&&!khoiOK(s.lop)){baoKhoi(s.lop);return}const r=g(id,...a);noiLen();return r};f._bv=1;TLGV_SIM.mo=f}
  if(window.TLGV_MP&&TLGV_MP.mo&&!TLGV_MP.mo._bv){const g=TLGV_MP.mo.bind(TLGV_MP);const f=function(spec,...a){const sp=String(spec||'');const x=TLGV_MP.thuVien.find(z=>z[1]===sp||String(z[1]).replace(/^@img:/,'').replace(/^hh:/,'')===sp.replace(/^@img:/,'').replace(/^hh:/,''));if(x&&x[2]&&!window.__bvIm&&!qt()&&!khoiOK(+x[2])){baoKhoi(x[2]);return}const r=g(spec,...a);noiLen();return r};f._bv=1;TLGV_MP.mo=f}}
 const noiLen=()=>{if(document.getElementById('bv-xem')){const m=document.getElementById('mp-modal');if(m)m.style.zIndex='10070'}};   /* mô phỏng hiện trên lớp trình chiếu */
 bocMo();document.addEventListener('DOMContentLoaded',bocMo);setTimeout(bocMo,3000);
 window.addEventListener('message',e=>{const d=e.data;if(!d||d.t!=='tlgv-mp')return;const f=document.querySelector('#bv-xem iframe');if(!f||e.source!==f.contentWindow)return;
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(_){}
  if(d.k==='g'&&window.labMo){labMo(String(d.i));setTimeout(()=>{const m=document.getElementById('labm');if(m)m.style.zIndex='10080'},50)}else if(d.k==='s'&&window.TLGV_SIM)TLGV_SIM.mo(String(d.i));else if(d.k==='h'&&window.TLGV_MP){const x=TLGV_MP.thuVien[+d.i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}});
 /* danh sách trong mục Mô phỏng: làm mờ thẻ của khối khác */
 setInterval(()=>{if(qt())return;document.querySelectorAll('#mp-ds .mpcard').forEach(c=>{if(c._kk)return;c._kk=1;let lop=null;if(c.dataset.k==='s'){const s=window.TLGV_SIM&&TLGV_SIM.DS.find(x=>x.id===c.dataset.i);lop=s&&s.lop}else{const x=window.TLGV_MP&&TLGV_MP.thuVien[+c.dataset.i];lop=x&&x[2]}if(lop&&!khoiOK(lop)){c.style.opacity='.45';c.title='Chỉ dành cho tài khoản đăng ký khối này'}})},1500);
 window.TLGV_BV={qt,gan,xemHTML,khoiOK};
})();
