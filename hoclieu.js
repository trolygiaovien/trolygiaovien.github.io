/* v15.9.148 – 📚 HỌC LIỆU SỐ: một trang tập hợp tài nguyên số theo Lớp · Môn · Bài.
   5 loại học liệu (tài liệu/SGK · bài giảng/slide · ngân hàng/đề · mô phỏng/trò chơi · tài nguyên mở)
   × 4 mục đích (chuẩn kiến thức · luyện tập & kiểm tra · hỗ trợ dạy & kèm con · bổ trợ & mở rộng).
   Thêm mới: xuất bài giảng PowerPoint (.pptx) từ giáo án soạn sẵn, thẻ kiến thức in A4, nghe tóm tắt bài. */
(function(){
 if(window.TLGV_HL)return;
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const laPH=()=>{try{return typeof laPhuHuynh==='function'&&laPhuHuynh()}catch(e){return false}};
 const soBai=t=>{const m=String(t||'').match(/Bài\s*(\d+)/i);return m?+m[1]:null};
 const LOAI={tl:['📘','Tài liệu & SGK số','#1565c0'],bg:['🎞️','Bài giảng & slide','#7b1fa2'],nh:['🗂️','Ngân hàng & đề số','#c62828'],pm:['🧪','Mô phỏng & trò chơi','#2e7d32'],mo:['🌐','Tài nguyên mở','#ef6c00']};

 /* ---------- giao diện ---------- */
 const css=`#t-hl .hl-sel{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}#t-hl .hl-sel label{flex:1;min-width:130px}#t-hl .hl-sel label.rong{flex:3;min-width:220px}
#t-hl .hl-tom{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}#t-hl .hl-tom span{background:#eef4ff;border:1px solid #d3e2fb;border-radius:999px;padding:4px 12px;font-size:13.5px}
#t-hl .hl-md{margin:16px 0 6px;padding:10px 14px;border-radius:12px;background:linear-gradient(90deg,#f5f9ff,#fff);border-left:5px solid #1565c0}
#t-hl .hl-md h3{margin:0;font-size:17px;color:#0d47a1}#t-hl .hl-md p{margin:3px 0 0;font-size:13.5px;color:#455a64}
#t-hl .hl-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
#t-hl .hl-c{text-align:left;background:#fff;border:1px solid #e1e8f0;border-radius:12px;padding:10px 12px;cursor:pointer;color:inherit;font:inherit;display:flex;flex-direction:column;gap:4px;transition:box-shadow .2s,transform .2s}
#t-hl .hl-c:hover{box-shadow:0 6px 18px rgba(13,71,161,.12);transform:translateY(-2px)}#t-hl .hl-c b{font-size:15px}#t-hl .hl-c small{color:#546e7a;line-height:1.4}
#t-hl .hl-tag{align-self:flex-start;font-size:11.5px;border-radius:999px;padding:1px 8px;color:#fff}
#t-hl .hl-bai{border:2px solid #c8e6c9;background:#f6fcf6;border-radius:14px;padding:12px 14px;margin-top:12px}
#t-hl .hl-bai .btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#t-hl .hl-st{font-size:13.5px;color:#2e7d32;margin-top:6px;min-height:18px}
#t-hl .hl-kc{background:#fffaf0;border:1px solid #ffe0b2;border-radius:12px;padding:10px 14px}#t-hl .hl-kc li{margin:4px 0}
#t-hl a.hl-c{text-decoration:none}`;
 function dung(){
  if($('#t-hl'))return;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const nb=$('#nav button[data-t="sgk"]')||$('#nav button[data-t="ct"]');if(!nb)return;
  const b=document.createElement('button');b.dataset.t='hl';b.textContent='📚 Học liệu số';nb.parentNode.insertBefore(b,nb);try{window.navXep&&setTimeout(()=>navXep(),0)}catch(_){}
  const sgk=$('#t-sgk');const sec=document.createElement('section');sec.id='t-hl';sec.className='hide';
  sec.innerHTML=`<div class="card"><h2>📚 Học liệu số</h2>
   <p class="note">Toàn bộ tài nguyên số của hệ thống, sắp theo <b>Lớp · Môn · Bài</b> và theo <b>4 mục đích sử dụng</b>: học đúng chuẩn kiến thức, luyện tập & kiểm tra, hỗ trợ giảng dạy & kèm con, bổ trợ & mở rộng. Chọn bài để có ngay <b>bộ học liệu của bài</b> (slide, giáo án điện tử, thẻ kiến thức, mô phỏng, luyện tập).</p>
   <div class="hl-sel"><label>Lớp<select id="hl-lop"></select></label><label>Môn<select id="hl-mon"></select></label><label class="rong">Bài (theo SGK)<select id="hl-bai"></select></label></div>
   <div class="hl-tom" id="hl-tom"></div><div id="hl-baibox"></div><div id="hl-ds"></div></div>`;
  (sgk&&sgk.parentNode?sgk.parentNode:document.querySelector('main')).insertBefore(sec,sgk||null);
  b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));
   try{$('#nav').classList.remove('mo');$('#nav-mat').classList.remove('mo');const tn=$('#nav-ten');if(tn)tn.textContent=b.textContent.trim()}catch(e){}
   document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('hide',s.id!=='t-hl'));try{store.set('tab','hl')}catch(e){}ve();try{scrollTo(0,0)}catch(e){}};
  const L=$('#hl-lop');L.innerHTML=[1,2,3,4,5,6,7,8,9].map(l=>`<option value="${l}">Lớp ${l}</option>`).join('');
  try{L.value=typeof lopLuu==='function'?lopLuu():'1'}catch(e){}   /* chọn lớp 6–9 / 1–5 khác cấp: ứng dụng tự chuyển cấp và tải lại, trang này được mở lại */
  L.onchange=()=>{monLai();ve()};$('#hl-mon').onchange=()=>{baiLai();ve()};$('#hl-bai').onchange=ve;monLai();
  try{if(/[?#&]t=hl(&|$)/.test(location.search+'&'+location.hash))setTimeout(()=>b.click(),300)}catch(e){}
 }
 function monLai(){const l=+$('#hl-lop').value,s=$('#hl-mon'),cu=s.value;let ms=[];try{ms=monTheoLop(l)}catch(e){ms=['Toán','Tiếng Việt']}
  s.innerHTML=ms.map(m=>`<option>${E(m)}</option>`).join('');s.value=ms.includes(cu)?cu:(ms.includes('Toán')?'Toán':ms[0]);baiLai()}
 function baiLai(){const l=+$('#hl-lop').value,m=$('#hl-mon').value;let B=null;try{B=baiCua(l,m)}catch(e){}
  $('#hl-bai').innerHTML='<option value="">— Cả môn (chọn bài để có bộ học liệu của bài) —</option>'+(B||[]).map((c,ci)=>`<optgroup label="${E(c[0])}">`+c[1].map((b,bi)=>`<option value="${ci}.${bi}">${E(b[0])}</option>`).join('')+'</optgroup>').join('')}
 const tenBai=()=>{const o=$('#hl-bai').selectedOptions[0];return o&&o.value?o.text:''};

 /* ---------- mô phỏng theo lớp/môn/bài ---------- */
 function dsMP(l,m,ten){const r=[],n=soBai(ten);try{if(window.tlgvMP3D)tlgvMP3D(l,m,'').forEach(x=>r.push(x))}catch(e){}
  if(m==='Toán'&&window.TLGV_MP)TLGV_MP.thuVien.forEach((x,i)=>{if(String(x[2])===String(l))r.push({k:'h',i,ten:x[0],bai:x[3]||'',mota:x[4]||''})});
  if(window.TLGV_SIM)TLGV_SIM.DS.forEach(x=>{if(x.mon===m&&String(x.lop)===String(l))r.push({k:'s',i:x.id,ten:x.ten,bai:x.bai||'',mota:x.mota||''})});
  return ten?r.filter(x=>n!=null?soBai(x.bai)===n:String(x.bai).trim()===ten.trim()):r}
 const mpCard=x=>`<button type="button" class="mpcard hl-c" data-k="${x.k}" data-i="${E(String(x.i))}"><span class="hl-tag" style="background:${x.k==='g'?'#1d5556':LOAI.pm[2]}">${x.k==='g'?'🧊 Bài học 3D':x.k==='s'?'🎛 Mô phỏng tương tác':'✋ Hình kéo thả'}</span><b>${E(x.ten)}</b><small>${E(x.mota)}</small></button>`;

 /* ---------- giáo án soạn sẵn (chỉ giáo viên) ---------- */
 async function layGA(l,m,ten){if(laPH()||typeof gaLay!=='function')return null;let ds=null;try{ds=await gaLay(m,l)}catch(e){}
  if(!Array.isArray(ds)||!ds.length)return null;const n=soBai(ten),t=String(ten).toLowerCase().trim();
  return ds.find(g=>String(g.bai||'').toLowerCase().trim()===t)||(n!=null?ds.find(g=>soBai(g.bai)===n):null)||ds.find(g=>t&&String(g.bai||'').toLowerCase().includes(t.replace(/^bài\s*\d+[.:]\s*/,'')))||null}
 const chotCua=g=>{const r=[];(g.tiet||[]).forEach(t=>(t.hoat_dong||[]).forEach(h=>{if(h.chot)r.push(String(h.chot))}));return r};

 /* ---------- đi tới công cụ có sẵn, đặt sẵn lớp/môn ---------- */
 const SEL={pbt:['p-lop','p-mon'],de:['d-lop','d-mon'],lt:['lt-lop','lt-mon'],sgk:['sg-lop','sg-mon'],mp:['mp-lop','mp-mon'],bd:['bd-lop','bd-mon'],pd:['pd-lop','pd-mon'],kd:['kd-lop','kd-mon'],kh:['kh-lop','kh-mon'],tc:['g-lop','g-mon'],ai:['k-lop','k-mon'],nhq:['nhq-lop','nhq-mon']};
 const datSel=(id,v)=>{const s=document.getElementById(id);if(!s||v==null)return false;const o=[...s.options].find(o=>o.value==v||o.text==v);if(!o)return false;if(s.value!==o.value){s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}))}return true};
 function di(tab,dat){const b=$(`#nav button[data-t="${tab}"]`);if(!b)return;const l=$('#hl-lop').value,m=$('#hl-mon').value,p=SEL[tab];
  if(tab==='mp'){b.click();datSel('mp-mon',m);datSel('mp-lop',l);return}
  if(p){datSel(p[0],l);datSel(p[1],m)}if(dat)dat();b.click()}
 const coTab=t=>{const b=$(`#nav button[data-t="${t}"]`);return b&&!b.classList.contains('hide')};

 /* ---------- danh mục theo 4 mục đích ---------- */
 const MD=[
  ['🎯 1. Học liệu chuẩn kiến thức','Hệ thống bài học theo chương trình GDPT 2018, theo chủ đề, lớp, môn.',[
   ['tl','Nội dung SGK theo bài','Mục lục, kiến thức trọng tâm từng bài của lớp/môn đã chọn.','sgk'],
   ['tl','Chương trình & yêu cầu cần đạt','Khung chương trình, yêu cầu cần đạt theo CT GDPT 2018.','ct'],
   ['tl','Công thức – kiến thức cần nhớ','Bảng tra nhanh công thức, quy tắc, ghi nhớ.','cth'],
   ['tl','Kế hoạch dạy học cả năm','Phân phối chương trình, tiến độ theo tuần.','kh']]],
  ['📝 2. Luyện tập & kiểm tra','Ngân hàng câu hỏi, phiếu, đề — xuất Word/PDF hoặc làm trực tuyến, chấm tự động.',[
   ['nh','Phiếu bài tập','Tạo phiếu theo bài/chủ đề, câu hỏi theo mức độ quy định (tiểu học: Mức 1–3 theo TT 27/2020; THCS: Nhận biết – Thông hiểu – Vận dụng), có đáp án; in hoặc giao trực tuyến.','pbt'],
   ['nh','Đề kiểm tra','Đề theo ma trận, đặc tả; xuất Word/PDF; nhiều mã đề.','de'],
   ['nh','Luyện tập trực tuyến','Học sinh làm bài trên máy, chấm ngay, xem lời giải.','lt'],
   ['nh','Kho đề tham khảo','Đề giữa kì, cuối kì các năm để ôn luyện.','kd'],
   ['nh','Ngân hàng câu hỏi của giáo viên','Câu hỏi giáo viên tự soạn, dùng lại cho phiếu và đề.','nhq'],
   ['nh','Kết quả & thống kê','Điểm, tiến bộ, câu sai nhiều để ôn lại.','kq']]],
  ['🤝 3. Hỗ trợ giảng dạy & kèm con','Kế hoạch bài dạy, slide, lời giải chi tiết, nhận xét – đánh giá năng lực và tiến độ.',[
   ['bg','Soạn bài & slide bài giảng','Kế hoạch bài dạy theo CV 2345 và slide trình chiếu tự động.','ai'],
   ['pm','Mô phỏng – thí nghiệm ảo','Mô phỏng tương tác, hình kéo thả, phiếu khám phá in kèm.','mp'],
   ['tl','Nhận xét – đánh giá','Lời nhận xét theo năng lực, phẩm chất, môn học.','nx'],
   ['bg','Cài giọng đọc (nghe bài)','Giọng đọc tiếng Việt để nghe đề, nghe bài.','giong'],
   ['nh','Hỗ trợ học sinh chưa đạt','Phiếu phụ đạo từ dễ đến khó, bám lỗi sai thường gặp.','pd'],
   ['tl','Sổ đánh giá','Theo dõi mức đạt của từng học sinh theo TT 27/22.','so']]],
  ['🌱 4. Bổ trợ & mở rộng','Chuyên đề bồi dưỡng, ôn tập, tình huống – trò chơi củng cố.',[
   ['nh','Bồi dưỡng học sinh giỏi','Bài nâng cao, phát triển tư duy theo chủ đề.','bd'],
   ['pm','Trò chơi học tập','Rung chuông vàng, Ai là triệu phú… dùng câu hỏi đúng bài.','tc'],
   ['pm','Công cụ lớp học','Gọi tên ngẫu nhiên, chia nhóm, đồng hồ, bảng điểm thi đua.','lop']]]];
 const MO=[['Hành trang số – NXB Giáo dục Việt Nam','Đọc sách giáo khoa điện tử, sách giáo viên, tài nguyên kèm sách (cần tài khoản miễn phí).','https://hanhtrangso.nxbgd.vn/'],
  ['Kho bài giảng & học liệu số – Bộ GD&ĐT','Bài giảng minh họa, học liệu số dùng chung các môn lớp 1–12.','https://igiaoduc.vn/'],
  ['Cổng thông tin điện tử Bộ GD&ĐT','Văn bản chỉ đạo, chương trình GDPT 2018, thông báo học liệu mới.','https://moet.gov.vn/']];
 const KC={1:['Mỗi ngày 15–20 phút là đủ; học lúc con tỉnh táo, ngồi đúng tư thế.','Đọc to cùng con, chỉ tay theo chữ; khen ngay khi con làm đúng.','Dùng đồ vật thật (que tính, đồ chơi) để đếm, cộng, trừ trước khi làm trên giấy.','Không làm thay: hỏi “Con nghĩ thế nào?” rồi để con tự sửa.'],
  4:['Cho con tự đọc đề, gạch chân điều đã cho và điều cần tìm.','Khuyến khích tóm tắt bằng sơ đồ đoạn thẳng, hình vẽ.','Sau mỗi bài, con kể lại cách làm bằng lời — nói được là hiểu.','Xem phần “Kết quả” để biết chủ đề con hay sai và luyện lại đúng chỗ đó.'],
  6:['Để con tự lập kế hoạch học tuần; cha mẹ đồng hành, kiểm tra cuối tuần.','Khi con sai, cùng xem lời giải chi tiết và tìm bước bị nhầm.','Dùng mô phỏng để con tự thay số liệu, dự đoán rồi kiểm chứng.','Khuyến khích con giải thích cho người khác — cách học nhớ lâu nhất.']};
 const kcCua=l=>KC[l>=6?6:l>=4?4:1];

 /* ---------- vẽ trang ---------- */
 let _lan=0;
 async function ve(){const lan=++_lan;const l=+$('#hl-lop').value,m=$('#hl-mon').value,ten=tenBai(),ph=laPH();
  let B=null;try{B=baiCua(l,m)}catch(e){}const nBai=(B||[]).reduce((s,c)=>s+c[1].length,0),mpAll=dsMP(l,m,'');
  $('#hl-tom').innerHTML=`<span>📘 ${nBai||'—'} bài trong SGK</span><span>🧪 ${mpAll.length} mô phỏng</span><span>🎞 Slide tự động mọi bài</span><span>🗂 Phiếu · đề · luyện tập theo bài</span>`;
  /* danh mục */
  let h='';MD.forEach(([t,mt,ds])=>{const cards=ds.filter(x=>coTab(x[3]));if(!cards.length)return;
   h+=`<div class="hl-md"><h3>${t}</h3><p>${mt}</p></div><div class="hl-g">${cards.map(x=>`<button type="button" class="hl-c" data-di="${x[3]}"><span class="hl-tag" style="background:${LOAI[x[0]][2]}">${LOAI[x[0]][0]} ${LOAI[x[0]][1]}</span><b>${E(x[1])}</b><small>${E(x[2])}</small></button>`).join('')}</div>`;
   if(t.startsWith('🤝'))h+=`<div class="hl-kc" style="margin-top:10px"><b>👨‍👩‍👧 Gợi ý kèm con học ${m} lớp ${l}</b><ul>${kcCua(l).map(x=>`<li>${E(x)}</li>`).join('')}</ul></div>`});
  h+=`<div class="hl-md" style="border-left-color:${LOAI.mo[2]}"><h3>🌐 Tài nguyên mở – nguồn chính thống</h3><p>Liên kết ngoài, mở trong thẻ mới. Trợ lý Giáo viên không sao chép nội dung SGK; thầy cô và phụ huynh đọc SGK điện tử tại nguồn chính thức.</p></div>
   <div class="hl-g">${MO.map(x=>`<a class="hl-c" href="${x[2]}" target="_blank" rel="noopener"><span class="hl-tag" style="background:${LOAI.mo[2]}">${LOAI.mo[0]} ${LOAI.mo[1]}</span><b>${E(x[0])}</b><small>${E(x[1])}</small></a>`).join('')}</div>`;
  $('#hl-ds').innerHTML=h;
  /* bộ học liệu của bài */
  const box=$('#hl-baibox');if(!ten){box.innerHTML='';return}
  const mps=dsMP(l,m,ten);
  box.innerHTML=`<div class="hl-bai"><b style="font-size:16px">📦 Bộ học liệu của bài: ${E(ten)}</b> <span class="note">(${E(m)} ${l})</span>
   <div class="btns">
    <button class="btn" data-hl="slide">🎞 Slide trình chiếu</button>
    ${ph?'':'<button class="btn" data-hl="pptx" style="background:#c43e1c">📊 Giáo án điện tử</button><button class="btn sec" data-hl="khbd">📝 Kế hoạch bài dạy</button>'}
    <button class="btn sec" data-hl="the">🗂 Thẻ kiến thức (in A4)</button>
    <button class="btn sec" data-hl="nghe">🔊 Nghe tóm tắt bài</button>
    <button class="btn sec" data-hl="pbt">📝 Phiếu bài tập bài này</button>
    <button class="btn sec" data-hl="lt">✏️ Luyện tập trực tuyến</button></div>
   <div class="hl-st" id="hl-st"></div>
   ${mps.length?`<div style="margin-top:8px"><b>🧪 Mô phỏng dùng cho bài (${mps.length})</b><div class="hl-g" style="margin-top:6px">${mps.map(mpCard).join('')}</div></div>`:'<p class="note" style="margin:6px 0 0">Bài này chưa có mô phỏng riêng — xem thêm mục Mô phỏng của môn.</p>'}</div>`;
  if(!ph){const g=await layGA(l,m,ten);if(lan!==_lan)return;const s=$('#hl-st');if(s)s.textContent=g?`✅ Có giáo án soạn sẵn (${(g.tiet||[]).length} tiết, ${(g.yccd||[]).length} yêu cầu cần đạt) — giáo án điện tử và thẻ kiến thức lấy từ giáo án này.`:'ℹ️ Bài này chưa có giáo án soạn sẵn: giáo án điện tử và thẻ kiến thức sẽ dựng từ nội dung bài và ngân hàng câu hỏi.'}
 }

 /* ---------- nội dung bài khi chưa có giáo án: lấy từ chương trình + ngân hàng ---------- */
 const DUNG=new Set('một số các và của cho với trong theo những được bài em học tập luyện ôn thực hành trải nghiệm sử dụng phần tiết chủ đề'.split(' '));
 function ndKhop(l,m,ten){let nd=[];try{nd=noiDung(l,m)||[]}catch(e){return[]}const n=soBai(ten);
  try{const ids=(typeof BAITOAN!=='undefined'&&BAITOAN[l]&&n!=null&&BAITOAN[l]['Bài '+n])||null;if(m==='Toán'&&ids&&ids.length){const r=nd.filter(x=>x.s&&ids.includes(x.s.id));if(r.length)return r}}catch(e){}
  const kw=String(ten).replace(/^Bài\s*\d+[.:]?\s*/i,'').toLowerCase().split(/[\s,.;:()–-]+/).filter(w=>w.length>1&&!DUNG.has(w));if(!kw.length)return[];
  const can=Math.max(1,Math.ceil(kw.length*0.6));return nd.filter(x=>{const t=String(x.ten||'').toLowerCase();return kw.filter(w=>t.includes(w)).length>=can})}
 function ndThay(l,m,ten){const r={yccd:[],chot:[],cau:[]};const seen=new Set();
  ndKhop(l,m,ten).forEach(x=>{const t=String(x.ten||'').replace(/^Nâng cao – /,'').replace(/\s*–\s*(vận dụng|nâng cao).*$/i,'');if(t&&!seen.has(t)&&r.yccd.length<6){seen.add(t);r.yccd.push(t)}if(x.s&&x.s.yc&&r.chot.length<6&&!r.chot.includes(String(x.s.yc)))r.chot.push(String(x.s.yc))});
  return r}

 /* ---------- PowerPoint (.pptx) ---------- */
 const napPptx=()=>window.PptxGenJS?Promise.resolve(window.PptxGenJS):(window._pptxP||(window._pptxP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js';s.onload=()=>res(window.PptxGenJS);s.onerror=()=>{window._pptxP=null;rej(new Error('Không tải được thư viện PowerPoint (kiểm tra mạng).'))};document.head.appendChild(s)})));
 const cat=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1)+'…':t};
 async function taoPptx(){const st=$('#hl-st'),l=+$('#hl-lop').value,m=$('#hl-mon').value,ten=tenBai();
  try{if(window.TLGV_BV&&!TLGV_BV.qt())return;if(typeof ccSk==='function'&&!(await ccSk('xuat',m,l,'PowerPoint '+ten)))return;
   st.textContent='Đang dựng bài giảng PowerPoint…';const [P,g]=await Promise.all([napPptx(),layGA(l,m,ten)]);
   const S=(typeof store!=='undefined'&&store.get('cfg',{}))||{};const p=new P();p.layout='LAYOUT_WIDE';p.title=ten;p.author=S.gv||'Trợ lý Giáo viên';
   const XANH='0D47A1',CAM='EF6C00',NEN='F5F9FF',F='Arial';
   p.defineSlideMaster({title:'ND',background:{color:'FFFFFF'},objects:[{rect:{x:0,y:0,w:13.33,h:0.12,fill:{color:XANH}}},{rect:{x:0,y:7.38,w:13.33,h:0.12,fill:{color:CAM}}},
    {text:{text:`${m} ${l} · ${cat(ten,70)}`,options:{x:0.4,y:7.0,w:9,h:0.35,fontSize:11,color:'78909C',fontFace:F}}},{text:{text:'trolygiaovienonline.vn',options:{x:9.4,y:7.0,w:3.6,h:0.35,fontSize:11,color:'78909C',align:'right',fontFace:F}}}],slideNumber:{x:12.6,y:0.25,fontSize:11,color:'90A4AE'}});
   const tieuDe=(s,t)=>s.addText(t,{x:0.5,y:0.35,w:12.2,h:0.8,fontSize:28,bold:true,color:XANH,fontFace:F,fit:'shrink'});
   const ds=(s,arr,o)=>s.addText(arr.map(t=>({text:cat(t,220),options:{bullet:true,breakLine:true}})),Object.assign({x:0.7,y:1.35,w:11.9,h:5.4,fontSize:20,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:8,fit:'shrink'},o||{}));
   /* bìa */
   let s=p.addSlide();s.background={color:XANH};s.addShape(p.ShapeType.ellipse,{x:9.6,y:-1.2,w:5,h:5,fill:{color:'1E88E5',transparency:40},line:{color:'1E88E5',transparency:100}});
   s.addText(`${m} · Lớp ${l}`,{x:0.8,y:1.4,w:8,h:0.5,fontSize:18,color:'BBDEFB',fontFace:F});
   s.addText(ten,{x:0.8,y:2.0,w:11.5,h:2.2,fontSize:40,bold:true,color:'FFFFFF',fontFace:F,fit:'shrink',valign:'top'});
   s.addText([S.truong||'',S.gv?('Giáo viên: '+S.gv):''].filter(Boolean).join('\n')||' ',{x:0.8,y:4.8,w:11,h:1,fontSize:18,color:'E3F2FD',fontFace:F});
   const yc=g?(g.yccd||[]):ndThay(l,m,ten).yccd;
   s=p.addSlide({masterName:'ND'});tieuDe(s,'🎯 Yêu cầu cần đạt');ds(s,yc.length?yc:['Hiểu và vận dụng được kiến thức trọng tâm của bài.']);
   if(g){const nl=[].concat(g.nang_luc_chung||[],g.pham_chat||[]);if(nl.length){s=p.addSlide({masterName:'ND'});tieuDe(s,'💡 Năng lực – Phẩm chất');ds(s,nl)}
    const dd=g.do_dung||{};const a=[].concat((dd.gv||[]).map(x=>'GV: '+x),(dd.hs||[]).map(x=>'HS: '+x));if(a.length){s=p.addSlide({masterName:'ND'});tieuDe(s,'🧰 Đồ dùng dạy học');ds(s,a)}
    (g.tiet||[]).forEach((t,ti)=>{const nt=(g.tiet||[]).length;
     if(nt>1){s=p.addSlide();s.background={color:NEN};s.addText(`Tiết ${ti+1}`,{x:0.8,y:2.3,w:11.7,h:1,fontSize:24,color:CAM,bold:true,fontFace:F,align:'center'});s.addText(t.ten||'',{x:0.8,y:3.2,w:11.7,h:1.4,fontSize:32,color:XANH,bold:true,fontFace:F,align:'center',fit:'shrink'})}
     (t.hoat_dong||[]).forEach(hd=>{s=p.addSlide({masterName:'ND'});tieuDe(s,cat(hd.ten,80)+(hd.phut?`  (${hd.phut} phút)`:''));
      let y=1.3;if(hd.muc_tieu){s.addText('Mục tiêu: '+cat(hd.muc_tieu,240),{x:0.7,y,w:11.9,h:0.8,fontSize:16,italic:true,color:'546E7A',fontFace:F,fit:'shrink'});y+=0.85}
      const hs=(hd.buoc||[]).map(b=>b.hs).filter(Boolean);
      s.addText(hs.length?hs.slice(0,6).map(t=>({text:cat(t,200),options:{bullet:{code:'25B8'},breakLine:true}})):[{text:'Thảo luận, trình bày, nhận xét.'}],{x:0.7,y,w:11.9,h:(hd.chot?5.2:6.4)-y,fontSize:20,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:6,fit:'shrink'});
      if(hd.chot)s.addText('📌 '+cat(hd.chot,300),{x:0.7,y:5.3,w:11.9,h:1.4,fontSize:18,bold:true,color:'0D47A1',fill:{color:'E3F2FD'},fontFace:F,valign:'middle',margin:10,fit:'shrink'});
      const nt2=(hd.buoc||[]).map((b,i)=>`${i+1}. GV: ${b.gv||''}\n   HS: ${b.hs||''}`).join('\n');if(nt2)s.addNotes(nt2)})})}
   else{const c=ndThay(l,m,ten).chot;if(c.length){s=p.addSlide({masterName:'ND'});tieuDe(s,'📌 Kiến thức trọng tâm');ds(s,c)}
    let cau=[];const _nd=ndKhop(l,m,ten);try{if(typeof cauTu==='function')cau=(cauTu(_nd,5,'chuan')||[]).filter(x=>x&&x.q)}catch(e){}
    if(!cau.length)try{_nd.filter(x=>x.kind==='gen'&&x.s).slice(0,4).forEach(x=>{try{const it=genItem(x.s,false);if(it&&it.q)cau.push(it)}catch(e){}})}catch(e){}
    cau.forEach((it,i)=>{s=p.addSlide({masterName:'ND'});tieuDe(s,`✏️ Luyện tập – Câu ${i+1}`);s.addText(cat(it.q,400),{x:0.7,y:1.4,w:11.9,h:it.mc?2.4:3.6,fontSize:24,color:'263238',fontFace:F,valign:'top',fit:'shrink'});if(it.mc&&it.mc.length)s.addText(it.mc.map((o,j)=>({text:'ABCD'[j]+'. '+cat(o,120),options:{breakLine:true}})),{x:0.9,y:3.9,w:11.5,h:2.8,fontSize:20,color:'37474F',fontFace:F,valign:'top',paraSpaceAfter:6,fit:'shrink'});const _da=it.mc?(('ABCD'[it.mc.indexOf(it.right)]||'')+'. '+it.right):it.a;if(_da!=null)s.addNotes('Đáp án: '+_da)})}
   s=p.addSlide();s.background={color:'2A9D7F'};s.addText('Củng cố – Dặn dò',{x:0.8,y:1.8,w:11.7,h:1.2,fontSize:40,bold:true,color:'FFFFFF',fontFace:F,align:'center'});
   s.addText('Hôm nay em học được điều gì?\nHoàn thành bài tập · Chuẩn bị bài sau',{x:0.8,y:3.3,w:11.7,h:1.6,fontSize:22,color:'E8F5E9',fontFace:F,align:'center'});
   await p.writeFile({fileName:(cat(ten,60).replace(/[\\/:*?"<>|]/g,'')||'bai-giang')+'.pptx'});
   st.textContent='✅ Đã tải file PowerPoint'+(g?' (dựng từ giáo án soạn sẵn; lời GV–HS từng bước nằm trong phần Ghi chú của slide)':'')+'. Mở bằng PowerPoint, Google Trang trình bày hoặc Canva để chỉnh sửa.'}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e)}}

 /* ---------- Thẻ kiến thức A4 ---------- */
 async function inThe(){const st=$('#hl-st'),l=+$('#hl-lop').value,m=$('#hl-mon').value,ten=tenBai();
  if(typeof ccSk==='function'&&!(await ccSk('xuat',m,l,'Thẻ kiến thức '+ten)))return;
  const w=window.open('','_blank');if(!w){st.textContent='⚠️ Trình duyệt chặn cửa sổ mới — hãy cho phép cửa sổ bật lên.';return}
  w.document.write('<p style="font-family:Arial;padding:20px">Đang chuẩn bị thẻ kiến thức…</p>');
  const g=await layGA(l,m,ten),t=g?{yccd:g.yccd||[],chot:chotCua(g)}:ndThay(l,m,ten);
  const mps=dsMP(l,m,ten).slice(0,4);
  const li=a=>a.map(x=>`<li>${E(x)}</li>`).join('');
  w.document.open();w.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Thẻ kiến thức – ${E(ten)}</title><style>
  @page{size:A4;margin:12mm}body{font-family:Arial,sans-serif;color:#263238;margin:0}.dau{background:linear-gradient(135deg,#0d47a1,#1e88e5);color:#fff;border-radius:14px;padding:14px 18px}
  .dau small{opacity:.85}.dau h1{margin:4px 0 0;font-size:24px}.o{border-radius:12px;padding:10px 14px;margin-top:12px;break-inside:avoid}.o h2{margin:0 0 6px;font-size:17px}
  .a{background:#e3f2fd;border:2px solid #90caf9}.b{background:#fff8e1;border:2px solid #ffcc80}.c{background:#e8f5e9;border:2px solid #a5d6a7}.d{background:#f3e5f5;border:2px solid #ce93d8}
  li{margin:4px 0;line-height:1.45}.ke{border-bottom:1px dotted #90a4ae;height:26px}.chan{margin-top:14px;font-size:11px;color:#90a4ae;text-align:center}
  .nut{position:fixed;top:10px;right:10px}@media print{.nut{display:none}}</style></head><body>
  <button class="nut" onclick="print()">🖨 In thẻ</button>
  <div class="dau"><small>${E(m)} · Lớp ${l}</small><h1>${E(ten)}</h1></div>
  <div class="o a"><h2>🎯 Em cần đạt</h2><ul>${li(t.yccd.length?t.yccd:['Nắm được kiến thức trọng tâm của bài.'])}</ul></div>
  <div class="o b"><h2>📌 Điều cần nhớ</h2>${t.chot.length?`<ul>${li(t.chot)}</ul>`:'<div class="ke"></div><div class="ke"></div><div class="ke"></div>'}</div>
  ${mps.length?`<div class="o c"><h2>🧪 Khám phá thêm bằng mô phỏng</h2><ul>${li(mps.map(x=>x.ten+(x.mota?' — '+x.mota:'')))}</ul></div>`:''}
  <div class="o d"><h2>✍️ Em tự ghi lại / ví dụ của em</h2><div class="ke"></div><div class="ke"></div><div class="ke"></div><div class="ke"></div></div>
  <div class="chan">Trợ lý Giáo viên · trolygiaovienonline.vn</div></body></html>`);w.document.close()}

 /* ---------- Nghe tóm tắt ---------- */
 async function nghe(){const st=$('#hl-st'),l=+$('#hl-lop').value,m=$('#hl-mon').value,ten=tenBai();
  if(!window.speechSynthesis){st.textContent='⚠️ Trình duyệt chưa hỗ trợ đọc.';return}
  if(speechSynthesis.speaking){speechSynthesis.cancel();st.textContent='Đã dừng đọc.';return}
  const g=await layGA(l,m,ten),t=g?{yccd:g.yccd||[],chot:chotCua(g)}:ndThay(l,m,ten);
  let txt=ten+'. '+(t.yccd.length?'Em cần đạt: '+t.yccd.join('. ')+'. ':'')+(t.chot.length?'Điều cần nhớ: '+t.chot.join('. '):'');
  try{if(typeof chuanDocVI==='function')txt=chuanDocVI(txt)}catch(e){}
  const u=new SpeechSynthesisUtterance(txt);u.lang='vi-VN';u.rate=0.95;try{const v=typeof giongTot==='function'&&giongTot(false);if(v)u.voice=v}catch(e){}
  u.onend=()=>{st.textContent='Đã đọc xong.'};speechSynthesis.cancel();speechSynthesis.speak(u);st.textContent='🔊 Đang đọc… (bấm lại để dừng)'}

 /* ---------- sự kiện ---------- */
 document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#t-hl [data-di]');if(c){di(c.dataset.di);return}
  const b=e.target.closest&&e.target.closest('#t-hl [data-hl]');if(!b)return;const k=b.dataset.hl,l=$('#hl-lop').value,m=$('#hl-mon').value,v=$('#hl-bai').value;
  if(k==='pptx')return window.TLGV_BG?TLGV_BG.trinhChieu({lop:+l,mon:m,ten:tenBai(),st:$('#hl-st')}):taoPptx();if(k==='the')return inThe();if(k==='nghe')return nghe();
  if(k==='slide'||k==='khbd'){di('ai',()=>{datSel('k-lop',l);datSel('k-mon',m);datSel('k-baisgk',v)});if(k==='slide'){const s=$('#k-slide');if(s)s.click()}else{const g=$('#k-go');if(g)g.click()}return}
  if(k==='pbt'||k==='lt'){di(k);return}});
 window.TLGV_HL={ve,di,taoPptx};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',dung);else dung();
})();
