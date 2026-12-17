/* Đấu trường mở rộng: sảnh nhiều chế độ – Hành trình chinh phục – Đấu trường tuần – Nhiệm vụ – Thành tích – Thể lệ */
(function(){'use strict';
 const $=s=>document.querySelector(s),es=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const ST=window.store||{get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 const khoaHS=()=>{try{const c=window.conDangChon&&conDangChon();return c&&c.i!=null?'c'+c.i:'me'}catch(e){return 'me'}};
 const DL=()=>{const all=ST.get('dtTT',{})||{},k=khoaHS();const d=all[k]||{};d.xp=d.xp||0;d.kc=d.kc||0;d.tran=d.tran||0;d.thang=d.thang||0;d.dung=d.dung||0;d.ngay=d.ngay||[];d.hh=d.hh||{};d.ht=d.ht||{};d.tuan=d.tuan||{};d.nv=d.nv||{};return d};
 const luu=d=>{const all=ST.get('dtTT',{})||{};all[khoaHS()]=d;ST.set('dtTT',all)};
 const homNay=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
 const capDo=xp=>Math.floor(Math.sqrt(xp/120))+1,xpCap=c=>120*(c-1)*(c-1);
 const DANH=['Tân binh','Học trò chăm','Chiến binh','Hiệp sĩ tri thức','Cao thủ','Đại cao thủ','Kiện tướng','Huyền thoại'];
 const danhHieu=c=>DANH[Math.min(DANH.length-1,Math.floor((c-1)/2))];
 /* ---- tuần học: tính từ 5/9 của năm học hiện tại ---- */
 const dauNam=()=>{const t=new Date(),y=t.getMonth()>=7?t.getFullYear():t.getFullYear()-1;return new Date(y,8,5)};
 const tuanSo=d=>Math.max(1,Math.floor(((d||new Date())-dauNam())/(7*864e5))+1);
 const chuoiNgay=d=>{const s=new Set(d.ngay);let n=0;const t=new Date();for(;;){const k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');if(s.has(k)){n++;t.setDate(t.getDate()-1)}else break}return n};
 /* ---- nhiệm vụ hằng ngày ---- */
 const NV=[['tran','Hoàn thành 1 trận đấu',1,5],['dung','Trả lời đúng 15 câu',15,5],['thang','Giành hạng nhất 1 trận',1,8],['ht','Chinh phục 1 chặng Hành trình',1,8],['tuan','Tham gia Đấu trường tuần',1,6]];
 const nvHom=d=>{const h=homNay();if(d.nv.ngay!==h)d.nv={ngay:h,tran:0,dung:0,thang:0,ht:0,tuan:0,nhan:{}};return d.nv};
 /* ---- huy hiệu ---- */
 const HH=[['dau','🎖','Trận đầu tiên','Hoàn thành trận đấu đầu tiên',d=>d.tran>=1],['t10','🏅','Chiến binh bền bỉ','Hoàn thành 10 trận',d=>d.tran>=10],['t50','🎗','Đấu sĩ lão luyện','Hoàn thành 50 trận',d=>d.tran>=50],['v1','🏆','Nhà vô địch','Giành hạng nhất lần đầu',d=>d.thang>=1],['v10','👑','Ông vua đấu trường','10 lần hạng nhất',d=>d.thang>=10],
  ['d100','💯','Trăm câu đúng','Tổng cộng 100 câu đúng',d=>d.dung>=100],['d500','📚','Kho tri thức','Tổng cộng 500 câu đúng',d=>d.dung>=500],['hoanhao','✨','Hoàn hảo','Đúng 100% trong một trận (ít nhất 10 câu)',d=>!!d.hh.hoanhao],['chuoi10','🔥','Lửa bùng cháy','10 câu đúng liên tiếp trong một trận',d=>!!d.hh.chuoi10],
  ['ngay3','📅','Chăm chỉ','Thi 3 ngày liên tiếp',d=>chuoiNgay(d)>=3||!!d.hh.ngay3],['ngay7','🌟','Bền bỉ cả tuần','Thi 7 ngày liên tiếp',d=>chuoiNgay(d)>=7||!!d.hh.ngay7],['ht5','🗺','Nhà thám hiểm','Chinh phục 5 chặng Hành trình',d=>Object.values(d.ht).reduce((s,m)=>s+Object.keys(m).length,0)>=5],['sao3','⭐','Ba sao trọn vẹn','Đạt 3 sao ở một chặng',d=>Object.values(d.ht).some(m=>Object.values(m).some(v=>v>=3))],['tuan90','🥇','Cao thủ tuần','Đạt từ 90% ở Đấu trường tuần',d=>!!d.hh.tuan90]];
 /* ---- chế độ đang chơi ---- */
 let CHE=null;
 function lopMon(){return {lop:+($('#dt-lop')||{}).value||0,mon:($('#dt-mon')||{}).value||''}}
 function chonPill(g,v){const b=document.querySelector(`#t-dt .dt-pill[data-g="${g}"][data-v="${v}"]`);if(b&&!b.classList.contains('on'))b.click()}
 /* chạy trận với bộ câu riêng (giữ nguyên lõi thi đấu) */
 function chayVoiPool(lay,che){const goc=window.gTaoPool;window.gTaoPool=function(){return lay(goc,arguments)};CHE=che;try{window.dtStart()}finally{window.gTaoPool=goc;const g=window.dtxG&&window.dtxG();if(!(g&&g.dtm))CHE=null}}
 /* ---- hành trình: mỗi chặng = một chủ đề/chương ---- */
 function dsChang(lop,mon){let P=[];try{P=phangBai(lop,mon)}catch(e){}const C=[];P.forEach((b,i)=>{let c=C.find(x=>x.ci===b.ci);if(!c){c={ci:b.ci,ten:b.cd||('Chủ đề '+(C.length+1)),dau:i,cuoi:i,nb:0};C.push(c)}c.cuoi=i;c.nb++});return C}
 function choiChang(k){const {lop,mon}=lopMon(),C=dsChang(lop,mon),c=C[k];if(!c)return;chonPill('ph','5');
  chayVoiPool((goc,a)=>{const bd=window.baiDangHoc;window.baiDangHoc=()=>({i:c.cuoi});try{const r=goc(lop,mon,'chuong',a[3]);r.note='Hành trình · '+c.ten;return r}finally{window.baiDangHoc=bd}},{loai:'ht',lop,mon,ci:String(c.ci),ten:c.ten})}
 /* ---- đấu trường tuần: bộ 20 câu cố định theo tuần ---- */
 const bam=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
 function choiTuan(){const {lop,mon}=lopMon(),w=tuanSo();chonPill('ph','10');
  chayVoiPool((goc,a)=>{const r=goc(lop,mon,'nam',400);r.pool=locCau(r.pool.map(q=>[bam(w+'|'+lop+'|'+mon+'|'+q.q),q]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])).slice(0,20);r.note='Đấu trường tuần '+w;return r},{loai:'tuan',lop,mon,w})}
 /* ---- ghi nhận sau mỗi trận ---- */
 function ghiNhan(kq){const d=DL(),nv=nvHom(d),moi=[],cu=new Set(HH.filter(h=>h[4](d)).map(h=>h[0]));
  const tl=kq.lam?kq.dung/kq.lam:0,xp=kq.dung*10+(kq.hang===1?50:kq.hang===2?25:kq.hang===3?15:0)+(tl>=.9&&kq.lam>=10?30:0),kc=1+(kq.hang===1?2:0);
  d.xp+=xp;d.kc+=kc;d.tran++;if(kq.hang===1)d.thang++;d.dung+=kq.dung;const h=homNay();if(!d.ngay.includes(h))d.ngay.push(h);d.ngay=d.ngay.slice(-60);
  if(tl===1&&kq.lam>=10)d.hh.hoanhao=1;if(kq.chuoiMax>=10)d.hh.chuoi10=1;if(chuoiNgay(d)>=3)d.hh.ngay3=1;if(chuoiNgay(d)>=7)d.hh.ngay7=1;
  nv.tran++;nv.dung+=kq.dung;if(kq.hang===1)nv.thang++;let them='';
  if(kq.che&&kq.che.loai==='ht'){const k=kq.che.lop+'|'+kq.che.mon,sao=tl>=.9?3:tl>=.75?2:tl>=.6?1:0;d.ht[k]=d.ht[k]||{};const cu2=d.ht[k][kq.che.ci]||0;if(sao>cu2)d.ht[k][kq.che.ci]=sao;if(sao>0)nv.ht++;
   them=sao?`<div class="dtx-sao">${'⭐'.repeat(sao)}${'☆'.repeat(3-sao)}</div><div>Đã chinh phục chặng <b>${es(kq.che.ten)}</b>${sao<3?' – đúng từ 90% để đạt 3 sao':''}</div>`:`<div>Chưa vượt qua chặng <b>${es(kq.che.ten)}</b> – cần đúng từ 60% số câu. Thử lại nhé!</div>`}
  if(kq.che&&kq.che.loai==='tuan'){const k=kq.che.w+'|'+kq.che.lop+'|'+kq.che.mon,o=d.tuan[k];if(!o||kq.dung>o.dung||kq.dung===o.dung&&kq.tsum<o.tsum)d.tuan[k]={dung:kq.dung,lam:kq.lam,tsum:Math.round(kq.tsum),ngay:h};nv.tuan++;if(tl>=.9&&kq.lam>=10)d.hh.tuan90=1;
   them=`<div>Đấu trường tuần ${kq.che.w}: <b>${kq.dung}/${kq.lam}</b> câu đúng · kết quả tốt nhất tuần được lưu lại</div>`}
  HH.forEach(x=>{if(!cu.has(x[0])&&x[4](d))moi.push(x)});luu(d);
  const c=capDo(d.xp),lenCap=capDo(d.xp-xp)<c;
  return `<div class="dtx-thuong"><div class="dtx-th1">🎁 +${xp} điểm kinh nghiệm · +${kc} 💎</div>${lenCap?`<div class="dtx-len">⬆️ Lên cấp ${c}: ${danhHieu(c)}!</div>`:''}${them}${moi.length?`<div class="dtx-hhm">Huy hiệu mới: ${moi.map(x=>x[1]+' '+x[2]).join(' · ')}</div>`:''}</div>`}
 function boc(){if(!window.dtKet||window.dtKet._dtx)return!!window.dtKet;
  const gk=window.dtKet;window.dtKet=function(){const G=(typeof window.dtxG==='function'?window.dtxG():{})||{};let kq=null;try{if(G.dtm&&G.me&&G.me.lam>0){const ds=[{toi:1,dung:G.me.dung,tsum:G.me.tsum}].concat((G.bots||[]).map(b=>({dung:b.dung,tsum:b.tsum})));kq={dung:G.me.dung,lam:G.me.lam,tsum:G.me.tsum||0,chuoiMax:G.me.chuoiMax||G.me.chuoi||0,che:CHE};const sx=window.dtXep||((a,b)=>b.dung-a.dung||(a.tsum||0)-(b.tsum||0));kq.hang=0}}catch(e){}
   const r=gk.apply(this,arguments);
   try{if(kq){const G2=window.dtxG()||G,ds=[{toi:1,dung:kq.dung,tsum:kq.tsum}].concat((G2.bots||[]).map(b=>({dung:b.dung,tsum:b.tsum}))).sort((a,b)=>b.dung-a.dung||(a.tsum||0)-(b.tsum||0));kq.hang=ds.findIndex(x=>x.toi)+1;const h=ghiNhan(kq);const q=$('#gm-q');if(q)q.insertAdjacentHTML('afterbegin',h);veSanh()}}catch(e){console.warn(e)}CHE=null;return r};window.dtKet._dtx=1;
  const gt=window.dtTraLoi;if(gt&&!gt._dtx){window.dtTraLoi=function(){const r=gt.apply(this,arguments);try{const G=window.dtxG();if(G&&G.me)G.me.chuoiMax=Math.max(G.me.chuoiMax||0,G.me.chuoi||0)}catch(e){}return r};window.dtTraLoi._dtx=1}
  const gs=window.dtStart;if(gs&&!gs._dtx){window.dtStart=function(){const gp=window.gTaoPool;window.gTaoPool=function(){const r=gp.apply(this,arguments);try{if(r&&r.pool)r.pool=locCau(r.pool)}catch(e){}return r};try{return gs.apply(this,arguments)}finally{window.gTaoPool=gp}};window.dtStart._dtx=1}
  return true}

 /* ================= CHUẨN HOÁ & LOẠI CÂU TRÙNG / QUÁ GIỐNG ================= */
 const boDau=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 const sach=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
 const mau=q=>boDau(q).replace(/\d+(?:[.,]\d+)?/g,'#').replace(/[^a-z#+\-×x:=<>?/ ]/g,' ').replace(/\s+/g,' ').trim();
 const tu=q=>new Set(boDau(q).replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>1));
 const giong=(A,B)=>{if(!A.size||!B.size)return 0;let c=0;A.forEach(w=>{if(B.has(w))c++});return c/(A.size+B.size-c)};
 function hopLe(it){if(!it||!sach(it.q)||!Array.isArray(it.mc))return false;const mc=it.mc.map(sach);if(mc.length<2||new Set(mc.map(boDau)).size!==mc.length)return false;if(!mc.includes(sach(it.right)))return false;return true}
 function locCau(pool){const out=[],dem={},bt=[];pool.forEach(it0=>{if(!hopLe(it0))return;const it=Object.assign({},it0,{q:sach(it0.q),mc:it0.mc.map(sach),right:sach(it0.right)});
   const m=mau(it.q),k=m+'|'+boDau(it.right);if(dem[k])return;/* cùng dạng và cùng đáp án → trùng */
   const T=tu(it.q),gan=bt.some(o=>giong(T,o.T)>=.85&&(o.m===m||boDau(o.r)===boDau(it.right)));if(gan)return;/* lời đề gần như y hệt */
   const nm=Object.keys(dem).filter(x=>x.startsWith(m+'|')).length;if(nm>=3)return;/* mỗi dạng tối đa 3 câu (khác số) */
   dem[k]=1;bt.push({T,m,r:it.right});out.push(it)});
  /* xếp xen kẽ: hai câu cùng dạng không đứng gần nhau */
  const nhom={};out.forEach(it=>{const m=mau(it.q);(nhom[m]=nhom[m]||[]).push(it)});const keys=Object.keys(nhom),kq=[];let gan2=[];
  while(kq.length<out.length){keys.sort((a,b)=>nhom[b].length-nhom[a].length);const k=keys.find(x=>nhom[x].length&&!gan2.includes(x))||keys.find(x=>nhom[x].length);kq.push(nhom[k].shift());gan2.push(k);if(gan2.length>3)gan2.shift()}return kq}
 window.dtxLocCau=locCau;
 /* ================= GIAO DIỆN SẢNH ================= */
 const CSS=`#dtx{margin-bottom:12px}#dtx .dtx-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:#fff;border-radius:16px;padding:10px 14px;box-shadow:0 4px 14px rgba(76,29,149,.12);margin-bottom:12px}
 #dtx .dtx-av{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#fbbf24,#f472b6);display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 0 0 3px #fff,0 0 0 5px #a78bfa}
 #dtx .dtx-cap{flex:1;min-width:180px}#dtx .dtx-cap b{color:#4c1d95}#dtx .dtx-xp{height:10px;border-radius:999px;background:#ede9fe;overflow:hidden;margin-top:4px}#dtx .dtx-xp span{display:block;height:100%;background:linear-gradient(90deg,#8b5cf6,#ec4899);border-radius:999px}
 #dtx .dtx-chip{display:inline-flex;align-items:center;gap:5px;background:#f5f3ff;border:1px solid #ddd6fe;border-radius:999px;padding:5px 12px;font-weight:800;color:#4c1d95}
 #dtx .dtx-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
 #dtx .dtx-m{position:relative;cursor:pointer;border:0;border-radius:18px;padding:16px 14px 14px;text-align:left;color:#fff;min-height:118px;box-shadow:0 8px 20px rgba(0,0,0,.16);transition:transform .12s,box-shadow .12s;overflow:hidden}
 #dtx .dtx-m:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(0,0,0,.2)}#dtx .dtx-m.on{outline:3px solid #f3d98b;outline-offset:2px}
 #dtx .dtx-m .ic{font-size:34px;line-height:1}#dtx .dtx-m b{display:block;font-size:17px;margin-top:6px}#dtx .dtx-m small{display:block;opacity:.9;font-size:12.5px;margin-top:3px;line-height:1.35}
 #dtx .dtx-m .bd{position:absolute;top:10px;right:10px;background:rgba(255,255,255,.95);color:#be185d;border-radius:999px;font-size:11px;font-weight:900;padding:2px 8px}
 #dtx .m1{background:linear-gradient(135deg,#6c74d6,#9a6fd0)}#dtx .m2{background:linear-gradient(135deg,#3f9fbf,#4fb38a)}#dtx .m3{background:linear-gradient(135deg,#4a6fc0,#7a6ad0)}#dtx .m4{background:linear-gradient(135deg,#e8984f,#e07b6a)}#dtx .m5{background:linear-gradient(135deg,#3f9e92,#5dbb9f)}
 #dtx .dtx-pn{background:#fff;border-radius:18px;padding:16px;margin-top:12px;box-shadow:0 4px 14px rgba(0,0,0,.08)}#dtx .dtx-pn h3{margin:0 0 6px;color:#4c1d95}
 #dtx .dtx-map{position:relative;display:flex;flex-direction:column;gap:6px;padding:10px 0;background:linear-gradient(180deg,#e0f2fe,#ecfccb);border-radius:16px}
 #dtx .dtx-st{display:flex;align-items:center;gap:12px;padding:6px 18px}#dtx .dtx-st:nth-child(even){flex-direction:row-reverse;text-align:right}
 #dtx .dtx-nd{flex:0 0 74px;height:74px;border-radius:50%;border:0;cursor:pointer;font-size:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#fff,#bae6fd 45%,#0284c7);box-shadow:0 6px 0 #075985,0 10px 18px rgba(2,132,199,.35);color:#0c4a6e;font-weight:900}
 #dtx .dtx-nd.xong{background:radial-gradient(circle at 35% 30%,#fff,#fde68a 45%,#f59e0b);box-shadow:0 6px 0 #b45309,0 10px 18px rgba(245,158,11,.35)}#dtx .dtx-nd.khoa{background:radial-gradient(circle at 35% 30%,#fff,#e2e8f0 45%,#94a3b8);box-shadow:0 6px 0 #64748b;cursor:not-allowed;opacity:.8}
 #dtx .dtx-nd.hien{animation:dtxNhay 1.2s ease-in-out infinite}@keyframes dtxNhay{50%{transform:translateY(-6px) scale(1.05)}}#dtx .dtx-nd small{font-size:11px;letter-spacing:1px}
 #dtx .dtx-st .tt{flex:1;min-width:0}#dtx .dtx-st .tt b{color:#0c4a6e}#dtx .dtx-st .tt div{font-size:12.5px;color:#475569}
 #dtx .dtx-wk{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:10px}#dtx .dtx-w{border-radius:12px;padding:8px;text-align:center;background:#f1f5f9;font-size:12.5px}#dtx .dtx-w.nay{background:linear-gradient(135deg,#1e3a8a,#6d28d9);color:#fff}#dtx .dtx-w.co{background:#dcfce7}
 #dtx .dtx-go{border:0;border-radius:14px;padding:12px 22px;font-size:17px;font-weight:900;color:#fff;background:linear-gradient(135deg,#f0974f,#e0705f);cursor:pointer;box-shadow:0 4px 0 #b0503f}
 #dtx .dtx-nv{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px dashed #e2e8f0}#dtx .dtx-nv .pg{flex:1}#dtx .dtx-nv .pg .bar{height:8px;background:#f1f5f9;border-radius:999px;overflow:hidden;margin-top:4px}#dtx .dtx-nv .pg .bar span{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#84cc16)}
 #dtx .dtx-hh{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:8px}#dtx .dtx-h{border-radius:14px;padding:10px;text-align:center;background:#fefce8;border:1px solid #fde68a}#dtx .dtx-h.chua{filter:grayscale(1);opacity:.45;background:#f8fafc;border-color:#e2e8f0}#dtx .dtx-h i{font-style:normal;font-size:30px;display:block}#dtx .dtx-h b{font-size:13px;display:block}#dtx .dtx-h small{font-size:11px;color:#64748b}
 #dtx .dtx-tb{width:100%;border-collapse:collapse;margin-top:8px;font-size:14px}#dtx .dtx-tb td,#dtx .dtx-tb th{padding:6px 8px;border-bottom:1px solid #f1f5f9;text-align:left}
 #game .dtx-thuong{background:linear-gradient(135deg,rgba(251,191,36,.22),rgba(236,72,153,.22));border:2px solid #fbbf24;border-radius:16px;padding:10px 14px;margin:0 auto 12px;max-width:620px;font-size:.5em;text-align:center;color:#fff}#game .dtx-th1{font-weight:900;font-size:1.25em;color:#fde047}#game .dtx-len{font-weight:900;color:#a7f3d0}#game .dtx-hhm{margin-top:4px;color:#fbcfe8;font-weight:800}#game .dtx-sao{font-size:1.6em;letter-spacing:4px}
 /* giao diện thi đấu dịu mắt */
 #t-dt .dt-hero{background:linear-gradient(135deg,#33789c,#4598ad 60%,#62b5a6)!important}
 #t-dt .dt-go{background:linear-gradient(135deg,#f0974f,#e0705f)!important;box-shadow:0 5px 0 #a8645a,0 8px 18px rgba(176,80,63,.28)!important}
 #t-dt .dt-pill.on{background:#3c8aa6!important;border-color:#3c8aa6!important;color:#fff!important}
 #game.ar{background:linear-gradient(165deg,#1d4b6c 0%,#246a7e 55%,#2c8486 100%)!important}
 #game.ar .go div{box-shadow:0 3px 0 rgba(0,0,0,.18)!important}
 #game.ar .go div:nth-child(1){background:#d65a72!important}#game.ar .go div:nth-child(2){background:#4d84d2!important}#game.ar .go div:nth-child(3){background:#d4a43a!important}#game.ar .go div:nth-child(4){background:#4fa86a!important}
 #game.ar .go div.ok{background:#36b062!important;outline:3px solid rgba(255,255,255,.85)!important}#game.ar .go div.wrong{background:#a84f4f!important}
 #game.ar .gbxh,#game.ar .gb{background:rgba(255,255,255,.07)!important}#game.ar .gb.toi{background:#f2d983!important;color:#1f2937!important}
 #game.ar .gt.gan{color:#ffc56b!important;animation:none!important}
 #game.ar .dt-dem{color:#ffd86b!important}
 #game.ar .gkq.dung{background:rgba(54,176,98,.38)!important}#game.ar .gkq.sai{background:rgba(168,79,79,.38)!important}
 @media (max-width:640px){#dtx .dtx-st{padding:6px 8px}#dtx .dtx-nd{flex-basis:60px;height:60px;font-size:24px}}`;
 let PN='td';
 function veSanh(){const el=$('#dtx');if(!el)return;const d=DL(),c=capDo(d.xp),a=xpCap(c),b=xpCap(c+1),nv=nvHom(d),st=chuoiNgay(d);const {lop,mon}=lopMon(),C=dsChang(lop,mon),htm=d.ht[lop+'|'+mon]||{},xong=C.filter(x=>htm[x.ci]).length,w=tuanSo(),tw=d.tuan[w+'|'+lop+'|'+mon];
  const nvXong=NV.filter(x=>(nv[x[0]]||0)>=x[2]&&!nv.nhan[x[0]]).length;
  el.querySelector('.dtx-bar').innerHTML=`<div class="dtx-av">🦸</div><div class="dtx-cap"><div><b>Cấp ${c} · ${danhHieu(c)}</b> <span class="note">${d.xp-a}/${b-a} điểm kinh nghiệm tới cấp ${c+1}</span></div><div class="dtx-xp"><span style="width:${Math.min(100,(d.xp-a)/(b-a)*100)}%"></span></div></div><span class="dtx-chip" title="Kim cương: nhận khi thi đấu và hoàn thành nhiệm vụ">💎 ${d.kc}</span><span class="dtx-chip" title="Số ngày thi liên tiếp">🔥 ${st} ngày</span><span class="dtx-chip" title="Số trận đã thi / số lần hạng nhất">⚔️ ${d.tran} · 🏆 ${d.thang}</span><button type="button" class="btn sec" data-dtx="tl">📜 Thể lệ</button>`;
  const M=[['td','m1','⚔️','Thách đấu','Thi tính giờ cùng đối thủ – ai đúng nhiều, nhanh hơn sẽ thắng',''],['ht','m2','🗺','Hành trình chinh phục','Vượt từng chặng theo chủ đề đang học, sưu tầm sao',C.length?xong+'/'+C.length:''],['tuan','m3','📅','Đấu trường tuần','Bộ 20 câu cố định mỗi tuần – lưu kết quả tốt nhất',tw?'Đã thi':'Tuần '+w],['nv','m4','🎯','Nhiệm vụ hằng ngày','Hoàn thành để nhận kim cương 💎',nvXong?nvXong+' quà':''],['thanh','m5','🏅','Thành tích','Cấp độ, huy hiệu, lịch sử thi','']];
  el.querySelector('.dtx-modes').innerHTML=M.map(m=>`<button type="button" class="dtx-m ${m[1]}${PN===m[0]?' on':''}" data-dtx-m="${m[0]}"><span class="ic">${m[2]}</span><b>${m[3]}</b><small>${m[4]}</small>${m[5]?`<span class="bd">${m[5]}</span>`:''}</button>`).join('');
  const pn=el.querySelector('.dtx-pn'),grid=$('#t-dt .dt-grid');if(grid)grid.style.display=PN==='td'?'':'none';pn.style.display=PN==='td'?'none':'';
  if(PN==='ht'){const mo=k=>k===0||htm[C[k-1].ci];pn.innerHTML=`<h3>🗺 Hành trình chinh phục – ${es(mon)} lớp ${lop}</h3><p class="note">Mỗi chặng là một chủ đề trong chương trình. Đúng từ 60% để qua chặng (1 sao), 75% được 2 sao, 90% được 3 sao. Qua chặng trước mới mở chặng sau. Đổi lớp/môn ở mục Thách đấu.</p>`+
    (C.length?`<div class="dtx-map">${C.map((c2,k)=>{const s=htm[c2.ci]||0,m2=mo(k),hien=m2&&!s&&(k===0||htm[C[k-1].ci]);return `<div class="dtx-st"><button type="button" class="dtx-nd ${s?'xong':m2?'':'khoa'}${hien?' hien':''}" ${m2?`data-dtx-ch="${k}"`:'disabled'} title="${m2?'Bắt đầu chặng':'Chưa mở – hãy vượt chặng trước'}">${s?'🏝':m2?'⛵':'🔒'}<small>${s?'⭐'.repeat(s):k+1}</small></button><div class="tt"><b>Chặng ${k+1}: ${es(c2.ten)}</b><div>${c2.nb} bài · ${s?'Đã đạt '+s+' sao':m2?'Sẵn sàng chinh phục':'Đang khoá'}</div></div></div>`}).join('')}</div>`:'<p>Môn này chưa có danh sách chủ đề.</p>')}
  else if(PN==='tuan'){const ds=[];for(let k=Math.max(1,w-11);k<=w;k++)ds.push(k);pn.innerHTML=`<h3>📅 Đấu trường tuần ${w} – ${es(mon)} lớp ${lop}</h3><p class="note">Mỗi tuần có một bộ 20 câu cố định (trong phạm vi đã học từ đầu năm tới bài đang học), làm trong 10 phút. Có thể thi nhiều lần, máy lưu kết quả tốt nhất: nhiều câu đúng hơn, bằng nhau thì nhanh hơn. Bộ câu đổi vào đầu mỗi tuần.</p>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:8px 0"><button type="button" class="dtx-go" data-dtx="tuan">🚀 CHINH PHỤC TUẦN ${w}</button>${tw?`<span class="dtx-chip">Tốt nhất tuần này: ${tw.dung}/${tw.lam} câu · ${tw.tsum} giây</span>`:'<span class="note">Tuần này em chưa thi.</span>'}</div>
    <div class="dtx-wk">${ds.reverse().map(k=>{const o=d.tuan[k+'|'+lop+'|'+mon];return `<div class="dtx-w ${k===w?'nay':o?'co':''}"><b>Tuần ${k}</b><div>${o?o.dung+'/'+o.lam+' câu đúng':k===w?'Đang mở':'Chưa thi'}</div></div>`}).join('')}</div><p class="note" style="margin-top:8px">Bảng xếp hạng toàn trường/toàn quốc cần đồng bộ máy chủ; hiện kết quả được lưu trên thiết bị của em.</p>`}
  else if(PN==='nv'){pn.innerHTML=`<h3>🎯 Nhiệm vụ hôm nay</h3><p class="note">Nhiệm vụ làm mới mỗi ngày. Hoàn thành rồi bấm “Nhận quà” để lấy kim cương.</p>`+NV.map(x=>{const v=Math.min(x[2],nv[x[0]]||0),ok=v>=x[2],da=nv.nhan[x[0]];return `<div class="dtx-nv"><span style="font-size:24px">${ok?'✅':'🎯'}</span><div class="pg"><b>${x[1]}</b> <span class="note">${v}/${x[2]}</span><div class="bar"><span style="width:${v/x[2]*100}%"></span></div></div>${da?'<span class="dtx-chip">Đã nhận</span>':ok?`<button type="button" class="btn" data-dtx-nhan="${x[0]}">🎁 Nhận ${x[3]} 💎</button>`:`<span class="note">+${x[3]} 💎</span>`}</div>`}).join('')}
  else if(PN==='thanh'){const co=HH.filter(h=>h[4](d)).length,ls=Object.keys(d.tuan).map(k=>[k.split('|'),d.tuan[k]]).sort((a,b)=>+b[0][0]-+a[0][0]).slice(0,8);
   pn.innerHTML=`<h3>🏅 Thành tích</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="dtx-chip">Cấp ${c}: ${danhHieu(c)}</span><span class="dtx-chip">⚔️ ${d.tran} trận</span><span class="dtx-chip">🏆 ${d.thang} lần hạng nhất</span><span class="dtx-chip">✅ ${d.dung} câu đúng</span><span class="dtx-chip">🔥 ${st} ngày liên tiếp</span><span class="dtx-chip">🎖 ${co}/${HH.length} huy hiệu</span></div>
    <div class="dtx-hh">${HH.map(h=>`<div class="dtx-h${h[4](d)?'':' chua'}"><i>${h[1]}</i><b>${h[2]}</b><small>${h[3]}</small></div>`).join('')}</div>${ls.length?`<h3 style="margin-top:14px">📅 Kết quả Đấu trường tuần</h3><table class="dtx-tb"><tr><th>Tuần</th><th>Môn – lớp</th><th>Câu đúng</th><th>Thời gian</th></tr>${ls.map(([k,o])=>`<tr><td>${k[0]}</td><td>${es(k[2])} ${k[1]}</td><td><b>${o.dung}</b>/${o.lam}</td><td>${o.tsum} giây</td></tr>`).join('')}</table>`:''}`}}
 function theLe(){const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:12px';
  w.innerHTML=`<div style="background:#fff;border-radius:18px;max-width:640px;width:100%;max-height:90vh;overflow:auto;padding:18px 20px;box-shadow:0 20px 50px rgba(0,0,0,.3)"><h3 style="margin:0 0 8px;color:#4c1d95">📜 Thể lệ Đấu trường tri thức</h3><ul style="line-height:1.6;padding-left:18px">
   <li><b>Thách đấu:</b> thi trong thời gian đã chọn cùng các đối thủ luyện tập. Trả lời xong sang câu mới ngay. Xếp hạng theo số câu đúng; bằng nhau thì ai trả lời nhanh hơn đứng trên.</li>
   <li><b>Hành trình chinh phục:</b> mỗi chặng là một chủ đề. Đúng ≥ 60% để qua chặng (1⭐), ≥ 75% (2⭐), ≥ 90% (3⭐). Qua chặng trước mới mở chặng sau.</li>
   <li><b>Đấu trường tuần:</b> mỗi tuần một bộ 20 câu cố định, làm trong 10 phút; thi nhiều lần, lưu kết quả tốt nhất.</li>
   <li><b>Điểm kinh nghiệm:</b> mỗi câu đúng +10; hạng nhất +50, hạng nhì +25, hạng ba +15; đúng từ 90% (ít nhất 10 câu) +30. Đủ điểm sẽ lên cấp và có danh hiệu mới.</li>
   <li><b>Kim cương 💎:</b> +1 mỗi trận, +2 thêm khi hạng nhất, và nhận thêm khi hoàn thành nhiệm vụ hằng ngày.</li>
   <li><b>Huy hiệu:</b> mở khoá khi đạt các mốc (trận đầu, vô địch, 100 câu đúng, chuỗi 10 câu đúng, thi nhiều ngày liên tiếp…).</li>
   <li>Câu hỏi luôn bám đúng phần em đang học. Thi vui, trung thực, không nhờ người khác làm hộ.</li></ul><div style="text-align:right"><button type="button" class="btn">Đã hiểu</button></div></div>`;w.addEventListener('click',e=>{if(e.target===w||e.target.closest('button'))w.remove()});document.body.appendChild(w)}
 function napCSS(){if(document.getElementById('dtx-css'))return;const st=document.createElement('style');st.id='dtx-css';st.textContent=CSS;(document.head||document.documentElement).appendChild(st)}
 function dung(){napCSS();const sec=$('#t-dt');if(!sec||$('#dtx'))return!!$('#dtx');
  const el=document.createElement('div');el.id='dtx';el.innerHTML='<div class="dtx-bar"></div><div class="dtx-modes"></div><div class="dtx-pn" style="display:none"></div>';const hero=sec.querySelector('.dt-hero');(hero?hero:sec.firstChild).insertAdjacentElement(hero?'afterend':'beforebegin',el);
  el.addEventListener('click',e=>{const m=e.target.closest('[data-dtx-m]');if(m){PN=m.dataset.dtxM;veSanh();return}const ch=e.target.closest('[data-dtx-ch]');if(ch){choiChang(+ch.dataset.dtxCh);return}
   const nh=e.target.closest('[data-dtx-nhan]');if(nh){const d=DL(),nv=nvHom(d),x=NV.find(y=>y[0]===nh.dataset.dtxNhan);if(x&&(nv[x[0]]||0)>=x[2]&&!nv.nhan[x[0]]){nv.nhan[x[0]]=1;d.kc+=x[3];luu(d)}veSanh();return}
   const b=e.target.closest('[data-dtx]');if(!b)return;if(b.dataset.dtx==='tl')theLe();else if(b.dataset.dtx==='tuan')choiTuan()});
  ['#dt-lop','#dt-mon','#dt-tiendo'].forEach(s=>{const x=$(s);if(x)x.addEventListener('change',()=>setTimeout(veSanh,50))});
  const nb=document.querySelector('#nav button[data-t="dt"]');if(nb)nb.addEventListener('click',()=>setTimeout(veSanh,80));veSanh();return true}
 napCSS();
 (function thu(n){let a=false,b=false;try{a=boc();b=dung()}catch(e){}if(!a||!b)setTimeout(()=>thu(n+1),n<60?500:2000)})(0);
 /* đồng bộ mọi tài khoản (giáo viên, phụ huynh, khách): mở mục Đấu trường bằng bất kì nút nào cũng dựng lại sảnh nếu bị mất */
 document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-t="dt"],[data-qa="dt"],[data-go="dt"]');if(b)setTimeout(()=>{try{boc();dung();veSanh()}catch(_){}},120)},true);
 try{new MutationObserver(()=>{const s=document.getElementById('t-dt');if(s&&!s.classList.contains('hide')&&!document.getElementById('dtx')){try{dung();veSanh()}catch(_){}}}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class'],childList:true})}catch(_){}
 window.dtxSanh=veSanh;
})();
