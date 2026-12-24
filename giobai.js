/* v15.9.154 – 🧺 GIỎ BÀI CỦA TÔI · LỊCH SỬ TẠO BÀI · GIỮ NGUYÊN BÀI ĐANG XEM KHI TẢI LẠI TRANG
   1) Tải lại trang / thoát ra vào lại: giữ mục đang xem, các lựa chọn (lớp, môn, bài, chủ đề…) và bài vừa tạo.
   2) Lịch sử tạo bài: mọi phiếu/đề/kế hoạch bài dạy/nhận xét… vừa tạo được tự lưu (kể cả chưa in), kèm đáp án;
      đáp án vẫn khoá bằng mã PIN như trên trang chính.
   3) Giỏ bài: lưu bài đang xem; giáo viên sửa (thêm ảnh) → luôn tạo BẢN RIÊNG, không ghi vào bài soạn của hệ thống;
      có thể đẩy bản riêng lên KHO CHUNG CỦA TRƯỜNG (máy chủ kiểm tra tư cách thành viên trường).
   Lưu trên máy (IndexedDB) và đồng bộ máy chủ theo tài khoản (Durable Object riêng của từng tài khoản). */
(function(){
 if(window.TLGV_GIO)return;
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const AUx=()=>{try{return (typeof AU!=='undefined'&&AU)||null}catch(e){return null}};
 const acc=()=>{const a=AUx();return (a&&a.nd&&a.nd.sdt)?String(a.nd.sdt):'khach'};
 const tok=()=>{const a=AUx();return (a&&a.nd&&a.nd.khoToken)||''};
 const phien=()=>{const a=AUx();return (a&&a.token)||''};
 const vt=()=>{const a=AUx();return (a&&a.nd&&a.nd.vaiTro)||''};
 const laQT=()=>{try{return typeof laAdmin==='function'&&!!laAdmin()}catch(e){return false}};
 const laGV=()=>laQT()||vt()==='giaovien';
 const URLK=()=>((window.TLGV_CFG||{}).KHO_URL||'').replace(/\/+$/,'');
 const gio=t=>{const d=new Date(t),p=n=>String(n).padStart(2,'0');return `${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`};
 const LOAI={pbt:['📝','Phiếu bài tập'],de:['🧾','Đề kiểm tra'],khbd:['📘','Kế hoạch bài dạy'],pd:['🤝','Phụ đạo'],bd:['🌟','Bồi dưỡng'],kd:['📚','Kho đề'],nx:['💬','Nhận xét'],sgk:['📖','Nội dung SGK'],cth:['📐','Công thức'],lt:['✏️','Bài luyện tập'],khac:['📄','Bài khác']};
 /* khung chứa bài theo từng mục */
 const KHUNG=[['p-out','pbt','pbt','p'],['d-out','de','de','d'],['k-out','khbd','ai','k'],['pd-out','pd','pd','pd'],['pd2-out','pd','pd','pd'],['bd-out','bd','bd','bd'],['bd2-out','bd','bd','bd'],['kd-out','kd','kd','kd'],['n-out','nx','nx','n'],['sg-out','sgk','sgk','sg'],['cth-out','cth','cth','cth'],['lt-quiz','lt','lt','lt']];
 const LS_TU_DONG=new Set(['p-out','d-out','k-out','pd-out','pd2-out','bd-out','bd2-out','kd-out','n-out','lt-quiz']);

 /* ---------- nén / giải nén ---------- */
 const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
 async function nen(txt){try{if(!window.CompressionStream)throw 0;const st=new Blob([txt]).stream().pipeThrough(new CompressionStream('gzip'));return 'gz:'+b64(new Uint8Array(await new Response(st).arrayBuffer()))}catch(e){return 'raw:'+b64(new TextEncoder().encode(txt))}}
 async function giai(s){s=String(s||'');const bin=Uint8Array.from(atob(s.slice(s.indexOf(':')+1)),c=>c.charCodeAt(0));
  if(s.startsWith('gz:')){const st=new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(st).text()}return new TextDecoder().decode(bin)}
 /* ---------- IndexedDB trên máy ---------- */
 let _db=null;const db=()=>_db||(_db=new Promise((res,rej)=>{const r=indexedDB.open('tlgv_gio',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('bai',{keyPath:'k'});d.createObjectStore('phien',{keyPath:'k'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(st,mode,f)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction(st,mode),o=t.objectStore(st);let kq;Promise.resolve(f(o)).then(v=>kq=v);t.oncomplete=()=>res(kq);t.onerror=()=>rej(t.error)})};
 const rq=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 const dbGhi=(st,v)=>tx(st,'readwrite',o=>{o.put(v)});
 const dbDoc=(st,k)=>tx(st,'readonly',o=>rq(o.get(k)));
 const dbXoa=(st,k)=>tx(st,'readwrite',o=>{o.delete(k)});
 const dbTatCa=st=>tx(st,'readonly',o=>rq(o.getAll()));
 /* ---------- máy chủ ---------- */
 async function may(duong,b){const u=URLK();if(!u||!tok())return null;try{const r=await fetch(u+duong,{method:'POST',headers:{'x-tlgv-token':tok(),'content-type':'application/json'},body:JSON.stringify(b||{})});return await r.json()}catch(e){return null}}

 /* ---------- chụp nội dung bài (giữ đáp án đã khoá) ---------- */
 function chup(el){const c=el.cloneNode(true);const goc=el.querySelectorAll('.da-khoa');const ban=c.querySelectorAll('.da-khoa');ban.forEach((x,i)=>{const g=goc[i]&&goc[i]._goc;if(g)x.replaceWith(g.cloneNode(true));else x.remove()});
  c.querySelectorAll('.bv-wm,.bv-che,#gio-nut,script,.gio-kp,[data-gio-kp]').forEach(x=>x.remove());return c.innerHTML}
 const chu=el=>(el.textContent||'').replace(/\s+/g,' ').trim();
 function tieuDe(el,k){const tab=k[2],pre=k[3];const h=el.querySelector('h1,h2,h3');let t=h?chu(h):'';const l=($('#'+pre+'-lop')||{}).value||'',m=($('#'+pre+'-mon')||{}).value||'';
  if(k[1]==='khbd'){const b=(($('#k-bai')||{}).value||'').trim();t=(el.querySelector('.ktu-khoi')?'KHBD theo tuần':'Kế hoạch bài dạy')+(b&&!el.querySelector('.ktu-khoi')?' – '+b:'')}
  return {ten:(t||LOAI[k[1]][1]).slice(0,160)+(m?` · ${m}`:'')+(l?` ${l}`:''),lop:l,mon:m}}
 const coNoiDung=(el,k)=>{const t=chu(el);if(t.length<120)return false;if(k[1]==='khbd'&&/Đã tạo slide bài giảng/.test(t))return false;if(k[1]==='lt'&&!/Đáp án|Lời giải|điểm/i.test(t))return false;return true};
 const bam=s=>{let h=0;for(let i=0;i<s.length;i+=7)h=(h*31+s.charCodeAt(i))|0;return h+':'+s.length};
 const _cuoi={},_lsCuoi={};
 async function luuBai(nhom,k,el,ten2,html0){const html=html0||chup(el);const tt=tieuDe(el,k);let id=(nhom==='ls'?'ls':nhom==='sua'?'sua':'g')+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const hh=bam(html);if(nhom==='ls'){try{const cu=(await dbTatCa('bai')).find(x=>x.acc===acc()&&x.nhom==='ls'&&x.h===hh);if(cu)return cu}catch(e){}}
  if(nhom==='ls'){const c=_lsCuoi[k[0]];if(c&&c.ten===tt.ten&&Date.now()-c.luc<120000)id=c.id;_lsCuoi[k[0]]={id,ten:tt.ten,luc:Date.now()}}  /* chỉnh liền tay cùng một bài → ghi đè, không sinh nhiều bản */
  const n=await nen(html);const bai={k:acc()+'|'+id,acc:acc(),h:hh,id,nhom,loai:k[1],ten:ten2||tt.ten,lop:tt.lop,mon:tt.mon,luc:Date.now(),kich:n.length,nen:n};
  try{await dbGhi('bai',bai)}catch(e){}
  if(nhom==='ls')try{const ds=(await dbTatCa('bai')).filter(x=>x.acc===acc()&&x.nhom==='ls').sort((a,b)=>b.luc-a.luc);for(const x of ds.slice(200))await dbXoa('bai',x.k)}catch(e){}
  may('/gio/luu',{id,nhom,loai:bai.loai,ten:bai.ten,lop:bai.lop,mon:bai.mon,luc:bai.luc,nen:n}).then(j=>{if(j&&!j.ok&&nhom!=='ls')thongBao('⚠️ '+(j.nd||'Chưa lưu được lên máy chủ – bài vẫn được giữ trên máy này.'))});
  return bai}
 /* lưu "phiên" (bài đang xem) để khôi phục khi tải lại */
 async function luuPhien(id,html){try{await dbGhi('phien',{k:acc()+'|'+id,html,luc:Date.now()})}catch(e){}}

 /* ---------- theo dõi các khung chứa bài ---------- */
 let _khoiPhuc=false;
 function theoDoi(){KHUNG.forEach(k=>{const el=document.getElementById(k[0]);if(!el||el._gio)return;el._gio=1;let t=null;
  new MutationObserver(()=>{if(_khoiPhuc)return;const bn=document.getElementById('gio-kp-'+k[0]);if(bn&&!el._kpVua)bn.remove();el._kpVua=0;clearTimeout(t);t=setTimeout(async()=>{if(!coNoiDung(el,k))return;const html=chup(el);const h=bam(html);if(_cuoi[k[0]]===h)return;_cuoi[k[0]]=h;
   luuPhien(k[0],html);if(LS_TU_DONG.has(k[0]))luuBai('ls',k,el,null,html)},1800)}).observe(el,{childList:true,subtree:k[0]==='lt-quiz'})})}

 /* ---------- giữ lựa chọn (lớp, môn, bài, chủ đề…) của từng mục ---------- */
 const SEC=['pbt','de','ai','pd','bd','kd','nx','sgk','cth','kh','mp','tc','ct','hl'];
 const khoaF=tab=>'gioFrm_'+acc()+'_'+tab;
 function chupForm(sec){const o={};sec.querySelectorAll('input[id],select[id],textarea[id]').forEach(x=>{if(/^(s-pin|ai-key)$/.test(x.id)||x.type==='password'||x.type==='file')return;o[x.id]=(x.type==='checkbox'||x.type==='radio')?{c:x.checked}:(x.tagName==='SELECT'?{v:x.value,i:x.selectedIndex}:{v:x.value})});
  sec.querySelectorAll('.skills').forEach(b=>{if(b.id)o['#'+b.id]=[...b.querySelectorAll('input[type=checkbox]:checked')].map(i=>i.value)});return o}
 const capOK=v=>{const n=+v;if(!(n>=1&&n<=9))return true;try{return ((n>=6)?'thcs':'th')===(typeof capHienTai==='function'?capHienTai():((n>=6)?'thcs':'th'))}catch(e){return true}};
 async function traForm(sec,o){if(!o)return;const ids=Object.keys(o).filter(k=>k[0]!=='#');
  for(const id of ids){const x=document.getElementById(id);if(!x||!sec.contains(x))continue;const v=o[id];
   if(x.tagName==='SELECT'){const _o=v.i!=null&&x.options[v.i];if(_o&&_o.value===v.v&&!_o.disabled){if(x.selectedIndex===v.i)continue;if(/-lop$/.test(id)&&!capOK(v.v))continue;x.selectedIndex=v.i;x.dispatchEvent(new Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,30));continue}if(v.v==null||x.value===v.v)continue;if(/-lop$/.test(id)&&!capOK(v.v))continue;if(![...x.options].some(op=>op.value===v.v))continue;x.value=v.v;x.dispatchEvent(new Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,30))}}
  for(const id of ids){const x=document.getElementById(id);if(!x||!sec.contains(x)||x.tagName==='SELECT')continue;const v=o[id];
   if('c' in v){if(x.checked!==v.c){x.checked=v.c;x.dispatchEvent(new Event('change',{bubbles:true}))}}else if(x.value!==v.v&&x.type!=='date'||x.type==='date'&&v.v&&x.value!==v.v){x.value=v.v;if(x.dataset)x.dataset.gioKp='1'}}
  Object.keys(o).filter(k=>k[0]==='#').forEach(k=>{const b=document.getElementById(k.slice(1));if(!b||!sec.contains(b))return;if(window.laCC&&laCC(k.slice(1).replace(/-skills$/,''))){b.querySelectorAll('input[type=checkbox]:not([disabled])').forEach(i=>i.checked=true);b.dispatchEvent(new Event('change',{bubbles:true}));return}   /* v15.9.320: mục Cuối cấp luôn tick đủ nội dung ôn */
let doi=false;b.querySelectorAll('input[type=checkbox]').forEach(i=>{const c=o[k].includes(i.value);if(!i.disabled&&i.checked!==c){i.checked=c;doi=true}});if(doi)b.dispatchEvent(new Event('change',{bubbles:true}))})}
 window.TLGV_FORM={chup:chupForm,tra:traForm};
 function ganForm(){SEC.forEach(tab=>{const sec=document.getElementById('t-'+tab);if(!sec||sec._gioF)return;sec._gioF=1;let t=null;const ghi=()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem('tlgv_'+khoaF(tab),JSON.stringify(chupForm(sec)))}catch(e){}},400)};
  sec.addEventListener('change',ghi,true);sec.addEventListener('input',ghi,true)})}
 async function khoiPhuc(){_khoiPhuc=true;try{
  for(const tab of SEC){const sec=document.getElementById('t-'+tab);if(!sec)continue;let o=null;try{o=JSON.parse(localStorage.getItem('tlgv_'+khoaF(tab))||'null')}catch(e){}if(o)try{await traForm(sec,o)}catch(e){}}
  /* bài đang xem */
  for(const k of KHUNG){const el=document.getElementById(k[0]);if(!el||k[0]==='lt-quiz')continue;if(coNoiDung(el,k))continue;let p=null;try{p=await dbDoc('phien',acc()+'|'+k[0])}catch(e){}if(!p||!p.html||Date.now()-p.luc>7*864e5)continue;
   _cuoi[k[0]]=bam(p.html);el._kpVua=1;el.innerHTML=p.html;
   const bn=document.createElement('div');bn.id='gio-kp-'+k[0];bn.className='noprint gio-kp';bn.style.cssText='margin:0 0 8px;padding:6px 10px;border:1px dashed #90caf9;border-radius:8px;background:#f5f9ff;font-size:13px';
   bn.innerHTML=`↺ Đã giữ lại bài đang xem lúc ${gio(p.luc)}. Bấm Tạo/Soạn để làm bài mới · <a href="#" data-gio-mo>Mở Giỏ bài</a>`;el.parentNode.insertBefore(bn,el)}}
  finally{setTimeout(()=>_khoiPhuc=false,2200)}}

 /* ---------- nút nổi "Thêm vào giỏ" ---------- */
 function khungHienTai(){const s=[...document.querySelectorAll('main>section')].find(x=>!x.classList.contains('hide'));if(!s)return null;
  for(const k of KHUNG){const el=document.getElementById(k[0]);if(el&&s.contains(el)&&el.offsetParent!==null&&coNoiDung(el,k))return {k,el}}return null}
 function nutNoi(){if($('#gio-nut'))return;
  /* kiểu giống nút Hỗ trợ: nút tròn + nhãn nhỏ phía trên */
  const st=document.createElement('style');st.textContent=`#gio-nut{position:fixed;bottom:14px;z-index:58;width:54px;height:54px;border-radius:50%;border:none;background:#ef6c00;color:#fff;font-size:25px;box-shadow:0 4px 14px rgba(0,0,0,.28);cursor:pointer;display:none;align-items:center;justify-content:center;transition:transform .15s}#gio-nut:hover{transform:scale(1.07)}
   #gio-nhan{position:fixed;bottom:16px;z-index:58;background:#fff;color:#c25400;border:1.5px solid #f0b27a;border-radius:8px;padding:9px 16px;font-size:14px;font-weight:700;box-shadow:0 3px 10px rgba(0,0,0,.14);cursor:pointer;white-space:nowrap;display:none}#gio-nhan:hover{background:#fff4ea}
   @media print{#gio-nut,#gio-nhan{display:none!important}}`;document.head.appendChild(st);
  const b=document.createElement('button');b.id='gio-nut';b.type='button';b.className='noprint';b.textContent='🧺';b.title='Thêm bài đang xem vào giỏ bài để sửa và sử dụng';b.setAttribute('aria-label','Thêm vào giỏ bài để sửa và sử dụng');
  const nh=document.createElement('div');nh.id='gio-nhan';nh.className='noprint';nh.textContent='Thêm vào giỏ bài để sửa và sử dụng';
  document.body.appendChild(b);document.body.appendChild(nh);
  const bam=async()=>{const h=khungHienTai();if(!h)return;const tt=tieuDe(h.el,h.k);const ten=prompt('Tên bài lưu vào giỏ:',tt.ten);if(ten===null)return;await luuBai('gio',h.k,h.el,ten.trim()||tt.ten);thongBao('✅ Đã thêm vào Giỏ bài của tôi.')};
  b.onclick=bam;nh.onclick=bam;
  /* đặt ngay bên phải thanh menu (không che menu); điện thoại (menu ẩn) thì sát mép trái */
  const viTri=()=>{let x=14;try{const n=document.getElementById('nav');if(n){const r=n.getBoundingClientRect(),cs=getComputedStyle(n);if(r.width>0&&r.right>0&&r.left>=0&&cs.visibility!=='hidden'&&cs.display!=='none'&&r.right<innerWidth*0.6)x=Math.round(r.right+14)}}catch(e){}
   b.style.left=x+'px';nh.style.left=x+'px'};
  addEventListener('resize',viTri);setInterval(()=>{viTri();const co=!!khungHienTai();b.style.display='none';   /* v15.9.162: bỏ nút tròn, chỉ giữ ô chữ vuông */nh.style.display=co?'block':'none'},800);viTri()}
 function thongBao(t){let n=$('#gio-tb');if(!n){n=document.createElement('div');n.id='gio-tb';n.style.cssText='position:fixed;left:50%;bottom:76px;transform:translateX(-50%);background:#14231e;color:#fff;padding:9px 16px;border-radius:12px;z-index:10060;font-size:14px;max-width:92vw';document.body.appendChild(n)}n.textContent=t;n.style.display='';clearTimeout(n._t);n._t=setTimeout(()=>n.style.display='none',3200)}

 /* ---------- mục Giỏ bài ---------- */
 let TAB='gio',DS=[];
 function dung(){const nb=$('#nav button[data-t="pbt"]');if(!nb||$('#nav button[data-t="gio"]'))return;
  const b=document.createElement('button');b.dataset.t='gio';b.textContent='🧺 Giỏ bài của tôi';nb.parentNode.insertBefore(b,nb);try{window.navXep&&setTimeout(()=>navXep(),0)}catch(_){}
  const sec=document.createElement('section');sec.id='t-gio';sec.className='hide';const ref=$('#t-pbt');(ref&&ref.parentNode?ref.parentNode:$('main')).insertBefore(sec,ref||null);
  sec.innerHTML=`<style>#t-gio .gt{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}#t-gio .gt button{border:1px solid #cfe0f5;background:#f5f9ff;border-radius:999px;padding:6px 14px;cursor:pointer;font-weight:600}#t-gio .gt button.on{background:#1565c0;color:#fff;border-color:#1565c0}
   #t-gio .the{border:1px solid #e1e8f0;border-radius:12px;padding:10px 12px;margin:8px 0;background:#fff;display:flex;gap:10px;align-items:center;flex-wrap:wrap}#t-gio .the .tt{flex:1;min-width:220px}#t-gio .the .tt small{color:#607d8b;display:block;margin-top:2px}#t-gio .the button{padding:5px 10px;font-size:13px}
   #gio-modal{position:fixed;inset:0;z-index:10040;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:10px}#gio-modal>div{background:#fff;border-radius:14px;width:min(1100px,100%);height:min(92vh,100%);display:flex;flex-direction:column;overflow:hidden}
   #gio-modal .tb{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 12px;border-bottom:1px solid #e0e6ee;background:#f7fafc}#gio-modal .tb b{flex:1;min-width:160px}#gio-modal .nd{flex:1;overflow:auto;padding:14px 18px}#gio-modal .nd[contenteditable=true]{outline:3px solid #ffcc80;background:#fffdf7}#gio-modal .nd img{max-width:100%;height:auto}
   #gio-modal .tb button{padding:5px 10px;font-size:13px}#gio-modal.gio-full{padding:0}#gio-modal.gio-full>div{width:100%!important;height:100%!important;max-width:none;border-radius:0}</style>
   <div class="card"><h2>🧺 Giỏ bài của tôi</h2><p class="note">Bài đã lưu, lịch sử các bài đã tạo (kể cả chưa in, có đáp án – đáp án khoá bằng mã PIN) và bản sửa riêng của thầy/cô. Dữ liệu lưu theo tài khoản${tok()?' và đồng bộ trên máy chủ':''}.</p>
   <div class="gt" id="gio-gt"><button data-g="gio">🧺 Giỏ bài</button><button data-g="ls">🕘 Lịch sử tạo bài</button><button data-g="sua">✏️ Bản sửa của tôi</button><button data-g="truong">🏫 Kho chung của trường</button></div>
   <div class="row" style="gap:8px;flex-wrap:wrap"><label style="flex:2;min-width:200px">Tìm<input id="gio-tim" placeholder="tên bài, môn, lớp…"></label><label style="flex:1;min-width:150px">Loại<select id="gio-loai"><option value="">Tất cả</option>${Object.keys(LOAI).map(k=>`<option value="${k}">${LOAI[k][1]}</option>`).join('')}</select></label></div>
   <div id="gio-st" class="note"></div><div id="gio-ds"></div></div>`;
  b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));try{$('#nav').classList.remove('mo');$('#nav-mat').classList.remove('mo');const tn=$('#nav-ten');if(tn)tn.textContent=b.textContent.trim()}catch(e){}
   document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('hide',s.id!=='t-gio'));try{store.set('tab','gio')}catch(e){}tai();try{scrollTo(0,0)}catch(e){}};
  sec.querySelector('#gio-gt').onclick=e=>{const x=e.target.closest('[data-g]');if(!x)return;TAB=x.dataset.g;tai()};
  $('#gio-tim').oninput=ve;$('#gio-loai').onchange=ve;
  sec.addEventListener('click',e=>{const x=e.target.closest('[data-hd]');if(!x)return;hanhDong(x.dataset.hd,x.dataset.id)});
  try{if(/[?#&]t=gio(&|$)/.test(location.search+'&'+location.hash))setTimeout(()=>b.click(),400)}catch(e){}}
 async function tai(){if(!laGV()&&(TAB==='sua'||TAB==='truong'))TAB='gio';document.querySelectorAll('#gio-gt [data-g=sua],#gio-gt [data-g=truong]').forEach(x=>x.style.display=laGV()?'':'none');   /* phụ huynh/học sinh: chỉ xem lại và in */
  document.querySelectorAll('#gio-gt [data-g]').forEach(x=>x.classList.toggle('on',x.dataset.g===TAB));const st=$('#gio-st');st.textContent='Đang tải…';DS=[];
  if(TAB==='truong'){if(!laGV()){st.textContent='Kho chung của trường dành cho giáo viên đã vào trường (mục Trường của tôi).';$('#gio-ds').innerHTML='';return}
   const j=await may('/gio/truong/ds',{phien:phien()});if(!j||!j.ok){st.textContent='⚠️ '+((j&&j.nd)||'Cần đăng nhập để xem kho trường.');$('#gio-ds').innerHTML='';return}
   DS=(j.ds||[]).map(x=>Object.assign(x,{nhom:'truong'}));st.textContent=`Kho chung trường ${j.ma}: ${DS.length} bài do giáo viên trong trường chia sẻ.`;ve();return}
  let loc=[];try{const all=await dbTatCa('bai');if(acc()!=='khach')for(const x of all.filter(y=>y.acc==='khach')){const y=Object.assign({},x,{acc:acc(),k:acc()+'|'+x.id});await dbGhi('bai',y);await dbXoa('bai',x.k);if(y.nhom!=='ls'||true)may('/gio/luu',{id:y.id,nhom:y.nhom,loai:y.loai,ten:y.ten,lop:y.lop,mon:y.mon,luc:y.luc,nen:y.nen,goc:y.goc||''})}
   loc=(await dbTatCa('bai')).filter(x=>x.acc===acc()&&x.nhom===TAB)}catch(e){}
  const j=await may('/gio/ds',{nhom:TAB});const map={};loc.forEach(x=>map[x.id]=Object.assign({},x,{nen:undefined,_may:false}));
  if(j&&j.ok)(j.ds||[]).forEach(x=>{map[x.id]=Object.assign(map[x.id]||{},x,{_may:true})});
  DS=Object.values(map).sort((a,b)=>b.luc-a.luc);st.textContent=(TAB==='ls'?'Các bài đã tạo gần đây (tự lưu, tối đa 200 bài). ':TAB==='sua'?'Bản sửa riêng của thầy/cô – không làm thay đổi bài soạn gốc của hệ thống. ':'')+`${DS.length} bài.`+(tok()?'':' (Chưa đăng nhập: bài chỉ lưu trên máy này.)');ve()}
 function ve(){const q=($('#gio-tim').value||'').toLowerCase(),lo=$('#gio-loai').value;const ds=DS.filter(x=>(!lo||x.loai===lo)&&(!q||(x.ten+' '+x.mon+' '+x.lop+' '+(x.tengv||'')).toLowerCase().includes(q)));
  $('#gio-ds').innerHTML=ds.length?ds.map(x=>{const L=LOAI[x.loai]||LOAI.khac;const gv=laGV();return `<div class="the"><span style="font-size:24px">${L[0]}</span><div class="tt"><b>${E(x.ten)}</b><small>${L[1]} · ${gio(x.luc)}${x.kich?` · ${Math.max(1,Math.round(x.kich*0.75/1024))} KB`:''}${x.tengv?' · GV '+E(x.tengv):''}${x.nhom==='sua'?' · bản sửa':''}</small></div>
   <button class="btn" data-hd="xem" data-id="${x.id}">👁 Xem</button>${x.nhom==='ls'?`<button class="btn sec" data-hd="vaogio" data-id="${x.id}">➕ Vào giỏ</button>`:''}${gv&&x.nhom!=='truong'?`<button class="btn sec" data-hd="sua" data-id="${x.id}">✏️ Sửa (bản riêng)</button>`:''}
   ${gv&&(x.nhom==='gio'||x.nhom==='sua')?`<button class="btn sec" data-hd="day" data-id="${x.id}">🏫 Đẩy lên kho trường</button>`:''}${x.nhom==='truong'?`<button class="btn sec" data-hd="saochep" data-id="${x.id}">⬇ Chép về giỏ của tôi</button>`:''}
   <button class="btn sec" data-hd="xoa" data-id="${x.id}" style="color:#c62828">${x.nhom==='truong'?'Gỡ':'🗑'}</button></div>`}).join(''):'<p class="note">Chưa có bài nào.</p>'}
 async function layNoiDung(x){if(x.nhom==='truong'){const j=await may('/gio/truong/xem',{id:x.id,phien:phien()});if(!j||!j.ok)throw new Error((j&&j.nd)||'Không tải được bài.');return giai(j.bai.nen)}
  let b=null;try{b=await dbDoc('bai',acc()+'|'+x.id)}catch(e){}if(b&&b.nen)return giai(b.nen);
  const j=await may('/gio/xem',{id:x.id});if(!j||!j.ok)throw new Error((j&&j.nd)||'Không tải được bài.');try{await dbGhi('bai',Object.assign({k:acc()+'|'+x.id,acc:acc()},j.bai))}catch(e){}return giai(j.bai.nen)}
 async function hanhDong(hd,id){const x=DS.find(y=>y.id===id);if(!x)return;const st=$('#gio-st');
  try{
   if(hd==='xem'){const html=await layNoiDung(x);moModal(x,html,false);vtGhi({moBai:{id:x.id,nhom:x.nhom}});return}
   if(hd==='sua'){const html=await layNoiDung(x);moModal(x,html,true);return}
   if(hd==='vaogio'||hd==='saochep'){const html=await layNoiDung(x);const fake={querySelector:()=>null,textContent:''};const k=[0,x.loai||'khac','','x'];const n=await nen(html);const nid='g_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    const bai={k:acc()+'|'+nid,acc:acc(),id:nid,nhom:'gio',loai:x.loai,ten:x.ten,lop:x.lop,mon:x.mon,luc:Date.now(),kich:n.length,nen:n,goc:x.id};try{await dbGhi('bai',bai)}catch(e){}
    const j=await may('/gio/luu',{id:nid,nhom:'gio',loai:x.loai,ten:x.ten,lop:x.lop,mon:x.mon,luc:bai.luc,nen:n,goc:x.id});thongBao(j&&!j.ok?'⚠️ '+j.nd:'✅ Đã cho vào Giỏ bài.');return}
   if(hd==='day'){if(!confirm('Đẩy bài "'+x.ten+'" lên KHO CHUNG CỦA TRƯỜNG? Giáo viên trong trường sẽ xem và chép được bài này.'))return;st.textContent='⏳ Đang đẩy lên kho trường…';const html=await layNoiDung(x);const a=AUx();
    const j=await may('/gio/truong/day',{phien:phien(),id:'t_'+x.id,ten:x.ten,loai:x.loai,lop:x.lop,mon:x.mon,nen:await nen(html),tengv:(a&&a.nd&&a.nd.ten)||''});st.textContent=j&&j.ok?'✅ Đã đẩy lên kho chung của trường.':'⚠️ '+((j&&j.nd)||'Không đẩy được (cần đăng nhập).');return}
   if(hd==='xoa'){if(x.nhom==='truong'){if(!confirm('Gỡ bài này khỏi kho trường?'))return;const j=await may('/gio/truong/xoa',{id:x.id,phien:phien()});if(j&&!j.ok){st.textContent='⚠️ '+j.nd;return}DS=DS.filter(y=>y!==x);ve();return}
    if(!confirm('Xoá bài "'+x.ten+'" khỏi '+(x.nhom==='ls'?'lịch sử':x.nhom==='sua'?'bản sửa':'giỏ')+'? Không khôi phục được.'))return;try{await dbXoa('bai',acc()+'|'+x.id)}catch(e){}await may('/gio/xoa',{id:x.id});DS=DS.filter(y=>y!==x);ve();return}}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e)}}
 /* ---------- xem / sửa ---------- */
 function nenAnh(f){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const M=1280,k=Math.min(1,M/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.82))};im.onerror=()=>res(null);im.src=r.result};r.onerror=()=>res(null);r.readAsDataURL(f)})}
 function chenAnh(nd,src){nd.focus();const sel=getSelection();const img=document.createElement('img');img.src=src;img.style.maxWidth='100%';if(sel&&sel.rangeCount&&nd.contains(sel.anchorNode)){const r=sel.getRangeAt(0);r.collapse(false);r.insertNode(img)}else nd.appendChild(img)}
 function moModal(x,html,sua){const cu=$('#gio-modal');if(cu)cu.remove();const m=document.createElement('div');m.id='gio-modal';m.classList.add('gio-full');   /* v15.9.369: xem bài soạn luôn toàn màn hình */m.dataset.l=x.lop||'';m.dataset.m=x.mon||'';
  const L=LOAI[x.loai]||LOAI.khac;
  m.innerHTML=`<div><div class="tb"><b>${L[0]} ${E(x.ten)}${sua?' – <span style="color:#ef6c00">đang sửa bản riêng</span>':''}</b>
   ${sua?`<button class="btn sec" data-m="b"><b>B</b></button><button class="btn sec" data-m="i"><i>I</i></button><button class="btn sec" data-m="u"><u>U</u></button><button class="btn sec" data-m="giua">≡ Giữa</button><button class="btn sec" data-m="hoan">↶</button><label class="btn sec" style="cursor:pointer;margin:0">🖼 Chèn ảnh<input type="file" accept="image/*" multiple hidden data-m="anh"></label><button class="btn" data-m="luu">💾 Lưu bản riêng</button>`:`${laGV()?'<button class="btn sec" data-m="word">⬇ Word</button>':''}<button class="btn sec" data-m="in">🖨 In</button>`}
   ${(window.TLGV_SGK&&TLGV_SGK.duoc()&&x.lop&&x.mon&&TLGV_SGK.ds(x.lop,x.mon).length)?TLGV_SGK.ds(x.lop,x.mon).map((y,i)=>`<button class="btn sec" data-sgkpdf data-l="${+x.lop}" data-m="${E(x.mon)}" data-i="${i}">📖 SGK${y[0]?' '+E(y[0]):''}</button>`).join(''):''}
   ${(!sua&&laGV()&&x.lop&&x.mon)?`<span class="gio-day" style="display:flex;gap:5px;flex-wrap:wrap;width:100%;order:9"><button class="btn" data-m="slide" style="background:#7a3cff" title="Mở slide trình chiếu nhanh của bài này">🖥️ Slide trình chiếu nhanh</button><button class="btn" data-m="bgdt" style="background:#c43e1c" title="Mở bài giảng điện tử tương tác của bài này">📊 Bài giảng điện tử (tương tác)</button><button class="btn sec" data-m="mp" title="Mô phỏng, thí nghiệm tương tác theo bài">🧪 Mô phỏng</button><button class="btn sec" data-m="mv" title="Bảng thông minh, vẽ đề">📐 Máy vẽ mô phỏng</button><button class="btn sec" data-m="x3d" title="Lắp ghép khối hình, mạch điện theo bài">🧊 Xưởng thực hành 3D</button></span>`:''}
   <button class="btn sec" data-m="dong" style="color:#c62828">✕ Đóng</button></div>
   ${sua?'<div class="note" style="padding:4px 12px;background:#fff8e1">✏️ Đây là BẢN RIÊNG của thầy/cô – sửa trực tiếp nội dung, chèn ảnh (có thể dán ảnh bằng Ctrl+V). Bài soạn gốc của hệ thống không bị thay đổi. Muốn chèn ảnh vào ô “📷 Chèn ảnh”: bấm chọn ô đó rồi nhấn Ctrl+V để dán ảnh chụp màn hình/ảnh đã copy.</div>':''}
   <div class="nd sheet-gio"${sua?' contenteditable="true"':''}></div></div>`;
  document.body.appendChild(m);const nd=m.querySelector('.nd');nd.innerHTML=html;nd.querySelectorAll('[data-gio-kp],[data-th-goc]').forEach(z=>{if(z.hasAttribute('data-gio-kp'))z.remove()});
  const dong=()=>{if(sua&&m._doi&&!confirm('Chưa lưu thay đổi. Đóng?'))return;m.remove();vtGhi({moBai:null})};
  /* v15.9.367: nút dạy học trên cùng của bài trong Giỏ bài – mở slide, bài giảng điện tử, mô phỏng, máy vẽ, xưởng 3D đúng lớp/môn/bài; thu nhỏ bài soạn thành nút nổi để mở lại */
  const tenBai=()=>{let t=String(x.ten||'');const pre=(L[1]||'')+' – ';if(pre.length>3&&t.indexOf(pre)===0)t=t.slice(pre.length);t=t.replace(/^(Kế hoạch bài dạy|Phiếu bài tập|Đề kiểm tra|Bài luyện tập)\s*[–-]\s*/i,'');const i=t.lastIndexOf(' · ');if(i>0&&/\d\s*$/.test(t.slice(i)))t=t.slice(0,i);return t.trim()};
  const datV=(id,v)=>{const e=document.getElementById(id);if(!e)return false;if(e.tagName==='SELECT'&&![...e.options].some(o=>o.value===String(v)))return false;e.value=String(v);e.dispatchEvent(new Event('change',{bubbles:true}));return true};
  const trongLop=(tab,tieu)=>{const prev=document.querySelector('#nav button.on');const b=document.querySelector('#nav button[data-t="'+tab+'"]');if(b)b.click();
    setTimeout(()=>{const sec=document.getElementById('t-'+tab);if(!sec)return;const cho=document.createComment('gio-ovl');sec.parentNode.insertBefore(cho,sec);
     const o=document.createElement('div');o.id='gio-ovl';o.style.cssText='position:fixed;top:0;bottom:0;left:0;width:50vw;z-index:10045;background:#fff;display:flex;flex-direction:column;box-shadow:0 0 12px rgba(0,0,0,.25)';document.body.classList.add('gio-trai');window.TLGV_CHIA&&TLGV_CHIA.ve();
     o.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:#0f766e;color:#fff"><b style="flex:1">'+E(tieu)+'</b><button class="btn" data-x="1" style="background:#fff;color:#b71c1c">✕ Đóng – quay lại bài soạn</button></div><div class="gio-ovl-nd" style="flex:1;overflow:auto;padding:10px 14px"></div>';
     o.querySelector('.gio-ovl-nd').appendChild(sec);sec.classList.remove('hide');document.body.appendChild(o);
     o.querySelector('[data-x]').onclick=()=>{try{cho.parentNode.insertBefore(sec,cho);cho.remove()}catch(e){}o.remove();document.body.classList.remove('gio-trai');window.TLGV_CHIA&&TLGV_CHIA.ve();if(prev&&prev.dataset.t!==tab)prev.click()}},120)};
  const dayBai=k=>{const tb=tenBai();
   if(k==='x3d'){if(window.moX3D)moX3D({mon:x.mon,lop:+x.lop,bai:tb});setTimeout(()=>{const lb=document.getElementById('labm');if(!lb)return;lb.classList.add('labm-trai');document.body.classList.add('gio-trai');window.TLGV_CHIA&&TLGV_CHIA.ve();const ob=new MutationObserver(()=>{if(!document.body.contains(lb)||!lb.classList.contains('labm-trai')||getComputedStyle(lb).display==='none'){document.body.classList.remove('gio-trai');window.TLGV_CHIA&&TLGV_CHIA.ve();ob.disconnect()}});ob.observe(document.body,{childList:true,subtree:false});ob.observe(lb,{attributes:true})},60);return}
   if(k==='mv'){trongLop('mv','📐 Máy vẽ mô phỏng · '+tb);return}
   if(k==='mp'){trongLop('mp','🧪 Mô phỏng · '+x.mon+' '+x.lop+' · '+tb);const dat=()=>{try{const sl=document.getElementById('mp-lop'),sm=document.getElementById('mp-mon'),ti=document.getElementById('mp-tim');if(sl){if(![...sl.options].some(o=>o.value===String(x.lop))&&typeof mpLop==='function')mpLop();sl.value=String(x.lop)}if(sm)sm.dataset.muon=x.mon;if(typeof mpLop==='function')mpLop();if(ti)ti.value=tb.replace(/^(Bài|Unit|Chủ đề)\s*\d+[.:]?\s*/i,'').slice(0,40);if(window.mpVe2)mpVe2()}catch(e){}};setTimeout(dat,300);setTimeout(dat,900);return}
   /* Slide / Bài giảng: KHÔNG chuyển sang mục Soạn bài – chỉ điền ngầm bài rồi mở trình chiếu đè lên bài soạn đang xem */
   datV('k-lop',x.lop);setTimeout(()=>{datV('k-mon',x.mon);setTimeout(()=>{
    const s2=document.getElementById('k-baisgk'),bo=t=>String(t||'').toLowerCase().normalize('NFC').replace(/\s+/g,' ').trim();let ok=false;
    if(s2){const o=[...s2.options].find(o=>o.value&&bo(o.textContent)===bo(tb))||[...s2.options].find(o=>o.value&&bo(o.textContent).includes(bo(tb)));if(o){s2.value=o.value;s2.dispatchEvent(new Event('change',{bubbles:true}));ok=true}}
    if(!ok){const ib=document.getElementById('k-bai');if(ib){ib.value=tb;ib.dispatchEvent(new Event('input',{bubbles:true}))}}
    setTimeout(()=>{const nut=document.getElementById(k==='slide'?'k-slide':'k-gadt');if(nut)nut.click()},300)},250)},200)};
  nd.addEventListener('input',()=>m._doi=1);
  nd.addEventListener('click',e=>{if(!sua)return;const t=e.target.closest&&e.target.closest('[data-th-anh]');nd.querySelectorAll('.th-anh.dang-chon').forEach(z=>{if(z!==t)z.classList.remove('dang-chon')});nd._anh=null;if(!t)return;e.preventDefault();t.classList.add('dang-chon');nd._anh=t;try{const r=document.createRange();r.setStartAfter(t);r.collapse(true);const sl=getSelection();sl.removeAllRanges();sl.addRange(r)}catch(_){}nd.focus()});/* v15.9.178: bấm chọn ô "📷 Chèn ảnh" rồi Ctrl+V dán ảnh chụp màn hình/ảnh đã copy – ảnh thay đúng vào ô đó */
  nd.addEventListener('paste',async e=>{if(!sua)return;const cd=e.clipboardData||{};let fs=[...(cd.files||[])].filter(f=>/^image\//.test(f.type));if(!fs.length&&cd.items)fs=[...cd.items].filter(it=>it.kind==='file'&&/^image\//.test(it.type)).map(it=>it.getAsFile()).filter(Boolean);
   let o=nd._anh&&nd.contains(nd._anh)?nd._anh:null;
   if(!fs.length){const h=cd.getData&&cd.getData('text/html');const mm=h&&h.match(/<img[^>]+src="([^"]+)"/i);if(mm&&/^(data:image|https?:)/i.test(mm[1])){e.preventDefault();const im=document.createElement('img');im.src=mm[1];im.style.maxWidth='100%';if(o){o.replaceWith(im);nd._anh=null}else chenAnh(nd,mm[1]);m._doi=1}return}
   e.preventDefault();for(const f of fs){const s=await nenAnh(f);if(!s)continue;if(o&&nd.contains(o)){const im=document.createElement('img');im.src=s;im.style.maxWidth='100%';o.replaceWith(im);nd._anh=null;o=im;const r=document.createRange();r.setStartAfter(im);r.collapse(true);const sl=getSelection();sl.removeAllRanges();sl.addRange(r)}else chenAnh(nd,s)}m._doi=1});
  m.addEventListener('change',async e=>{if(e.target.dataset.m!=='anh')return;for(const f of [...e.target.files]){const s=await nenAnh(f);if(s)chenAnh(nd,s)}e.target.value='';m._doi=1});
  m.addEventListener('click',async e=>{const b=e.target.closest('[data-m]');if(!b||b.dataset.m==='anh')return;const k=b.dataset.m;
   if(k==='dong')return dong();
   if(['slide','bgdt','mp','mv','x3d'].includes(k)){dayBai(k);return}   /* v15.9.367: dạy ngay từ Giỏ bài */
   if(k==='b'||k==='i'||k==='u'){document.execCommand({b:'bold',i:'italic',u:'underline'}[k]);return}
   if(k==='giua'){document.execCommand('justifyCenter');return}if(k==='hoan'){document.execCommand('undo');return}
   if((k==='word'||k==='in')&&typeof ccSk==='function'&&!(await ccSk('xuat',x.mon,x.lop,x.ten)))return;
   const sach=()=>{const c=nd.cloneNode(true);c.querySelectorAll('.noprint,.gio-kp,[data-gio-kp],.da-khoa,.bv-wm,.bv-che,button,[data-th-goc]').forEach(z=>z.remove());
     c.querySelectorAll('.note').forEach(z=>{if(!z.closest('.sheet,.pb,table,ol,ul,li'))z.remove()});return c};   /* in / Word: bỏ mọi ghi chú, thông báo, nút bấm */
   if(k==='word'){if(typeof taiWord==='function')taiWord(sach(),x.ten.slice(0,60));return}
   if(k==='in'){const w=window.open('','_blank');if(!w)return;w.document.write('<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>'+E(x.ten)+'</title>'+[...document.querySelectorAll('style')].map(z=>z.outerHTML).join('')+'<style>body{background:#fff;padding:0 8mm}</style></head><body>'+sach().innerHTML+'</body></html>');w.document.close();setTimeout(()=>w.print(),400);return}
   if(k==='luu'){const c=nd.cloneNode(true);c.querySelectorAll('.da-khoa').forEach((z,i)=>{const g=nd.querySelectorAll('.da-khoa')[i];if(g&&g._goc)z.replaceWith(g._goc.cloneNode(true))});const html2=c.innerHTML;const n=await nen(html2);
    const id=x.nhom==='sua'?x.id:'sua_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);const ten=x.nhom==='sua'?x.ten:(x.ten.replace(/^\(Bản sửa\)\s*/,'')+'').replace(/^/,'(Bản sửa) ');
    const bai={k:acc()+'|'+id,acc:acc(),id,nhom:'sua',loai:x.loai,ten,lop:x.lop,mon:x.mon,luc:Date.now(),kich:n.length,nen:n,goc:x.goc||x.id};try{await dbGhi('bai',bai)}catch(_){}
    const j=await may('/gio/luu',{id,nhom:'sua',loai:x.loai,ten,lop:x.lop,mon:x.mon,luc:bai.luc,nen:n,goc:bai.goc});m._doi=0;thongBao(j&&!j.ok?'⚠️ '+j.nd+' (đã giữ trên máy này)':'✅ Đã lưu bản riêng vào mục "Bản sửa của tôi".');
    if(x.nhom!=='sua'){x=Object.assign({},x,{id,nhom:'sua',ten})}if(TAB==='sua'&&$('#t-gio')&&!$('#t-gio').classList.contains('hide'))tai()}})}

 /* ---------- giữ VỊ TRÍ đang xem khi tải lại: mục (kể cả mục thêm sau như Giỏ bài, Học liệu số), vị trí cuộn, bài đang mở trong giỏ ---------- */
 const VT='tlgv_viTri';const vtDoc=()=>{try{return JSON.parse(localStorage.getItem(VT)||'{}')||{}}catch(e){return{}}};const vtGhi=o=>{try{localStorage.setItem(VT,JSON.stringify(Object.assign(vtDoc(),o)))}catch(e){}};
 function giuViTri(){const o=vtDoc();
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nav button[data-t]');if(b&&e.isTrusted)vtGhi({tab:b.dataset.t,moBai:null})},true);
  let t=null;addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const on=document.querySelector('#nav button.on');if(on&&!_dangKhoiPhucVT)vtGhi({['y_'+on.dataset.t]:Math.round(scrollY)})},300)},{passive:true});
  let _dangKhoiPhucVT=false;const daVe=new Set();
  /* v15.9.265: mở web luôn ở Tổng quan — KHÔNG tự nhảy về mục cũ; khi người dùng vào một mục lần đầu trong phiên thì mới khôi phục vị trí cuộn / bài đang mở của mục đó */
  const ve=tab=>{if(!tab||daVe.has(tab)||tab==='home')return;daVe.add(tab);const o2=vtDoc();const y=o2['y_'+tab];_dangKhoiPhucVT=true;
   setTimeout(()=>{const on=document.querySelector('#nav button.on');if(on&&on.dataset.t===tab&&y>0)scrollTo(0,y);_dangKhoiPhucVT=false;
    if(tab==='gio'&&o2.moBai){const m=o2.moBai;TAB=m.nhom==='truong'?'truong':m.nhom;tai().then(()=>{const x=DS.find(z=>z.id===m.id);if(x)hanhDong('xem',x.id)})}},700)};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nav button[data-t]');if(b&&!document.body.classList.contains('dang-mo'))setTimeout(()=>{if(b.classList.contains('on'))ve(b.dataset.t)},0)});
  }
 /* ---------- khởi động ---------- */
 function batDau(){dung();nutNoi();theoDoi();ganForm();giuViTri();setTimeout(()=>{khoiPhuc().catch(()=>{})},1600);
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-gio-mo]');if(!a)return;e.preventDefault();const b=$('#nav button[data-t="gio"]');if(b)b.click()})}
 window.TLGV_GIO={luuBai,tai,nen,giai,moModal};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',batDau);else batDau();
})();

