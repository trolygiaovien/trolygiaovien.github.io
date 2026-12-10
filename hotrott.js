/* hotrott.js – v15.9.146 HỖ TRỢ TRỰC TUYẾN & GÓP Ý (góc phải dưới màn hình)
   • Người dùng: nhắn tin / dán ảnh → máy chủ kho (Cloudflare Worker) → Telegram của quản trị; quản trị trả lời (Telegram hoặc ngay trên web) → hiện lại ở đây.
     Đã đăng nhập: hội thoại gắn theo TÀI KHOẢN (mọi thiết bị), có lời chào đầu tiên theo vai trò, nhận cả tin quản trị gửi TẤT CẢ.
   • Quản trị (laAdmin): Hộp thư · Đang online (tên, SĐT) · Tài khoản (nhắn riêng từng tài khoản) · Gửi tất cả · Báo cáo sử dụng. */
(function(){
 'use strict';
 const CFG=window.TLGV_CFG||{};const URL_=(CFG.KHO_URL||'').replace(/\/+$/,'');if(!URL_||window.__htTT)return;window.__htTT=1;
 const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 let cid=LS.g('tlgv_ht_cid');if(!/^[a-z0-9]{16,40}$/.test(cid||'')){const a=new Uint8Array(12);crypto.getRandomValues(a);cid=[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,24);if(cid.length<16)cid+='x'.repeat(16-cid.length);LS.s('tlgv_ht_cid',cid)}
 const tok=()=>{try{return (typeof AU!=='undefined'&&AU&&AU.nd&&AU.nd.khoToken)||''}catch(e){return ''}};
 const daDN=()=>{try{return !!(typeof AU!=='undefined'&&AU&&AU.token)}catch(e){return false}};
 const laQT=()=>{try{return typeof laAdmin==='function'&&laAdmin()&&!!tok()}catch(e){return false}};
 const tenTK=()=>{try{return (AU.nd&&(AU.nd.ten||AU.nd.hoTen))||''}catch(e){return ''}};
 /* trạng thái người dùng */
 let khoa='',sau=0,ds=[],mo=false,anh='',dangGui=false,hen=null,daXem=0,coTin=false;
 /* trạng thái quản trị */
 const Q={tab:'hop',dich:null,ds:[],sau:0,hop:[],tatca:[],onl:[],tk:null,tim:''};
 const css=`#ht-nut{position:fixed;right:14px;bottom:14px;z-index:61;width:54px;height:54px;border-radius:50%;border:none;background:#1f6f5c;color:#fff;font-size:25px;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer;display:flex;align-items:center;justify-content:center}
#ht-nut:hover{filter:brightness(1.08)}#ht-nut .ht-so{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;border-radius:10px;background:#e53935;color:#fff;font-size:12px;font-weight:700;line-height:20px;padding:0 5px;display:none}
#ht-nhan{position:fixed;right:12px;bottom:74px;z-index:61;background:#fff;color:#1f6f5c;border:1px solid #cfe3dc;border-radius:16px;padding:5px 11px;font-size:13px;font-weight:600;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer;white-space:nowrap}
#ht-khung{position:fixed;right:14px;bottom:78px;z-index:62;width:360px;max-width:calc(100vw - 20px);height:540px;max-height:calc(100vh - 100px);background:#fff;border-radius:14px;box-shadow:0 10px 34px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font-size:14px;color:#1d2b26}
#ht-khung.qt{width:460px;height:620px}#ht-khung.mo{display:flex}#ht-dau{background:#1f6f5c;color:#fff;padding:10px 12px;display:flex;align-items:center;gap:8px}#ht-dau b{flex:1;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ht-dau button{background:transparent;border:none;color:#fff;font-size:20px;cursor:pointer;line-height:1}
#ht-tab{display:none;gap:4px;padding:6px 8px;background:#eaf3ef;border-bottom:1px solid #d5e4dd;flex-wrap:wrap}#ht-khung.qt #ht-tab{display:flex}#ht-tab button{border:1px solid #c9dcd3;background:#fff;border-radius:14px;padding:4px 9px;font-size:12.5px;cursor:pointer;color:#1f6f5c;font-weight:600}#ht-tab button.on{background:#1f6f5c;color:#fff;border-color:#1f6f5c}#ht-tab i{font-style:normal;background:#e53935;color:#fff;border-radius:9px;padding:0 5px;margin-left:3px;font-size:11px}
#ht-lst{flex:1;overflow-y:auto;display:none;background:#fff}#ht-lst .r{padding:8px 12px;border-bottom:1px solid #eef2f0;cursor:pointer;display:flex;gap:8px;align-items:center}#ht-lst .r:hover{background:#f3f8f6}#ht-lst .r .t{flex:1;min-width:0}#ht-lst .r .t b{display:block;font-size:13.5px}#ht-lst .r .t span{display:block;font-size:12px;color:#5b6b65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ht-lst .r em{font-style:normal;background:#e53935;color:#fff;border-radius:10px;padding:1px 7px;font-size:12px}#ht-lst .ch{width:9px;height:9px;border-radius:50%;background:#2ecc71;flex:none}#ht-lst .tim{padding:8px 10px;position:sticky;top:0;background:#fff;border-bottom:1px solid #eef2f0}#ht-lst .tim input{width:100%;box-sizing:border-box;border:1px solid #cfd8d4;border-radius:8px;padding:7px 9px}#ht-lst .rong{padding:18px;text-align:center;color:#6b7a74;font-size:13px}
#ht-ds{flex:1;overflow-y:auto;padding:10px;background:#f4f7f6;display:flex;flex-direction:column;gap:6px}
.ht-t{max-width:82%;padding:7px 10px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word;line-height:1.38}.ht-t small{display:block;font-size:10.5px;opacity:.6;margin-top:3px}
.ht-u{align-self:flex-end;background:#d9f2e9;border-bottom-right-radius:4px}.ht-a{align-self:flex-start;background:#fff;border:1px solid #e2e8e5;border-bottom-left-radius:4px}.ht-a b{color:#1f6f5c;font-size:12px;display:block}.ht-a.tc{border-color:#f0c36d;background:#fffaf0}
.ht-t img{max-width:100%;max-height:220px;border-radius:8px;display:block;margin-top:4px;cursor:zoom-in}.ht-he{align-self:center;font-size:12px;color:#5b6b65;text-align:center;padding:4px 8px;background:#e9f0ed;border-radius:10px;max-width:92%}
#ht-tt{padding:6px 10px;border-top:1px solid #e3e9e6;display:flex;gap:6px;flex-wrap:wrap}#ht-tt input{flex:1 1 140px;min-width:0;border:1px solid #cfd8d4;border-radius:8px;padding:6px 8px;font-size:13px}
#ht-xem{padding:0 10px;display:none;align-items:center;gap:8px;font-size:12px;color:#5b6b65}#ht-xem img{max-height:60px;max-width:90px;border-radius:6px;border:1px solid #ddd}#ht-xem button{border:none;background:#eee;border-radius:12px;cursor:pointer;padding:2px 8px}
#ht-go{display:flex;gap:6px;padding:8px 10px;border-top:1px solid #e3e9e6;align-items:flex-end}#ht-go textarea{flex:1;resize:none;border:1px solid #cfd8d4;border-radius:10px;padding:8px;font:inherit;font-size:14px;max-height:120px;min-height:40px}
#ht-go button{border:none;border-radius:10px;cursor:pointer;height:40px;min-width:40px;font-size:18px}#ht-gui{background:#1f6f5c;color:#fff;padding:0 12px;font-size:14px!important;font-weight:600}#ht-gui:disabled{opacity:.5}#ht-kem{background:#eef3f1}
#ht-loi{color:#c0392b;font-size:12px;padding:0 10px}#ht-den{display:none;padding:6px 10px;font-size:12.5px;background:#fff8e6;border-top:1px solid #f1e2b8;color:#7a5a00}
#pwa-fab{right:78px!important}
@media (max-width:600px){#ht-nhan{display:none}#ht-khung,#ht-khung.qt{right:6px;left:6px;width:auto;bottom:74px;height:calc(100vh - 96px)}}
@media print{#ht-nut,#ht-nhan,#ht-khung{display:none!important}}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const E=(t,a,h)=>{const e=document.createElement(t);if(a)for(const k in a)e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e};
 const nut=E('button',{id:'ht-nut',type:'button',title:'Hỗ trợ trực tuyến & góp ý','aria-label':'Hỗ trợ trực tuyến và góp ý'});nut.innerHTML='💬<span class="ht-so"></span>';
 const nhan=E('div',{id:'ht-nhan'},'Hỗ trợ & góp ý');
 const k=E('div',{id:'ht-khung',role:'dialog','aria-label':'Hỗ trợ trực tuyến'});
 k.innerHTML=`<div id="ht-dau"><span style="font-size:20px">💬</span><b id="ht-tde">Hỗ trợ trực tuyến & góp ý</b><button type="button" id="ht-lui" title="Quay lại" style="display:none">‹</button><button type="button" id="ht-dong" title="Thu nhỏ">×</button></div>
<div id="ht-tab"><button type="button" data-t="hop">Hộp thư<i id="ht-nhop" hidden></i></button><button type="button" data-t="onl">Đang online <span id="ht-nonl">0</span></button><button type="button" data-t="tk">Tài khoản</button><button type="button" data-t="tc">📣 Gửi tất cả</button><button type="button" data-t="bc">📊 Báo cáo</button></div>
<div id="ht-lst"></div><div id="ht-ds"></div><div id="ht-den"></div><div id="ht-tt"><input id="ht-ten" maxlength="80" placeholder="Họ tên (thầy/cô, phụ huynh…)"><input id="ht-lh" maxlength="80" placeholder="SĐT/Zalo để liên hệ (không bắt buộc)"></div>
<div id="ht-xem"><img alt="ảnh"><span>Ảnh sẽ gửi kèm</span><button type="button" id="ht-boanh">Bỏ ảnh</button></div><div id="ht-loi"></div>
<div id="ht-go"><button type="button" id="ht-kem" title="Đính kèm ảnh">📎</button><textarea id="ht-nd" rows="1" maxlength="4000" placeholder="Nhập câu hỏi/góp ý… (Ctrl+V để dán ảnh chụp màn hình)"></textarea><button type="button" id="ht-gui">Gửi</button></div><input type="file" id="ht-file" accept="image/*" hidden>`;
 const vao=()=>{document.body.appendChild(nhan);document.body.appendChild(nut);document.body.appendChild(k);khoiTao()};
 const $=id=>document.getElementById(id);
 const gio=t=>{const d=new Date(t);return d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+' '+d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'})};
 const VT={giaovien:'Giáo viên',phuhuynh:'Phụ huynh',admin:'Quản trị'};
 const trangHT=()=>{try{const v=document.querySelector('section:not(.hide) h2,section:not(.hide) h1');return (v?v.textContent.trim().slice(0,60):'')}catch(e){return ''}};
 const anhURL=(c,id)=>URL_+'/ht/anh?cid='+encodeURIComponent(c)+'&id='+id+(tok()?'&t='+encodeURIComponent(tok()):'');
 /* ===== NGƯỜI DÙNG ===== */
 function doiKhoa(){const kk=daDN()&&tok()&&!laQT()?'tk':'an';const sd=kk==='tk'?(tok().split('.')[0]):'';const moi=kk+':'+sd.slice(0,24);if(moi!==khoa){khoa=moi;sau=0;ds=[];daXem=+(LS.g('tlgv_ht_xem_'+khoa)||0);coTin=kk==='tk'||LS.g('tlgv_ht_co')==='1'}}
 function veUser(){const L=$('ht-ds');L.innerHTML='';
  L.appendChild(E('div',{class:'ht-he'},'Thầy/cô, quý phụ huynh cần hỗ trợ hay có góp ý gì cứ nhắn ở đây. Có thể dán ảnh chụp màn hình (Ctrl+V) hoặc bấm 📎.'));
  ds.forEach(m=>{const d=E('div',{class:'ht-t '+(m.tu==='a'?'ht-a':'ht-u')+(m.tatca?' tc':'')});if(m.tu==='a')d.appendChild(E('b',null,m.tatca?'📣 Quản trị gửi tất cả':'Quản trị'));
   if(m.nd)d.appendChild(document.createTextNode(m.nd));
   if(m.co_anh){const im=E('img',{alt:'ảnh',loading:'lazy',src:anhURL(m.tatca?'*ALL':(khoa.startsWith('tk')?(Q.cidTK||''):cid),m.id)});im.onclick=()=>window.open(im.src,'_blank','noopener');d.appendChild(im)}
   d.appendChild(E('small',null,gio(m.luc)+(m.tu==='u'&&m.cho?' · đang gửi…':'')));L.appendChild(d)});
  L.scrollTop=L.scrollHeight}
 function dem(){if(laQT()){const n=Q.hop.reduce((a,x)=>a+(+x.chua||0),0);const b=nut.querySelector('.ht-so');b.textContent=n>9?'9+':n;b.style.display=n&&!mo?'block':'none';const h=$('ht-nhop');if(h){h.hidden=!n;h.textContent=n}return}
  const n=ds.filter(m=>m.tu==='a'&&m.id>daXem).length;const b=nut.querySelector('.ht-so');b.textContent=n>9?'9+':n;b.style.display=n&&!mo?'block':'none'}
 async function nhanTin(){doiKhoa();try{const h={};const t=tok();if(t&&!laQT())h['x-tlgv-token']=t;
  const r=await fetch(URL_+'/ht/nhan?cid='+cid+'&sau='+sau+(t&&!laQT()?'&ten='+encodeURIComponent(tenTK())+'&tr='+encodeURIComponent(trangHT()):''),{cache:'no-store',headers:h});const j=await r.json();
  if(j&&j.ok){if(j.cid)Q.cidTK=j.cid;if(j.ds&&j.ds.length){j.ds.forEach(m=>{if(!ds.some(x=>x.id===m.id))ds.push(m)});ds=ds.filter(m=>!m.cho).sort((a,b)=>a.id-b.id);sau=Math.max(sau,...j.ds.map(m=>m.id));coTin=true;LS.s('tlgv_ht_co','1');if(mo){daXem=sau;LS.s('tlgv_ht_xem_'+khoa,String(daXem));veUser()}}dem()}}catch(e){}}
 /* ===== QUẢN TRỊ ===== */
 async function qtGoi(p,b){const r=await fetch(URL_+p,{method:'POST',headers:{'content-type':'application/json','x-tlgv-token':tok()},body:JSON.stringify(b||{})});return r.json()}
 async function qtHop(){try{const j=await qtGoi('/ht/qt/ds');if(j.ok){Q.hop=j.ds||[];Q.tatca=j.tatca||[]}const o=await qtGoi('/ht/qt/online');if(o.ok){Q.onl=o.ds||[];$('ht-nonl').textContent=Q.onl.length}}catch(e){}dem();if(mo&&!Q.dich)veQT()}
 function hang(L,ten,phu,chua,cham,fn){const r=E('div',{class:'r'});if(cham)r.appendChild(E('span',{class:'ch'}));const t=E('div',{class:'t'});t.appendChild(E('b',null,ten));t.appendChild(E('span',null,phu));r.appendChild(t);if(chua)r.appendChild(E('em',null,String(chua)));r.onclick=fn;L.appendChild(r)}
 function veQT(){const L=$('ht-lst');L.innerHTML='';$('ht-tde').textContent='Hỗ trợ trực tuyến – Quản trị';$('ht-lui').style.display='none';
  [...$('ht-tab').children].forEach(b=>b.classList.toggle('on',b.dataset.t===Q.tab));
  const hienSoan=Q.tab==='tc';L.style.display=hienSoan?'none':'block';$('ht-ds').style.display=hienSoan?'flex':'none';$('ht-go').style.display=hienSoan?'flex':'none';$('ht-den').style.display=hienSoan?'block':'none';
  if(Q.tab==='hop'){if(!Q.hop.length)L.appendChild(E('div',{class:'rong'},'Chưa có tin nhắn nào.'));
   Q.hop.forEach(c=>{const onl=Q.onl.some(o=>'tk_'+o.sdt===c.cid);hang(L,(c.ten||'(chưa ghi tên)')+(c.sdt?' · '+c.sdt:'')+(c.vt?' · '+(VT[c.vt]||c.vt):''),(c.cuoi_tu==='a'?'Bạn: ':'')+String(c.cuoi_nd||'(ảnh)').replace(/\s+/g,' ').slice(0,90)+' · '+gio(c.cuoi),+c.chua,onl,()=>moDich({cid:c.cid,ten:c.ten,sdt:c.sdt}))})}
  else if(Q.tab==='onl'){if(!Q.onl.length)L.appendChild(E('div',{class:'rong'},'Hiện chưa có tài khoản nào online.'));
   Q.onl.forEach(o=>hang(L,(o.ten||'(chưa có tên)')+' · '+o.sdt,(VT[o.vt]||o.vt||'')+(o.trang?' · đang ở: '+o.trang:'')+' · '+gio(o.luc),0,true,()=>moDich({cid:'tk_'+o.sdt,ten:o.ten,sdt:o.sdt})))}
  else if(Q.tab==='tk'){const tb=E('div',{class:'tim'});const ip=E('input',{placeholder:'Tìm tên, SĐT, trường… (hoặc gõ SĐT bất kỳ rồi Enter)'});ip.value=Q.tim;tb.appendChild(ip);L.appendChild(tb);const ve2=E('div');L.appendChild(ve2);
   const loc=()=>{ve2.innerHTML='';const q=ip.value.trim().toLowerCase();Q.tim=ip.value;const a=(Q.tk||[]).filter(x=>!q||(x.sdt+' '+x.ten+' '+(x.truong||'')).toLowerCase().includes(q)).slice(0,200);
    if(Q.tk===null)ve2.appendChild(E('div',{class:'rong'},'Đang tải danh sách tài khoản…'));else if(!a.length)ve2.appendChild(E('div',{class:'rong'},/^0\d{8,10}$/.test(q)?'Nhấn Enter để nhắn tới SĐT '+q:'Không tìm thấy.'));
    a.forEach(x=>hang(ve2,(x.ten||'(chưa có tên)')+' · '+x.sdt,(VT[x.vaiTro]||x.vaiTro||'')+(x.truong?' · '+x.truong:''),0,Q.onl.some(o=>o.sdt===x.sdt),()=>moDich({cid:'tk_'+x.sdt,ten:x.ten,sdt:x.sdt,vt:x.vaiTro})))};
   ip.oninput=loc;ip.onkeydown=e=>{const v=ip.value.replace(/\D/g,'');if(e.key==='Enter'&&/^0\d{8,10}$/.test(v))moDich({cid:'tk_'+v,sdt:v,ten:''})};loc();setTimeout(()=>ip.focus(),30);
   if(Q.tk===null&&typeof goi==='function'){Q.tk=undefined;goi('dsTaiKhoan').then(j=>{Q.tk=(j&&j.ds)||[];if(Q.tab==='tk'&&!Q.dich)loc()}).catch(()=>{Q.tk=[];loc()})}}
  else if(Q.tab==='tc'){const D=$('ht-ds');D.innerHTML='';D.appendChild(E('div',{class:'ht-he'},'📣 Tin gửi TẤT CẢ tài khoản – hiện trong khung Hỗ trợ của mọi giáo viên, phụ huynh (kể cả người đăng nhập sau).'));
   Q.tatca.slice().reverse().forEach(m=>{const d=E('div',{class:'ht-t ht-u'});d.appendChild(document.createTextNode(m.nd||'(ảnh)'));d.appendChild(E('small',null,gio(m.luc)));D.appendChild(d)});D.scrollTop=D.scrollHeight;$('ht-den').textContent='Người nhận: TẤT CẢ tài khoản';$('ht-nd').placeholder='Nội dung gửi tất cả tài khoản…'}
 }
 async function moDich(d){Q.dich=d;Q.ds=[];Q.sau=0;$('ht-lst').style.display='none';$('ht-ds').style.display='flex';$('ht-go').style.display='flex';$('ht-den').style.display='block';$('ht-lui').style.display='';
  $('ht-tde').textContent=(d.ten||'(chưa có tên)')+(d.sdt?' · '+d.sdt:'');$('ht-den').textContent='Đang nhắn riêng: '+(d.ten||'')+(d.sdt?' · SĐT '+d.sdt:' (khách chưa đăng nhập)')+(Q.onl.some(o=>d.sdt&&o.sdt===d.sdt)?' · 🟢 đang online':'');$('ht-nd').placeholder='Trả lời '+(d.ten||'người dùng')+'…';await qtXem()}
 async function qtXem(){if(!Q.dich)return;try{const j=await qtGoi('/ht/qt/xem',{cid:Q.dich.cid,sau:Q.sau});if(j.ok&&j.ds.length){j.ds.forEach(m=>{if(!Q.ds.some(x=>x.id===m.id))Q.ds.push(m)});Q.sau=Math.max(Q.sau,...j.ds.map(m=>m.id))}
  const D=$('ht-ds');D.innerHTML='';if(!Q.ds.length)D.appendChild(E('div',{class:'ht-he'},'Chưa có tin nhắn. Gõ nội dung bên dưới để nhắn riêng tài khoản này.'));
  Q.ds.forEach(m=>{const d=E('div',{class:'ht-t '+(m.tu==='a'?'ht-u':'ht-a')});if(m.tu==='u')d.appendChild(E('b',null,Q.dich.ten||'Người dùng'));if(m.nd)d.appendChild(document.createTextNode(m.nd));
   if(m.co_anh){const im=E('img',{alt:'ảnh',loading:'lazy',src:anhURL(Q.dich.cid,m.id)});im.onclick=()=>window.open(im.src,'_blank','noopener');d.appendChild(im)}d.appendChild(E('small',null,gio(m.luc)));D.appendChild(d)});D.scrollTop=D.scrollHeight;
  const c=Q.hop.find(x=>x.cid===Q.dich.cid);if(c)c.chua=0;dem()}catch(e){}}
 /* ===== CHUNG ===== */
 function lich(){clearTimeout(hen);if(document.hidden)return;let ms;
  if(laQT())ms=mo?8000:60000;else ms=mo?7000:(daDN()&&tok()?60000:(coTin?45000:0));
  if(ms)hen=setTimeout(async()=>{if(laQT()){await qtHop();if(mo&&Q.dich)await qtXem()}else await nhanTin();lich()},ms)}
 function moKhung(b){mo=b;k.classList.toggle('mo',b);k.classList.toggle('qt',laQT());nhan.style.display=b?'none':'';
  if(b){if(laQT()){$('ht-tt').style.display='none';$('ht-nhan').textContent='Hỗ trợ (quản trị)';if(Q.dich)moDich(Q.dich);else veQT();qtHop()}
   else{$('ht-lst').style.display='none';$('ht-ds').style.display='flex';$('ht-go').style.display='flex';$('ht-den').style.display='none';$('ht-tde').textContent='Hỗ trợ trực tuyến & góp ý';$('ht-lui').style.display='none';
    $('ht-tt').style.display=daDN()?'none':'flex';doiKhoa();veUser();nhanTin().then(()=>{daXem=sau;LS.s('tlgv_ht_xem_'+khoa,String(daXem));veUser();dem()})}
   setTimeout(()=>{if($('ht-go').style.display!=='none')$('ht-nd').focus()},50)}
  dem();lich()}
 function datAnh(du){anh=du||'';const x=$('ht-xem');x.style.display=anh?'flex':'none';if(anh)x.querySelector('img').src=anh}
 function nen(file){return new Promise((ok,no)=>{if(!file||!/^image\//.test(file.type))return no(new Error('Chỉ nhận tệp ảnh.'));if(file.size>15e6)return no(new Error('Ảnh quá lớn (tối đa 15 MB).'));
  const fr=new FileReader();fr.onerror=()=>no(new Error('Không đọc được ảnh.'));fr.onload=()=>{const im=new Image();im.onerror=()=>no(new Error('Không đọc được ảnh.'));im.onload=()=>{
   let w=im.naturalWidth,h=im.naturalHeight,M=1600;const cv=document.createElement('canvas');let q=.85,du='';
   for(let lan=0;lan<7;lan++){const s=Math.min(1,M/Math.max(w,h));cv.width=Math.max(1,Math.round(w*s));cv.height=Math.max(1,Math.round(h*s));const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);
    du=cv.toDataURL('image/jpeg',q);if(du.length<=1000000)return ok(du);q=Math.max(.5,q-.1);M=Math.round(M*.82)}
   no(new Error('Ảnh quá lớn, hãy cắt nhỏ bớt.'))};im.src=fr.result};fr.readAsDataURL(file)})}
 async function chonAnh(f){$('ht-loi').textContent='';try{datAnh(await nen(f))}catch(e){$('ht-loi').textContent=e.message}}
 async function gui(){if(dangGui)return;const nd=$('ht-nd').value.trim();if(!nd&&!anh){$('ht-loi').textContent='Nhập nội dung hoặc dán ảnh.';return}
  if(laQT()){if(Q.tab==='tc'&&!Q.dich){if(!confirm('Gửi tin này tới TẤT CẢ tài khoản?'))return}else if(!Q.dich){$('ht-loi').textContent='Chọn người nhận trước.';return}
   dangGui=true;$('ht-gui').disabled=true;$('ht-loi').textContent='';
   try{const b=Q.dich?{cid:Q.dich.cid,ten:Q.dich.ten||'',vt:Q.dich.vt||'',nd,anh}:{tatca:true,nd,anh};const j=await qtGoi('/ht/qt/gui',b);
    if(!j.ok){$('ht-loi').textContent=j.nd||'Gửi chưa được.';return}$('ht-nd').value='';datAnh('');if(Q.dich)await qtXem();else{await qtHop();veQT()}}
   catch(e){$('ht-loi').textContent='Mất kết nối mạng — thử lại sau.'}finally{dangGui=false;$('ht-gui').disabled=false}return}
  const ten=$('ht-ten').value.trim(),lh=$('ht-lh').value.trim();if(ten)LS.s('tlgv_ht_ten',ten);if(lh)LS.s('tlgv_ht_lh',lh);
  dangGui=true;$('ht-gui').disabled=true;$('ht-loi').textContent='';const tam={id:1e15+Date.now(),tu:'u',nd,co_anh:0,luc:Date.now(),cho:1};ds.push(tam);veUser();
  const trang=trangHT()+' · '+location.pathname+location.hash;
  try{const h={'content-type':'application/json'};const t=tok();if(t)h['x-tlgv-token']=t;
   const r=await fetch(URL_+'/ht/gui',{method:'POST',headers:h,body:JSON.stringify({cid,nd,anh,ten:ten||tenTK()||LS.g('tlgv_ht_ten')||'',lh:lh||LS.g('tlgv_ht_lh')||'',trang})});const j=await r.json().catch(()=>({ok:false,nd:'Máy chủ không phản hồi.'}));
   ds=ds.filter(m=>m!==tam);if(!j.ok){$('ht-loi').textContent=j.nd||'Gửi chưa được, thử lại sau.';veUser();return}
   $('ht-nd').value='';datAnh('');coTin=true;LS.s('tlgv_ht_co','1');await nhanTin();veUser();
   if(!j.tg)$('ht-loi').textContent='Đã lưu tin nhắn. Quản trị sẽ xem và trả lời tại đây.'}
  catch(e){ds=ds.filter(m=>m!==tam);veUser();$('ht-loi').textContent='Mất kết nối mạng — thử lại sau.'}
  finally{dangGui=false;$('ht-gui').disabled=false;lich()}}
 function khoiTao(){$('ht-ten').value=LS.g('tlgv_ht_ten')||'';$('ht-lh').value=LS.g('tlgv_ht_lh')||'';
  nut.onclick=()=>moKhung(!mo);nhan.onclick=()=>moKhung(true);$('ht-dong').onclick=()=>moKhung(false);$('ht-gui').onclick=gui;$('ht-boanh').onclick=()=>datAnh('');
  $('ht-lui').onclick=()=>{Q.dich=null;$('ht-nd').placeholder='Nhập nội dung…';veQT()};
  [...$('ht-tab').children].forEach(b=>b.onclick=()=>{if(b.dataset.t==='bc'){if(typeof window.moBaoCao==='function')window.moBaoCao();return}Q.tab=b.dataset.t;Q.dich=null;veQT();if(Q.tab!=='tc')qtHop()});
  $('ht-kem').onclick=()=>$('ht-file').click();$('ht-file').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)chonAnh(f);e.target.value=''};
  const ta=$('ht-nd');ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();gui()}});
  ta.addEventListener('input',()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'});
  k.addEventListener('paste',e=>{const it=[...((e.clipboardData&&e.clipboardData.items)||[])].find(x=>x.kind==='file'&&/^image\//.test(x.type));if(it){e.preventDefault();chonAnh(it.getAsFile())}});
  k.addEventListener('dragover',e=>e.preventDefault());k.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f){e.preventDefault();chonAnh(f)}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(laQT())qtHop();else nhanTin();lich()}});
  /* đăng nhập/đăng xuất xong → đổi hội thoại; tài khoản mới đăng nhập nhận ngay lời chào */
  let dnCu=daDN();setInterval(()=>{const d=daDN()&&!!tok();if(d!==dnCu){dnCu=d;khoa='';if(laQT())qtHop();else nhanTin();lich()}},4000);
  setTimeout(()=>{if(laQT())qtHop();else if(daDN()&&tok()||coTin||LS.g('tlgv_ht_co')==='1')nhanTin();lich()},2500)}
 window.htNhanRieng=(sdt,ten,vt)=>{if(!laQT())return;Q.tab='tk';Q.dich={cid:'tk_'+sdt,sdt,ten,vt};if(!mo)moKhung(true);else moDich(Q.dich)};
 if(document.body)vao();else document.addEventListener('DOMContentLoaded',vao);
})();
