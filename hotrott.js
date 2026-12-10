/* hotrott.js – v15.9.140 HỖ TRỢ TRỰC TUYẾN & GÓP Ý (góc phải dưới màn hình)
   Người dùng nhắn tin / dán ảnh chụp màn hình → máy chủ kho (Cloudflare Worker) chuyển tới Telegram của quản trị.
   Quản trị bấm «Trả lời» trên Telegram → tin hiện lại trong khung này. Không cần đăng nhập (đã đăng nhập thì kèm tài khoản). */
(function(){
 'use strict';
 const CFG=window.TLGV_CFG||{};const URL_=(CFG.KHO_URL||'').replace(/\/+$/,'');if(!URL_||window.__htTT)return;window.__htTT=1;
 const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 let cid=LS.g('tlgv_ht_cid');if(!/^[a-z0-9]{16,40}$/.test(cid||'')){const a=new Uint8Array(12);crypto.getRandomValues(a);cid=[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,24);if(cid.length<16)cid+='x'.repeat(16-cid.length);LS.s('tlgv_ht_cid',cid)}
 let sau=0,ds=[],mo=false,anh='',dangGui=false,hen=null,daXem=+(LS.g('tlgv_ht_xem')||0),coTin=LS.g('tlgv_ht_co')==='1';
 const tok=()=>{try{return (typeof AU!=='undefined'&&AU&&AU.nd&&AU.nd.khoToken)||''}catch(e){return ''}};
 const daDN=()=>{try{return !!(typeof AU!=='undefined'&&AU&&AU.token)}catch(e){return false}};
 const css=`#ht-nut{position:fixed;right:14px;bottom:14px;z-index:61;width:54px;height:54px;border-radius:50%;border:none;background:#1f6f5c;color:#fff;font-size:25px;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer;display:flex;align-items:center;justify-content:center}
#ht-nut:hover{filter:brightness(1.08)}#ht-nut .ht-so{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;border-radius:10px;background:#e53935;color:#fff;font-size:12px;font-weight:700;line-height:20px;padding:0 5px;display:none}
#ht-nhan{position:fixed;right:12px;bottom:74px;z-index:61;background:#fff;color:#1f6f5c;border:1px solid #cfe3dc;border-radius:16px;padding:5px 11px;font-size:13px;font-weight:600;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer;white-space:nowrap}
#ht-khung{position:fixed;right:14px;bottom:78px;z-index:62;width:360px;max-width:calc(100vw - 20px);height:520px;max-height:calc(100vh - 100px);background:#fff;border-radius:14px;box-shadow:0 10px 34px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font-size:14px;color:#1d2b26}
#ht-khung.mo{display:flex}#ht-dau{background:#1f6f5c;color:#fff;padding:10px 12px;display:flex;align-items:center;gap:8px}#ht-dau b{flex:1;font-size:15px}#ht-dau button{background:transparent;border:none;color:#fff;font-size:20px;cursor:pointer;line-height:1}
#ht-ds{flex:1;overflow-y:auto;padding:10px;background:#f4f7f6;display:flex;flex-direction:column;gap:6px}
.ht-t{max-width:82%;padding:7px 10px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word;line-height:1.38}.ht-t small{display:block;font-size:10.5px;opacity:.6;margin-top:3px}
.ht-u{align-self:flex-end;background:#d9f2e9;border-bottom-right-radius:4px}.ht-a{align-self:flex-start;background:#fff;border:1px solid #e2e8e5;border-bottom-left-radius:4px}.ht-a b{color:#1f6f5c;font-size:12px;display:block}
.ht-t img{max-width:100%;max-height:220px;border-radius:8px;display:block;margin-top:4px;cursor:zoom-in}.ht-he{align-self:center;font-size:12px;color:#5b6b65;text-align:center;padding:4px 8px;background:#e9f0ed;border-radius:10px;max-width:92%}
#ht-tt{padding:6px 10px;border-top:1px solid #e3e9e6;display:flex;gap:6px;flex-wrap:wrap}#ht-tt input{flex:1 1 140px;min-width:0;border:1px solid #cfd8d4;border-radius:8px;padding:6px 8px;font-size:13px}
#ht-xem{padding:0 10px;display:none;align-items:center;gap:8px;font-size:12px;color:#5b6b65}#ht-xem img{max-height:60px;max-width:90px;border-radius:6px;border:1px solid #ddd}#ht-xem button{border:none;background:#eee;border-radius:12px;cursor:pointer;padding:2px 8px}
#ht-go{display:flex;gap:6px;padding:8px 10px;border-top:1px solid #e3e9e6;align-items:flex-end}#ht-go textarea{flex:1;resize:none;border:1px solid #cfd8d4;border-radius:10px;padding:8px;font:inherit;font-size:14px;max-height:120px;min-height:40px}
#ht-go button{border:none;border-radius:10px;cursor:pointer;height:40px;min-width:40px;font-size:18px}#ht-gui{background:#1f6f5c;color:#fff;padding:0 12px;font-size:14px!important;font-weight:600}#ht-gui:disabled{opacity:.5}#ht-kem{background:#eef3f1}
#ht-loi{color:#c0392b;font-size:12px;padding:0 10px}
#pwa-fab{right:78px!important}
@media (max-width:600px){#ht-nhan{display:none}#ht-khung{right:6px;left:6px;width:auto;bottom:74px;height:calc(100vh - 96px)}}
@media print{#ht-nut,#ht-nhan,#ht-khung{display:none!important}}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const E=(t,a,h)=>{const e=document.createElement(t);if(a)for(const k in a)e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e};
 const nut=E('button',{id:'ht-nut',type:'button',title:'Hỗ trợ trực tuyến & góp ý','aria-label':'Hỗ trợ trực tuyến và góp ý'});nut.innerHTML='💬<span class="ht-so"></span>';
 const nhan=E('div',{id:'ht-nhan'},'Hỗ trợ & góp ý');
 const k=E('div',{id:'ht-khung',role:'dialog','aria-label':'Hỗ trợ trực tuyến'});
 k.innerHTML=`<div id="ht-dau"><span style="font-size:20px">💬</span><b>Hỗ trợ trực tuyến & góp ý</b><button type="button" id="ht-dong" title="Thu nhỏ">×</button></div>
<div id="ht-ds"></div><div id="ht-tt"><input id="ht-ten" maxlength="80" placeholder="Họ tên (thầy/cô, phụ huynh…)"><input id="ht-lh" maxlength="80" placeholder="SĐT/Zalo để liên hệ (không bắt buộc)"></div>
<div id="ht-xem"><img alt="ảnh"><span>Ảnh sẽ gửi kèm</span><button type="button" id="ht-boanh">Bỏ ảnh</button></div><div id="ht-loi"></div>
<div id="ht-go"><button type="button" id="ht-kem" title="Đính kèm ảnh">📎</button><textarea id="ht-nd" rows="1" maxlength="2000" placeholder="Nhập câu hỏi/góp ý… (Ctrl+V để dán ảnh chụp màn hình)"></textarea><button type="button" id="ht-gui">Gửi</button></div><input type="file" id="ht-file" accept="image/*" hidden>`;
 const vao=()=>{document.body.appendChild(nhan);document.body.appendChild(nut);document.body.appendChild(k);khoiTao()};
 const $=id=>document.getElementById(id);
 const gio=t=>{const d=new Date(t);return d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+' '+d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'})};
 function ve(){const L=$('ht-ds');if(!L)return;L.innerHTML='';
  L.appendChild(E('div',{class:'ht-he'},'Xin chào! Thầy/cô, quý phụ huynh cần hỗ trợ hay có góp ý gì cứ nhắn ở đây. Có thể dán ảnh chụp màn hình (Ctrl+V) hoặc bấm 📎. Quản trị sẽ trả lời sớm nhất.'));
  ds.forEach(m=>{const d=E('div',{class:'ht-t '+(m.tu==='a'?'ht-a':'ht-u')});if(m.tu==='a')d.appendChild(E('b',null,'Quản trị'));
   if(m.nd)d.appendChild(document.createTextNode(m.nd));
   if(m.co_anh){const im=E('img',{alt:'ảnh',loading:'lazy',src:URL_+'/ht/anh?cid='+cid+'&id='+m.id});im.onclick=()=>window.open(im.src,'_blank','noopener');d.appendChild(im)}
   d.appendChild(E('small',null,gio(m.luc)+(m.tu==='u'&&m.cho?' · đang gửi…':'')));L.appendChild(d)});
  L.scrollTop=L.scrollHeight}
 function dem(){const n=ds.filter(m=>m.tu==='a'&&m.id>daXem).length;const b=nut.querySelector('.ht-so');b.textContent=n>9?'9+':n;b.style.display=n&&!mo?'block':'none'}
 async function nhanTin(){try{const r=await fetch(URL_+'/ht/nhan?cid='+cid+'&sau='+sau,{cache:'no-store'});const j=await r.json();if(j&&j.ok&&j.ds&&j.ds.length){j.ds.forEach(m=>{if(!ds.some(x=>x.id===m.id))ds.push(m)});ds=ds.filter(m=>!m.cho);sau=Math.max(sau,...j.ds.map(m=>m.id));coTin=true;LS.s('tlgv_ht_co','1');if(mo){daXem=sau;LS.s('tlgv_ht_xem',String(daXem));ve()}dem()}}catch(e){}}
 function lich(){clearTimeout(hen);if(document.hidden)return;const ms=mo?7000:(coTin?45000:0);if(ms)hen=setTimeout(async()=>{await nhanTin();lich()},ms)}
 function moKhung(b){mo=b;k.classList.toggle('mo',b);nhan.style.display=b?'none':'';if(b){$('ht-tt').style.display=daDN()&&LS.g('tlgv_ht_ten')?'none':'flex';nhanTin().then(()=>{daXem=sau;LS.s('tlgv_ht_xem',String(daXem));ve();dem()});setTimeout(()=>$('ht-nd').focus(),50)}dem();lich()}
 function datAnh(du){anh=du||'';const x=$('ht-xem');x.style.display=anh?'flex':'none';if(anh)x.querySelector('img').src=anh}
 function nen(file){return new Promise((ok,no)=>{if(!file||!/^image\//.test(file.type))return no(new Error('Chỉ nhận tệp ảnh.'));if(file.size>15e6)return no(new Error('Ảnh quá lớn (tối đa 15 MB).'));
  const fr=new FileReader();fr.onerror=()=>no(new Error('Không đọc được ảnh.'));fr.onload=()=>{const im=new Image();im.onerror=()=>no(new Error('Không đọc được ảnh.'));im.onload=()=>{
   let w=im.naturalWidth,h=im.naturalHeight,M=1600;const cv=document.createElement('canvas');let q=.85,du='';
   for(let lan=0;lan<7;lan++){const s=Math.min(1,M/Math.max(w,h));cv.width=Math.max(1,Math.round(w*s));cv.height=Math.max(1,Math.round(h*s));const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);
    du=cv.toDataURL('image/jpeg',q);if(du.length<=1000000)return ok(du);q=Math.max(.5,q-.1);M=Math.round(M*.82)}
   no(new Error('Ảnh quá lớn, hãy cắt nhỏ bớt.'))};im.src=fr.result};fr.readAsDataURL(file)})}
 async function chonAnh(f){$('ht-loi').textContent='';try{datAnh(await nen(f))}catch(e){$('ht-loi').textContent=e.message}}
 async function gui(){if(dangGui)return;const nd=$('ht-nd').value.trim();if(!nd&&!anh){$('ht-loi').textContent='Nhập nội dung hoặc dán ảnh.';return}
  const ten=$('ht-ten').value.trim(),lh=$('ht-lh').value.trim();if(ten)LS.s('tlgv_ht_ten',ten);if(lh)LS.s('tlgv_ht_lh',lh);
  dangGui=true;$('ht-gui').disabled=true;$('ht-loi').textContent='';const tam={id:1e15+Date.now(),tu:'u',nd,co_anh:0,luc:Date.now(),cho:1};ds.push(tam);ve();
  let trang='';try{const v=document.querySelector('section:not(.hide) h2,section:not(.hide) h1');trang=(v?v.textContent.trim().slice(0,60)+' · ':'')+location.pathname+location.hash}catch(e){}
  try{const h={'content-type':'application/json'};const t=tok();if(t)h['x-tlgv-token']=t;
   const r=await fetch(URL_+'/ht/gui',{method:'POST',headers:h,body:JSON.stringify({cid,nd,anh,ten:ten||LS.g('tlgv_ht_ten')||'',lh:lh||LS.g('tlgv_ht_lh')||'',trang})});const j=await r.json().catch(()=>({ok:false,nd:'Máy chủ không phản hồi.'}));
   ds=ds.filter(m=>m!==tam);if(!j.ok){$('ht-loi').textContent=j.nd||'Gửi chưa được, thử lại sau.';ve();return}
   $('ht-nd').value='';datAnh('');coTin=true;LS.s('tlgv_ht_co','1');$('ht-tt').style.display=daDN()?'none':$('ht-tt').style.display;await nhanTin();ve();
   if(!j.tg)$('ht-loi').textContent='Đã lưu tin nhắn. Quản trị sẽ xem và trả lời tại đây.'}
  catch(e){ds=ds.filter(m=>m!==tam);ve();$('ht-loi').textContent='Mất kết nối mạng — thử lại sau.'}
  finally{dangGui=false;$('ht-gui').disabled=false;lich()}}
 function khoiTao(){$('ht-ten').value=LS.g('tlgv_ht_ten')||'';$('ht-lh').value=LS.g('tlgv_ht_lh')||'';
  try{if(daDN()&&AU.nd&&!$('ht-ten').value)$('ht-ten').value=AU.nd.ten||AU.nd.hoTen||''}catch(e){}
  nut.onclick=()=>moKhung(!mo);nhan.onclick=()=>moKhung(true);$('ht-dong').onclick=()=>moKhung(false);$('ht-gui').onclick=gui;$('ht-boanh').onclick=()=>datAnh('');
  $('ht-kem').onclick=()=>$('ht-file').click();$('ht-file').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)chonAnh(f);e.target.value=''};
  const ta=$('ht-nd');ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();gui()}});
  ta.addEventListener('input',()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'});
  k.addEventListener('paste',e=>{const it=[...((e.clipboardData&&e.clipboardData.items)||[])].find(x=>x.kind==='file'&&/^image\//.test(x.type));if(it){e.preventDefault();chonAnh(it.getAsFile())}});
  k.addEventListener('dragover',e=>e.preventDefault());k.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f){e.preventDefault();chonAnh(f)}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){nhanTin();lich()}});
  if(coTin)nhanTin().then(dem);lich()}
 if(document.body)vao();else document.addEventListener('DOMContentLoaded',vao);
})();
