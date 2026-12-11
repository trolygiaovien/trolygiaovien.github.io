/* v15.9.153 – SOẠN THEO TUẦN: giáo viên chọn tuần → hệ thống lấy các bài của tuần theo Kế hoạch dạy học (PPCT) đã lưu
   (chưa có thì tự rải đều theo số tiết/năm), soạn lần lượt kế hoạch bài dạy từng tiết (ghi Thứ … ngày …),
   ghép thành MỘT văn bản theo tuần; mỗi bài có liên kết Giáo án điện tử riêng. Vẫn giữ cách soạn từng bài. */
(function(){
 if(window.TLGV_TUAN)return;
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
 const p2=n=>String(n).padStart(2,'0');
 const ngayVN=d=>`${THU[d.getDay()]} ngày ${p2(d.getDate())} tháng ${p2(d.getMonth()+1)} năm ${d.getFullYear()}`;
 const iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
 const ngu=ms=>new Promise(r=>setTimeout(r,ms));

 /* ---- danh sách tiết của tuần ---- */
 function tietNam(l,m){try{const x=MON.find(z=>z[0]===m);return x?x[1][l-1]:0}catch(e){return 0}}
 function dsTiet(l,m,tuan){let B=null;try{B=baiCua(l,m)}catch(e){}if(!B)return{ds:[],nguon:''};
  const bai=[];B.forEach((c,ci)=>c[1].forEach((b,bi)=>bai.push({v:ci+'.'+bi,ten:b[0]})));
  let KH={ov:{}};try{KH=store.get('kh_'+l+'_'+m,{ov:{}})||{ov:{}}}catch(e){}const ov=KH.ov||{};
  const tn=tietNam(l,m),T=Math.max(1,Math.round(tn/35)||1);
  const coPP=Object.keys(ov).some(i=>+(ov[i]||{}).tuan>0);
  if(coPP){const ds=[];bai.forEach((b,i)=>{const o=ov[i]||{};if(+o.tuan===+tuan){const n=Math.max(1,+o.tiet||1);for(let k=1;k<=n;k++)ds.push({...b,k,n})}});return{ds,nguon:'Kế hoạch dạy học (PPCT) đã lưu',T}}
  /* chưa có PPCT: rải đều số tiết/năm cho các bài */
  const moiBai=Math.max(1,Math.round(tn/bai.length)||1);const all=[];bai.forEach(b=>{for(let k=1;k<=moiBai;k++)all.push({...b,k,n:moiBai})});
  const tu=(tuan-1)*T;return{ds:all.slice(tu,tu+T),nguon:`tự rải đều (${moiBai} tiết/bài, ${T} tiết/tuần) – nên lưu PPCT ở mục Kế hoạch dạy học để đúng tiến độ của trường`,T}}
 /* tiết thứ j trong tuần → ngày (thứ Hai = ngày bắt đầu) */
 function ngayTiet(dau,j,T){const moiNgay=Math.max(1,Math.ceil(T/5));const d=new Date(dau.getTime());d.setDate(d.getDate()+Math.min(4,Math.floor(j/moiNgay)));return d}

 /* ---- chờ kế hoạch bài dạy soạn xong ---- */
 async function cho(truoc){const out=$('#k-out');let cu='',on=0;for(let t=0;t<120;t++){await ngu(200);const h=out.innerHTML;
   const xong=h!==truoc&&/KẾ HOẠCH BÀI DẠY|GIÁO ÁN|TIẾN TRÌNH DẠY HỌC|HOẠT ĐỘNG DẠY HỌC/i.test(out.textContent);
   if(xong&&h===cu){if(++on>=4)return h}else on=0;cu=h}return out.innerHTML}

 async function soan(){const st=$('#ktu-st'),l=+$('#k-lop').value,m=$('#k-mon').value,tuan=+($('#ktu-tuan').value||0);
  if(!tuan){st.textContent='Nhập số tuần cần soạn.';$('#ktu-tuan').focus();return}
  const dv=$('#ktu-ngay').value;let dau=dv?new Date(dv+'T00:00:00'):null;if(dau&&dau.getDay()!==1){const lui=(dau.getDay()+6)%7;dau.setDate(dau.getDate()-lui)}
  const {ds,nguon,T}=dsTiet(l,m,tuan);if(!ds.length){st.textContent='Không tìm thấy bài nào của tuần '+tuan+' (môn chưa có mục lục hoặc tuần vượt quá số tuần của năm học).';return}
  const nut=$('#ktu-go');nut.disabled=true;const out=$('#k-out');const khoi=[];
  try{const mauTruong=(($('#k-mau')||{}).value==='truong');
   /* nhóm các tiết liền nhau của cùng một bài */
   const nhom=[];ds.forEach((x,j)=>{const cuoi=nhom[nhom.length-1];if(cuoi&&cuoi.v===x.v)cuoi.tiet.push({k:x.k,j});else nhom.push({v:x.v,ten:x.ten,n:x.n,tiet:[{k:x.k,j}]})});
   let dem=0;
   for(const g of nhom){
    const kb=$('#k-baisgk');kb.value=g.v;kb.dispatchEvent(new Event('change'));
    if($('#k-tuan'))$('#k-tuan').value=tuan;if($('#k-ngay')&&dau)$('#k-ngay').value=iso(ngayTiet(dau,g.tiet[0].j,T));
    st.textContent=`⏳ Đang soạn ${g.ten} (${++dem}/${nhom.length})…`;
    const truoc=out.innerHTML;$('#k-go').click();let h=await cho(truoc);
    /* giáo án soạn sẵn nhiều tiết → 1 lần soạn đã có đủ các tiết; bài thường → mỗi tiết soạn 1 phương án */
    const daNhieuTiet=(h.match(/TUẦN\s/g)||[]).length>1||(h.match(/Tiết\s*\d/g)||[]).length>=g.tiet.length*2;
    const ds2=[h];if(!daNhieuTiet)for(let q=1;q<g.tiet.length;q++){const lai=$('#k-lai');if(!lai)break;if($('#k-ngay')&&dau)$('#k-ngay').value=iso(ngayTiet(dau,g.tiet[q].j,T));lai.click();ds2.push(await cho(ds2[ds2.length-1]))}
    ds2.forEach((html,q)=>{const t=g.tiet[Math.min(q,g.tiet.length-1)];let x=html;
     /* điền Thứ/ngày cho các chỗ trống của mẫu trường */
     if(dau){let jj=1;x=x.replace(/Thứ …… ngày …… tháng …… năm 20……/g,()=>ngayVN(ngayTiet(dau,g.tiet[Math.min(q+jj++,g.tiet.length-1)].j,T)))}
     const daCoThu=/TUẦN\s/.test(x.replace(/<[^>]+>/g,' ').slice(0,600));
     const dauKhoi=daCoThu?'':`<div style="text-align:center;font-weight:700;line-height:1.5;margin:8px 0">TUẦN ${tuan}<br>${dau?ngayVN(ngayTiet(dau,t.j,T)):'Thứ …… ngày …… tháng …… năm 20……'}<br>${E(m)} – ${E(g.ten)}${g.n>1?` (Tiết ${t.k}/${g.n})`:''}</div>`;
     let mps=[];try{mps=(window.TLGV_BG&&TLGV_BG.dsMP)?TLGV_BG.dsMP(l,m,g.ten):[]}catch(_){}
     const nutBai=`<div class="noprint" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0 10px;padding:8px 10px;border:1px solid #c8e6c9;border-radius:10px;background:#f6fcf6;font-size:14px"><span data-th-gadt data-l="${l}" data-m="${E(m)}" data-ten="${E(g.ten)}" style="cursor:pointer;background:#c43e1c;color:#fff;border-radius:8px;padding:5px 12px;font-weight:bold">▶ Trình chiếu bài giảng</span>${mps.map(x=>`<span class="mpcard" data-k="${x.k}" data-i="${E(String(x.i))}" style="cursor:pointer;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;border-radius:8px;padding:5px 10px;font-weight:bold">🧪 ${E(x.ten)}</span>`).join('')}${mps.length?'':'<span class="note">Bài này chưa có mô phỏng riêng.</span>'}</div>`;
     khoi.push(nutBai+dauKhoi+x.replace(/<span[^>]*data-th-goc[^>]*><\/span>/g,''))})}
   const tieu=`<div class="sheet" style="max-width:1000px;text-align:center"><h2 style="margin:6px 0">KẾ HOẠCH BÀI DẠY TUẦN ${tuan}</h2><div class="sub">Môn: <b>${E(m)}</b> · Lớp: <b>${l}</b> · ${ds.length} tiết · Nguồn phân bổ bài: ${E(nguon)}</div>
    <ol style="text-align:left;display:inline-block;margin:8px auto">${nhom.map(g=>`<li>${E(g.ten)} – ${g.tiet.length} tiết${dau?` (${ngayVN(ngayTiet(dau,g.tiet[0].j,T))})`:''}</li>`).join('')}</ol></div>`;
   out.innerHTML=tieu+khoi.map(h=>`<div class="ktu-khoi" style="page-break-before:always;break-before:page">${h}</div>`).join('')+'<span data-th-goc hidden></span>';
   st.textContent=`✅ Đã soạn xong tuần ${tuan}: ${ds.length} tiết, ${nhom.length} bài – mỗi bài có liên kết Giáo án điện tử riêng. Bấm "Tải file Word" để tải cả tuần.`;
   try{out.scrollIntoView({behavior:'smooth'})}catch(e){}}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e)}finally{nut.disabled=false}}

 function dung(){const w=$('#k-mauwrap');if(!w||$('#ktu-wrap'))return;const d=document.createElement('div');d.id='ktu-wrap';d.className='row gvonly';d.style.cssText='margin-top:8px;padding:8px 10px;border:1px solid #c8e6c9;border-radius:12px;background:#f6fcf6;align-items:flex-end;gap:8px;flex-wrap:wrap';
  d.innerHTML=`<span style="font-weight:700;color:#2e7d32;flex-basis:100%">🗓 Soạn theo tuần <small class="note" style="font-weight:normal">(ghép kế hoạch bài dạy mọi tiết của tuần cho môn đang chọn thành một văn bản; mỗi bài có giáo án điện tử riêng)</small></span>
   <div id="ktu-luuy" style="flex-basis:100%;padding:8px 10px;border:1px dashed #f0b27a;border-radius:8px;background:#fff8f0;font-size:13.5px;line-height:1.5">⚠️ <b>Trước khi soạn cả tuần:</b> hãy nhập <b>Kế hoạch dạy học</b> (phân phối chương trình) – ghi <b>tuần</b> và <b>số tiết</b> cho từng bài của môn – để hệ thống lấy đúng các bài của tuần theo tiến độ của trường. Chưa nhập thì hệ thống chỉ tạm rải đều các bài theo số tiết cả năm.
    <div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn sec" id="ktu-kh" style="padding:6px 12px">📅 Nhập kế hoạch dạy học</button><span id="ktu-pp" class="note"></span></div></div>
   <label style="max-width:110px">Tuần<input id="ktu-tuan" inputmode="numeric" placeholder="VD: 8"></label>
   <label style="max-width:190px">Thứ Hai đầu tuần<input id="ktu-ngay" type="date"></label>
   <button type="button" class="btn" id="ktu-go" style="background:#2e7d32">🗓 Soạn cả tuần</button><span class="note" id="ktu-st" style="flex:1;min-width:200px"></span>`;
  w.parentNode.insertBefore(d,w.nextSibling);$('#ktu-go').onclick=soan;
  /* nút dẫn thẳng tới mục Kế hoạch dạy học, đặt sẵn lớp + môn đang soạn */
  $('#ktu-kh').onclick=()=>{const l=$('#k-lop').value,m=$('#k-mon').value,nb=$('#nav button[data-t="kh"]');if(!nb)return;nb.click();
   const set=(id,v)=>{const x=document.getElementById(id);if(x&&[...x.options].some(o=>o.value==v||o.text==v)){x.value=v;x.dispatchEvent(new Event('change'))}};set('kh-lop',l);set('kh-mon',m);try{scrollTo(0,0)}catch(e){}};
  /* báo tình trạng PPCT của lớp + môn đang chọn */
  const ttPP=()=>{const l=+(($('#k-lop')||{}).value||0),m=($('#k-mon')||{}).value||'',e=$('#ktu-pp');if(!e)return;let KH={};try{KH=store.get('kh_'+l+'_'+m,{ov:{}})||{}}catch(_){}const ov=KH.ov||{};const n=Object.keys(ov).filter(i=>+(ov[i]||{}).tuan>0).length;
   e.innerHTML=n?`✅ ${E(m)} ${l}: đã nhập tuần cho <b>${n}</b> bài.`:`❗ ${E(m)} ${l}: <b>chưa nhập</b> kế hoạch dạy học.`};
  ['k-lop','k-mon'].forEach(id=>{const x=document.getElementById(id);if(x)x.addEventListener('change',()=>setTimeout(ttPP,50))});ttPP();setInterval(ttPP,5000)}
 window.TLGV_TUAN={dsTiet,soan};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',dung);else dung();
})();
