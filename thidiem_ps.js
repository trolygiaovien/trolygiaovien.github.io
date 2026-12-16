/* thidiem_ps.js – v15.9.183: BÀI HỌC THÍ ĐIỂM TOÁN 4 (KNTT – Bài 58. So sánh phân số)
   “So sánh hai phân số cùng tử số” theo mẫu góp ý tổng hợp (04_CA_NHAN_HOA_VA_BAI_MAU_TOAN_4):
   PS01–PS08, dải giấy tương tác (chia – tô – chồng – đặt lại, có mô tả bằng chữ), thang gợi ý tăng dần,
   ghi riêng câu trả lời lần đầu và mức gợi ý, quy tắc ra quyết định minh bạch, lời nhắn cho học sinh / giáo viên / phụ huynh.
   Nội dung tự biên soạn. Tổ chuyên môn xác nhận vị trí trong kế hoạch dạy học trước khi dùng chính thức.
   Dữ liệu chỉ lưu trên máy này (theo hồ sơ con nếu là phụ huynh), không gửi ra ngoài. */
(function(){'use strict';if(window.TLGV_PSTN)return;
const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NGAY=86400000;
const nguoi=()=>{try{const c=window.conGVhien&&conGVhien();if(c)return 'con'+c.i}catch(e){}return 'hs'};
const KEY=()=>'tlgv_pstn_'+nguoi();
const doc=()=>{try{return JSON.parse(localStorage.getItem(KEY())||'null')||{kq:{},bd:Date.now()}}catch(e){return {kq:{},bd:Date.now()}}};
const ghi=o=>{try{localStorage.setItem(KEY(),JSON.stringify(o))}catch(e){}};
const PS=(t,m)=>`<span class="pstn-ps"><span>${t}</span><span>${m}</span></span>`;
/* ---------- dải giấy (SVG) ---------- */
function dai(mau,to,o){o=o||{};const W=o.w||420,H=o.h||38,x0=o.x||10,y=o.y||8;let s='',cuts=[];
 if(o.lech){cuts=[0,.18,.5,.66,1]}else{for(let i=0;i<=mau;i++)cuts.push(i/mau)}
 for(let i=0;i<cuts.length-1;i++){const a=x0+cuts[i]*W,b=x0+cuts[i+1]*W,on=o.toDs?o.toDs.includes(i):i<to;
  s+=`<rect x="${a.toFixed(1)}" y="${y}" width="${(b-a).toFixed(1)}" height="${H}" fill="${on?(o.mau||'#42a5f5'):'#fff'}" fill-opacity="${o.mo||1}" stroke="#263238" stroke-width="1.6" data-seg="${i}" ${o.bam?'style="cursor:pointer"':''}/>`}
 return s}
function moTa(n,mau,to,lech){return `Dải ${n}: ${lech?'chia thành 4 phần KHÔNG bằng nhau':'chia thành '+mau+' phần bằng nhau'}, tô ${to} phần.`}
/* công cụ dải giấy tự do: 2 dải bằng nhau, chọn số phần, bấm vào ô để tô, chồng 2 dải */
function congCu(el,cfg){const st=Object.assign({m1:4,m2:8,t1:[],t2:[],chong:false},cfg||{});
 const ve=()=>{const h=st.chong?70:122;let svg=`<svg viewBox="0 0 440 ${h}" style="width:100%;max-width:520px;background:#fafcff;border:1px solid #d6e4f5;border-radius:8px">`;
  if(st.chong){svg+=dai(st.m1,0,{y:14,toDs:st.t1,mau:'#42a5f5',mo:.75})+dai(st.m2,0,{y:14,toDs:st.t2,mau:'#ef5350',mo:.45});svg+=`<text x="220" y="66" text-anchor="middle" font-size="12" fill="#455a64">Hai dải chồng lên nhau (xanh: dải A, đỏ: dải B)</text>`}
  else{svg+=`<text x="10" y="12" font-size="12" fill="#1565c0">Dải A</text>`+dai(st.m1,0,{y:16,toDs:st.t1,bam:1,mau:'#42a5f5'}).replace(/data-seg/g,'data-a')+`<text x="10" y="72" font-size="12" fill="#c62828">Dải B</text>`+dai(st.m2,0,{y:76,toDs:st.t2,bam:1,mau:'#ef5350'}).replace(/data-seg/g,'data-b')}
  svg+='</svg>';
  el.innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px"><label>Dải A chia <select data-k="m1">${[2,3,4,5,6,7,8,9,10,12].map(n=>`<option ${n===st.m1?'selected':''}>${n}</option>`).join('')}</select> phần</label><label>Dải B chia <select data-k="m2">${[2,3,4,5,6,7,8,9,10,12].map(n=>`<option ${n===st.m2?'selected':''}>${n}</option>`).join('')}</select> phần</label><button type="button" class="btn sec" data-k="chong">${st.chong?'Tách hai dải':'Chồng hai dải'}</button><button type="button" class="btn sec" data-k="lai">Đặt lại</button></div>${svg}<div class="note" aria-live="polite" style="margin-top:4px">${E(moTa('A',st.m1,st.t1.length))} ${E(moTa('B',st.m2,st.t2.length))}${st.chong&&st.t1.length&&st.t2.length?' Phần tô của dải '+((st.t1.length/st.m1)>(st.t2.length/st.m2)?'A dài hơn':(st.t1.length/st.m1)<(st.t2.length/st.m2)?'B dài hơn':'A và B dài bằng nhau')+'.':''} <i>(Bấm vào từng ô để tô/bỏ tô.)</i></div>`};
 el.onclick=e=>{const a=e.target.getAttribute&&e.target.getAttribute('data-a'),b=e.target.getAttribute&&e.target.getAttribute('data-b');
  if(a!=null){const i=+a;st.t1=st.t1.includes(i)?st.t1.filter(x=>x!==i):st.t1.concat(i);ve();return}
  if(b!=null){const i=+b;st.t2=st.t2.includes(i)?st.t2.filter(x=>x!==i):st.t2.concat(i);ve();return}
  const k=e.target.dataset&&e.target.dataset.k;if(k==='chong'){st.chong=!st.chong;ve()}if(k==='lai'){st.t1=[];st.t2=[];st.chong=false;ve()}};
 el.onchange=e=>{const k=e.target.dataset&&e.target.dataset.k;if(k==='m1'||k==='m2'){st[k]=+e.target.value;if(k==='m1')st.t1=[];else st.t2=[];ve()}};
 ve();return st}
/* ---------- nhiệm vụ ---------- */
const LYDO=['Vì cùng tử số, phân số nào có mẫu số bé hơn thì lớn hơn (mỗi phần to hơn).','Vì mẫu số lớn hơn thì phân số lớn hơn.','Vì 4 < 8.','Em đoán.'];
const NV=[
 {id:'PS01',de:'Dải nào biểu diễn đúng 1/4? (mỗi dải đều tô một phần)',hinh:()=>`<svg viewBox="0 0 440 122" style="width:100%;max-width:520px"><text x="10" y="12" font-size="12">Dải A</text>${dai(4,1,{y:16,lech:1})}<text x="10" y="72" font-size="12">Dải B</text>${dai(4,1,{y:76})}</svg><div class="note">Dải A: chia 4 phần không bằng nhau, tô 1 phần. Dải B: chia 4 phần bằng nhau, tô 1 phần.</div>`,lc:['Dải A','Dải B'],dung:'Dải B',gy:['Đọc lại: phân số 1/4 nghĩa là chia đơn vị thành mấy phần như thế nào?','Các phần phải BẰNG NHAU thì mỗi phần mới là 1/4.','So sánh độ dài các ô trong mỗi dải.'],kn:'chiadeu'},
 {id:'PS02',de:`Điền dấu thích hợp: ${PS(3,4)} ? ${PS(3,8)} — và chọn lí do.`,lc:['>','<','='],dung:'>',lydo:1,gy:['Hai phân số có tử số như thế nào?','Cùng tử số 3: so sánh độ lớn của MỖI PHẦN 1/4 và 1/8.','Thử dùng dải giấy: tô 3 phần trên dải chia 4 và 3 phần trên dải chia 8.'],kn:'cungtu'},
 {id:'PS03',de:`Hai dải giấy dài bằng nhau. Một phần ${PS(1,4)} hay một phần ${PS(1,8)} dài hơn?`,lc:['1/4 dài hơn','1/8 dài hơn','Bằng nhau'],dung:'1/4 dài hơn',gy:['Cùng một dải, chia càng nhiều phần thì mỗi phần thế nào?','Chia 4 phần thì mỗi phần to hơn khi chia 8 phần.','Bật công cụ dải giấy, chia dải A 4 phần, dải B 8 phần rồi so một ô.'],kn:'mauso'},
 {id:'PS04',de:'Dùng công cụ: dải A chia 4, dải B chia 8. Tô 3 phần trên mỗi dải rồi bấm “Chồng hai dải”. Phần tô của dải nào dài hơn? (Nếu được, điền: 3/4 = ?/8)',cc:{m1:4,m2:8},lc:['Dải A (3/4)','Dải B (3/8)','Bằng nhau'],dung:'Dải A (3/4)',tu:{nhan:'3/4 = ?/8',dung:'6'},gy:['Tô đúng 3 ô trên mỗi dải.','Chồng hai dải và nhìn phần tô dài hơn.','Mỗi ô 1/4 bằng hai ô 1/8.'],kn:'cungtu'},
 {id:'PS05',de:`Tự so sánh (không gợi ý): ${PS(2,5)} ? ${PS(2,7)} — và chọn lí do.`,lc:['>','<','='],dung:'>',lydo:1,khongGY:1,kn:'cungtu',doclap:1},
 {id:'PS06',de:`Hai bình giống nhau. Bình thứ nhất chứa ${PS(4,9)} dung tích, bình thứ hai chứa ${PS(4,7)} dung tích. Bình nào nhiều nước hơn?`,lc:['Bình thứ nhất','Bình thứ hai','Bằng nhau'],dung:'Bình thứ hai',gy:['Hai bình giống nhau → cùng một đơn vị.','Cùng tử số 4: so sánh mẫu số 9 và 7.','Mẫu số bé hơn thì mỗi phần to hơn.'],kn:'cungtu',doclap:1},
 {id:'PS07',de:`Ôn sau một tuần (cặp số mới): ${PS(5,12)} ? ${PS(5,8)} — và chọn lí do.`,lc:['>','<','='],dung:'<',lydo:1,khongGY:1,kn:'ghinho',hen:7},
 {id:'PS08',de:`Hai chiếc bánh KHÁC kích thước. Lấy ${PS(1,3)} bánh A và ${PS(1,4)} bánh B. Có chắc phần bánh A nặng hơn không?`,lc:['Chắc chắn A nặng hơn','Chắc chắn B nặng hơn','Chưa đủ dữ kiện để kết luận'],dung:'Chưa đủ dữ kiện để kết luận',gy:['Muốn so sánh 1/3 và 1/4 bằng phân số thì hai bánh phải thế nào?','Ở đây hai bánh khác kích thước.','Phân số chỉ so sánh được khi cùng một đơn vị (cùng cái bánh).'],kn:'dieukien'}];
/* ---------- quy tắc ra quyết định (minh bạch, chỉ là đề xuất) ---------- */
function danhGia(kq){const r=id=>kq[id]||null,ok=id=>r(id)&&r(id).dau==='dung',sai=id=>r(id)&&r(id).dau==='sai',gyq=id=>r(id)&&r(id).gy>0;const out={hs:[],gv:[],ph:[],tt:'chuadu'};
 const lam=NV.filter(n=>r(n.id)).length;if(!lam){out.gv.push('Chưa có dữ liệu – chưa làm nhiệm vụ nào (không tính là sai).');out.hs.push('Em bắt đầu từ nhiệm vụ PS01 nhé.');return out}
 if(sai('PS01')){out.gv.push('PS01 sai → ôn lại điều kiện “các phần phải bằng nhau” trước khi so sánh phân số.');out.tt='chiadeu'}
 if(sai('PS02')){if(ok('PS03'))out.gv.push('PS02 sai nhưng PS03 đúng → mới là giả thuyết; hỏi em giải thích cách làm PS02 trước khi xếp nhóm.');else if(sai('PS03')){out.gv.push('PS02 và PS03 cùng sai → có thể đang nghĩ “mẫu lớn thì phần lớn”; dùng dải giấy (PS04).');out.tt='mauso'}else out.gv.push('PS02 sai → làm thêm PS03 để phân biệt chưa hiểu chia đều hay nhầm vai trò mẫu số.')}
 if(ok('PS02')&&r('PS02').lydo&&r('PS02').lydo!==LYDO[0])out.gv.push('PS02 đúng dấu nhưng lí do chưa đúng → chưa kết luận đã hiểu.');
 ['PS02','PS03','PS04','PS06'].forEach(id=>{if(ok(id)&&gyq(id))out.gv.push(id+' đúng khi có gợi ý (mức '+r(id).gy+') → “làm được khi có hỗ trợ”.')});
 const dl=ok('PS05')&&!gyq('PS05')&&r('PS05').lydo===LYDO[0]&&ok('PS06')&&!gyq('PS06');
 if(dl){out.tt='tulam';out.hs.push('Em đã TỰ so sánh đúng hai cặp phân số và giải thích được. Lần sau em thử giải thích bằng một hình vẽ nhé.');out.gv.push('PS05, PS06 đúng độc lập, lí do phù hợp → tạm ghi “tự làm được”; hẹn PS07 sau khoảng 1 tuần.');}
 else if(r('PS05')||r('PS06'))out.gv.push('Chưa đủ minh chứng tự làm (PS05/PS06 sai, dùng gợi ý hoặc lí do chưa phù hợp) → kiểm tra lại nguyên nhân, đừng suy rộng ra toàn môn.');
 if(r('PS07')){if(ok('PS07')&&r('PS07').dungHen){out.tt='ghinho';out.gv.push('PS07 đúng sau ~1 tuần → “đã ghi nhớ trong lần kiểm tra gần đây”.');out.hs.push('Sau một tuần em vẫn làm đúng – giỏi lắm!')}else if(ok('PS07'))out.gv.push('PS07 làm sớm hơn hẹn → chưa tính là ghi nhớ sau một tuần.');else out.gv.push('PS07 sai → cho ôn lại bằng dải giấy, hẹn kiểm tra lại.')}
 if(ok('PS08'))out.gv.push('PS08 đúng → hiểu điều kiện so sánh (cùng một đơn vị). Có thể cho em tự tạo ví dụ.');
 if(!out.hs.length)out.hs.push(out.tt==='chiadeu'?'Em xem lại: muốn có 1/4 thì phải chia thành 4 phần BẰNG NHAU.':'Em đã cố gắng! Thử dùng dải giấy để thấy phần nào to hơn rồi làm lại nhé.');
 out.ph.push('Dùng hai tờ giấy bằng nhau, gấp một tờ thành 4 phần, tờ kia thành 8 phần. Hỏi con: một phần bên nào lớn hơn, vì sao? Nếu con giải thích được, dừng ở đó – không cần chấm điểm.');
 return out}
/* ---------- giao diện ---------- */
function css(){if($('#pstn-css'))return;const c=document.createElement('style');c.id='pstn-css';c.textContent=`#pstn{position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:8px}
#pstn>div{background:#fff;border-radius:14px;width:min(980px,100%);max-height:100%;overflow:auto;padding:12px 16px}#pstn h2{margin:4px 0}
.pstn-ps{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 3px;font-weight:700}.pstn-ps span:first-child{border-bottom:1.6px solid currentColor;padding:0 2px}
#pstn .nv{border:2px solid #c7d9ef;border-radius:14px;padding:12px 16px;margin:22px 0;background:#fff;box-shadow:0 4px 0 #dbe7f5,0 8px 18px rgba(20,60,110,.08);position:relative}
#pstn .nv+.nv:before{content:'';position:absolute;left:12%;right:12%;top:-13px;border-top:2px dashed #cfd8e3}#pstn .nv.ok{border-color:#81c784;background:#f6fbf6;box-shadow:0 4px 0 #c8e6c9,0 8px 18px rgba(20,90,40,.08)}#pstn .nv.sai{border-color:#e57373;background:#fffafa;box-shadow:0 4px 0 #ffcdd2,0 8px 18px rgba(120,20,20,.08)}
#pstn .lc{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}#pstn .lc button{min-width:56px}#pstn .gy{color:#8a5a00;font-size:13px;margin:3px 0}#pstn .kq{font-size:13.5px}`;document.head.appendChild(c)}
function mo(){css();let w=$('#pstn');if(w)w.remove();w=document.createElement('div');w.id='pstn';w.innerHTML='<div></div>';document.body.appendChild(w);w.addEventListener('click',e=>{if(e.target===w)w.remove()});ve()}
function ve(){const w=$('#pstn>div');if(!w)return;const d=doc(),kq=d.kq;const dg=danhGia(kq);
 const hen=kq.PS06&&kq.PS06.luc?kq.PS06.luc+7*NGAY:0;
 w.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;flex-wrap:wrap"><div><h2>🧪 Bài thí điểm Toán 4 – So sánh hai phân số cùng tử số</h2><div class="note">Bài 58. So sánh phân số (Kết nối tri thức) · 10–12 phút · Tự biên soạn – tổ chuyên môn xác nhận trước khi dùng chính thức.</div></div><div><button class="btn sec" data-a="lai">Làm lại từ đầu</button> <button class="btn sec" data-a="dong">✕ Đóng</button></div></div>
 <details style="margin:6px 0"><summary><b>Công cụ dải giấy</b> (chia – tô – chồng – đặt lại)</summary><div id="pstn-cc" style="margin-top:6px"></div></details>
 ${NV.map(n=>{const r=kq[n.id];const chua=n.hen&&!r&&(!hen||Date.now()<hen);return `<div class="nv ${r?(r.dau==='dung'?'ok':'sai'):''}" data-nv="${n.id}"><b>${n.id}.</b> ${n.de}${n.hinh?'<div style="margin:6px 0">'+n.hinh()+'</div>':''}${n.cc?'<div class="pstn-cc2" style="margin:6px 0"></div>':''}
  ${r?`<div class="kq">Lần đầu: <b>${E(r.chon)}</b> ${r.dau==='dung'?'✓ đúng':'✗ chưa đúng'}${r.lydo?' · Lí do: '+E(r.lydo):''}${r.tu!=null?' · 3/4 = '+E(r.tu)+'/8':''}${r.gy?' · đã dùng '+r.gy+' gợi ý':' · tự làm'}${r.dau!=='dung'&&!n.khongGY?' · Đáp án: <b>'+E(n.dung)+'</b>':''}</div>`:
   (chua?`<div class="note">⏳ ${hen?'Hẹn làm vào ngày '+new Date(hen).toLocaleDateString('vi-VN')+' để kiểm tra em còn nhớ.':'Nhiệm vụ này mở sau khi em làm xong PS06 và chờ 1 tuần (để biết em còn nhớ). Có thể xem trước, nhưng chỉ tính “ghi nhớ” khi đủ 1 tuần.'} <button class="btn sec" data-som="${n.id}">Làm thử ngay (không tính ôn sau 1 tuần)</button></div>`:
   `<div class="lc">${n.lc.map(x=>`<button type="button" class="btn sec" data-chon="${E(x)}">${E(x)}</button>`).join('')}</div>${n.lydo?`<div><label class="note">Lí do: <select data-lydo><option value="">— chọn lí do —</option>${LYDO.map(x=>`<option>${E(x)}</option>`).join('')}</select></label></div>`:''}${n.tu?`<div><label class="note">${n.tu.nhan.replace('?','<input data-tu style="width:46px">')}</label></div>`:''}${n.khongGY?'<div class="note">Nhiệm vụ tự làm – không có gợi ý.</div>':`<button type="button" class="btn sec" data-gy style="padding:3px 9px;font-size:13px">💡 Gợi ý</button><div class="gys"></div>`}`)}</div>`}).join('')}
 <div style="border-top:2px solid #e0e6ee;margin-top:10px;padding-top:8px"><h3 style="margin:4px 0">Kết quả và đề xuất (từ chính bài làm ở trên)</h3>
 <div class="kq"><b>👧 Học sinh:</b> ${dg.hs.map(E).join(' ')}</div>
 <div class="kq" style="margin-top:4px"><b>👩‍🏫 Giáo viên:</b><ul style="margin:2px 0">${dg.gv.map(x=>'<li>'+E(x)+'</li>').join('')}</ul></div>
 <div class="kq"><b>👨‍👩‍👧 Phụ huynh – hoạt động 5 phút:</b> ${dg.ph.map(E).join(' ')}</div>
 <div class="note" style="margin-top:4px">Đây là đề xuất theo quy tắc, không phải kết luận. Chưa làm/bỏ qua/lỗi mạng = chưa đủ dữ liệu, không tính là sai. Giáo viên được sửa đề xuất.</div></div>`;
 const cc=w.querySelector('#pstn-cc');if(cc)congCu(cc);w.querySelectorAll('.pstn-cc2').forEach(x=>congCu(x,{m1:4,m2:8}));
 w.onclick=e=>{const t=e.target;if(t.dataset.a==='dong')return $('#pstn').remove();if(t.dataset.a==='lai'){if(!confirm('Làm lại từ đầu? Kết quả cũ trên máy này sẽ được thay.'))return;ghi({kq:{},bd:Date.now()});return ve()}
  const box=t.closest('[data-nv]');if(!box)return;const n=NV.find(x=>x.id===box.dataset.nv);
  if(t.dataset.som!=null){box.dataset.som='1';const kk=doc();kk.som=kk.som||{};kk.som[n.id]=1;ghi(kk);const tmp=Object.assign({},n,{hen:0});return veMot(box,tmp)}
  if(t.hasAttribute('data-gy')){const lv=(+box.dataset.gy||0)+1;box.dataset.gy=lv;const g=(n.gy||[])[lv-1];box.querySelector('.gys').insertAdjacentHTML('beforeend',`<div class="gy">Gợi ý ${lv}: ${E(g||'Em đã xem hết gợi ý – hãy chọn câu trả lời.')}</div>`);if(lv>=3&&n.id==='PS03'){const d2=w.querySelector('details');if(d2)d2.open=true}return}
  if(t.dataset.chon!=null){const ld=box.querySelector('[data-lydo]'),tu=box.querySelector('[data-tu]');if(n.lydo&&ld&&!ld.value){alert('Em chọn lí do trước nhé.');return}
   const kk=doc();if(kk.kq[n.id])return;const dung=t.dataset.chon===n.dung;
   kk.kq[n.id]={chon:t.dataset.chon,dau:dung?'dung':'sai',gy:+box.dataset.gy||0,lydo:ld?ld.value:'',tu:tu?tu.value.trim():null,luc:Date.now(),dungHen:n.hen?(!!(kk.kq.PS06&&Date.now()>=kk.kq.PS06.luc+7*NGAY)&&!((kk.som||{})[n.id])):undefined};
   if(n.tu&&tu&&tu.value.trim()&&tu.value.trim()!==n.tu.dung)kk.kq[n.id].tuSai=1;ghi(kk);ve()}};}
function veMot(box,n){box.querySelector('.note')&&box.querySelector('.note').remove();box.insertAdjacentHTML('beforeend',`<div class="lc">${n.lc.map(x=>`<button type="button" class="btn sec" data-chon="${E(x)}">${E(x)}</button>`).join('')}</div>${n.lydo?`<div><label class="note">Lí do: <select data-lydo><option value="">— chọn lí do —</option>${LYDO.map(x=>`<option>${E(x)}</option>`).join('')}</select></label></div>`:''}`)}
/* ---------- lối vào: tab Mô phỏng & Luyện tập khi đang ở Toán lớp 4 ---------- */
function the(){return `<div class="pstn-vao noprint" style="margin:6px 0;padding:8px 12px;border:1.5px dashed #42a5f5;border-radius:10px;background:#f3f8ff"><b>🧪 Bài học thí điểm:</b> So sánh hai phân số cùng tử số (Toán 4 – Bài 58) – 8 nhiệm vụ, dải giấy tương tác, gợi ý tăng dần, đề xuất cho học sinh / giáo viên / phụ huynh. <button type="button" class="btn" data-pstn style="padding:4px 12px">Mở bài</button> <button type="button" class="btn sec" data-pstn-an style="padding:4px 10px" title="Ẩn lời giới thiệu này (vẫn mở được ở mục Mô phỏng)">✕ Ẩn</button></div>`}
const anVao=()=>{try{return localStorage.getItem('tlgv_pstn_an')==='1'}catch(e){return false}};
function gan(){const v=(id)=>($('#'+id)||{}).value;
 const m=$('#mp-ds');if(m&&String(v('mp-lop'))==='4'&&v('mp-mon')==='Toán'&&!m.querySelector('.pstn-vao'))m.insertAdjacentHTML('afterbegin',the());
 if(anVao()){const x=$('#lt-pstn');if(x)x.remove();return}
 const lt=$('#lt-st');if(lt&&String(v('lt-lop'))==='4'&&v('lt-mon')==='Toán'&&!$('#lt-pstn')){const d=document.createElement('div');d.id='lt-pstn';d.innerHTML=the();lt.parentNode.insertBefore(d,lt)}
 const ltx=$('#lt-pstn');if(ltx&&!(String(v('lt-lop'))==='4'&&v('lt-mon')==='Toán'))ltx.remove()}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-pstn-an]')){e.preventDefault();try{localStorage.setItem('tlgv_pstn_an','1')}catch(_){}const l=$('#lt-pstn');if(l)l.remove();return}if(e.target.closest&&e.target.closest('[data-pstn]')){e.preventDefault();mo()}});
setInterval(gan,1500);
window.TLGV_PSTN={mo,danhGia,NV};
})();