/* v15.9.370: CHIA MÀN HÌNH NHIỀU KHUNG – bài soạn, công cụ (mô phỏng / máy vẽ / xưởng 3D) và SGK nằm CẠNH NHAU, không đè lên nhau.
   – Kéo thanh dọc giữa hai khung để đổi độ rộng.
   – Kéo THANH TIÊU ĐỀ của một khung sang trái/phải để đổi chỗ các khung.
   Máy nhớ thứ tự và độ rộng. Điện thoại (màn hẹp) giữ bố cục cũ. */
(function(){if(window.TLGV_CHIA)return;
 const st=document.createElement('style');st.textContent=`
 #labm.labm-trai{padding:0!important;background:transparent!important}
 #labm.labm-trai .labk{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;border-radius:0!important}
 body.chia3{padding-right:0!important}
 .chia-keo{position:fixed;top:0;bottom:0;width:12px;margin-left:-6px;z-index:10090;cursor:col-resize;display:flex;align-items:center;justify-content:center;touch-action:none}
 .chia-keo::before{content:'';width:4px;height:64px;border-radius:3px;background:#0f766e;box-shadow:0 0 0 2px #fff,0 2px 8px rgba(0,0,0,.4)}
 .chia-keo:hover::before,.chia-keo.keo::before{background:#f59e0b;height:96px}
 .chia-tde{cursor:grab}.chia-tde:active{cursor:grabbing}
 #chia-ma{position:fixed;top:0;bottom:0;z-index:10095;background:rgba(245,158,11,.18);border:3px dashed #f59e0b;pointer-events:none;display:none}
 body.chia-dang *{user-select:none!important}body.chia-dang iframe,body.chia-dang canvas{pointer-events:none!important}`;
 document.head.appendChild(st);
 const B=document.body,W=()=>innerWidth,hep=()=>innerWidth<=760;
 const KHUNG={
  soan:{el:()=>document.getElementById('gio-modal'),tde:e=>e.querySelector('.tb')},
  tool:{el:()=>{const l=document.getElementById('labm');if(l&&l.classList.contains('labm-trai')&&getComputedStyle(l).display!=='none')return l;return document.getElementById('gio-ovl')},tde:e=>e.id==='labm'?e.querySelector('.labd'):e.firstElementChild},
  sgk:{el:()=>B.classList.contains('sgk-chia')?document.getElementById('sgk-p'):null,tde:e=>e.querySelector('.dau')}};
 const doc=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v||d}catch(_){return d}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
 let THU=doc('tlgv_chia_thu',['tool','soan','sgk']),RONG=doc('tlgv_chia_rong',{}),ds=[],keos=[],dangVe=false;
 const PROP=['left','width','right','top','bottom','height','position','inset'];
 const xoa=e=>{if(!e||!e._chia)return;PROP.forEach(p=>e.style.removeProperty(p));e._chia=0};
 const mo=()=>document.getElementById('gio-modal');
 function ve(){if(dangVe)return;dangVe=true;try{
  const l=document.getElementById('labm');if(l&&mo()&&!l.classList.contains('labm-trai'))l.classList.add('labm-trai');   /* mô phỏng mở từ khung công cụ → vào khung công cụ */
  {const ov=document.getElementById('gio-ovl'),lt=document.getElementById('labm');if(ov)ov.style.visibility=(lt&&lt.classList.contains('labm-trai')&&getComputedStyle(lt).display!=='none')?'hidden':''}   /* mô phỏng đang mở trong khung công cụ → ẩn tạm danh sách mô phỏng */
  const co=THU.filter(k=>{const e=KHUNG[k].el();return e&&B.contains(e)&&getComputedStyle(e).display!=='none'});
  Object.keys(KHUNG).forEach(k=>{if(!co.includes(k))xoa(KHUNG[k].el())});
  ds.forEach(d=>{const t=KHUNG[d].el();if(t){const h=KHUNG[d].tde(t);if(h)h.classList.remove('chia-tde')}});
  keos.forEach(k=>k.remove());keos=[];
  if(!mo()||co.length<2||hep()){B.classList.remove('chia3');co.forEach(k=>xoa(KHUNG[k].el()));ds=[];return}
  B.classList.add('chia3');ds=co;const key=co.join('|');let fr=RONG[key];if(!Array.isArray(fr)||fr.length!==co.length)fr=co.map(()=>1/co.length);RONG[key]=fr;
  let x=0;co.forEach((k,i)=>{const e=KHUNG[k].el(),w=fr[i]*W();e._chia=1;const s=e.style;s.setProperty('position','fixed','important');s.setProperty('inset','auto','important');s.setProperty('top','0','important');s.setProperty('bottom','0','important');s.setProperty('height','auto','important');s.setProperty('right','auto','important');s.setProperty('left',x+'px','important');s.setProperty('width',w+'px','important');
   const h=KHUNG[k].tde(e);if(h){h.classList.add('chia-tde');if(!h._chia){h._chia=1;h.title=(h.title?h.title+' · ':'')+'Kéo thanh này sang trái / phải để đổi chỗ khung';h.addEventListener('pointerdown',e2=>keoKhung(e2,h))}}
   x+=w;if(i<co.length-1){const d=document.createElement('div');d.className='chia-keo';d.style.left=x+'px';d.title='Kéo để đổi độ rộng';B.appendChild(d);keos.push(d);ganKeo(d,i)}});
 }finally{dangVe=false}}
 function datViTri(){const fr=RONG[ds.join('|')];if(!fr)return;let x=0;ds.forEach((k,i)=>{const e=KHUNG[k].el();if(!e)return;const w=fr[i]*W();e.style.setProperty('left',x+'px','important');e.style.setProperty('width',w+'px','important');x+=w;if(keos[i])keos[i].style.left=x+'px'})}
 function ganKeo(d,i){d.addEventListener('pointerdown',e=>{e.preventDefault();d.setPointerCapture(e.pointerId);d.classList.add('keo');B.classList.add('chia-dang');
   const key=ds.join('|'),fr=RONG[key].slice(),trai=fr.slice(0,i).reduce((a,b)=>a+b,0),tong=fr[i]+fr[i+1];
   const mv=ev=>{let f=ev.clientX/W()-trai;f=Math.max(.15,Math.min(tong-.15,f));fr[i]=f;fr[i+1]=tong-f;RONG[key]=fr;datViTri()};
   const up=()=>{d.classList.remove('keo');B.classList.remove('chia-dang');d.removeEventListener('pointermove',mv);ghi('tlgv_chia_rong',RONG);window.dispatchEvent(new Event('resize'))};
   d.addEventListener('pointermove',mv);d.addEventListener('pointerup',up,{once:true});d.addEventListener('pointercancel',up,{once:true})})}
 function keoKhung(e,h){if(!B.classList.contains('chia3')||e.button>0)return;if(e.target.closest('button,input,select,a,label,textarea,[data-sgkpdf]'))return;
  const k=ds.find(z=>{const el=KHUNG[z].el();return el&&el.contains(h)});if(!k)return;e.preventDefault();
  let ma=document.getElementById('chia-ma');if(!ma){ma=document.createElement('div');ma.id='chia-ma';B.appendChild(ma)}
  const x0=e.clientX;let dich=null;B.classList.add('chia-dang');
  const vt=()=>{let x=0;return ds.map((z,i)=>{const w=RONG[ds.join('|')][i]*W(),r={k:z,l:x,w};x+=w;return r})};
  const mv=ev=>{if(Math.abs(ev.clientX-x0)<12)return;const R=vt(),o=R.find(r=>ev.clientX>=r.l&&ev.clientX<r.l+r.w);if(!o||o.k===k){ma.style.display='none';dich=null;return}dich=o.k;ma.style.display='block';ma.style.left=o.l+'px';ma.style.width=o.w+'px'};
  const up=()=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);ma.style.display='none';B.classList.remove('chia-dang');
   if(dich){const a=THU.indexOf(k),b=THU.indexOf(dich);if(a>=0&&b>=0){THU[a]=dich;THU[b]=k;ghi('tlgv_chia_thu',THU);const key=ds.join('|'),fr=RONG[key],ia=ds.indexOf(k),ib=ds.indexOf(dich);if(fr){[fr[ia],fr[ib]]=[fr[ib],fr[ia]];const nk=THU.filter(z=>ds.includes(z)).join('|');RONG[nk]=fr;ghi('tlgv_chia_rong',RONG)}ve();window.dispatchEvent(new Event('resize'))}}};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)}
 let hen=0;const henVe=()=>{if(dangVe)return;clearTimeout(hen);hen=setTimeout(ve,40)};
 let sig0='';const sig=()=>{const l=document.getElementById('labm'),o=document.getElementById('gio-ovl'),s=document.getElementById('sgk-p');return [!!mo(),!!o,l?(l.className+(l.style.display||'')):'',B.classList.contains('sgk-chia'),!!s].join(',')};
 new MutationObserver(()=>{const s=sig();if(s===sig0)return;sig0=s;henVe()}).observe(B,{childList:true,attributes:true,attributeFilter:['class']});
 addEventListener('resize',()=>{if(!B.classList.contains('chia-dang'))henVe()});
 window.TLGV_CHIA={ve};
})();
