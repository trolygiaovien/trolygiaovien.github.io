/* v15.9.150 – GIÁO ÁN ĐIỆN TỬ (.pptx) tương tác: hình vẽ minh hoạ tự vẽ (không chép tranh SGK/mẫu có bản quyền),
   khởi động – mục tiêu – khám phá – luyện tập – vận dụng – dặn dò; câu trắc nghiệm bấm chọn A/B/C/D → trang phản hồi
   Đúng/Chưa đúng có âm thanh, chuyển cảnh mờ dần; lời giảng GV nằm ở Ghi chú. Liên kết "Giáo án điện tử" trong KHBD. */
(function(){
 if(window.TLGV_BG)return;
 const $=s=>document.querySelector(s),F='Arial',sach=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
 const cat=(t,n)=>{t=sach(t);return t.length>n?t.slice(0,n-1)+'…':t};
 const soBai=t=>{const m=String(t||'').match(/Bài\s*(\d+)/i);return m?+m[1]:null};
 const laQT=()=>{try{return typeof laAdmin==='function'&&!!laAdmin()}catch(e){return false}};
 const laPH=()=>{try{return typeof laPhuHuynh==='function'&&laPhuHuynh()}catch(e){return false}};
 const napPptx=()=>window.PptxGenJS?Promise.resolve(window.PptxGenJS):(window._pptxP||(window._pptxP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js';s.onload=()=>res(window.PptxGenJS);s.onerror=()=>{window._pptxP=null;rej(new Error('Không tải được thư viện PowerPoint (kiểm tra mạng).'))};document.head.appendChild(s)})));

 /* ---------- âm thanh tự tổng hợp (WAV) ---------- */
 function wav(notes,vol){const R=22050;let n=0;notes.forEach(x=>n+=Math.round(R*x[1]));const b=new DataView(new ArrayBuffer(44+n*2));
  const w=(o,s)=>{for(let i=0;i<s.length;i++)b.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);
  let o=44;notes.forEach(([f,d,kieu])=>{const m=Math.round(R*d);for(let i=0;i<m;i++){const t=i/R,env=Math.min(1,i/(R*0.01))*Math.exp(-3*t/d);let v=kieu==='buzz'?(Math.sin(2*Math.PI*f*t)>0?1:-1)*0.35:Math.sin(2*Math.PI*f*t)+0.3*Math.sin(4*Math.PI*f*t);b.setInt16(o,Math.max(-1,Math.min(1,v*env*(vol||0.5)))*32767,true);o+=2}});
  return new Uint8Array(b.buffer)}
 const AM={dung:()=>wav([[784,.12],[988,.12],[1175,.12],[1568,.35]],.45),sai:()=>wav([[220,.18,'buzz'],[165,.3,'buzz']],.4),chuc:()=>wav([[523,.1],[659,.1],[784,.1],[1047,.15],[784,.1],[1047,.4]],.45)};

 /* ---------- SVG → PNG ---------- */
 function svgPng(html,W){return new Promise(res=>{try{const s=String(html||'');const m=s.match(/<svg[\s\S]*?<\/svg>/i);if(!m){const im=s.match(/src="(data:image\/(png|jpeg);base64,[^"]+)"/);return res(im?{d:im[1]}:null)}
   let svg=m[0];if(!/xmlns=/.test(svg))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
   const vb=(svg.match(/viewBox="([\d.\s-]+)"/)||[])[1];let w=+((svg.match(/\swidth="([\d.]+)/)||[])[1])||0,h=+((svg.match(/\sheight="([\d.]+)/)||[])[1])||0;if((!w||!h)&&vb){const a=vb.trim().split(/\s+/).map(Number);w=a[2];h=a[3]}if(!w||!h){w=300;h=200}
   const k=(W||900)/w,img=new Image();img.onload=()=>{try{const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);res({d:c.toDataURL('image/png'),r:h/w})}catch(e){res(null)}};img.onerror=()=>res(null);
   img.src='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(svg)))}catch(e){res(null)}})}

 /* ---------- dữ liệu bài ---------- */
 const DUNG=new Set('một số các và của cho với trong theo những được bài em học tập luyện ôn thực hành trải nghiệm sử dụng phần tiết chủ đề'.split(' '));
 function ndKhop(l,m,ten){let nd=[];try{nd=noiDung(l,m)||[]}catch(e){return[]}const n=soBai(ten);
  try{const ids=(typeof BAITOAN!=='undefined'&&BAITOAN[l]&&n!=null&&BAITOAN[l]['Bài '+n])||null;if(m==='Toán'&&ids&&ids.length){const r=nd.filter(x=>x.s&&ids.includes(x.s.id));if(r.length)return r}}catch(e){}
  const kw=String(ten).replace(/^Bài\s*\d+[.:]?\s*/i,'').toLowerCase().split(/[\s,.;:()–-]+/).filter(w=>w.length>1&&!DUNG.has(w));if(!kw.length)return[];
  const can=Math.max(1,Math.ceil(kw.length*0.6));return nd.filter(x=>{const t=String(x.ten||'').toLowerCase();return kw.filter(w=>t.includes(w)).length>=can})}
 async function layGA(l,m,ten){if(laPH()||typeof gaLay!=='function')return null;let ds=null;try{ds=await gaLay(m,l)}catch(e){}if(!Array.isArray(ds)||!ds.length)return null;
  const n=soBai(ten),t=String(ten).toLowerCase().trim();return ds.find(g=>String(g.bai||'').toLowerCase().trim()===t)||(n!=null?ds.find(g=>soBai(g.bai)===n):null)||null}
 /* ===== v15.9.304: TÀI NGUYÊN SỐ CỦA ĐÚNG BÀI – một nguồn chung cho Bài giảng điện tử, KHBD (tichhop.js), Soạn theo tuần =====
    Gom: bài học 3D (bh_*) + mô phỏng ds.json (đã duyệt; mục chờ duyệt kd:0 chỉ quản trị thấy, gắn cờ cho) + mô phỏng tương tác (TLGV_SIM)
    + hình học kéo–thả (TLGV_MP) + bài giảng tương tác (TLGV_BGTT) + Xưởng thực hành 3D (labx/95/bai.json).
    Khớp bài: đúng tên (bỏ dấu) → đúng phần tên sau "Bài N." → cùng số "Bài N" ở ĐẦU tên (+ trùng ≥ 50% từ khoá nếu cả hai có tên),
    nên "Luyện tập chung (… sau Bài 2)" hay Bài 1 phần Lịch sử / Bài 1 phần Địa lí không bị lẫn.
    Gán hoạt động: bài học 3D, bài giảng tương tác, mô phỏng → Hình thành kiến thức mới (Khám phá); Xưởng thực hành 3D (+ mô phỏng thứ 5, 6) → Luyện tập/Thực hành. */
 const bo=t=>String(t==null?'':t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const soDau=t=>{const x=String(t||'').match(/^\s*bài\s*(\d+)/i);return x?+x[1]:null};
 const than=t=>bo(String(t||'').replace(/^\s*bài\s*\d+\s*[.:\-–]?\s*/i,''));
 function cungBai(b,ten){if(!b||!ten)return false;if(bo(b)===bo(ten))return true;const tb=than(b),tt=than(ten);if(tb&&tb===tt)return true;
  const sb=soDau(b),st=soDau(ten);if(sb==null||sb!==st)return false;if(!tb||!tt)return true;
  const A=tb.split(' ').filter(w=>w.length>1),B=new Set(tt.split(' '));if(!A.length)return true;return A.filter(w=>B.has(w)).length/A.length>=0.5}
 let _X3=null,_x3P=null;
 function napX3(){if(_X3)return Promise.resolve(_X3);return _x3P||(_x3P=fetch('labx/95/bai.json?v=308').then(r=>r.ok?r.json():{m:{}}).then(j=>(_X3=(j&&j.m)||{})).catch(()=>{_x3P=null;return {}}))}
 function x3Bai(l,m,ten){if(!_X3||!ten)return null;const L=_X3[m+'|'+(+l)]||[];const n=bo(ten),th=than(ten),so=soDau(ten);
  let r=L.find(x=>bo(x[0])===n)||(th&&L.find(x=>than(x[0])===th));if(r)return r;if(so==null)return null;
  const c=L.filter(x=>soDau(x[0])===so&&cungBai(x[0],ten));if(c.length<=1)return c[0]||null;
  const kw=th.split(' ').filter(w=>w.length>1);return c.map(x=>[kw.filter(w=>(' '+than(x[0])+' ').includes(' '+w+' ')).length,x]).sort((a,b)=>b[0]-a[0])[0][1]}
 const sanSang=()=>!!window._LAB&&!!_X3;
 function napTN(){return Promise.all([window._LAB||!window.labNap?null:Promise.resolve().then(()=>labNap()).catch(()=>{}),napX3()]).then(()=>sanSang())}
 const NHAN={'3d':'Bài học 3D','mp':'Mô phỏng','bgtt':'Bài giảng tương tác','x3':'Xưởng thực hành 3D'};
 function taiNguyen(l,m,ten){const kp3=[],kpB=[],mp=[],x3=[],bc=[];const HDB={khoi_dong:'kd',kham_pha:'kp',luyen_tap:'lt',van_dung:'vd'};if(!ten||!m)return [];const qt=laQT();
  try{(window._LAB||[]).forEach(x=>{if(!(x.bai||x.bai_lq)||!(x.g||[]).some(([mm,ll])=>mm===m&&+ll===+l)||!(cungBai(x.bai,ten)||(x.bai_lq||[]).some(b=>cungBai(b,ten))))return;const duyet=!window.labOk||labOk(x);if(!duyet&&!qt)return;
   const la3=String(x.id).indexOf('bh_')===0;
   /* v15.9.307: mô phỏng có các bước gắn hoạt động (steps[]) → mỗi hoạt động một đoạn, mở thẳng đúng bước, tự khớp giáo án */
   if(Array.isArray(x.b)&&x.b.length){const G={};x.b.forEach(st=>{const h=HDB[st.hd]||st.hd||'kp';(G[h]=G[h]||[]).push(st)});
    Object.keys(G).forEach(h=>{const ds=G[h];bc.push({k:'g',i:x.id+'@'+ds[0].id,loai:la3?'3d':'mp',ten:x.ten+' – '+ds.map(t=>t.ten).join(', '),mota:ds.map(t=>t.mt).filter(Boolean).join(' ')||x.muc||x.de||'',anh:x.anh||'',cho:duyet?0:1,hd:h,buoc:1})});return}
   (la3?kp3:mp).push({k:'g',i:x.id,loai:la3?'3d':'mp',ten:x.ten,mota:x.muc||x.de||'',anh:x.anh||'',cho:duyet?0:1})})}catch(e){}
  try{if(window.TLGV_BGTT)TLGV_BGTT.DS.forEach(x=>{if(x.mon===m&&+x.lop===+l&&cungBai(x.bai,ten))kpB.push({k:'b',i:x.id,loai:'bgtt',ten:x.ten,mota:'Bài giảng tương tác '+(x.canh||[]).length+' hoạt động: '+(x.canh||[]).map(c=>c.nhan).filter(Boolean).join(' → ')+'.'})})}catch(e){}
  try{if(window.TLGV_SIM)TLGV_SIM.DS.forEach(x=>{if(x.mon===m&&[].concat(x.lop).map(Number).includes(+l)&&cungBai(x.bai,ten))mp.unshift({k:'s',i:x.id,loai:'mp',ten:x.ten,mota:x.mota||''})})}catch(e){}
  try{if(m==='Toán'&&window.TLGV_MP)TLGV_MP.thuVien.forEach((x,i)=>{if(String(x[2])===String(l)&&cungBai(x[3],ten))mp.push({k:'h',i,loai:'mp',ten:x[0],mota:x[4]||''})})}catch(e){}
  try{const x=x3Bai(l,m,ten);if(x)x3.push({k:'x3',i:[m,+l,x[0],1].join('|'),loai:'x3',ten:x[0],muc:x[1]||[],mota:(x[1]||[]).length?'Nhiệm vụ lắp ghép: '+x[1].map((t,j)=>(j+1)+') '+t).join('; ')+'. Máy tự kiểm tra “đã lắp đúng”.':'Lắp ghép mô hình 3D theo bài, máy tự kiểm tra.'})}catch(e){}
  /* thứ tự & giới hạn: Khám phá ≤ 4 (3D trước), Luyện tập: Xưởng thực hành 3D + tối đa 2 mô phỏng tiếp theo */
  const kp=kp3.concat(kpB,mp).slice(0,4).map(x=>Object.assign(x,{hd:'kp'}));const du=kp3.concat(kpB,mp).slice(4,6).map(x=>Object.assign(x,{hd:'lt'}));
  return kp.concat(x3.map(x=>Object.assign(x,{hd:'lt'})),du,bc.slice(0,6))}
 /* tương thích cũ (soantuan.js…): trả cùng danh sách */
 function dsMP(l,m,ten){return taiNguyen(l,m,ten).map(x=>Object.assign({},x,{ten:(x.loai==='3d'?'🧊 Bài học 3D: ':x.loai==='x3'?'🧩 Lắp ghép 3D: ':x.loai==='bgtt'?'🎬 Bài giảng tương tác: ':'')+x.ten}))}
 /* mở một tài nguyên trong ứng dụng (khung #labm / mô phỏng / bài giảng tương tác) – không tải, không in */
 function moX3(i,z){const a=String(i).split('|');if(window.moX3D)return moX3D({mon:a[0],lop:+a[1],bai:a.slice(2,a.length-1).join('|')||a[2],muc:+a[a.length-1]||1,z})}
 function moTN(k,i,z){i=String(i);try{if(k==='x3')return moX3(i,z);if(k==='b'&&window.TLGV_BGTT){TLGV_BGTT.mo(i);if(z){const b=document.getElementById('bgtt');if(b)b.style.zIndex=z}return}
  if(k==='g'&&window.labMo){labMo(i);if(z){const b=document.getElementById('labm');if(b)b.style.zIndex=z}return}if(k==='s'&&window.TLGV_SIM)return TLGV_SIM.mo(i);if(k==='h'&&window.TLGV_MP){const x=TLGV_MP.thuVien[+i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}}catch(e){console.warn(e)}}
 document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.mpcard[data-k="x3"],.mpcard[data-k="b"],[data-tn-k]');if(!c)return;e.preventDefault();e.stopImmediatePropagation();moTN(c.dataset.k||c.dataset.tnK,c.dataset.i||c.dataset.tnI)},true);
 /* bài giảng (iframe trình chiếu) xin mở Xưởng thực hành 3D / bài giảng tương tác – mô phỏng g/s/h do baove.js xử lí */
 window.addEventListener('message',e=>{const d=e.data;if(!d||d.t!=='tlgv-mp'||(d.k!=='x3'&&d.k!=='b'))return;const f=document.querySelector('#bv-xem iframe');if(!f||e.source!==f.contentWindow)return;
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(_){}moTN(d.k,String(d.i),'10080')});
 setTimeout(()=>{napX3()},4000);
 const URL_APP='https://trolygiaovienonline.vn/';

 /* ---------- dựng bài giảng ---------- */
 /* ảnh chụp hình mô phỏng (để chèn vào slide) */
 async function anhSim(y){if(y.k==='g'){if(!y.anh)return null;try{const b=await fetch(y.anh).then(r=>r.blob());const d=await new Promise(o=>{const f=new FileReader();f.onload=()=>o(f.result);f.readAsDataURL(b)});const im=new Image();im.src=d;await im.decode();return {d,r:im.height/im.width}}catch(e){return null}}
  let svg='';window.__bvIm=1;try{if(y.k==='s'&&window.TLGV_SIM)TLGV_SIM.mo(y.i);else if(y.k==='h'&&window.TLGV_MP){const x=TLGV_MP.thuVien[+y.i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}
   const md=document.getElementById('mp-modal');if(md){md.style.visibility='hidden';const g=md.querySelector('.sim-ve svg')||md.querySelector('svg');svg=g?g.outerHTML:'';md.remove()}}catch(e){}
  window.__bvIm=0;return svg?await svgPng(svg,1000):null}
 /* ===== v15.9.304: TIẾN TRÌNH DÙNG CHUNG với Kế hoạch bài dạy =====
    Khi giáo viên bấm "Soạn" (taoKHBD), index ghi lại tiến trình vừa soạn vào window._KHBD_TTM[lớp|môn|tên bài]:
    {nguon:'ga'|'auto', khung:'2345'|'5512', g (giáo án soạn sẵn) | hd:[hoạt động], yccd, cau:{kd,lt,vd} (đúng các câu đã in trong KHBD), tn (tài nguyên số đã ghi trong KHBD)}.
    Bài giảng điện tử dựng từ đúng nguồn đó → cùng bài, cùng tên, cùng hoạt động, cùng câu hỏi. Không có KHBD thì dùng giáo án soạn sẵn, rồi mới đến ngân hàng câu hỏi. */
 const ttKey=(l,m,t)=>window.tlgvTTKey?tlgvTTKey(l,m,t):((+l)+'|'+m+'|'+bo(t));
 function layTT(l,m,ten){try{const M=window._KHBD_TTM||{};return M[ttKey(l,m,ten)]||null}catch(e){return null}}
 /* phân loại hoạt động theo TỪ KHOÁ XUẤT HIỆN SỚM NHẤT trong tên ("Vận dụng – trải nghiệm, củng cố, dặn dò" → Vận dụng; "Luyện tập, vận dụng" → Luyện tập) */
 const LOAI_RE=[['kd',/khởi động|mở đầu|xác định vấn đề|xác định nhiệm vụ/i],['kp',/hình thành|khám phá|kiến thức mới/i],['lt',/luyện tập|thực hành|củng cố/i],['vd',/vận dụng|trải nghiệm|mở rộng|tìm tòi/i]];
 function loaiTen(t){t=String(t||'');if(/^\s*(?:hoạt động\s*[\d.]+[.:]?\s*|\d+\.\s*)?(?:củng cố[\s,–-]*dặn dò|dặn dò|tổng kết|nhận xét tiết)/i.test(t))return 'ket';
  let b=null,bi=1e9;LOAI_RE.forEach(([l,re])=>{const m=t.match(re);if(m&&m.index<bi){bi=m.index;b=l}});if(b)return b;return /tìm hiểu|hệ thống|đọc hiểu|đọc văn bản|hướng dẫn/i.test(t)?'kp':null}
 /* cả dãy hoạt động: theo từ khoá; THCS (CV 5512) không có từ khoá thì theo số "Hoạt động N" (1 Mở đầu · 2 Hình thành KT · 3 Luyện tập · 4 Vận dụng); còn lại theo vị trí */
 function loaiDS(tens,thcs){let truoc='kp',coLT=false;return tens.map(t=>{let l=loaiTen(t);
  if(!l&&thcs){const n=(String(t||'').match(/^\s*hoạt động\s*(\d)/i)||[])[1];l=({1:'kd',2:'kp',3:'lt',4:'vd'})[n]||null}
  if(!l)l=coLT?truoc:'kp';if(l==='lt')coLT=true;if(l!=='ket')truoc=l;return l})}
 function phanLoai(ds,thcs){const L=loaiDS(ds.map(h=>String(h.ten||'')),thcs);return ds.map((h,i)=>Object.assign({},h,{_l:L[i]}))}
 /* cấp học: tiểu học – CV 2345 (YCCĐ – Đồ dùng – Khởi động/Khám phá/Luyện tập, thực hành/Vận dụng); THCS – CV 5512 (Mục tiêu – Thiết bị – 4 hoạt động a-b-c-d) */
 const KHUNG_TC={th:{yc:'🎯 Yêu cầu cần đạt',kd:['Khởi động','Hoạt động mở đầu'],kp:['Khám phá','Hình thành kiến thức mới'],lt:['Luyện tập','Luyện tập, thực hành'],vd:['Vận dụng','Vận dụng, trải nghiệm']},
  thcs:{yc:'🎯 Mục tiêu bài học',kd:['Mở đầu','Hoạt động 1 · Mở đầu (xác định vấn đề, nhiệm vụ học tập)'],kp:['Hình thành kiến thức','Hoạt động 2 · Hình thành kiến thức mới'],lt:['Luyện tập','Hoạt động 3 · Luyện tập'],vd:['Vận dụng','Hoạt động 4 · Vận dụng']}};
 /* nội dung hiển thị của một hoạt động: THCS a) b) c) (d) ở lời giảng); tiểu học: việc làm của HS */
 function hdDong(h,thcs){if(thcs&&(h.muc_tieu||h.noi_dung||h.san_pham))return [h.muc_tieu&&'a) Mục tiêu: '+sach(h.muc_tieu),h.noi_dung&&'b) Nội dung: '+sach(h.noi_dung),h.san_pham&&'c) Sản phẩm: '+sach(h.san_pham)].filter(Boolean);
  const hs=(h.buoc||[]).map(b=>sach(b.hs||b.gv)).filter(Boolean).slice(0,5);return hs.length?hs:[sach(h.muc_tieu||'')].filter(Boolean)}
 const loiGV=h=>(h&&h.buoc||[]).map(b=>sach(b.gv)).filter(Boolean);
 async function duLieu(l,m,ten){
   const thcs=+l>=6,K=KHUNG_TC[thcs?'thcs':'th'];
   const tt=layTT(l,m,ten);const g=tt?(tt.g||null):await layGA(l,m,ten);
   const nd=ndKhop(l,m,ten);const S=(typeof store!=='undefined'&&store.get('cfg',{}))||{};
   const laMC=x=>Array.isArray(x.mc)&&x.mc.length>=2&&x.mc.length<=4&&x.mc.includes(x.right);
   const sao=a=>(a||[]).filter(x=>x&&x.q).map(x=>Object.assign({},x));
   /* câu hỏi: ưu tiên đúng các câu đã in trong KHBD */
   let kdQ,ltQ,vdQ;
   if(tt&&tt.cau){kdQ=sao(tt.cau.kd);ltQ=sao(tt.cau.lt);vdQ=sao(tt.cau.vd)}
   else{let cau=[];try{if(typeof cauTu==='function')cau=(cauTu(nd,12,'chuan')||[]).filter(x=>x&&x.q)}catch(e){}
    if(!cau.length)try{nd.filter(x=>x.kind==='gen'&&x.s).slice(0,8).forEach(x=>{try{const it=genItem(x.s,true)||genItem(x.s,false);if(it&&it.q)cau.push(it)}catch(e){}})}catch(e){}
    const mc=cau.filter(laMC),tl=cau.filter(x=>!laMC(x));kdQ=g?[]:mc.slice(0,3);ltQ=mc.slice(g?0:3,g?6:9).concat(tl.slice(0,3));vdQ=[]}
   const kd=kdQ.filter(laMC).slice(0,4),kdTL=kdQ.filter(x=>!laMC(x)).slice(0,2),lt=ltQ.filter(laMC).slice(0,8),tl2=ltQ.filter(x=>!laMC(x)).slice(0,3),vdT=vdQ.slice(0,2);
   for(const it of kd.concat(kdTL,lt,tl2,vdT)){const src=it.img||(typeof minhHoa==='function'?minhHoa(it.q,m,true):'');it._h=src?await svgPng(src,900):null}
   /* tài nguyên số: đúng danh sách đã ghi trong KHBD (nếu có), không thì tự gom */
   if(!sanSang()){try{await napTN()}catch(e){}}
   const tn=((tt&&Array.isArray(tt.tn))?tt.tn:taiNguyen(l,m,ten)).map(y=>Object.assign({},y,{_dat:0}));const mps=tn;
   for(const y of tn.filter(y=>y.k!=='x3'&&y.k!=='b').slice(0,3)){try{y._h=await anhSim(y)}catch(e){}}
   /* hoạt động */
   const acts=phanLoai(tt&&tt.hd?tt.hd:g?[].concat(...(g.tiet||[]).map(t=>t.hoat_dong||[])):[],thcs);
   const by=k=>acts.filter(h=>h._l===k);
   const yc=(tt&&tt.yccd&&tt.yccd.length)?tt.yccd:g?(g.yccd||[]):nd.slice(0,5).map(x=>sach(String(x.ten||'').replace(/^Nâng cao – /,'')));
   const kp=by('kp'),ltA=by('lt'),vd=by('vd'),hook=by('kd').find(h=>(h.buoc||[]).length)||null;
   const chot=acts.length?acts.map(h=>h.chot).filter(Boolean):nd.map(x=>x.s&&x.s.yc).filter(Boolean).slice(0,4);
   const tnKP=tn.filter(y=>y.hd!=='lt'),tnLT=tn.filter(y=>y.hd==='lt');
   /* học liệu gắn đúng hoạt động mà KHBD đã ghi (hdTen) → slide học liệu đặt ngay sau slide của hoạt động đó */
   const tenHD=t=>bo(String(t||'').replace(/^\s*\d+\.\s*/,''));const theoHD=h=>tn.filter(y=>!y._dat&&y.hdTen&&tenHD(y.hdTen)===tenHD(h.ten)).map(y=>(y._dat=1,y));
   /* --- kế hoạch trang --- */
   const plan=[];const add=x=>{plan.push(x);return plan.length};
   /* v15.9.308: THỜI LƯỢNG MỘT TIẾT – tiểu học 35 phút, THCS 45 phút (Chương trình GDPT 2018, TT 32/2018; Điều lệ trường tiểu học TT 28/2020).
      Lấy số phút ghi trong KHBD của giáo viên nếu có; không có thì chia theo tỉ lệ khung, cộng đủ 1 tiết. */
   const TOT=thcs?45:35,DD=2,MAC=thcs?{kd:5,kp:18,lt:14,vd:6}:{kd:4,kp:14,lt:11,vd:4};
   const TG=(()=>{const r={kd:0,kp:0,lt:0,vd:0};acts.forEach(h=>{const t=String(h.ten||'')+' '+String(h.tg||h.thoi_gian||'');const m2=t.match(/(\d{1,2})\s*(?:–|-)\s*(\d{1,2})\s*ph/i),m1=t.match(/(\d{1,2})\s*ph(?:ú|u)t/i);const v=m2?Math.round((+m2[1]+ +m2[2])/2):m1?+m1[1]:0;if(v&&r[h._l]!=null)r[h._l]+=v});
     const KS=['kd','kp','lt','vd'],co=KS.filter(k=>r[k]>0),thieu=KS.filter(k=>!r[k]);const o={dd:DD};co.forEach(k=>o[k]=r[k]);
     if(thieu.length){const con=Math.max(thieu.length*2,TOT-DD-co.reduce((a,k)=>a+r[k],0)),W=thieu.reduce((a,k)=>a+MAC[k],0);
      const raw=thieu.map(k=>[k,con*MAC[k]/W]);let cong=0;raw.forEach(([k,v])=>{o[k]=Math.max(1,Math.floor(v));cong+=o[k]});
      raw.sort((x,y)=>(y[1]%1)-(x[1]%1)).slice(0,Math.max(0,con-cong)).forEach(([k])=>o[k]++)}
     o.tong=KS.reduce((a,k)=>a+o[k],0)+DD;o.chuan=TOT;let t0=0;o.bd={};KS.concat('dd').forEach(k=>{o.bd[k]=t0;t0+=o[k]});return o})();   /* giáo viên ghi bao nhiêu phút giữ nguyên; phần trống chia theo trọng số mặc định (dư lớn nhất) */
   /* v15.9.308: TÍCH HỢP / LỒNG GHÉP môn học (nếu KHBD có) – trình chiếu ngay trong hoạt động đã gắn */
   const LG=((tt&&Array.isArray(tt.lg)&&tt.lg.length)?tt.lg:((window.TLGV_TH&&TLGV_TH.dsLG)?TLGV_TH.dsLG(l,m,ten):[]))   /* v15.9.355: chưa soạn KHBD vẫn có phần tích hợp/lồng ghép đã chọn */
   .map(x=>Object.assign({},x,{sec:({kd:'kd',kp:'kp',lt:'lt',vd:'vd'})[x.hd]||'vd',_dat:0}));
   const lgSec=sec=>LG.filter(x=>!x._dat&&(sec==='*'||x.sec===sec)).forEach(x=>{x._dat=1;add({k:'lg',it:x,sec:x.sec})});
   add({k:'bia'});
   add({k:'muc',sec:'kd',t:K.kd[0],c:'EF6C00',sub:K.kd[1]+(kd.length?' · Trò chơi: Hộp quà bí mật':''),kd:kd.length?1:0});
   if(hook)add({k:'hook',h:hook});
   kd.forEach((it,i)=>{const q=add({k:'quiz',it,n:i+1,tag:K.kd[0],kd:1});it._q=q;it._d=add({k:'fb',ok:1,it,hide:1});it._s=add({k:'fb',ok:0,it,hide:1})});
   kdTL.forEach((it,i)=>{it._q=add({k:'tl',it,n:kd.length+i+1,tag:K.kd[0]});it._a=add({k:'tlda',it,hide:1})});
   add({k:'yc',ds:yc,t:K.yc});
   lgSec('kd');
   add({k:'muc',sec:'kp',t:K.kp[0],c:'7B1FA2',sub:K.kp[1]+' · '+ten});
   const hdTN=(h,sec,k)=>{add({k:k||'hd',h,hd:h,sec});const ys=theoHD(h);if(ys.length)add({k:'tn',ds:ys,sec:ys.some(y=>y.hd==='lt')?'lt':'kp',vt:sec})};
   const vdTen=new Set(vd.slice(0,2).map(h=>tenHD(h.ten)));
   if(kp.length){kp.slice(0,6).forEach((h,i)=>{hdTN(h,'kp');if(i===0){const r=tnKP.filter(y=>!y._dat&&!y.hdTen).map(y=>(y._dat=1,y));if(r.length)add({k:'tn',ds:r,sec:'kp'})}})}
   else if(chot.length)add({k:'chot',ds:chot});
   {const r=tnKP.filter(y=>!y._dat).map(y=>(y._dat=1,y));if(r.length)add({k:'tn',ds:r,sec:'kp'})}
   lgSec('kp');
   add({k:'muc',sec:'lt',t:K.lt[0],c:'2E7D32',sub:K.lt[1]+(lt.length?' · Rung chuông vàng':'')});
   ltA.slice(0,3).forEach(h=>hdTN(h,'lt'));
   {const r=tnLT.filter(y=>!y._dat&&!(y.hdTen&&vdTen.has(tenHD(y.hdTen)))).map(y=>(y._dat=1,y));if(r.length)add({k:'tn',ds:r,sec:'lt'})}
   lt.forEach((it,i)=>{const q=add({k:'quiz',it,n:i+1,tag:K.lt[0]});it._q=q;it._d=add({k:'fb',ok:1,it,hide:1});it._s=add({k:'fb',ok:0,it,hide:1})});
   tl2.forEach((it,i)=>{it._q=add({k:'tl',it,n:lt.length+i+1,tag:K.lt[0]});it._a=add({k:'tlda',it,hide:1})});
   lgSec('lt');
   add({k:'muc',sec:'vd',t:K.vd[0],c:'00838F',sub:K.vd[1]+' · Liên hệ thực tế'});
   if(vd.length)vd.slice(0,2).forEach(h=>hdTN(h,'vd','vd'));else add({k:'vd',hd:null});
   {const r=tn.filter(y=>!y._dat).map(y=>(y._dat=1,y));if(r.length)add({k:'tn',ds:r,sec:'lt',vt:'vd'})}
   vdT.forEach((it,i)=>{if(laMC(it)){const q=add({k:'quiz',it,n:i+1,tag:K.vd[0]});it._q=q;it._d=add({k:'fb',ok:1,it,hide:1});it._s=add({k:'fb',ok:0,it,hide:1})}else{it._q=add({k:'tl',it,n:i+1,tag:K.vd[0]});it._a=add({k:'tlda',it,hide:1})}});
   lgSec('vd');lgSec('*');
   add({k:'dando',hd:by('ket').pop()||null});const KET=add({k:'ket'});
   const tiep=n=>{for(let i=n;i<plan.length;i++)if(!plan[i].hide)return i+1;return KET};
   return {g,tt,thcs,K,kd,lt,tl2,S,mps,tn,yc,kp,chot,vd,plan,KET,tiep,hook,TG,LG}}
 async function tai(o){const st=o.st||{textContent:''};const {lop:l,mon:m,ten}=o;
  try{if(!ten){st.textContent='Hãy chọn bài trước.';return}
   if(!laQT())return trinhChieu(o);   /* chỉ quản trị được tải .pptx; người dùng khác xem trực tiếp trong ứng dụng */
   if(typeof ccSk==='function'&&!(await ccSk('xuat',m,l,'Bài giảng điện tử '+ten)))return;
   st.textContent='⏳ Đang dựng bài giảng điện tử…';
   const [P,D]=await Promise.all([napPptx(),duLieu(l,m,ten)]);const {g,kd,lt,tl2,S,mps,plan,KET,tiep,thcs}=D;
   /* --- dựng --- */
   const p=new P();p.layout='LAYOUT_WIDE';p.title=ten;p.author=S.gv||'Trợ lý Giáo viên';p.company='trolygiaovienonline.vn';
   const NEN='E3F2FD',XANH='0D47A1',W=13.33,H=7.5;
   const co=(s,y0)=>{const cl=['E53935','FDD835','43A047','1E88E5','FB8C00','8E24AA'];for(let i=0;i<22;i++){const x=i*0.62;s.addShape(p.ShapeType.triangle,{x:x+0.05,y:y0,w:0.5,h:0.42,rotate:180,fill:{color:cl[i%6]},line:{color:cl[i%6]}})}
    s.addShape(p.ShapeType.line,{x:0,y:y0,w:W,h:0,line:{color:'795548',width:1.5}})};
   const may=(s,x,y,k)=>{k=k||1;[[0,0.25,1.1,0.6],[0.45,0,1,0.8],[0.95,0.22,1,0.62]].forEach(a=>s.addShape(p.ShapeType.ellipse,{x:x+a[0]*k,y:y+a[1]*k,w:a[2]*k,h:a[3]*k,fill:{color:'FFFFFF'},line:{color:'FFFFFF'}}))};
   const troi=(s,x,y)=>{s.addShape(p.ShapeType.ellipse,{x,y,w:1.1,h:1.1,fill:{color:'FFD54F'},line:{color:'FFB300',width:2}});s.addText('☺',{x,y:y+0.05,w:1.1,h:1,fontSize:40,color:'F57F17',align:'center',fontFace:F})};
   const nen=(s,kieu)=>{s.background={color:NEN};for(let i=0;i<9;i++)for(let j=0;j<5;j++)s.addShape(p.ShapeType.ellipse,{x:0.4+i*1.5+(j%2)*0.75,y:0.9+j*1.4,w:0.09,h:0.09,fill:{color:'BBDEFB'},line:{color:'BBDEFB'}});
    if(kieu!=='tron'){co(s,0);troi(s,11.9,0.55);may(s,0.2,6.3,0.9);may(s,10.9,6.4,0.8)}};
   const khung=(s,x,y,w,h)=>s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:0.25,fill:{color:'FFFFFF'},line:{color:'64B5F6',width:2.5,dashType:'dash'},shadow:{type:'outer',blur:6,offset:2,angle:90,color:'90CAF9',opacity:0.5}});
   const tieuDe=(s,t,c)=>s.addText(t,{x:0.6,y:0.65,w:11.2,h:0.8,fontSize:30,bold:true,color:c||XANH,fontFace:F,fit:'shrink'});
   const chan=s=>s.addText(`${m} ${l} · ${cat(ten,60)}`,{x:0.4,y:7.05,w:9,h:0.35,fontSize:10,color:'90A4AE',fontFace:F});
   const nut=(s,t,sl,x,y,c)=>{s.addText(t,{x,y,w:2.6,h:0.6,shape:p.ShapeType.roundRect,rectRadius:0.3,fill:{color:c||'1565C0'},color:'FFFFFF',bold:true,fontSize:16,align:'center',fontFace:F,hyperlink:{slide:sl}})};
   const TRONG=(()=>{const c=document.createElement('canvas');c.width=c.height=4;return c.toDataURL('image/png')})();
   const bam=(s,x,y,w,h,sl)=>s.addImage({data:TRONG,x,y,w,h,hyperlink:{slide:sl,tooltip:'Bấm để chọn'}});
   const AUD={};/* số trang → loại âm thanh */
   for(let n=1;n<=plan.length;n++){const x=plan[n-1];const s=p.addSlide();
    if(x.k==='bia'){nen(s);khung(s,1.2,1.2,10.9,4.9);s.addText(m.toUpperCase(),{x:1.2,y:1.5,w:10.9,h:0.8,fontSize:34,bold:true,color:'E53935',align:'center',fontFace:F,outline:{size:1,color:'FFFFFF'}});
     s.addText(cat(ten,90),{x:1.6,y:2.35,w:10.1,h:1.9,fontSize:40,bold:true,color:'1565C0',align:'center',valign:'middle',fontFace:F,fit:'shrink'});
     s.addText(`Lớp ${l}`+(S.truong?` · ${S.truong}`:''),{x:1.6,y:4.4,w:10.1,h:0.5,fontSize:18,color:'455A64',align:'center',fontFace:F});
     if(S.gv)s.addText('Giáo viên: '+S.gv,{x:1.6,y:4.95,w:10.1,h:0.5,fontSize:18,color:'455A64',align:'center',fontFace:F});
     s.addNotes('Chào cả lớp. Hôm nay chúng ta học '+ten+'.');}
    else if(x.k==='muc'){nen(s);s.addText(x.t,{x:0.8,y:2.1,w:11.7,h:2,fontSize:66,fit:'shrink',bold:true,italic:true,color:x.c,align:'center',fontFace:F,outline:{size:3,color:'FFFFFF'},shadow:{type:'outer',blur:4,offset:3,angle:45,color:'1565C0',opacity:0.4}});
     if(x.sub)s.addText(cat(x.sub,80),{x:1.5,y:4.2,w:10.3,h:0.7,fontSize:22,color:'37474F',align:'center',fontFace:F,fit:'shrink'});
     if(D.TG&&D.TG[x.sec]){s.addText('⏱ Khoảng '+D.TG[x.sec]+' phút  ·  Tiết học '+D.TG.tong+' phút'+(D.TG.tong!==D.TG.chuan?' (chuẩn '+D.TG.chuan+')':''),{x:3.4,y:4.95,w:6.5,h:0.55,fontSize:18,bold:true,color:'FFFFFF',align:'center',fontFace:F,fill:{color:x.c||'1565C0'},rectRadius:0.12});
      const SEC=['kd','kp','lt','vd'],TEN={kd:D.K.kd[0],kp:D.K.kp[0],lt:D.K.lt[0],vd:D.K.vd[0]};let xx=1.2;const ww=10.9/Math.max(1,D.TG.tong-D.TG.dd);
      SEC.forEach(k=>{const w2=D.TG[k]*ww;s.addText(TEN[k]+' '+D.TG[k]+'′',{x:xx,y:5.75,w:w2-0.05,h:0.42,fontSize:11,bold:k===x.sec,color:k===x.sec?'FFFFFF':'455A64',align:'center',fontFace:F,fill:{color:k===x.sec?(x.c||'1565C0'):'ECEFF1'},fit:'shrink'});xx+=w2})}}
    else if(x.k==='lg'){nen(s);khung(s,0.6,1.3,12.1,5.4);const it=x.it;tieuDe(s,(it.nhom===1?'🔗 Tích hợp: ':'🔗 Lồng ghép: ')+cat(it.ten,60),'AD1457');
     const ds=[it.d&&('Nội dung: '+it.d),it.v&&('Nhiệm vụ: '+it.v),it.q&&('Câu hỏi: '+it.q),it.c&&('Chốt: '+it.c)].filter(Boolean);
     s.addText((ds.length?ds:['Liên hệ nội dung '+it.ten+' với bài học.']).slice(0,4).map(t=>({text:cat(t,230),options:{bullet:true,breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:4.8,fontSize:21,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'})}
    else if(x.k==='yc'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,x.t||'🎯 Yêu cầu cần đạt','E53935');
     s.addText((x.ds.length?x.ds:['Nắm được kiến thức trọng tâm của bài và vận dụng giải bài tập.']).slice(0,6).map(t=>({text:cat(t,200),options:{bullet:true,breakLine:true}})),{x:1.0,y:1.55,w:11.3,h:4.9,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'})}
    else if(x.k==='hd'){const h=x.h;nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'🔍 '+cat(h.ten,70),'7B1FA2');
     const hs=hdDong(h,thcs);
     s.addText(hs.length?hs.map(t=>({text:cat(t,180),options:{bullet:{code:'25B8'},breakLine:true}})):[{text:cat(h.muc_tieu||'',200)}],{x:1.0,y:1.55,w:11.3,h:h.chot?3.4:4.9,fontSize:20,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:8,fit:'shrink'});
     if(h.chot)s.addText('📌 '+cat(h.chot,260),{x:1.0,y:5.05,w:11.3,h:1.45,fontSize:20,bold:true,color:XANH,fill:{color:'FFF8E1'},line:{color:'FFB300',width:2},fontFace:F,valign:'middle',margin:10,fit:'shrink'});
     s.addNotes((h.buoc||[]).map((b,i)=>`${i+1}. GV: ${b.gv||''}\n   HS: ${b.hs||''}`).join('\n'))}
    else if(x.k==='hook'){const h=x.h;nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'💭 Em có biết?','EF6C00');
     s.addText((h.buoc||[]).map(b=>b.gv||b.hs).filter(Boolean).slice(0,4).map(t=>({text:cat(t,200),options:{bullet:{code:'2753'},breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'});
     s.addNotes((h.buoc||[]).map((b,i)=>`${i+1}. GV: ${b.gv||''}\n   HS: ${b.hs||''}`).join('\n'))}
    else if(x.k==='chot'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'📌 Ghi nhớ','7B1FA2');
     s.addText(x.ds.slice(0,5).map(t=>({text:cat(t,220),options:{bullet:true,breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'})}
    else if(x.k==='mp'||x.k==='tn'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,x.sec==='lt'?'🧩 Thực hành với học liệu số':'🧪 Khám phá với mô phỏng, bài học 3D','2E7D32');
     const _a=x.ds.find(y=>y._h);if(_a){let hw=4.2,hh=hw*(_a._h.r||0.6);if(hh>3.6){hh=3.6;hw=hh/(_a._h.r||0.6)}s.addImage({data:_a._h.d,x:8.2+(4.2-hw)/2,y:1.6,w:hw,h:hh})}
     x.ds.slice(0,4).forEach((y,i)=>{const yy=1.65+i*0.95;s.addText('▶ '+(NHAN[y.loai]?NHAN[y.loai]+': ':'')+cat(y.ten,70),{x:1.0,y:yy,w:_a?7.0:11.3,h:0.5,fontSize:22,bold:true,color:'1565C0',fontFace:F,hyperlink:{url:URL_APP+(y.k==='x3'?'?x3='+encodeURIComponent(y.i):'?mp='+encodeURIComponent(y.k+':'+y.i)),tooltip:'Mở trên Trợ lý Giáo viên'}});s.addText(cat(y.mota,170),{x:1.35,y:yy+0.45,w:_a?6.7:10.9,h:0.45,fontSize:13,color:'546E7A',fontFace:F,valign:'top',fit:'shrink'})});
     s.addText([{text:'Cách dùng: ',options:{bold:true}},{text:'bấm tên mô phỏng để mở trên trolygiaovienonline.vn → cho HS dự đoán trước → thay đổi dữ liệu (kéo, trượt) → quan sát kết quả → rút ra nhận xét, kết luận.'}],{x:1.0,y:5.45,w:11.3,h:0.95,fontSize:16,color:'2E7D32',fill:{color:'E8F5E9'},fontFace:F,valign:'middle',margin:8});
     s.addNotes('Bấm vào tên mô phỏng để mở trên trolygiaovienonline.vn (cần đăng nhập). Cho HS dự đoán, thay đổi dữ liệu, quan sát và rút ra nhận xét.')}
    else if(x.k==='quiz'){const it=x.it;nen(s,'tron');const cl=['E53935','1E88E5','43A047','FB8C00'];
     s.addText(`${x.tag} · Câu ${x.n}`,{x:0.4,y:0.25,w:3.2,h:0.5,shape:p.ShapeType.roundRect,rectRadius:0.25,fill:{color:x.kd?'EF6C00':'2E7D32'},color:'FFFFFF',bold:true,fontSize:15,align:'center',fontFace:F});
     const coHinh=!!it._h;const qw=coHinh?7.4:12.3;
     s.addText(cat(it.q,320),{x:0.5,y:0.9,w:qw,h:coHinh?2.6:1.9,fontSize:24,bold:true,color:'263238',fill:{color:'FFF8E1'},line:{color:'FFCC80',width:1.5},fontFace:F,valign:'middle',margin:12,fit:'shrink'});
     if(coHinh){let hw=4.6,hh=hw*(it._h.r||0.65);if(hh>2.6){hh=2.6;hw=hh/(it._h.r||0.65)}s.addImage({data:it._h.d,x:8.2+(4.6-hw)/2,y:0.9,w:hw,h:hh})}
     const y0=coHinh?3.75:3.05,bh=0.78;
     it.mc.forEach((o,j)=>{const y=y0+j*(bh+0.18),ok=o===it.right;
      s.addShape(p.ShapeType.roundRect,{x:1.0,y,w:11.3,h:bh,rectRadius:0.39,fill:{color:'263238'},line:{color:'FFFFFF',width:2}});
      s.addText('ABCD'[j],{x:1.05,y:y+0.06,w:bh-0.12,h:bh-0.12,shape:p.ShapeType.ellipse,fill:{color:cl[j]},color:'FFFFFF',bold:true,fontSize:22,align:'center',valign:'middle',fontFace:F});
      s.addText(cat(o,110),{x:1.9,y,w:10.2,h:bh,fontSize:22,color:'FFFFFF',fontFace:F,valign:'middle',align:'center',fit:'shrink'});
      bam(s,1.0,y,11.3,bh,ok?it._d:it._s)});
     s.addText('Bấm vào đáp án em chọn',{x:8.5,y:7.0,w:4.5,h:0.35,fontSize:11,italic:true,color:'78909C',align:'right',fontFace:F});
     s.addNotes('Đáp án: '+('ABCD'[it.mc.indexOf(it.right)]||'')+'. '+sach(it.right)+(it.g?'\nLời giải: '+sach(it.g):''))}
    else if(x.k==='fb'){const it=x.it;if(x.ok){s.background={color:'E8F5E9'};AUD[n]='dung';
      s.addText('🎉 Đúng rồi!',{x:0.5,y:0.9,w:12.3,h:1.4,fontSize:60,bold:true,color:'2E7D32',align:'center',fontFace:F,outline:{size:2,color:'FFFFFF'}});
      s.addText('Đáp án: '+cat(it.right,120),{x:1,y:2.6,w:11.3,h:0.8,fontSize:26,bold:true,color:'1B5E20',align:'center',fontFace:F,fit:'shrink'});
      if(it.g)s.addText(cat(it.g,330),{x:1,y:3.5,w:11.3,h:2.2,fontSize:19,color:'37474F',fill:{color:'FFFFFF'},line:{color:'A5D6A7',width:1.5},fontFace:F,valign:'top',margin:10,fit:'shrink'});
      nut(s,'Tiếp tục ➜',tiep(it._s),5.36,6.1,'2E7D32')}
     else{s.background={color:'FFEBEE'};AUD[n]='sai';
      s.addText('🤔 Chưa đúng rồi!',{x:0.5,y:1.6,w:12.3,h:1.4,fontSize:56,bold:true,color:'C62828',align:'center',fontFace:F,outline:{size:2,color:'FFFFFF'}});
      s.addText('Em đọc lại đề, suy nghĩ thêm và chọn lại nhé!',{x:1,y:3.3,w:11.3,h:0.8,fontSize:26,color:'5D4037',align:'center',fontFace:F});
      nut(s,'↺ Chọn lại',it._q,5.36,4.8,'C62828')}}
    else if(x.k==='tl'){const it=x.it;nen(s,'tron');s.addText(`${x.tag||'Luyện tập'} · Bài ${x.n}`,{x:0.4,y:0.25,w:3.2,h:0.5,shape:p.ShapeType.roundRect,rectRadius:0.25,fill:{color:'2E7D32'},color:'FFFFFF',bold:true,fontSize:15,align:'center',fontFace:F});
     const coHinh=!!it._h;khung(s,0.5,0.95,12.3,5.4);s.addText(cat(it.q,420),{x:0.8,y:1.15,w:coHinh?7:11.7,h:4.9,fontSize:24,color:'263238',fontFace:F,valign:'top',fit:'shrink'});
     if(coHinh){let hw=4.6,hh=hw*(it._h.r||0.65);if(hh>4.6){hh=4.6;hw=hh/(it._h.r||0.65)}s.addImage({data:it._h.d,x:8.0,y:1.2,w:hw,h:hh})}
     nut(s,'👀 Xem đáp án',it._a,10.0,6.5,'EF6C00');s.addNotes('Đáp án: '+sach(it.a))}
    else if(x.k==='tlda'){const it=x.it;s.background={color:'FFF8E1'};AUD[n]='chuc';tieuDe(s,'✅ Đáp án','2E7D32');
     s.addText(cat(it.a,500)+(it.g?'\n\n'+cat(it.g,400):''),{x:0.8,y:1.6,w:11.7,h:4.6,fontSize:24,color:'263238',fill:{color:'FFFFFF'},line:{color:'FFCC80',width:1.5},fontFace:F,valign:'top',margin:12,fit:'shrink'});
     nut(s,'Tiếp tục ➜',tiep(n),5.36,6.4,'2E7D32')}
    else if(x.k==='vd'){nen(s);khung(s,0.6,1.3,12.1,5.4);const h=x.hd;tieuDe(s,'🌱 '+(h?cat(h.ten,60):'Vận dụng'),'00838F');
     const ds=h?hdDong(h,thcs).slice(0,4):['Em hãy tìm trong cuộc sống quanh em những ví dụ liên quan đến bài học “'+cat(ten,60)+'”.','Chia sẻ với bạn bên cạnh và với người thân.'];
     s.addText(ds.map(t=>({text:cat(t,200),options:{bullet:{code:'2605'},breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:(h&&h.chot)?3.3:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'});
     if(h&&h.chot)s.addText('📌 '+cat(h.chot,240),{x:1.0,y:5.05,w:11.3,h:1.4,fontSize:20,bold:true,color:XANH,fill:{color:'E0F7FA'},fontFace:F,valign:'middle',margin:10,fit:'shrink'})}
    else if(x.k==='dando'){nen(s);khung(s,2.2,1.4,8.9,4.7);s.addText('Dặn dò',{x:2.2,y:1.6,w:8.9,h:1.2,fontSize:54,bold:true,italic:true,color:'1E88E5',align:'center',fontFace:F,outline:{size:2,color:'FFFFFF'}});
     s.addText([{text:'Ôn lại bài vừa học',options:{bullet:true,breakLine:true}},{text:'Hoàn thành bài tập trong vở',options:{bullet:true,breakLine:true}},{text:'Chuẩn bị bài tiếp theo',options:{bullet:true}}],{x:3.4,y:3.0,w:6.5,h:2.6,fontSize:26,bold:true,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:8})}
    else if(x.k==='ket'){nen(s);AUD[n]='chuc';s.addText('Chúc các em học tốt!',{x:0.8,y:2.2,w:11.7,h:2.2,fontSize:66,bold:true,italic:true,color:'E53935',align:'center',fontFace:F,outline:{size:3,color:'FFFFFF'},shadow:{type:'outer',blur:4,offset:3,angle:45,color:'C62828',opacity:0.35}})}
    if(x.k!=='fb'&&x.k!=='tlda'&&x.k!=='muc'&&x.k!=='ket')chan(s)}

   /* --- hậu xử lí: chuyển cảnh, âm thanh, ẩn trang phản hồi --- */
   const blob=await p.write({outputType:'blob'});const z=await JSZip.loadAsync(blob);
   const ct=await z.file('[Content_Types].xml').async('string');if(!/Extension="wav"/i.test(ct))z.file('[Content_Types].xml',ct.replace('<Default ','<Default Extension="wav" ContentType="audio/wav"/><Default '));
   const daCo={};
   for(let n=1;n<=plan.length;n++){const f=`ppt/slides/slide${n}.xml`,fr=`ppt/slides/_rels/slide${n}.xml.rels`;let x=await z.file(f).async('string');
    let tr='<p:transition spd="med"><p:fade/>';
    if(AUD[n]){const ten2='tlgv_'+AUD[n]+'.wav';if(!daCo[ten2]){z.file('ppt/media/'+ten2,AM[AUD[n]]());daCo[ten2]=1}
     let r=await z.file(fr).async('string');const id='rIdAm'+n;r=r.replace('</Relationships>',`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/audio" Target="../media/${ten2}"/></Relationships>`);z.file(fr,r);
     tr+=`<p:sndAc><p:stSnd><p:snd r:embed="${id}" name="${ten2}"/></p:stSnd></p:sndAc>`}
    tr+='</p:transition>';
    if(!/xmlns:r=/.test(x.slice(0,600)))x=x.replace('<p:sld ','<p:sld xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ');
    x=/<\/p:clrMapOvr>/.test(x)?x.replace('</p:clrMapOvr>','</p:clrMapOvr>'+tr):x.replace('</p:sld>',tr+'</p:sld>');
    if(plan[n-1].hide)x=x.replace('<p:sld ','<p:sld show="0" ');
    z.file(f,x)}
   const out=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
   const a=document.createElement('a');a.href=URL.createObjectURL(out);a.download=(cat(ten,60).replace(/[\\/:*?"<>|]/g,'')||'giao-an-dien-tu')+'.pptx';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
   const nq=kd.length+lt.length;st.textContent=`✅ Đã tải bài giảng điện tử (${plan.filter(x=>!x.hide).length} trang trình chiếu${nq?`, ${nq} câu trắc nghiệm bấm chọn có âm thanh Đúng/Chưa đúng`:''}${g?', nội dung theo giáo án soạn sẵn':''}). Mở bằng PowerPoint và trình chiếu (F5); lời giảng nằm ở phần Ghi chú.`;
   return true}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e);console.warn(e)}}

 /* ---------- TRÌNH CHIẾU TRONG ỨNG DỤNG (không tải về) ---------- */
 const HX=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 async function trinhChieu(o){const st=o.st||{textContent:''};const {lop:l,mon:m,ten}=o;
  try{if(!ten){st.textContent='Hãy chọn bài trước.';return}
   if(!window.TLGV_BV){st.textContent='⚠️ Chưa tải xong bộ trình chiếu, thử lại sau giây lát.';return}
   st.textContent='⏳ Đang dựng bài giảng…';const D=await duLieu(l,m,ten);const {g,S,plan}=D;
   const tt=t=>HX(cat(t,400)),bl=(a,ic)=>'<ul class="ds">'+a.map(x=>`<li><span>${ic||'•'}</span>${tt(x)}</li>`).join('')+'</ul>';
   const nenCo='<div class="co"></div><div class="troi">☺</div><div class="may m1"></div><div class="may m2"></div>';
   const sl=[];
   let _hop=0;let _sec='kd';plan.forEach(x=>{if(x.hide)return;let h='';if(x.sec&&(x.k==='muc'||x.k==='hd'||x.k==='lg'||x.k==='tn'))_sec=x.vt||x.sec;if(x.k==='dando')_sec='dd';
    if(x.k==='quiz'&&x.kd&&!_hop&&D.kd.length){_hop=1;sl.push(`<section class="sl" data-k="hop">${nenCo}<div class="khung"><h2 style="color:#EF6C00">🎁 Hộp quà bí mật</h2><div class="sub">Chọn một hộp quà – trả lời đúng câu hỏi trong hộp để nhận quà!</div><div class="hops">${D.kd.map((_,j)=>`<button class="hopq" data-hop="${j}"><span>🎁</span><b>Hộp ${j+1}</b></button>`).join('')}</div></div></section>`)}
    if(x.k==='bia')h=`${nenCo}<div class="khung bia"><div class="mon">${HX(m.toUpperCase())}</div><h1>${tt(ten)}</h1><div class="sub">Lớp ${l}${S.truong?' · '+HX(S.truong):''}</div>${S.gv?`<div class="sub">Giáo viên: ${HX(S.gv)}</div>`:''}</div>`;
    else if(x.k==='muc'){const _tg=D.TG&&D.TG[x.sec];h=`${nenCo}<div class="muc" style="color:#${x.c}">${HX(x.t)}</div><div class="sub c">${tt(x.sub||'')}${x.sec==='lt'&&D.lt.length?'<br>Mỗi câu 20 giây':''}</div>`+(_tg?`<div class="tgp" style="text-align:center;margin-top:10px"><span style="display:inline-block;background:#${x.c};color:#fff;font-weight:700;border-radius:999px;padding:6px 16px">⏱ Khoảng ${_tg} phút · Tiết học ${D.TG.tong} phút${D.TG.tong!==D.TG.chuan?' (chuẩn '+D.TG.chuan+')':''}</span></div><div style="display:flex;gap:3px;max-width:900px;margin:10px auto 0">${['kd','kp','lt','vd'].map(k=>`<div style="flex:${D.TG[k]};text-align:center;font-size:13px;padding:4px 2px;border-radius:6px;${k===x.sec?'background:#'+x.c+';color:#fff;font-weight:700':'background:#ECEFF1;color:#455A64'}">${HX(D.K[k][0])} ${D.TG[k]}′</div>`).join('')}</div>`:'');}
    else if(x.k==='lg'){const it=x.it;const ds=[it.d&&('<b>Nội dung:</b> '+tt(it.d)),it.v&&('<b>Nhiệm vụ:</b> '+tt(it.v)),it.q&&('<b>Câu hỏi:</b> '+tt(it.q)),it.c&&('<b>Chốt:</b> '+tt(it.c))].filter(Boolean);
     h=`${nenCo}<div class="khung"><h2 style="color:#AD1457">${it.nhom===1?'🔗 Tích hợp':'🔗 Lồng ghép'}: ${HX(it.ten)}</h2><ul class="ds">${(ds.length?ds:['Liên hệ nội dung '+HX(it.ten)+' với bài học.']).slice(0,4).map(t=>`<li><span>🔗</span>${t}</li>`).join('')}</ul>${it.tl?`<details class="chot" style="cursor:pointer"><summary>💬 Bấm xem gợi ý trả lời</summary>${tt(it.tl)}</details>`:''}</div>`}
    else if(x.k==='hook'){const hd=x.h;h=`${nenCo}<div class="khung"><h2 style="color:#EF6C00">💭 Em có biết?</h2>${bl((hd.buoc||[]).map(b=>b.gv||b.hs).filter(Boolean).slice(0,4),'❓')}</div>`}
    else if(x.k==='yc')h=`${nenCo}<div class="khung"><h2 style="color:#E53935">${HX(x.t||'🎯 Yêu cầu cần đạt')}</h2>${bl((x.ds.length?x.ds:['Nắm được kiến thức trọng tâm của bài và vận dụng giải bài tập.']).slice(0,6))}</div>`;
    else if(x.k==='hd'){const hd=x.h;const hs=hdDong(hd,D.thcs);const sec=D.K[x.sec||'kp']||D.K.kp;h=`${nenCo}<div class="tag" style="background:${x.sec==='lt'?'#2E7D32':'#7B1FA2'}">${HX(sec[1])}</div><div class="khung"><h2 style="color:${x.sec==='lt'?'#2E7D32':'#7B1FA2'}">${x.sec==='lt'?'✏️':'🔍'} ${tt(hd.ten)}</h2>${bl(hs.length?hs:[hd.muc_tieu||''],'▸')}${hd.chot?`<div class="chot">📌 ${tt(hd.chot)}</div>`:''}</div>`}
    else if(x.k==='chot')h=`${nenCo}<div class="khung"><h2 style="color:#7B1FA2">📌 Ghi nhớ</h2>${bl(x.ds.slice(0,5))}</div>`;
    else if(x.k==='mp'||x.k==='tn'){const _a=x.ds.find(y=>y._h);const lt=x.sec==='lt';
     const nut=y=>y.k==='x3'?`<div class="mpi x3"><b class="nh3">🧩 ${HX(NHAN.x3)}</b> <span>${tt(y.ten)}</span><div class="x3m">${(y.muc&&y.muc.length?y.muc:['Lắp ghép theo bài']).map((t,j)=>`<button class="mpmo" data-mp="x3:${HX(String(y.i).replace(/\|\d+$/,'|'+(j+1)))}">▶ ${j+1}. ${tt(t)}</button>`).join('')}</div></div>`
      :`<div class="mpi"><button class="mpmo" data-mp="${y.k}:${HX(String(y.i))}">▶ ${HX(NHAN[y.loai]||'Mô phỏng')}: ${tt(y.ten)}${y.cho?' <i class="cho">(chờ duyệt – chỉ quản trị thấy)</i>':''}</button><div>${tt(y.mota)}</div></div>`;
     h=`${nenCo}<div class="tag" style="background:${x.vt==='vd'?'#00838F':lt?'#2E7D32':'#7B1FA2'}">${HX((D.K[x.vt||x.sec]||D.K.kp)[1])}</div><div class="khung"><h2 style="color:#2E7D32">${lt?'🧩 Thực hành với học liệu số':'🧪 Khám phá với mô phỏng, bài học 3D'}</h2>${_a&&!lt?`<img class="anhmp" src="${_a._h.d}" alt="">`:''}${x.ds.map(nut).join('')}<div class="chot xanh"><b>Cách dùng:</b> ${lt?'bấm nhiệm vụ để mở Xưởng thực hành 3D đúng bài ngay trên bài giảng → mời HS lên lắp → máy tự kiểm tra “đã lắp đúng” → cả lớp nhận xét.':'bấm tên học liệu để mở ngay trên bài giảng → HS dự đoán → thay đổi dữ liệu → quan sát → rút ra kết luận.'}</div></div>`}
    else if(x.k==='quiz'){const it=x.it;const cl=['#E53935','#1E88E5','#43A047','#FB8C00'];
     h=`${x.tag===D.K.lt[0]?'<div class="tg"><i></i></div><div class="het">⏰ Hết giờ!</div>':''}<div class="tag" style="background:${x.kd?'#EF6C00':x.tag===D.K.vd[0]?'#00838F':'#2E7D32'}">${HX(x.tag)} · Câu ${x.n}</div><div class="qbox${it._h?'':' rong'}"><div class="qq">${tt(it.q)}</div>${it._h?`<img src="${it._h.d}" alt="">`:''}</div>
      <div class="opts">${it.mc.map((op,j)=>`<button class="op" data-ok="${op===it.right?1:0}"><i style="background:${cl[j]}">${'ABCD'[j]}</i><span>${tt(op)}</span></button>`).join('')}</div>
      <div class="fb ok"><div class="lon">🎉 Đúng rồi!</div><div>Đáp án: <b>${tt(it.right)}</b></div>${it.g?`<div class="lg">${tt(it.g)}</div>`:''}<button class="nx">Tiếp tục ➜</button></div>
      <div class="fb sai"><div class="lon">🤔 Chưa đúng rồi!</div><div>Em đọc lại đề, suy nghĩ thêm và chọn lại nhé!</div><button class="lai">↺ Chọn lại</button></div>`}
    else if(x.k==='tl'){const it=x.it;h=`<div class="tag" style="background:${x.tag===D.K.kd[0]?'#EF6C00':x.tag===D.K.vd[0]?'#00838F':'#2E7D32'}">${HX(x.tag||'Luyện tập')} · Bài ${x.n}</div><div class="qbox${it._h?'':' rong'}"><div class="qq">${tt(it.q)}</div>${it._h?`<img src="${it._h.d}" alt="">`:''}</div><button class="xem">🎁 Mở hộp quà xem đáp án</button><div class="fb ok da"><div class="lon">✅ Đáp án</div><div>${tt(it.a)}</div>${it.g?`<div class="lg">${tt(it.g)}</div>`:''}<button class="nx">Tiếp tục ➜</button></div>`}
    else if(x.k==='vd'){const hd=x.hd;const ds=hd?hdDong(hd,D.thcs).slice(0,4):['Em hãy tìm trong cuộc sống quanh em những ví dụ liên quan đến bài học “'+cat(ten,60)+'”.','Chia sẻ với bạn bên cạnh và với người thân.'];h=`${nenCo}<div class="khung"><h2 style="color:#00838F">🌱 ${hd?tt(hd.ten):'Vận dụng'}</h2>${bl(ds,'★')}${hd&&hd.chot?`<div class="chot">📌 ${tt(hd.chot)}</div>`:''}</div>`}
    else if(x.k==='dando'){if(plan.some(p=>p.k==='quiz'&&!p.hide))sl.push(`<section class="sl" data-k="tongket">${nenCo}<div class="khung hep" style="text-align:center"><div class="muc nho" style="color:#2E7D32">🏆 Tổng kết</div><div class="lon2"><b id="tkd">0</b> / <b id="tks">0</b></div><div class="sub">câu trả lời đúng ngay lần đầu</div><div class="sao" id="tksao"></div></div></section>`);const _dd=x.hd?hdDong(x.hd,false).slice(0,4):[];h=`${nenCo}<div class="khung hep"><div class="muc nho" style="color:#1E88E5">${x.hd?tt(String(x.hd.ten).replace(/^\s*\d+\.\s*/,'')):'Dặn dò'}</div>${bl(_dd.length?_dd:['Ôn lại bài vừa học','Hoàn thành bài tập trong vở','Chuẩn bị bài tiếp theo'])}</div>`}
    else if(x.k==='ket')h=`${nenCo}<div class="muc" style="color:#E53935">Chúc các em học tốt!</div>`;
    const LN=laPH()?'':(()=>{try{const gvb=hd=>(hd&&hd.buoc||[]).map(b=>b.gv).filter(Boolean);
     if(x.k==='bia')return 'Ổn định lớp. Giới thiệu bài: “'+ten+'”. Nêu ngắn gọn em sẽ học được gì và vì sao bài học có ích.';
     if(x.k==='muc')return x.sec==='kd'?'Tổ chức trò chơi khởi động (2–3 phút): mời học sinh chọn hộp quà, trả lời câu ôn bài cũ; khen ngợi, dẫn dắt vào bài mới.':x.sec==='lt'?'Chuyển sang '+D.K.lt[1].toLowerCase()+': mỗi câu 20 giây; học sinh giơ bảng/thẻ đáp án; mời 1–2 em giải thích cách làm trước khi mở đáp án.':x.sec==='vd'?'Liên hệ thực tế: gợi ý tình huống gần gũi, khuyến khích học sinh tự nêu ví dụ.':'Chuyển hoạt động: '+(x.sub||x.t)+'.';
     if(x.k==='hook')return 'Đặt câu hỏi gợi mở, cho học sinh suy nghĩ 30 giây rồi chia sẻ; chưa vội kết luận đúng/sai. '+gvb(x.h).slice(0,3).join(' ');
     if(x.k==='yc')return 'Đọc yêu cầu cần đạt cùng học sinh; nhấn mạnh 1–2 yêu cầu trọng tâm sẽ kiểm tra cuối giờ.';
     if(x.k==='hd'){const g=gvb(x.h);return (x.h.muc_tieu&&!D.thcs?'Mục tiêu hoạt động: '+x.h.muc_tieu+'. ':'')+(g.length?(D.thcs?'d) Tổ chức thực hiện: ':'Giáo viên: ')+g.join(' → '):'Hướng dẫn học sinh làm việc cá nhân/cặp đôi, quan sát và hỗ trợ.')+(x.h.chot?' Chốt: '+x.h.chot:'')}
     if(x.k==='chot')return 'Cho học sinh đọc to phần ghi nhớ; kiểm tra nhanh bằng 1 câu hỏi miệng.';
     if(x.k==='lg'){const it=x.it;return 'Tích hợp/lồng ghép '+it.ten+' (khoảng 2–4 phút, nằm trong thời lượng hoạt động): '+[it.d,it.v&&('Giao nhiệm vụ: '+it.v),it.q&&('Hỏi: '+it.q+(it.tl?' – Dự kiến: '+it.tl:'')),it.c&&('Chốt: '+it.c)].filter(Boolean).join(' ')}
     if(x.k==='tn'&&x.sec==='lt')return 'Mở Xưởng thực hành 3D/mô phỏng đúng bài: mời 1–2 HS lên bảng tương tác thực hiện nhiệm vụ, cả lớp quan sát, góp ý; máy tự kiểm tra kết quả; GV chốt kiến thức vận dụng.';
     if(x.k==='mp'||x.k==='tn')return 'Trình chiếu mô phỏng: yêu cầu học sinh DỰ ĐOÁN trước, sau đó thay đổi thông số để kiểm chứng; hỏi “Điều gì thay đổi? Điều gì giữ nguyên? Vì sao?”; chốt kiến thức từ quan sát.';
     if(x.k==='quiz'){const it=x.it;return 'Đọc câu hỏi, cho học sinh suy nghĩ'+(x.tag==='Luyện tập'?' 20 giây':'')+'. Đáp án: '+it.right+'.'+(it.g?' Giải thích: '+it.g:'')}
     if(x.k==='tl'){const it=x.it;return (x.tag?x.tag+': ':'')+'Cho học sinh làm vào vở/bảng con, gọi 1 em trình bày. Đáp án: '+(it.a||it.right||'')+(it.g?'. Hướng dẫn: '+it.g:'')}
     if(x.k==='vd')return 'Giao nhiệm vụ vận dụng: '+gvb(x.hd).slice(0,3).join(' ')+' Khuyến khích học sinh chia sẻ ở nhà với người thân.';
     if(x.k==='ket')return 'Nhận xét tiết học, tuyên dương; dặn dò chuẩn bị bài sau.';return ''}catch(e){return ''}})();
    if(h&&D.TG&&x.k!=='bia'&&x.k!=='ket'&&D.TG[_sec]!=null){const T=D.TG,a=T.bd[_sec],b=a+T[_sec],nm=_sec==='dd'?'Củng cố, dặn dò':D.K[_sec][0];h+=`<div class="tgbd" style="position:absolute;top:10px;left:12px;z-index:5;background:rgba(255,255,255,.92);border:1px solid #CFD8DC;border-radius:999px;padding:3px 12px;font:600 13px/1.4 system-ui,sans-serif;color:#37474F">⏱ ${HX(nm)} · phút ${a}–${b} / ${T.tong}</div>`}
    if(h)sl.push(`<section class="sl${x.k==='quiz'||x.k==='tl'?' trang':''}" data-k="${x.k}"${x.k==='quiz'&&x.kd?' data-kd="1"':''}${x.k==='quiz'&&x.tag===D.K.lt[0]?' data-tg="20"':''}>${h}${LN?`<div class="ln"><b>🗣 Lời giảng gợi ý</b><div>${HX(cat(LN,900))}</div></div>`:''}</section>`)});
   const css=`*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;font-family:Arial,sans-serif;background:#000;-webkit-user-select:none;user-select:none}
   .deck{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.sl{position:absolute;width:min(100vw,177.7vh);height:min(56.25vw,100vh);background:#E3F2FD radial-gradient(#BBDEFB 1.2px,transparent 1.3px) 0 0/48px 48px;opacity:0;transition:opacity .5s;pointer-events:none;overflow:hidden;font-size:min(2.2vw,3.9vh)}.sl.on{opacity:1;pointer-events:auto}
   .co{position:absolute;left:0;right:0;top:0;height:6%;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40'%3E%3Cpath d='M0 0h20L10 30z' fill='%23E53935'/%3E%3Cpath d='M20 0h20L30 30z' fill='%23FDD835'/%3E%3Cpath d='M40 0h20L50 30z' fill='%2343A047'/%3E%3Cpath d='M60 0h20L70 30z' fill='%231E88E5'/%3E%3Cpath d='M80 0h20L90 30z' fill='%23FB8C00'/%3E%3Cpath d='M100 0h20L110 30z' fill='%238E24AA'/%3E%3C/svg%3E") repeat-x 0 0/auto 100%;border-top:3px solid #795548}
   .troi{position:absolute;right:3%;top:7%;width:8%;aspect-ratio:1;border-radius:50%;background:#FFD54F;border:3px solid #FFB300;display:flex;align-items:center;justify-content:center;font-size:2.2em;color:#F57F17}
   .may{position:absolute;width:10%;height:7%;background:#fff;border-radius:50px;box-shadow:2.5em -0.8em 0 .3em #fff}.m1{left:2%;bottom:5%}.m2{right:10%;bottom:4%}
   .khung{position:absolute;left:5%;right:5%;top:15%;bottom:8%;background:#fff;border:3px dashed #64B5F6;border-radius:26px;padding:3% 4%;box-shadow:0 6px 18px rgba(30,136,229,.18);overflow:auto}.khung.hep{left:18%;right:18%}
   .khung.bia{top:14%;bottom:16%;left:9%;right:9%;text-align:center;display:flex;flex-direction:column;justify-content:center}.bia .mon{color:#E53935;font-weight:bold;font-size:1.7em}.bia h1{color:#1565C0;font-size:2.3em;margin:.4em 0}
   .sub{color:#455A64;font-size:.95em;margin:.2em 0}.sub.c{position:absolute;top:62%;left:0;right:0;text-align:center}
   .muc{position:absolute;left:0;right:0;top:30%;text-align:center;font-size:4.2em;font-weight:bold;font-style:italic;-webkit-text-stroke:3px #fff;paint-order:stroke;text-shadow:4px 4px 0 rgba(21,101,192,.35)}.muc.nho{position:static;font-size:2.4em}
   h2{margin:0 0 .6em;font-size:1.5em}.ds{list-style:none;padding:0;margin:0}.ds li{display:flex;gap:.6em;margin:.45em 0;line-height:1.35}.ds li span{color:#1E88E5}
   .chot{margin-top:.8em;padding:.6em .9em;background:#FFF8E1;border:2px solid #FFB300;border-radius:14px;font-weight:bold;color:#0D47A1}.chot.xanh{background:#E8F5E9;border-color:#A5D6A7;color:#2E7D32;font-weight:normal}
   .mpi{margin:.5em 0}.mpi div{font-size:.75em;color:#546E7A;margin-left:1.2em}.mpi.x3{background:#F1F8E9;border:2px solid #C5E1A5;border-radius:14px;padding:.4em .7em}.mpi .x3m{display:flex;flex-wrap:wrap;gap:.4em;margin:.4em 0 0;font-size:.9em}.nh3{color:#33691E}.cho{color:#B45309;font-weight:normal}
   .tag{position:absolute;left:2%;top:3%;color:#fff;font-weight:bold;border-radius:30px;padding:.3em 1.1em;font-size:.8em}
   .qbox{position:absolute;left:3%;right:3%;top:11%;height:36%;background:#FFF8E1;border:2px solid #FFCC80;border-radius:14px;display:flex;align-items:center;gap:3%;padding:1.5% 2%}.qq{flex:1;font-weight:bold;font-size:1.15em;line-height:1.35;color:#263238}.qbox img{height:100%;max-width:42%;object-fit:contain;background:#fff;border-radius:8px}
   .opts{position:absolute;left:7%;right:7%;top:51%;bottom:4%;display:flex;flex-direction:column;justify-content:space-around}
   .op{display:flex;align-items:center;gap:1em;background:#263238;color:#fff;border:3px solid #fff;border-radius:50px;padding:.35em .5em;font-size:1.05em;cursor:pointer;text-align:left;font-family:inherit}.op:hover{background:#37474F}.op i{font-style:normal;width:1.9em;height:1.9em;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;flex:none}.op span{flex:1;text-align:center}
   .op.dung{background:#2E7D32}.op.sai{background:#C62828}
   .fb{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.6em;padding:6%;font-size:1.1em;z-index:3}.fb.on{display:flex}.fb.ok{background:rgba(232,245,233,.97)}.fb.sai{background:rgba(255,235,238,.97)}.fb .lon{font-size:2.6em;font-weight:bold;color:#2E7D32}.fb.sai .lon{color:#C62828}.lg{background:#fff;border:2px solid #A5D6A7;border-radius:12px;padding:.6em 1em;max-width:85%;font-size:.85em;text-align:left}
   .fb button,.xem{font:inherit;font-weight:bold;color:#fff;background:#2E7D32;border:0;border-radius:40px;padding:.4em 1.4em;cursor:pointer}.fb.sai button{background:#C62828}.xem{position:absolute;right:4%;bottom:5%;background:#EF6C00}.fb.da{background:rgba(255,248,225,.98)}.fb.da .lon{color:#2E7D32}
   .hops{display:flex;gap:4%;justify-content:center;margin-top:5%}.hopq{font:inherit;border:0;background:#fff3e0;border:3px solid #FFB74D;border-radius:22px;width:22%;padding:3% 0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:.3em;transition:transform .2s}.hopq:hover{transform:scale(1.06) rotate(-2deg)}.hopq span{font-size:3.2em}.hopq.mo{opacity:.45;filter:grayscale(1)}.hopq.mo span:after{content:'✔';font-size:.5em;color:#2E7D32}
   .tg{position:absolute;left:0;right:0;top:0;height:1.3%;background:#ffe0b2;z-index:2}.tg i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#43A047,#FDD835,#E53935);transition:width 1s linear}.het{position:absolute;right:3%;top:2.5%;background:#C62828;color:#fff;font-weight:bold;border-radius:20px;padding:.2em .8em;display:none;z-index:2}.het.on{display:block;animation:rung .4s 3}@keyframes rung{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
   .anhmp{float:right;width:42%;max-height:70%;object-fit:contain;margin:0 0 .5em 1em;border-radius:12px;border:2px solid #A5D6A7;background:#fff}.lon2{font-size:3.4em;color:#1565C0;margin:.2em 0}.sao{font-size:2.4em;letter-spacing:.1em}
   .mpmo{font:inherit;cursor:pointer;border:2px solid #A5D6A7;background:#E8F5E9;color:#1B5E20;border-radius:12px;padding:.25em .7em;font-weight:bold;text-align:left}.mpmo:hover{background:#C8E6C9}
   .mpdd{position:fixed;top:10px;right:12px;z-index:9;text-align:right}.mpdd #mpnut{border:0;border-radius:20px;padding:6px 14px;background:#2E7D32;color:#fff;font-weight:bold;cursor:pointer}.mpds{display:none;flex-direction:column;gap:6px;margin-top:6px;background:#fff;padding:8px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.25);max-width:46vw;font-size:14px}.mpdd.mo .mpds{display:flex}
   .nav{position:fixed;bottom:10px;right:12px;display:flex;gap:6px;z-index:9}.nav button{width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.85);font-size:20px;cursor:pointer}.so{position:fixed;bottom:18px;left:14px;color:#fff;font-size:13px;opacity:.7;z-index:9}
   .ln{display:none;position:absolute;left:2%;right:2%;bottom:9%;max-height:38%;overflow:auto;background:rgba(255,253,231,.97);border:2px solid #FBC02D;border-radius:14px;padding:.5em .9em;font-size:.62em;line-height:1.45;color:#3E2723;z-index:6;text-align:left}.ln b{color:#E65100}body.gn .ln{display:block}
   .gnut{position:fixed;bottom:10px;left:70px;z-index:9;border:0;border-radius:20px;padding:8px 14px;background:#FBC02D;color:#3E2723;font-weight:bold;cursor:pointer}
   @media print{body{display:none!important}}`;
   const js=`(function(){var S=[].slice.call(document.querySelectorAll('.sl')),i=0,so=document.getElementById('so');
    var KD=[].slice.call(document.querySelectorAll('.sl[data-kd]')),HOP=document.querySelector('.sl[data-k=hop]'),T=null,DA={},dung=0,tong=0;
    function dem(s){clearInterval(T);var g=+s.dataset.tg;if(!g||s.dataset.xong)return;var bar=s.querySelector('.tg i'),con=g;bar.style.width='100%';T=setInterval(function(){con--;bar.style.width=(con/g*100)+'%';if(con<=0){clearInterval(T);s.querySelector('.het').classList.add('on');am([[1568,.25],[1175,.25],[1568,.25],[1175,.4]])}},1000)}
    function show(n){i=Math.max(0,Math.min(S.length-1,n));S.forEach(function(s,k){s.classList.toggle('on',k===i)});so.textContent=(i+1)+' / '+S.length;var s=S[i];
     if(s.dataset.k==='tongket'){document.getElementById('tkd').textContent=dung;document.getElementById('tks').textContent=tong;var r=tong?dung/tong:0;document.getElementById('tksao').textContent=r>=.8?'⭐⭐⭐':r>=.5?'⭐⭐':'⭐';if(r>=.5)am([[523,.1],[659,.1],[784,.1],[1047,.35]])}
     if(s.dataset.kd&&HOP){/* bỏ qua câu khởi động khi bấm chuyển trang thường */}
     dem(s)}
    function sau(){var s=S[i];if(s&&s.dataset.k==='hop'){show(S.indexOf(KD[KD.length-1])+1);return}if(s&&s.dataset.kd){var con=document.querySelectorAll('.hopq:not(.mo)').length;show(con?S.indexOf(HOP):S.indexOf(KD[KD.length-1])+1);return}show(i+1)}
    var AC;function am(ns,kieu){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;ns.forEach(function(n){var o=AC.createOscillator(),g=AC.createGain();o.type=kieu||'sine';o.frequency.value=n[0];g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+n[1]);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+n[1]+.02);t+=n[1]*.85})}catch(e){}}
    var DUNG=[[784,.13],[988,.13],[1175,.13],[1568,.4]],SAI=[[220,.2],[165,.35]];
    document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.id==='mpnut'){b.parentNode.classList.toggle('mo');return}if(b.classList.contains('mpmo')){var p=b.dataset.mp.split(':');parent.postMessage({t:'tlgv-mp',k:p[0],i:p.slice(1).join(':')},'*');var dd=document.querySelector('.mpdd');if(dd)dd.classList.remove('mo');return}var s=b.closest('.sl');
     if(b.classList.contains('hopq')){b.classList.add('mo');show(S.indexOf(KD[+b.dataset.hop]));return}
     if(b.classList.contains('op')){var ok=b.dataset.ok==='1';var id=S.indexOf(s);if(!(id in DA)){DA[id]=ok;tong++;if(ok)dung++}if(ok){s.dataset.xong=1;clearInterval(T)}b.classList.add(ok?'dung':'sai');am(ok?DUNG:SAI,ok?'sine':'square');setTimeout(function(){s.querySelector(ok?'.fb.ok':'.fb.sai').classList.add('on')},450);return}
     if(b.classList.contains('lai')){b.closest('.fb').classList.remove('on');[].forEach.call(s.querySelectorAll('.op'),function(x){x.classList.remove('sai','dung')});return}
     if(b.classList.contains('xem')){s.querySelector('.fb').classList.add('on');am(DUNG);return}
     if(b.classList.contains('nx')){sau();return}
     if(b.id==='truoc')show(i-1);if(b.id==='sau')sau()});
    document.addEventListener('keydown',function(e){var k=e.key;if(k==='n'||k==='N'){document.body.classList.toggle('gn');return}if((e.ctrlKey||e.metaKey)&&/^[spu]$/i.test(k)){e.preventDefault();return}if(k==='ArrowRight'||k==='PageDown'||k===' ')sau();else if(k==='ArrowLeft'||k==='PageUp')show(i-1);else if(k==='Home')show(0);else if(k==='End')show(S.length-1)});
    document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('dragstart',function(e){e.preventDefault()});show(0)})();`;
   const doc=`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body><div class="deck">${sl.join('')}</div><div class="so" id="so"></div>${laPH()?'':`<button class="gnut" id="gnut" onclick="document.body.classList.toggle('gn')" title="Bật/tắt lời giảng gợi ý (phím N) – chỉ giáo viên xem, nên tắt khi chiếu cho học sinh">🗣 Lời giảng</button>`}${D.tn.length?`<div class="mpdd"><button id="mpnut" title="Học liệu số của bài: mô phỏng, bài học 3D, Xưởng thực hành 3D">🧪 Học liệu số (${D.tn.length})</button><div class="mpds">${D.tn.map(y=>`<button class="mpmo" data-mp="${y.k}:${HX(String(y.i))}">▶ ${HX(NHAN[y.loai]||'Mô phỏng')}: ${tt(y.ten)}</button>`).join('')}</div></div>`:''}<div class="nav"><button id="truoc">‹</button><button id="sau">›</button></div><script>${js}<\/script></body></html>`;
   TLGV_BV.xemHTML(doc,'Bài giảng điện tử – '+cat(ten,60));
   const _ng=D.tt?(D.tt.nguon==='ga'?'đồng bộ với giáo án soạn sẵn vừa mở':'đồng bộ với kế hoạch bài dạy vừa soạn (cùng hoạt động, cùng câu hỏi)'):D.g?'theo giáo án soạn sẵn của bài':'theo ngân hàng câu hỏi của bài';
   st.textContent=`▶ Đang trình chiếu bài giảng điện tử (${sl.length} trang, ${_ng}${D.tn.length?'; '+D.tn.length+' học liệu số: '+[...new Set(D.tn.map(y=>NHAN[y.loai]))].join(', '):''}) ngay trên ứng dụng. Dùng phím ← → hoặc nút ‹ › để chuyển trang; bấm đáp án để học sinh nghe âm thanh Đúng/Chưa đúng.`;return true}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e);console.warn(e)}}
 /* ---------- nút trong Soạn bài ---------- */
 function nutSoan(){const k=$('#k-slide');if(!k||$('#k-gadt'))return;const b=document.createElement('button');b.className='btn';b.id='k-gadt';b.style.background='#c43e1c';b.textContent='📊 Bài giảng điện tử (tương tác)';b.title='Bài giảng điện tử tương tác dạy trên lớp: khởi động trò chơi, yêu cầu cần đạt, hoạt động khám phá theo kế hoạch bài dạy, mô phỏng, câu hỏi bấm chọn có âm thanh Đúng/Sai, tổng kết sao.';k.parentNode.insertBefore(b,k.nextSibling);
  const thamSo=()=>({lop:+$('#k-lop').value,mon:$('#k-mon').value,ten:(($('#k-bai')||{}).value||'').trim(),st:$('#k-st')});
  b.onclick=async()=>{const o=thamSo();if(o.ten&&!layTT(o.lop,o.mon,o.ten)){const go=$('#k-go');if(go){if(o.st)o.st.textContent='⏳ Đang soạn kế hoạch bài dạy của bài để bài giảng điện tử đồng bộ…';go.click();for(let i=0;i<48&&!layTT(o.lop,o.mon,o.ten);i++)await new Promise(r=>setTimeout(r,250))}}
   return trinhChieu(o)};
  const d=document.createElement('button');d.className='btn sec';d.id='k-gadt-dl';d.textContent='⬇ .pptx (quản trị)';d.style.display='none';b.parentNode.insertBefore(d,b.nextSibling);d.onclick=()=>tai(thamSo());
  const hien=()=>{d.style.display=laQT()?'':'none'};hien();setInterval(hien,5000)}
 /* ---------- liên kết sâu: ?gadt=lop|mon|ci.bi  ·  ?mp=k:id ---------- */
 function lienKet(){let u;try{u=new URL(location.href)}catch(e){return}const ga=u.searchParams.get('gadt'),mp=u.searchParams.get('mp'),x3=u.searchParams.get('x3');if(!ga&&!mp&&!x3)return;
  const xoa=()=>{try{u.searchParams.delete('gadt');u.searchParams.delete('mp');u.searchParams.delete('x3');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}catch(e){}};
  if(x3){let n=0;const t=setInterval(()=>{if(++n>40)return clearInterval(t);if(window.moX3D){clearInterval(t);xoa();moX3(x3)}},500);return}
  if(mp){let n=0;const t=setInterval(()=>{if(++n>40)return clearInterval(t);const [k,i]=mp.split(':');if(k==='s'&&window.TLGV_SIM&&TLGV_SIM.DS.length){clearInterval(t);xoa();TLGV_SIM.mo(i)}else if(k==='h'&&window.TLGV_MP){clearInterval(t);xoa();const x=TLGV_MP.thuVien[+i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}},500);return}
  const [l,m,v,tenB]=ga.split('|');const can=(+l>=6)?'thcs':'th';try{if(localStorage.getItem('tlgv_cap')!==can){localStorage.setItem('tlgv_cap',can);store.set('lop',String(l));location.reload();return}}catch(e){}
  setTimeout(()=>{xoa();const nb=$('#nav button[data-t="ai"]');if(!nb)return;nb.click();const set=(id,val)=>{const s=document.getElementById(id);if(s&&[...s.options].some(o=>o.value==val||o.text==val)){s.value=val;s.dispatchEvent(new Event('change'))}};
   set('k-lop',l);set('k-mon',m);set('k-baisgk',v);const go=$('#k-go');if(go)go.click();
   const st=$('#k-st');if(st)st.insertAdjacentHTML('afterend','<div id="k-gadt-mo" class="note" style="margin:8px 0;padding:8px 12px;border:2px solid #c43e1c;border-radius:10px;background:#fff3e0">📊 <b>Bài giảng điện tử của bài này:</b> <button class="btn" type="button" id="k-gadt-mo-b">▶ Trình chiếu giáo án điện tử</button> </div>');
   const mo=()=>{if(tenB)trinhChieu({lop:+l,mon:m,ten:tenB,st:$('#k-st')||{}});else{const g=document.getElementById('k-gadt');if(g)g.click()}};const bb=document.getElementById('k-gadt-mo-b');if(bb)bb.onclick=mo;if(tenB)setTimeout(mo,800)},1500)}
 /* link dùng trong KHBD */
 window.TLGV_BG={tai,trinhChieu,dsMP,taiNguyen,loaiTen,loaiDS,napTN,sanSang,cungBai,layTT,moTN,NHAN,linkBai:(l,m,v,ten)=>URL_APP+'?gadt='+encodeURIComponent([l,m,v].concat(ten?[ten]:[]).join('|'))};
 const khoi=()=>{nutSoan();setTimeout(lienKet,2500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',khoi);else khoi();
})();
