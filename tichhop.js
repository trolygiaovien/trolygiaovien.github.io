/* v15.9.148 – TÍCH HỢP – LỒNG GHÉP LINH HOẠT trong Soạn bài (kế hoạch bài dạy).
   Nhóm 1 – Tích hợp bắt buộc theo kế hoạch giáo dục nhà trường / tổ chuyên môn: ghi rõ ở Yêu cầu cần đạt (Mục tiêu)
           và thể hiện thành hoạt động cụ thể (dòng riêng) trong tiến trình dạy học.
   Nhóm 2 – Lồng ghép linh hoạt do giáo viên tự chọn: ghi ngắn gọn ở Mục tiêu / Đồ dùng (nếu có) và đan vào các bước sẵn có,
           không tách mục riêng.
   Môn kết hợp: giáo viên tự chọn hoặc nhà trường chỉ định, ngoài khung cứng; lựa chọn được nhớ theo từng môn. */
(function(){
 if(window.TLGV_TH)return;
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 /* hd: hoạt động đưa vào – kd khởi động · kp khám phá/hình thành · lt luyện tập · vd vận dụng */
 const N1=[
  ['dp','Giáo dục địa phương','vd',
   b=>`Liên hệ được nội dung bài “${b.ten}” với thực tế ${b.noi}.`,
   b=>`(Tích hợp giáo dục địa phương) Nêu một ví dụ, hình ảnh hoặc số liệu gắn với ${b.noi} có liên quan đến bài; đặt câu hỏi: “Ở nơi em sống, em thấy điều này ở đâu?”.`,
   b=>`Kể, giới thiệu ví dụ ở địa phương mình; nhận xét, bổ sung cho bạn.`],
  ['atgt','An toàn giao thông','vd',
   b=>`Có ý thức chấp hành quy định an toàn giao thông phù hợp lứa tuổi, liên hệ qua nội dung bài.`,
   b=>`(Tích hợp ATGT) Đưa tình huống ngắn trên đường đi học (qua đường, đội mũ bảo hiểm, ngồi sau xe máy…) gắn với nội dung bài; hỏi “Em sẽ làm gì để an toàn?”.`,
   b=>`Thảo luận nhóm đôi, nêu cách xử lí an toàn; nhắc nhau thực hiện.`],
  ['qpan','Quốc phòng – An ninh','vd',
   b=>`Bồi dưỡng lòng yêu nước, ý thức bảo vệ chủ quyền, giữ gìn trật tự an toàn nơi ở và trường học.`,
   b=>`(Tích hợp QP–AN) Giới thiệu ngắn một tư liệu/tấm gương về bảo vệ Tổ quốc, giữ gìn an ninh trật tự phù hợp với nội dung bài.`,
   b=>`Nghe, nêu cảm nghĩ và việc làm phù hợp của bản thân.`],
  ['qcn','Quyền con người – quyền trẻ em','vd',
   b=>`Biết một số quyền và bổn phận của trẻ em liên quan đến nội dung bài; tôn trọng bản thân và người khác.`,
   b=>`(Tích hợp quyền con người) Nêu tình huống gắn với bài, hỏi: “Bạn nhỏ có quyền gì? Bổn phận của em là gì?”.`,
   b=>`Nêu ý kiến, đóng vai xử lí tình huống; nhận xét cách ứng xử tôn trọng.`],
  ['bdkh','Biến đổi khí hậu – phòng chống thiên tai','vd',
   b=>`Nhận biết một số biểu hiện của biến đổi khí hậu, thiên tai ở địa phương; biết việc làm phù hợp để ứng phó.`,
   b=>`(Tích hợp BĐKH – PCTT) Cho HS quan sát hình ảnh/số liệu về nắng nóng, mưa lũ… liên quan đến bài; hướng dẫn cách phòng tránh, bảo vệ bản thân.`,
   b=>`Quan sát, nêu nhận xét; kể việc làm ứng phó, tiết kiệm năng lượng ở gia đình.`],
  ['tntt','Phòng chống tai nạn thương tích, đuối nước','vd',
   b=>`Biết nhận diện nguy cơ và cách phòng tránh tai nạn thương tích, đuối nước trong tình huống gần gũi.`,
   b=>`(Tích hợp phòng chống TNTT) Nêu tình huống có nguy cơ gắn với bài; tổ chức cho HS chỉ ra nguy cơ và cách phòng tránh.`,
   b=>`Thảo luận, nêu nguy cơ và cách phòng tránh; nhắc nhau ghi nhớ.`],
  ['stem','Bài học STEM (theo kế hoạch năm học)','vd',
   b=>`Vận dụng kiến thức của bài để thiết kế/làm một sản phẩm đơn giản giải quyết vấn đề thực tiễn.`,
   b=>`(Tích hợp STEM) Giao nhiệm vụ nhóm: phác thảo ý tưởng một sản phẩm nhỏ ứng dụng kiến thức của bài “${b.ten}”, nêu vật liệu, các bước, tiêu chí đánh giá; hoàn thiện ở nhà hoặc tiết STEM.`,
   b=>`Thảo luận, vẽ phác thảo, trình bày ý tưởng sản phẩm; nhận xét theo tiêu chí.`]];
 const N2=[
  ['nls','Năng lực số / ứng dụng CNTT','kp',
   b=>`Năng lực số: khai thác học liệu số, mô phỏng hoặc trò chơi tương tác phù hợp lứa tuổi, sử dụng thiết bị an toàn.`,
   b=>`Trình chiếu học liệu số/mô phỏng tương tác để HS quan sát, thay đổi dữ liệu và rút ra nhận xét.`,
   b=>`Quan sát mô phỏng, thao tác (khi được giao), nêu nhận xét.`,'Máy chiếu/TV, thiết bị có kết nối mạng; học liệu số, mô phỏng của bài.'],
  ['ai','Ứng dụng AI an toàn, có trách nhiệm','vd',
   b=>`Biết dùng công cụ số/AI dưới sự hướng dẫn của giáo viên, kiểm chứng thông tin.`,
   b=>`Minh họa cách hỏi một công cụ AI về nội dung bài, cùng HS kiểm tra lại câu trả lời bằng kiến thức vừa học.`,
   b=>`Nhận xét câu trả lời, chỉ ra chỗ đúng/chưa đúng.`],
  ['dd','Đạo đức – kĩ năng sống','lt',
   b=>`Rèn kĩ năng hợp tác, lắng nghe, tự tin trình bày.`,
   b=>`Khi chữa bài, khen ngợi cách hợp tác, nhắc HS lắng nghe và tôn trọng ý kiến của bạn.`,
   b=>`Hợp tác, lắng nghe, góp ý lịch sự.`],
  ['bvmt','Bảo vệ môi trường','vd',
   b=>`Có ý thức giữ gìn vệ sinh, bảo vệ môi trường xung quanh.`,
   b=>`Liên hệ: việc làm nhỏ để giữ gìn môi trường lớp học, gia đình gắn với nội dung bài.`,
   b=>`Nêu việc làm bảo vệ môi trường mình đã/sẽ làm.`],
  ['tknl','Sử dụng năng lượng tiết kiệm, hiệu quả','vd',
   b=>`Có ý thức tiết kiệm điện, nước trong sinh hoạt.`,
   b=>`Hỏi nhanh: ở nhà em đã tiết kiệm điện, nước như thế nào?`,
   b=>`Chia sẻ việc làm tiết kiệm.`]];
 const PP=[['da','Dạy học dự án','vd','Giao dự án nhỏ theo nhóm, có sản phẩm và tiêu chí đánh giá.','Nhận nhiệm vụ dự án, phân công trong nhóm.'],
  ['btnb','Bàn tay nặn bột','kp','Nêu tình huống xuất phát → HS nêu dự đoán → đề xuất cách kiểm chứng → thực hiện → kết luận.','Nêu dự đoán, thí nghiệm/quan sát kiểm chứng, rút ra kết luận.'],
  ['tc','Trò chơi học tập','lt','Tổ chức trò chơi “Ai nhanh – Ai đúng” với các câu luyện tập.','Tham gia trò chơi, cổ vũ, nhận xét.'],
  ['kwl','Kĩ thuật KWL','kd','Phát bảng K–W–L: em đã biết gì, muốn biết gì (cuối bài điền L: đã học được gì).','Điền cột K, W; cuối bài điền cột L.'],
  ['ktb','Khăn trải bàn','lt','Chia nhóm 4, mỗi HS ghi ý kiến vào một góc, nhóm thống nhất ý chung ở giữa.','Viết ý kiến cá nhân, thảo luận thống nhất.'],
  ['mg','Mảnh ghép','kp','Vòng 1 nhóm chuyên sâu từng nội dung; vòng 2 nhóm mảnh ghép chia sẻ, hoàn thành nhiệm vụ chung.','Nghiên cứu nội dung, chia sẻ lại cho nhóm mới.'],
  ['dv','Đóng vai','vd','Giao tình huống, cho các nhóm đóng vai cách xử lí.','Đóng vai, nhận xét cách xử lí của nhóm bạn.']];
 const LM={'Toán':'tính toán, đo đạc, xử lí số liệu','Tiếng Việt':'diễn đạt, trình bày, viết câu đúng','Ngữ văn':'đọc hiểu, diễn đạt, trình bày ý kiến','Tự nhiên và Xã hội':'quan sát sự vật, hiện tượng xung quanh','Khoa học':'quan sát, giải thích hiện tượng khoa học','Khoa học tự nhiên':'giải thích hiện tượng tự nhiên','Đạo đức':'hành vi, ứng xử phù hợp','Giáo dục công dân':'ứng xử, kĩ năng sống','Lịch sử và Địa lí':'sự kiện, nhân vật, địa danh, bản đồ','Tin học':'sử dụng máy tính, phần mềm','Công nghệ':'làm sản phẩm, sử dụng đồ dùng kĩ thuật','Mĩ thuật':'vẽ, trang trí, trình bày sản phẩm','Âm nhạc':'bài hát, vận động theo nhạc','Giáo dục thể chất':'vận động, trò chơi vận động','Tiếng Anh':'từ vựng, mẫu câu tiếng Anh đơn giản','Hoạt động trải nghiệm':'trải nghiệm, rèn kĩ năng','Giáo dục AI':'hiểu biết, sử dụng AI an toàn'};
 const HDRE={kd:/khởi động|mở đầu/i,kp:/khám phá|hình thành|kiến thức mới|hệ thống/i,lt:/luyện tập|thực hành/i,vd:/vận dụng|trải nghiệm|mở rộng/i};

 const soBai=t=>{const m=String(t||'').match(/Bài\s*(\d+)/i);return m?+m[1]:null};
 function dsMP(l,m,ten){const r=[],n=soBai(ten);if(n==null)return r;
  if(m==='Toán'&&window.TLGV_MP)TLGV_MP.thuVien.forEach((x,i)=>{if(String(x[2])===String(l)&&soBai(x[3])===n)r.push({k:'h',i,ten:x[0],mota:x[4]||''})});
  if(window.TLGV_SIM)TLGV_SIM.DS.forEach(x=>{if(x.mon===m&&String(x.lop)===String(l)&&soBai(x.bai)===n)r.push({k:'s',i:x.id,ten:x.ten,mota:x.mota||''})});return r}
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-th-sgk]');if(!t)return;const l=($('#k-lop')||{}).value,m=monK();
  const nb=$('#nav button[data-t="sgk"]');if(!nb)return;nb.click();const set=(id,v)=>{const s=document.getElementById(id);if(s&&[...s.options].some(o=>o.value==v||o.text==v)){s.value=v;s.dispatchEvent(new Event('change'))}};set('sg-mon',m);set('sg-lop',l)});
 /* ---------- lưu lựa chọn theo môn ---------- */
 const gs=()=>{try{return store.get('kTH',{})||{}}catch(e){return{}}},ss=v=>{try{store.set('kTH',v)}catch(e){}};
 const monK=()=>($('#k-mon')||{}).value||'';
 function doc(){const o={c:[],lm:[],pp:[],khac:'',hl:[]};document.querySelectorAll('#kth [data-th]:checked').forEach(i=>{const t=i.dataset.th;(t==='lm'?o.lm:t==='pp'?o.pp:t==='hl'?o.hl:o.c).push(i.value)});o.khac=(($('#kth-khac')||{}).value||'').trim();return o}
 const HL=[['mp','Chèn mô phỏng của bài (trình chiếu, cho HS thao tác)'],['sgk','Chèn phần xem SGK / giáo trình điện tử']];
 const layO=m=>{const o=gs()[m];return o?Object.assign({hl:['mp','sgk']},o):{c:[],lm:[],pp:[],khac:'',hl:['mp','sgk']}};
 const rong=o=>!o||!(o.c.length||o.lm.length||o.pp.length||o.khac||(o.hl&&o.hl.length));

 /* ---------- giao diện ---------- */
 function dung(){const pp=$('#k-pp');if(!pp||$('#kth'))return;
  const st=document.createElement('style');st.textContent=`#kth{margin-top:10px;border:1px solid #d6e4f5;border-radius:12px;background:#f8fbff}#kth>summary{cursor:pointer;padding:8px 12px;font-weight:700;color:#0d47a1}#kth .kb{padding:0 12px 10px}#kth .nh{margin:8px 0 2px;font-weight:700;font-size:14px}#kth .nh small{font-weight:normal;color:#607d8b}#kth label.chk{display:inline-flex;align-items:center;gap:4px;margin:3px 10px 3px 0;font-size:13.5px}#kth label.chk input{width:auto}#kth .dem{display:inline-block;background:#1565c0;color:#fff;border-radius:999px;padding:0 8px;font-size:12px;margin-left:6px}`;document.head.appendChild(st);
  const d=document.createElement('details');d.id='kth';
  const ck=(t,a)=>a.map(x=>`<label class="note chk"><input type="checkbox" data-th="${t}" value="${x[0]}">${E(x[1])}</label>`).join('');
  d.innerHTML=`<summary>🔗 Tích hợp – lồng ghép & môn kết hợp <span class="dem" id="kth-dem">0</span> <small class="note" style="font-weight:normal">(tùy chọn của giáo viên/nhà trường, nhớ theo từng môn)</small></summary><div class="kb">
   <div class="nh">Học liệu số trong bài soạn <small>(mặc định bật)</small></div><div>${ck('hl',HL)}</div>
   <div class="nh">Nhóm 1 – Tích hợp bắt buộc theo kế hoạch giáo dục nhà trường <small>(ghi ở Yêu cầu cần đạt và thành hoạt động cụ thể)</small></div><div>${ck('n1',N1)}</div>
   <div class="nh">Môn kết hợp (liên môn) <small>– giáo viên tự chọn hoặc nhà trường chỉ định</small></div><div id="kth-lm"></div>
   <div class="nh">Nhóm 2 – Lồng ghép linh hoạt do giáo viên chọn <small>(ghi ngắn gọn, đan vào các bước sẵn có)</small></div><div>${ck('n2',N2)}</div>
   <div class="nh">Phương pháp, kĩ thuật dạy học kết hợp</div><div>${ck('pp',PP)}</div>
   <label style="display:block;margin-top:6px">Nội dung tích hợp khác do nhà trường/tổ chuyên môn chỉ định<input id="kth-khac" placeholder="VD: Giáo dục văn hóa giao thông; Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh"></label>
   <p class="note" style="margin:6px 0 0">Thay đổi lựa chọn sẽ cập nhật ngay vào kế hoạch bài dạy đang hiển thị (kể cả khi tải Word).</p></div>`;
  pp.parentNode.insertBefore(d,pp.nextSibling);
  d.addEventListener('change',()=>{const o=doc();const all=gs();all[monK()]=o;ss(all);dem(o);apDungLai()});
  const km=$('#k-mon'),kl=$('#k-lop');[km,kl].forEach(x=>x&&x.addEventListener('change',()=>setTimeout(nap,0)));nap();
  const out=$('#k-out');if(out)new MutationObserver(()=>{if(_dang)return;if(out.querySelector('[data-th-goc]'))return;apDung()}).observe(out,{childList:true})}
 function dem(o){const e=$('#kth-dem');if(e)e.textContent=o.c.length+o.lm.length+o.pp.length+(o.khac?1:0)+((o.hl||[]).length)}
 function nap(){const box=$('#kth-lm');if(!box)return;const l=+(($('#k-lop')||{}).value||1),m=monK();let ms=[];try{ms=monTheoLop(l).filter(x=>x!==m)}catch(e){}
  box.innerHTML=ms.map(x=>`<label class="note chk"><input type="checkbox" data-th="lm" value="${E(x)}">${E(x)}</label>`).join('');
  const o=layO(m);document.querySelectorAll('#kth [data-th]').forEach(i=>{const t=i.dataset.th;i.checked=(t==='lm'?o.lm:t==='pp'?o.pp:t==='hl'?o.hl:o.c||[]).includes(i.value)});
  const k=$('#kth-khac');if(k)k.value=o.khac||'';dem(o)}

 /* ---------- áp vào kế hoạch bài dạy ---------- */
 let _goc=null,_dang=false;
 const hdg=(root,re)=>[...root.querySelectorAll('h2,h3,h4,p,div,td')].find(el=>el.children.length<=2&&el.textContent.length<80&&re.test(el.textContent.trim()));
 function chen(root,reTruoc,html){const el=hdg(root,reTruoc);const w=document.createElement('div');w.innerHTML=html;w.setAttribute('data-th-add','');
  if(el){const blk=el.tagName==='TD'?el.closest('table'):el;blk.parentNode.insertBefore(w,blk);return true}return false}
 function bangHD(root){const h=hdg(root,/^III\.\s/i);const ts=[...root.querySelectorAll('table')];
  return ts.find(t=>(!h||(h.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING))&&/giáo viên/i.test(t.textContent.slice(0,400)))||null}
 function khoiHD(tb){/* [{loai, rows:[tr]}] */const ks=[];let cur=null;
  [...tb.rows].forEach(tr=>{if(tr.querySelector('th'))return;const b=tr.cells[0]&&tr.cells[0].querySelector('b');const tt=b?b.textContent:'';
   const loai=Object.keys(HDRE).find(k=>HDRE[k].test(tt));const laDau=!!(b&&(tr.cells[0].colSpan>1||/^\s*\d+\.|hoạt động/i.test(tt)||loai));
   if(laDau&&(loai||/^\s*\d+\./.test(tt)||/hoạt động/i.test(tt))){cur={loai:loai||'khac',rows:[tr]};ks.push(cur)}else if(cur)cur.rows.push(tr)});return ks}
 function apDung(){const out=$('#k-out');if(!out)return;const o=layO(monK());if(rong(o))return;const root=out.querySelector('.sheet')||out;if(!/KẾ HOẠCH BÀI DẠY|GIÁO ÁN|KHBD/i.test(root.textContent.slice(0,1500)))return;
  _dang=true;try{_goc=out.innerHTML;
   const ten=(($('#k-bai')||{}).value||'').trim()||'bài học',S=(typeof store!=='undefined'&&store.get('cfg',{}))||{};const noi=S.tinh?('địa phương (tỉnh/thành phố '+S.tinh+')'):'địa phương nơi em sống';const b={ten,noi,mon:monK()};
   const stem=(($('#k-loai')||{}).value==='stem');
   const n1=N1.filter(x=>o.c.includes(x[0])&&!(stem&&x[0]==='stem')),n2=N2.filter(x=>o.c.includes(x[0])),pp=PP.filter(x=>o.pp.includes(x[0]));
   const lop=+(($('#k-lop')||{}).value||0),mps=(o.hl||[]).includes('mp')?dsMP(lop,b.mon,ten):[],sgk=(o.hl||[]).includes('sgk');
   /* 1) Yêu cầu cần đạt / Mục tiêu */
   let mt='';if(n1.length||o.lm.length||o.khac)mt+=`<p style="margin:6px 0 2px"><b>* Nội dung tích hợp (theo kế hoạch giáo dục nhà trường):</b></p><ul style="margin:2px 0 6px">${n1.map(x=>`<li><i>${E(x[1])}:</i> ${E(x[3](b))}</li>`).join('')}${o.lm.map(m=>`<li><i>Liên môn – ${E(m)}:</i> vận dụng ${E(LM[m]||'kiến thức, kĩ năng của môn')} trong bài ${E(b.mon)}.</li>`).join('')}${o.khac?`<li><i>Nội dung nhà trường chỉ định:</i> ${E(o.khac)}.</li>`:''}</ul>`;
   if(n2.length||pp.length)mt+=`<p style="margin:4px 0"><b>* Lồng ghép:</b> ${n2.map(x=>E(x[3](b))).join(' ')}${pp.length?` Phương pháp, kĩ thuật: ${pp.map(x=>E(x[1].toLowerCase())).join(', ')}.`:''}</p>`;
   if(mt&&!chen(root,/^II\.\s/i,mt)){const w=document.createElement('div');w.innerHTML=mt;w.setAttribute('data-th-add','');root.appendChild(w)}
   /* 2a) Học liệu số: mô phỏng + SGK điện tử */
   if(mps.length||sgk){const hl=`<div style="margin:6px 0;padding:6px 10px;border:1px dashed #90caf9;border-radius:8px"><p style="margin:2px 0"><b>* Học liệu số của bài:</b></p><ul style="margin:2px 0">${mps.map(x=>`<li>Mô phỏng: <span class="mpcard" data-k="${x.k}" data-i="${E(String(x.i))}" style="color:#1565c0;text-decoration:underline;cursor:pointer">${E(x.ten)}</span>${x.mota?' – '+E(x.mota):''}</li>`).join('')}${sgk?`<li>SGK/giáo trình điện tử: <span data-th-sgk style="color:#1565c0;text-decoration:underline;cursor:pointer">Nội dung SGK ${E(b.mon)} ${lop} trong ứng dụng</span>; sách điện tử chính thức tại <a href="https://hanhtrangso.nxbgd.vn/" target="_blank" rel="noopener">hanhtrangso.nxbgd.vn</a> (NXB Giáo dục Việt Nam).</li>`:''}</ul></div>`;
    if(!chen(root,/^III\.\s/i,hl))chen(root,/^II\.\s/i,hl)}
   /* 2) Đồ dùng / Thiết bị */
   const dd=n2.filter(x=>x[6]).map(x=>x[6]);if(dd.length)chen(root,/^III\.\s/i,`<p style="margin:4px 0">- ${dd.map(E).join(' ')}</p>`);
   /* 3) Tiến trình dạy học */
   const tb=bangHD(root);if(tb){const ks=khoiHD(tb),nc=Math.max(...[...tb.rows].map(r=>[...r.cells].reduce((s,c)=>s+(c.colSpan||1),0)));
    const tim=l=>ks.filter(k=>k.loai===l).pop()||ks.filter(k=>k.loai==='vd').pop()||ks.filter(k=>k.loai==='lt').pop()||ks[ks.length-1];
    const st=tb.rows[1]&&tb.rows[1].cells[0]?tb.rows[1].cells[0].getAttribute('style')||'':'';const sty=/border/.test(st)?st:'vertical-align:top';
    const dong=(k,gv,hs)=>{if(!k)return;const tr=document.createElement('tr');tr.setAttribute('data-th-add','');tr.innerHTML=`<td style="${sty};vertical-align:top">${gv}</td><td style="${sty};vertical-align:top">${hs}</td>${nc>2?`<td style="${sty}"></td>`.repeat(nc-2):''}`;const last=k.rows[k.rows.length-1];last.parentNode.insertBefore(tr,last.nextSibling);k.rows.push(tr)};
    const dan=(k,gv,hs)=>{if(!k)return;let r=[...k.rows].reverse().find(tr=>tr.cells.length>=2&&tr.cells[0].colSpan===1);if(!r){dong(k,'- '+gv,'- '+hs);return}
     const a=document.createElement('span');a.setAttribute('data-th-add','');a.innerHTML='<br>- '+gv;r.cells[0].appendChild(a);const c=document.createElement('span');c.setAttribute('data-th-add','');c.innerHTML='<br>- '+hs;r.cells[1].appendChild(c)};
    if(sgk)dan(tim('kd'),`Cho HS mở SGK/giáo trình điện tử bài “${E(ten)}” (trình chiếu trang bài học), quan sát tranh, nêu nội dung bài.`,'Quan sát trang sách điện tử, nêu điều quan sát được.');
    mps.slice(0,3).forEach((x,i)=>dan(tim(i===0?'kp':i===1?'lt':'vd'),`Trình chiếu mô phỏng <i>“${E(x.ten)}”</i>: cho HS dự đoán, thay đổi dữ liệu trên mô phỏng, quan sát kết quả rồi rút ra nhận xét.`,'Dự đoán, thao tác mô phỏng (khi được mời), nêu nhận xét, kết luận.'));
    n1.forEach(x=>dong(tim(x[2]),'<b>*</b> '+E(x[4](b)),E(x[5](b))));
    if(o.lm.length)dong(tim('lt'),`<b>*</b> (Tích hợp liên môn) Lồng ghép ${o.lm.map(m=>`<i>${E(m)}</i> (${E(LM[m]||'kiến thức, kĩ năng')})`).join('; ')} vào nhiệm vụ của hoạt động: yêu cầu HS vận dụng khi làm bài, trình bày.`,`Vận dụng kiến thức, kĩ năng ${o.lm.map(E).join(', ')} để hoàn thành nhiệm vụ.`);
    if(o.khac)dong(tim('vd'),`<b>*</b> (Nội dung nhà trường chỉ định) ${E(o.khac)}: liên hệ ngắn gọn với nội dung bài.`,'Nghe, liên hệ, nêu việc làm phù hợp.');
    n2.forEach(x=>{if(x[0]==='nls'&&mps.length)return;dan(tim(x[2]),E(x[4](b)),E(x[5](b)))});pp.forEach(x=>dan(tim(x[2]),E(x[3]),E(x[4])))}
   const mk=document.createElement('span');mk.setAttribute('data-th-goc','');mk.hidden=true;root.appendChild(mk)}
  catch(e){console.warn('tích hợp',e)}finally{_dang=false}}
 function apDungLai(){const out=$('#k-out');if(!out)return;if(_goc!=null&&out.querySelector('[data-th-goc]'))out.innerHTML=_goc;/* observer tự áp lại */else if(out.innerHTML.trim())apDung()}
 window.TLGV_TH={apDung,N1,N2,PP};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',dung);else dung();
})();
