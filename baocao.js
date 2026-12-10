/* baocao.js – v15.9.146 BÁO CÁO SỬ DỤNG & HIỆU SUẤT (chỉ quản trị) – phục vụ định hướng marketing.
   Nguồn: (1) máy chủ kho /qt/baocao – người dùng hoạt động theo ngày/tuần/tháng (đăng nhập dùng app, tải kho, tạo/xuất đề), thời lượng, giờ cao điểm, môn/lớp, tính năng;
          (2) danh sách tài khoản (Apps Script dsTaiKhoan) – đăng ký mới, vai trò, nguồn, trường, hạn dùng, đăng nhập cuối.
   Mở: nút "📊 Báo cáo" trong khung Hỗ trợ (quản trị) hoặc thẻ đầu mục Quản trị. */
(function(){'use strict';
 const CFG=window.TLGV_CFG||{};const URL_=(CFG.KHO_URL||'').replace(/\/+$/,'');
 const tok=()=>{try{return (typeof AU!=='undefined'&&AU&&AU.nd&&AU.nd.khoToken)||''}catch(e){return ''}};
 const laQT=()=>{try{return typeof laAdmin==='function'&&laAdmin()}catch(e){return false}};
 const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const so=n=>(+n||0).toLocaleString('vi-VN');const pt=(a,b)=>b?Math.round(a*1000/b)/10+'%':'–';
 const ngayVN=t=>new Date((t||Date.now())+7*3600e3).toISOString().slice(0,10);const DAY=864e5;
 const VT={giaovien:'Giáo viên',phuhuynh:'Phụ huynh',admin:'Quản trị'};
 const LOAI={kho:'Tải kho câu hỏi',ga:'Tải giáo án',tao_de:'Tạo đề/phiếu',xuat:'Xuất/in file'};
 const css=`#bc-mo{position:fixed;inset:0;background:rgba(18,40,34,.55);z-index:9000;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:18px 10px}
#bc-k{background:#fff;border-radius:14px;max-width:1100px;width:100%;padding:16px 18px 26px;box-shadow:0 12px 40px rgba(0,0,0,.35);color:#1d2b26;font-size:14px}
#bc-k h2{margin:0 0 4px;font-size:20px}#bc-k h3{margin:20px 0 8px;font-size:16px;color:#1f6f5c;border-bottom:1px solid #e3ece8;padding-bottom:4px}
.bc-dau{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.bc-dau .sp{flex:1}.bc-dau select,.bc-dau button{width:auto!important;margin:0!important;border:1px solid #c9dcd3;border-radius:8px;padding:6px 10px;background:#fff;cursor:pointer;font-size:13.5px}.bc-dau .x{font-size:20px;border:none;background:none}
.bc-kpi{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}.bc-kpi div{border:1px solid #e1ebe6;border-radius:10px;padding:9px 11px;background:#f8fbfa}.bc-kpi b{display:block;font-size:22px;color:#1f6f5c}.bc-kpi span{font-size:12px;color:#55665f}
.bc-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}.bc-the{border:1px solid #e3ece8;border-radius:10px;padding:10px}.bc-the h4{margin:0 0 6px;font-size:14px}
.bc-t{width:100%;border-collapse:collapse;font-size:13px}.bc-t th,.bc-t td{border-bottom:1px solid #edf2f0;padding:4px 6px;text-align:left}.bc-t td.s{text-align:right;white-space:nowrap}.bc-t button{border:1px solid #c9dcd3;background:#fff;border-radius:10px;padding:1px 8px;cursor:pointer;font-size:12px}
.bc-gy{background:#fff8e6;border:1px solid #f1e2b8;border-radius:10px;padding:10px 14px}.bc-gy li{margin:3px 0}.bc-chu{font-size:12px;color:#6b7a74}.bc-cuon{max-height:320px;overflow:auto}
@media print{#bc-mo{position:static;background:none;padding:0}#bc-k{box-shadow:none}.bc-dau button,.bc-dau select{display:none}}`;
 function cot(ds,opt){opt=opt||{};const W=opt.w||520,Hh=opt.h||170,pl=34,pb=26,n=ds.length||1,bw=Math.max(2,(W-pl-6)/n-2);const max=Math.max(1,...ds.map(d=>(d.a||0)+(d.b||0)));
  let s=`<svg viewBox="0 0 ${W} ${Hh}" width="100%" style="max-width:${W}px;display:block" role="img"><g font-size="10" fill="#6b7a74">`;
  const nt=Math.min(4,max);for(let i=0;i<=nt;i++){const y=Hh-pb-(Hh-pb-8)*i/nt;s+=`<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="#eef2f0"/><text x="${pl-4}" y="${y+3}" text-anchor="end">${Math.round(max*i/nt)}</text>`}
  const buoc=Math.ceil(n/(opt.nhan||10));
  ds.forEach((d,i)=>{const x=pl+3+i*(W-pl-6)/n,ha=(Hh-pb-8)*(d.a||0)/max,hb=(Hh-pb-8)*(d.b||0)/max;
   s+=`<rect x="${x}" y="${Hh-pb-ha}" width="${bw}" height="${ha}" fill="#1f6f5c"><title>${H(d.k)}: ${d.a||0}${d.b!=null?' / '+d.b:''}</title></rect>`;
   if(d.b)s+=`<rect x="${x}" y="${Hh-pb-ha-hb}" width="${bw}" height="${hb}" fill="#f0a830"><title>${H(d.k)}: ${d.b}</title></rect>`;
   if(i%buoc===0)s+=`<text x="${x+bw/2}" y="${Hh-pb+13}" text-anchor="middle">${H(d.n||d.k)}</text>`});
  return s+'</g></svg>'+(opt.chu?`<div class="bc-chu">${opt.chu}</div>`:'')}
 function bang(tieu,hang,kieu){return `<table class="bc-t"><tr>${tieu.map((t,i)=>`<th${kieu&&kieu[i]?' class="s"':''}>${t}</th>`).join('')}</tr>${hang.map(r=>`<tr>${r.map((c,i)=>`<td${kieu&&kieu[i]?' class="s"':''}>${c}</td>`).join('')}</tr>`).join('')}</table>`}
 async function lay(ngay){const tu=ngayVN(Date.now()-(ngay-1)*DAY),den=ngayVN();
  const r=await fetch(URL_+'/qt/baocao',{method:'POST',headers:{'content-type':'application/json','x-tlgv-token':tok()},body:JSON.stringify({tu,den})});const a=await r.json();if(!a.ok)throw new Error(a.nd||'Máy chủ kho chưa trả báo cáo.');
  let tk=[];try{if(typeof goi==='function'){const j=await goi('dsTaiKhoan');tk=(j&&j.ds)||[]}}catch(e){}
  return {a,tk,tu,den}}
 function nhan(sdt,ten,vt){if(typeof window.htNhanRieng==='function')window.htNhanRieng(sdt,ten,vt)}
 function ve(K,{a,tk,tu,den},ngay){const now=Date.now();
  const tkTT=tk.filter(x=>x.vaiTro!=='admin');const ngTao=x=>x.ngayTao?ngayVN(x.ngayTao):'';
  const moi7=tkTT.filter(x=>x.ngayTao&&now-x.ngayTao<7*DAY).length,moi30=tkTT.filter(x=>x.ngayTao&&now-x.ngayTao<30*DAY).length;
  const loaiGoi=x=>!x.hanDung?'Không giới hạn':(x.ngayTao&&x.hanDung-x.ngayTao<=16*DAY?'Dùng thử':'Trả phí/gia hạn');
  const conHan=x=>!x.hanDung||x.hanDung>now;
  const cnt=(arr,f)=>arr.reduce((o,x)=>{const k=f(x)||'(chưa ghi)';o[k]=(o[k]||0)+1;return o},{});
  const theoGoi=cnt(tkTT.filter(conHan),loaiGoi),theoVT=cnt(tkTT,x=>VT[x.vaiTro]||x.vaiTro),theoNguon=cnt(tkTT,x=>x.nguon?String(x.nguon).slice(0,40):'Tự đăng ký/khác'),theoTruong=cnt(tkTT,x=>x.truong?String(x.truong).trim():'');
  const sapHet=tkTT.filter(x=>x.hanDung&&x.hanDung>now&&x.hanDung-now<7*DAY).sort((p,q)=>p.hanDung-q.hanDung);
  const hetHan30=tkTT.filter(x=>x.hanDung&&x.hanDung<=now&&now-x.hanDung<30*DAY);
  const hd=new Set(a.nguoi.map(x=>x.sdt));const chuaDung=tkTT.filter(x=>x.ngayTao&&now-x.ngayTao>2*DAY&&!hd.has(x.sdt)&&!(x.dnCuoi&&now-x.dnCuoi<ngay*DAY));
  const ngu=tkTT.filter(x=>conHan(x)&&x.dnCuoi&&now-x.dnCuoi>14*DAY).sort((p,q)=>p.dnCuoi-q.dnCuoi);
  const tkMap={};tk.forEach(x=>tkMap[x.sdt]=x);
  /* chuỗi ngày đủ */
  const dsNgay=[];for(let t=new Date(tu+'T00:00:00Z').getTime();;t+=DAY){const d=new Date(t).toISOString().slice(0,10);dsNgay.push(d);if(d>=den||dsNgay.length>400)break}
  const mN={};a.ngay.forEach(r=>mN[r.ngay]=r);const dangKy=cnt(tkTT.filter(x=>ngTao(x)>=tu),ngTao);const mPhut={};a.phut.forEach(r=>mPhut[r.ngay]=r.phut);
  const tbDAU=a.ngay.length?Math.round(a.ngay.reduce((s,r)=>s+r.dau,0)/dsNgay.length*10)/10:0;
  const skL={};a.sk.forEach(r=>{skL[r.loai]=(skL[r.loai]||0)+r.n});
  const gioMax=a.gio.slice().sort((p,q)=>q.n-p.n).slice(0,3).map(g=>g.gio+'h');
  const thuN=[0,0,0,0,0,0,0];a.ngay.forEach(r=>{thuN[new Date(r.ngay+'T00:00:00Z').getUTCDay()]+=r.dau});const TEN_THU=['CN','T2','T3','T4','T5','T6','T7'];
  const thuMax=thuN.map((v,i)=>[v,i]).sort((p,q)=>q[0]-p[0]).slice(0,2).map(x=>TEN_THU[x[1]]);
  const tl=tkTT.length;
  /* gợi ý marketing */
  const gy=[];
  if(gioMax.length)gy.push(`Giờ người dùng hoạt động nhiều nhất: <b>${gioMax.join(', ')}</b> → nên đăng bài, gửi thông báo, chạy quảng cáo trước các khung giờ này khoảng 30–60 phút.`);
  if(thuMax.length&&a.ngay.length>=7)gy.push(`Ngày trong tuần đông nhất: <b>${thuMax.join(', ')}</b> → lên lịch nội dung/khuyến mãi vào các ngày này.`);
  if(a.mon.length)gy.push(`Môn được dùng nhiều nhất: <b>${a.mon.slice(0,3).map(m=>H(m.mon)).join(', ')}</b> → làm nội dung quảng bá (video mẫu, phiếu mẫu) cho các môn này; các môn ít dùng cần giới thiệu thêm.`);
  if(a.lop.length)gy.push(`Khối lớp dùng nhiều: <b>${a.lop.slice(0,3).map(l=>'lớp '+H(l.lop)).join(', ')}</b> → nhắm quảng cáo tới giáo viên/phụ huynh các khối này.`);
  if(a.tom.mau)gy.push(`Độ gắn bó (DAU/MAU) = <b>${pt(tbDAU,a.tom.mau)}</b> ${tbDAU/a.tom.mau<0.2?'– thấp: nên có nhắc việc hằng ngày (phiếu luyện tập, thông báo bài mới) để người dùng quay lại.':'– khá tốt.'}`);
  if(chuaDung.length)gy.push(`<b>${so(chuaDung.length)}</b> tài khoản đã đăng ký nhưng chưa sử dụng trong ${ngay} ngày → nhắn hướng dẫn nhanh (nút "Nhắn" ở bảng dưới) hoặc gọi điện chăm sóc.`);
  if(sapHet.length)gy.push(`<b>${so(sapHet.length)}</b> tài khoản sắp hết hạn trong 7 ngày → gửi nhắc gia hạn kèm ưu đãi.`);
  if(theoGoi['Dùng thử']&&theoGoi['Trả phí/gia hạn']!=null)gy.push(`Đang còn hạn: <b>${so(theoGoi['Dùng thử']||0)}</b> dùng thử · <b>${so(theoGoi['Trả phí/gia hạn']||0)}</b> trả phí/gia hạn → tập trung chuyển đổi nhóm dùng thử đang hoạt động nhiều (bảng "Hoạt động nhiều nhất").`);
  const top=Object.entries(theoNguon).sort((p,q)=>q[1]-p[1]).slice(0,3);if(top.length)gy.push(`Nguồn đăng ký chính: ${top.map(([k,v])=>H(k)+' ('+v+')').join(', ')} → tăng đầu tư vào kênh hiệu quả nhất.`);
  const ten=x=>H((tkMap[x.sdt]&&tkMap[x.sdt].ten)||x.ten||'');
  const nutN=(x)=>`<button data-n="${H(x.sdt)}" data-t="${H((tkMap[x.sdt]&&tkMap[x.sdt].ten)||x.ten||'')}" data-v="${H(x.vt||x.vaiTro||'')}">Nhắn</button>`;
  K.innerHTML=`<div class="bc-dau"><h2>📊 Báo cáo sử dụng & hiệu suất</h2><span class="sp"></span>
   <select id="bc-ky">${[7,30,90,180,365].map(d=>`<option value="${d}"${d===ngay?' selected':''}>${d} ngày qua</option>`).join('')}</select><button id="bc-csv" type="button">⬇ Tải CSV</button><button id="bc-in" type="button">🖨 In</button><button class="x" id="bc-x" type="button" title="Đóng">×</button></div>
  <div class="bc-chu">Từ ${tu} đến ${den}. "Hoạt động" = có mở app khi đã đăng nhập, tải kho, tạo/xuất đề trong ngày. Số liệu thời lượng/giờ online tính từ khi bật mục Hỗ trợ trực tuyến; dữ liệu sử dụng có từ ${H(a.tom.du_lieu_tu||'')}.</div>
  <div class="bc-kpi">
   <div><b>${so(a.tom.online)}</b><span>Đang online</span></div><div><b>${so(a.tom.dau_nay)}</b><span>Hoạt động hôm nay (DAU)</span></div><div><b>${so(a.tom.wau)}</b><span>Hoạt động 7 ngày (WAU)</span></div><div><b>${so(a.tom.mau)}</b><span>Hoạt động 30 ngày (MAU)</span></div>
   <div><b>${so(tbDAU)}</b><span>TB người/ngày trong kỳ</span></div><div><b>${pt(tbDAU,a.tom.mau)}</b><span>Độ gắn bó DAU/MAU</span></div>
   <div><b>${so(tl)}</b><span>Tổng tài khoản (trừ quản trị)</span></div><div><b>${so(moi7)} / ${so(moi30)}</b><span>Đăng ký mới 7 / 30 ngày</span></div>
   <div><b>${pt(a.tom.mau,tl)}</b><span>Tỉ lệ tài khoản hoạt động 30 ngày</span></div><div><b>${so(sapHet.length)}</b><span>Sắp hết hạn (7 ngày)</span></div>
   <div><b>${so(a.tom.ht_tin)}</b><span>Tin hỗ trợ/góp ý 30 ngày (${so(a.tom.ht_hoi_thoai)} người)</span></div></div>
  <h3>💡 Gợi ý định hướng marketing</h3><div class="bc-gy"><ul>${gy.map(x=>'<li>'+x+'</li>').join('')||'<li>Chưa đủ dữ liệu.</li>'}</ul></div>
  <h3>Người dùng hoạt động</h3><div class="bc-g">
   <div class="bc-the"><h4>Theo ngày <span class="bc-chu">(xanh: giáo viên · cam: phụ huynh)</span></h4>${cot(dsNgay.map(d=>({k:d,n:d.slice(8)+'/'+d.slice(5,7),a:(mN[d]||{}).gv||0,b:(mN[d]||{}).ph||0})))}</div>
   <div class="bc-the"><h4>Theo tuần</h4>${cot(a.tuan.map(w=>({k:w.k+' (từ '+w.tu+')',n:w.tu.slice(8)+'/'+w.tu.slice(5,7),a:w.gv,b:w.ph})),{nhan:8})}</div>
   <div class="bc-the"><h4>Theo tháng</h4>${cot(a.thang.map(m=>({k:m.k,n:m.k.slice(5)+'/'+m.k.slice(2,4),a:m.gv,b:m.ph})),{nhan:12})}${bang(['Tháng','Hoạt động','GV','PH'],a.thang.map(m=>[m.k,so(m.n),so(m.gv),so(m.ph)]),[0,1,1,1])}</div>
   <div class="bc-the"><h4>Đăng ký tài khoản mới theo ngày</h4>${cot(dsNgay.map(d=>({k:d,n:d.slice(8)+'/'+d.slice(5,7),a:dangKy[d]||0})))}</div>
   <div class="bc-the"><h4>Người dùng mới bắt đầu hoạt động theo ngày</h4>${cot(dsNgay.map(d=>({k:d,n:d.slice(8)+'/'+d.slice(5,7),a:a.moi[d]||0})))}</div>
   <div class="bc-the"><h4>Thời lượng dùng app (phút/ngày, ước tính)</h4>${cot(dsNgay.map(d=>({k:d,n:d.slice(8)+'/'+d.slice(5,7),a:mPhut[d]||0})))}</div>
  </div>
  <h3>Thói quen sử dụng</h3><div class="bc-g">
   <div class="bc-the"><h4>Giờ trong ngày (lượt online)</h4>${cot(Array.from({length:24},(_,g)=>({k:g+'h',n:g,a:(a.gio.find(x=>x.gio===g)||{}).n||0})),{nhan:12})}</div>
   <div class="bc-the"><h4>Ngày trong tuần (tổng người hoạt động)</h4>${cot([1,2,3,4,5,6,0].map(i=>({k:TEN_THU[i],a:thuN[i]})),{nhan:7})}</div>
   <div class="bc-the"><h4>Tính năng được dùng</h4>${bang(['Tính năng','Lượt'],Object.entries(skL).sort((p,q)=>q[1]-p[1]).map(([k,v])=>[H(LOAI[k]||k),so(v)]),[0,1])}</div>
   <div class="bc-the"><h4>Môn học</h4><div class="bc-cuon">${bang(['Môn','Lượt','Người'],a.mon.map(m=>[H(m.mon),so(m.n),so(m.nguoi)]),[0,1,1])}</div></div>
   <div class="bc-the"><h4>Khối lớp</h4>${bang(['Lớp','Lượt','Người'],a.lop.map(m=>['Lớp '+H(m.lop),so(m.n),so(m.nguoi)]),[0,1,1])}</div>
  </div>
  <h3>Tài khoản</h3><div class="bc-g">
   <div class="bc-the"><h4>Theo vai trò</h4>${bang(['Vai trò','Số TK'],Object.entries(theoVT).map(([k,v])=>[H(k),so(v)]),[0,1])}<h4 style="margin-top:10px">Gói (đang còn hạn)</h4>${bang(['Gói','Số TK'],Object.entries(theoGoi).map(([k,v])=>[H(k),so(v)]),[0,1])}<div class="bc-chu">Hết hạn trong 30 ngày qua: ${so(hetHan30.length)} tài khoản.</div></div>
   <div class="bc-the"><h4>Nguồn đăng ký</h4><div class="bc-cuon">${bang(['Nguồn','Số TK'],Object.entries(theoNguon).sort((p,q)=>q[1]-p[1]).map(([k,v])=>[H(k),so(v)]),[0,1])}</div></div>
   <div class="bc-the"><h4>Trường có nhiều tài khoản</h4><div class="bc-cuon">${bang(['Trường','Số TK'],Object.entries(theoTruong).filter(([k])=>k!=='(chưa ghi)').sort((p,q)=>q[1]-p[1]).slice(0,40).map(([k,v])=>[H(k),so(v)]),[0,1])}</div></div>
  </div>
  <h3>Danh sách để chăm sóc khách hàng</h3><div class="bc-g">
   <div class="bc-the"><h4>Hoạt động nhiều nhất trong kỳ</h4><div class="bc-cuon">${bang(['Tài khoản','Ngày dùng','Phút','Thao tác',''],a.nguoi.slice(0,50).map(x=>[ten(x)+' · '+H(x.sdt)+'<br><span class="bc-chu">'+H(VT[x.vt]||x.vt||'')+' · '+H(loaiGoi(tkMap[x.sdt]||{}))+'</span>',so(x.so_ngay),so(x.phut),so(x.su_kien),nutN(x)]),[0,1,1,1,0])}</div></div>
   <div class="bc-the"><h4>Sắp hết hạn (7 ngày)</h4><div class="bc-cuon">${bang(['Tài khoản','Hết hạn',''],sapHet.map(x=>[H(x.ten)+' · '+H(x.sdt),new Date(x.hanDung).toLocaleDateString('vi-VN'),nutN(x)]),[0,1,0])||''}</div></div>
   <div class="bc-the"><h4>Đã đăng ký nhưng chưa sử dụng</h4><div class="bc-cuon">${bang(['Tài khoản','Đăng ký',''],chuaDung.slice(0,100).map(x=>[H(x.ten)+' · '+H(x.sdt),x.ngayTao?new Date(x.ngayTao).toLocaleDateString('vi-VN'):'',nutN(x)]),[0,1,0])}</div></div>
   <div class="bc-the"><h4>Lâu không đăng nhập (&gt;14 ngày, còn hạn)</h4><div class="bc-cuon">${bang(['Tài khoản','Đăng nhập cuối',''],ngu.slice(0,100).map(x=>[H(x.ten)+' · '+H(x.sdt),new Date(x.dnCuoi).toLocaleDateString('vi-VN'),nutN(x)]),[0,1,0])}</div></div>
  </div>`;
  K.querySelector('#bc-x').onclick=()=>document.getElementById('bc-mo').remove();
  K.querySelector('#bc-in').onclick=()=>window.print();
  K.querySelector('#bc-ky').onchange=e=>tai(+e.target.value);
  K.querySelectorAll('button[data-n]').forEach(b=>b.onclick=()=>{document.getElementById('bc-mo').remove();nhan(b.dataset.n,b.dataset.t,b.dataset.v)});
  K.querySelector('#bc-csv').onclick=()=>{const r=[['Ngày','Hoạt động','Giáo viên','Phụ huynh','Đăng ký mới','Bắt đầu hoạt động','Phút online']];dsNgay.forEach(d=>{const m=mN[d]||{};r.push([d,m.dau||0,m.gv||0,m.ph||0,dangKy[d]||0,a.moi[d]||0,mPhut[d]||0])});
   r.push([]);r.push(['SĐT','Tên','Vai trò','Số ngày dùng','Phút','Thao tác','Hoạt động cuối','Gói']);a.nguoi.forEach(x=>r.push([x.sdt,(tkMap[x.sdt]||{}).ten||'',VT[x.vt]||x.vt||'',x.so_ngay,x.phut||0,x.su_kien,x.cuoi,loaiGoi(tkMap[x.sdt]||{})]));
   const csv='﻿'+r.map(x=>x.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\r\n');const bl=new Blob([csv],{type:'text/csv;charset=utf-8'});const u=URL.createObjectURL(bl);const l=document.createElement('a');l.href=u;l.download='bao-cao-su-dung-'+den+'.csv';document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(u);l.remove()},500)};
 }
 let dangTai=false;
 async function tai(ngay){const K=document.getElementById('bc-k');if(!K||dangTai)return;dangTai=true;K.querySelectorAll('.bc-dau button,.bc-dau select').forEach(x=>x.disabled=true);
  const cu=K.innerHTML;if(!K.querySelector('.bc-kpi'))K.innerHTML='<p>Đang tổng hợp số liệu…</p>';
  try{ve(K,await lay(ngay),ngay)}catch(e){K.innerHTML=(cu.includes('bc-kpi')?'':'')+'<p style="color:#c0392b">Không tải được báo cáo: '+H(e.message)+'</p><button type="button" onclick="document.getElementById(\'bc-mo\').remove()">Đóng</button>'}finally{dangTai=false}}
 window.moBaoCao=function(){if(!laQT()||!tok()||!URL_){alert('Chỉ tài khoản quản trị (đã đăng nhập) mới xem được báo cáo.');return}
  if(!document.getElementById('bc-css')){const st=document.createElement('style');st.id='bc-css';st.textContent=css;document.head.appendChild(st)}
  let M=document.getElementById('bc-mo');if(M)M.remove();M=document.createElement('div');M.id='bc-mo';M.innerHTML='<div id="bc-k"><p>Đang tổng hợp số liệu…</p></div>';
  M.addEventListener('click',e=>{if(e.target===M)M.remove()});document.body.appendChild(M);tai(30)};
 /* thẻ mở báo cáo ở đầu mục Quản trị */
 function gan(){const s=document.getElementById('t-qt');if(!s||document.getElementById('bc-the-qt'))return;if(!laQT())return;
  const d=document.createElement('div');d.className='card';d.id='bc-the-qt';d.innerHTML='<h2>📊 Báo cáo sử dụng & hiệu suất</h2><p class="note">Người dùng hoạt động theo ngày/tuần/tháng, đăng ký mới, giờ cao điểm, môn/lớp dùng nhiều, danh sách cần chăm sóc và gợi ý marketing.</p><button class="btn" type="button" id="bc-nut-qt">Mở báo cáo</button>';
  s.insertBefore(d,s.firstElementChild&&s.firstElementChild.nextSibling||null);d.querySelector('#bc-nut-qt').onclick=()=>window.moBaoCao()}
 setInterval(gan,3000);
})();
