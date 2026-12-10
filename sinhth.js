/* sinhth.js – bộ sinh câu Toán 1–6 có hình + mô phỏng, luật HG/SG cho bộ sinh cũ */
/* sinh_th1.js – BỘ SINH CÂU TOÁN 1 CÓ HÌNH + MÔ PHỎNG (id tiền tố th1_) và luật HG/SG gắn hình, mô phỏng cho bộ sinh cũ của lớp 1.
   Cần nạp trước: hinhanh.js, dg_th1.js (bộ vẽ th1_*), sim_th1.js (mô phỏng th1_*). Câu hỏi tự biên soạn theo DẠNG bài SGK Toán 1 – KNTT. */
(function(){if(typeof TOAN==='undefined')return;
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const P=a=>a[Math.floor(Math.random()*a.length)];
 const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const them=(lop,bai,g)=>{const g0=g.gen;g.gen=function(){for(let k=0;k<60;k++){const r=g0.call(this);if(r)return r}return null};TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;g._lop=lop;TOAN[lop].push(g);if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};const L=BAITOAN[lop]['Bài '+bai]=BAITOAN[lop]['Bài '+bai]||[];if(!L.includes(g.id))L.push(g.id)}if(typeof HG!=='undefined')HG[g.id]=it=>it._sp||''};
 const TEN=['An','Bình','Lan','Mai','Nam','Hà','Minh','Hoa','Việt','Linh','Tú','Khang'];
 const VAT={tao:'quả táo',cam:'quả cam',chim:'con chim',ca:'con cá',buom:'con bướm',hoa:'bông hoa',bong:'quả bóng bay',keo:'cái kẹo',vit:'con vịt',ga:'con gà con',oto:'chiếc ô tô',thuyen:'chiếc thuyền',trung:'quả trứng',carot:'củ cà rốt',tho:'con thỏ'};
 const MAU={tao:['đỏ','xanh'],cam:['cam','vàng'],chim:['vàng','xanh'],ca:['xanh','cam'],buom:['tím','xanh'],hoa:['hồng','vàng'],bong:['đỏ','xanh'],keo:['hồng','xanh'],oto:['đỏ','xanh'],thuyen:['vàng','xanh']};
 const THU=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
 const SONGAY=[31,28,31,30,31,30,31,31,30,31,30,31];
 const VLSIM=['tao','cam','ca','chim','buom','hoa','ga','oto'];
 const SO=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
 const docSo=n=>{if(n<=10)return SO[n];const c=Math.floor(n/10),d=n%10;const dv=d===0?'':(c>1&&d===1?'mốt':c>1&&d===4?'tư':d===5?'lăm':SO[d]);return (c===1?'mười':SO[c]+' mươi')+(dv?' '+dv:'')};
 const dau=(x,y)=>x>y?'>':x<y?'<':'=';

 /* ---------- Bài 10: Phép cộng trong phạm vi 10 – gộp lại, thêm vào (hình hai nhóm vật) ---------- */
 them(1,10,{id:'th1_gop',ten:'Phép cộng trong phạm vi 10 – gộp lại, thêm vào (quan sát hình)',muc:1,gen(){const a=R(1,8),b=R(1,10-a),t=P(TEN),kind=R(0,2);
  if(kind===0){const k=P(Object.keys(MAU)),v=VAT[k],m=MAU[k];return {q:`${t} có ${a} ${v} màu ${m[0]} và ${b} ${v} màu ${m[1]} (như hình). Hỏi ${t} có tất cả bao nhiêu ${v}?`,a:String(a+b),n:a+b,g:`Gộp ${a} ${v} màu ${m[0]} và ${b} ${v} màu ${m[1]}.\n${a} + ${b} = ${a+b}\nĐáp số: ${a+b} ${v}.`,_sp:`@img:th1_gop:${k}:${a}:${b}`,sim:{id:'th1_cong',v:{a,b}}}}
  if(kind===1){const C=P([['chim','Trên cành có','bay đến'],['vit','Dưới ao có','bơi đến'],['ca','Trong bể có','được thả thêm vào bể'],['ga','Trong sân có','chạy đến'],['buom','Trong vườn có','bay đến'],['thuyen','Trên sông có','đi đến']]);const v=VAT[C[0]];
   return {q:`${C[1]} ${a} ${v}, có thêm ${b} ${v} ${C[2]} (như hình). Hỏi lúc này có bao nhiêu ${v}?`,a:String(a+b),n:a+b,g:`Có ${a} ${v}, thêm ${b} ${v}.\nĐếm thêm từ ${a}: ${[...Array(b)].map((_,i)=>a+i+1).join(', ')}.\n${a} + ${b} = ${a+b}`,_sp:`@img:th1_gop:${C[0]}:${a}:${b}:them`,sim:{id:'th1_cong',v:{a,b}}}}
  const k=P(['tao','cam','hoa','keo','bong','oto','ca','chim']);return {q:`Quan sát hình (${VAT[k]}) rồi tính: ${a} + ${b} = ?`,a:String(a+b),n:a+b,g:`Nhóm thứ nhất có ${a}, nhóm thứ hai có ${b}.\n${a} + ${b} = ${a+b}`,_sp:`@img:th1_gop:${k}:${a}:${b}`,sim:{id:'th1_cong',v:{a,b}}}}});

 /* ---------- Bài 11: Phép trừ trong phạm vi 10 – bớt đi (hình gạch bớt / bay đi) ---------- */
 them(1,11,{id:'th1_bot',ten:'Phép trừ trong phạm vi 10 – bớt đi, còn lại (quan sát hình)',muc:1,gen(){const a=R(2,10),b=R(1,a),t=P(TEN),kind=R(0,3);
  if(kind===0)return {q:`${t} có ${a} quả bóng bay, ${b} quả bị tuột tay bay mất (như hình). Hỏi ${t} còn lại bao nhiêu quả bóng bay?`,a:String(a-b),n:a-b,g:`${a} − ${b} = ${a-b}\nĐáp số: ${a-b} quả bóng bay.`,_sp:`@img:th1_bot:bong:${a}:${b}:bay`,sim:{id:'th1_tru',v:{a,b}}};
  if(kind===1)return {q:`Trên cành có ${a} con chim, ${b} con chim bay đi (như hình). Hỏi trên cành còn lại bao nhiêu con chim?`,a:String(a-b),n:a-b,g:`${a} − ${b} = ${a-b}\nĐáp số: ${a-b} con chim.`,_sp:`@img:th1_bot:chim:${a}:${b}:bay`,sim:{id:'th1_tru',v:{a,b}}};
  if(kind===2){const C=P([['tao','quả táo','ăn'],['keo','cái kẹo','cho em'],['cam','quả cam','biếu bà'],['trung','quả trứng','làm vỡ'],['hoa','bông hoa','tặng cô giáo']]);return {q:`${t} có ${a} ${C[1]}, ${t} ${C[2]} ${b} ${C[1]} (phần bị gạch trong hình). Hỏi ${t} còn lại bao nhiêu ${C[1]}?`,a:String(a-b),n:a-b,g:`Bớt đi ${b} thì còn lại:\n${a} − ${b} = ${a-b}`,_sp:`@img:th1_bot:${C[0]}:${a}:${b}:gach`,sim:{id:'th1_tru',v:{a,b}}}}
  const k=P(['tao','cam','ca','vit','oto','sao','hoa','bong']);return {q:`Quan sát hình (${VAT[k]||'ngôi sao'}, phần bị gạch là phần bớt đi) rồi tính: ${a} − ${b} = ?`,a:String(a-b),n:a-b,g:`Có ${a}, bớt đi ${b}, còn lại ${a-b}.\n${a} − ${b} = ${a-b}`,_sp:`@img:th1_bot:${k}:${a}:${b}:gach`,sim:{id:'th1_tru',v:{a,b}}}}});

 /* ---------- Bài 5, 12: Khung 10 ô – mấy và mấy, cần thêm mấy để được 10 ---------- */
 them(1,12,{id:'th1_khung10',ten:'Khung 10 ô: mấy và mấy, thêm mấy để được 10',muc:1,gen(){const t=P(TEN),kind=R(0,3);
  if(kind===0){const a=R(1,9);return {q:`${t} đặt ${a} hạt vào khung 10 ô như hình (mỗi ô một hạt). ${t} cần đặt thêm mấy hạt nữa để kín cả khung?`,a:String(10-a),n:10-a,g:`Khung có 10 ô, đã có ${a} hạt.\n10 gồm ${a} và ${10-a}.\n${a} + ${10-a} = 10`,_sp:`@img:th1_khung:${a}:0`,sim:{id:'th1_tachgop',v:{tong:10,a}}}}
  if(kind===1){const a=R(1,8),b=R(1,10-a);return {q:`Trong khung của ${t} có ${a} chấm đỏ và ${b} chấm xanh (như hình). Hỏi có tất cả bao nhiêu chấm tròn?`,a:String(a+b),n:a+b,g:`${a} + ${b} = ${a+b}`,_sp:`@img:th1_khung:${a}:${b}`,sim:{id:'th1_cong',v:{a,b}}}}
  if(kind===2){const a=R(1,9);return {q:`Quan sát khung 10 ô của ${t}: 10 gồm ${a} và mấy?`,a:String(10-a),n:10-a,g:`Có ${a} ô đã tô, còn ${10-a} ô trống.\n10 gồm ${a} và ${10-a}.`,_sp:`@img:th1_khung:${a}:0`,sim:{id:'th1_tachgop',v:{tong:10,a}}}}
  const n=R(4,10),a=R(1,n-1);return {q:`Khung của ${t} có ${n} chấm tròn, trong đó có ${a} chấm đỏ (như hình). Hỏi có mấy chấm xanh?`,a:String(n-a),n:n-a,g:`${n} gồm ${a} và ${n-a}.\n${n} − ${a} = ${n-a}`,_sp:`@img:th1_khung:${a}:${n-a}`,sim:{id:'th1_tachgop',v:{tong:n,a}}}}});

 /* ---------- Bài 12: Ếch nhảy trên tia số (cộng thêm, trừ bớt) ---------- */
 them(1,12,{id:'th1_nhay',ten:'Tia số: đếm thêm, đếm bớt (ếch nhảy)',muc:2,gen(){const cong=R(0,1)===1,t=cong?R(0,9):R(1,10),b=cong?R(1,10-t):R(1,t),kq=cong?t+b:t-b,huong=cong?'sang phải':'sang trái',kind=R(0,1);
  const ten=P(TEN),kind2=R(0,3);const q=kind2===2?`Dùng tia số như hình để tính: ${t} ${cong?'+':'−'} ${b} = ?`:kind2===3?`Chú ếch của ${ten} đứng ở số ${t}, nhảy ${b} bước ${huong} trên tia số (như hình). Ếch dừng ở số nào?`:kind===0?`Ếch đang đứng ở số ${t} trên tia số. Ếch nhảy ${b} bước ${huong}, mỗi bước một vạch (như hình). Hỏi ếch dừng lại ở số nào?`:`Quan sát hình: ếch xuất phát từ số ${t}, nhảy ${b} bước ${huong}. Số ở ô ? là số nào?`;
  return {q,a:String(kq),n:kq,g:`Nhảy ${huong} là ${cong?'cộng thêm':'trừ bớt'}.\n${t} ${cong?'+':'−'} ${b} = ${kq}`,_sp:`@img:th1_nhay:0:10:${t}:${cong?b:-b}`,sim:{id:'th1_tiaso',v:{a:t,b,dau:cong?1:0}}}}});

 /* ---------- Bài 4, 13: So sánh hai tháp khối (>, <, =) ---------- */
 them(1,4,{id:'th1_thap',ten:'So sánh số: tháp khối, điền dấu >, <, =',muc:1,gen(){
  {let a=R(0,10),b=R(0,10);if(R(0,6)===0)b=a;const t=P(TEN);return {q:`${t} xếp hai tháp khối lập phương: tháp bên trái có ${a} khối, tháp bên phải có ${b} khối (như hình). Điền dấu >, <, = vào ô ?: ${a} ? ${b}`,a:dau(a,b),opts:['>','<','='],g:`${a} ${a>b?'nhiều hơn':a<b?'ít hơn':'bằng'} ${b} nên ${a} ${dau(a,b)} ${b}.`,_sp:`@img:th1_thap:${a}:${b}`,sim:{id:'th1_ssnhom',v:{a,b}}}}}});
 them(1,13,{id:'th1_thapcong',ten:'So sánh tổng với một số: tháp khối, điền dấu >, <, =',muc:2,gen(){
  const a1=R(1,7),a2=R(1,10-a1),s=a1+a2;let c=R(0,10);if(R(0,4)===0)c=s;return {q:`${P(TEN)} xếp hai tháp khối như hình. Quan sát rồi điền dấu >, <, = vào ô ?: ${a1} + ${a2} ? ${c}`,a:dau(s,c),opts:['>','<','='],g:`${a1} + ${a2} = ${s}\n${s} ${dau(s,c)} ${c} nên ${a1} + ${a2} ${dau(s,c)} ${c}.`,_sp:`@img:th1_thap:${a1}+${a2}:${c}`,sim:{id:'th1_ssnhom',v:{a:s,b:c}}}}});

 /* ---------- Bài 3: Nhiều hơn, ít hơn, bằng nhau (hai hàng vật xếp lệch) ---------- */
 const CAP=[['tho','carot','bạn thỏ','củ cà rốt'],['gau','bongda','chú gấu bông','quả bóng'],['chim','la','con chim','chiếc lá'],['tho','bong','bạn thỏ','quả bóng bay'],['buom','hoa','con bướm','bông hoa'],['ga','trung','chú gà con','quả trứng'],['vit','ca','con vịt','con cá'],['oto','thuyen','chiếc ô tô','chiếc thuyền']];
 them(1,3,{id:'th1_ghepdoi',ten:'Nhiều hơn, ít hơn, bằng nhau (ghép đôi trên hình)',muc:1,gen(){const c=P(CAP),t=P(TEN),a=R(2,8);let b=R(2,8);if(R(0,4)===0)b=a;const dao=R(0,1)===1;const [A,B,x,y]=dao?[c[3],c[2],b,a]:[c[2],c[3],a,b];const kq=x>y?'nhiều hơn':x<y?'ít hơn':'bằng';
  const q=R(0,1)?`${t} vẽ các ${c[2]} và các ${c[3]} như hình. Số ${A} nhiều hơn, ít hơn hay bằng số ${B}?`:`Quan sát tranh của ${t}. Nối mỗi ${c[2]} với một ${c[3]} rồi cho biết: số ${A} … số ${B} (nhiều hơn, ít hơn hay bằng)?`;
  return {q,a:kq,opts:['nhiều hơn','ít hơn','bằng'],g:`Nối mỗi ${c[2]} với một ${c[3]}.\n${x===y?'Nối vừa hết, không thừa.':'Còn thừa '+(x>y?A:B)+'.'}\nVậy số ${A} ${kq} số ${B}.`,_sp:`@img:th1_ghep:${c[0]}:${a}:${c[1]}:${b}`,sim:{id:'th1_ssnhom',v:{a,b}}}}});

 /* ---------- Bài 1, 2, 17: Đếm theo loại trong tranh ---------- */
 them(1,2,{id:'th1_demtranh',ten:'Đếm số lượng từng loại trong tranh (phạm vi 10)',muc:1,gen(){const ks=tron(VLSIM).slice(0,3),ns=ks.map(()=>R(1,9)),t=P(TEN),kind=R(0,2);if(ks.includes('chim')&&ks.includes('ga'))return null;const sp=`@img:th1_canh:${ks.map((k,i)=>k+'='+ns[i]).join(',')}:${R(1,999)}`;const ten=ks.map(k=>VAT[k]);
  if(kind<=1){const i=R(0,2);return {q:`Tranh của ${t} có ${ten[0]}, ${ten[1]} và ${ten[2]}. Có bao nhiêu ${ten[i]}?`,a:String(ns[i]),n:ns[i],g:`Đếm lần lượt từng ${ten[i]}: 1, 2, … , ${ns[i]}.\nCó ${ns[i]} ${ten[i]}.`,_sp:sp,sim:{id:'th1_dem',v:{n:ns[i],vat:VLSIM.indexOf(ks[i])+1}}}}
  const mx=Math.max(...ns);if(ns.filter(x=>x===mx).length>1)return null;const i=ns.indexOf(mx);return {q:`Trong tranh của ${t}, loại nào có nhiều nhất: ${ten[0]}, ${ten[1]} hay ${ten[2]}?`,a:ten[i],opts:ten.slice(),g:`Có ${ns[0]} ${ten[0]}, ${ns[1]} ${ten[1]}, ${ns[2]} ${ten[2]}.\nSố lớn nhất là ${mx} nên ${ten[i]} nhiều nhất.`,_sp:sp,sim:{id:'th1_dem',v:{n:mx,vat:VLSIM.indexOf(ks[i])+1}}}}});

 /* ---------- Bài 7, 9, 19: Đếm hình tròn, vuông, tam giác, chữ nhật ---------- */
 const TH=['hình tròn','hình vuông','hình tam giác','hình chữ nhật'],KH=['htron','hvuong','htg','hcn'],KS=['tron','vuong','tg','cn'];
 them(1,9,{id:'th1_demhinh',ten:'Đếm hình tròn, hình vuông, hình tam giác, hình chữ nhật',muc:1,gen(){const n=[R(0,5),R(1,5),R(1,5),R(0,5)].sort(()=>Math.random()-0.5),t=P(TEN),kind=R(0,3);if(n.reduce((s,x)=>s+x,0)<5)return null;
  const sp=`@img:th1_canh:${KH.map((k,i)=>k+'='+n[i]).join(',')}:${R(1,999)}`,sim={id:'th1_hinh',v:{tron:n[0],vuong:n[1],tg:n[2],cn:n[3]}},lam=P(['cắt các miếng bìa thành','vẽ','dán các tờ giấy màu thành','xếp các miếng nhựa thành','tô màu']);
  if(kind<=1){const i=R(0,3);return {q:`${t} ${lam} các hình như trên. Có bao nhiêu ${TH[i]}?`,a:String(n[i]),n:n[i],g:`Đếm các ${TH[i]} (không tính các hình khác dạng, dù cùng màu).\nCó ${n[i]} ${TH[i]}.`,_sp:sp,sim}}
  if(kind===2){const i=R(0,2),j=R(i+1,3);return {q:`${t} ${lam} các hình như trên. Có bao nhiêu ${TH[i]} và ${TH[j]}? (đếm cả hai loại)`,a:String(n[i]+n[j]),n:n[i]+n[j],g:`Có ${n[i]} ${TH[i]} và ${n[j]} ${TH[j]}.\nĐếm lần lượt cả hai loại: ${[...Array(n[i]+n[j])].map((_,k)=>k+1).join(', ')||'0'}.\nCó tất cả ${n[i]+n[j]} hình.`,_sp:sp,sim}}
  const mx=Math.max(...n);if(n.filter(x=>x===mx).length>1)return null;const i=n.indexOf(mx);return {q:`${t} ${lam} các hình như trên. Loại hình nào có nhiều nhất?`,a:TH[i],opts:TH.slice(),g:`Có ${n.map((x,k)=>x+' '+TH[k]).join(', ')}.\n${TH[i][0].toUpperCase()+TH[i].slice(1)} nhiều nhất (${mx}).`,_sp:sp,sim}}});

 /* ---------- Bài 5: Mấy và mấy – vật trong hộp (ẩn) và ngoài hộp ---------- */
 them(1,5,{id:'th1_tronghop',ten:'Mấy và mấy: số vật trong hộp, ngoài hộp',muc:2,gen(){const k=P(['bong','keo','tao','cam','trung','oto']),v=VAT[k],n=R(3,10),a=R(1,n-1),t=P(TEN),kind=R(0,1);
  if(kind===0)return {q:`${t} có ${n} ${v}. ${t} cất một số ${v} vào hộp, ngoài hộp có ${a} ${v} như hình. Hỏi trong hộp có mấy ${v}?`,a:String(n-a),n:n-a,g:`Ngoài hộp có ${a} ${v}, tất cả có ${n} ${v}.\nĐếm tiếp từ ${a} đến ${n}: ${[...Array(n-a)].map((_,k)=>a+k+1).join(', ')} (${n-a} số).\n${n} gồm ${a} và ${n-a}. Trong hộp có ${n-a} ${v}.`,_sp:`@img:th1_hop:${k}:${a}:${n}`,sim:{id:'th1_tachgop',v:{tong:n,a}}};
  return {q:`Quan sát hình: ${t} có tất cả ${n} ${v}, một phần ở trong hộp. ${n} gồm ${a} và mấy?`,a:String(n-a),n:n-a,g:`Ngoài hộp có ${a} ${v}.\n${n} gồm ${a} và ${n-a}.`,_sp:`@img:th1_hop:${k}:${a}:${n}`,sim:{id:'th1_tachgop',v:{tong:n,a}}}}});

 /* ---------- Bài 15: Vị trí trên kệ (trên, dưới, bên trái, bên phải) ---------- */
 const DV={sach:'quyển sách',gau:'con gấu bông',coc:'cái cốc',bongda:'quả bóng',oto:'chiếc ô tô đồ chơi',hoa:'bông hoa',tao:'quả táo',thuyen:'chiếc thuyền đồ chơi',keo:'cái kẹo',but:'cái bút chì',trung:'quả trứng'};
 them(1,15,{id:'th1_ke',ten:'Vị trí: trên – dưới, bên trái – bên phải (đồ vật trên kệ)',muc:1,gen(){const ds=tron(Object.keys(DV)),o=[];for(let i=0;i<9;i++)o.push(i<7?ds[i]:'-');const O=tron(o),t=P(TEN),sp=`@img:th1_ke:${O.join(',')}`;const nm=k=>DV[k];
  const ok=[];for(let i=0;i<9;i++){if(O[i]==='-')continue;const r=Math.floor(i/3),c=i%3;if(c<2&&O[i+1]!=='-')ok.push([i,i+1,'ngay bên phải',3]);if(c>0&&O[i-1]!=='-')ok.push([i,i-1,'ngay bên trái',2]);if(r>0&&O[i-3]!=='-')ok.push([i,i-3,'ở ngăn ngay phía trên',0]);if(r<2&&O[i+3]!=='-')ok.push([i,i+3,'ở ngăn ngay phía dưới',1])}
  if(R(0,3)===0||!ok.length){const i=P(O.map((k,j)=>j).filter(j=>O[j]!=='-')),r=Math.floor(i/3),NG=['ngăn trên cùng','ngăn giữa','ngăn dưới cùng'];return {q:`Kệ đồ chơi của ${t} như hình. ${nm(O[i])[0].toUpperCase()+nm(O[i]).slice(1)} được đặt ở ngăn nào của kệ?`,a:NG[r],opts:NG.slice(),g:`Kệ có ba ngăn: ngăn trên cùng, ngăn giữa, ngăn dưới cùng.\n${nm(O[i])[0].toUpperCase()+nm(O[i]).slice(1)} ở ${NG[r]}.`,_sp:sp}}
  const [i,j,rel,vt]=P(ok),dung=nm(O[j]),sai=tron(O.filter((k,x)=>k!=='-'&&x!==i&&x!==j)).slice(0,3).map(nm);
  return {q:`Kệ đồ chơi của ${t} như hình. Đồ vật nào ${rel} ${nm(O[i])}?`,a:dung,opts:[dung,...sai],g:`Tìm ${nm(O[i])} trên kệ rồi nhìn ${rel.replace('ở ngăn ','')} của nó.\nĐó là ${dung}.`,_sp:sp,sim:{id:'th1_vitri',v:{vt}}}}});

 /* ---------- Bài 21: Số có hai chữ số – bó chục và que lẻ ---------- */
 them(1,21,{id:'th1_bochuc',ten:'Số có hai chữ số: bó chục và que lẻ (quan sát hình)',muc:1,gen(){const c=R(1,9),d=R(0,9),n=10*c+d,kind=P([0,0,1,1,2,3]);let t=P(TEN);const sp=`@img:th1_que:${n}:bang`,sim={id:'th1_chucdv',v:{chuc:c,dv:d}};const lm=P(['xếp','bày','bó','đếm']);
  if(kind===0){if(d===9)return null;const k=R(1,9-d);return {q:`${t} có các bó que tính (mỗi bó 10 que) và các que lẻ như hình. ${t} ${P(['được bạn cho thêm','lấy thêm','nhặt thêm'])} ${k} que lẻ. Hỏi lúc này ${t} có bao nhiêu que tính?`,a:String(n+k),n:n+k,g:`Hình có ${c} bó (${c} chục) và ${d} que lẻ.\nThêm ${k} que lẻ: số bó không đổi, que lẻ có ${d} + ${k} = ${d+k} que.\n${c} chục và ${d+k} đơn vị là ${n+k}. Có ${n+k} que tính.`,_sp:sp,sim}}
  if(kind===1){if(d===0)return null;const k=R(1,d);return {q:`${t} có các bó que tính (mỗi bó 10 que) và các que lẻ như hình. ${t} ${P(['cho bạn','cất đi','đưa cho em'])} ${k} que lẻ. Hỏi ${t} còn mấy chục que và mấy que lẻ?`,a:`${c} chục và ${d-k} que lẻ`,opts:[`${c} chục và ${d-k} que lẻ`,`${c-1} chục và ${d-k} que lẻ`,`${c} chục và ${d} que lẻ`,`${c} chục và ${d-k+1} que lẻ`].filter((x,i,A)=>A.indexOf(x)===i&&!/-|^0 chục/.test(x)),g:`Có ${c} chục và ${d} que lẻ.\nCho bạn ${k} que lẻ thì số bó không đổi, còn ${d} − ${k} = ${d-k} que lẻ.`,_sp:sp,sim}}
  if(kind===2)return {q:`${t} ${lm} que tính như hình (mỗi bó có 10 que tính). Hình biểu diễn số nào? Số đó gồm mấy chục và mấy đơn vị?`,a:`${n} (${c} chục ${d} đơn vị)`,opts:[`${n} (${c} chục ${d} đơn vị)`,...[10*d+c,n+10,n-1].filter(x=>x!==n&&x>=10&&x<=99).map(x=>`${x} (${Math.floor(x/10)} chục ${x%10} đơn vị)`)].filter((x,i,A)=>A.indexOf(x)===i),g:`Có ${c} bó (${c} chục) và ${d} que lẻ (${d} đơn vị).\nViết số: ${n}.`,_sp:sp,sim};
  return {q:`${t} ${lm} que tính như hình (mỗi bó có 10 que tính). Số que tính trong hình đọc là gì?`,a:docSo(n),opts:[docSo(n),...[10*d+c,n+1,n+10,n-10].filter(x=>x!==n&&x>=10&&x<=99).map(docSo)].filter((x,i,A)=>A.indexOf(x)===i),g:`Có ${c} chục và ${d} đơn vị, viết là ${n}.\nĐọc là: ${docSo(n)}.`,_sp:sp,sim}}});

 /* ---------- Bài 22: So sánh số có hai chữ số bằng que tính ---------- */
 them(1,22,{id:'th1_ssque',ten:'So sánh số có hai chữ số (quan sát bó que tính)',muc:1,gen(){let a=R(11,99),b=R(11,99);if(R(0,2)===0){b=10*Math.floor(a/10)+R(0,9)}if(R(0,9)===0)b=a;const kind=R(0,1),t=P(TEN);
  if(kind===0)return {q:`Quan sát hai nhóm que tính (mỗi bó 10 que): nhóm A là số ${a}, nhóm B là số ${b}. Điền dấu >, <, = vào ô ?: ${a} ? ${b}`,a:dau(a,b),opts:['>','<','='],g:Math.floor(a/10)!==Math.floor(b/10)?`So sánh số chục: ${Math.floor(a/10)} chục ${dau(Math.floor(a/10),Math.floor(b/10))} ${Math.floor(b/10)} chục.\nVậy ${a} ${dau(a,b)} ${b}.`:`Số chục bằng nhau (${Math.floor(a/10)} chục).\nSo sánh đơn vị: ${a%10} ${dau(a%10,b%10)} ${b%10}.\nVậy ${a} ${dau(a,b)} ${b}.`,_sp:`@img:th1_que:${a}:ss:${b}:so`,sim:{id:'th1_ss2cs',v:{a,b}}};
  if(a===b)return null;const t2=P(TEN.filter(x=>x!==t)),it=R(0,1),dung=it?(a<b?'A':'B'):(a>b?'A':'B');return {q:`${t} xếp nhóm A, ${t2} xếp nhóm B bằng que tính như hình (mỗi bó 10 que). Nhóm nào có ${it?'ít':'nhiều'} que tính hơn?`,a:'Nhóm '+dung,opts:['Nhóm A','Nhóm B'],g:`Nhóm A có ${a} que, nhóm B có ${b} que.\n${a} ${dau(a,b)} ${b} nên nhóm ${dung} có ${it?'ít':'nhiều'} que tính hơn.`,_sp:`@img:th1_que:${a}:ss:${b}`,sim:{id:'th1_ss2cs',v:{a,b}}}}});

 /* ---------- Bài 23: Mảnh ghép từ bảng các số từ 1 đến 100 ---------- */
 them(1,23,{id:'th1_manh100',ten:'Bảng các số từ 1 đến 100: mảnh ghép hình chữ thập',muc:2,gen(){let n=R(12,89);while(n%10===0||n%10===1)n=R(12,89);const o=P(['t','d','l','r','c']),T={t:['ngay trên ô giữa',n-10],d:['ngay dưới ô giữa',n+10],l:['bên trái ô giữa',n-1],r:['bên phải ô giữa',n+1]},t=P(TEN);
  if(o==='c')return {q:`${t} cắt một mảnh ghép hình chữ thập từ bảng các số từ 1 đến 100 (như hình). Ô bên trái ô giữa là số ${n-1}. Số ở ô giữa (ô ?) là số nào?`,a:String(n),n,g:`Trong bảng, số bên phải hơn số bên trái 1 đơn vị.\n${n-1} + 1 = ${n}`,_sp:`@img:th1_manh:${n}:c`,sim:{id:'th1_bang100',v:{so:n}}};
  const [ch,x]=T[o];return {q:`Mảnh ghép hình chữ thập của ${t} cắt từ bảng các số từ 1 đến 100 có ô giữa là số ${n}. Số ở ô ${ch} (ô ?) là số nào?`,a:String(x),n:x,g:o==='t'?`Ô ngay trên kém ô giữa 10 đơn vị: ${n} − 10 = ${x}`:o==='d'?`Ô ngay dưới hơn ô giữa 10 đơn vị: ${n} + 10 = ${x}`:o==='l'?`Ô bên trái là số liền trước: ${x}`:`Ô bên phải là số liền sau: ${x}`,_sp:`@img:th1_manh:${n}:${o}`,sim:{id:'th1_bang100',v:{so:n}}}}});

 /* ---------- Bài 26–27: Đo độ dài bằng thước (có thể không đặt ở vạch 0) ---------- */
 const DO={but:'chiếc bút chì',bang:'băng giấy',que:'sợi dây',la:'chiếc lá'};
 them(1,26,{id:'th1_dothuoc',ten:'Đo độ dài bằng thước có vạch chia xăng-ti-mét',muc:2,gen(){const k=P(Object.keys(DO)),v=DO[k],d=R(0,2)?0:R(1,4),L=R(2,10-d),c=d+L,t=P(TEN),kind=R(0,2);const sp=`@img:th1_thuoc:${k}:${d}:${c}`,sim={id:'th1_thuoc',v:{dau:d,dai:L}};
  const gd=d===0?`Một đầu ${v} đặt ở vạch 0, đầu kia ở vạch ${c}.\n${v[0].toUpperCase()+v.slice(1)} dài ${L} cm.`:`Đầu ${v} ở vạch ${d}, cuối ở vạch ${c}.\n${c} − ${d} = ${L}\n${v[0].toUpperCase()+v.slice(1)} dài ${L} cm.`;
  if(kind===0)return {q:`${t} đặt ${v} lên thước như hình.${d?' (Chú ý: đầu '+v+' không đặt ở vạch 0.)':''} ${v[0].toUpperCase()+v.slice(1)} dài bao nhiêu xăng-ti-mét?`,a:L+' cm',n:L,fm:x=>x+' cm',g:gd,_sp:sp,sim};
  if(kind===1){let m=R(2,12);while(m===L)m=R(2,12);return {q:`${t} đo ${v} như hình. ${v[0].toUpperCase()+v.slice(1)} dài hơn hay ngắn hơn ${m} cm?`,a:L>m?'dài hơn':'ngắn hơn',opts:['dài hơn','ngắn hơn'],g:gd+`\n${L} ${dau(L,m)} ${m} nên ${v} ${L>m?'dài hơn':'ngắn hơn'} ${m} cm.`,_sp:sp,sim}}
  if(L<3)return null;const x=R(1,L-1);return {q:`${t} đo ${v} như hình, rồi cắt bớt đi ${x} cm. Hỏi ${v} của ${t} lúc này dài mấy xăng-ti-mét?`,a:(L-x)+' cm',n:L-x,fm:y=>y+' cm',g:gd+`\n${L} − ${x} = ${L-x}\nĐáp số: ${L-x} cm.`,_sp:sp,sim}}});

 /* ---------- Bài 26, 28: Băng giấy trên lưới ô vuông 1 cm ---------- */
 const MB=['màu đỏ','màu xanh','màu vàng'];
 them(1,28,{id:'th1_bangoo',ten:'Độ dài băng giấy trên lưới ô vuông 1 cm',muc:2,gen(){const m=R(2,3),L=tron([2,3,4,5,6,7,8,9,10]).slice(0,m),t=P(TEN),kind=R(0,2),sp=`@img:th1_oo:${L.join(',')}`,lab=i=>`băng giấy ${String.fromCharCode(65+i)} (${MB[i]})`;
  if(kind===0){const i=R(0,m-1),o=(i+1)%m;return {q:`${t} đặt các băng giấy lên lưới ô vuông, mỗi ô vuông dài 1 cm (như hình). Biết ${lab(o)} dài ${L[o]} cm. Hỏi ${lab(i)} dài bao nhiêu xăng-ti-mét?`,a:L[i]+' cm',n:L[i],fm:x=>x+' cm',g:`Đếm số ô vuông ${lab(i)} phủ kín: ${L[i]} ô.\n${lab(i)[0].toUpperCase()+lab(i).slice(1)} dài ${L[i]} cm.`,_sp:sp,sim:{id:'th1_thuoc',v:{dau:0,dai:L[i]}}}}
  if(kind===1){const dn=R(0,1)===1,mx=dn?Math.max(...L):Math.min(...L),i=L.indexOf(mx),lam=P(['cắt','xếp','dán','đặt']);return {q:`${t} ${lam} ${m} băng giấy trên lưới ô vuông 1 cm như hình. Băng giấy nào ${dn?'dài nhất':'ngắn nhất'}?`,a:'Băng giấy '+String.fromCharCode(65+i),opts:L.map((x,j)=>'Băng giấy '+String.fromCharCode(65+j)),g:L.map((x,j)=>'Băng giấy '+String.fromCharCode(65+j)+': '+x+' cm').join('; ')+`.\nBăng giấy ${String.fromCharCode(65+i)} ${dn?'dài nhất':'ngắn nhất'}.`,_sp:sp,sim:{id:'th1_thuoc',v:{dau:0,dai:mx}}}}
  const [i,j]=L[0]>L[1]?[0,1]:[1,0],h=L[i]-L[j],nguoc=R(0,1);return {q:nguoc?`Quan sát các băng giấy của ${t} (mỗi ô vuông dài 1 cm). Băng giấy ${String.fromCharCode(65+j)} ngắn hơn băng giấy ${String.fromCharCode(65+i)} mấy xăng-ti-mét?`:`Quan sát các băng giấy của ${t} (mỗi ô vuông dài 1 cm). Băng giấy ${String.fromCharCode(65+i)} dài hơn băng giấy ${String.fromCharCode(65+j)} mấy xăng-ti-mét?`,a:h+' cm',n:h,fm:x=>x+' cm',g:`Băng giấy ${String.fromCharCode(65+i)} dài ${L[i]} cm, băng giấy ${String.fromCharCode(65+j)} dài ${L[j]} cm.\n${L[i]} − ${L[j]} = ${h}\nĐáp số: ${h} cm.`,_sp:sp,sim:{id:'th1_thuoc',v:{dau:0,dai:L[i]}}}}});

 /* ---------- Bài 29–32: Cộng, trừ không nhớ với que tính và bảng chục – đơn vị ---------- */
 const queGen=(cong,motCS)=>()=>{let a,b;if(cong){a=R(10,89);const a0=a%10,a1=Math.floor(a/10);if(motCS){b=R(1,9-a0||1);if(a0+b>9)return null}else{b=R(1,9-a1)*10+R(0,9-a0);if(b<10)return null}}else{a=R(11,99);const a0=a%10,a1=Math.floor(a/10);if(motCS){if(a0===0)return null;b=R(1,a0)}else{b=R(1,a1)*10+R(0,a0)}}
  const r=cong?a+b:a-b,op=cong?'+':'−',t=P(TEN),kind=R(0,1);const q=kind?`Quan sát que tính và bảng chục – đơn vị rồi tính: ${a} ${op} ${b} = ?`:`${t} dùng que tính để tính ${a} ${op} ${b} như hình. Kết quả bằng bao nhiêu?`;
  const a0=a%10,b0=b%10,a1=Math.floor(a/10),b1=Math.floor(b/10);
  return {q,a:String(r),n:r,g:(cong?`${a0} cộng ${b0} bằng ${a0+b0}, viết ${a0+b0}.\n${b1?a1+' cộng '+b1+' bằng '+(a1+b1)+', viết '+(a1+b1):'Hạ '+a1+', viết '+a1}.`:`${a0} trừ ${b0} bằng ${a0-b0}, viết ${a0-b0}.\n${b1?a1+' trừ '+b1+' bằng '+(a1-b1)+(a1-b1?', viết '+(a1-b1):' (không viết 0 ở hàng chục)'):'Hạ '+a1+', viết '+a1}.`)+`\n${a} ${op} ${b} = ${r}`,_sp:`@img:th1_que:${a}:${cong?'+':'-'}:${b}`,sim:{id:'th1_cong100',v:{a,b,dau:cong?1:0}}}};
 them(1,29,{id:'th1_que29',ten:'Cộng số có hai chữ số với số có một chữ số (que tính)',muc:1,gen:queGen(true,true)});
 them(1,30,{id:'th1_que30',ten:'Cộng số có hai chữ số với số có hai chữ số (que tính)',muc:1,gen:queGen(true,false)});
 them(1,31,{id:'th1_que31',ten:'Trừ số có hai chữ số cho số có một chữ số (que tính)',muc:1,gen:queGen(false,true)});
 them(1,32,{id:'th1_que32',ten:'Trừ số có hai chữ số cho số có hai chữ số (que tính)',muc:1,gen:queGen(false,false)});

 /* ---------- Bài 34: Đồng hồ nào chỉ … giờ? ---------- */
 const VIEC=[['thức dậy',[5,6,7]],['ăn sáng',[6,7]],['đi học',[6,7]],['ăn trưa',[11,12]],['ngủ trưa',[12,1]],['tan học',[4,5]],['đá bóng',[4,5]],['ăn tối',[6,7]],['xem phim hoạt hình',[7,8]],['đi ngủ',[8,9]]];
 them(1,34,{id:'th1_badongho',ten:'Xem giờ đúng: chọn đồng hồ chỉ đúng giờ',muc:1,gen(){const [vi,hs]=P(VIEC),h=P(hs),t=P(TEN),m=R(3,4);const L=[h];while(L.length<m){const x=R(1,12);if(!L.includes(x))L.push(x)}const O=tron(L),i=O.indexOf(h),nh='ABCD';
  return {q:`${P(['Hằng ngày','Hôm nay','Hôm qua'])}, ${t} ${vi} lúc ${h} giờ. Đồng hồ nào dưới đây chỉ ${h} giờ?`,a:'Đồng hồ '+nh[i],opts:O.map((x,j)=>'Đồng hồ '+nh[j]),g:`${h} giờ: kim dài chỉ số 12, kim ngắn chỉ số ${h}.\nĐó là đồng hồ ${nh[i]}.`,_sp:`@img:th1_dongho3:${O.join(',')}`,sim:{id:'th1_dongho',v:{gio:h,them:0}}}}});

 /* ---------- Bài 36–37: Đồng hồ – sau mấy giờ ---------- */
 const VIEC2=['đá bóng','đọc truyện','tưới cây','đi chơi công viên','làm bài tập','vẽ tranh','dọn nhà','đi thăm ông bà'];
 them(1,36,{id:'th1_giosau',ten:'Xem đồng hồ: bắt đầu lúc mấy giờ, xong lúc mấy giờ',muc:2,gen(){const h=R(1,10),k=R(1,Math.min(4,12-h)),t=P(TEN),vi=P(VIEC2),kind=R(0,1);
  const q=kind?`Đồng hồ trong hình chỉ giờ ${t} bắt đầu ${vi}. ${t} ${vi} trong ${k} giờ. Hỏi ${t} ${vi} xong lúc mấy giờ?`:`${t} bắt đầu ${vi} lúc đồng hồ chỉ như hình. Sau ${k} giờ nữa thì đồng hồ chỉ mấy giờ?`;
  return {q,a:(h+k)+' giờ',n:h+k,fm:x=>x+' giờ',g:`Kim ngắn chỉ số ${h}, kim dài chỉ số 12: đồng hồ chỉ ${h} giờ.\nĐếm thêm ${k} giờ: ${[...Array(k)].map((_,i)=>(h+i+1)+' giờ').join(', ')}.\nSau ${k} giờ là ${h+k} giờ.`,_sp:`@img:th1_dongho3:${h}`,sim:{id:"th1_dongho",v:{gio:h,them:k}}}}});

 /* ---------- Bài 35: Hôm qua, hôm nay, ngày mai (ba bông hoa) ---------- */
 them(1,35,{id:'th1_hoatuan',ten:'Các ngày trong tuần: hôm qua, hôm nay, ngày mai',muc:1,gen(){const d=R(0,6),t=P(TEN)+' '+P(['ghi tên các ngày lên ba bông hoa.','vẽ ba bông hoa, mỗi bông ghi tên một ngày.','dán ba bông hoa giấy ghi tên ba ngày liền nhau.']),kind=R(0,2),hq=(d+6)%7,nm=(d+1)%7,opts=tron(THU).filter(x=>x!==THU[kind===0?hq:kind===1?nm:d]).slice(0,3);
  if(kind===0)return {q:`${t} Hôm nay là ${THU[d]}. Hôm qua (ô ?) là thứ mấy?`,a:THU[hq],opts:[THU[hq],...opts],g:`Hôm qua là ngày liền trước hôm nay.\nNgày liền trước ${THU[d]} là ${THU[hq]}.`,_sp:`@img:th1_hoatuan:?:${d}:${nm}`,sim:{id:'th1_tuan',v:{thu:d,cach:-1}}};
  if(kind===1)return {q:`${t} Hôm nay là ${THU[d]}. Ngày mai (ô ?) là thứ mấy?`,a:THU[nm],opts:[THU[nm],...opts],g:`Ngày mai là ngày liền sau hôm nay.\nNgày liền sau ${THU[d]} là ${THU[nm]}.`,_sp:`@img:th1_hoatuan:${hq}:${d}:?`,sim:{id:'th1_tuan',v:{thu:d,cach:1}}};
  return {q:`${t} Trên ba bông hoa: hôm qua là ${THU[hq]}, ngày mai là ${THU[nm]}. Hôm nay (ô ?) là thứ mấy?`,a:THU[d],opts:[THU[d],...opts],g:`Hôm nay ở giữa hôm qua và ngày mai.\nSau ${THU[hq]} là ${THU[d]}.`,_sp:`@img:th1_hoatuan:${hq}:?:${nm}`,sim:{id:'th1_tuan',v:{thu:d,cach:0}}}}});

 /* ---------- Bài 36: Xem tờ lịch ngày ---------- */
 them(1,36,{id:'th1_tolich',ten:'Xem tờ lịch: thứ, ngày, tháng',muc:2,gen(){const m=R(1,12),d=R(3,SONGAY[m-1]-1),w=R(0,6),t=P(TEN),kind=R(0,2),noi=P(['ở nhà '+t,'trên bàn học của '+t,'ở lớp của '+t]);
  if(kind===0){const k=R(1,6),w2=(w+k)%7,o=tron(THU).filter(x=>x!==THU[w2]).slice(0,3);return {q:`Tờ lịch hôm nay ${noi} như hình. Hỏi ${k} ngày nữa là thứ mấy?`,a:THU[w2],opts:[THU[w2],...o],g:`Hôm nay là ${THU[w]}.\nĐếm tiếp ${k} ngày: ${[...Array(k)].map((_,i)=>THU[(w+i+1)%7]).join(', ')}.\n${k} ngày nữa là ${THU[w2]}.`,_sp:`@img:th1_tolich:${w}:${d}:${m}`,sim:{id:'th1_tuan',v:{thu:w,ngay:d,thang:m,cach:k}}}}
  if(kind===1&&R(0,1))return {q:`Tờ lịch hôm nay ${noi} như hình. Hôm qua là ngày bao nhiêu của tháng ${m}?`,a:'ngày '+(d-1),n:d-1,fm:x=>'ngày '+x,g:`Hôm nay là ngày ${d} tháng ${m}.\nHôm qua là ngày liền trước: ngày ${d-1} tháng ${m}.`,_sp:`@img:th1_tolich:${w}:${d}:${m}`,sim:{id:'th1_tuan',v:{thu:w,ngay:d,thang:m,cach:-1}}};
  if(kind===1)return {q:`Tờ lịch hôm nay ${noi} như hình. Ngày mai là ngày bao nhiêu của tháng ${m}?`,a:'ngày '+(d+1),n:d+1,fm:x=>'ngày '+x,g:`Hôm nay là ngày ${d} tháng ${m}.\nNgày mai là ngày ${d+1} tháng ${m}.`,_sp:`@img:th1_tolich:${w}:${d}:${m}`,sim:{id:'th1_tuan',v:{thu:w,ngay:d,thang:m,cach:1}}};
  const hq=(w+6)%7,o=tron(THU).filter(x=>x!==THU[w]).slice(0,3);return {q:`Hôm qua là ${THU[hq]}. Trên tờ lịch hôm nay của ${t}, ô ? là thứ mấy?`,a:THU[w],opts:[THU[w],...o],g:`Hôm nay là ngày liền sau hôm qua.\nSau ${THU[hq]} là ${THU[w]}.`,_sp:`@img:th1_tolich:?:${d}:${m}`,sim:{id:'th1_tuan',v:{thu:w,ngay:d,thang:m,cach:0}}}}});

 /* ---------- Bài 12: Bảng cộng, bảng trừ (dạng bảng SGK) ---------- */
 them(1,12,{id:'th1_bangct',ten:'Bảng cộng, bảng trừ trong phạm vi 10 (điền ô ?)',muc:1,gen(){const cong=R(0,1)===1,m=R(4,6),t=P(TEN);let r1=[],r2=[],r3=[];
  const da=new Set();for(let k=0;k<200&&r1.length<m;k++){let a,b;if(cong){a=R(1,9);b=R(1,10-a)}else{a=R(2,10);b=R(1,a)}if(da.has(a+','+b))continue;da.add(a+','+b);r1.push(a);r2.push(b)}if(r1.length<m)return null;
  r3=r1.map((a,i)=>cong?a+r2[i]:a-r2[i]);const j=R(0,m-1),kq=r3[j];const r3s=r3.map((x,i)=>i===j?'?':x);
  return {q:`${t} lập bảng ${cong?'cộng':'trừ'} như hình. Ô ? nằm ở cột có hai số ${r1[j]} và ${r2[j]}. Số thích hợp ở ô ? là số nào?`,a:String(kq),n:kq,g:`Ô ? là kết quả của ${r1[j]} ${cong?'+':'−'} ${r2[j]}.\n${r1[j]} ${cong?'+':'−'} ${r2[j]} = ${kq}`,_sp:`@img:th1_bang:${cong?'+':'-'}:${r1.join(',')}:${r2.join(',')}:${r3s.join(',')}`,sim:cong?{id:'th1_cong',v:{a:r1[j],b:r2[j]}}:{id:'th1_tru',v:{a:r1[j],b:r2[j]}}}}});

 /* =================== GẮN HÌNH (HG) VÀ MÔ PHỎNG (SG) CHO BỘ SINH CŨ CỦA LỚP 1 =================== */
 if(typeof HG==='undefined'||typeof SG==='undefined')return;
 const gan=(id,f)=>{const cu=HG[id];HG[id]=it=>{let r='';try{r=cu?cu(it):''}catch(e){r=''}if(r)return r;try{return f(it)||''}catch(e){return ''}}};
 const ganSG=(id,f)=>{const cu=SG[id];SG[id]=it=>{try{const r=cu?cu(it):null;if(r)return r}catch(e){}try{return f(it)||null}catch(e){return null}}};
 const KV=['tao','cam','hoa','keo','ca','chim','oto','bong','vit','buom'];const kv=(a,b)=>KV[(a*7+b*3)%KV.length];
 const TRU='[–−-]';
 /* Cộng, trừ trong phạm vi 10 */
 gan('c10',it=>{const m=it.q.match(/^(\d+) \+ (\d+) = \?$/);return m&&+m[1]+ +m[2]<=10?`@img:th1_gop:${kv(+m[1],+m[2])}:${m[1]}:${m[2]}`:''});
 ganSG('c10',it=>{const m=it.q.match(/^(\d+) \+ (\d+) = \?$/);return m?{id:'th1_cong',v:{a:+m[1],b:+m[2]}}:null});
 gan('t10',it=>{const m=it.q.match(new RegExp('^(\\d+) '+TRU+' (\\d+) = \\?$'));return m&&+m[1]>=1&&+m[1]<=10?`@img:th1_bot:${kv(+m[1],+m[2])}:${m[1]}:${m[2]}:gach`:''});
 ganSG('t10',it=>{const m=it.q.match(new RegExp('^(\\d+) '+TRU+' (\\d+) = \\?$'));return m?{id:'th1_tru',v:{a:+m[1],b:+m[2]}}:null});
 gan('ss10',it=>{const m=it.q.match(/(\d+) \+ (\d+) … (\d+)$/);return m&&+m[1]+ +m[2]<=10&&+m[3]<=10?`@img:th1_thap:${m[1]}+${m[2]}:${m[3]}`:''});
 ganSG('ss10',it=>{const m=it.q.match(/(\d+) \+ (\d+) … (\d+)$/);return m?{id:'th1_ssnhom',v:{a:+m[1]+ +m[2],b:+m[3]}}:null});
 /* Cộng, trừ không nhớ trong phạm vi 100: hình que tính + bảng chục – đơn vị, mô phỏng đặt tính từng bước */
 const pt100=q=>{const m=String(q).match(new RegExp('(?:^|: )(\\d+) (\\+|'+TRU+') (\\d+)(?: = \\?)?$'));if(!m)return null;const a=+m[1],b=+m[3],cong=m[2]==='+';if(cong?((a%10)+(b%10)>9||a+b>99):(b>a||(b%10)>(a%10)))return null;return {a,b,cong}};
 for(const id of ['c100','t100','tb1_29_1','tb1_30_1','tb1_31_1','tb1_32_1']){gan(id,it=>{const p=pt100(it.q);return p?`@img:th1_que:${p.a}:${p.cong?'+':'-'}:${p.b}`:''});ganSG(id,it=>{const p=pt100(it.q);return p?{id:'th1_cong100',v:{a:p.a,b:p.b,dau:p.cong?1:0}}:null})}
 /* Bài toán có lời văn (gộp / bớt) – mô phỏng phép tính */
 const lv=it=>{const q=it.q;let m=q.match(/có (\d+) [^,]*, (?:mẹ cho thêm|[^,]* có) (\d+) /);if(m&&/tất cả|cả hai/.test(q)){const a=+m[1],b=+m[2];return a+b<=10?{id:'th1_cong',v:{a,b}}:((a%10)+(b%10)<=9&&a+b<=99?{id:'th1_cong100',v:{a,b,dau:1}}:null)}
  m=q.match(/có (\d+) [^,]*, (?:[^,]*cho bạn|đã bán) (\d+) /);if(m&&/còn lại/.test(q)){const a=+m[1],b=+m[2];return a<=10?{id:'th1_tru',v:{a,b}}:((b%10)<=(a%10)&&b<=a?{id:'th1_cong100',v:{a,b,dau:0}}:null)}return null};
 for(const id of ['lv1','tb1_29_3','tb1_30_3','tb1_31_3','tb1_32_3'])ganSG(id,lv);
 /* Đếm, so sánh số lượng, tách – gộp */
 ganSG('dem1',it=>{const n=+it.a;return n>=0&&n<=10?{id:'th1_dem',v:{n,vat:1}}:null});
 ganSG('sosanhsl1',it=>{const m=it.q.match(/Nhóm A có (\d+) .*nhóm B có (\d+)/);return m?{id:'th1_ssnhom',v:{a:+m[1],b:+m[2]}}:null});
 ganSG('tach1',it=>{let m=it.q.match(/^(\d+) gồm (\d+) và mấy/);if(m)return {id:'th1_tachgop',v:{tong:+m[1],a:+m[2]}};m=it.q.match(/^Gộp (\d+) và (\d+) được mấy/);if(m)return {id:'th1_tachgop',v:{tong:+m[1]+ +m[2],a:+m[1]}};return null});
 ganSG('h1tg',it=>{const m=String(it.imgId||'').match(/tachgop:([\d?]+):([\d?]+):([\d?]+)/);if(!m)return null;let [n,a,b]=[m[1],m[2],m[3]];const x=+it.a;if(n==='?')n=x;if(a==='?')a=x;if(b==='?')b=x;n=+n;a=+a;return n>=1&&n<=10?{id:'th1_tachgop',v:{tong:n,a}}:null});
 /* Hình phẳng, khối, vị trí */
 ganSG('hinhphang1',it=>{const i=TH.indexOf(String(it.a));if(i<0)return null;const v={tron:1,vuong:1,tg:1,cn:1};v[KS[i]]=4;return {id:'th1_hinh',v}});
 for(const id of ['khoi1','h1khoi'])ganSG(id,it=>({id:'th1_khoi',v:{loai:/lập phương/.test(it.q+' '+it.a)?0:1,goc:30}}));
 ganSG('vitri1',it=>{const a=String(it.a);const vt=/trên/.test(a)?0:/dưới/.test(a)?1:null;return vt==null?null:{id:'th1_vitri',v:{vt}}});
 /* Số có hai chữ số, so sánh, bảng 1–100 */
 gan('so2cs1',it=>{const m=it.q.match(/^Số (\d+) gồm mấy chục/);return m?`@img:th1_que:${m[1]}:bang`:''});
 ganSG('so2cs1',it=>{let m=it.q.match(/^Số (\d+) gồm mấy chục/);if(m){const n=+m[1];return {id:'th1_chucdv',v:{chuc:Math.floor(n/10),dv:n%10}}}m=it.q.match(/gồm (\d+) chục và (\d+) đơn vị/);return m?{id:'th1_chucdv',v:{chuc:+m[1],dv:+m[2]}}:null});
 for(const id of ['h1que','h1tuichuc'])ganSG(id,it=>{const n=+it.a;return n>=0&&n<=99?{id:'th1_chucdv',v:{chuc:Math.floor(n/10),dv:n%10}}:null});
 gan('ss2cs1',it=>{const m=it.q.match(/(\d+) \.\.\. (\d+)$/);return m?`@img:th1_que:${m[1]}:ss:${m[2]}:so`:''});
 ganSG('ss2cs1',it=>{const m=it.q.match(/(\d+) \.\.\. (\d+)$/);return m&&+m[1]>=10&&+m[2]>=10?{id:'th1_ss2cs',v:{a:+m[1],b:+m[2]}}:null});
 ganSG('h1tui',it=>{const m=String(it.imgId||'').match(/vatso:tui:(\d+),(\d+)/);return m&&+m[1]>=10&&+m[2]>=10?{id:'th1_ss2cs',v:{a:+m[1],b:+m[2]}}:null});
 for(const id of ['bang100_1','so1'])ganSG(id,it=>{const m=it.q.match(/(\d+)/);const n=m?+m[1]:0;return n>=1&&n<=100?{id:'th1_bang100',v:{so:n}}:null});
 /* Độ dài */
 ganSG('dodai1',it=>{let m=it.q.match(/Băng giấy A dài (\d+) cm/);if(m&&+m[1]<=15)return {id:'th1_thuoc',v:{dau:0,dai:+m[1]}};m=it.q.match(/Đoạn thẳng dài (\d+) cm/);return m&&+m[1]<=15?{id:'th1_thuoc',v:{dau:0,dai:+m[1]}}:null});
 ganSG('h1but',it=>{const m=String(it.imgId||'').match(/butchi:([\d,]+)/);if(!m)return null;const L=m[1].split(',').map(Number);const k=it.q.match(/Bút chì ([A-E]) dài bao nhiêu/);const i=k?k[1].charCodeAt(0)-65:0;const d=L[i];return d>=1&&d<=15?{id:'th1_thuoc',v:{dau:0,dai:d}}:null});
 /* Thời gian */
 ganSG('dongho1',it=>{const m=String(it.a).match(/^(\d+) giờ/);return m?{id:'th1_dongho',v:{gio:+m[1],them:0}}:null});
 const thuIdx=s=>{const i=['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'].indexOf(String(s).toLowerCase());return i};
 ganSG('ngaytuan1',it=>{let m=it.q.match(/^(Sau|Trước) (thứ \S+|Chủ nhật) là ngày nào/);if(m){const i=thuIdx(m[2]);return i<0?null:{id:'th1_tuan',v:{thu:i,cach:m[1]==='Sau'?1:-1}}}return /Một tuần có mấy ngày/.test(it.q)?{id:'th1_tuan',v:{thu:0,cach:7}}:null});
 gan('ngaytuan1',it=>/Một tuần có mấy ngày/.test(it.q)?'@img:b00_tuan:-:':'');
 ganSG('nc1c',it=>{const m=it.q.match(/Hôm nay là (thứ \S+|Chủ nhật)\. (Hai|Ba|Một) ngày nữa/);if(!m)return null;const i=thuIdx(m[1].replace(/\.$/,''));const k={Một:1,Hai:2,Ba:3}[m[2]];return i<0?null:{id:'th1_tuan',v:{thu:i,cach:k}}});
})();
;
/* sinh_th2.js — BỘ SINH CÂU HỎI TOÁN LỚP 2 CÓ HÌNH + MÔ PHỎNG (tự biên soạn theo dạng bài SGK KNTT)
   + luật HG/SG gắn hình tĩnh và nút ▶ Mô phỏng cho các bộ sinh lớp 2 có sẵn (không sửa mã bộ sinh cũ).
   Cần: dg_th2.js (bộ vẽ th2_*), sim_th2.js (mô phỏng th2_*). */
(function(){if(typeof TOAN==='undefined')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const TRON=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const so=x=>{const s=String(Math.round(x));return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
const TEN2=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo'];
const hai=()=>{const a=P(TEN2);let b=P(TEN2);while(b===a)b=P(TEN2);return [a,b]};
const them=(lop,bai,g,them_bai)=>{TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;g._lop=lop;TOAN[lop].push(g);if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};[bai].concat(them_bai||[]).forEach(b=>{const L=BAITOAN[lop]['Bài '+b]=BAITOAN[lop]['Bài '+b]||[];if(!L.includes(g.id))L.push(g.id)})}if(typeof HG!=='undefined')HG[g.id]=it=>it._sp||''};
/* phương án nhiễu số (không âm, khác nhau) */
const nhieu=(n,fm,k=3)=>{const s=new Set([n]);let t=0;while(s.size<k+1&&t<60){t++;const d=P([1,2,3,10,-1,-2,-3,-10,5,-5]);if(n+d>=0)s.add(n+d)}return [...s].map(fm)};

/* ===== 1) Bài 4 – Hơn, kém nhau bao nhiêu (tranh hai hàng) ===== */
const HANG=[{v1:'ga',v2:'vit',t1:'Gà',t2:'Vịt',n1:'gà',n2:'vịt',dv:'con',bc:'Trên sân có'},{v1:'chim',v2:'chim',t1:'Cành trên',t2:'Cành dưới',n1:'chim ở cành trên',n2:'chim ở cành dưới',dv:'con',bc:'Trên cây có'},
 {v1:'ngong',v2:'vit',t1:'Ngỗng',t2:'Vịt',n1:'ngỗng',n2:'vịt',dv:'con',bc:'Dưới ao có'},{v1:'thuyen',v2:'thuyen',t1:'Mai',t2:'Nam',n1:'thuyền của Mai',n2:'thuyền của Nam',dv:'cái',bc:'Hai bạn gấp được'},
 {v1:'hoa',v2:'hoa',t1:'Đã tô',t2:'Chưa tô',n1:'bông hoa đã tô màu',n2:'bông hoa chưa tô màu',dv:'bông',bc:'Trong tranh có'},{v1:'ca',v2:'ca',t1:'Bể 1',t2:'Bể 2',n1:'cá ở bể 1',n2:'cá ở bể 2',dv:'con',bc:'Hai bể có'},
 {v1:'cam',v2:'tao',t1:'Cam',t2:'Táo',n1:'quả cam',n2:'quả táo',dv:'quả',bc:'Trên bàn có'},{v1:'tho',v2:'tho',t1:'Chuồng A',t2:'Chuồng B',n1:'thỏ ở chuồng A',n2:'thỏ ở chuồng B',dv:'con',bc:'Hai chuồng có'}];
const SIMVAT={cam:0,tao:1,hoa:2,keo:3,bi:4,trung:5,but:6,sao:7,ga:8,vit:9,ngong:9,ca:10};
them(2,4,{id:'th2_hk_tranh',ten:'Hơn, kém nhau bao nhiêu? (tranh hai hàng đồ vật)',muc:1,gen(){const h=P(HANG);let a=R(2,12),b=R(2,12);while(a===b)b=R(2,12);
 const hon=a>b,hoi=R(0,1);const L=h.bc+' '+a+' '+h.n1+' và '+b+' '+h.n2+' (như hình). ';let q,x;
 if(hoi){q=L+'Số '+h.n1+(hon?' nhiều hơn ':' ít hơn ')+'số '+h.n2+' bao nhiêu '+h.dv+'?';x=Math.abs(a-b)}else{q=L+'Số '+h.n2+(hon?' ít hơn ':' nhiều hơn ')+'số '+h.n1+' bao nhiêu '+h.dv+'?';x=Math.abs(a-b)}
 const fm=z=>z+' '+h.dv;return {q,a:fm(x),n:x,fm,g:'Ghép đôi từng '+h.dv+' ở hai hàng, phần không có đôi là phần hơn.\n'+Math.max(a,b)+' − '+Math.min(a,b)+' = '+x+' ('+h.dv+')',_sp:'@img:th2_haihang:'+h.v1+':'+a+':'+h.v2+':'+b+':'+h.t1+':'+h.t2,sim:{id:'th2_sosanh',v:{a,b,vat:SIMVAT[h.v1]!=null?SIMVAT[h.v1]:0}}}}});

/* ===== 2) Bài 13 – Bài toán nhiều hơn, ít hơn (sơ đồ đoạn thẳng) ===== */
const NI=[{v:'quả táo',dv:'quả'},{v:'quyển vở',dv:'quyển'},{v:'viên bi',dv:'viên'},{v:'bông hoa',dv:'bông'},{v:'con tem',dv:'con tem'},{v:'cái thuyền giấy',dv:'cái'},{v:'nhãn vở',dv:'nhãn vở'},{v:'cây con',dv:'cây'}];
them(2,13,{id:'th2_nhieuit',ten:'Bài toán về nhiều hơn, ít hơn một số đơn vị (sơ đồ đoạn thẳng)',muc:2,gen(){const k=R(0,3);
 if(k===3){const nhe=R(0,1);let a,b,tt=0;do{a=R(15,60);b=R(2,9);tt++}while((nhe?(a%10<b):(a%10+b>9))&&tt<60);if(nhe?(a%10<b):(a%10+b>9))return null;const c=nhe?a-b:a+b;const V=P([['Bao gạo','Bao ngô'],['Thùng táo','Thùng lê'],['Con lợn','Con chó']]);
  const q=V[0]+' cân nặng '+a+' kg. '+V[1]+(nhe?' nhẹ hơn ':' nặng hơn ')+V[0].toLowerCase()+' '+b+' kg. Hỏi '+V[1].toLowerCase()+' cân nặng bao nhiêu ki-lô-gam?';
  return {q,a:c+' kg',n:c,fm:z=>z+' kg',g:V[1]+' cân nặng là:\n'+a+(nhe?' − ':' + ')+b+' = '+c+' (kg)\nĐáp số: '+c+' kg',_sp:'@img:th2_sdoan:'+V[0]+':'+V[1]+':'+a+':'+c+':'+a+' kg:?:'+(nhe?'nhẹ hơn ':'nặng hơn ')+b+' kg',sim:{id:'th2_sosanh',v:{a,b:c,vat:0}}}}
 const [x,y]=hai(),o=P(NI),nhieu=k!==1;const xau=(a,b)=>{if(!nhieu&&b>=a)return 1;const c=nhieu?a+b:a-b;if(c>100)return 1;return Math.max(a,c)>20&&(nhieu?(a%10+b%10>9):(a%10<b%10))?1:0};let a,b,tt=0;do{a=R(12,80);b=R(2,19);tt++}while(xau(a,b)&&tt<60);if(xau(a,b))return null;const c=nhieu?a+b:a-b;
 const q=x+' có '+a+' '+o.v+'. '+y+' có '+(nhieu?'nhiều hơn ':'ít hơn ')+x+' '+b+' '+o.v+'. Hỏi '+y+' có bao nhiêu '+o.v+'?';
 const fm=z=>z+' '+o.v;return {q,a:fm(c),n:c,fm,g:'Số '+o.v+' của '+y+' là:\n'+a+(nhieu?' + ':' − ')+b+' = '+c+' ('+o.dv+')\nĐáp số: '+c+' '+o.v,_sp:'@img:th2_sdoan:'+x+':'+y+':'+a+':'+c+':'+a+' '+o.dv+':?:'+(nhieu?'nhiều hơn ':'ít hơn ')+b+' '+o.dv,sim:{id:'th2_sosanh',v:{a,b:c,vat:0}}}}});

/* ===== 3) Bài 7, 11 – Cộng, trừ qua 10 (khung chấm tròn) ===== */
them(2,7,{id:'th2_qua10',ten:'Phép cộng, phép trừ qua 10 trong phạm vi 20 (khung chấm tròn)',muc:1,gen(){const tru=R(0,1),k=Math.min(3,R(0,4));const VQ=[['viên bi','viên'],['quả táo','quả'],['bông hoa','bông'],['cái kẹo','cái'],['con tem','con tem'],['quả cam','quả'],['cái bút chì','cái'],['quyển vở','quyển'],['ngôi sao','ngôi sao'],['cái nhãn vở','cái']],vq=P(VQ),[xq,yq]=hai();
 if(!tru){const a=R(2,9),b=R(Math.max(2,11-a),9),can=10-a,s=a+b,sp='@img:th2_khung10:cong:'+a+':'+b,sim={id:'th2_qua10',v:{a,b,tru:0}};const g='Tách '+b+' = '+can+' + '+(b-can)+'\n'+a+' + '+can+' = 10\n10 + '+(b-can)+' = '+s+'\nVậy '+a+' + '+b+' = '+s;
  if(k===0)return {q:'Quan sát hình rồi tính: '+a+' + '+b+' = ?',a:s,n:s,g,_sp:sp,sim};
  if(k===3)return {q:xq+' có '+a+' '+vq[0]+', '+yq+' cho '+xq+' thêm '+b+' '+vq[0]+' (mỗi chấm tròn trong hình là một '+vq[0]+'). Hỏi '+xq+' có tất cả bao nhiêu '+vq[0]+'?',a:s+' '+vq[1],n:s,fm:z=>z+' '+vq[1],g:'Số '+vq[0]+' '+xq+' có tất cả là:\n'+a+' + '+b+' = '+s+' ('+vq[1]+')\n('+a+' + '+can+' = 10, 10 + '+(b-can)+' = '+s+')\nĐáp số: '+s+' '+vq[1],_sp:sp,sim};
  if(k===1)return {q:'Để tính '+a+' + '+b+', ta chuyển bớt chấm tròn sang khung bên trái cho đủ 10. Số thích hợp: '+a+' + '+b+' = 10 + ?',a:b-can,n:b-can,g,_sp:sp,sim};
  const dung=can+' và '+(b-can);const op=new Set([dung]);[[can+1,b-can-1],[can-1,b-can+1],[b-can,can],[1,b-1]].forEach(z=>{if(z[0]>=0&&z[1]>=0)op.add(z[0]+' và '+z[1])});
  return {q:'Tính '+a+' + '+b+' bằng cách tách số '+b+' để làm tròn 10. Ta tách '+b+' thành:',a:dung,opts:[...op],g,_sp:sp,sim}}
 const a=R(11,18),b=R(a-9,9),d=a-10,h=a-b,sp='@img:th2_khung10:tru:'+a+':'+b,sim={id:'th2_qua10',v:{a,b,tru:1}};const g='Tách '+a+' = 10 + '+d+'\n10 − '+b+' = '+(10-b)+'\n'+(10-b)+' + '+d+' = '+h+'\nVậy '+a+' − '+b+' = '+h;
 if(k===0)return {q:'Quan sát hình rồi tính: '+a+' − '+b+' = ?',a:h,n:h,g,_sp:sp,sim};
 if(k===3)return {q:xq+' có '+a+' '+vq[0]+', '+xq+' cho '+yq+' '+b+' '+vq[0]+' (mỗi chấm tròn trong hình là một '+vq[0]+'). Hỏi '+xq+' còn lại bao nhiêu '+vq[0]+'?',a:h+' '+vq[1],n:h,fm:z=>z+' '+vq[1],g:'Số '+vq[0]+' '+xq+' còn lại là:\n'+a+' − '+b+' = '+h+' ('+vq[1]+')\n(10 − '+b+' = '+(10-b)+', '+(10-b)+' + '+d+' = '+h+')\nĐáp số: '+h+' '+vq[1],_sp:sp,sim};
 if(k===1)return {q:'Tính '+a+' − '+b+' bằng cách tách '+a+' = 10 + '+d+'. Số thích hợp: '+a+' − '+b+' = '+(10-b)+' + ?',a:d,n:d,g,_sp:sp,sim};
 return {q:'Tính '+a+' − '+b+' bằng cách tách '+a+' = 10 + '+d+'. Số thích hợp: 10 − '+b+' = ?',a:10-b,n:10-b,g,_sp:sp,sim}}},[11]);

/* ===== 4) Bài 16 – Lít: đổ các ca vào bình ===== */
them(2,16,{id:'th2_ca_lit',ten:'Lít – đổ nước từ các ca vào bình (hình ca, bình)',muc:1,gen(){const n=R(2,3);let ds,s,tt=0;do{ds=[];for(let i=0;i<n;i++)ds.push(R(1,10));s=ds.reduce((x,y)=>x+y,0);tt++}while(s>20&&tt<40);if(s>20)return null;const V=P(['bình','thùng','xô','chậu']),N=P(['nước','nước mắm','dầu ăn','sữa']);
 const q='Rót hết '+N+' từ '+ds.map(x=>'ca '+x+' l').join(', ').replace(/, ([^,]*)$/,' và $1')+' vào một cái '+V+' thì vừa đầy '+V+' (như hình). Hỏi cái '+V+' đó chứa được bao nhiêu lít '+N+'?';
 return {q,a:s+' l',n:s,fm:z=>z+' l',g:'Cái '+V+' chứa được:\n'+ds.join(' l + ')+' l = '+s+' l\nĐáp số: '+s+' l',_sp:'@img:th2_ca:tong:'+ds.join(',')+':?',sim:{id:'th2_rot',v:{a:s,b:0}}}}});

/* ===== 5) Bài 16, 35 – Rót nước ra cốc, so sánh hai bình ===== */
them(2,16,{id:'th2_coc',ten:'Lít – rót nước ra cốc, so sánh lượng nước hai bình',muc:2,gen(){let a=R(2,10),b=R(2,10);while(a===b)b=R(2,10);const [x]=hai(),k=R(0,2);
 const L=x+' rót hết nước ở bình A được '+a+' cốc, rót hết nước ở bình B được '+b+' cốc (các cốc như nhau, như hình). ';const sp='@img:th2_ca:coc:A='+a+',B='+b,sim={id:'th2_rot',v:{a,b}};
 if(k===0){const s=a+b;return {q:L+'Cả hai bình có bao nhiêu cốc nước?',a:s+' cốc',n:s,fm:z=>z+' cốc',g:a+' + '+b+' = '+s+' (cốc)',_sp:sp,sim}}
 const d=Math.abs(a-b),nh=a>b?'A':'B',it=a>b?'B':'A';if(k===1){const op=['Bình A','Bình B'];return {q:L+'Bình nào chứa nhiều nước hơn?',a:'Bình '+nh,opts:op,g:'Bình '+nh+' rót được nhiều cốc hơn nên chứa nhiều nước hơn.',_sp:sp,sim}}
 return {q:L+'Bình '+it+' chứa ít hơn bình '+nh+' bao nhiêu cốc nước?',a:d+' cốc',n:d,fm:z=>z+' cốc',g:Math.max(a,b)+' − '+Math.min(a,b)+' = '+d+' (cốc)',_sp:sp,sim}}},[35]);

/* ===== 6) Bài 15, 35 – Cân đĩa thăng bằng ===== */
const VCAN=['quả bí','túi đường','quả dưa hấu','con ngỗng','bao gạo','túi cam','con gà','quả mít'];
const QC=x=>{const r=[];while(x>=5){r.push(5);x-=5}while(x>=2){r.push(2);x-=2}if(x)r.push(1);return r};
them(2,15,{id:'th2_can_dia',ten:'Ki-lô-gam – cân đĩa thăng bằng (quả cân 1 kg, 2 kg, 5 kg)',muc:2,gen(){let v=P(VCAN);const k=R(0,1),[xc]=hai();
 if(k===0){let ph=[];const n=R(2,3);for(let i=0;i<n;i++)ph.push(P([1,2,5]));ph.sort((x,y)=>y-x);const m=ph.reduce((x,y)=>x+y,0);if(m>6&&/gà|ngỗng|túi/.test(v))v=P(['quả bí','quả dưa hấu','bao gạo','quả mít']);
  const q=xc+' đặt '+v+' lên đĩa bên trái, đĩa bên phải đặt các quả cân '+ph.map(x=>x+' kg').join(', ').replace(/, ([^,]*)$/,' và $1')+' thì cân thăng bằng (như hình). Hỏi '+v+' cân nặng bao nhiêu ki-lô-gam?';
  return {q,a:m+' kg',n:m,fm:z=>z+' kg',g:v[0].toUpperCase()+v.slice(1)+' cân nặng:\n'+ph.join(' kg + ')+' kg = '+m+' kg',_sp:'@img:can:dia:'+v+':'+ph.map(x=>'qc '+x+'kg').join('+')+':bang',sim:{id:'th2_can',v:{vat:m,q1:ph.filter(x=>x===1).length,q2:ph.filter(x=>x===2).length,q5:ph.filter(x=>x===5).length}}}}
 const t=P([1,2]),ph=P([[5,2],[5,5],[5,1],[2,2],[5,2,1],[5,5,2]]),tong=ph.reduce((x,y)=>x+y,0),m=tong-t;if(m>6&&/gà|ngỗng|túi/.test(v))v=P(['quả bí','quả dưa hấu','bao gạo','quả mít']);
 const q=xc+' đặt '+v+' và quả cân '+t+' kg lên đĩa bên trái, đĩa bên phải có các quả cân '+ph.map(x=>x+' kg').join(', ').replace(/, ([^,]*)$/,' và $1')+'. Cân thăng bằng (như hình). Hỏi '+v+' cân nặng bao nhiêu ki-lô-gam?';
 return {q,a:m+' kg',n:m,fm:z=>z+' kg',g:'Đĩa bên phải nặng: '+ph.join(' + ')+' = '+tong+' (kg)\n'+v[0].toUpperCase()+v.slice(1)+' cân nặng: '+tong+' − '+t+' = '+m+' (kg)',_sp:'@img:can:dia:'+v+'+qc '+t+'kg:'+ph.map(x=>'qc '+x+'kg').join('+')+':bang',sim:(()=>{const qm=QC(m);return {id:'th2_can',v:{vat:m,q1:qm.filter(x=>x===1).length,q2:qm.filter(x=>x===2).length,q5:qm.filter(x=>x===5).length}}})()}}},[35]);

/* ===== 7) Bài 17 – Đọc cân đồng hồ ===== */
const VDH=['túi cam','quả bưởi','túi gạo','quả dưa','túi khoai','hộp sữa','con gà','giỏ trứng'];
them(2,17,{id:'th2_can_dongho',ten:'Ki-lô-gam – đọc số chỉ trên cân đồng hồ',muc:1,gen(){const v=P(VDH),[x]=hai(),mx=P([5,10,10,20]),m=mx===20?R(2,10)*2-R(0,1):R(1,mx-1),k=R(0,1);const sp='@img:can:dongho:'+m+':'+mx+':kg';
 if(k===0)return {q:x+' đặt '+v+' lên cân đồng hồ (cân được nhiều nhất '+mx+' kg), kim chỉ như hình. Hỏi '+v+' cân nặng bao nhiêu ki-lô-gam?',a:m+' kg',n:m,fm:z=>z+' kg',g:'Kim cân chỉ vạch số '+m+' nên '+v+' cân nặng '+m+' kg.',_sp:sp,sim:{id:'th2_can',v:{vat:m,q1:0,q2:0,q5:0}}};
 const t=R(1,5);return {q:x+' đặt '+v+' lên cân đồng hồ, kim chỉ như hình. Nếu thêm vào '+v+' '+t+' kg nữa thì cân nặng bao nhiêu ki-lô-gam?',a:(m+t)+' kg',n:m+t,fm:z=>z+' kg',g:'Kim chỉ '+m+' kg.\n'+m+' + '+t+' = '+(m+t)+' (kg)',_sp:sp,sim:{id:'th2_can',v:{vat:m+t,q1:0,q2:0,q5:0}}}}});

/* ===== 8) Bài 29 – Giờ buổi chiều, buổi tối (cách gọi 24 giờ) ===== */
const HD=[['thả diều','chiều'],['tập vẽ','chiều'],['luyện chữ','chiều'],['đi chợ cùng mẹ','chiều'],['xem ti vi','tối'],['chơi cờ','tối'],['nghe bà kể chuyện','tối'],['tan học','chiều'],['chơi đá bóng','chiều'],['tưới cây','chiều'],['đi bơi','chiều'],['ăn tối','tối'],['xem phim hoạt hình','tối'],['đọc truyện','tối'],['học bài','tối']];
them(2,29,{id:'th2_dongho_chieu',ten:'Ngày – giờ: đọc giờ buổi chiều, buổi tối (13 giờ – 21 giờ)',muc:2,gen(){const [x]=hai(),hd=P(HD),h=hd[1]==='chiều'?R(1,6):R(7,9),p=P([0,15,30]),H=h+12,k=R(0,1);
 const doc=(g,m)=>g+' giờ'+(m?' '+m+' phút':'');const sp='@img:n02_dongho:'+h+':'+p,sim={id:'th2_dongho',v:{gio:H,phut:p}};
 if(k===0)return {q:x+' '+hd[0]+' vào buổi '+hd[1]+', lúc đồng hồ chỉ như hình. Hỏi lúc đó là mấy giờ (theo cách gọi 24 giờ)?',a:doc(H,p),opts:[doc(H,p),doc(h,p),doc(H+1,p),doc(H,p===30?0:30)],g:'Đồng hồ chỉ '+doc(h,p)+' '+hd[1]+'.\n'+h+' giờ '+hd[1]+' còn gọi là '+H+' giờ (vì '+h+' + 12 = '+H+').\nVậy lúc đó là '+doc(H,p)+'.',_sp:sp,sim};
 const t=R(1,2),E=H+t;return {q:x+' bắt đầu '+hd[0]+' vào buổi '+hd[1]+', lúc đồng hồ chỉ như hình, và làm trong '+t+' giờ. Hỏi '+x+' '+hd[0]+' xong lúc mấy giờ (theo cách gọi 24 giờ)?',a:doc(E,p),opts:[doc(E,p),doc(E-12,p),doc(H,p),doc(E+1,p)],g:'Đồng hồ chỉ '+doc(h,p)+' '+hd[1]+', tức là '+doc(H,p)+'.\nThêm '+t+' giờ: '+H+' + '+t+' = '+E+'.\n'+x+' xong lúc '+doc(E,p)+'.',_sp:sp,sim}}},[31,32]);

/* ===== 9) Bài 30, 31 – Xem lịch ===== */
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
them(2,30,{id:'th2_lich_thu',ten:'Ngày – tháng: xem tờ lịch, ngày nào là thứ mấy',muc:2,gen(){const t=R(1,12),y=P([2025,2026,2027]),N=new Date(Date.UTC(y,t,0)).getUTCDate(),w1=new Date(Date.UTC(y,t-1,1)).getUTCDay(),d1=w1===0?8:w1+1,k=R(0,2);
 const sim={id:'th2_lich',v:{thang:t,nam:y,ngay:1}};
 if(k===0){const d=R(1,N),w=new Date(Date.UTC(y,t-1,d)).getUTCDay();sim.v.ngay=1;return {q:'Xem tờ lịch tháng '+t+' năm '+y+' (như hình). Ngày '+d+' tháng '+t+' là thứ mấy?',a:THU[w],opts:TRON(THU).slice(0,3).concat([THU[w]]),g:'Ngày '+d+' nằm ở cột '+THU[w]+' nên ngày '+d+' tháng '+t+' là '+THU[w]+'.',_sp:'@img:lich:'+t+':'+d1+':'+N+':?='+d+':'+y,sim}}
 if(k===1){const W=R(0,6),wn=THU[W];let d=1;while(new Date(Date.UTC(y,t-1,d)).getUTCDay()!==W)d++;sim.v.ngay=1;const op=new Set([String(d)]);[d+7,d+1,d>1?d-1:d+2,d+14].forEach(z=>op.add(String(z)));
  return {q:'Xem tờ lịch tháng '+t+' năm '+y+' (như hình). '+wn+' đầu tiên của tháng '+t+' là ngày nào?',a:String(d),n:d,opts:[...op].slice(0,4),g:'Cột '+wn+' có ngày nhỏ nhất là '+d+'.\nVậy '+wn+' đầu tiên là ngày '+d+'.',_sp:'@img:lich:'+t+':'+d1+':'+N+'::'+y,sim}}
 const d=R(1,N-7),w=new Date(Date.UTC(y,t-1,d)).getUTCDay();sim.v.ngay=d;
 return {q:'Xem tờ lịch tháng '+t+' năm '+y+' (như hình). Ngày '+d+' tháng '+t+' là '+THU[w]+'. Hỏi '+THU[w]+' tuần sau đó là ngày nào?',a:String(d+7),n:d+7,g:'Một tuần có 7 ngày.\n'+d+' + 7 = '+(d+7)+'.\n'+THU[w]+' tuần sau là ngày '+(d+7)+'.',_sp:'@img:lich:'+t+':'+d1+':'+N+':'+d+':'+y,sim}}},[31]);

/* ===== 10) Bài 25, 27 – Đo đoạn thẳng bằng thước ===== */
const TD=['AB','CD','MN','PQ','EG','HK','IK','DE'];
them(2,25,{id:'th2_thuoc_do',ten:'Đo độ dài đoạn thẳng bằng thước (xăng-ti-mét)',muc:1,gen(){const t=P(TD),k=R(0,2);let a=k===0?0:R(1,8),b=a+R(2,11);if(b>18)b=18;const l=b-a;
 const sp='@img:th2_thuoc:'+a+':'+b+':'+t[0]+','+t[1],sim={id:'th2_thuoc',v:{dau:a,cuoi:b}};
 if(k===0)return {q:'Đặt thước sao cho vạch 0 trùng với đầu '+t[0]+' của đoạn thẳng '+t+', đầu '+t[1]+' trùng với vạch '+b+' (như hình). Đoạn thẳng '+t+' dài bao nhiêu xăng-ti-mét?',a:l+' cm',n:l,fm:z=>z+' cm',g:'Vạch 0 trùng đầu '+t[0]+', đầu '+t[1]+' ở vạch '+b+' nên '+t+' = '+l+' cm.',_sp:sp,sim};
 if(k===1)return {q:'Đầu '+t[0]+' của đoạn thẳng '+t+' ở vạch '+a+', đầu '+t[1]+' ở vạch '+b+' của thước (như hình). Đoạn thẳng '+t+' dài bao nhiêu xăng-ti-mét?',a:l+' cm',n:l,fm:z=>z+' cm',g:'Độ dài đoạn thẳng '+t+':\n'+b+' − '+a+' = '+l+' (cm)',_sp:sp,sim};
 const l2=l+P([-2,-1,1,2,3]);if(l2<1||l2===l)return null;const dai=l>l2;
 return {q:'Đoạn thẳng '+t+' đặt trên thước như hình: đầu '+t[0]+' ở vạch '+a+', đầu '+t[1]+' ở vạch '+b+'. Đoạn thẳng '+t+' dài hơn hay ngắn hơn một băng giấy dài '+l2+' cm, và hơn kém bao nhiêu xăng-ti-mét?',a:(dai?'Dài hơn ':'Ngắn hơn ')+Math.abs(l-l2)+' cm',opts:['Dài hơn '+Math.abs(l-l2)+' cm','Ngắn hơn '+Math.abs(l-l2)+' cm','Dài hơn '+(Math.abs(l-l2)+1)+' cm','Ngắn hơn '+(Math.abs(l-l2)+1)+' cm'],g:t+' = '+b+' − '+a+' = '+l+' (cm)\n'+Math.max(l,l2)+' − '+Math.min(l,l2)+' = '+Math.abs(l-l2)+' (cm)',_sp:sp,sim}}},[27,34]);

/* ===== 11) Bài 26, 28 – Độ dài đường gấp khúc ===== */
const GK=['ABC','MNP','ABCD','MNPQ','ABCDE','EGHK','OPQR'];
them(2,26,{id:'th2_gapkhuc',ten:'Đường gấp khúc – tính độ dài (có hình)',muc:1,gen(){const t=P(GK),n=t.length-1,L=[];for(let i=0;i<n;i++)L.push(R(2,15));const s=L.reduce((x,y)=>x+y,0),k=R(0,2);
 const doan=L.map((l,i)=>t[i]+t[i+1]+' = '+l+' cm').join(', ');const sim=n>=3&&L.every(x=>x<=20)?{id:'th2_gapkhuc',v:{a:L[0],b:L[1],c:L[2],d:n>3?L[3]:0}}:null;
 if(k<2){const r={q:'Tính độ dài đường gấp khúc '+t+' (như hình), biết '+doan+'.',a:s+' cm',n:s,fm:z=>z+' cm',g:'Độ dài đường gấp khúc '+t+' là:\n'+L.join(' + ')+' = '+s+' (cm)\nĐáp số: '+s+' cm',_sp:'@img:th2_duong:'+t+'='+L.join(',')};if(sim)r.sim=sim;return r}
 const j=R(0,n-1),biet=L.map((l,i)=>i===j?null:t[i]+t[i+1]+' = '+l+' cm').filter(Boolean).join(', '); const r={q:'Đường gấp khúc '+t+' (như hình) dài '+s+' cm, biết '+biet+'. Tính độ dài đoạn thẳng '+t[j]+t[j+1]+'.',a:L[j]+' cm',n:L[j],fm:z=>z+' cm',g:'Tổng các đoạn đã biết: '+L.filter((l,i)=>i!==j).join(' + ')+' = '+(s-L[j])+' (cm)\n'+t[j]+t[j+1]+' = '+s+' − '+(s-L[j])+' = '+L[j]+' (cm)',_sp:'@img:th2_duong:'+t+'='+L.join(',')+':an='+j};return r}},[28,34]);

/* ===== 12) Bài 20, 34 – Con đường nào ngắn nhất ===== */
const DD=[['Nhà','Bưu điện'],['Nhà','Sân bóng'],['Tổ ong','Vườn hoa'],['Hang thỏ','Bãi cỏ'],['Nhà','Trường'],['Nhà','Chợ'],['Tổ kiến','Hạt gạo'],['Cổng','Thư viện'],['Nhà','Công viên'],['Hang sóc','Cây dẻ'],['Nhà','Bến xe'],['Chuồng thỏ','Vườn rau']];
them(2,34,{id:'th2_duong_ngan',ten:'So sánh độ dài các con đường (đường gấp khúc)',muc:2,gen(){const [x]=hai(),dd=P(DD),dv=/kiến|sóc|thỏ|ong/.test(dd[0])?'cm':'m',ln=R(0,1);let T,tong,tries=0;
 do{T=[0,1,2].map(()=>{const n=R(2,3),L=[];for(let i=0;i<n;i++)L.push(dv==='cm'?R(5,30):R(10,33));return L});tong=T.map(L=>L.reduce((a,b)=>a+b,0));tries++}while((new Set(tong).size<3||Math.max(...tong)>100)&&tries<30);if(new Set(tong).size<3||Math.max(...tong)>100)return null;
 const best=ln?tong.indexOf(Math.min(...tong)):tong.indexOf(Math.max(...tong)),ten=['A','B','C'];
 if(R(0,1))return {q:'Từ '+dd[0].toLowerCase()+' đến '+dd[1].toLowerCase()+' có ba con đường A, B, C với độ dài các đoạn như hình. '+x+' đi theo con đường '+(ln?'ngắn nhất':'dài nhất')+'. Hỏi con đường đó dài bao nhiêu '+(dv==='cm'?'xăng-ti-mét':'mét')+'?',a:tong[best]+' '+dv,n:tong[best],fm:z=>z+' '+dv,g:ten.map((t,i)=>'Đường '+t+': '+T[i].join(' + ')+' = '+tong[i]+' ('+dv+')').join('\n')+'\nĐường '+(ln?'ngắn':'dài')+' nhất là đường '+ten[best]+', dài '+tong[best]+' '+dv+'.',_sp:'@img:th2_duong:'+ten.map((t,i)=>t+'='+T[i].join(',')).join('|')+':dv='+dv+':dau='+dd[0]+':cuoi='+dd[1]};
 return {q:'Từ '+dd[0].toLowerCase()+' đến '+dd[1].toLowerCase()+' có ba con đường A, B, C với độ dài các đoạn như hình. '+x+' muốn đi con đường '+(ln?'ngắn nhất':'dài nhất')+'. Đó là con đường nào?',a:'Đường '+ten[best],opts:['Đường A','Đường B','Đường C'],
  g:ten.map((t,i)=>'Đường '+t+': '+T[i].join(' + ')+' = '+tong[i]+' ('+dv+')').join('\n')+'\nĐường '+(ln?'ngắn':'dài')+' nhất là đường '+ten[best]+'.',_sp:'@img:th2_duong:'+ten.map((t,i)=>t+'='+T[i].join(',')).join('|')+':dv='+dv+':dau='+dd[0]+':cuoi='+dd[1]}}},[20]);

/* ===== 13) Bài 55, 58 – Quãng đường (km, m) ===== */
const DIA=['Nhà','Chợ','Trường','Công viên','Bưu điện','Thư viện','Bến xe','Bệnh viện'];
them(2,55,{id:'th2_quangduong',ten:'Ki-lô-mét – tính quãng đường (sơ đồ đoạn thẳng)',muc:2,gen(){const d=TRON(DIA).slice(0,3),dv=P(['km','km','m']),a=R(12,60),b=R(12,100-a),s=a+b,k=R(0,2);const ten=dv==='km'?'ki-lô-mét':'mét';
 if(k===0)return {q:'Quãng đường từ '+d[0].toLowerCase()+' đến '+d[1].toLowerCase()+' dài '+a+' '+dv+', từ '+d[1].toLowerCase()+' đến '+d[2].toLowerCase()+' dài '+b+' '+dv+' (như hình). Hỏi quãng đường từ '+d[0].toLowerCase()+' đến '+d[2].toLowerCase()+' (đi qua '+d[1].toLowerCase()+') dài bao nhiêu '+ten+'?',a:so(s)+' '+dv,n:s,fm:z=>so(z)+' '+dv,g:'Quãng đường từ '+d[0].toLowerCase()+' đến '+d[2].toLowerCase()+' dài:\n'+a+' + '+b+' = '+s+' ('+dv+')\nĐáp số: '+s+' '+dv,_sp:'@img:th2_quang:'+d.join(',')+':'+a+' '+dv+','+b+' '+dv+':?'};
 if(k===1)return {q:'Quãng đường từ '+d[0].toLowerCase()+' đến '+d[2].toLowerCase()+' (đi qua '+d[1].toLowerCase()+') dài '+s+' '+dv+'. Từ '+d[0].toLowerCase()+' đến '+d[1].toLowerCase()+' dài '+a+' '+dv+' (như hình). Hỏi từ '+d[1].toLowerCase()+' đến '+d[2].toLowerCase()+' dài bao nhiêu '+ten+'?',a:so(b)+' '+dv,n:b,fm:z=>so(z)+' '+dv,g:'Quãng đường từ '+d[1].toLowerCase()+' đến '+d[2].toLowerCase()+' dài:\n'+s+' − '+a+' = '+b+' ('+dv+')\nĐáp số: '+b+' '+dv,_sp:'@img:th2_quang:'+d.join(',')+':'+a+' '+dv+',?:'+s+' '+dv};
 const da=R(1,a-1);return {q:'Một xe đi từ '+d[0].toLowerCase()+' đến '+d[1].toLowerCase()+' dài '+a+' '+dv+'. Xe đã đi được '+da+' '+dv+' (như hình). Hỏi xe còn phải đi bao nhiêu '+ten+' nữa thì đến '+d[1].toLowerCase()+'?',a:so(a-da)+' '+dv,n:a-da,fm:z=>so(z)+' '+dv,g:'Quãng đường còn phải đi:\n'+a+' − '+da+' = '+(a-da)+' ('+dv+')',_sp:'@img:th2_quang:'+d[0]+',Xe ở đây,'+d[1]+':'+da+' '+dv+',?:'+a+' '+dv}}},[58]);

/* ===== 14) Bài 26, 34 – Nhận dạng, đếm hình ===== */
const HTG=['tu','thang','thoi'],HTA=['tg','tgt'],HTR=['tron'];
them(2,26,{id:'th2_dem_hinh',ten:'Hình tứ giác – nhận dạng và đếm hình (có hình)',muc:1,gen(){const n=R(6,9),loai=P(['tg','tg','ta','tr']),thuoc=z=>(loai==='tg'?HTG:loai==='ta'?HTA:HTR).includes(z);let ds,tt=0;do{ds=[];for(let i=0;i<n;i++)ds.push(P(P([HTG,HTA,HTR,HTG])));tt++}while(!ds.some(thuoc)&&tt<30);const [x]=hai(),dt=P(['cắt được','vẽ được','ghép được','tô màu']);
 const dem=ds.filter(thuoc).length;const tn={tg:'hình tứ giác',ta:'hình tam giác',tr:'hình tròn'}[loai];if(!dem)return null;
 return {q:x+' '+dt+' '+n+' hình được đánh số như hình dưới đây. Trong đó có bao nhiêu '+tn+'?',a:dem+' hình',n:dem,fm:z=>z+' hình',g:'Các '+tn+' là hình số: '+ds.map((z,i)=>(loai==='tg'?HTG:loai==='ta'?HTA:HTR).includes(z)?i+1:0).filter(Boolean).join(', ')+'.\nCó '+dem+' '+tn+'.',_sp:'@img:th2_hinhlan:'+ds.join(',')}}},[34]);

/* ===== 15) Bài 46, 47 – Khối trụ, khối cầu ===== */
them(2,46,{id:'th2_khoi',ten:'Khối trụ, khối cầu – nhận dạng trong hình',muc:1,gen(){const n=R(4,5),ML=['do','xanh','vang','tim','cam'],ds=['tru','cau'];for(let i=2;i<n;i++)ds.push(P(['tru','cau','lp','hcn','tru','cau']));for(let i=ds.length-1;i>0;i--){const j=R(0,i);[ds[i],ds[j]]=[ds[j],ds[i]]}const dt=P(['xếp','bày','sắp','đặt','để']);
 const [x]=hai(),k=R(0,1),lo=P(['tru','cau']),tn=lo==='tru'?'khối trụ':'khối cầu',ten='ABCDEFG';const vt=ds.map((z,i)=>z===lo?ten[i]:'').filter(Boolean);const sp='@img:khoi3d:'+ds.map(z=>z+'-'+P(ML)).join(',');
 if(k===0)return {q:x+' '+dt+' '+n+' đồ vật có dạng khối như hình (đặt tên A, B, C…). Có bao nhiêu '+tn+'?',a:vt.length+' khối',n:vt.length,fm:z=>z+' khối',g:'Các '+tn+': '+vt.join(', ')+'.\nCó '+vt.length+' '+tn+'.',_sp:sp};
 const dung=vt.join(', '),op=new Set([dung]);const kh=ds.map((z,i)=>z!==lo?ten[i]:'').filter(Boolean);op.add(kh.slice(0,vt.length).join(', '));op.add(ten.slice(0,n).split('').join(', '));if(vt.length>1)op.add(vt.slice(1).join(', '));op.add(vt.concat(kh[0]?[kh[0]]:[]).sort().join(', '));
 return {q:'Quan sát '+n+' đồ vật '+x+' '+dt+' (như hình). Những đồ vật nào có dạng '+tn+'?',a:dung,opts:[...op],g:'Các '+tn+' là: '+dung+'.',_sp:sp}}},[47]);

/* ===== 16) Bài 38–40 – Đồ vật xếp hàng, cột → phép nhân ===== */
const MV=[['bong','quả bóng bay','quả'],['cam','quả cam','quả'],['hoa','bông hoa','bông'],['sao','ngôi sao','ngôi sao'],['trung','quả trứng','quả'],['keo','cái kẹo','cái'],['but','cái bút chì','cái']];
them(2,38,{id:'th2_mang',ten:'Phép nhân – đồ vật xếp thành hàng (bảng nhân 2, bảng nhân 5)',muc:1,gen(){const m=P(MV),c=P([2,5]),h=R(2,c===2?6:5),t=c*h,k=R(0,1);const sp='@img:th2_mang:'+m[0]+':'+h+':'+c,sim={id:'th2_nhom',v:{moi:c,nhom:h,vat:{cam:0,hoa:2,keo:3,trung:5,but:6,sao:7}[m[0]]||0}};
 const [x]=hai();if(k===0)return {q:x+' xếp các '+m[1]+' thành '+h+' hàng, mỗi hàng có '+c+' '+m[1]+' (như hình). Hỏi có tất cả bao nhiêu '+m[1]+'?',a:t+' '+m[2],n:t,fm:z=>z+' '+m[2],g:'Số '+m[1]+' có tất cả là:\n'+c+' × '+h+' = '+t+' ('+m[2]+')\nĐáp số: '+t+' '+m[2],_sp:sp,sim};
 const dung=c+' × '+h+' = '+t;const op=[dung,c+' + '+h+' = '+(c+h),c+' × '+(h+1)+' = '+(c*(h+1)),c+' × '+(h-1)+' = '+(c*(h-1))];
 return {q:x+' xếp '+h+' hàng '+m[1]+', mỗi hàng có '+c+' '+m[1]+' như hình. Phép tính nào cho biết số '+m[1]+' trong hình?',a:dung,opts:op,g:c+' được lấy '+h+' lần: '+Array(h).fill(c).join(' + ')+' = '+t+'\nViết thành phép nhân: '+dung,_sp:sp,sim}}},[39,40]);

/* ===== 17) Bài 37 – Tổng các số hạng bằng nhau → phép nhân (tranh nhóm) ===== */
const NH=[['dia','cam','đĩa','quả cam','quả'],['hop','but','hộp','cái bút','cái'],['lo','hoa','lọ','bông hoa','bông'],['tui','keo','túi','cái kẹo','cái'],['khay','trung','khay','quả trứng','quả'],['ro','cam','rổ','quả cam','quả'],['chau','cay','chậu','cây con','cây'],['hopbut','but','hộp bút','cái bút','cái']];
them(2,37,{id:'th2_nhom_nhan',ten:'Phép nhân – viết tổng các số hạng bằng nhau thành phép nhân (tranh)',muc:1,gen(){const o=P(NH),m=R(2,5),g=R(2,5),t=m*g,k=R(0,1);const sp='@img:b06_nhom:'+o[0]+':'+o[1]+':'+m+':'+g,sim={id:'th2_nhom',v:{moi:m,nhom:g,vat:{cam:0,hoa:2,keo:3,trung:5,but:6}[o[1]]||0}};
 const tong=Array(g).fill(m).join(' + ');
 if(k===0){const dung=m+' × '+g;return {q:'Mỗi '+o[2]+' có '+m+' '+o[3]+', có '+g+' '+o[2]+' (như hình). '+P(['Viết '+tong+' thành phép nhân.','Phép nhân nào ứng với tổng '+tong+'?','Tổng '+tong+' viết thành phép nhân là:']),a:dung,opts:[dung,m+' + '+g,m+' × '+(g+1),(m+1)+' × '+g],g:'Có '+g+' số hạng, mỗi số hạng bằng '+m+'.\n'+tong+' = '+m+' × '+g,_sp:sp,sim}}
 return {q:P(['Mỗi '+o[2]+' có '+m+' '+o[3]+'. Hỏi '+g+' '+o[2]+' như hình có bao nhiêu '+o[3]+'? (viết phép nhân rồi tính)','Có '+g+' '+o[2]+', mỗi '+o[2]+' có '+m+' '+o[3]+' (như hình). Phép nhân nào cho biết có tất cả bao nhiêu '+o[3]+'?']),a:m+' × '+g+' = '+t,opts:[m+' × '+g+' = '+t,m+' + '+g+' = '+(m+g),m+' × '+g+' = '+(t+m),g+' + '+g+' = '+(2*g)],g:'Số '+o[3]+' là:\n'+m+' × '+g+' = '+t+' ('+o[4]+')',_sp:sp,sim}}});

/* ===== 18) Bài 41, 43, 44 – Chia theo nhóm ===== */
const CN=[['cam','quả cam','quả'],['tao','quả táo','quả'],['keo','cái kẹo','cái'],['bi','viên bi','viên'],['hoa','bông hoa','bông'],['trung','quả trứng','quả']];
const CHUA={dia:'đĩa',hop:'hộp',lo:'lọ',tui:'túi'};
them(2,41,{id:'th2_chia_nhom',ten:'Phép chia – chia theo nhóm (mỗi phần có mấy, được mấy phần)',muc:2,gen(){const o=P(CN),ch=P(Object.keys(CHUA)),k=P([2,5]),q=R(2,k===2?10:6),n=k*q;if(n>30)return null;const [x]=hai();
 return {q:x+' có '+n+' '+o[1]+', xếp vào các '+CHUA[ch]+', mỗi '+CHUA[ch]+' '+k+' '+o[2]+' (như hình). Hỏi '+x+' xếp được mấy '+CHUA[ch]+'?',a:q+' '+CHUA[ch],n:q,fm:z=>z+' '+CHUA[ch],g:'Số '+CHUA[ch]+' xếp được là:\n'+n+' : '+k+' = '+q+' ('+CHUA[ch]+')\nĐáp số: '+q+' '+CHUA[ch],_sp:'@img:th2_chianhom:'+o[0]+':'+n+':'+k+':'+ch,sim:{id:'th2_chia',v:{tong:n,phan:k,kieu:1,vat:{cam:0,tao:1,hoa:2,keo:3,bi:4,trung:5}[o[0]]}}}}},[43,44]);

/* ===== 19) Bài 50, 53 – So sánh số có ba chữ số qua tấm trăm, thanh chục, khối đơn vị ===== */
them(2,53,{id:'th2_ss_khoi',ten:'So sánh số có ba chữ số – đọc số từ tấm trăm, thanh chục, khối đơn vị',muc:1,gen(){let a,b,tt=0;const kk=R(0,2);
 do{if(kk===0){const t=R(1,9);a=t*100+R(0,99);b=t*100+R(0,99)}else if(kk===1){a=R(101,999);b=R(101,999)}else{const t=R(1,9),c=R(0,9);a=t*100+c*10+R(0,9);b=t*100+c*10+R(0,9)}tt++}while(a===b&&tt<30);if(a===b)return null;
 const k=R(0,2),sp='@img:th2_ss3:'+a+':'+b+':an',sim={id:'th2_tcd',v:{a,b}},dau=a>b?'>':'<',d=(n,i)=>Math.floor(n/Math.pow(10,i))%10;const ph=n=>d(n,2)+' trăm, '+d(n,1)+' chục, '+d(n,0)+' đơn vị';
 if(k===0)return {q:'Hình A biểu diễn số '+so(a)+'. Quan sát hình rồi điền dấu >, < hoặc = : số ở hình A … số ở hình B.',a:dau,opts:['>','<','='],g:'Hình B có '+ph(b)+' → số '+so(b)+'.\n'+so(a)+' '+dau+' '+so(b),_sp:sp,sim};
 if(k===1)return {q:'Hình B biểu diễn số '+so(b)+'. Hình A biểu diễn số nào?',a:String(a),n:a,g:'Hình A có '+ph(a)+'.\nSố đó là '+so(a)+'.',_sp:sp,sim};
 const [x]=hai();return {q:x+' dùng tấm trăm, thanh chục và khối lập phương để biểu diễn hai số như hình. Số lớn hơn trong hai số là số nào (biết số ở hình A có '+d(a,2)+' trăm)?',a:String(Math.max(a,b)),opts:[String(a),String(b),String(Math.max(a,b)+10),String(Math.min(a,b)-1)],g:'Hình A: '+so(a)+'; hình B: '+so(b)+'.\nSố lớn hơn là '+so(Math.max(a,b))+'.',_sp:sp,sim}}},[50,54]);

/* ===== 20) Bài 2, 49, 50 – Tia số tròn chục, tròn trăm ===== */
them(2,49,{id:'th2_tiaso_tron',ten:'Tia số – số tròn chục, tròn trăm, số liền trước liền sau (có hình)',muc:1,gen(){const st=P([1,10,10,100]),n=R(6,8);let a;if(st===1)a=R(0,1000-n);else if(st===10)a=R(0,Math.floor((1000-(n-1)*10)/10))*10;else a=R(0,10-(n-1))*100;
 const v=[];for(let i=0;i<n;i++)v.push(a+i*st);const j=R(1,n-1),x=v[j];const lab=v.map((z,i)=>i===j?'?':(i===0||i===1||R(0,2)===0)?String(z):'');
 const q='Các vạch trên tia số cách đều nhau. Vạch đầu tiên là '+so(v[0])+', vạch thứ hai là '+so(v[1])+'. Số thích hợp ở ô có dấu ? (vạch thứ '+(j+1)+') là:';
 return {q,a:String(x),n:x,fm:z=>String(z),g:'Mỗi vạch hơn vạch trước '+st+' đơn vị.\nĐếm thêm '+st+' từ '+so(v[0])+': '+v.slice(0,j+1).map(so).join(', ')+'.\nSố cần điền là '+so(x)+'.',_sp:'@img:b00_tiaso:'+lab.join(','),sim:{id:'th2_tiaso',v:{a:v[0],n:1,kieu:st===1?0:st===10?1:2,tru:0}}}}},[50,51]);

/* ===== 21) Bài 56 – Tiền Việt Nam: mua hàng, tiền trả lại ===== */
const MON=['quyển vở','cái bút chì','cái tẩy','cái thước','gói kẹo','quả bóng','tờ giấy màu','cái kẹp tóc'];
them(2,56,{id:'th2_tien',ten:'Tiền Việt Nam – đếm tiền, mua hàng (tờ 100, 200, 500, 1 000 đồng)',muc:2,gen(){let to,T,tr=0;do{to=[];const n=R(2,4);for(let i=0;i<n;i++)to.push(P([100,200,200,500,100]));if(R(0,3)===0){to.length=0;to.push(1000)}to.sort((x,y)=>y-x);T=to.reduce((x,y)=>x+y,0);tr++}while((T>1000||T<200)&&tr<30);if(T>1000||T<200)return null;const [x]=hai(),m=P(MON),k=T>=1000?0:R(0,1);const sp='@img:th2_tien:'+to.join(','),cnt=g=>to.filter(z=>z===g).length;const sim={id:'th2_tien',v:{t100:cnt(100),t200:cnt(200),t500:cnt(500),t1000:cnt(1000),gia:0}};
 if(k===0){const G=R(1,T/100-1)*100;if(G>=T)return null;sim.v.gia=G;return {q:x+' dùng số tiền như hình để mua một '+m+' giá '+G+' đồng. Hỏi '+x+' được trả lại bao nhiêu đồng?',a:so(T-G)+' đồng',n:T-G,fm:z=>so(z)+' đồng',g:'Số tiền của '+x+': '+(to.length>1?to.map(so).join(' + ')+' = '+so(T)+' (đồng)':so(T)+' đồng')+'\nTiền trả lại: '+so(T)+' − '+G+' = '+so(T-G)+' (đồng)',_sp:sp,sim}}
 if(T>=1000)return null;const G=Math.min(1000,T+R(1,5)*100);sim.v.gia=G;return {q:x+' có số tiền như hình. '+x+' muốn mua một '+m+' giá '+so(G)+' đồng. Hỏi '+x+' cần thêm bao nhiêu đồng nữa?',a:so(G-T)+' đồng',n:G-T,fm:z=>so(z)+' đồng',g:'Số tiền của '+x+': '+(to.length>1?to.map(so).join(' + ')+' = '+so(T)+' (đồng)':so(T)+' đồng')+'\nCần thêm: '+so(G)+' − '+so(T)+' = '+so(G-T)+' (đồng)',_sp:sp,sim}}});

/* ===== 22) Bài 65 – Biểu đồ tranh ===== */
const BT=[{td:'Số quả trong giỏ',bo:0,l:[['tao','Táo'],['cam','Cam'],['xoai','Xoài']],dv:'quả'},{td:'Đồ chơi trong hộp',bo:1,l:[['keo','Kẹo'],['bi','Bi'],['sao','Ngôi sao']],dv:'cái'},{td:'Con vật ở trang trại',bo:2,l:[['ga','Gà'],['vit','Vịt'],['ca','Cá']],dv:'con'}];
them(2,65,{id:'th2_bdtranh',ten:'Biểu đồ tranh – đọc và so sánh số liệu',muc:2,gen(){const b=P(BT),k=R(0,3);let v,tt=0;do{v=[R(2,10),R(2,10),R(2,10)];tt++}while(new Set(v).size<3&&tt<40);const [x]=hai(),L=b.l;const sp='@img:th2_bdtranh:'+b.td+' nhà '+x+':'+L.map((z,i)=>z[0]+'='+z[1]+'='+v[i]).join(','),sim={id:'th2_bdtranh',v:{a:v[0],b:v[1],c:v[2],bo:b.bo}};
 const mo=P(['Biểu đồ tranh dưới đây cho biết '+b.td.toLowerCase()+' nhà '+x+' (mỗi hình ứng với 1 '+b.dv+'). ','Quan sát biểu đồ tranh về '+b.td.toLowerCase()+' nhà '+x+' (mỗi hình ứng với 1 '+b.dv+'). ','Nhà '+x+' vẽ biểu đồ tranh về '+b.td.toLowerCase()+' (mỗi hình ứng với 1 '+b.dv+'). ']);
 if(k===0){const mx=Math.max(...v);if(v.filter(z=>z===mx).length>1)return null;const i=v.indexOf(mx);return {q:mo+'Loại nào nhiều nhất?',a:L[i][1],opts:L.map(z=>z[1]),g:L.map((z,j)=>z[1]+': '+v[j]).join('; ')+'.\nNhiều nhất là '+L[i][1]+'.',_sp:sp,sim}}
 if(k===1){const mn=Math.min(...v);if(v.filter(z=>z===mn).length>1)return null;const i=v.indexOf(mn);return {q:mo+'Loại nào ít nhất?',a:L[i][1],opts:L.map(z=>z[1]),g:L.map((z,j)=>z[1]+': '+v[j]).join('; ')+'.\nÍt nhất là '+L[i][1]+'.',_sp:sp,sim}}
 if(k===2){const i=R(0,2);let j=R(0,2);while(j===i)j=R(0,2);if(v[i]===v[j])return null;const h=v[i]>v[j],d=Math.abs(v[i]-v[j]);return {q:mo+'Số '+L[i][1].toLowerCase()+(h?' nhiều hơn ':' ít hơn ')+'số '+L[j][1].toLowerCase()+' bao nhiêu '+b.dv+'?',a:d+' '+b.dv,n:d,fm:z=>z+' '+b.dv,g:L[i][1]+': '+v[i]+'; '+L[j][1]+': '+v[j]+'.\n'+Math.max(v[i],v[j])+' − '+Math.min(v[i],v[j])+' = '+d+' ('+b.dv+')',_sp:sp,sim}}
 const s=v[0]+v[1]+v[2];return {q:mo+'Có bao nhiêu '+b.dv+' cả ba loại?',a:s+' '+b.dv,n:s,fm:z=>z+' '+b.dv,g:v.join(' + ')+' = '+s+' ('+b.dv+')',_sp:sp,sim}}},[74]);

/* ===== 23) Bài 64, 67 – Thu thập, kiểm đếm (đồ vật bày lẫn lộn) ===== */
const KD=[{bo:0,l:[['tao','quả táo'],['cam','quả cam'],['xoai','quả xoài']],noi:'trên bàn',dv:'quả'},{bo:2,l:[['ga','con gà'],['vit','con vịt'],['ca','con cá']],noi:'ở trang trại',dv:'con'},{bo:1,l:[['keo','cái kẹo'],['bi','viên bi'],['sao','ngôi sao']],noi:'trong hộp',dv:'cái'}];
them(2,64,{id:'th2_kiemdem',ten:'Thu thập, phân loại, kiểm đếm số liệu (tranh đồ vật)',muc:1,gen(){const b=P(KD),k=R(0,2);let v,tt=0;do{v=[R(2,9),R(2,9),R(2,9)];tt++}while(new Set(v).size<3&&tt<40);const [x]=hai(),L=b.l;const sp='@img:th2_lanvat:'+L.map((z,i)=>z[0]+'='+v[i]).join(','),sim={id:'th2_bdtranh',v:{a:v[0],b:v[1],c:v[2],bo:b.bo}};
 const mo=P([x+' quan sát các '+(b.bo===2?'con vật':'đồ vật')+' '+b.noi+' như hình rồi kiểm đếm. ',x+' kiểm đếm các '+(b.bo===2?'con vật':'đồ vật')+' '+b.noi+' (như hình). ']);
 if(k===0){const i=R(0,2);return {q:mo+'Có bao nhiêu '+L[i][1]+'?',a:v[i]+' '+L[i][1].split(' ')[0],n:v[i],fm:z=>z+' '+L[i][1].split(' ')[0],g:'Đếm từng '+L[i][1]+' (đánh dấu khi đếm): có '+v[i]+' '+L[i][1]+'.',_sp:sp,sim}}
 if(k===1){const mx=Math.max(...v);if(v.filter(z=>z===mx).length>1)return null;const i=v.indexOf(mx);return {q:mo+'Loại nào có nhiều nhất?',a:L[i][1][0].toUpperCase()+L[i][1].slice(1),opts:L.map(z=>z[1][0].toUpperCase()+z[1].slice(1)),g:L.map((z,j)=>z[1]+': '+v[j]).join('; ')+'.',_sp:sp,sim}}
 const i=R(0,2);let j=R(0,2);while(j===i)j=R(0,2);const s=v[i]+v[j];return {q:mo+'Số '+L[i][1]+' và '+L[j][1]+' gộp lại là bao nhiêu?',a:s+' '+b.dv,n:s,fm:z=>z+' '+b.dv,g:L[i][1]+': '+v[i]+'; '+L[j][1]+': '+v[j]+'.\n'+v[i]+' + '+v[j]+' = '+s,_sp:sp,sim}}},[67,74]);

/* =================================================================
   LUẬT GẮN HÌNH (HG) VÀ MÔ PHỎNG (SG) CHO BỘ SINH LỚP 2 CÓ SẴN
   ================================================================= */
if(typeof SG==='undefined'||typeof HG==='undefined')return;
const N=s=>+String(s).replace(/\s/g,'');
const PT=/(\d[\d ]*?)\s*([+\-–−])\s*(\d[\d ]*?)(?=\s*(=|$|\?))/;
/* đặt tính, tính cộng/trừ hai số */
const dattinh=it=>{const m=String(it.q).match(PT);if(!m)return null;const a=N(m[1]),b=N(m[3]),tru=/[-–−]/.test(m[2])?1:0;if(!(a>=0&&a<=999&&b>=0&&b<=999))return null;if(tru&&a<b)return null;return {id:'th2_dattinh',v:{a,b,tru}}};
['cn100','tn100','c1000','ctkhongnho2','tb2_5_1','tb2_19_1','tb2_20_1','tb2_22_1','tb2_23_1','tb2_59_1','tb2_60_1','tb2_61_1','tb2_62_1','tb2_69_1','tb2_70_1'].forEach(id=>{SG[id]=dattinh});
/* qua 10 */
const qua10=it=>{const m=String(it.q).match(/^(\d+)\s*([+\-–−])\s*(\d+)\s*=\s*\?/);if(!m)return null;const a=+m[1],b=+m[3],tru=m[2]==='+'?0:1;if(!tru&&(a>10||b>9||a+b>20))return null;if(tru&&(a<11||a>18||b>9))return null;return {id:'th2_qua10',v:{a,b,tru}}};
SG['cong20']=qua10;SG['tru20']=qua10;
const khung=it=>{const m=String(it.q).match(/^(\d+)\s*([+\-–−])\s*(\d+)\s*=\s*\?/);if(!m)return '';const a=+m[1],b=+m[3];if(m[2]==='+')return a<=10&&b<=10&&a+b<=20?'@img:th2_khung10:cong:'+a+':'+b:'';return a>=11&&a<=20&&b<=10&&b<=a?'@img:th2_khung10:tru:'+a+':'+b:''};
HG['cong20']=khung;HG['tru20']=khung;
/* tia số */
SG['lientruoc2']=it=>{const q=String(it.q);let m=q.match(/^Số liền sau của (\d+)/);if(m)return {id:'th2_tiaso',v:{a:+m[1],n:1,kieu:0,tru:0}};m=q.match(/^Số liền trước của (\d+)/);if(m)return {id:'th2_tiaso',v:{a:+m[1],n:1,kieu:0,tru:1}};m=q.match(/tia số: (\d+) ; \.\.\. ; (\d+)/);if(m)return {id:'th2_tiaso',v:{a:+m[1],n:1,kieu:0,tru:0}};return null};
/* nhiều hơn, ít hơn */
SG['nh2']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?)\. (\S+) có (nhiều|ít) hơn \1 (\d+) /);if(!m)return null;const a=+m[2],b=+m[6],c=m[5]==='nhiều'?a+b:a-b;return {id:'th2_sosanh',v:{a,b:c,vat:0}}};
HG['nh2']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?)\. (\S+) có (nhiều|ít) hơn \1 (\d+) /);if(!m)return '';const a=+m[2],b=+m[6],c=m[5]==='nhiều'?a+b:a-b;if(c<=0)return '';const dv=m[3].split(' ')[0];return '@img:th2_sdoan:'+m[1]+':'+m[4]+':'+a+':'+c+':'+a+' '+m[3]+':?:'+m[5]+' hơn '+b+' '+dv};
/* đồng hồ, lịch */
SG['dongho2']=it=>{const m=String(it.a).match(/^(\d+) giờ(?: (rưỡi)| (\d+) phút)?/);if(!m)return null;const h=+m[1],p=m[2]?30:m[3]?+m[3]:0;if(!(h>=0&&h<=23)||p%5)return null;return {id:'th2_dongho',v:{gio:h,phut:p}}};
SG['ngaythang2']=it=>{const m=String(it.q).match(/^Tháng (\d+) có bao nhiêu ngày/);if(m)return {id:'th2_lich',v:{thang:+m[1],nam:2026,ngay:1}};if(/tuần có bao nhiêu ngày/.test(it.q))return {id:'th2_lich',v:{thang:new Date().getMonth()+1,nam:2026,ngay:1}};return null};
/* phép nhân */
const nhan=it=>{const q=String(it.q);let m=q.match(/(\d+)\s*×\s*\?\s*=\s*(\d+)/);if(m){const a=+m[1],c=+m[2];if(a>=1&&c%a===0&&c/a<=10)return {id:'th2_nhom',v:{moi:a,nhom:c/a}}}m=q.match(/\?\s*×\s*(\d+)\s*=\s*(\d+)/);if(m){const b=+m[1],c=+m[2];if(b>=1&&c%b===0&&c/b<=10)return {id:'th2_nhom',v:{moi:c/b,nhom:b}}}m=q.match(/(\d+)\s*×\s*(\d+)/);if(m){const a=+m[1],b=+m[2];if(a>=1&&a<=10&&b>=1&&b<=10)return {id:'th2_nhom',v:{moi:a,nhom:b}}}m=q.match(/Chuyển thành phép nhân: ([\d +]+)=/);if(m){const s=m[1].trim().split('+').map(x=>+x.trim());if(s.length>=2&&s.every(x=>x===s[0])&&s[0]<=10&&s.length<=10)return {id:'th2_nhom',v:{moi:s[0],nhom:s.length}}}
 m=q.match(/^Mỗi (\S+(?: \S+)?) có (\d+) (.+?)\. Hỏi (\d+) /);if(m){const a=+m[2],b=+m[4];if(a<=10&&b<=10)return {id:'th2_nhom',v:{moi:a,nhom:b,vat:/cam/.test(m[3])?0:/hoa/.test(m[3])?2:/kẹo/.test(m[3])?3:/bi/.test(m[3])?4:/trứng/.test(m[3])?5:/bút/.test(m[3])?6:7}}}return null};
['n25','phepnhan2','thuaso2','tb2_39_1','tb2_39_2','tb2_40_1','tb2_40_2','tb2_39_3','tb2_40_3','lv2n'].forEach(id=>{SG[id]=nhan});
HG['phepnhan2']=it=>{const m=String(it.q).match(/Chuyển thành phép nhân: ([\d +]+)=/);if(!m)return '';const s=m[1].trim().split('+').map(x=>+x.trim());if(s.length<2||s.length>10||!s.every(x=>x===s[0])||s[0]>5)return '';return '@img:b06_nhom:dia:cam:'+s[0]+':'+s.length};
/* phép chia */
const chia=it=>{const q=String(it.q);let m=q.match(/(\d+)\s*:\s*(\d+)\s*=/);if(m){const a=+m[1],b=+m[2];if(b>=2&&b<=10&&a>=2&&a<=50)return {id:'th2_chia',v:{tong:a,phan:b,kieu:0}}}
 m=q.match(/[Cc]ó (\d+) (.+?),? chia đều vào (\d+) /);if(m){const a=+m[1],b=+m[3];if(b>=2&&b<=10&&a<=50)return {id:'th2_chia',v:{tong:a,phan:b,kieu:0,vat:/cam/.test(m[2])?0:/hoa/.test(m[2])?2:/kẹo/.test(m[2])?3:/bi/.test(m[2])?4:/trứng/.test(m[2])?5:/bút/.test(m[2])?6:0}}}return null};
['c25','phepchia2','sbc2','tb2_43_1','tb2_44_1','tb2_43_3','tb2_44_3','tb2_43_4','tb2_44_4'].forEach(id=>{SG[id]=chia});
/* số có ba chữ số */
const tcd=it=>{const q=String(it.q);let m=q.match(/(\d{3})\s*\.\.\.\s*(\d{3})/);if(m)return {id:'th2_tcd',v:{a:+m[1],b:+m[2]}};m=q.match(/Số gồm (\d) trăm (\d) chục (\d) đơn vị/);if(m){const n=+m[1]*100+ +m[2]*10+ +m[3];return {id:'th2_tcd',v:{a:n,b:n}}}m=q.match(/[Ss]ố (\d{3})\b/);if(m)return {id:'th2_tcd',v:{a:+m[1],b:+m[1]}};return null};
['ss3cs2','so3cs2','viettong2'].forEach(id=>{SG[id]=tcd});
SG['trontram2']=it=>{const q=String(it.q);let m=q.match(/(\d{3})\s*\.\.\.\s*(\d{3})/);if(m)return {id:'th2_tcd',v:{a:+m[1],b:+m[2]}};m=q.match(/liền sau (\d+)/);if(m)return {id:'th2_tiaso',v:{a:+m[1],n:1,kieu:1,tru:0}};return null};
HG['ss3cs2']=it=>{const m=String(it.q).match(/(\d{3})\s*\.\.\.\s*(\d{3})/);return m?'@img:th2_ss3:'+m[1]+':'+m[2]:''};
HG['trontram2']=it=>{const q=String(it.q);let m=q.match(/(\d{3})\s*\.\.\.\s*(\d{3})/);if(m)return '@img:th2_ss3:'+m[1]+':'+m[2];m=q.match(/liền sau (\d+)/);if(m){const n=+m[1];return '@img:b00_tiaso:'+(n-10>=0?(n-10)+',':'')+n+',?'}return ''};
/* tiền */
SG['tien2']=it=>{const q=String(it.q);let m=q.match(/(\d+) tờ (\d[\d ]*) đồng/);const v={t100:0,t200:0,t500:0,t1000:0,gia:0};if(m){const g=N(m[2]),k={100:'t100',200:'t200',500:'t500',1000:'t1000'}[g];if(!k)return null;v[k]=Math.min(+m[1],k==='t1000'?1:k==='t500'?2:5);return {id:'th2_tien',v}}
 m=q.match(/hết (\d[\d ]*) đồng và .*? hết (\d[\d ]*) đồng/);if(m){const K={100:'t100',200:'t200',500:'t500',1000:'t1000'},g1=N(m[1]),g2=N(m[2]);if(K[g1]&&K[g2]&&g1+g2<=1000){v[K[g1]]++;v[K[g2]]++;v.gia=g1+g2;return {id:'th2_tien',v}}return null}
 m=q.match(/tờ (\d[\d ]*) đồng, mua .*? hết (\d[\d ]*) đồng/);if(m){const g=N(m[1]),k={100:'t100',200:'t200',500:'t500',1000:'t1000'}[g];if(!k)return null;v[k]=1;v.gia=N(m[2]);return {id:'th2_tien',v}}return null};
/* biểu đồ tranh */
HG['bdtranh2']=it=>{const m=String(it.q).match(/Táo: (\d+) quả; Cam: (\d+) quả; Xoài: (\d+) quả/);if(!m||[m[1],m[2],m[3]].some(x=>+x>12))return '';return '@img:th2_bdtranh:Số quả mỗi loại trong giỏ:tao=Táo='+m[1]+',cam=Cam='+m[2]+',xoai=Xoài='+m[3]};
SG['bdtranh2']=it=>{const m=String(it.q).match(/Táo: (\d+) quả; Cam: (\d+) quả; Xoài: (\d+) quả/);return m?{id:'th2_bdtranh',v:{a:+m[1],b:+m[2],c:+m[3],bo:0}}:null};
/* đổi đơn vị, gấp khúc */
SG['dv2']=it=>{const m=String(it.q).match(/^(\d+) (dm|m) = … (cm|dm)/);if(!m)return null;const k=m[2]==='dm'?0:m[3]==='dm'?1:2;return {id:'th2_doi',v:{so:+m[1],kieu:k}}};
SG['gapkhuc2']=it=>{const m=String(it.q).match(/ba đoạn thẳng dài (\d+) cm, (\d+) cm và (\d+) cm/);if(!m)return null;return {id:'th2_gapkhuc',v:{a:+m[1],b:+m[2],c:+m[3],d:0}}};
})();
;
/* sinh_th3.js — BỘ SINH CÂU HỎI TOÁN LỚP 3 CÓ HÌNH + MÔ PHỎNG (tự biên soạn theo DẠNG bài SGK KNTT)
   + luật HG/SG gắn hình tĩnh và nút ▶ Mô phỏng cho các bộ sinh lớp 3 có sẵn (không sửa mã bộ sinh cũ).
   Cần: dg_th3.js (bộ vẽ th3_*), sim_th3.js (mô phỏng th3_*); dùng lại bộ vẽ có sẵn: tachgop, b06_nhom, s6_hinhps, can:dongho, b28_hop. */
(function(){if(typeof TOAN==='undefined')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const TRON=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const so=x=>{const s=String(Math.round(x));return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
const sn=s=>+String(s).replace(/\s/g,'');
const TEN=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo','Việt','Hùng','Quân','Trang','Huy','Vy','Đức','Yến','Long','Nhi','Sơn','My','Khoa','Hằng','Bảo','Hương'];
const them=(lop,bai,g,them_bai)=>{const g0=g.gen;g.gen=function(){for(let k=0;k<80;k++){const r=g0.call(this);if(r)return r}return null};TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;g._lop=lop;TOAN[lop].push(g);if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};[bai].concat(them_bai||[]).forEach(b=>{const L=BAITOAN[lop]['Bài '+b]=BAITOAN[lop]['Bài '+b]||[];if(!L.includes(g.id))L.push(g.id)})}if(typeof HG!=='undefined')HG[g.id]=it=>it._sp||''};
const nhieuSo=(n,fm,lo=0)=>{const s=new Set([n]);let t=0;while(s.size<4&&t<80){t++;const d=P([1,2,3,-1,-2,-3,10,-10,5,-5]);if(n+d>=lo)s.add(n+d)}return [...s].map(fm)};
/* đồ vật: [mã hình, tên đầy đủ, đơn vị đếm, đồ chứa (mã hình dg, tên), mã sim (0 cam 1 táo 2 hoa 3 kẹo 4 bi 5 trứng 6 bút)] */
const DV=[['cam','quả cam','quả',[['dia','đĩa'],['ro','rổ'],['tui','túi']],0],['tao','quả táo','quả',[['dia','đĩa'],['ro','rổ'],['tui','túi']],1],['hoa','bông hoa','bông',[['lo','lọ']],2],
 ['keo','cái kẹo','cái',[['hop','hộp'],['tui','túi'],['dia','đĩa']],3],['bi','viên bi','viên',[['hop','hộp'],['tui','túi']],4],['trung','quả trứng','quả',[['ro','rổ'],['hop','hộp']],5],['but','cái bút','cái',[['hop','hộp']],6],['banh','cái bánh','cái',[['hop','hộp'],['dia','đĩa']],4]];

/* ===== 1) Bảng nhân, bảng chia 3, 4, 6, 7, 8, 9 – đồ vật xếp hàng / chia đều / chia theo nhóm ===== */
[[5,3],[6,4],[9,6],[10,7],[11,8],[12,9]].forEach(([bai,b])=>{
 them(3,bai,{id:'th3_mang'+b,ten:'Bảng nhân '+b+', bảng chia '+b+' – đồ vật xếp hàng, chia đều (có hình)',muc:1,gen(){const d=P(DV),k=R(2,10),T=b*k,dc=P(d[3]),ki=R(0,2),tn=P(TEN);
  if(ki===0){const ng=P(['Trên bàn','Trong khay','Ở cửa hàng','Trên kệ']);
   return {q:ng+' có các '+d[1]+' xếp thành '+k+' hàng, mỗi hàng '+b+' '+d[2]+' (như hình). Hỏi có tất cả bao nhiêu '+d[1]+'?',a:T+' '+d[2],n:T,fm:x=>x+' '+d[2],g:'Số '+d[1]+' có tất cả là:\n'+b+' × '+k+' = '+T+' ('+d[2]+')\nĐáp số: '+T+' '+d[2]+'.',_sp:'@img:th3_mang:'+d[0]+':'+k+':'+b,sim:{id:'th3_mang',v:{moi:b,hang:k,vat:d[4],chia:0}}}}
  if(ki===1)return {q:tn+' có '+T+' '+d[1]+', chia đều vào '+b+' '+dc[1]+' (như hình). Hỏi mỗi '+dc[1]+' có bao nhiêu '+d[1]+'?',a:k+' '+d[2],n:k,fm:x=>x+' '+d[2],g:'Số '+d[1]+' ở mỗi '+dc[1]+' là:\n'+T+' : '+b+' = '+k+' ('+d[2]+')\nĐáp số: '+k+' '+d[2]+'.',_sp:'@img:th3_chiadu:'+d[0]+':'+T+':'+b+':'+dc[0]+':het',sim:{id:'th3_chiadeu',v:{tong:T,so:b,kieu:0,vat:d[4]}}};
  return {q:'Có '+T+' '+d[1]+', xếp vào các '+dc[1]+', mỗi '+dc[1]+' '+b+' '+d[2]+' (như hình). Hỏi xếp được bao nhiêu '+dc[1]+'?',a:k+' '+dc[1],n:k,fm:x=>x+' '+dc[1],g:'Số '+dc[1]+' xếp được là:\n'+T+' : '+b+' = '+k+' ('+dc[1]+')\nĐáp số: '+k+' '+dc[1]+'.',_sp:'@img:th3_chiadu:'+d[0]+':'+T+':m'+b+':'+dc[0]+':'+dc[1],sim:{id:'th3_chiadeu',v:{tong:T,so:b,kieu:1,vat:d[4]}}}}})});

/* ===== 2) Bài 13 – Tìm thành phần trong phép nhân, phép chia (bài toán có hình) ===== */
them(3,13,{id:'th3_timtpnc',ten:'Tìm số bị chia, số chia, thừa số – bài toán có hình',muc:2,gen(){const d=P(DV.filter(x=>x[0]!=='banh')),dc=P(d[3]),b=R(2,9),k=R(2,9),T=b*k,tn=P(TEN),ki=R(0,2);
 if(ki===0){const img=b<=5&&['lo','hop','tui','ro','dia'].includes(dc[0])?'@img:b06_nhom:'+dc[0]+':'+d[0]+':'+b+':'+k:'@img:th3_mang:'+d[0]+':'+k+':'+b;
  return {q:tn+' có một số '+d[1]+', chia đều vào '+k+' '+dc[1]+' thì mỗi '+dc[1]+' có '+b+' '+d[2]+' (như hình). Hỏi '+tn+' có bao nhiêu '+d[1]+'?',a:T+' '+d[2],n:T,fm:x=>x+' '+d[2],g:'Gọi số '+d[1]+' là ?, ta có: ? : '+k+' = '+b+'\nMuốn tìm số bị chia, ta lấy thương nhân với số chia: '+b+' × '+k+' = '+T+'\nĐáp số: '+T+' '+d[2]+'.',_sp:img,sim:{id:'th3_mang',v:{moi:b,hang:k,vat:d[4],chia:0}}}}
 if(ki===1)return {q:tn+' có '+T+' '+d[1]+', xếp vào các '+dc[1]+', mỗi '+dc[1]+' '+b+' '+d[2]+'. Hỏi '+tn+' xếp được mấy '+dc[1]+'? (Tìm số chia: '+T+' : ? = '+b+')',a:k+' '+dc[1],n:k,fm:x=>x+' '+dc[1],g:'Ta có '+T+' : ? = '+b+'\nMuốn tìm số chia, ta lấy số bị chia chia cho thương: '+T+' : '+b+' = '+k+'\nĐáp số: '+k+' '+dc[1]+'.',_sp:'@img:th3_chiadu:'+d[0]+':'+T+':m'+b+':'+dc[0]+':'+dc[1],sim:{id:'th3_chiadeu',v:{tong:T,so:b,kieu:1,vat:d[4]}}};
 return {q:'Mỗi '+dc[1]+' có '+b+' '+d[2]+' '+d[1].split(' ').slice(1).join(' ')+'. Có tất cả '+T+' '+d[1]+' thì cần mấy '+dc[1]+'? (Tìm thừa số: ? × '+b+' = '+T+')',a:k+' '+dc[1],n:k,fm:x=>x+' '+dc[1],g:'Ta có ? × '+b+' = '+T+'\nMuốn tìm thừa số, ta lấy tích chia cho thừa số kia: '+T+' : '+b+' = '+k+'\nĐáp số: '+k+' '+dc[1]+'.',_sp:'@img:th3_chiadu:'+d[0]+':'+T+':m'+b+':'+dc[0]+':'+dc[1],sim:{id:'th3_chiadeu',v:{tong:T,so:b,kieu:1,vat:d[4]}}}}});

/* ===== 3) Bài 14 – Một phần mấy của một hình ===== */
const DOCPS=['','','hai','ba','tư','năm','sáu','bảy','tám','chín'];
them(3,14,{id:'th3_motphan_hinh',ten:'Một phần mấy – nhận biết phần đã tô màu trên hình',muc:1,gen(){const n=R(2,9),ki=R(0,1);
 if(ki===0){const h=P(['tron','hcn']);const sai=TRON([2,3,4,5,6,8].filter(x=>x!==n)).slice(0,2);const tn=P(TEN),vt0=h==='tron'?P(['chiếc bánh hình tròn','tấm bìa hình tròn','chiếc đĩa giấy hình tròn']):P(['tấm bìa hình chữ nhật','thanh sô-cô-la','mảnh giấy hình chữ nhật']);return {q:tn+' chia '+vt0+' thành các phần bằng nhau rồi tô màu như hình. '+tn+' đã tô màu một phần mấy của '+vt0.split(' hình')[0]+'?',a:'1/'+n,opts:['1/'+n,'1/'+(n+1),'1/'+sai[0],'1/'+sai[1]].filter((x,i,a)=>a.indexOf(x)===i),
  g:'Hình được chia thành '+n+' phần bằng nhau, tô màu 1 phần.\nĐã tô màu 1/'+n+' hình (một phần '+DOCPS[n]+').',_sp:'@img:s6_hinhps:'+h+':1x'+n+'=1:nhan=0',sim:{id:'th3_motphan',v:{so_phan:n,hinh:h==='tron'?0:1,to:1}}}}
 const K=[2,3,4,5,6,8].filter(x=>x!==n);const cs=[];const dung=[P(['tron','hcn',n===4||n===9?'vuong':'hcn']),n,1];cs.push(dung);
 const kh=TRON([[P(['tron','hcn']),P(K),1],[P(['tron','hcn']),n,2],[P(['tron','hcn']),P(K),1],['vuong',4,1],['tron',n===6?8:6,1]]).filter(z=>!(z[1]===n&&z[2]===1));
 for(const z of kh){if(cs.length>=4)break;if(!cs.some(c=>c[0]===z[0]&&c[1]===z[1]&&c[2]===z[2]))cs.push(z)}const ds=TRON(cs),vt='ABCD'[ds.indexOf(dung)];
 return {q:'Bạn '+P(TEN)+' tô màu các hình dưới đây (mỗi hình được chia thành các phần bằng nhau). Hình nào đã tô màu 1/'+n+' hình?',a:vt,opts:['A','B','C','D'].slice(0,ds.length),g:'Hình '+vt+' được chia thành '+n+' phần bằng nhau và tô màu 1 phần nên đã tô màu 1/'+n+' hình.',_sp:'@img:th3_dsps:'+ds.map(z=>z.join('-')).join(','),sim:{id:'th3_motphan',v:{so_phan:n,hinh:dung[0]==='tron'?0:dung[0]==='hcn'?1:2,to:1}}}}});

/* ===== 4) Bài 14 – Tìm một phần mấy của một nhóm đồ vật ===== */
them(3,14,{id:'th3_motphan_nhom',ten:'Tìm một phần mấy của một số – nhóm đồ vật',muc:2,gen(){const d=P(DV),n=R(2,9),k=R(2,Math.min(9,Math.floor(60/n))),T=n*k,tn=P(TEN),ki=R(0,2);
 const q=ki===0?'Có '+T+' '+d[1]+' (như hình). 1/'+n+' số '+d[1]+' là bao nhiêu '+d[2]+'?':ki===1?tn+' có '+T+' '+d[1]+', '+tn+' cho em 1/'+n+' số '+d[1]+' đó. Hỏi '+tn+' cho em bao nhiêu '+d[1]+'?':'Chia '+T+' '+d[1]+' thành '+n+' phần bằng nhau. Mỗi phần có bao nhiêu '+d[1]+'? (Tìm 1/'+n+' của '+T+'.)';
 return {q,a:k+' '+d[2],n:k,fm:x=>x+' '+d[2],g:'1/'+n+' của '+T+' '+d[2]+' là:\n'+T+' : '+n+' = '+k+' ('+d[2]+')\nĐáp số: '+k+' '+d[2]+'.',_sp:'@img:th3_motphan:'+d[0]+':'+T+':'+n,sim:{id:'th3_motphan_nhom',v:{tong:T,so_phan:n,vat:d[4]}}}}});

/* ===== 5) Bài 16 – Trung điểm của đoạn thẳng trên thước ===== */
them(3,16,{id:'th3_trungdiem_thuoc',ten:'Trung điểm của đoạn thẳng – đọc trên thước',muc:2,gen(){const a=R(0,8),L2=R(1,Math.min(6,Math.floor((18-a)/2))),b=a+2*L2,m=a+L2,ki=R(0,2),tn=P(TEN),vd=P(['đoạn thẳng AB','sợi dây AB','que tính AB','băng giấy AB']),dt=tn+' đặt '+vd+' lên thước như hình. ';const img='@img:th3_thuoc:'+a*10+':'+b*10+':doan:A-B',sim={id:'th3_trungdiem',v:{dau:a,do_dai:b-a}};
 if(ki===0)return {q:dt+'Trung điểm M của '+vd+' ở vạch số mấy của thước?',a:'vạch '+m,n:m,fm:x=>'vạch '+x,g:'A ở vạch '+a+', B ở vạch '+b+' nên AB = '+b+' − '+a+' = '+(b-a)+' (cm).\nAM = '+(b-a)+' : 2 = '+L2+' (cm), nên M ở vạch '+a+' + '+L2+' = '+m+'.',_sp:img,sim};
 if(ki===1)return {q:dt+'M là trung điểm của AB. Đoạn AM dài bao nhiêu xăng-ti-mét?',a:L2+' cm',n:L2,fm:x=>x+' cm',g:'AB = '+b+' − '+a+' = '+(b-a)+' (cm).\nAM = AB : 2 = '+(b-a)+' : 2 = '+L2+' (cm).',_sp:img,sim};
 const x=P([m,m,m-1,m+1].filter(t=>t>a&&t<b)),ok=x===m;return {q:dt+'Điểm M ở vạch '+x+' của thước. M có phải là trung điểm của AB không?',a:ok?'Có':'Không',opts:['Có','Không'],g:'AM = '+x+' − '+a+' = '+(x-a)+' cm, MB = '+b+' − '+x+' = '+(b-x)+' cm.\n'+(ok?'AM = MB nên M là trung điểm của AB.':'AM ≠ MB nên M không phải trung điểm của AB.'),_sp:img,sim}}});

/* ===== 6) Bài 17 – Bán kính, đường kính: đi theo các đường kính ===== */
const CON=['Bọ ngựa','Chú kiến','Ốc sên','Chú ong','Con sâu','Bọ rùa','Chú dế','Con nhện','Chú chuồn chuồn','Con cánh cam'];
them(3,17,{id:'th3_tron_duong',ten:'Hình tròn – đi theo các đường kính (bán kính, đường kính)',muc:2,gen(){const n=R(2,4),r=R(2,9),c=P(CON),ki=[0,0,1,2][R(0,3)],LB='ABCDE';const img='@img:th3_vongtron:'+n+':'+r+' cm',sim={id:'th3_tron',v:{ban_kinh:r,so_hinh:n}};
 if(ki===0){const j=R(1,n);return {q:c+' bò từ A theo các đường kính của các hình tròn bằng nhau đến điểm '+LB[j]+' (như hình). Biết bán kính mỗi hình tròn là '+r+' cm. Hỏi '+c.toLowerCase()+' đã bò bao nhiêu xăng-ti-mét?',a:j*2*r+' cm',n:j*2*r,fm:x=>x+' cm',g:'Đường kính mỗi hình tròn là: '+r+' × 2 = '+2*r+' (cm)\n'+c+' đã bò qua '+j+' đường kính: '+2*r+' × '+j+' = '+j*2*r+' (cm)\nĐáp số: '+j*2*r+' cm.',_sp:img,sim}}
 if(ki===1)return {q:'Có '+n+' hình tròn bằng nhau xếp liền nhau như hình, bán kính mỗi hình là '+r+' cm. '+c+' bò từ A đến '+LB[1]+' theo đường kính của hình tròn thứ nhất. Đoạn thẳng A'+LB[1]+' dài bao nhiêu xăng-ti-mét?',a:2*r+' cm',n:2*r,fm:x=>x+' cm',g:'Đường kính dài gấp 2 lần bán kính: '+r+' × 2 = '+2*r+' (cm).',_sp:img,sim};
 return {q:c+' bò theo đoạn thẳng A'+LB[n]+' trong hình dài '+2*r*n+' cm và đi qua đường kính của '+n+' hình tròn bằng nhau. Bán kính mỗi hình tròn dài bao nhiêu xăng-ti-mét?',a:r+' cm',n:r,fm:x=>x+' cm',g:'Đường kính mỗi hình tròn: '+2*r*n+' : '+n+' = '+2*r+' (cm)\nBán kính: '+2*r+' : 2 = '+r+' (cm).',_sp:'@img:th3_vongtron:'+n+':? cm',sim}}});

/* ===== 7) Bài 25 – Phép chia có dư bằng hình ===== */
them(3,25,{id:'th3_chiadu_tranh',ten:'Phép chia có dư – chia đều đồ vật (có hình)',muc:2,gen(){const d=P(DV),dc=P(d[3]),b=R(2,6),q=R(1,Math.min(9,Math.floor((60-b+1)/b))),r=R(1,b-1),T=b*q+r,tn=P(TEN),ki=R(0,2);
 const base=tn+' chia đều '+T+' '+d[1]+' vào '+b+' '+dc[1]+' (như hình). ',img='@img:th3_chiadu:'+d[0]+':'+T+':'+b+':'+dc[0],sim={id:'th3_chiadeu',v:{tong:T,so:b,kieu:0,vat:d[4]}},g='Ta có '+T+' : '+b+' = '+q+' (dư '+r+').\nMỗi '+dc[1]+' có '+q+' '+d[2]+', còn thừa '+r+' '+d[2]+'.';
 if(ki===0)return {q:base+'Hỏi mỗi '+dc[1]+' có nhiều nhất bao nhiêu '+d[1]+'?',a:q+' '+d[2],n:q,fm:x=>x+' '+d[2],g,_sp:img,sim};
 if(ki===1)return {q:base+'Hỏi còn thừa bao nhiêu '+d[1]+'?',a:r+' '+d[2],n:r,fm:x=>x+' '+d[2],g,_sp:img,sim};
 const A='Mỗi '+dc[1]+' '+q+' '+d[2]+', thừa '+r+' '+d[2];return {q:base+'Mỗi '+dc[1]+' có nhiều nhất bao nhiêu '+d[1]+' và còn thừa mấy '+d[1]+'?',a:A,opts:[A,'Mỗi '+dc[1]+' '+(q+1)+' '+d[2]+', thừa '+r+' '+d[2],'Mỗi '+dc[1]+' '+q+' '+d[2]+', thừa '+(r+b)+' '+d[2],'Mỗi '+dc[1]+' '+r+' '+d[2]+', thừa '+q+' '+d[2]],g,_sp:img,sim}}});

/* ===== 8) Bài 25 – Cần ít nhất bao nhiêu (phép chia có dư, vận dụng) ===== */
const ITN=[['hs','học sinh','bạn','ban','bàn',[2,3]],['hs','học sinh','bạn','xe','xe',[4,5,6,7,8,9]],['hs','khách','người','thuyen','thuyền',[4,5,6,8]],['cam','quả cam','quả','hop','hộp',[4,5,6]],['banh','cái bánh','cái','hop','hộp',[4,6,8]],['bi','viên bi','viên','tui','túi',[5,6,8]]];
them(3,25,{id:'th3_chiadu_itnhat',ten:'Phép chia có dư – cần ít nhất bao nhiêu (có hình)',muc:3,gen(){const c=P(ITN),m=P(c[5]);let q=R(2,Math.min(9,Math.floor(48/m))),r=R(1,m-1);const T=m*q+r;if(c[1]==='học sinh'&&T<20)return null;const ng=c[1]==='học sinh'?'Lớp '+P(['3A','3B','3C','3D'])+' có '+T+' '+c[1]:c[4]==='thuyền'?'Có '+T+' '+c[1]+' đi tham quan':'Có '+T+' '+c[1];
 const q2=c[0]==='hs'?ng+', mỗi '+c[4]+(c[4]==='bàn'?' ngồi được':' chở được')+' nhiều nhất '+m+' '+c[2]+'. Hỏi cần ít nhất bao nhiêu '+c[4]+' để có chỗ cho tất cả?':ng+', xếp vào các '+c[4]+', mỗi '+c[4]+' '+m+' '+c[2]+'. Hỏi cần ít nhất bao nhiêu '+c[4]+' để xếp hết?';
 return {q:q2,a:(q+1)+' '+c[4],n:q+1,fm:x=>x+' '+c[4],g:'Ta có '+T+' : '+m+' = '+q+' (dư '+r+').\n'+q+' '+c[4]+' chứa '+q*m+' '+c[2]+', còn '+r+' '+c[2]+' cần thêm 1 '+c[4]+'.\nCần ít nhất: '+q+' + 1 = '+(q+1)+' ('+c[4]+')\nĐáp số: '+(q+1)+' '+c[4]+'.',_sp:'@img:th3_chiadu:'+c[0]+':'+T+':m'+m+':'+c[3]+':'+c[4],sim:{id:'th3_chiadeu',v:{tong:T,so:m,kieu:1,vat:c[0]==='cam'?0:4}}}}});

/* ===== 9) Bài 24 – Gấp một số lên một số lần (sơ đồ) ; Bài 27 – Giảm một số đi một số lần ===== */
const GAP=[['Hộp nhỏ','Hộp to','Hộp nhỏ có','hộp to có','cái kẹo','hộp nhỏ'],['Bình','Mai','Bình có','Mai có','viên bi','số bi của Bình'],['Thùng nhỏ','Thùng to','Thùng nhỏ đựng','thùng to đựng','l nước','thùng nhỏ'],['Cuộn đỏ','Cuộn xanh','Cuộn dây đỏ dài','cuộn dây xanh dài','m','cuộn dây đỏ'],['Sáng','Chiều','Buổi sáng cửa hàng bán được','buổi chiều cửa hàng bán được','quyển vở','buổi sáng']];
them(3,24,{id:'th3_gap_sodo',ten:'Gấp một số lên một số lần – bài toán có sơ đồ',muc:2,gen(){const c=P(GAP),k=R(2,9),a=R(2,Math.min(12,Math.floor(100/k))),T=a*k;const dv=c[4];
 return {q:c[2]+' '+a+' '+dv+', '+c[3]+' gấp '+k+' lần '+c[5]+'. Hỏi '+c[3]+' bao nhiêu '+dv+'? (Xem sơ đồ.)',a:T+' '+dv,n:T,fm:x=>x+' '+dv,g:'Muốn gấp một số lên nhiều lần, ta lấy số đó nhân với số lần.\n'+a+' × '+k+' = '+T+' ('+dv+')\nĐáp số: '+T+' '+dv+'.',_sp:'@img:th3_sodo:gap:'+a+' '+dv+':'+k+':'+c[0]+':'+c[1],sim:{id:'th3_gap',v:{a,k,kieu:0}}}}});
const GIAM=[['Lúc đầu','Lúc sau','con thỏ'],['Buổi sáng','Buổi chiều','quả bóng bay'],['Tuần trước','Tuần này','cây hoa'],['Năm ngoái','Năm nay','con gà'],['Lúc đầu','Lúc sau','quả cam']];
them(3,27,{id:'th3_giam_sodo',ten:'Giảm một số đi một số lần – bài toán có sơ đồ',muc:2,gen(){const c=P(GIAM),k=R(2,9),x=R(2,Math.min(12,Math.floor(100/k))),a=x*k;
 return {q:c[0]+' có '+a+' '+c[2]+'. '+c[1]+' số '+c[2]+' giảm đi '+k+' lần so với '+c[0].toLowerCase()+'. Hỏi '+c[1].toLowerCase()+' có bao nhiêu '+c[2]+'? (Xem sơ đồ.)',a:x+' '+c[2].split(' ')[0],n:x,fm:t=>t+' '+c[2].split(' ')[0],g:'Muốn giảm một số đi nhiều lần, ta chia số đó cho số lần.\n'+a+' : '+k+' = '+x+' ('+c[2]+')\nĐáp số: '+x+' '+c[2]+'.',_sp:'@img:th3_sodo:giam:'+a+' '+c[2].split(' ')[0]+':'+k+':'+c[0]+':'+c[1],sim:{id:'th3_gap',v:{a,k,kieu:1}}}}});

/* ===== 10) Bài 39 – So sánh số lớn gấp mấy lần số bé (sơ đồ) ===== */
const MAYLAN=[['Lợn','con lợn','Gà','con gà','kg','cân nặng',[2,4,100]],['Tòa nhà','tòa nhà','Cây cau','cây cau','m','cao',[4,9,90]],['Đoạn AB','đoạn thẳng AB','Đoạn CD','đoạn thẳng CD','cm','dài',[2,12,100]],['Bố','bố','Con','con','tuổi','',[4,9,60]],['Bao gạo','bao gạo','Túi gạo','túi gạo','kg','cân nặng',[2,10,50]],['Can to','can to','Can nhỏ','can nhỏ','l','đựng',[2,5,50]]];
them(3,39,{id:'th3_maylan_sodo',ten:'Số lớn gấp mấy lần số bé – bài toán có sơ đồ',muc:2,gen(){const c=P(MAYLAN),k=R(2,9),b=R(c[6][0],c[6][1]),L=b*k;if(L>c[6][2]||(c[4]==='tuổi'&&L<24))return null;const ki=R(0,1);
 const ct=c[4]==='tuổi'?'Bố '+L+' tuổi, con '+b+' tuổi. ':c[1]+(c[5]?' '+c[5]+' ':' ')+L+' '+c[4]+', '+c[3]+(c[5]?' '+c[5]+' ':' ')+b+' '+c[4]+'. ';const ctu=ct.charAt(0).toUpperCase()+ct.slice(1);
 const img='@img:th3_sodo:maylan:'+c[0]+':'+L+' '+c[4]+':'+c[2]+':'+b+' '+c[4]+':'+k,sim={id:'th3_maylan',v:{lon:L,be:b}};
 if(ki===0)return {q:ctu+'Hỏi '+(c[4]==='tuổi'?'tuổi bố gấp mấy lần tuổi con':c[1]+(c[5]?' '+c[5]:'')+' gấp mấy lần '+c[3])+'?',a:k+' lần',n:k,fm:x=>x+' lần',g:'Muốn tìm số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé.\n'+L+' : '+b+' = '+k+' (lần)\nĐáp số: '+k+' lần.',_sp:img,sim};
 return {q:ctu+'Hỏi '+(c[4]==='tuổi'?'tuổi con bằng một phần mấy tuổi bố':c[3]+(c[5]?' '+c[5]:'')+' bằng một phần mấy '+c[1])+'?',a:'1/'+k,opts:['1/'+k,'1/'+(k+1),'1/'+(k===2?4:k-1),'1/'+b].filter((x,i,a)=>a.indexOf(x)===i),g:L+' : '+b+' = '+k+'\nVậy số bé bằng 1/'+k+' số lớn.',_sp:img+':phan',sim}}});

/* ===== 11) Bài 30 – Đo độ dài bằng thước mi-li-mét ===== */
const VTHUOC=[['but','Chiếc bút chì'],['sau','Con sâu'],['kep','Cái kẹp giấy'],['thanh','Thanh gỗ']];
them(3,30,{id:'th3_mm_thuoc',ten:'Mi-li-mét – đo độ dài đồ vật trên thước',muc:1,gen(){const v=P(VTHUOC),a=P([0,0,10,20,30]),dmax=v[0]==='kep'?60:v[0]==='sau'?70:150,d=R(v[0]==='kep'?20:12,Math.min(dmax,170-a)),ki=R(0,1);if(d%10===0&&R(0,1))return null;
 const img='@img:th3_thuoc:'+a+':'+(a+d)+':'+v[0],sim={id:'th3_thuocmm',v:{do_dai:d,dau:a}},tn=P(TEN),vt=a?'đặt từ vạch '+a/10+' cm của thước':'đặt ở vạch 0 của thước',dd=tn+' đo '+v[1].toLowerCase()+': '+v[1].toLowerCase()+' được '+vt+' (như hình). ';
 if(ki===0)return {q:dd+v[1]+' dài bao nhiêu mi-li-mét?',a:d+' mm',n:d,fm:x=>x+' mm',g:'Đầu '+v[1].toLowerCase()+' ở vạch '+a+' mm, đầu kia ở vạch '+(a+d)+' mm.\nĐộ dài: '+(a+d)+' − '+a+' = '+d+' (mm).',_sp:img,sim};
 const cm=Math.floor(d/10),mm=d%10;if(!mm||!cm)return null;return {q:dd+v[1]+' dài mấy xăng-ti-mét mấy mi-li-mét?',a:cm+' cm '+mm+' mm',opts:[cm+' cm '+mm+' mm',(cm+1)+' cm '+mm+' mm',mm+' cm '+cm+' mm',cm+' cm '+((mm+5)%10)+' mm'].filter((x,i,a)=>a.indexOf(x)===i),g:'Độ dài: '+(a+d)+' − '+a+' = '+d+' (mm).\n'+d+' mm = '+cm+' cm '+mm+' mm (vì 10 mm = 1 cm).',_sp:img,sim}}});

/* ===== 12) Bài 31 – Gam: cân đĩa, cân đồng hồ ===== */
const NGC=['Mẹ','Bà','Bố','Cô bán hàng','Chú','Bác','Lan','Minh','Hà','Nam','Ông','Cô giáo','Chị Mai','Anh Tuấn','Bạn Hoa','Bạn Khôi'];
const VCAN=[['tui','Túi đường'],['hop','Hộp bánh'],['dua','Quả dưa'],['goi','Gói muối'],['sach','Chồng sách'],['cam','Chùm cam'],['banh','Chiếc bánh']];
const QCAN=[500,200,100,50,20,10,5,2,1];
them(3,31,{id:'th3_gam_can',ten:'Gam – đọc cân đĩa, cân đồng hồ',muc:1,gen(){const v=P(VCAN),ki=R(0,2),ng=P(NGC);
 if(ki<2){const n=R(2,4);let qs=[];for(let t=0;t<20&&qs.length<n;t++){const x=P(QCAN);if(qs.filter(y=>y===x).length<2)qs.push(x)}qs.sort((a,b)=>b-a);const S=qs.reduce((a,b)=>a+b,0);if(S>1000||S<10)return null;
  const img='@img:th3_can:'+v[0]+':'+qs.map(x=>x+' g').join(',')+':?';
  if(ki===0)return {q:ng+' đặt '+v[1].toLowerCase()+' lên cân đĩa, cân thăng bằng (như hình). '+v[1]+' cân nặng bao nhiêu gam?',a:S+' g',n:S,fm:x=>x+' g',g:'Cân thăng bằng nên cân nặng của '+v[1].toLowerCase()+' bằng tổng các quả cân:\n'+qs.join(' + ')+' = '+S+' (g)',_sp:img,sim:{id:'th3_can',v:{vat:S}}};
  const y=R(2,Math.floor((1000-S)/10))*5;if(S+y>1000)return null;return {q:ng+' cân '+v[1].toLowerCase()+' bằng cân đĩa (như hình). Một gói kẹo nặng '+y+' g. Hỏi '+v[1].toLowerCase()+' và gói kẹo nặng tất cả bao nhiêu gam?',a:(S+y)+' g',n:S+y,fm:x=>x+' g',g:v[1]+' nặng: '+qs.join(' + ')+' = '+S+' (g)\nCả hai nặng: '+S+' + '+y+' = '+(S+y)+' (g)\nĐáp số: '+(S+y)+' g.',_sp:img,sim:{id:'th3_can',v:{vat:S}}}}
 const g=R(2,19)*50;return {q:ng+' đặt '+v[1].toLowerCase()+' lên cân đồng hồ (như hình). '+v[1]+' cân nặng bao nhiêu gam?',a:g+' g',n:g,fm:x=>x+' g',g:'Kim cân chỉ vạch '+g+' g (mỗi vạch nhỏ 50 g).\n'+v[1]+' nặng '+g+' g.',_sp:'@img:can:dongho:'+g+':1000:g',sim:{id:'th3_can',v:{vat:g}}}}});

/* ===== 13) Bài 32 – Mi-li-lít: rót nước, đọc vạch ===== */
them(3,32,{id:'th3_ml_rot',ten:'Mi-li-lít – rót nước sang các cốc, đọc vạch chia',muc:2,gen(){const ki=R(0,2),TENB=TEN.filter(x=>x!=='Bình'),CL=(c,n)=>Array(n).fill(c).join(' + ');
 if(ki===0){const c=P([100,150,200,250,300]),n=R(2,4),T=c*n;if(T>1000)return null;return {q:P(TENB)+' rót hết nước trong bình sang '+n+' cốc như nhau thì được như hình, mỗi cốc '+c+' ml. Hỏi lúc đầu trong bình có bao nhiêu mi-li-lít nước?',a:so(T)+' ml',n:T,fm:x=>so(x)+' ml',g:'Lượng nước trong bình là:\n'+CL(c,n)+' = '+T+' (ml)\nĐáp số: '+so(T)+' ml.',_sp:'@img:th3_binh:rot:? ml:'+Array(n).fill(c).join(','),sim:{id:'th3_rot',v:{nuoc:T,coc:c,so_coc:n}}}}
 if(ki===1){const V=P([500,800,1000,1000]),c=P([100,150,200,250]),n=R(2,3);if(c*n>=V)return null;return {q:'Bình có '+so(V)+' ml nước. '+P(TENB)+' rót nước từ bình sang '+n+' cốc, mỗi cốc '+c+' ml (như hình). Hỏi trong bình còn lại bao nhiêu mi-li-lít nước?',a:(V-c*n)+' ml',n:V-c*n,fm:x=>x+' ml',g:'Lượng nước đã rót ra: '+CL(c,n)+' = '+c*n+' (ml)\nTrong bình còn lại: '+so(V)+' − '+c*n+' = '+(V-c*n)+' (ml)\nĐáp số: '+(V-c*n)+' ml.',_sp:'@img:th3_binh:rot:'+so(V)+' ml:'+Array(n).fill(c).join(','),sim:{id:'th3_rot',v:{nuoc:V,coc:c,so_coc:n}}}}
 const mx=P([500,1000]),st=mx===500?50:100;let vs=[];while(vs.length<3){const x=R(1,mx/st-1)*st;if(!vs.includes(x))vs.push(x)}const hoi=R(0,1),lb='ABC';
 if(hoi===0){const i=R(0,2);return {q:'Bạn '+P(TEN)+' rót nước vào ba cốc có vạch chia mi-li-lít như hình. Cốc '+lb[i]+' có bao nhiêu mi-li-lít nước?',a:vs[i]+' ml',n:vs[i],fm:x=>x+' ml',g:'Mực nước ở cốc '+lb[i]+' ngang vạch '+vs[i]+' ml.',_sp:'@img:th3_binh:'+vs.map(x=>x+'/'+mx).join(',')}}
 const im=vs.indexOf(Math.max(...vs)),ia=vs.indexOf(Math.min(...vs)),nh=R(0,1);return {q:'Bạn '+P(TEN)+' rót nước vào ba cốc có vạch chia mi-li-lít như hình. Cốc nào đựng '+(nh?'nhiều':'ít')+' nước nhất?',a:'Cốc '+lb[nh?im:ia],opts:['Cốc A','Cốc B','Cốc C'],g:'Cốc A: '+vs[0]+' ml, cốc B: '+vs[1]+' ml, cốc C: '+vs[2]+' ml.\nCốc '+lb[nh?im:ia]+' đựng '+(nh?'nhiều':'ít')+' nước nhất.',_sp:'@img:th3_binh:'+vs.map(x=>x+'/'+mx).join(',')}}});

/* ===== 14) Bài 33 – Nhiệt độ: đọc nhiệt kế, so sánh ===== */
const DIA=[['Hà Nội','Sa Pa','Huế'],['Đà Nẵng','Lào Cai','Cần Thơ'],['Hải Phòng','Đà Lạt','Vinh'],['Sáng','Trưa','Tối']];
them(3,33,{id:'th3_nhietke_doc',ten:'Nhiệt độ – đọc nhiệt kế, so sánh nhiệt độ',muc:1,gen(){const ki=R(0,2);
 const ngay='Ngày '+R(1,28)+' tháng '+R(1,12)+', ';if(ki===0){const t=R(5,45);return {q:ngay+'lúc '+R(6,17)+' giờ, nhiệt kế đo nhiệt độ '+P(['trong phòng học','ngoài sân trường','trong vườn','ở hành lang','trong nhà','ngoài ban công'])+' chỉ như hình. Nhiệt kế chỉ bao nhiêu độ C?',a:t+' °C',n:t,fm:x=>x+' °C',g:'Đỉnh cột chất lỏng ngang vạch '+t+'. Nhiệt kế chỉ '+t+' °C.',_sp:'@img:th3_nhietke:'+t,sim:{id:'th3_nhietke',v:{nhiet_do:t,t2:t}}}}
 const D=P(DIA);let t=[];while(t.length<3){const x=R(8,38);if(!t.includes(x))t.push(x)}if(D[0]==='Sáng'){const z=t.slice().sort((a,b)=>a-b);t=[z[1],z[2],z[0]]}const img='@img:th3_nhietke:'+t.join(',')+':'+D.join(',');const tc=ngay+(D[0]==='Sáng'?'nhiệt độ không khí vào buổi sáng, trưa, tối':'nhiệt độ không khí cùng một thời điểm ở ba nơi');
 if(ki===1){const cao=R(0,1),i=t.indexOf(cao?Math.max(...t):Math.min(...t));return {q:tc+' được cho bởi các nhiệt kế như hình. '+(D[0]==='Sáng'?'Buổi':'Nơi')+' nào có nhiệt độ '+(cao?'cao':'thấp')+' nhất?',a:D[i],opts:D.slice(),g:D.map((x,j)=>x+': '+t[j]+' °C').join('; ')+'.\n'+D[i]+' có nhiệt độ '+(cao?'cao':'thấp')+' nhất.',_sp:img,sim:{id:'th3_nhietke',v:{nhiet_do:t[0],t2:t[1]}}}}
 const [i,j]=TRON([0,1,2]).slice(0,2),[a,b]=t[i]>t[j]?[i,j]:[j,i],NO=x=>D[0]==='Sáng'?'buổi '+D[x].toLowerCase():'ở '+D[x];return {q:tc+' được cho bởi các nhiệt kế như hình. Nhiệt độ '+NO(a)+' cao hơn '+NO(b)+' bao nhiêu độ C?',a:(t[a]-t[b])+' °C',n:t[a]-t[b],fm:x=>x+' °C',g:D[a]+': '+t[a]+' °C, '+D[b]+': '+t[b]+' °C.\n'+t[a]+' − '+t[b]+' = '+(t[a]-t[b])+' (°C)',_sp:img,sim:{id:'th3_nhietke',v:{nhiet_do:t[a],t2:t[b]}}}}});

/* ===== 15) Bài 48, 61 – Làm tròn số trên tia số ===== */
const LT=(lo,hi,dsH,bai,id,ten)=>them(3,bai,{id,ten,muc:2,gen(){const h=P(dsH),b=[10,100,1000,10000][h],n=R(lo,hi);if(n%b===0)return null;const kq=Math.round(n/b)*b,tenh=['chục','trăm','nghìn','chục nghìn'][h],sau=['đơn vị','chục','trăm','nghìn'][h],cs=Math.floor(n/(b/10))%10;
 return {q:'Quan sát tia số (như hình). Làm tròn số '+so(n)+' đến hàng '+tenh+' ta được số nào?',a:so(kq),n:kq,fm:so,opts:[kq,kq===Math.floor(n/b)*b?kq+b:kq-b,Math.floor(n/(b/10))*(b/10),Math.round(n/(b*10))*b*10,kq===Math.floor(n/b)*b?kq-b:kq+b,Math.ceil(n/(b/10))*(b/10),kq+2*b].filter((x,i,a)=>x>0&&x<=100000&&a.indexOf(x)===i).slice(0,4).map(so),
  g:'Chữ số hàng '+sau+' của '+so(n)+' là '+cs+(cs<5?' (bé hơn 5) nên làm tròn xuống':' (từ 5 trở lên) nên làm tròn lên')+'.\n'+so(n)+' làm tròn đến hàng '+tenh+' được '+so(kq)+'.',_sp:'@img:th3_lamtron:'+n+':'+b,sim:{id:'th3_lamtron',v:{so:n,hang:h}}}}});
LT(1001,9999,[0,1],48,'th3_lamtron_ts','Làm tròn số đến hàng chục, hàng trăm – dùng tia số');
LT(10001,99999,[2,3],61,'th3_lamtron_ts5','Làm tròn số đến hàng nghìn, hàng chục nghìn – dùng tia số');

/* ===== 16) Bài 66 – Xem đồng hồ: thời gian bắt đầu, kết thúc ===== */
const VIEC=['làm bài tập','đọc truyện','tưới cây','tập thể dục','nấu cơm','quét nhà','luyện viết','chơi cờ'];
const GIO=(h,m)=>(h%12===0?12:h%12)+' giờ'+(m?' '+m+' phút':'')+(h<11?' sáng':h<13?' trưa':h<18?' chiều':' tối');
them(3,66,{id:'th3_thoigian',ten:'Xem đồng hồ – tính thời điểm kết thúc, khoảng thời gian',muc:2,gen(){const sang=R(0,1),h=sang?R(6,10):R(13,16),m=R(0,11)*5,d=R(1,10)*5,tn=P(TEN),vc=P(VIEC),ki=R(0,1),T=h*60+m+d,h2=Math.floor(T/60),m2=T%60,buoi=sang?'buổi sáng':'buổi chiều';
 if(ki===0)return {q:tn+' bắt đầu '+vc+' vào '+buoi+' lúc đồng hồ chỉ như hình. '+tn+' '+vc+' hết '+d+' phút. Hỏi '+tn+' xong lúc mấy giờ?',a:GIO(h2,m2),opts:[GIO(h2,m2),GIO(h2,(m2+5)%60),GIO(h2+1,m2),GIO(h,m)].filter((x,i,a)=>a.indexOf(x)===i),g:'Đồng hồ chỉ '+GIO(h,m)+'.\nThêm '+d+' phút: '+GIO(h,m)+' + '+d+' phút = '+GIO(h2,m2)+'.',_sp:'@img:th3_haidh:'+h+':'+m+':-:Bắt đầu',sim:{id:'th3_dongho',v:{gio:h,phut:m,them:d}}};
 return {q:tn+' '+vc+' vào '+buoi+'. Đồng hồ thứ nhất chỉ lúc bắt đầu, đồng hồ thứ hai chỉ lúc kết thúc (như hình). Hỏi '+tn+' '+vc+' hết bao nhiêu phút?',a:d+' phút',n:d,fm:x=>x+' phút',g:'Bắt đầu: '+GIO(h,m)+'; kết thúc: '+GIO(h2,m2)+'.\nThời gian: '+d+' phút.',_sp:'@img:th3_haidh:'+h+':'+m+':'+h2+':'+m2+':Bắt đầu|Kết thúc',sim:{id:'th3_dongho',v:{gio:h,phut:m,them:d}}}}});

/* ===== 17) Bài 68 – Tiền Việt Nam: đếm tiền, mua hàng ===== */
const MON=[['but','cây bút'],['vo','quyển vở'],['bong','quả bóng'],['keo','gói kẹo'],['banh','hộp bánh'],['sach','quyển truyện']];
them(3,68,{id:'th3_tien_mua',ten:'Tiền Việt Nam – đếm tiền, mua hàng, tiền trả lại',muc:2,gen(){const n=R(2,5);let ds=[];for(let i=0;i<n;i++)ds.push(P([1000,2000,5000,10000,20000,50000]));ds.sort((a,b)=>b-a);const S=ds.reduce((a,b)=>a+b,0);if(S>100000)return null;const tn=P(TEN),ki=R(0,2),mo=P(MON),OT=x=>[x,x+1000,x-1000,x+10000,x-10000,x+2000].filter((y,i,a)=>y>0&&a.indexOf(y)===i).slice(0,4).map(y=>so(y)+' đồng');
 if(ki===0)return {q:tn+' '+P(['có các tờ tiền','có các tờ tiền trong ví','lấy ra các tờ tiền tiết kiệm','được mẹ cho các tờ tiền','đếm các tờ tiền trong hộp bút'])+' như hình. Hỏi '+tn+' có tất cả bao nhiêu tiền?',a:so(S)+' đồng',n:S,fm:x=>so(x)+' đồng',opts:OT(S),g:'Số tiền của '+tn+' là:\n'+ds.map(so).join(' + ')+' = '+so(S)+' (đồng)',_sp:'@img:th3_tien:'+ds.join(','),sim:{id:'th3_tien',v:{gia:Math.max(1000,S-R(1,Math.min(5,S/1000-1))*1000),dua:S}}};
 const G=R(1,S/1000-1)*1000;if(G<1000||G>=S)return null;
 if(ki===1)return {q:tn+' có các tờ tiền như hình, '+tn+' mua một '+mo[1]+' giá '+so(G)+' đồng. Hỏi '+tn+' còn lại bao nhiêu tiền?',a:so(S-G)+' đồng',n:S-G,fm:x=>so(x)+' đồng',opts:OT(S-G),g:'Số tiền '+tn+' có: '+ds.map(so).join(' + ')+' = '+so(S)+' (đồng)\nSố tiền còn lại: '+so(S)+' − '+so(G)+' = '+so(S-G)+' (đồng)\nĐáp số: '+so(S-G)+' đồng.',_sp:'@img:th3_tien:'+ds.join(',')+':'+mo[0]+'='+G,sim:{id:'th3_tien',v:{gia:G,dua:S}}};
 return {q:'Một '+mo[1]+' có giá như hình. '+tn+' đưa cho cô bán hàng các tờ tiền như hình. Hỏi cô bán hàng phải trả lại '+tn+' bao nhiêu tiền?',a:so(S-G)+' đồng',n:S-G,fm:x=>so(x)+' đồng',opts:OT(S-G),g:'Số tiền '+tn+' đưa: '+ds.map(so).join(' + ')+' = '+so(S)+' (đồng)\nTiền trả lại: '+so(S)+' − '+so(G)+' = '+so(S-G)+' (đồng)\nĐáp số: '+so(S-G)+' đồng.',_sp:'@img:th3_tien:'+ds.join(',')+':'+mo[0]+'='+G,sim:{id:'th3_tien',v:{gia:G,dua:S}}}}});

/* ===== 18) Bài 51 – Diện tích bằng cách đếm ô vuông 1 cm² ===== */
const POLY=n=>{const s=new Set(['0,0']);let t=0;while(s.size<n&&t<200){t++;const a=P([...s]).split(',').map(Number),d=P([[1,0],[-1,0],[0,1],[0,-1]]),x=a[0]+d[0],y=a[1]+d[1];if(x>=0&&y>=0&&x<4&&y<4)s.add(x+','+y)}return [...s].sort().join(';')};
them(3,51,{id:'th3_dt_o',ten:'Diện tích – đếm số ô vuông 1 cm²',muc:1,gen(){const na=R(3,9);let nb=R(3,9);const A=POLY(na),B=POLY(nb);const ca=A.split(';').length,cb=B.split(';').length,ki=R(0,2),mo=P(TEN)+' ghép các '+P(['ô giấy màu','miếng bìa','viên gạch nhựa','tấm thẻ','ô vuông giấy'])+' hình vuông, mỗi ô có diện tích 1 cm², thành '+(ki?'hai hình A và B':'hình')+' như hình vẽ. ';
 if(ki===0)return {q:mo+'Hình đó có diện tích bao nhiêu xăng-ti-mét vuông?',a:ca+' cm²',n:ca,fm:x=>x+' cm²',g:'Hình gồm '+ca+' ô vuông 1 cm².\nDiện tích hình là '+ca+' cm².',_sp:'@img:th3_hinho:'+A};
 if(ca===cb)return {q:mo+'So sánh diện tích hình A và hình B.',a:'Bằng nhau',opts:['Bằng nhau','Hình A lớn hơn','Hình B lớn hơn'],g:'Hình A gồm '+ca+' ô vuông, hình B gồm '+cb+' ô vuông.\nDiện tích hai hình bằng nhau ('+ca+' cm²).',_sp:'@img:th3_hinho:'+A+'|'+B};
 if(ki===1)return {q:mo+'Hình nào có diện tích lớn hơn?',a:ca>cb?'Hình A':'Hình B',opts:['Hình A','Hình B','Bằng nhau'],g:'Hình A: '+ca+' cm², hình B: '+cb+' cm².\n'+(ca>cb?'Hình A':'Hình B')+' có diện tích lớn hơn.',_sp:'@img:th3_hinho:'+A+'|'+B};
 const [l,nn]=ca>cb?['A','B']:['B','A'];return {q:mo+'Diện tích hình '+l+' lớn hơn diện tích hình '+nn+' bao nhiêu xăng-ti-mét vuông?',a:Math.abs(ca-cb)+' cm²',n:Math.abs(ca-cb),fm:x=>x+' cm²',g:'Hình A: '+ca+' cm², hình B: '+cb+' cm².\n'+Math.max(ca,cb)+' − '+Math.min(ca,cb)+' = '+Math.abs(ca-cb)+' (cm²)',_sp:'@img:th3_hinho:'+A+'|'+B}}});

/* ===== 19) Bài 52 – Chu vi, diện tích hình chữ nhật, hình vuông trên lưới ô vuông; Bài 50 – chỉ chu vi (chưa học diện tích) ===== */
const CVL=(bai,id,ten,chiCV)=>them(3,bai,{id,ten,muc:1,gen(){const d=R(2,12),r=R(1,Math.min(8,d)),ki=chiCV?1:R(0,1),vg=d===r,vt=P(['tấm bìa','mảnh giấy','khung ảnh','tấm thiệp','miếng gỗ','tấm biển','viên gạch','tờ lịch']),mo=P(TEN)+' vẽ '+(vg?'một '+vt+' hình vuông ABCD có cạnh '+d+' cm':'một '+vt+' hình chữ nhật ABCD có chiều dài '+d+' cm, chiều rộng '+r+' cm')+' trên lưới ô vuông cạnh 1 cm (như hình). ';const sim={id:'th3_cvdt',v:{dai:d,rong:r,cat:0}};
 if(ki===0)return {q:mo+'Tính diện tích '+vt+' đó.',a:d*r+' cm²',n:d*r,fm:x=>x+' cm²',g:vg?'Cạnh AB = '+d+' cm (đếm '+d+' ô).\nDiện tích hình vuông: '+d+' × '+d+' = '+d*d+' (cm²)':'Chiều dài AB = '+d+' cm (đếm '+d+' ô), chiều rộng BC = '+r+' cm.\nDiện tích: '+d+' × '+r+' = '+d*r+' (cm²)',_sp:'@img:th3_luoi:'+d+':'+r,sim};
 return {q:mo+'Tính chu vi '+vt+' đó.',a:2*(d+r)+' cm',n:2*(d+r),fm:x=>x+' cm',g:vg?'Cạnh AB = '+d+' cm.\nChu vi hình vuông: '+d+' × 4 = '+4*d+' (cm)':'AB = '+d+' cm, BC = '+r+' cm.\nChu vi: ('+d+' + '+r+') × 2 = '+2*(d+r)+' (cm)',_sp:'@img:th3_luoi:'+d+':'+r,sim}}});
CVL(52,'th3_cvdt_luoi','Chu vi, diện tích hình chữ nhật – đếm trên lưới ô vuông',0);
CVL(50,'th3_cv_luoi','Chu vi hình chữ nhật, hình vuông – đếm trên lưới ô vuông',1);

/* ===== 20) Bài 52 – Diện tích hình ghép từ hai hình chữ nhật ===== */
them(3,52,{id:'th3_dt_ghep',ten:'Diện tích hình chữ nhật – hai hình chữ nhật ghép chung cạnh',muc:3,gen(){const a=R(2,9),b=R(2,Math.min(8,14-a)),r=R(2,6),ki=R(0,3);const img='@img:th3_ghep:'+a+':'+b+':'+r,sim={id:'th3_cvdt',v:{dai:a+b,rong:r,cat:a}};const tt=P(TEN)+' có '+P(['một tấm bìa','một mảnh giấy màu','một tấm gỗ','một tờ giấy'])+' hình chữ nhật AEGD, được chia thành hai hình chữ nhật ABCD và BEGC (như hình). ';
 if(ki===0)return {q:tt+'Tính diện tích hình chữ nhật ABCD.',a:a*r+' cm²',n:a*r,fm:x=>x+' cm²',g:'Diện tích ABCD: '+a+' × '+r+' = '+a*r+' (cm²)',_sp:img,sim};
 if(ki===1)return {q:tt+'Tính diện tích hình chữ nhật BEGC.',a:b*r+' cm²',n:b*r,fm:x=>x+' cm²',g:'BC = AD = '+r+' cm.\nDiện tích BEGC: '+b+' × '+r+' = '+b*r+' (cm²)',_sp:img,sim};
 if(ki===2)return {q:tt+'Tính diện tích hình chữ nhật AEGD.',a:(a+b)*r+' cm²',n:(a+b)*r,fm:x=>x+' cm²',g:'Chiều dài AE = '+a+' + '+b+' = '+(a+b)+' (cm)\nDiện tích AEGD: '+(a+b)+' × '+r+' = '+(a+b)*r+' (cm²)',_sp:img,sim};
 return {q:tt+'Tính chu vi hình chữ nhật AEGD.',a:2*(a+b+r)+' cm',n:2*(a+b+r),fm:x=>x+' cm',g:'AE = '+a+' + '+b+' = '+(a+b)+' (cm)\nChu vi AEGD: ('+(a+b)+' + '+r+') × 2 = '+2*(a+b+r)+' (cm)',_sp:img,sim}}});

/* ===== 21) Bài 3 – Tìm thành phần trong phép cộng, phép trừ (sơ đồ tách – gộp) ===== */
const TG=[['túi','quả táo','táo xanh','táo đỏ','quả'],['hộp','cái bút','bút chì','bút màu','cái'],['rổ','quả','quả cam','quả quýt','quả'],['đàn','con gà','gà trống','gà mái','con'],['lớp','học sinh','bạn nam','bạn nữ','bạn']];
them(3,3,{id:'th3_tachgop_tp',ten:'Tìm số hạng, số bị trừ, số trừ – bài toán có sơ đồ',muc:2,gen(){const ki=R(0,2),tn=P(TEN);
 if(ki===0){const c=P(TG),T=R(12,c[0]==='lớp'?40:99),a=R(3,T-3);return {q:'Một '+c[0]+' có '+T+' '+c[1]+' gồm '+c[2]+' và '+c[3]+', trong đó có '+a+' '+c[2]+'. Hỏi có bao nhiêu '+c[3]+'?',a:(T-a)+' '+c[4],n:T-a,fm:x=>x+' '+c[4],g:'Số '+c[3]+' là:\n'+T+' − '+a+' = '+(T-a)+' ('+c[4]+')\n(Muốn tìm một số hạng, ta lấy tổng trừ đi số hạng kia.)',_sp:'@img:tachgop:'+T+':'+a+':?',sim:{id:'th3_tachgop',v:{tong:T,a,an:2}}}}
 const d=P([['viên bi','viên'],['quả bóng','quả'],['cái kẹo','cái'],['con tem','con'],['quyển truyện','quyển']]);
 if(ki===1){const a=R(5,60),b=R(5,60);return {q:tn+' có một số '+d[0]+'. '+tn+' cho bạn '+a+' '+d[1]+' thì còn lại '+b+' '+d[1]+'. Hỏi lúc đầu '+tn+' có bao nhiêu '+d[0]+'?',a:(a+b)+' '+d[1],n:a+b,fm:x=>x+' '+d[1],g:'Ta có ? − '+a+' = '+b+'\nMuốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: '+b+' + '+a+' = '+(a+b)+' ('+d[1]+')',_sp:'@img:tachgop:?:'+a+':'+b,sim:{id:'th3_tachgop',v:{tong:a+b,a,an:3}}}}
 const T=R(15,99),b=R(3,T-3);return {q:tn+' có '+T+' '+d[0]+'. Sau khi cho bạn một số '+d[0]+', '+tn+' thấy mình còn '+b+' '+d[1]+'. Hỏi '+tn+' đã cho bạn bao nhiêu '+d[0]+'?',a:(T-b)+' '+d[1],n:T-b,fm:x=>x+' '+d[1],g:'Ta có '+T+' − ? = '+b+'\nMuốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu: '+T+' − '+b+' = '+(T-b)+' ('+d[1]+')',_sp:'@img:tachgop:'+T+':?:'+b,sim:{id:'th3_tachgop',v:{tong:T,a:T-b,an:1}}}}});

/* ===== 22) Bài 74 – Khả năng xảy ra: lấy bóng trong hộp ===== */
them(3,74,{id:'th3_bocbong',ten:'Khả năng xảy ra – lấy một quả bóng trong hộp (có hình)',muc:1,gen(){let d=R(0,8),x=R(0,8);if(d+x<2)return null;const mau=P(['đỏ','xanh','vàng']),k=mau==='đỏ'?d:mau==='xanh'?x:0,n=d+x;const kn=!k?'không thể':k===n?'chắc chắn':'có thể';const cach=R(0,1);
 const tn=P(TEN);return {q:(cach?'Trong hộp có các quả bóng như hình. ':'Một hộp đựng các quả bóng như hình. ')+tn+(R(0,1)?' không nhìn vào hộp, lấy ra 1 quả bóng':' nhắm mắt lấy ra 1 quả bóng')+'. Khả năng '+tn+' lấy được quả bóng màu '+mau+' là:',a:kn,opts:['chắc chắn','có thể','không thể'],g:'Hộp có '+d+' bóng đỏ và '+x+' bóng xanh'+(mau==='vàng'?', không có bóng vàng':'')+'.\n'+(!k?'Không có bóng '+mau+' nên không thể lấy được.':k===n?'Tất cả bóng đều màu '+mau+' nên chắc chắn lấy được.':'Hộp có cả bóng '+mau+' và bóng màu khác nên có thể lấy được.'),_sp:'@img:b28_hop:'+d+':'+x,sim:{id:'th3_bocbi',v:{do:d,xanh:x,vang:0}}}}});

/* ===== 23) Bài 45, 59 – Thẻ số: đọc số có bốn, năm chữ số ===== */
const THE=(bai,nc,id,ten)=>them(3,bai,{id,ten,muc:1,gen(){const n=nc===4?R(1000,9999):R(10000,99999);const ds=String(n).padStart(5,'0').split('').map(Number);if(ds.filter(x=>x===0).length>2)return null;const ki=R(0,1),img='@img:th3_theso:'+ds.join(':'),sim={id:'th3_khoiso',v:{so:n}};
 const mo=P(TEN)+' '+P(['xếp','chọn','lấy','gắn'])+' các thẻ số như hình. ';if(ki===0)return {q:mo+'Các thẻ số đó biểu diễn số nào?',a:so(n),n,fm:so,g:ds.map((x,i)=>x?x+' thẻ '+so([10000,1000,100,10,1][i]):'').filter(Boolean).join(', ')+'.\nSố đó là '+so(n)+'.',_sp:img,sim};
 const h=R(nc===4?1:0,4),th=['chục nghìn','nghìn','trăm','chục','đơn vị'][h];return {q:mo+'Các thẻ số biểu diễn một số. Chữ số hàng '+th+' của số đó là mấy?',a:String(ds[h]),n:ds[h],g:'Có '+ds[h]+' thẻ ở hàng '+th+'.\nSố trong hình là '+so(n)+', chữ số hàng '+th+' là '+ds[h]+'.',_sp:img,sim}}});
THE(45,4,'th3_theso4','Các số có bốn chữ số – đọc số từ thẻ số');
THE(59,5,'th3_theso5','Các số có năm chữ số – đọc số từ thẻ số');

/* =====================================================================
   GẮN HÌNH (HG) VÀ MÔ PHỎNG (SG) CHO BỘ SINH LỚP 3 CÓ SẴN
   ===================================================================== */
if(typeof SG==='undefined')return;
const simVat=q=>/cam/.test(q)?0:/táo/.test(q)?1:/hoa/.test(q)?2:/kẹo/.test(q)?3:/trứng/.test(q)?5:/bút/.test(q)?6:4;
/* phép nhân / chia trong bảng: "a × b = ?", "c : a = ?", "Số? a × ? = c", "Số? c : ? = q" */
const BANG=it=>{const q=String(it.q);if(/Điền dấu/.test(q))return null;const m=q.match(/(\d+|\?)\s*([×:])\s*(\d+|\?)\s*=\s*(\d+|\?)/);if(!m)return null;let [x,y,z]=[m[1],m[3],m[4]];const an=String(it.a).match(/\d+/);const k=an?+an[0]:NaN;
 if(x==='?')x=k;else if(y==='?')y=k;else if(z==='?')z=k;x=+x;y=+y;z=+z;if(![x,y,z].every(t=>Number.isFinite(t)&&t>0))return null;
 if(m[2]==='×'){if(x*y!==z||x>10||y>10)return null;return {id:'th3_mang',v:{moi:x,hang:y,chia:0}}}
 if(y*z!==x||y>10||z>10)return null;return {id:'th3_mang',v:{moi:y,hang:z,chia:1}}};
['nb','tb3_4_1','tb3_5_1','tb3_6_1','tb3_9_1','tb3_10_1','tb3_11_1','tb3_12_1','tb3_4_2','tb3_5_2','tb3_6_2','tb3_9_2','tb3_10_2','tb3_11_2','tb3_12_2'].forEach(id=>{SG[id]=BANG});
/* bài toán có lời văn trong bảng nhân, chia */
const LOIVAN=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) .+? như thế có tất cả bao nhiêu/);if(m){const b=+m[2],k=+m[4];return b<=10&&k<=10?{id:'th3_mang',v:{moi:b,hang:k,vat:simVat(m[3]),chia:0}}:null}
 m=q.match(/có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi/);if(m){const T=+m[1],k=+m[3];return T<=100&&k>=2&&k<=9?{id:'th3_chiadeu',v:{tong:T,so:k,kieu:0,vat:simVat(m[2])}}:null}return null};
['tb3_4_3','tb3_5_3','tb3_6_3','tb3_9_3','tb3_10_3','tb3_11_3','tb3_12_3'].forEach(id=>{SG[id]=LOIVAN});
/* Bài 3 – tìm x trong phép cộng, trừ: sơ đồ tách – gộp */
HG['timtp3']=it=>{const q=String(it.q);let m=q.match(/^Tìm x: x \+ (\d+) = (\d+)$/);if(m)return '@img:tachgop:'+m[2]+':?:'+m[1];m=q.match(/^Tìm x: x – (\d+) = (\d+)$/);if(m)return '@img:tachgop:?:'+m[1]+':'+m[2];m=q.match(/^Tìm x: (\d+) – x = (\d+)$/);if(m)return '@img:tachgop:'+m[1]+':?:'+m[2];return ''};
SG['timtp3']=it=>{const q=String(it.q);let m=q.match(/^Tìm x: x \+ (\d+) = (\d+)$/);if(m)return {id:'th3_tachgop',v:{tong:+m[2],a:+m[2]-+m[1],an:1}};m=q.match(/^Tìm x: x – (\d+) = (\d+)$/);if(m)return {id:'th3_tachgop',v:{tong:+m[1]+ +m[2],a:+m[1],an:3}};m=q.match(/^Tìm x: (\d+) – x = (\d+)$/);if(m)return {id:'th3_tachgop',v:{tong:+m[1],a:+m[1]-+m[2],an:1}};return null};
/* Bài 13 – tìm x trong phép nhân, chia */
SG['timtpnc3']=it=>{const q=String(it.q);let m=q.match(/^Tìm x: x × (\d+) = (\d+)$/);if(m)return {id:'th3_chiadeu',v:{tong:+m[2],so:+m[1],kieu:0}};m=q.match(/^Tìm x: x : (\d+) = (\d+)$/);if(m)return {id:'th3_mang',v:{moi:+m[2],hang:+m[1],chia:0}};return null};
/* Bài 14 – một phần mấy */
HG['motphan3']=it=>{const q=String(it.q);let m=q.match(/^Hình tròn được chia thành (\d+) phần bằng nhau, tô màu 1 phần\./);if(m)return '@img:s6_hinhps:tron:1x'+m[1]+'=1:nhan=0';m=q.match(/^Tìm 1\/(\d+) của (\d+)$/);if(m&&+m[2]<=60)return '@img:th3_motphan:'+['cam','tao','keo','bi','hoa'][(+m[1]+ +m[2])%5]+':'+m[2]+':'+m[1];return ''};
SG['motphan3']=it=>{const q=String(it.q);let m=q.match(/^Hình tròn được chia thành (\d+) phần/);if(m)return {id:'th3_motphan',v:{so_phan:+m[1],hinh:0,to:1}};m=q.match(/^Tìm 1\/(\d+) của (\d+)$/);if(m)return {id:'th3_motphan_nhom',v:{tong:+m[2],so_phan:+m[1]}};return null};
/* Bài 16, 17, 18 */
SG['trungdiem3']=it=>{const m=String(it.q).match(/đoạn thẳng AB dài (\d+) cm/);return m?{id:'th3_trungdiem',v:{dau:0,do_dai:+m[1]}}:{id:'th3_trungdiem',v:{dau:2,do_dai:8}}};
SG['hinhtron3']=it=>{const q=String(it.q);let m=q.match(/bán kính (\d+) cm/);if(m)return {id:'th3_tron',v:{ban_kinh:+m[1],so_hinh:1}};m=q.match(/Đường kính dài (\d+) cm/);if(m)return {id:'th3_tron',v:{ban_kinh:+m[1]/2,so_hinh:1}};return {id:'th3_tron',v:{ban_kinh:5,so_hinh:1}}};
SG['goc3']=it=>({id:'th3_goc',v:{goc:90}});
/* Bài 25 – chia có dư */
SG['chiadu3']=it=>{const m=String(it.q).match(/^(\d+) : (\d+) = \?/);if(!m)return null;const T=+m[1],b=+m[2];return T<=100?{id:'th3_chiadeu',v:{tong:T,so:b,kieu:0}}:null};
/* Bài 24, 27 – gấp, giảm */
SG['gap']=it=>{const q=String(it.q);let m=q.match(/^Gấp (\d+) lên (\d+) lần/);if(m)return +m[1]<=100?{id:'th3_gap',v:{a:+m[1],k:+m[2],kieu:0}}:null;m=q.match(/^Giảm (\d+) đi (\d+) lần/);if(m)return +m[1]<=100?{id:'th3_gap',v:{a:+m[1],k:+m[2],kieu:1}}:null;return null};
/* Bài 30 – mi-li-mét: thước có vạch mm */
HG['mm3']=it=>{const q=String(it.q);let m=q.match(/^(\d+) cm = \? mm$/);if(m&&+m[1]<=15)return '@img:th3_thuoc:0:'+(+m[1]*10)+':thanh:'+m[1]+' cm';return ''};
SG['mm3']=it=>{const q=String(it.q);let m=q.match(/^(\d+) cm = \? mm$/);if(m&&+m[1]<=15)return {id:'th3_thuocmm',v:{do_dai:+m[1]*10,dau:0}};m=q.match(/^(\d+) mm = \? cm$/);if(m&&+m[1]<=150)return {id:'th3_thuocmm',v:{do_dai:+m[1],dau:0}};return /^1 cm bằng/.test(q)?{id:'th3_thuocmm',v:{do_dai:10,dau:0}}:null};
/* Bài 31, 32 */
SG['gam3']=it=>{const m=String(it.q).match(/nặng (\d+) g, một gói kẹo nặng (\d+) g/);return m&&+m[1]+ +m[2]<=1000?{id:'th3_can',v:{vat:+m[1]+ +m[2]}}:null};
/* Bài 39 – gấp mấy lần: sơ đồ (đoạn lớn KHÔNG chia vạch để không lộ đáp án) */
HG['gapmaylan3']=it=>{const q=String(it.q);let m=q.match(/^(\d+) gấp mấy lần (\d+)\?$/);if(m)return '@img:th3_sodo:maylan:Số lớn:'+m[1]+':Số bé:'+m[2]+':'+(+m[1]/+m[2]);m=q.match(/^(\d+) bằng một phần mấy của (\d+)\?$/);if(m)return '@img:th3_sodo:maylan:Số lớn:'+m[2]+':Số bé:'+m[1]+':'+(+m[2]/+m[1])+':phan';return ''};
SG['gapmaylan3']=it=>{const q=String(it.q);let m=q.match(/^(\d+) gấp mấy lần (\d+)\?$/);if(m)return {id:'th3_maylan',v:{lon:+m[1],be:+m[2]}};m=q.match(/^(\d+) bằng một phần mấy của (\d+)\?$/);if(m)return {id:'th3_maylan',v:{lon:+m[2],be:+m[1]}};return null};
/* Bài 45, 59 – số có bốn, năm chữ số */
SG['so4cs3']=it=>{const q=String(it.q);const g=q.match(/(\d) nghìn (\d) trăm (\d) chục (\d) đơn vị/);if(g)return {id:'th3_khoiso',v:{so:+(g[1]+g[2]+g[3]+g[4])}};const m=q.replace(/(\d) (\d{3})/g,'$1$2').match(/(\d{4})/);return m?{id:'th3_khoiso',v:{so:+m[1]}}:null};
SG['so5cs3']=it=>{const m=String(it.q).replace(/(\d) (\d{3})/g,'$1$2').match(/(\d{5})/);return m?{id:'th3_khoiso',v:{so:+m[1]}}:null};
/* Bài 48, 61 – làm tròn: tia số giữa hai mốc */
HG['lamtron3']=it=>{const m=String(it.q).match(/^Làm tròn số (\d+) đến hàng (chục|trăm)\./);return m?'@img:th3_lamtron:'+m[1]+':'+(m[2]==='chục'?10:100):''};
SG['lamtron3']=it=>{const m=String(it.q).match(/^Làm tròn số (\d+) đến hàng (chục|trăm)\./);return m?{id:'th3_lamtron',v:{so:+m[1],hang:m[2]==='chục'?0:1}}:null};
HG['lamtron1000_3']=it=>{const m=String(it.q).match(/^Làm tròn số ([\d ]+) đến hàng (nghìn|chục nghìn)\./);return m?'@img:th3_lamtron:'+sn(m[1])+':'+(m[2]==='nghìn'?1000:10000):''};
SG['lamtron1000_3']=it=>{const m=String(it.q).match(/^Làm tròn số ([\d ]+) đến hàng (nghìn|chục nghìn)\./);return m?{id:'th3_lamtron',v:{so:sn(m[1]),hang:m[2]==='nghìn'?2:3}}:null};
/* Bài 50, 51, 52 – chu vi, diện tích hình chữ nhật, hình vuông */
const CVDT=it=>{const q=String(it.q);let m=q.match(/chiều dài (\d+) cm, chiều rộng (\d+) cm/);if(m){const d=+m[1],r=+m[2];return d<=14&&r<=10?{id:'th3_cvdt',v:{dai:d,rong:r,cat:0}}:null}m=q.match(/hình vuông có cạnh (\d+) cm/);if(m){const a=+m[1];return a<=10?{id:'th3_cvdt',v:{dai:a,rong:a,cat:0}}:null}return null};
['cv3','chuvi3','dientich3'].forEach(id=>{SG[id]=CVDT});
/* Bài 68 – tiền */
SG['tien3']=it=>{const q=String(it.q);let m=q.match(/^Có ([\d ]+) đồng, mua đồ hết ([\d ]+) đồng/);if(m)return {id:'th3_tien',v:{gia:sn(m[2]),dua:sn(m[1])}};m=q.match(/^Mua một quyển truyện ([\d ]+) đồng và một cây bút ([\d ]+) đồng/);if(m){const g=sn(m[1])+sn(m[2]);return {id:'th3_tien',v:{gia:g,dua:Math.ceil(g/10000)*10000}}}return null};
/* Bài 74 – khả năng xảy ra */
SG['khanang3']=it=>{const q=String(it.q);if(/chỉ có bi đỏ/.test(q))return {id:'th3_bocbi',v:{do:6,xanh:0,vang:0}};if(/chỉ có bóng xanh/.test(q))return {id:'th3_bocbi',v:{do:0,xanh:6,vang:0}};return null};
})();
;
/* sinh_th4.js — BỘ SINH CÂU HỎI TOÁN LỚP 4 CÓ HÌNH + MÔ PHỎNG (tự biên soạn theo DẠNG bài SGK KNTT, không chép sách)
   + luật HG/SG gắn hình tĩnh và nút ▶ Mô phỏng cho các bộ sinh lớp 4 có sẵn (không sửa mã bộ sinh cũ).
   Cần: dg_th4.js (bộ vẽ th4_*), sim_th4.js (mô phỏng th4_*). */
(function(){if(typeof TOAN==='undefined')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const TRON=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const so=x=>{const s=String(Math.round(x));return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
const N=s=>+String(s).replace(/\s/g,'');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const fr=(t,m)=>{const g=gcd(t,m);return (t/g)+'/'+(m/g)};
const frd=(t,m)=>{const g=gcd(t,m);return g>1?t+'/'+m+' = '+(t/g)+'/'+(m/g):t+'/'+m};
const TEN4=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo','Việt','Quân'];
const hai=()=>{const a=P(TEN4);let b=P(TEN4);while(b===a)b=P(TEN4);return [a,b]};
const LM=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII'];
const loaiGoc=g=>g<90?'góc nhọn':g===90?'góc vuông':g<180?'góc tù':'góc bẹt';
const LG4=['góc nhọn','góc vuông','góc tù','góc bẹt'];
const them=(lop,bai,g,them_bai)=>{TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;{const g0=g.gen;g.gen=function(){for(let k=0;k<40;k++){const r=g0.call(this);if(r)return r}return null}}g._lop=lop;TOAN[lop].push(g);if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};[bai].concat(them_bai||[]).forEach(b=>{const L=BAITOAN[lop]['Bài '+b]=BAITOAN[lop]['Bài '+b]||[];if(!L.includes(g.id))L.push(g.id)})}if(typeof HG!=='undefined')HG[g.id]=it=>it._sp||''};
/* phương án nhiễu phân số: khác GIÁ TRỊ với đáp án */
const psOpts=(dung,ds)=>{const v=s=>{const m=String(s).match(/^(\d+)\/(\d+)/);return m?+m[1]/+m[2]:NaN};const out=[dung];for(const d of ds){if(out.length>=4)break;const x=v(d);if(/^\d+\/1(?!\d)/.test(String(d))||/^0\//.test(String(d))||!isFinite(x)||out.some(o=>Math.abs(v(o)-x)<1e-9||o===d))continue;out.push(d)}return out.length>=3?out:null};

/* ===== 1) Bài 7 – Đọc số đo góc trên thước đo góc ===== */
const DINH=[['O','A','B'],['O','M','N'],['I','K','H'],['A','B','C'],['E','G','D'],['M','P','Q'],['O','X','Y'],['B','C','D']];
them(4,7,{id:'th4_goc_thuoc',ten:'Đọc số đo góc trên thước đo góc (có hình)',muc:1,gen(){const [O,A,B]=P(DINH),t=P(TEN4),k=R(0,2);let d=5*R(2,35);if(k===2&&d===90)d=95;
 const goc=`góc đỉnh ${O}; cạnh ${O}${A}, ${O}${B}`,dau=P([`${t} đặt thước đo góc như hình: tâm thước trùng đỉnh ${O}, cạnh ${O}${B} đi qua vạch 0.`,`Quan sát hình ${t} dùng thước đo góc (cạnh ${O}${B} đi qua vạch 0 của thước).`,`${t} đo một góc bằng thước đo góc như hình bên.`]);
 const sp='@img:th4_thuocgoc:'+d+':'+O+':'+A+':'+B,sim={id:'th4_goc',v:{g:d}};
 if(k===0){const o=[...new Set([d,180-d,d+10,d-10,d+5].filter(x=>x>0&&x<=180))].slice(0,4).map(x=>x+'°');return {q:dau+' Số đo của '+goc+' là bao nhiêu độ?',a:d+'°',n:d,fm:x=>x+'°',opts:o,g:'Cạnh '+O+B+' đi qua vạch 0 nên đọc số đo trên vòng số bắt đầu từ 0 ở phía cạnh '+O+B+'.\nCạnh '+O+A+' đi qua vạch '+d+'. Vậy '+goc+' bằng '+d+'°.',_sp:sp,sim}}
 if(k===1)return {q:dau+' Góc '+O+' ('+goc+') là góc nhọn, góc vuông, góc tù hay góc bẹt?',a:loaiGoc(d),opts:LG4,g:'Đọc trên thước: góc bằng '+d+'°.\n'+(d<90?d+'° < 90° nên là góc nhọn.':d===90?'Góc bằng 90° là góc vuông.':d<180?'90° < '+d+'° < 180° nên là góc tù.':'Góc bằng 180° là góc bẹt.'),_sp:sp,sim};
 const h=Math.abs(d-90);return {q:dau+' Số đo của '+goc+' '+(d>90?'lớn hơn':'bé hơn')+' số đo góc vuông bao nhiêu độ?',a:h+'°',n:h,fm:x=>x+'°',g:'Đọc trên thước: góc bằng '+d+'°; góc vuông bằng 90°.\n'+(d>90?d+'° − 90° = '+h+'°':'90° − '+d+'° = '+h+'°'),_sp:sp,sim}}});

/* ===== 2) Bài 8 – Góc tạo bởi hai kim đồng hồ ===== */
them(4,8,{id:'th4_goc_dongho',ten:'Góc tạo bởi kim giờ và kim phút (đồng hồ có hình)',muc:2,gen(){let h=R(1,23);if(h===12)h=R(1,11);const h12=h%12||12,deg=30*Math.min(h12%12,12-h12%12),t=P(TEN4),k=R(0,1);
 const luc=h<12?P([h+' giờ sáng',h+' giờ']):h+' giờ';const dau=P([`${t} nhìn đồng hồ lúc ${luc}.`,`Đồng hồ trong lớp của ${t} chỉ ${luc}.`,`Lúc ${luc}, ${t} quan sát hai kim đồng hồ.`]);
 const sp='@img:n01dongho:'+h12+':0',sim={id:'th4_dongho',v:{gio:h12,phut:0}};const g0=(h>12?h+' giờ chính là '+h12+' giờ trên mặt đồng hồ. ':'')+'Kim phút chỉ số 12, kim giờ chỉ số '+h12+'. Giữa hai số liền nhau trên mặt đồng hồ là 30°.\nHai kim cách nhau '+(deg/30)+' khoảng: '+(deg/30)+' × 30° = '+deg+'°.';
 if(k===0)return {q:dau+' Hai kim đồng hồ tạo thành góc nhọn, góc vuông, góc tù hay góc bẹt?',a:loaiGoc(deg),opts:LG4,g:g0+'\n'+deg+'° là '+loaiGoc(deg)+'.',_sp:sp,sim};
 return {q:dau+' Góc nhỏ tạo bởi kim giờ và kim phút có số đo bao nhiêu độ?',a:deg+'°',n:deg,fm:x=>x+'°',opts:[...new Set([deg,deg+30,deg-30,180-deg,deg+60,deg-60,90,60].filter(x=>x>0&&x<=180))].slice(0,4).map(x=>x+'°'),g:g0,_sp:sp,sim}}});

/* ===== 3) Bài 11, 12 – Đọc số trên bàn tính hàng – lớp ===== */
const HANG9=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn','triệu','chục triệu','trăm triệu'];
them(4,11,{id:'th4_bantinh',ten:'Bàn tính hàng – lớp: đọc, viết số (có hình)',muc:2,gen(){const nd=R(6,9);let n=R(1,9);for(let i=1;i<nd;i++)n=n*10+(R(0,3)?R(0,9):0);const t=P(TEN4),k=R(0,2),ds=String(n);
 const dau=P([`${t} gảy các hạt trên bàn tính như hình.`,`Trên bàn tính của ${t}, mỗi cọc là một hàng (như hình).`,`Quan sát bàn tính ${t} đã gảy.`,`${t} biểu diễn một số trên bàn tính như hình bên.`]);const sp='@img:th4_bantinh:'+n+':an',sim={id:'th4_bantinh',v:{so:n}};
 const ke=ds.split('').map((c,i)=>c+' '+HANG9[nd-1-i]).filter(x=>x[0]!=='0').join(', ');
 if(k===0)return {q:dau+' Số được biểu diễn trên bàn tính là số nào?',a:so(n),n,fm:so,g:'Đếm số hạt ở từng cọc (từ trái sang phải): '+ke+'.\nSố đó là '+so(n)+'.',_sp:sp,sim};
 if(k===1){const p=R(0,nd-1),d=+ds[nd-1-p];return {q:dau+' Chữ số ở hàng '+HANG9[p]+' của số đó là chữ số nào?',a:String(d),n:d,fm:String,g:'Cọc hàng '+HANG9[p]+' có '+d+' hạt.\nVậy chữ số hàng '+HANG9[p]+' là '+d+'.',_sp:sp,sim}}
 const lop=P(nd>=7?['triệu','nghìn','đơn vị']:['nghìn','đơn vị']);const L=lop==='đơn vị'?ds.slice(-3):lop==='nghìn'?ds.slice(-6,-3):ds.slice(0,-6);
 return {q:dau+' Lớp '+lop+' của số đó gồm những chữ số nào?',a:L.split('').join(', '),opts:[L,L.split('').reverse().join(''),ds.slice(-3),ds.slice(-6,-3),ds.slice(0,Math.max(1,nd-6))].map(x=>x.split('').join(', ')),g:'Số trên bàn tính là '+so(n)+'.\nLớp '+lop+' gồm các chữ số: '+L.split('').join(', ')+'.',_sp:sp,sim}}},[12]);

/* ===== 4) Bài 11 – Bảng hàng và lớp: giá trị của chữ số ===== */
them(4,11,{id:'th4_hang_lop',ten:'Bảng hàng và lớp – giá trị của chữ số (có hình)',muc:2,gen(){const nd=R(6,9);let n=R(1,9);for(let i=1;i<nd;i++)n=n*10+R(0,9);const ds=String(n);let p,d,tt=0;do{p=R(0,nd-1);d=+ds[nd-1-p];tt++}while(d===0&&tt<20);if(d===0)return null;
 const v=d*Math.pow(10,p);return {q:P(['Số ','Viết số ','Các chữ số của số '])+so(n)+' vào bảng hàng và lớp như hình. Chữ số ở ô có dấu ? có giá trị là bao nhiêu?',a:so(v),n:v,fm:so,g:'Ô có dấu ? thuộc hàng '+HANG9[p]+', chữ số ở hàng này là '+d+'.\nGiá trị của chữ số đó là '+so(v)+'.',_sp:'@img:th4_hang:'+n+':'+p,sim:{id:'th4_bantinh',v:{so:n}}}}});

/* ===== 5) Bài 25 – Tìm hai số biết tổng và hiệu (sơ đồ) ===== */
them(4,25,{id:'th4_tonghieu',ten:'Tìm hai số biết tổng và hiệu (sơ đồ đoạn thẳng)',muc:2,gen(){const k=R(0,4);let L1,L2,dv,T,H,b,cau,hoiLon=R(0,1);
 if(k===4){b=R(6,14);H=R(24,34);dv='tuổi';L1='Bố';L2='Con';T=2*b+H;cau=`Hiện nay tổng số tuổi của bố và con là ${T} tuổi. Bố hơn con ${H} tuổi. Hỏi ${hoiLon?'bố':'con'} bao nhiêu tuổi?`}
 else{b=R(10,250);H=R(2,120);T=2*b+H;
  if(k===0){const [x,y]=hai(),vt=P([['viên bi','viên bi'],['nhãn vở','nhãn vở'],['quyển truyện','quyển'],['bông hoa giấy','bông hoa'],['con tem','con tem']]);dv=vt[1];L1=x;L2=y;const it=R(0,1);cau=it?`${x} và ${y} có tất cả ${T} ${vt[0]}. ${y} có ít hơn ${x} ${H} ${vt[0]}. Hỏi ${hoiLon?x:y} có bao nhiêu ${vt[0]}?`:`${x} và ${y} có tất cả ${T} ${vt[0]}. ${x} có nhiều hơn ${y} ${H} ${vt[0]}. Hỏi ${hoiLon?x:y} có bao nhiêu ${vt[0]}?`}
  else if(k===1){const lop=P(['4A','4B','4C','4D']);b=R(10,20);H=2*R(1,4)-(R(0,1));T=2*b+H;const nuNhieu=R(0,1);L1=nuNhieu?'Nữ':'Nam';L2=nuNhieu?'Nam':'Nữ';dv='bạn';cau=`Lớp ${lop} có ${T} học sinh, trong đó số bạn ${nuNhieu?'nữ':'nam'} nhiều hơn số bạn ${nuNhieu?'nam':'nữ'} là ${H} bạn. Hỏi lớp ${lop} có bao nhiêu bạn ${(hoiLon?L1:L2).toLowerCase()}?`}
  else if(k===2){L1='Thùng 1';L2='Thùng 2';dv='l';cau=`Hai thùng có tất cả ${T} l dầu. Thùng thứ nhất có nhiều hơn thùng thứ hai ${H} l dầu. Hỏi thùng ${hoiLon?'thứ nhất':'thứ hai'} có bao nhiêu lít dầu?`}
  else{L1='Đội B';L2='Đội A';dv='cây';cau=`Hai đội trồng được ${T} cây. Đội A trồng được ít hơn đội B ${H} cây. Hỏi đội ${hoiLon?'B':'A'} trồng được bao nhiêu cây?`}}
 const a=b+H,x=hoiLon?a:b;const sp='@img:th4_tonghieu:'+L1+':'+L2+':'+a+':'+b+':'+T+' '+dv+':'+H+' '+dv+':'+(hoiLon?'?':'')+':'+(hoiLon?'':'?');
 const g=hoiLon?'Số lớn = (Tổng + Hiệu) : 2\n'+L1+': ('+so(T)+' + '+H+') : 2 = '+so(a)+' ('+dv+')':'Số bé = (Tổng − Hiệu) : 2\n'+L2+': ('+so(T)+' − '+H+') : 2 = '+so(b)+' ('+dv+')';
 return {q:cau,a:so(x)+' '+dv,n:x,fm:z=>so(z)+' '+dv,g:g+'\nĐáp số: '+so(x)+' '+dv,_sp:sp,sim:{id:'th4_tonghieu',v:{tong:T,hieu:H}}}}});

/* ===== 6) Bài 5 – Bài toán ba bước tính (tóm tắt bằng sơ đồ) ===== */
const B3=[{t:['Đội Một','Đội Hai','Đội Ba'],v:'cây',dt:'trồng được',dv:'cây',ten:'ba đội'},{t:['Lớp 4A','Lớp 4B','Lớp 4C'],v:'kg giấy vụn',dt:'thu được',dv:'kg',ten:'ba lớp'},{t:['Thùng 1','Thùng 2','Thùng 3'],v:'quả cam',dt:'có',dv:'quả',ten:'ba thùng'},{t:['Tổ Một','Tổ Hai','Tổ Ba'],v:'bông hoa điểm tốt',dt:'đạt',dv:'bông',ten:'ba tổ'},{t:['Xe thứ nhất','Xe thứ hai','Xe thứ ba'],v:'bao gạo',dt:'chở',dv:'bao',ten:'ba xe'}];
them(4,5,{id:'th4_ba_buoc',ten:'Giải bài toán có ba bước tính (tóm tắt bằng sơ đồ)',muc:3,gen(){const c=P(B3),A=R(20,150),x=R(5,40),tang=R(0,1),B=tang?A+x:A-x;if(B<5)return null;const hoiC=R(0,3)===0,y=R(3,30),ref=hoiC?1:R(0,1),base=ref?B:A,giam=R(0,1),C=giam?base-y:base+y;if(C<5||C===A||C===B)return null;
 const S=A+B+C;const ten=c.t,l=s=>s.charAt(0).toLowerCase()+s.slice(1);
 const q=`${ten[0]} ${c.dt} ${A} ${c.v}. ${ten[1]} ${c.dt} ${tang?'nhiều':'ít'} hơn ${l(ten[0])} ${x} ${c.v}. ${ten[2]} ${c.dt} ${giam?'ít':'nhiều'} hơn ${l(ten[ref])} ${y} ${c.v}. Hỏi ${hoiC?l(ten[2])+' '+c.dt:'cả '+c.ten+' '+c.dt} bao nhiêu ${c.v}?`;
 const sp='@img:th4_sd3:'+ten[0]+','+A+','+A+' '+c.dv+';'+ten[1]+','+B+',,0,'+x+' '+c.dv+';'+ten[2]+','+C+','+(hoiC?'?':'')+','+ref+','+y+' '+c.dv+':'+(hoiC?'':'? '+c.dv);
 const g=`${ten[1]} ${c.dt}: ${A} ${tang?'+':'−'} ${x} = ${B} (${c.dv})\n${ten[2]} ${c.dt}: ${base} ${giam?'−':'+'} ${y} = ${C} (${c.dv})`+(hoiC?`\nĐáp số: ${C} ${c.dv}`:`\nCả ${c.ten} ${c.dt}: ${A} + ${B} + ${C} = ${S} (${c.dv})\nĐáp số: ${S} ${c.dv}`);
 const n=hoiC?C:S;return {q,a:so(n)+' '+c.dv,n,fm:z=>so(z)+' '+c.dv,g,_sp:sp}}});

/* ===== 7) Bài 46 – Trung bình cộng (cột số liệu) ===== */
const TBC=[{nh:['Tổ 1','Tổ 2','Tổ 3','Tổ 4','Tổ 5'],v:'cây',dau:'Số cây các tổ trồng được',moi:'mỗi tổ trồng được',hoi:x=>x.toLowerCase()+' trồng được',lo:8,hi:40},{nh:['4A','4B','4C','4D','4E'],v:'học sinh',dau:'Số học sinh các lớp khối Bốn',moi:'mỗi lớp có',hoi:x=>'lớp '+x+' có',lo:28,hi:42},{nh:['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu'],v:'quyển',dau:'Số sách thư viện cho mượn trong các ngày',moi:'mỗi ngày thư viện cho mượn',hoi:x=>'ngày '+x+' thư viện cho mượn',lo:20,hi:120},{nh:['Ngày 1','Ngày 2','Ngày 3','Ngày 4','Ngày 5'],v:'km',dau:'Quãng đường một đội xe đạp đi được trong các ngày',moi:'mỗi ngày đội xe đi được',hoi:x=>x.toLowerCase()+' đội xe đi được',lo:15,hi:60}];
const dayTB=(n,lo,hi)=>{for(let t=0;t<40;t++){const m=R(lo+3,hi-3),a=[];let s=0;for(let i=0;i<n-1;i++){const x=m+R(-Math.min(12,m-lo),Math.min(12,hi-m));a.push(x);s+=x}const l=n*m-s;if(l>=lo&&l<=hi&&new Set(a.concat(l)).size>1){a.push(l);return [a,m]}}return null};
them(4,46,{id:'th4_tbc_cot',ten:'Tìm số trung bình cộng (có hình cột số liệu)',muc:2,gen(){const c=P(TBC),n=R(2,5),r=dayTB(n,c.lo,c.hi);if(!r)return null;const [a,m]=r,nh=c.nh.slice(0,n);
 const q=`${c.dau} được cho như hình: ${nh.map((x,i)=>x+': '+a[i]+' '+c.v).join('; ')}. Hỏi trung bình ${c.moi} bao nhiêu ${c.v}?`;
 const S=a.reduce((x,y)=>x+y,0),v={n};['a','b','c','d','e'].forEach((k,i)=>{v[k]=i<n?a[i]:0});
 return {q,a:m+' '+c.v,n:m,fm:z=>z+' '+c.v,g:`Tổng: ${a.join(' + ')} = ${S} (${c.v})\nTrung bình cộng: ${S} : ${n} = ${m} (${c.v})\nĐáp số: ${m} ${c.v}`,_sp:'@img:th4_tbc:'+c.v+':'+nh.map((x,i)=>x+'='+a[i]).join(','),sim:{id:'th4_tbc',v}}}});
them(4,46,{id:'th4_tbc_thieu',ten:'Biết trung bình cộng, tìm số còn thiếu (có hình)',muc:3,gen(){const c=P(TBC),n=R(2,4),r=dayTB(n,c.lo,c.hi);if(!r)return null;const [a,m]=r,nh=c.nh.slice(0,n),j=R(0,n-1);
 const S=n*m,kn=a.filter((x,i)=>i!==j),sk=kn.reduce((x,y)=>x+y,0);const tenTB=c.v==='học sinh'?'số học sinh của '+n+' lớp':c.v==='cây'?'số cây của '+n+' tổ':c.v==='km'?'quãng đường đi được trong '+n+' ngày':'số sách cho mượn trong '+n+' ngày';
 const q=`Trung bình cộng ${tenTB} là ${m} ${c.v}. ${nh.map((x,i)=>i===j?null:x+': '+a[i]+' '+c.v).filter(Boolean).join('; ')}. Hỏi ${c.hoi(nh[j])} bao nhiêu ${c.v}?`;
 return {q,a:a[j]+' '+c.v,n:a[j],fm:z=>z+' '+c.v,g:`Tổng của ${n} số: ${m} × ${n} = ${S} (${c.v})\n${nh[j]}: ${S} − ${kn.join(' − ')} = ${a[j]} (${c.v})\nĐáp số: ${a[j]} ${c.v}`,_sp:'@img:th4_tbc:'+c.v+':'+nh.map((x,i)=>x+'='+(i===j?'?':a[i])).join(',')+':tb='+m}}});

/* ===== 8) Bài 47 – Rút về đơn vị (hình các đồ vật) ===== */
const RV=[{vat:'hop',o:'hộp bánh',u:'cái bánh',lo:4,hi:12},{vat:'tui',o:'túi kẹo',u:'cái kẹo',lo:5,hi:30},{vat:'can',o:'can dầu',u:'l dầu',lo:5,hi:20},{vat:'xe',o:'xe tải',u:'tấn hàng',lo:3,hi:9},{vat:'bao',o:'bao gạo',u:'kg gạo',lo:10,hi:50},{vat:'khay',o:'khay trứng',u:'quả trứng',lo:10,hi:30},{vat:'chai',o:'chai nước mắm',u:'ml',lo:250,hi:750,b:50},{vat:'thung',o:'thùng sữa',u:'hộp sữa',lo:12,hi:48}];
them(4,47,{id:'th4_rutve',ten:'Bài toán rút về đơn vị (có hình)',muc:2,gen(){const c=P(RV),n1=R(2,9);let n2=R(2,12);if(n2===n1)n2=n1+1;const u=c.b?R(c.lo/c.b,c.hi/c.b)*c.b:R(c.lo,c.hi),T=n1*u,X=n2*u;const t=P(TEN4);
 const q=P([`${n1} ${c.o} như nhau có ${so(T)} ${c.u}. Hỏi ${n2} ${c.o} như thế có bao nhiêu ${c.u}?`,`Nhà ${t} có ${n1} ${c.o} như nhau, chứa ${so(T)} ${c.u}. Hỏi ${n2} ${c.o} như thế chứa bao nhiêu ${c.u}?`,`Cửa hàng ${c.vat==='can'||c.vat==='chai'?'rót':'xếp'} ${so(T)} ${c.u} đều vào ${n1} ${c.o.split(' ')[0]}. Hỏi ${n2} ${c.o.split(' ')[0]} như thế có bao nhiêu ${c.u}?`]);
 const dv=c.u.split(' ')[0];return {q,a:so(X)+' '+dv,n:X,fm:z=>so(z)+' '+dv,g:`Mỗi ${c.o.split(' ')[0]} có: ${so(T)} : ${n1} = ${so(u)} (${dv})\n${n2} ${c.o.split(' ')[0]} có: ${so(u)} × ${n2} = ${so(X)} (${dv})\nĐáp số: ${so(X)} ${c.u}`,_sp:'@img:th4_rutve:'+c.vat+':'+n1+':'+so(T)+' '+dv+':'+n2+':? '+dv,sim:{id:'th4_rutve',v:{n1,tong:T,n2}}}}});

/* ===== 9) Bài 18 – Diện tích hình ghép từ ô vuông trên lưới ===== */
const CANH=[[1,'cm'],[1,'dm'],[1,'m'],[2,'cm'],[3,'cm'],[2,'dm'],[5,'cm']];
const polyo=()=>{const W=R(4,8),H=R(3,5),k=R(6,Math.min(20,W*H-2)),g=Array.from({length:H},()=>Array(W).fill(0));let x=R(0,W-1),y=R(0,H-1);g[y][x]=1;let c=1,t=0;while(c<k&&t<500){t++;const cs=[];g.forEach((r,j)=>r.forEach((v,i)=>{if(v)[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const X=i+dx,Y=j+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&!g[Y][X])cs.push([X,Y])})}));if(!cs.length)break;const [X,Y]=P(cs);g[Y][X]=1;c++}
 let rows=g.map(r=>r.join('')).filter(r=>r.includes('1'));let l=Math.min(...rows.map(r=>r.indexOf('1'))),rr=Math.max(...rows.map(r=>r.lastIndexOf('1')));rows=rows.map(r=>r.slice(l,rr+1));return [rows,c]};
them(4,18,{id:'th4_dt_luoi',ten:'Diện tích hình ghép từ các ô vuông (có hình)',muc:2,gen(){const [s,dv]=P(CANH),t=P(TEN4),vat=P(['tấm bìa','viên gạch men','miếng giấy màu','ô kính']);let rows,c,hcn=R(0,2)===0,d,r;
 if(hcn){d=R(2,9);r=R(2,6);if(d===r)d++;rows=Array(r).fill('1'.repeat(d));c=d*r}else[rows,c]=polyo();if(c<4)return null;
 const S=c*s*s,u=dv+'²';const q=(hcn?`${t} xếp các ${vat} hình vuông cạnh ${s} ${dv} thành một hình chữ nhật như hình.`:`${t} ghép các ${vat} hình vuông cạnh ${s} ${dv} thành hình như bên.`)+' Diện tích của hình đó là bao nhiêu '+(dv==='cm'?'xăng-ti-mét vuông':dv==='dm'?'đề-xi-mét vuông':'mét vuông')+'?';
 const g=(s===1?`Mỗi ô vuông có diện tích 1 ${u}.\n`:`Mỗi ô vuông có diện tích: ${s} × ${s} = ${s*s} (${u}).\n`)+(hcn?`Hình có ${r} hàng, mỗi hàng ${d} ô: ${d} × ${r} = ${c} (ô).\n`:`Đếm được ${c} ô vuông.\n`)+(s===1?`Diện tích: ${c} ${u}`:`Diện tích: ${s*s} × ${c} = ${S} (${u})`);
 const o={q,a:so(S)+' '+u,n:S,fm:z=>so(z)+' '+u,g,_sp:'@img:th4_luoi:'+rows.join(',')+':Mỗi ô vuông có cạnh '+s+' '+dv};if(hcn&&s===1)o.sim={id:'th4_dientich',v:{dai:d,rong:r,dv:{cm:0,dm:1,m:2}[dv]}};return o}});

/* ===== 10) Bài 18, 35 – Diện tích, chu vi hình chữ L ===== */
them(4,18,{id:'th4_hinh_l',ten:'Diện tích hình ghép (hình chữ L) – có hình',muc:3,gen(){const a=R(6,20),b=R(5,16),c=R(2,a-2),d=R(2,b-2),dv=P(['m','cm','dm']),obj=P(dv==='m'?['mảnh vườn','nền nhà','sân chơi','mảnh đất']:['tấm bìa','miếng gỗ','tờ giấy màu']),k=R(0,3);
 const q=`Một ${obj} có dạng như hình bên (các góc đều là góc vuông): chiều ngang ${a} ${dv}, chiều cao ${b} ${dv}, góc trên bên phải bị khuyết một hình chữ nhật ${c} ${dv} × ${d} ${dv}. `+(k?`Tính diện tích ${obj} đó.`:`Tính chu vi ${obj} đó.`);
 const sp='@img:th4_hinhl:'+a+':'+b+':'+c+':'+d+':'+dv,sim={id:'th4_hinhghep',v:{a,b,c,d,cach:R(0,2)}};
 if(!k){const C=2*(a+b);return {q,a:C+' '+dv,n:C,fm:z=>z+' '+dv,g:`Chu vi hình chữ L bằng chu vi hình chữ nhật ${a} ${dv} × ${b} ${dv} (dời các cạnh chỗ khuyết ra ngoài):\n(${a} + ${b}) × 2 = ${C} (${dv})`,_sp:sp,sim}}
 const S=a*b-c*d;return {q,a:so(S)+' '+dv+'²',n:S,fm:z=>so(z)+' '+dv+'²',g:`Cách 1 (bù): diện tích hình chữ nhật lớn trừ phần khuyết.\n${a} × ${b} − ${c} × ${d} = ${a*b} − ${c*d} = ${S} (${dv}²)\nCách 2 (cắt dọc): (${a-c} × ${b}) + (${c} × ${b-d}) = ${(a-c)*b} + ${c*(b-d)} = ${S} (${dv}²)`,_sp:sp,sim}}},[35]);

/* ===== 11) Bài 53 – Phân số chỉ phần tô màu ===== */
const HPS=[['tron','hình tròn',[3,4,5,6,8,10],0],['hcn','hình chữ nhật',[4,6,8,10,12,15],1],['vuong','hình vuông',[4,9,16],1],['bang','băng giấy',[3,4,5,6,7,8,9,10],2]];
them(4,53,{id:'th4_ps_to',ten:'Phân số chỉ phần đã tô màu (có hình)',muc:1,gen(){const [k,ten,ms,kieu]=P(HPS),m=P(ms),t=R(1,m-1),to=R(0,1),x=to?t:m-t,ng=P(TEN4);
 const q=P([`${ng} chia một ${ten} thành ${m} phần bằng nhau rồi tô màu như hình.`,`Một ${ten} được chia thành ${m} phần bằng nhau (như hình).`,`Quan sát ${ten} ${ng} đã tô màu.`])+` Phân số chỉ phần ${to?'đã tô màu':'chưa tô màu'} của ${ten} là:`;
 const o=psOpts(x+'/'+m,[(m-x)+'/'+m,m+'/'+x,x+'/'+(m-x),(x+1)+'/'+m,x+'/'+(m+1)]);if(!o)return null;
 return {q,a:x+'/'+m,opts:o,g:`${ten.charAt(0).toUpperCase()+ten.slice(1)} được chia thành ${m} phần bằng nhau → mẫu số là ${m}.\n${to?'Đã tô màu':'Chưa tô màu'} ${x} phần → tử số là ${x}.\nPhân số: ${x}/${m}`,_sp:'@img:th4_ps:'+k+':'+m+':'+t,sim:{id:'th4_ps',v:{tu:t,mau:m,kieu}}}}});

/* ===== 12) Bài 55 – Phân số bằng nhau trên băng giấy ===== */
them(4,55,{id:'th4_ps_bangnhau',ten:'Phân số bằng nhau – tô màu băng giấy (có hình)',muc:2,gen(){const b=R(2,6),a=R(1,b-1),k=R(2,Math.floor(24/b)),B=b*k,t=P(TEN4);
 const q=`${t} có hai băng giấy dài bằng nhau. Băng trên chia thành ${b} phần bằng nhau, đã tô màu ${a} phần. Băng dưới chia thành ${B} phần bằng nhau. ${t} phải tô màu bao nhiêu phần của băng dưới để phần tô màu ở hai băng dài bằng nhau?`;
 return {q,a:a*k+' phần',n:a*k,fm:z=>z+' phần',g:`Phần tô màu băng trên là ${a}/${b}.\nNhân cả tử số và mẫu số với ${k}: ${a}/${b} = (${a} × ${k})/(${b} × ${k}) = ${a*k}/${B}\nVậy tô màu ${a*k} phần của băng dưới.`,_sp:'@img:th4_ps2:'+a+'/'+b+':0/'+B+':bang',sim:{id:'th4_psbang',v:{a,b,k}}}}});

/* ===== 13) Bài 60 – Cộng phân số (băng giấy) ===== */
const NC=[['đọc','cuốn sách','Ngày thứ nhất {t} đọc được {a} cuốn sách, ngày thứ hai đọc được {c} cuốn sách. Hỏi cả hai ngày {t} đọc được bao nhiêu phần cuốn sách?'],['sơn','bức tường','Buổi sáng {t} sơn được {a} bức tường, buổi chiều sơn được {c} bức tường. Hỏi cả hai buổi {t} sơn được bao nhiêu phần bức tường?'],['sửa','đoạn đường','Đội thứ nhất sửa được {a} đoạn đường, đội thứ hai sửa được {c} đoạn đường. Hỏi cả hai đội sửa được bao nhiêu phần đoạn đường?'],['tưới','vườn rau','{t} tưới {a} vườn rau, em của {t} tưới {c} vườn rau. Hỏi hai bạn đã tưới bao nhiêu phần vườn rau?']];
them(4,60,{id:'th4_ps_cong',ten:'Cộng hai phân số (có hình băng giấy)',muc:2,gen(){const t=P(TEN4),kh=R(0,2)===0;let b,d,a,c;
 if(kh){b=P([2,3,4,5,6]);d=b*P([2,3,4]);if(d>24)d=b*2;a=R(1,b-1);c=R(1,d-1);if(a*d/b+c>=d)return null}else{b=R(3,12);a=R(1,b-2);c=R(1,b-a-1);d=b}
 const M=d,x=a*M/b,s=x+c,A=fr(s,M),loi=R(0,1);const ten=a+'/'+b,ten2=c+'/'+d;
 const q=loi?P(NC)[2].replace(/\{t\}/g,t).replace('{a}',ten).replace('{c}',ten2):`Tính: ${ten} + ${ten2} (quan sát băng giấy)`;
 const o=psOpts(A,[(a+c)+'/'+(b+d),fr(s+1,M),(a+c)+'/'+b,fr(Math.max(1,s-1),M),(a*c)+'/'+d]);if(!o)return null;
 const g=kh?`Quy đồng: ${a}/${b} = ${x}/${M}\n${x}/${M} + ${c}/${M} = ${frd(s,M)}`:`Cộng hai phân số cùng mẫu số: cộng hai tử số, giữ nguyên mẫu số.\n${a}/${b} + ${c}/${b} = ${frd(s,M)}`;
 return {q,a:A,opts:o,g,_sp:'@img:th4_ps2:'+ten+':'+ten2+':cong',sim:{id:'th4_congps',v:{a,b,c,d,phep:0}}}}});

/* ===== 14) Bài 61 – Trừ phân số (băng giấy) ===== */
const NT=['Có {a} cái bánh, {t} ăn {c} cái bánh. Hỏi còn lại bao nhiêu phần cái bánh?','Một tấm vải, cô Ba đã dùng {c} tấm để may áo. Biết lúc đầu có {a} tấm vải. Hỏi còn lại bao nhiêu phần tấm vải?','Bể chứa {a} bể nước. Người ta dùng hết {c} bể. Hỏi trong bể còn lại bao nhiêu phần bể nước?','{t} có {a} giờ để làm bài, {t} đã dùng {c} giờ. Hỏi {t} còn lại bao nhiêu phần của một giờ?'];
them(4,61,{id:'th4_ps_tru',ten:'Trừ hai phân số (có hình băng giấy)',muc:2,gen(){const t=P(TEN4),kh=R(0,2)===0;let b,d,a,c;
 if(kh){d=P([2,3,4,5,6]);b=d*P([2,3,4]);if(b>24)b=d*2;c=R(1,d-1);a=R(1,b-1);if(a<=c*b/d)return null}else{b=R(3,12);a=R(2,b-1);c=R(1,a-1);d=b}
 const M=b,y=c*M/d,r=a-y;if(r<=0)return null;const A=fr(r,M),loi=R(0,1),ten=a+'/'+b,ten2=c+'/'+d;
 const q=loi?P(NT).replace(/\{t\}/g,t).replace('{a}',ten).replace('{c}',ten2):`Tính: ${ten} − ${ten2} (quan sát băng giấy)`;
 const o=psOpts(A,[(a-c)+'/'+Math.max(1,b-d||b),fr(r+1,M),fr(a+y,M),fr(Math.max(1,r-1),M),(a+c)+'/'+b]);if(!o)return null;
 const g=kh?`Quy đồng: ${c}/${d} = ${y}/${M}\n${a}/${M} − ${y}/${M} = ${frd(r,M)}`:`Trừ hai phân số cùng mẫu số: trừ hai tử số, giữ nguyên mẫu số.\n${a}/${b} − ${c}/${b} = ${frd(r,M)}`;
 return {q,a:A,opts:o,g,_sp:'@img:th4_ps2:'+ten+':'+ten2+':tru',sim:{id:'th4_congps',v:{a:Math.min(a,b),b,c,d,phep:1}}}}});

/* ===== 15) Bài 10, 22 – Tiền Việt Nam ===== */
const MG=[1000,2000,5000,10000,20000,50000,100000,200000,500000];
const DO=[['một quyển truyện',0.4],['một hộp bút màu',0.5],['một chiếc cặp sách',0.8],['một đôi dép',0.6],['một quả bóng',0.7],['một bộ đồ chơi xếp hình',0.9],['một chiếc mũ',0.5]];
them(4,10,{id:'th4_tien',ten:'Đếm tiền, mua bán (có hình tờ tiền)',muc:2,gen(){const k=R(2,3),mg=TRON(MG).slice(0,k).sort((x,y)=>y-x),sl=mg.map(()=>R(1,3));if(sl.reduce((x,y)=>x+y,0)>9)return null;const T=mg.reduce((s,m,i)=>s+m*sl[i],0);
 const ai=P([['Mẹ','mẹ'],['Bố','bố'],['Bà','bà'],['Ông','ông'],['Cô giáo','cô giáo'],...TEN4.map(x=>['Bạn '+x,x])]),hoi=R(0,2);const sp='@img:th4_tien:'+mg.map((m,i)=>m+'='+sl[i]).join(','),ds=mg.map((m,i)=>sl[i]+' tờ '+so(m)+' đồng');
 if(hoi===0)return {q:`${ai[0]} có số tiền gồm các tờ tiền như hình${P(['',' (mỗi tờ ghi mệnh giá)',' trong ví'])}. Hỏi ${ai[1]} có tất cả bao nhiêu tiền?`,a:so(T)+' đồng',n:T,fm:z=>so(z)+' đồng',g:'Có: '+ds.join(', ')+'.\n'+mg.map((m,i)=>so(m)+' × '+sl[i]).join(' + ')+' = '+so(T)+' (đồng)',_sp:sp};
 const [mon,tl]=P(DO),gia=Math.max(1000,Math.round(T*tl*(0.8+Math.random()*0.3)/1000)*1000);if(gia>=T)return null;const con=T-gia;
 return {q:`${ai[0]} có các tờ tiền như hình và mua ${mon} giá ${so(gia)} đồng. Hỏi ${ai[1]} còn lại bao nhiêu tiền?`,a:so(con)+' đồng',n:con,fm:z=>so(z)+' đồng',g:'Số tiền có: '+mg.map((m,i)=>so(m)+' × '+sl[i]).join(' + ')+' = '+so(T)+' (đồng)\nCòn lại: '+so(T)+' − '+so(gia)+' = '+so(con)+' (đồng)\nĐáp số: '+so(con)+' đồng',_sp:sp}}});

/* ===== 16) Bài 19 – Năm thuộc thế kỉ nào (trục thời gian) ===== */
them(4,19,{id:'th4_theki',ten:'Năm thuộc thế kỉ nào? (trục thời gian)',muc:2,gen(){const y=R(0,4)===0?100*R(3,20):R(101,2100),c=Math.ceil(y/100);
 const q=P([`Trên trục thời gian, năm ${y} được đánh dấu bằng chấm đỏ. Năm ${y} thuộc thế kỉ nào?`,`Quan sát trục thời gian. Năm ${y} thuộc thế kỉ nào?`,`Một sự kiện xảy ra vào năm ${y} (chấm đỏ trên trục thời gian). Sự kiện đó thuộc thế kỉ nào?`]);
 const o=[c,c-1,c+1,c-2>0?c-2:c+2].filter(x=>x>=1&&x<=22).map(x=>'thế kỉ '+LM[x]);
 return {q,a:'thế kỉ '+LM[c],opts:[...new Set(o)],g:`Thế kỉ ${LM[c]} gồm các năm từ năm ${(c-1)*100+1} đến năm ${c*100}.\nNăm ${y} nằm trong khoảng đó nên thuộc thế kỉ ${LM[c]}.`,_sp:'@img:th4_trucnam:'+y,sim:{id:'th4_theki',v:{nam:y}}}}});

/* ===== 17) Bài 63 – Diện tích hình chữ nhật có cạnh là phân số ===== */
them(4,63,{id:'th4_nhanps_dt',ten:'Nhân phân số – diện tích hình chữ nhật (có hình)',muc:2,gen(){const b=R(2,8),d=R(2,8),a=R(1,b-1),c=R(1,d-1);if(a*d<c*b)return null;const t=a*c,m=b*d,A=fr(t,m);
 const obj=P(['tấm bìa','mảnh vải','tấm kính','khu đất nhỏ','ô cửa sổ']);const q=`Một ${obj} hình chữ nhật có chiều dài ${a}/${b} m, chiều rộng ${c}/${d} m (như hình). Tính diện tích ${obj} đó.`;
 const o=psOpts(A+' m²',[(a+c)+'/'+(b+d)+' m²',fr(a*d,b*c)+' m²',fr(a*d+b*c,m)+' m²',fr(t+1,m)+' m²']);if(!o)return null;
 return {q,a:A+' m²',opts:o,g:`Diện tích: ${a}/${b} × ${c}/${d} = (${a} × ${c})/(${b} × ${d}) = ${frd(t,m)} (m²)`,_sp:'@img:th4_nhanps:'+a+'/'+b+':'+c+'/'+d,sim:{id:'th4_nhanps',v:{a,b,c,d}}}}});

/* ===== 18) Bài 31 – Nhận biết hình bình hành, hình thoi trên lưới ô vuông ===== */
const HL={hbh:{dung:['hbh','hbh2'],sai:['thang','thang2','tugiac'],ten:'hình bình hành'},thoi:{dung:['thoi','thoi2'],sai:['hbh','hbh2','hcn','thang','thang2','tugiac'],ten:'hình thoi'}};
them(4,31,{id:'th4_hinhluoi',ten:'Nhận biết hình bình hành, hình thoi (có hình lưới ô vuông)',muc:1,gen(){const k=P(['hbh','thoi']),c=HL[k],dung=P(c.dung),sai=TRON(c.sai).slice(0,3),ds=TRON([dung,...sai]),i=ds.indexOf(dung),t=P(TEN4);
 const q=P([`${t} vẽ bốn hình trên giấy kẻ ô vuông như hình.`,`${t} cắt bốn miếng bìa như hình.`,`Quan sát các hình ${t} vẽ trên lưới ô vuông.`,`Trên bảng, ${t} vẽ bốn tứ giác A, B, C, D.`,`Trong giờ Toán, ${t} vẽ bốn tứ giác lên giấy kẻ ô.`])+P([` Hình nào là ${c.ten}?`,` Trong các hình A, B, C, D, hình nào là ${c.ten}?`,` Hãy chỉ ra ${c.ten} trong các hình trên.`]);
 const g=k==='hbh'?'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.\nĐếm ô vuông: hình '+'ABCD'[i]+' có hai cặp cạnh đối diện song song và bằng nhau.':'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.\nĐếm ô vuông: hình '+'ABCD'[i]+' có bốn cạnh bằng nhau và các cặp cạnh đối diện song song.';
 return {q,a:'Hình '+'ABCD'[i],opts:['Hình A','Hình B','Hình C','Hình D'],g,_sp:'@img:th4_hinhluoi:'+ds.join(',')}}});

/* ============ LUẬT GẮN HÌNH (HG) + MÔ PHỎNG (SG) CHO BỘ SINH LỚP 4 CÓ SẴN ============ */
if(typeof SG==='undefined'||typeof HG==='undefined')return;
const q_=it=>String(it&&it.q||'');
/* Góc */
SG['dogoc']=it=>{const q=q_(it);if(/^Góc vuông/.test(q))return {id:'th4_goc',v:{g:90}};if(/^Góc bẹt/.test(q))return {id:'th4_goc',v:{g:180}};if(/^Lúc 3 giờ/.test(q))return {id:'th4_dongho',v:{gio:3,phut:0}};if(/^Dụng cụ nào dùng để đo góc/.test(q))return {id:'th4_goc',v:{g:60}};return null};
SG['loaigoc']=it=>{const m=q_(it).match(/^Góc có số đo (\d+)°/);return m?{id:'th4_goc',v:{g:+m[1]}}:null};
SG['tb4x_8_2']=it=>{const m=q_(it).match(/^Góc có số đo (\d+)°/);return m?{id:'th4_goc',v:{g:+m[1]}}:null};
SG['tb4x_8_1']=it=>({id:'th4_goc',v:{g:90}}); /* không nạp số đo lấy từ đáp án: mở góc vuông làm mốc so sánh */
/* Hàng, lớp – bàn tính (chỉ nạp số đã cho trong đề) */
const soTrongDe=re=>it=>{const m=q_(it).match(re);if(!m)return null;const n=N(m[1]);return n>=0&&n<=999999999?{id:'th4_bantinh',v:{so:n}}:null};
SG['hanglop']=soTrongDe(/^Trong số ([\d ]+?), chữ số/);
SG['tb4x_10_1']=it=>{const m=q_(it).match(/^(?:Trong số|Viết số) ([\d ]+?)(?:,| thành tổng)/);return m?{id:'th4_bantinh',v:{so:N(m[1])}}:null};
SG['tb4x_11_1']=soTrongDe(/của số ([\d ]+?) (?:là|gồm)/);
SG['tb4x_11_2']=soTrongDe(/trong số ([\d ]+?) \(/);
SG['tb4x_12_1']=soTrongDe(/^Số ([\d ]+?) gồm mấy triệu/);
SG['tb4x_12_2']=soTrongDe(/(?:số dân|sản phẩm là) ([\d ]+?)\./);
SG['tb4x_10_2']=it=>{const m=q_(it).match(/^Số liền (?:trước|sau) của ([\d ]+?) là/);return m?{id:'th4_bantinh',v:{so:N(m[1])}}:null};
/* Làm tròn */
const lt=re=>it=>{const m=q_(it).match(re);return m?{id:'th4_lamtron',v:{so:N(m[1])}}:null};
SG['lamtron']=lt(/Làm tròn số ([\d ]+?) đến/);SG['tb4x_13_1']=lt(/^(?:Làm tròn số|Số) ([\d ]+?) (?:đến|làm tròn)/);SG['tb4x_13_2']=lt(/có ([\d ]+?) người/);
/* Tổng – hiệu */
SG['th']=it=>{const m=q_(it).match(/có tất cả (\d+) .+?\. \S+ có nhiều hơn \S+ (\d+) /);return m?{id:'th4_tonghieu',v:{tong:+m[1],hieu:+m[2]}}:null};
HG['th']=it=>{const m=q_(it).match(/^(\S+) và (\S+) có tất cả (\d+) (.+?)\. \1 có nhiều hơn \2 (\d+) /);if(!m)return '';const T=+m[3],H=+m[5];if((T-H)%2||H>=T)return '';const b=(T-H)/2,dv=m[4];return '@img:th4_tonghieu:'+m[1]+':'+m[2]+':'+(b+H)+':'+b+':'+T+' '+dv+':'+H+' '+dv+':?:?'};
SG['tb4x_25_1']=it=>{const m=q_(it).match(/tổng của chúng là (\d+) và hiệu của chúng là (\d+)/);return m?{id:'th4_tonghieu',v:{tong:+m[1],hieu:+m[2]}}:null};
HG['tb4x_25_1']=it=>{const m=q_(it).match(/tổng của chúng là (\d+) và hiệu của chúng là (\d+)/);if(!m)return '';const T=+m[1],H=+m[2];if((T-H)%2||H>=T)return '';return '@img:th4_tonghieu:Số lớn:Số bé:'+((T+H)/2)+':'+((T-H)/2)+':'+T+':'+H+':?:?'};
SG['nc4d']=it=>{const m=q_(it).match(/tổng số tuổi của (?:bố|mẹ) và \S+ là (\d+) tuổi, (?:bố|mẹ) hơn \S+ (\d+) tuổi|Tổng số tuổi của mẹ và \S+ là (\d+) tuổi\. Mẹ hơn \S+ (\d+) tuổi/);if(!m)return null;const T=+(m[1]||m[3]),H=+(m[2]||m[4]);return {id:'th4_tonghieu',v:{tong:T,hieu:H}}};
SG['hcn4']=it=>{const q=q_(it);let m=q.match(/chu vi (\d+) m, (?:chiều dài hơn chiều rộng|chiều rộng kém chiều dài) (\d+) m/);if(m)return {id:'th4_tonghieu',v:{tong:+m[1]/2,hieu:+m[2]}};m=q.match(/Nửa chu vi .*? là (\d+) m, chiều dài hơn chiều rộng (\d+) m/);return m?{id:'th4_tonghieu',v:{tong:+m[1],hieu:+m[2]}}:null};
/* Trung bình cộng */
const tbcSim=a=>{if(a.length<2||a.length>5||a.some(x=>!(x>=0&&x<=200)))return null;const v={n:a.length};['a','b','c','d','e'].forEach((k,i)=>{v[k]=i<a.length?a[i]:0});return {id:'th4_tbc',v}};
SG['tbc']=it=>{const m=q_(it).match(/các số: ([\d; ]+)$/);return m?tbcSim(m[1].split(';').map(x=>+x.trim())):null};
HG['tbc']=it=>{const m=q_(it).match(/các số: ([\d; ]+)$/);if(!m)return '';const a=m[1].split(';').map(x=>+x.trim());if(a.length<2||a.length>5||a.some(x=>!(x>0)))return '';return '@img:th4_tbc::'+a.map((x,i)=>'Số '+(i+1)+'='+x).join(',')};
SG['nc4b']=it=>{const m=q_(it).match(/lần lượt cân nặng (\d+) kg, (\d+) kg và (\d+) kg/);return m?tbcSim([+m[1],+m[2],+m[3]]):null};
HG['nc4b']=it=>{const q=q_(it);let m=q.match(/^Ba bạn (\S+), (\S+) và (\S+) lần lượt cân nặng (\d+) kg, (\d+) kg và (\d+) kg/);if(m)return '@img:th4_tbc:kg:'+m[1]+'='+m[4]+','+m[2]+'='+m[5]+','+m[3]+'='+m[6];
 m=q.match(/^Trung bình cộng của ba số là (\d+)\. Số thứ nhất là (\d+), số thứ hai là (\d+)\./);if(m)return '@img:th4_tbc::Số thứ nhất='+m[2]+',Số thứ hai='+m[3]+',Số thứ ba=?:tb='+m[1];
 m=q.match(/^Trung bình cộng của hai số là (\d+)\. Biết một số là (\d+)\./);if(m)return '@img:th4_tbc::Số đã biết='+m[2]+',Số còn lại=?:tb='+m[1];return ''};
/* Rút về đơn vị */
SG['tb4x_47_1']=it=>{const q=q_(it);let m=q.match(/^(\d+) hộp bút như nhau có (\d+) cái bút\. Hỏi (\d+) hộp/);if(!m)m=q.match(/^(\d+) xe tải như nhau chở được (\d+) tấn hàng\. Hỏi (\d+) xe/);if(!m)m=q.match(/trong (\d+) giờ đi được (\d+) km\. Hỏi trong (\d+) giờ/);if(m)return {id:'th4_rutve',v:{n1:+m[1],tong:+m[2],n2:+m[3]}};return null};
/* Đơn vị đo khối lượng, diện tích */
const kl=kg=>kg>=0&&kg<=999999?{id:'th4_bangdv',v:{so:kg,loai:0}}:null,dtc=c=>c>=0&&c<=999999?{id:'th4_bangdv',v:{so:c,loai:1}}:null;
SG['yen']=it=>{const q=q_(it);let m;if((m=q.match(/^(\d+) tạ = … kg/)))return kl(+m[1]*100);if((m=q.match(/^(\d+) tấn = … kg/)))return kl(+m[1]*1000);if((m=q.match(/^(\d+) kg = … yến/)))return kl(+m[1]);if((m=q.match(/^(\d+) tấn (\d+) kg = … kg/)))return kl(+m[1]*1000+ +m[2]);return null};
SG['tb4x_17_1']=it=>{const q=q_(it);let m;if((m=q.match(/: (\d+) tạ … ([\d ]+) kg/)))return kl(+m[1]*100);if((m=q.match(/^(\d+) tấn (\d+) tạ = … kg/)))return kl(+m[1]*1000+ +m[2]*100);return null};
SG['tb4x_17_2']=it=>{const m=q_(it).match(/chở (\d+) tấn (\d+) tạ gạo/);return m?kl(+m[1]*1000+ +m[2]*100):null};
SG['dtdv']=it=>{const q=q_(it);let m;if((m=q.match(/^(\d+) m² = … dm²/)))return dtc(+m[1]*10000);if((m=q.match(/^(\d+) cm² = … dm²/)))return dtc(+m[1]);if((m=q.match(/^(\d+) m² (\d+) dm² = … dm²/)))return dtc(+m[1]*10000+ +m[2]*100);return null};
SG['tb4x_18_2']=it=>{const m=q_(it).match(/: (\d+) m² … (\d+) dm²/);return m?dtc(+m[1]*10000):null};
SG['tb4x_18_1']=it=>{const m=q_(it).match(/chiều dài (\d+) m, chiều rộng (\d+) m/);return m&&+m[1]<=15&&+m[2]<=10?{id:'th4_dientich',v:{dai:+m[1],rong:+m[2],dv:2}}:null};
/* Thế kỉ */
const tk=it=>{const m=q_(it).match(/^Năm (\d+) thuộc thế kỉ nào/);return m?+m[1]:0};
SG['giay']=it=>{const y=tk(it);return y?{id:'th4_theki',v:{nam:y}}:null};HG['giay']=it=>{const y=tk(it);return y?'@img:th4_trucnam:'+y:''};
SG['tb4x_19_1']=SG['giay'];HG['tb4x_19_1']=HG['giay'];
/* Biểu đồ cột */
SG['bdc4']=it=>{const m=q_(it).match(/Lớp 4A: (\d+) cây; Lớp 4B: (\d+) cây; Lớp 4C: (\d+) cây; Lớp 4D: (\d+) cây/);return m?{id:'th4_bdcot',v:{n:4,a:+m[1],b:+m[2],c:+m[3],d:+m[4],e:0}}:null};
HG['bdc4']=it=>{const m=q_(it).match(/Lớp 4A: (\d+) cây; Lớp 4B: (\d+) cây; Lớp 4C: (\d+) cây; Lớp 4D: (\d+) cây/);return m?'@img:bdcot:Số cây:Số cây:4A='+m[1]+',4B='+m[2]+',4C='+m[3]+',4D='+m[4]+':Lớp':''};
SG['tb4x_50_1']=it=>{const m=q_(it).match(/Thứ Hai: (\d+) quyển; Thứ Ba: (\d+) quyển; Thứ Tư: (\d+) quyển; Thứ Năm: (\d+) quyển/);return m?{id:'th4_bdcot',v:{n:4,a:+m[1],b:+m[2],c:+m[3],d:+m[4],e:0}}:null};
/* Xác suất – hộp bóng */
SG['tb4x_51_1']=it=>{const m=q_(it).match(/có (\d+) quả bóng đỏ và (\d+) quả bóng xanh/);return m&&+m[1]<=10&&+m[2]<=10?{id:'th4_hopbong',v:{do:+m[1],xanh:+m[2]}}:null};
/* Phân số */
const KPS={'hình chữ nhật':['hcn',1],'hình tròn':['tron',0],'băng giấy':['bang',2]};
HG['tb4x_53_2']=it=>{const m=q_(it).match(/^Một (hình chữ nhật|hình tròn|băng giấy) được chia thành (\d+) phần bằng nhau, đã tô màu (\d+) phần/);if(!m)return '';const k=KPS[m[1]][0],b=+m[2];if(k==='hcn'&&[3,5,7,11].includes(b))return '@img:th4_ps:bang:'+b+':'+m[3];return '@img:th4_ps:'+k+':'+b+':'+m[3]};
SG['tb4x_53_2']=it=>{const m=q_(it).match(/^Một (hình chữ nhật|hình tròn|băng giấy) được chia thành (\d+) phần bằng nhau, đã tô màu (\d+) phần/);return m?{id:'th4_ps',v:{tu:+m[3],mau:+m[2],kieu:KPS[m[1]][1]}}:null};
SG['tb4x_53_1']=it=>{const m=q_(it).match(/Phân số (\d+)\/(\d+)/);return m&&+m[2]<=12?{id:'th4_ps',v:{tu:+m[1],mau:+m[2],kieu:2}}:null};
SG['tb4x_54_1']=it=>{const m=q_(it).match(/^Phân số (\d+)\/(\d+) lớn hơn 1/);return m&&+m[2]<=12&&+m[1]<=36?{id:'th4_ps',v:{tu:+m[1],mau:+m[2],kieu:2}}:null};
SG['tb4x_58_1']=it=>{const m=q_(it).match(/: (\d+)\/(\d+) … 1/);return m&&+m[2]<=12&&+m[1]<=36?{id:'th4_ps',v:{tu:+m[1],mau:+m[2],kieu:2}}:null};
SG['psbn4']=it=>{const q=q_(it);const ok=(a,b,k)=>a<=12&&b>=1&&b<=12&&Number.isInteger(k)&&k>=1&&k<=15?{id:'th4_psbang',v:{a,b,k}}:null;let m=q.match(/^Viết phân số bằng (\d+)\/(\d+) và có mẫu số là (\d+)/);if(m)return ok(+m[1],+m[2],+m[3]/+m[2]);m=q.match(/^Rút gọn để tìm phân số bằng (\d+)\/(\d+)/);if(m){const g=gcd(+m[1],+m[2]);return ok(+m[1]/g,+m[2]/g,g)}return null};
SG['tb4x_56_1']=it=>{const m=q_(it).match(/^Rút gọn phân số (\d+)\/(\d+)/);if(!m)return null;const g=gcd(+m[1],+m[2]);return +m[2]/g<=12&&g<=6?{id:'th4_psbang',v:{a:+m[1]/g,b:+m[2]/g,k:g}}:null};
SG['qd4']=it=>{const m=q_(it).match(/hai phân số (\d+)\/(\d+) và (\d+)\/(\d+)/);return m?{id:'th4_sosanhps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4]}}:null};
SG['ss4']=SG['qd4'];
const cong=(re,phep)=>it=>{const m=q_(it).match(re);if(!m)return null;const v=[+m[1],+m[2],+m[3],+m[4]];return v.every(x=>x>=0&&x<=12)&&v[1]&&v[3]?{id:'th4_congps',v:{a:v[0],b:v[1],c:v[2],d:v[3],phep}}:null};
SG['cps4']=cong(/^Tính: (\d+)\/(\d+) \+ (\d+)\/(\d+)/,0);SG['tps4']=cong(/^Tính: (\d+)\/(\d+) – (\d+)\/(\d+)/,1);SG['tb4x_60_1']=SG['cps4'];SG['tb4x_61_1']=SG['tps4'];
SG['ps4']=it=>{const q=q_(it);if(/\+/.test(q))return cong(/^Tính: (\d+)\/(\d+) \+ (\d+)\/(\d+)/,0)(it);if(/–/.test(q))return cong(/^Tính: (\d+)\/(\d+) – (\d+)\/(\d+)/,1)(it);const m=q.match(/^Rút gọn phân số (\d+)\/(\d+)/);if(m){const g=gcd(+m[1],+m[2]);return +m[2]/g<=12&&g<=6?{id:'th4_psbang',v:{a:+m[1]/g,b:+m[2]/g,k:g}}:null}return null};
SG['tb4x_60_2']=it=>{const m=q_(it).match(/được (\d+)\/(\d+) cuốn sách, ngày thứ hai đọc được (\d+)\/(\d+) cuốn/);return m?{id:'th4_congps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4],phep:0}}:null};
/* hình băng giấy cho cộng, trừ phân số (chỉ khi vẽ được rõ: mẫu ≤ 12, tổng/hiệu ≤ 1 băng hoặc mẫu chung ≤ 24) */
const lcm=(a,b)=>a/gcd(a,b)*b;
const hgPS=(re,kieu)=>it=>{const m=q_(it).match(re);if(!m)return '';const [a,b,c,d]=[+m[1],+m[2],+m[3],+m[4]];if(!(b<=12&&d<=12&&a<=b&&c<=d))return '';if(b!==d&&lcm(b,d)>24)return '';if(b===d&&kieu==='cong'&&a+c>2*b)return '';if(b===d&&kieu==='tru'&&c>a)return '';return '@img:th4_ps2:'+a+'/'+b+':'+c+'/'+d+':'+kieu};
HG['cps4']=hgPS(/^Tính: (\d+)\/(\d+) \+ (\d+)\/(\d+)/,'cong');HG['tps4']=hgPS(/^Tính: (\d+)\/(\d+) – (\d+)\/(\d+)/,'tru');HG['tb4x_60_1']=HG['cps4'];HG['tb4x_61_1']=HG['tps4'];
HG['tb4x_60_2']=hgPS(/được (\d+)\/(\d+) cuốn sách, ngày thứ hai đọc được (\d+)\/(\d+) cuốn/,'cong');
/* Phân số của một số, nhân phân số */
SG['pscua4']=it=>{const m=q_(it).match(/^Tìm (\d+)\/(\d+) của (\d+)/);return m&&+m[3]<=60?{id:'th4_psso',v:{tong:+m[3],tu:+m[1],mau:+m[2]}}:null};
SG['tb4x_65_1']=it=>{const m=q_(it).match(/có (\d+) (?:học sinh|kg gạo|cây), trong đó (\d+)\/(\d+) số/);return m&&+m[1]<=60?{id:'th4_psso',v:{tong:+m[1],tu:+m[2],mau:+m[3]}}:null};
SG['nhanps4']=it=>{const m=q_(it).match(/^Tính: (\d+)\/(\d+) × (\d+)\/(\d+)/);return m&&+m[2]<=10&&+m[4]<=10?{id:'th4_nhanps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4]}}:null};
SG['tb4x_63_1']=it=>{const m=q_(it).match(/chiều dài (\d+)\/(\d+) m, chiều rộng (\d+)\/(\d+) m/);return m?{id:'th4_nhanps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4]}}:null};
HG['tb4x_63_1']=it=>{const m=q_(it).match(/chiều dài (\d+)\/(\d+) m, chiều rộng (\d+)\/(\d+) m/);return m?'@img:th4_nhanps:'+m[1]+'/'+m[2]+':'+m[3]+'/'+m[4]:''};
})();
;
/* sinh_th5.js — BỘ SINH CÂU HỎI TOÁN LỚP 5 CÓ HÌNH + MÔ PHỎNG (tự biên soạn theo DẠNG bài SGK KNTT, không chép sách)
   + luật HG/SG gắn hình tĩnh và nút ▶ Mô phỏng cho các bộ sinh lớp 5 có sẵn (không sửa mã bộ sinh cũ).
   Cần: dg_th5.js (bộ vẽ th5_*), sim_th5.js (mô phỏng th5_*); dùng lại bộ vẽ có sẵn: s6_hinhps, s6_dattinh, s6_lophang, sodo, bang, bdtron, n01tron, n01hcn, n01vuong, n05_bando, b30_qd. */
(function(){if(typeof TOAN==='undefined')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const TRON=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
const R6=x=>+(+x).toFixed(6);
/* số kiểu Việt Nam: 12 345,67 */
const vn=x=>{x=R6(x);const am=x<0;x=Math.abs(x);let [i,d]=String(x).split('.');i=i.length>=4?i.replace(/\B(?=(\d{3})+(?!\d))/g,' '):i;return (am?'−':'')+i+(d?','+d:'')};
const fr=(t,m)=>{const g=gcd(t,m);return m/g===1?String(t/g):(t/g)+'/'+(m/g)};
const frd=(t,m)=>{const g=gcd(t,m);return g>1&&t?t+'/'+m+' = '+fr(t,m):t+'/'+m};
const giaTri=s=>{const m=String(s).trim().match(/^(−?[\d ]+(?:,\d+)?)(?:\s+(.*))?$/);return m?[+m[1].replace(/\s/g,'').replace(',','.').replace('−','-'),(m[2]||'').trim()]:null};
const U=(dung,ds)=>{const o=[dung],gd=giaTri(dung);for(const d of ds){if(o.length>=4)break;if(d==null||/NaN|undefined|Infinity/.test(String(d)))continue;const gx=giaTri(d);if(gd&&gx&&gx[1]===gd[1]&&Math.abs(gx[0]-gd[0])<1e-9)continue;if(!o.includes(d))o.push(d)}return o};
const TEN5=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo','Việt','Quân','Hải','Yến'];
const hai=()=>{const a=P(TEN5);let b=P(TEN5);while(b===a)b=P(TEN5);return [a,b]};
const q_=it=>String(it&&it.q||'');
const num=s=>+String(s).replace(/\s/g,'').replace(',','.');
const them=(lop,bai,g,them_bai)=>{TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;{const g0=g.gen;g.gen=function(){for(let k=0;k<40;k++){const r=g0.call(this);if(r)return r}return null}}g._lop=lop;TOAN[lop].push(g);if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};[bai].concat(them_bai||[]).forEach(b=>{const L=BAITOAN[lop]['Bài '+b]=BAITOAN[lop]['Bài '+b]||[];if(!L.includes(g.id))L.push(g.id)})}if(typeof HG!=='undefined')HG[g.id]=it=>it._sp||''};
const psOpts=(dung,ds)=>{const v=s=>{const m=String(s).match(/^(\d+)\/(\d+)$/);return m?+m[1]/+m[2]:+s};const out=[dung];for(const d of ds){if(out.length>=4)break;const x=v(d);if(!isFinite(x)||out.some(o=>Math.abs(v(o)-x)<1e-9))continue;out.push(d)}return out.length>=3?out:null};
const gp=(h,m)=>h+' giờ'+(m?' '+m+' phút':'');
const kd=(h,m)=>h?h+' giờ '+m+' phút':m+' phút';
const kq=(h,m)=>h+' giờ '+m+' phút';
const TILE=[100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000,2000000,5000000,10000000];

/* ===== 1) Bài 4 / 10 / 36 – Phân số thập phân, số thập phân, phần trăm trên lưới ô =====
   Tách theo phạm vi bài: Bài 4 chỉ hỏi phân số thập phân; Bài 10 hỏi số thập phân; Bài 36 hỏi tỉ số phần trăm. */
const luoiGen=k=>function(){const mau=R(0,3)?100:10,t=mau===100?R(3,97):R(1,9),khong=R(0,3)===0,val=khong?mau-t:t;if(val%10===0&&mau===100&&R(0,1))return null;
 const ai=P(TEN5),vat=P(mau===100?['hình vuông','tấm bìa hình vuông','tờ giấy hình vuông']:['băng giấy','thanh sô-cô-la','dải ruy băng']);
 const hinh=(mau===100?P(['Một '+vat+' được chia thành 100 ô vuông bằng nhau','Bạn '+ai+' chia một '+vat+' thành 100 ô vuông bằng nhau'])+', trong đó có '+t+' ô được tô màu':P(['Một '+vat+' được chia thành 10 phần bằng nhau','Bạn '+ai+' chia một '+vat+' thành 10 phần bằng nhau'])+', trong đó có '+t+' phần được tô màu'),to=khong?'không tô màu':'đã tô màu';
 const sp='@img:th5_luoi:'+mau+':'+t,sim={id:'th5_luoi100',v:{tu:t,mau}};
 const g0=(khong?'Số phần không tô màu: '+mau+' − '+t+' = '+val+' (phần).\n':'Số phần đã tô màu: '+t+' phần trong '+mau+' phần bằng nhau.\n')+'Phần '+to+' là '+val+'/'+mau;
 if(k===0)return {q:hinh+' (như hình). Viết phân số thập phân chỉ phần '+to+'.',a:val+'/'+mau,opts:U(val+'/'+mau,[(mau-val)+'/'+mau,val+'/'+(mau===10?100:10),val+'/1000',(val+1)+'/'+mau]),g:g0+'.',_sp:sp,sim};
 if(k===1){const d=vn(val/mau);return {q:hinh+' (như hình). Viết số thập phân chỉ phần '+to+' của hình.',a:d,opts:U(d,[vn(val/(mau*10)),vn(val/(mau/10)),vn((mau-val)/mau),vn(val/1000)]),g:g0+' = '+d+'.',_sp:sp,sim}}
 const pt=vn(val/mau*100)+'%';return {q:hinh+' (như hình). Phần '+to+' chiếm bao nhiêu phần trăm cả hình?',a:pt,opts:U(pt,[vn((mau-val)/mau*100)+'%',vn(val/mau*10)+'%',vn(val)+'%',vn(val/mau)+'%']),g:g0+' = '+vn(val/mau*100)+'/100 = '+pt+'.',_sp:sp,sim}};
them(5,4,{id:'th5_luoi_pstp',ten:'Phân số thập phân chỉ phần tô màu trên lưới ô (có hình)',muc:1,gen:luoiGen(0)},[68]);
them(5,10,{id:'th5_luoi_stp',ten:'Số thập phân chỉ phần tô màu trên lưới ô (có hình)',muc:1,gen:luoiGen(1)},[14,30]);
them(5,36,{id:'th5_luoi_pt',ten:'Tỉ số phần trăm chỉ phần tô màu trên lưới ô (có hình)',muc:1,gen:luoiGen(2)},[40,70]);

/* ===== 2) Bài 10 – Số thập phân trên tia số ===== */
them(5,10,{id:'th5_tiaso_stp',ten:'Đọc số thập phân trên tia số (có hình)',muc:2,gen(){const kieu=R(0,2);let lo,step;if(kieu===0){lo=R(0,9);step=0.1}else if(kieu===1){lo=R6(R(0,9)+R(0,9)/10);step=0.01}else{lo=0;step=0.1}
 const hi=R6(lo+10*step),j=R(1,9),x=R6(lo+j*step),ten=P(['A','M','B','K','P','C','D','N','H','E']),k=R(0,2),mo=P(['Quan sát tia số (như hình).','Cho tia số như hình.','Bạn '+P(TEN5)+' vẽ một tia số (như hình).','Trên tia số (như hình) có đánh dấu điểm '+ten+'.']);
 const sp='@img:th5_tiaso:'+vn(lo)+':'+vn(hi)+':10:ghi=dau:diem='+ten+'@'+vn(x),sim={id:'th5_tiaso',v:{a:x,b:lo}};
 const g0='Đoạn từ '+vn(lo)+' đến '+vn(hi)+' được chia thành 10 phần bằng nhau, mỗi phần là '+vn(step)+'.\nĐiểm '+ten+' cách '+vn(lo)+' là '+j+' phần nên ứng với số '+vn(lo)+' + '+j+' × '+vn(step)+' = '+vn(x)+'.';
 const doan=' Đoạn từ '+vn(lo)+' đến '+vn(hi)+' được chia thành 10 phần bằng nhau.';
 if(k<=1)return {q:mo+doan+' '+P(['Điểm '+ten+' ứng với số thập phân nào?','Số thập phân ứng với điểm '+ten+' là số nào?','Hỏi điểm '+ten+' biểu diễn số thập phân nào?']),a:vn(x),opts:U(vn(x),[vn(R6(x+step)),vn(R6(x-step)),vn(R6(lo+(10-j)*step)),vn(R6(lo+j*step*10))]),g:g0,_sp:sp,sim};
 const ds=x.toFixed(2).split('.')[1],h=step===0.01?R(0,1):0,cs=+ds[h];
 return {q:mo+doan+' Số thập phân ứng với điểm '+ten+' có chữ số hàng '+(h?'phần trăm':'phần mười')+' là chữ số nào?',a:String(cs),n:cs,fm:String,opts:U(String(cs),[String(+ds[1-h]),String(j),String((cs+1)%10),String(Math.floor(x)%10)]),g:g0+'\nChữ số hàng '+(h?'phần trăm':'phần mười')+' của '+vn(x)+' là '+cs+'.',_sp:sp,sim}}},[11]);

/* ===== 3) Bài 11 – So sánh số thập phân (bảng số liệu) ===== */
const SSCT=[{dl:'Chiều cao (m)',ng:'cao',lon:'cao nhất',be:'thấp nhất',sinh:()=>R6(1+R(30,60)/100)},{dl:'Cân nặng (kg)',ng:'nặng',lon:'nặng nhất',be:'nhẹ nhất',sinh:()=>R6(R(28,36)+R(0,9)/10)},{dl:'Thời gian chạy 60 m (giây)',ng:'chạy',lon:'chạy chậm nhất',be:'chạy nhanh nhất',sinh:()=>R6(R(9,12)+R(0,99)/100)},{dl:'Quãng đường đi bộ (km)',ng:'đi',lon:'đi được xa nhất',be:'đi được gần nhất',sinh:()=>R6(R(1,3)+R(1,99)/100)}];
them(5,11,{id:'th5_sosanh_bang',ten:'So sánh, sắp xếp số thập phân trong bảng số liệu (có hình)',muc:2,gen(){const c=P(SSCT),n=R(3,4);const ten=[];while(ten.length<n){const t=P(TEN5);if(!ten.includes(t))ten.push(t)}
 const v=[];let tt=0;while(v.length<n&&tt++<200){const x=c.sinh();if(!v.some(y=>Math.abs(y-x)<1e-9))v.push(x)}if(v.length<n)return null;
 /* làm câu khó hơn: ít nhất hai số cùng phần nguyên */if(new Set(v.map(Math.floor)).size===n)return null;
 const sp='@img:bang:Tên;'+ten.join(';')+'|'+c.dl+';'+v.map(vn).join(';'),sim={id:'th5_tiaso',v:{a:v[0],b:v[1]}};const k=R(0,2),imax=v.indexOf(Math.max(...v)),imin=v.indexOf(Math.min(...v));
 const thu=v.map((x,i)=>i).sort((a,b)=>v[a]-v[b]);const ds=' ('+ten.map((t,i)=>t+': '+vn(v[i])).join('; ')+')';const g0='So sánh phần nguyên trước, phần nguyên bằng nhau thì so sánh hàng phần mười, rồi hàng phần trăm.\nThứ tự từ bé đến lớn: '+thu.map(i=>vn(v[i])).join(' < ')+'.';
 if(k===0)return {q:'Bảng (như hình) ghi '+c.dl.toLowerCase()+' của một số bạn'+ds+'. Bạn nào '+c.lon+'?',a:ten[imax],opts:ten.slice(),g:g0+'\nSố lớn nhất là '+vn(v[imax])+' nên bạn '+ten[imax]+' '+c.lon+'.',_sp:sp,sim};
 if(k===1)return {q:'Bảng (như hình) ghi '+c.dl.toLowerCase()+' của một số bạn'+ds+'. Bạn nào '+c.be+'?',a:ten[imin],opts:ten.slice(),g:g0+'\nSố bé nhất là '+vn(v[imin])+' nên bạn '+ten[imin]+' '+c.be+'.',_sp:sp,sim};
 const dung=thu.map(i=>ten[i]).join(', '),sai=[thu.slice().reverse().map(i=>ten[i]).join(', '),ten.join(', '),TRON(ten).join(', '),TRON(ten).join(', ')];
 return {q:'Bảng (như hình) ghi '+c.dl.toLowerCase()+' của một số bạn'+ds+'. Viết tên các bạn theo thứ tự số đo từ bé đến lớn.',a:dung,opts:U(dung,sai),g:g0+'\nVậy thứ tự: '+dung+'.',_sp:sp,sim}}},[30]);

/* ===== 4) Bài 13 – Làm tròn số thập phân trên tia số ===== */
them(5,13,{id:'th5_lamtron_ts',ten:'Làm tròn số thập phân – quan sát trên tia số (có hình)',muc:2,gen(){const h=R(0,1);let lo,x;if(h===0){lo=R(0,30);x=R6(lo+R(1,9)/10)}else{lo=R6(R(0,20)+R(0,9)/10);x=R6(lo+R(1,9)/100)}
 const st=h?0.01:0.1,hi=R6(lo+10*st),mid=R6((lo+hi)/2),kqv=x>=mid-1e-9?hi:lo,khac=kqv===hi?lo:hi,hang=h?'hàng phần mười':'hàng đơn vị',ten=P(['M','A','K']);
 const ctx=P([['Trên tia số (như hình), điểm '+ten+' biểu diễn số '+vn(x)+'.',''],['Chiều dài một sợi dây là '+vn(x)+' m (điểm '+ten+' trên tia số).',' m'],['Một bao gạo cân nặng '+vn(x)+' kg (điểm '+ten+' trên tia số).',' kg']]);
 const sp='@img:th5_tiaso:'+vn(lo)+':'+vn(hi)+':10:ghi=dau:diem='+ten+'@'+vn(x)+':giua',sim={id:'th5_lamtron',v:{x,hang:h}};
 const sau=Math.round(x/st)%10;const a=vn(kqv)+ctx[1];
 return {q:ctx[0]+' Làm tròn số '+vn(x)+' đến '+hang+' ta được số nào?',a,opts:U(a,[vn(khac)+ctx[1],vn(x)+ctx[1],(h?vn(Math.round(x)):vn(R6(Math.floor(x*100+0.5)/100+0.1)))+ctx[1]]),
  g:'Số '+vn(x)+' nằm giữa hai số '+vn(lo)+' và '+vn(hi)+' (điểm chính giữa là '+vn(mid)+').\nChữ số ngay sau '+hang+' là '+sau+(sau<5?' < 5 nên làm tròn xuống: ':' ≥ 5 nên làm tròn lên: ')+vn(kqv)+'.',_sp:sp,sim}}},[30]);

/* ===== 5) Bài 12 – Viết số đo đại lượng dưới dạng số thập phân (băng đo) ===== */
const DOD=[{L:'m',N:'cm',m:100,loai:0,tu:5,den:3,vat:['Một sợi dây','Một mảnh vải','Một tấm ván']},{L:'m',N:'dm',m:10,loai:0,tu:4,den:3,vat:['Một sợi ruy băng','Một cây sào','Một thanh gỗ']},{L:'km',N:'m',m:1000,loai:0,tu:3,den:0,vat:['Một con đường','Quãng đường từ nhà đến trường','Một đoạn đê']},{L:'kg',N:'g',m:1000,loai:1,tu:6,den:3,vat:['Một túi đường','Một quả dưa hấu','Một gói bột']},{L:'tấn',N:'kg',m:1000,loai:1,tu:3,den:0,vat:['Một xe tải chở hàng','Một chuyến xe chở gạo','Một kho thóc nhỏ']}];
them(5,12,{id:'th5_dodai_stp',ten:'Viết số đo đại lượng dưới dạng số thập phân – băng đo (có hình)',muc:2,gen(){const c=P(DOD),n=R(1,9);let r=c.m===1000?P([R(1,9),R(10,99),R(100,999),R(100,999)]):R(1,c.m-1);const vat=P(c.vat),k=R(0,3);
 const dai=c.loai===0?(c.L==='km'?'dài':'dài'):(c.L==='tấn'?'chở':'cân nặng');const so=n+' '+c.L+' '+r+' '+c.N,sim={id:'th5_doidv',v:{loai:c.loai,so:n*c.m+r,tu:c.tu,den:c.den}};
 const x=R6(n+r/c.m),ds=String(c.m).length-1,rr=String(r).padStart(ds,'0');
 if(k<3){const a=vn(x)+' '+c.L;return {q:vat+' '+dai+' '+so+' (như hình). Viết số đo đó dưới dạng số thập phân có đơn vị là '+c.L+'.',a,opts:U(a,[vn(R6(n+r/(c.m*10)))+' '+c.L,(c.m>10?vn(R6(n+r/(c.m/10))):vn(R6(n+r/100)))+' '+c.L,n+','+r+' '+c.L,vn(R6(n*c.m+r))+' '+c.L]),
  g:r+' '+c.N+' = '+r+'/'+c.m+' '+c.L+' = '+vn(r/c.m)+' '+c.L+'.\n'+so+' = '+n+' '+r+'/'+c.m+' '+c.L+' = '+vn(x)+' '+c.L+' (phần thập phân có '+ds+' chữ số: '+rr+').',_sp:'@img:th5_dodai:'+n+':'+r+':'+c.m+':'+c.L+':'+c.N+':an',sim}}
 const a=vn(n*c.m+r)+' '+c.N;return {q:vat+' '+dai+' '+vn(x)+' '+c.L+'. Hỏi số đo đó bằng bao nhiêu '+c.N+'? (băng đo như hình)',a,n:n*c.m+r,fm:z=>vn(z)+' '+c.N,g:'1 '+c.L+' = '+vn(c.m)+' '+c.N+'.\n'+vn(x)+' '+c.L+' = '+n+' '+c.L+' '+r+' '+c.N+' = '+vn(n*c.m)+' '+c.N+' + '+r+' '+c.N+' = '+vn(n*c.m+r)+' '+c.N+'.',_sp:'@img:th5_dodai:'+n+':'+r+':'+c.m+':'+c.L+':'+c.N,sim}}},[34]);

/* ===== 6) Bài 15, 16 – Diện tích khu đất theo héc-ta ===== */
them(5,15,{id:'th5_dientich_ha',ten:'Diện tích khu đất – đổi ra héc-ta (có hình)',muc:2,gen(){const k=R(0,2),vat=P(['khu đất','cánh đồng','khu rừng trồng','trang trại','vườn cây ăn quả','đồng cỏ','ao nuôi cá','khu vườn chè']);
 if(k===0){const a=R(4,16)*50,b=R(2,Math.min(12,a/50-1))*50;const S=a*b,ha=S/10000;return {q:'Một '+vat+' hình chữ nhật có chiều dài '+a+' m, chiều rộng '+b+' m (như hình). Diện tích '+vat+' đó là bao nhiêu héc-ta?',a:vn(ha)+' ha',n:ha,fm:z=>vn(z)+' ha',opts:U(vn(ha)+' ha',[vn(S/100)+' ha',vn(S/1000)+' ha',vn(ha*10)+' ha',vn(ha/10)+' ha']),
  g:'Diện tích: '+a+' × '+b+' = '+vn(S)+' (m²).\n1 ha = 10 000 m² nên '+vn(S)+' m² = '+vn(ha)+' ha.',_sp:'@img:n01hcn:'+a+':'+b+':'+a+' m:'+b+' m',sim:{id:'th5_doidv',v:{loai:2,so:S,tu:3,den:1}}}}
 if(k===1){const c=P([100,150,200,250,300,350,400,450,500,600,700,800]),S=c*c,ha=S/10000;return {q:'Một '+vat+' hình vuông có cạnh '+c+' m (như hình). '+P(['Hỏi '+vat+' đó có diện tích bao nhiêu héc-ta?','Tính diện tích '+vat+' đó theo đơn vị héc-ta.']),a:vn(ha)+' ha',opts:U(vn(ha)+' ha',[vn(c*4/100)+' ha',vn(S/100)+' ha',vn(ha*10)+' ha',vn(S/1000)+' ha']),
  g:'Diện tích: '+c+' × '+c+' = '+vn(S)+' (m²).\n'+vn(S)+' m² = '+vn(ha)+' ha (vì 1 ha = 10 000 m²).',_sp:'@img:n01vuong:'+c+' m',sim:{id:'th5_doidv',v:{loai:2,so:S,tu:3,den:1}}}}
 const a=R(2,9),b=R(1,a-1),S=a*b;return {q:'Một '+P(['khu bảo tồn','vùng trồng lúa','khu rừng','hồ nước','khu công nghiệp','nông trường'])+' có dạng hình chữ nhật dài '+a+' km, rộng '+b+' km (như hình). Diện tích đó bằng bao nhiêu héc-ta?',a:vn(S*100)+' ha',n:S*100,fm:z=>vn(z)+' ha',
  g:'Diện tích: '+a+' × '+b+' = '+S+' (km²).\n1 km² = 100 ha nên '+S+' km² = '+vn(S*100)+' ha.',_sp:'@img:n01hcn:'+a+':'+b+':'+a+' km:'+b+' km',sim:{id:'th5_doidv',v:{loai:2,so:S,tu:0,den:1}}}}},[16,34]);

/* ===== 7) Bài 25 – Diện tích tam giác trên giấy kẻ ô vuông ===== */
them(5,25,{id:'th5_tg_luoi',ten:'Diện tích tam giác vẽ trên giấy kẻ ô vuông (có hình)',muc:2,gen(){const a=R(2,10),h=R(2,7),xa=R(1,2),xb=xa+a,k=R(0,2);let xc;if(k===0)xc=R(xa+1,xb-1);else if(k===1)xc=xa;else{xc=xb+R(1,2);if(xc>13)return null}
 const S=a*h/2,sp='@img:th5_oluoi:14x'+(h+3)+':'+xa+',1 '+xb+',1 '+xc+','+(1+h)+':ten=ABC:cm',sim={id:'th5_tamgiac',v:{a,h,x:Math.max(0,Math.min(100,Math.round((xc-xa)/a*100)))}};const hoi=R(0,3);
 const g0='Đáy AB dài '+a+' ô = '+a+' cm; chiều cao ứng với đáy AB (khoảng cách từ C xuống đường thẳng AB) dài '+h+' ô = '+h+' cm'+(k===2?' (đường cao nằm ngoài tam giác)':k===1?' (chính là cạnh AC vì góc A vuông)':'')+'.';
 const nm=P(TEN5);if(hoi===0)return {q:'Bạn '+nm+' vẽ hình tam giác ABC có đáy AB dài '+a+' cm trên giấy kẻ ô vuông, mỗi ô vuông có cạnh 1 cm (như hình). Chiều cao ứng với đáy AB dài bao nhiêu xăng-ti-mét?',a:h+' cm',n:h,fm:z=>z+' cm',g:g0,_sp:sp,sim};
 const ctx=P(['Bạn '+nm+' vẽ hình tam giác ABC có đáy AB dài '+a+' cm trên giấy kẻ ô vuông, mỗi ô vuông có cạnh 1 cm (như hình).','Bạn '+nm+' vẽ hình tam giác ABC (đáy AB = '+a+' cm) trên giấy kẻ ô vuông cạnh 1 cm (như hình).','Bạn '+nm+' cắt một lá cờ hình tam giác ABC (cạnh AB dài '+a+' cm) theo hình vẽ trên lưới ô vuông, mỗi ô cạnh 1 cm (như hình).']);
 return {q:ctx+' Tính diện tích hình tam giác ABC.',a:vn(S)+' cm²',n:S,fm:z=>vn(z)+' cm²',opts:U(vn(S)+' cm²',[vn(a*h)+' cm²',vn((a+h)*2)+' cm²',vn(S+a/2)+' cm²',vn(a*h/4)+' cm²']),g:g0+'\nDiện tích: '+a+' × '+h+' : 2 = '+vn(S)+' (cm²).',_sp:sp,sim}}},[29,33]);

/* ===== 8) Bài 26 – Diện tích hình thang trên giấy kẻ ô vuông ===== */
them(5,26,{id:'th5_thang_luoi',ten:'Diện tích hình thang vẽ trên giấy kẻ ô vuông (có hình)',muc:2,gen(){const a=R(4,11),b=R(1,a-1),h=R(2,6),xa=R(1,2),xt=xa+R(0,a-b);if(xa+a>13)return null;
 const S=(a+b)*h/2,sp='@img:th5_oluoi:14x'+(h+3)+':'+xt+','+(1+h)+' '+(xt+b)+','+(1+h)+' '+(xa+a)+',1 '+xa+',1:ten=ABCD:cm',sim={id:'th5_hinhthang',v:{a,b,h}};
 const vuong=xt===xa||xt+b===xa+a;const g0='Đáy lớn DC dài '+a+' cm, đáy bé AB dài '+b+' cm, chiều cao dài '+h+' cm (đếm ô)'+(vuong?'; đây là hình thang vuông':'')+'.';
 const nm=P(TEN5),ctx=P(['Hình thang ABCD có đáy lớn DC dài '+a+' cm, đáy bé AB dài '+b+' cm được vẽ trên giấy kẻ ô vuông, mỗi ô vuông có cạnh 1 cm (như hình).','Bạn '+nm+' vẽ hình thang ABCD (đáy DC = '+a+' cm, đáy AB = '+b+' cm) trên lưới ô vuông cạnh 1 cm (như hình).','Một mảnh bìa hình thang ABCD có hai đáy dài '+a+' cm và '+b+' cm được vẽ trên lưới ô vuông cạnh 1 cm (như hình).','Bạn '+nm+' cắt một miếng giấy màu hình thang ABCD theo hình vẽ trên lưới ô vuông, mỗi ô cạnh 1 cm (đáy lớn '+a+' cm, đáy bé '+b+' cm, như hình).']);
 if(R(0,3)===0)return {q:ctx+' Chiều cao của hình thang dài bao nhiêu xăng-ti-mét?',a:h+' cm',n:h,fm:z=>z+' cm',g:'Chiều cao là khoảng cách giữa hai đáy AB và DC: đếm được '+h+' ô = '+h+' cm.',_sp:sp,sim};
 return {q:ctx+' Tính diện tích hình thang ABCD.',a:vn(S)+' cm²',n:S,fm:z=>vn(z)+' cm²',opts:U(vn(S)+' cm²',[vn((a+b)*h)+' cm²',vn(a*h)+' cm²',vn((a+b)*h/4)+' cm²',vn(S+h)+' cm²']),g:g0+'\nDiện tích: ('+a+' + '+b+') × '+h+' : 2 = '+vn(S)+' (cm²).',_sp:sp,sim}}},[29,33]);

/* ===== 9) Bài 25 – Tam giác vuông trong thực tế ===== */
const TGV=[['tấm kính','dm'],['miếng bìa','cm'],['mảnh vườn','m'],['lá cờ đuôi nheo','dm'],['tấm biển báo','dm'],['mảnh đất','m']];
them(5,25,{id:'th5_tgv_tt',ten:'Diện tích hình tam giác vuông trong thực tế (có hình)',muc:2,gen(){const [vat,dv]=P(TGV),a=R(3,24),b=R(3,20);if(a===b&&R(0,1))return null;if(b*3<a||b>a*2)return null;const S=a*b/2,k=R(0,3),sim={id:'th5_tamgiac',v:{a:Math.min(a,30),h:Math.min(b,20),x:0}};
 if(k<3)return {q:'Một '+vat+' có dạng hình tam giác vuông với hai cạnh góc vuông dài '+a+' '+dv+' và '+b+' '+dv+' (như hình). Tính diện tích '+vat+' đó.',a:vn(S)+' '+dv+'²',n:S,fm:z=>vn(z)+' '+dv+'²',opts:U(vn(S)+' '+dv+'²',[vn(a*b)+' '+dv+'²',vn((a+b)*2)+' '+dv+'²',vn(S)+' '+dv,vn(a*b/4)+' '+dv+'²']),
  g:'Tam giác vuông: lấy một cạnh góc vuông làm đáy thì cạnh góc vuông kia là chiều cao.\nDiện tích: '+a+' × '+b+' : 2 = '+vn(S)+' ('+dv+'²).',_sp:'@img:th5_hinh:tgv:'+a+':'+b+':'+dv,sim};
 return {q:'Một '+vat+' hình tam giác vuông có diện tích '+vn(S)+' '+dv+'², một cạnh góc vuông dài '+a+' '+dv+' (như hình). Cạnh góc vuông còn lại dài bao nhiêu '+(dv==='m'?'mét':dv==='dm'?'đề-xi-mét':'xăng-ti-mét')+'?',a:b+' '+dv,n:b,fm:z=>vn(z)+' '+dv,
  g:'Diện tích tam giác vuông = cạnh góc vuông × cạnh góc vuông : 2.\nCạnh còn lại: '+vn(S)+' × 2 : '+a+' = '+b+' ('+dv+').',_sp:'@img:th5_hinh:tgv:'+a+':'+b+':'+dv+':'+a+' '+dv+':?',sim}}},[33]);

/* ===== 10) Bài 26 – Hình thang vuông: mảnh đất ===== */
them(5,26,{id:'th5_thangv_tt',ten:'Mảnh đất hình thang vuông – diện tích, sản lượng (có hình)',muc:3,gen(){const a=R(12,30),b=R(5,a-3),h=R(6,20);if(((a+b)*h)%2)return null;const S=(a+b)*h/2,k=R(0,2),sim={id:'th5_hinhthang',v:{a,b,h}},sp='@img:th5_hinh:thangv:'+a+':'+b+':'+h+':m';
 const vat=P(['mảnh đất','thửa ruộng','mảnh vườn']);const g0='Diện tích '+vat+': ('+a+' + '+b+') × '+h+' : 2 = '+vn(S)+' (m²).';
 if(k===0)return {q:'Một '+vat+' có dạng hình thang vuông với đáy lớn '+a+' m, đáy bé '+b+' m, chiều cao '+h+' m (như hình). Tính diện tích '+vat+' đó.',a:vn(S)+' m²',n:S,fm:z=>vn(z)+' m²',g:g0,_sp:sp,sim};
 if(k===1){const kg=P([2,3,4,5]);return {q:'Một '+vat+' hình thang vuông có kích thước như hình (đáy lớn '+a+' m, đáy bé '+b+' m, chiều cao '+h+' m). Trung bình mỗi mét vuông thu hoạch được '+kg+' kg rau. Hỏi cả '+vat+' thu hoạch được bao nhiêu ki-lô-gam rau?',a:vn(S*kg)+' kg',n:S*kg,fm:z=>vn(z)+' kg',g:g0+'\nSố rau thu được: '+vn(S)+' × '+kg+' = '+vn(S*kg)+' (kg).',_sp:sp,sim}}
 const gia=P([5,8,10,12,15])*1000;return {q:'Người ta trồng cỏ kín một '+vat+' hình thang vuông (như hình) có đáy lớn '+a+' m, đáy bé '+b+' m, chiều cao '+h+' m. Mỗi mét vuông cỏ giá '+vn(gia)+' đồng. Hỏi tiền mua cỏ hết bao nhiêu đồng?',a:vn(S*gia)+' đồng',n:S*gia,fm:z=>vn(z)+' đồng',g:g0+'\nTiền mua cỏ: '+vn(S)+' × '+vn(gia)+' = '+vn(S*gia)+' (đồng).',_sp:sp,sim}}},[29,33]);

/* ===== 11) Bài 27 – Bánh xe lăn ===== */
them(5,27,{id:'th5_banhxe',ten:'Bánh xe lăn – chu vi hình tròn (có hình)',muc:3,gen(){const d=P([0.5,0.6,0.65,0.7,0.75,0.8,1,1.2]),n=P([10,20,25,40,50,60,75,80,100,R(11,99),R(11,99)]),C=R6(d*3.14),s=R6(C*n),k=R(0,2),xe=d<=0.8?P(['xe đạp','xe đạp của bạn '+P(TEN5),'xe đạp của anh '+P(TEN5),'xe đạp mini']):P(['xe kéo','xe ba gác','xe bò kéo']);
 const sim={id:'th5_hinhtron',v:{d,vong:n}};
 if(k===0)return {q:'Bánh '+xe+' có đường kính '+vn(d)+' m (như hình). Khi bánh xe lăn trên mặt đất được '+n+' vòng thì xe đi được quãng đường dài bao nhiêu mét?',a:vn(s)+' m',n:s,fm:z=>vn(z)+' m',opts:U(vn(s)+' m',[vn(R6(d*n))+' m',vn(R6(C*n*2))+' m',vn(R6(C*n/2))+' m',vn(R6(d*d*3.14*n))+' m']),
  g:'Chu vi bánh xe: '+vn(d)+' × 3,14 = '+vn(C)+' (m).\nMỗi vòng lăn, xe đi được một chu vi. Quãng đường: '+vn(C)+' × '+n+' = '+vn(s)+' (m).',_sp:'@img:th5_banhxe:'+vn(d)+':m:'+n+':? m',sim};
 if(k===1)return {q:'Bánh '+xe+' có đường kính '+vn(d)+' m. Xe đi được quãng đường '+vn(s)+' m (như hình). Hỏi bánh xe đã lăn được bao nhiêu vòng?',a:n+' vòng',n,fm:z=>z+' vòng',g:'Chu vi bánh xe: '+vn(d)+' × 3,14 = '+vn(C)+' (m).\nSố vòng lăn: '+vn(s)+' : '+vn(C)+' = '+n+' (vòng).',_sp:'@img:th5_banhxe:'+vn(d)+':m:?:'+vn(s)+' m',sim};
 return {q:'Một bánh '+xe+' có đường kính '+vn(d)+' m (như hình). Bánh xe lăn được 1 vòng thì đi được bao nhiêu mét?',a:vn(C)+' m',n:C,fm:z=>vn(z)+' m',opts:U(vn(C)+' m',[vn(R6(C/2))+' m',vn(R6(C*2))+' m',vn(R6(d*d/4*3.14))+' m',vn(d)+' m']),g:'Bánh xe lăn 1 vòng thì đi được quãng đường bằng chu vi bánh xe.\nChu vi: '+vn(d)+' × 3,14 = '+vn(C)+' (m).',_sp:'@img:th5_banhxe:'+vn(d)+':m:1:? m',sim}}},[29,33]);

/* ===== 12) Bài 27, 29 – Hình ghép có nửa hình tròn, bồn hoa tròn ===== */
them(5,27,{id:'th5_tron_ghep',ten:'Hình ghép có hình tròn: cửa sổ, bồn hoa (có hình)',muc:3,gen(){const k=R(0,2);
 if(k===0){const a=P([6,8,10,12,14,16,18,20,22,24]),h=R(a/2+1,a+3),r=a/2,Sh=a*h,Sn=R6(r*r*3.14/2),S=R6(Sh+Sn);return {q:P(['Một ô cửa sổ','Một cửa ra vào','Một tấm kính trang trí','Ô cửa sổ phòng học'])+' gồm một hình chữ nhật và một nửa hình tròn (như hình). Phần hình chữ nhật rộng '+a+' dm, cao '+h+' dm; nửa hình tròn có đường kính bằng chiều rộng phần hình chữ nhật. Tính diện tích của cả hình.',a:vn(S)+' dm²',n:S,fm:z=>vn(z)+' dm²',
  opts:U(vn(S)+' dm²',[vn(R6(Sh+r*r*3.14))+' dm²',vn(R6(Sh+a*a*3.14/2))+' dm²',vn(Sh)+' dm²',vn(R6(Sh+r*3.14))+' dm²']),g:'Diện tích phần hình chữ nhật: '+a+' × '+h+' = '+Sh+' (dm²).\nBán kính nửa hình tròn: '+a+' : 2 = '+r+' (dm). Diện tích nửa hình tròn: '+r+' × '+r+' × 3,14 : 2 = '+vn(Sn)+' (dm²).\nDiện tích cả hình: '+Sh+' + '+vn(Sn)+' = '+vn(S)+' (dm²).',_sp:'@img:th5_hinh:cuaso:'+a+':'+h+':dm',sim:{id:'th5_hinhtron',v:{d:a,vong:1}}}}
 const a=P([4,6,8,10,12,14,16,18,20,22,24,26,28,30]),r=a/2,St=R6(r*r*3.14),Sc=R6(a*a-St),vu=P(['Một mảnh vườn','Vườn nhà bạn '+P(TEN5),'Một sân chơi','Một khu đất','Sân trường','Một công viên nhỏ']);
 if(k===1)return {q:vu+' hình vuông cạnh '+a+' m. Ở giữa người ta làm một bồn hoa hình tròn có đường kính bằng cạnh hình vuông (như hình), phần còn lại trồng cỏ. Tính diện tích phần trồng cỏ.',a:vn(Sc)+' m²',n:Sc,fm:z=>vn(z)+' m²',opts:U(vn(Sc)+' m²',[vn(St)+' m²',vn(R6(a*a-a*a*3.14))+' m²',vn(a*a)+' m²',vn(R6(a*a-a*3.14))+' m²']).filter(x=>!/−/.test(x)),
  g:'Diện tích mảnh vườn: '+a+' × '+a+' = '+(a*a)+' (m²).\nBán kính bồn hoa: '+a+' : 2 = '+r+' (m). Diện tích bồn hoa: '+r+' × '+r+' × 3,14 = '+vn(St)+' (m²).\nDiện tích trồng cỏ: '+(a*a)+' − '+vn(St)+' = '+vn(Sc)+' (m²).',_sp:'@img:th5_hinh:vuonghoa:'+a+':m',sim:{id:'th5_hinhtron',v:{d:a,vong:1}}};
 const C=R6(a*3.14);return {q:vu+' hình vuông cạnh '+a+' m, ở giữa có bồn hoa hình tròn với đường kính bằng cạnh hình vuông (như hình). Người ta rào xung quanh bồn hoa. Tính độ dài hàng rào đó.',a:vn(C)+' m',n:C,fm:z=>vn(z)+' m',opts:U(vn(C)+' m',[vn(a*4)+' m',vn(St)+' m',vn(R6(C/2))+' m',vn(R6(C*2))+' m']),g:'Hàng rào quanh bồn hoa là chu vi hình tròn đường kính '+a+' m.\nChu vi: '+a+' × 3,14 = '+vn(C)+' (m).',_sp:'@img:th5_hinh:vuonghoa:'+a+':m',sim:{id:'th5_hinhtron',v:{d:a,vong:1}}}}},[29,33]);

/* ===== 13) Bài 27 – Chu vi, diện tích hình tròn biết đường kính; tìm đường kính ===== */
them(5,27,{id:'th5_tron_d',ten:'Chu vi, diện tích hình tròn biết đường kính (có hình)',muc:2,gen(){const dv=P(['cm','dm','m']),d=P([R(2,30),R(2,30),R6(R(2,30)+0.5)]),r=R6(d/2),C=R6(d*3.14),S=R6(r*r*3.14),k=R(0,3),sim={id:'th5_hinhtron',v:{d,vong:1}};const ctx=P(['Hình tròn tâm O có đường kính AB = '+vn(d)+' '+dv+' (như hình).','Một mặt bàn hình tròn có đường kính '+vn(d)+' '+dv+' (như hình).','Một chiếc đĩa hình tròn có đường kính '+vn(d)+' '+dv+' (như hình).']);
 if(k<=1)return {q:ctx+' Tính chu vi của hình tròn đó.',a:vn(C)+' '+dv,n:C,fm:z=>vn(z)+' '+dv,opts:U(vn(C)+' '+dv,[vn(R6(C*2))+' '+dv,vn(R6(r*3.14))+' '+dv,vn(S)+' '+dv,vn(R6(d*d*3.14))+' '+dv]),g:'Chu vi hình tròn: '+vn(d)+' × 3,14 = '+vn(C)+' ('+dv+').',_sp:'@img:n01tron:d:'+vn(d)+' '+dv,sim};
 if(k===2)return {q:ctx+' Tính diện tích của hình tròn đó.',a:vn(S)+' '+dv+'²',n:S,fm:z=>vn(z)+' '+dv+'²',opts:U(vn(S)+' '+dv+'²',[vn(R6(d*d*3.14))+' '+dv+'²',vn(C)+' '+dv+'²',vn(R6(r*3.14))+' '+dv+'²',vn(R6(r*r*3.14*2))+' '+dv+'²']),g:'Bán kính: '+vn(d)+' : 2 = '+vn(r)+' ('+dv+').\nDiện tích: '+vn(r)+' × '+vn(r)+' × 3,14 = '+vn(S)+' ('+dv+'²).',_sp:'@img:n01tron:d:'+vn(d)+' '+dv,sim};
 return {q:'Một hình tròn có chu vi '+vn(C)+' '+dv+' (như hình). Tính đường kính của hình tròn đó.',a:vn(d)+' '+dv,n:d,fm:z=>vn(z)+' '+dv,opts:U(vn(d)+' '+dv,[vn(r)+' '+dv,vn(R6(d*2))+' '+dv,vn(R6(C*3.14))+' '+dv]),g:'Chu vi = đường kính × 3,14 nên đường kính = chu vi : 3,14.\nĐường kính: '+vn(C)+' : 3,14 = '+vn(d)+' ('+dv+').',_sp:'@img:n01tron:d:? '+dv,sim}}},[32,33]);

/* ===== 14) Bài 36, 40 – Tỉ số phần trăm trên hình vuông 100 ô ===== */
const PTCT=[['Thích bơi','Thích cờ vua','Thích đá cầu'],['Đi bộ','Đi xe đạp','Đi xe buýt'],['Cây cam','Cây bưởi','Cây xoài'],['Hoa hồng','Hoa cúc','Hoa lan'],['Màu xanh','Màu đỏ','Màu vàng'],['Đọc truyện','Vẽ tranh','Chơi thể thao'],['Sữa','Nước cam','Nước chanh'],['Bóng đá','Cầu lông','Bóng rổ'],['Đi biển','Leo núi','Thăm quê'],['Mèo','Chó','Thỏ']];
them(5,36,{id:'th5_pt_luoi',ten:'Tỉ số phần trăm – đọc trên hình vuông 100 ô (có hình)',muc:2,gen(){const ct=P(PTCT),n=R(2,3),ten=ct.slice(0,n);const v=[];let du=100;for(let i=0;i<n;i++){const x=R(5,Math.min(55,du-5*(n-i)));v.push(x);du-=x}if(du<0)return null;
 const sp='@img:th5_pt100:'+ten.map((t,i)=>t+'='+v[i]).join('|'),k=R(0,3),truong=P(['Tiểu học Kim Đồng','Tiểu học Hoà Bình','Tiểu học Nguyễn Du','Tiểu học Lê Lợi','Tiểu học Quang Trung','Tiểu học Chu Văn An','Tiểu học Trần Phú','Tiểu học Võ Thị Sáu','Tiểu học Kim Liên','Tiểu học Ngô Quyền']),nm=P(TEN5),dau=P(['Kết quả khảo sát 100 bạn học sinh khối '+P([4,5])+' Trường '+truong+' được biểu diễn trên hình vuông 100 ô (mỗi ô là một bạn, như hình).','Bạn '+nm+' biểu diễn kết quả hỏi ý kiến 100 bạn trên hình vuông 100 ô, mỗi ô ứng với một bạn (như hình).','Cô giáo hỏi ý kiến 100 học sinh Trường '+truong+' và tô màu kết quả trên hình vuông 100 ô, mỗi ô là một bạn (như hình).']);
 if(k<=1){const i=R(0,n-1);return {q:dau+' '+P(['Số bạn chọn "'+ten[i]+'" chiếm bao nhiêu phần trăm số bạn được khảo sát?','Hỏi số bạn chọn "'+ten[i]+'" chiếm bao nhiêu phần trăm?','Tính tỉ số phần trăm của số bạn chọn "'+ten[i]+'" và số bạn được hỏi.']),a:v[i]+'%',n:v[i],fm:z=>z+'%',opts:U(v[i]+'%',v.filter((x,j)=>j!==i).map(x=>x+'%').concat([(100-v[i])+'%',(v[i]+10)+'%'])),g:'Đếm số ô tô màu ứng với "'+ten[i]+'": '+v[i]+' ô trên 100 ô.\nTỉ số phần trăm: '+v[i]+'/100 = '+v[i]+'%.',_sp:sp,sim:{id:'th5_luoi100',v:{tu:v[i],mau:100}}}}
 if(k===2&&du>0)return {q:dau+' '+P(['Các ô không tô màu là các bạn chưa chọn. Số bạn chưa chọn chiếm bao nhiêu phần trăm?','Mỗi ô không tô màu là một bạn chưa chọn. Hỏi số bạn chưa chọn chiếm bao nhiêu phần trăm số bạn được hỏi?']),a:du+'%',n:du,fm:z=>z+'%',g:'Số ô đã tô: '+v.join(' + ')+' = '+(100-du)+' (ô).\nSố ô không tô: 100 − '+(100-du)+' = '+du+' (ô) → '+du+'%.',_sp:sp,sim:{id:'th5_luoi100',v:{tu:100-du,mau:100}}};
 const i=v.indexOf(Math.max(...v));if(v.filter(x=>x===v[i]).length>1)return null;return {q:dau+' Lựa chọn nào được nhiều bạn chọn nhất và chiếm bao nhiêu phần trăm?',a:ten[i]+' – '+v[i]+'%',opts:U(ten[i]+' – '+v[i]+'%',ten.map((t,j)=>t+' – '+v[j]+'%').concat([ten[i]+' – '+(100-v[i])+'%'])),g:'Đếm ô từng màu: '+ten.map((t,j)=>t+' '+v[j]+' ô').join('; ')+'.\nNhiều nhất: '+ten[i]+' với '+v[i]+' ô = '+v[i]+'%.',_sp:sp,sim:{id:'th5_luoi100',v:{tu:v[i],mau:100}}}}},[40]);

/* ===== 15) Bài 38 – Tổng và tỉ số (sơ đồ) ===== */
const TTCT=[{a:'Thùng thứ nhất',b:'thùng thứ hai',dv:'l',vat:'dầu',hoi:'Mỗi thùng chứa bao nhiêu lít dầu',tong:(S)=>'Hai thùng chứa tất cả '+S+' l dầu.'},{a:'Đoạn dây thứ nhất',b:'đoạn dây thứ hai',dv:'m',vat:'dây',hoi:'Mỗi đoạn dây dài bao nhiêu mét',tong:S=>'Một sợi dây dài '+S+' m được cắt thành hai đoạn.'},{a:'Số học sinh nam',b:'số học sinh nữ',dv:'học sinh',vat:'',hoi:'Khối lớp đó có bao nhiêu học sinh nam, bao nhiêu học sinh nữ',tong:S=>'Một khối lớp có '+S+' học sinh.'},{a:'Số gạo kho A',b:'số gạo kho B',dv:'tấn',vat:'gạo',hoi:'Mỗi kho có bao nhiêu tấn gạo',tong:S=>'Hai kho có tất cả '+S+' tấn gạo.'},{a:'Số cây lớp 5A trồng',b:'số cây lớp 5B trồng',dv:'cây',vat:'',hoi:'Mỗi lớp trồng được bao nhiêu cây',tong:S=>'Hai lớp 5A và 5B trồng được '+S+' cây.'}];
const NGAN={'Thùng thứ nhất':'Thùng 1','thùng thứ hai':'Thùng 2','Đoạn dây thứ nhất':'Đoạn 1','đoạn dây thứ hai':'Đoạn 2','Số học sinh nam':'Nam','số học sinh nữ':'Nữ','Số gạo kho A':'Kho A','số gạo kho B':'Kho B','Số cây lớp 5A trồng':'Lớp 5A','số cây lớp 5B trồng':'Lớp 5B'};
const tiSo=()=>{let m,n;do{m=R(1,8);n=R(2,9)}while(m===n||gcd(m,n)>1);return [m,n]};
them(5,38,{id:'th5_tongti_sd',ten:'Tìm hai số khi biết tổng và tỉ số – sơ đồ đoạn thẳng (có hình)',muc:3,gen(){const c=P(TTCT);let [m,n]=tiSo();if(m>n)[m,n]=[n,m];const u=R(3,40),S=(m+n)*u,A=m*u,B=n*u,ai=R(0,1);
 const sp='@img:sodo:'+NGAN[c.a]+'='+m+':?;'+NGAN[c.b]+'='+n+':?;tong='+S+' '+c.dv,sim={id:'th5_tongti',v:{kieu:0,so:S,m,n}};
 const ten=[c.a,c.b.charAt(0).toUpperCase()+c.b.slice(1)];const hoi=ai?ten[1]:ten[0],gt=ai?B:A;
 return {q:c.tong(S)+' '+c.a+' bằng '+m+'/'+n+' '+c.b+' (sơ đồ như hình). Hỏi '+hoi.charAt(0).toLowerCase()+hoi.slice(1)+' là bao nhiêu?',a:vn(gt)+' '+c.dv,n:gt,fm:z=>vn(z)+' '+c.dv,opts:U(vn(gt)+' '+c.dv,[vn(ai?A:B)+' '+c.dv,vn(u)+' '+c.dv,vn(S)+' '+c.dv,vn(gt+u)+' '+c.dv]),
  g:'Tổng số phần bằng nhau: '+m+' + '+n+' = '+(m+n)+' (phần).\nGiá trị một phần: '+S+' : '+(m+n)+' = '+u+' ('+c.dv+').\n'+ten[0]+': '+u+' × '+m+' = '+A+' ('+c.dv+'); '+c.b+': '+u+' × '+n+' = '+B+' ('+c.dv+').',_sp:sp,sim}}},[44,70]);

/* ===== 16) Bài 39 – Hiệu và tỉ số (sơ đồ) ===== */
const HTCT=[{a:'Tuổi mẹ',b:'tuổi con',dv:'tuổi',ng:['Mẹ','Con'],hieu:D=>'Mẹ hơn con '+D+' tuổi.',lon:1},{a:'Số sách ngăn trên',b:'số sách ngăn dưới',dv:'quyển',ng:['Ngăn trên','Ngăn dưới'],hieu:D=>'Ngăn trên nhiều hơn ngăn dưới '+D+' quyển sách.',lon:1},{a:'Chiều dài mảnh vườn',b:'chiều rộng',dv:'m',ng:['Dài','Rộng'],hieu:D=>'Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng '+D+' m.',lon:1},{a:'Số bi của '+'em',b:'số bi của anh',dv:'viên',ng:['Em','Anh'],hieu:D=>'Anh có nhiều hơn em '+D+' viên bi.',lon:0}];
them(5,39,{id:'th5_hieuti_sd',ten:'Tìm hai số khi biết hiệu và tỉ số – sơ đồ đoạn thẳng (có hình)',muc:3,gen(){const c=P(HTCT);let [m,n]=tiSo();if(c.lon&&m<n)[m,n]=[n,m];if(!c.lon&&m>n)[m,n]=[n,m];if(c.dv==='tuổi'&&m/n<2)return null;
 const u=c.dv==='tuổi'?R(4,12):R(3,40),D=Math.abs(m-n)*u,A=m*u,B=n*u,ai=R(0,1);if(c.dv==='tuổi'&&(A>45||D<18))return null;
 const sp='@img:sodo:'+c.ng[0]+'='+m+':?;'+c.ng[1]+'='+n+':?;hieu='+D+' '+c.dv,sim={id:'th5_tongti',v:{kieu:1,so:D,m,n}};const gt=ai?B:A,hoi=ai?c.b:c.a.charAt(0).toLowerCase()+c.a.slice(1);
 const cau=c.lon?c.b.charAt(0).toUpperCase()+c.b.slice(1)+' bằng '+n+'/'+m+' '+c.a.charAt(0).toLowerCase()+c.a.slice(1):c.a+' bằng '+m+'/'+n+' '+c.b;
 return {q:c.hieu(D)+' '+cau+' (sơ đồ như hình). Tính '+hoi+'.',a:vn(gt)+' '+c.dv,n:gt,fm:z=>vn(z)+' '+c.dv,opts:U(vn(gt)+' '+c.dv,[vn(ai?A:B)+' '+c.dv,vn(u)+' '+c.dv,vn(D)+' '+c.dv,vn(gt+u)+' '+c.dv]),
  g:'Hiệu số phần bằng nhau: '+Math.max(m,n)+' − '+Math.min(m,n)+' = '+Math.abs(m-n)+' (phần).\nGiá trị một phần: '+D+' : '+Math.abs(m-n)+' = '+u+' ('+c.dv+').\n'+c.a+': '+u+' × '+m+' = '+A+' ('+c.dv+'); '+c.b+': '+u+' × '+n+' = '+B+' ('+c.dv+').',_sp:sp,sim}}},[44,70]);

/* ===== 17) Bài 45, 46 – Thể tích hình xếp từ các hình lập phương nhỏ ===== */
them(5,46,{id:'th5_khoilp_dem',ten:'Thể tích hình xếp từ các hình lập phương nhỏ (có hình)',muc:1,gen(){const dv=P(['cm','cm','dm']),k=R(0,2),d=()=>[R(1,5),R(1,4),R(1,4)];
 if(k<2){const [a,b,c]=d();if(a*b*c<4)return null;const V=a*b*c,nm=P(TEN5);const sp='@img:th5_khoilp:'+a+'x'+b+'x'+c+':nhan',sim={id:'th5_hop',v:{a,b,c,lop:c}};
  if(k===0){const vb=P([['xếp','thành'],['dùng','để xếp thành']]);return {q:'Bạn '+nm+' '+vb[0]+' các hình lập phương nhỏ cạnh 1 '+dv+' '+vb[1]+' một hình hộp chữ nhật cao '+c+' lớp (như hình). Thể tích của hình hộp chữ nhật đó là bao nhiêu '+(dv==='cm'?'xăng-ti-mét khối':'đề-xi-mét khối')+'?',a:V+' '+dv+'³',n:V,fm:z=>z+' '+dv+'³',opts:U(V+' '+dv+'³',[(a*b+b*c+a*c)+' '+dv+'³',(2*(a*b+b*c+a*c))+' '+dv+'³',(a+b+c)+' '+dv+'³',(a*b)+' '+dv+'³']),g:'Mỗi lớp có '+a+' × '+b+' = '+(a*b)+' hình lập phương nhỏ; có '+c+' lớp.\nSố hình lập phương nhỏ: '+(a*b)+' × '+c+' = '+V+' (hình). Mỗi hình có thể tích 1 '+dv+'³ nên thể tích là '+V+' '+dv+'³.',_sp:sp,sim};}
  return {q:'Bạn '+nm+' dùng các '+P(['hình lập phương nhỏ giống nhau','khối gỗ hình lập phương nhỏ giống nhau','viên gạch đồ chơi hình lập phương giống nhau'])+' xếp thành hình hộp chữ nhật gồm '+c+' lớp như nhau (như hình). Hình đó gồm bao nhiêu hình lập phương nhỏ?',a:V+' hình',n:V,fm:z=>z+' hình',g:'Mỗi lớp có '+a+' × '+b+' = '+(a*b)+' hình; có '+c+' lớp.\nTất cả: '+(a*b)+' × '+c+' = '+V+' (hình lập phương nhỏ).',_sp:sp,sim}}
 const X=d(),Y=d(),VX=X[0]*X[1]*X[2],VY=Y[0]*Y[1]*Y[2];if(VX===VY||VX<3||VY<3)return null;const lon=VX>VY?'A':'B';
 const [nm,nm2]=hai();return {q:P(['Bạn '+nm+' xếp hình A và hình B (như hình),','Bạn '+nm+' xếp hình A, bạn '+nm2+' xếp hình B (như hình),'])+' cả hai đều được xếp từ các hình lập phương nhỏ cạnh 1 '+dv+'. Hình nào có thể tích lớn hơn và lớn hơn bao nhiêu '+dv+'³?',a:'Hình '+lon+', lớn hơn '+Math.abs(VX-VY)+' '+dv+'³',opts:U('Hình '+lon+', lớn hơn '+Math.abs(VX-VY)+' '+dv+'³',['Hình '+(lon==='A'?'B':'A')+', lớn hơn '+Math.abs(VX-VY)+' '+dv+'³','Hình '+lon+', lớn hơn '+(Math.abs(VX-VY)+1)+' '+dv+'³','Hình '+lon+', lớn hơn '+Math.max(VX,VY)+' '+dv+'³']),
  g:'Hình A: '+X.join(' × ')+' = '+VX+' hình lập phương → '+VX+' '+dv+'³.\nHình B: '+Y.join(' × ')+' = '+VY+' hình lập phương → '+VY+' '+dv+'³.\nHình '+lon+' lớn hơn: '+Math.max(VX,VY)+' − '+Math.min(VX,VY)+' = '+Math.abs(VX-VY)+' ('+dv+'³).',_sp:'@img:th5_khoilp:'+X.join('x')+'|'+Y.join('x'),sim:{id:'th5_hop',v:{a:X[0],b:X[1],c:X[2],lop:X[2]}}}}},[45,48]);

/* ===== 18) Bài 52, 54 – Bể nước hình hộp chữ nhật ===== */
them(5,54,{id:'th5_be_nuoc',ten:'Bể nước hình hộp chữ nhật – thể tích, lít, mực nước (có hình)',muc:3,gen(){const a=R(4,12),b=R(3,8),c=R(4,10),w=R(1,c-1),k=R(0,3),vat=P(['bể cá','bể nước','thùng nước']);const Vw=a*b*w,Vb=a*b*c;
 const sim={id:'th5_be',v:{a,b,c,nuoc:k===3?0:w}};const dau='Một '+vat+' dạng hình hộp chữ nhật có chiều dài '+a+' dm, chiều rộng '+b+' dm, chiều cao '+c+' dm';
 if(k===0)return {q:dau+'. Mực nước trong bể cao '+w+' dm (như hình). Hỏi trong bể có bao nhiêu lít nước?',a:vn(Vw)+' lít',n:Vw,fm:z=>vn(z)+' lít',opts:U(vn(Vw)+' lít',[vn(Vb)+' lít',vn(Vb-Vw)+' lít',vn(a*b+w)+' lít',vn(Vw*10)+' lít']),g:'Thể tích nước: '+a+' × '+b+' × '+w+' = '+vn(Vw)+' (dm³).\n1 dm³ = 1 lít nên trong bể có '+vn(Vw)+' lít nước.',_sp:'@img:th5_be:'+a+':'+b+':'+c+':'+w+':dm',sim};
 if(k===1)return {q:dau+'. Mực nước trong bể đang cao '+w+' dm (như hình). Cần đổ thêm bao nhiêu lít nước nữa thì đầy bể?',a:vn(Vb-Vw)+' lít',n:Vb-Vw,fm:z=>vn(z)+' lít',opts:U(vn(Vb-Vw)+' lít',[vn(Vb)+' lít',vn(Vw)+' lít',vn(a*b*(c-w)*10)+' lít']),g:'Chiều cao phần chưa có nước: '+c+' − '+w+' = '+(c-w)+' (dm).\nThể tích cần đổ thêm: '+a+' × '+b+' × '+(c-w)+' = '+vn(Vb-Vw)+' (dm³) = '+vn(Vb-Vw)+' lít.',_sp:'@img:th5_be:'+a+':'+b+':'+c+':'+w+':dm',sim};
 if(k===2)return {q:dau+'. Người ta đổ vào bể (đang rỗng) '+vn(Vw)+' lít nước (như hình). Hỏi mực nước trong bể cao bao nhiêu đề-xi-mét?',a:w+' dm',n:w,fm:z=>z+' dm',g:vn(Vw)+' lít = '+vn(Vw)+' dm³.\nDiện tích đáy bể: '+a+' × '+b+' = '+(a*b)+' (dm²).\nChiều cao mực nước: '+vn(Vw)+' : '+(a*b)+' = '+w+' (dm).',_sp:'@img:th5_be:'+a+':'+b+':'+c+':'+w+':dm:an',sim};
 const Sk=2*(a+b)*c+a*b;return {q:'Người ta làm một '+vat+' bằng kính dạng hình hộp chữ nhật không có nắp, chiều dài '+a+' dm, chiều rộng '+b+' dm, chiều cao '+c+' dm (như hình). Tính diện tích kính dùng làm bể (không tính mép dán).',a:vn(Sk)+' dm²',n:Sk,fm:z=>vn(z)+' dm²',opts:U(vn(Sk)+' dm²',[vn(Sk+a*b)+' dm²',vn(2*(a+b)*c)+' dm²',vn(Vb)+' dm²']),g:'Diện tích xung quanh: ('+a+' + '+b+') × 2 × '+c+' = '+vn(2*(a+b)*c)+' (dm²).\nBể không có nắp nên chỉ thêm một đáy: '+a+' × '+b+' = '+(a*b)+' (dm²).\nDiện tích kính: '+vn(2*(a+b)*c)+' + '+(a*b)+' = '+vn(Sk)+' (dm²).',_sp:'@img:th5_be:'+a+':'+b+':'+c+':0:dm',sim}}},[52,55]);

/* ===== 19) Bài 50, 51 – Diện tích xung quanh, toàn phần trong thực tế ===== */
them(5,50,{id:'th5_hop_tt',ten:'Diện tích xung quanh, toàn phần trong thực tế (có hình)',muc:3,gen(){const k=R(0,3);
 if(k===0){const a=R(4,9),b=R(3,a),c=P([3,4]),cua=R(3,9),vl=P(['quét vôi','sơn']),Sxq=2*(a+b)*c,S=Sxq-cua;return {q:'Một '+P(['căn phòng','phòng học','phòng khách','phòng ngủ'])+' dạng hình hộp chữ nhật dài '+a+' m, rộng '+b+' m, cao '+c+' m (như hình). Người ta '+vl+' bốn bức tường xung quanh phía trong phòng, trừ diện tích các cửa là '+cua+' m². Tính diện tích cần '+vl+'.',a:vn(S)+' m²',n:S,fm:z=>vn(z)+' m²',opts:U(vn(S)+' m²',[vn(Sxq)+' m²',vn(Sxq+a*b-cua)+' m²',vn(Sxq+2*a*b-cua)+' m²']),
  g:'Diện tích bốn bức tường (diện tích xung quanh): ('+a+' + '+b+') × 2 × '+c+' = '+Sxq+' (m²).\nDiện tích cần '+vl+': '+Sxq+' − '+cua+' = '+S+' (m²).',_sp:'@img:th5_be:'+a+':'+b+':'+c+':0:m',sim:{id:'th5_hop',v:{a,b,c,lop:c}}}}
 if(k===1){const dv=P(['dm','cm']),a=dv==='dm'?R(2,12):R(5,12),S=6*a*a,giay=P(['giấy màu','giấy gói quà','giấy bóng kính']);return {q:'Một '+P(['hộp quà','hộp đựng bánh','chiếc hộp gỗ','hộp đựng bút'])+' dạng hình lập phương có cạnh '+a+' '+dv+' (như hình). Người ta bọc kín tất cả các mặt của hộp bằng '+giay+'. Tính diện tích '+giay+' cần dùng (không tính mép dán).',a:vn(S)+' '+dv+'²',n:S,fm:z=>vn(z)+' '+dv+'²',opts:U(vn(S)+' '+dv+'²',[vn(4*a*a)+' '+dv+'²',vn(a*a*a)+' '+dv+'²',vn(5*a*a)+' '+dv+'²']),g:'Diện tích toàn phần hình lập phương = diện tích một mặt × 6.\nDiện tích '+giay+': '+a+' × '+a+' × 6 = '+vn(S)+' ('+dv+'²).',_sp:'@img:th5_be:'+a+':'+a+':'+a+':0:'+dv,sim:{id:'th5_hop',v:{a,b:a,c:a,lop:a}}}}
 if(k===2){const a=R(4,12),b=R(3,a),c=R(3,10),S=2*(a+b)*c+a*b;return {q:'Một '+P(['thùng tôn','thùng chứa nước bằng tôn','chiếc hộp tôn'])+' dạng hình hộp chữ nhật không có nắp, dài '+a+' dm, rộng '+b+' dm, cao '+c+' dm (như hình). Tính diện tích tôn dùng làm thùng (không tính mép hàn).',a:vn(S)+' dm²',n:S,fm:z=>vn(z)+' dm²',opts:U(vn(S)+' dm²',[vn(S+a*b)+' dm²',vn(2*(a+b)*c)+' dm²',vn(a*b*c)+' dm²']),
  g:'Diện tích xung quanh: ('+a+' + '+b+') × 2 × '+c+' = '+(2*(a+b)*c)+' (dm²).\nThùng không nắp nên cộng thêm một đáy: '+a+' × '+b+' = '+(a*b)+' (dm²).\nDiện tích tôn: '+(2*(a+b)*c)+' + '+(a*b)+' = '+S+' (dm²).',_sp:'@img:th5_be:'+a+':'+b+':'+c+':0:dm',sim:{id:'th5_hop',v:{a,b,c,lop:c}}}}
 const a=R(8,12),b=R(4,8),c=R(1,3),S=2*(a+b)*c+a*b;return {q:'Một '+P(['bể bơi','bể chứa nước','hồ bơi mini'])+' dạng hình hộp chữ nhật dài '+a+' m, rộng '+b+' m, sâu '+c+' m (như hình). Người ta lát gạch men đáy và bốn thành bể. Tính diện tích cần lát gạch.',a:vn(S)+' m²',n:S,fm:z=>vn(z)+' m²',opts:U(vn(S)+' m²',[vn(S+a*b)+' m²',vn(2*(a+b)*c)+' m²',vn(a*b*c)+' m²']),
  g:'Diện tích bốn thành bể: ('+a+' + '+b+') × 2 × '+c+' = '+(2*(a+b)*c)+' (m²).\nDiện tích đáy bể: '+a+' × '+b+' = '+(a*b)+' (m²).\nDiện tích lát gạch: '+(2*(a+b)*c)+' + '+(a*b)+' = '+S+' (m²).',_sp:'@img:th5_be:'+a+':'+b+':'+c+':0:m',sim:{id:'th5_hop',v:{a,b,c,lop:c}}}}},[51,55]);

/* ===== 20) Bài 57 – Khoảng thời gian, thời điểm kết thúc (hai đồng hồ) ===== */
/* [sự kiện, động từ đầu, động từ cuối, giờ bắt đầu sớm nhất, muộn nhất, thời lượng ít nhất, nhiều nhất (phút)] – giữ số liệu hợp lí với thực tế */
const SUKIEN=[['Một bộ phim','bắt đầu','kết thúc',8,20,85,150],['Buổi học buổi sáng','bắt đầu','kết thúc',7,7,200,270],['Buổi học buổi chiều','bắt đầu','kết thúc',13,14,120,200],['Một chuyến tàu','khởi hành','đến ga cuối',5,19,45,235],['Một trận bóng đá','bắt đầu','kết thúc',14,19,100,120],['Một buổi tham quan bảo tàng','bắt đầu','kết thúc',8,15,60,180],['Một buổi biểu diễn văn nghệ','bắt đầu','kết thúc',18,20,70,160],['Một chuyến xe khách','khởi hành','đến bến',5,17,60,235]];
them(5,57,{id:'th5_khoangtg',ten:'Tính khoảng thời gian, thời điểm kết thúc – hai đồng hồ (có hình)',muc:2,gen(){const sk=P(SUKIEN),h1=R(sk[3],sk[4]),m1=5*R(0,11),tl=5*R(Math.ceil(sk[5]/5),Math.floor(sk[6]/5)),dh=Math.floor(tl/60),dm=tl%60,t2=h1*60+m1+tl;if(!dm||t2>=24*60)return null;const ten=sk[0].replace(/^Một /,'').replace(/^(.)/,c=>c.toLowerCase())+(/^Một /.test(sk[0])?' đó':'');const h2=Math.floor(t2/60),m2=t2%60,k=R(0,1);
 const sim={id:'th5_dongho',v:{gio:h1,phut:m1,them_gio:dh,them_phut:dm}};
 if(k===0){const a=kd(dh,dm);return {q:sk[0]+' '+sk[1]+' lúc '+gp(h1,m1)+' và '+sk[2]+' lúc '+gp(h2,m2)+' (như hình). Hỏi '+ten+' kéo dài bao lâu?',a,opts:U(a,[kd(dh+1,dm),kd(dh,(dm+30)%60||5),kd(dh?dh-1:2,dm),kd(h2-h1,Math.abs(m2-m1)||5)]),
  g:'Thời gian: '+kq(h2,m2)+' − '+kq(h1,m1)+(m2<m1?' = '+kq(h2-1,m2+60)+' − '+kq(h1,m1):'')+' = '+a+'.',_sp:'@img:th5_haidongho:'+h1+':'+m1+':'+h2+':'+m2+':'+(sk[1].charAt(0).toUpperCase()+sk[1].slice(1))+'|'+(sk[2].charAt(0).toUpperCase()+sk[2].slice(1)),sim}}
 const a=gp(h2,m2);return {q:sk[0]+' '+sk[1]+' lúc '+gp(h1,m1)+' (như hình) và kéo dài '+(dh?dh+' giờ ':'')+dm+' phút. Hỏi '+ten+' '+sk[2]+' lúc mấy giờ?',a,opts:U(a,[gp(h1+dh,(m1+dm)%60),gp((h2+1)%24,m2),gp(h2,(m2+10)%60),gp(Math.max(0,h2-1),m2)]),
  g:gp(h1,m1)+' + '+kd(dh,dm)+' = '+kq(h1+dh,m1+dm)+(m1+dm>=60?' = '+a+' (vì 60 phút = 1 giờ)':'')+'.',_sp:'@img:th5_haidongho:'+h1+':'+m1+':'+h2+':'+m2+':'+(sk[1].charAt(0).toUpperCase()+sk[1].slice(1))+'|'+(sk[2].charAt(0).toUpperCase()+sk[2].slice(1))+':an2',sim}}},[62,72]);

/* ===== 21) Bài 59, 60 – Vận tốc, thời gian theo giờ đi – giờ đến ===== */
them(5,60,{id:'th5_vt_gio',ten:'Vận tốc, thời gian, quãng đường theo giờ đi – giờ đến (có hình)',muc:3,gen(){const xe=P([['Một ô tô','Ô tô',[40,45,48,50,52,54,60]],['Một xe máy','Xe máy',[30,32,35,36,40,42,45]],['Một người đi xe đạp','Xe đạp',[10,12,14,15,16,18]]]),v=P(xe[2]),Tm=15*R(3,16),T=Tm/60,s=R6(v*T);if(Math.abs(s-Math.round(s*10)/10)>1e-9)return null;
 const h1=R(6,14),m1=15*R(0,3),t2=h1*60+m1+Tm,h2=Math.floor(t2/60),m2=t2%60,k=R(0,2),sim={id:'th5_chuyendong',v:{v,t:T}};const tg=gp(Math.floor(Tm/60),Tm%60)||'0 phút';
 const gT='Thời gian đi: '+kq(h2,m2)+' − '+kq(h1,m1)+' = '+tg+' = '+vn(T)+' giờ.';
 if(k===0)return {q:xe[0]+' khởi hành từ A lúc '+gp(h1,m1)+', đến B lúc '+gp(h2,m2)+'. Quãng đường AB dài '+vn(s)+' km (như hình). Tính vận tốc của '+xe[1].toLowerCase()+'.',a:v+' km/giờ',n:v,fm:z=>vn(z)+' km/giờ',g:gT+'\nVận tốc: '+vn(s)+' : '+vn(T)+' = '+v+' (km/giờ).',_sp:'@img:b30_qd:'+xe[1]+'|? km/giờ|'+vn(s)+' km|'+gp(h1,m1)+' → '+gp(h2,m2),sim};
 if(k===1)return {q:xe[0]+' khởi hành từ A lúc '+gp(h1,m1)+' với vận tốc '+v+' km/giờ. Quãng đường AB dài '+vn(s)+' km (như hình). Hỏi '+xe[1].toLowerCase()+' đến B lúc mấy giờ?',a:gp(h2,m2),opts:U(gp(h2,m2),[gp(h2+1,m2),gp(h1+Math.round(T),m1),gp(h2,(m2+30)%60),gp(h1+Math.floor(T),(m1+Math.round(T*100))%60)]),g:'Thời gian đi: '+vn(s)+' : '+v+' = '+vn(T)+' (giờ) = '+tg+'.\nĐến B lúc: '+gp(h1,m1)+' + '+tg+' = '+gp(h2,m2)+'.',_sp:'@img:b30_qd:'+xe[1]+'|'+v+' km/giờ|'+vn(s)+' km|từ '+gp(h1,m1)+' đến ?',sim};
 return {q:xe[0]+' đi từ A lúc '+gp(h1,m1)+' và đến B lúc '+gp(h2,m2)+' với vận tốc '+v+' km/giờ (như hình). Tính quãng đường AB.',a:vn(s)+' km',n:s,fm:z=>vn(z)+' km',g:gT+'\nQuãng đường AB: '+v+' × '+vn(T)+' = '+vn(s)+' (km).',_sp:'@img:b30_qd:'+xe[1]+'|'+v+' km/giờ|? km|'+gp(h1,m1)+' → '+gp(h2,m2),sim}}},[61,62,73]);

/* ===== 22) Bài 64 – Đọc biểu đồ hình quạt tròn ===== */
const QCT=[{t:'môn thể thao yêu thích',ds:['Bóng đá','Cầu lông','Bơi','Cờ vua'],ng:'học sinh'},{t:'phương tiện đến trường',ds:['Đi bộ','Xe đạp','Bố mẹ đưa','Xe buýt'],ng:'học sinh'},{t:'loại sách được mượn',ds:['Truyện tranh','Khoa học','Truyện cổ tích','Sách khác'],ng:'quyển'},{t:'loại cây trong vườn',ds:['Cam','Bưởi','Xoài','Nhãn'],ng:'cây'},{t:'loại quả bán được trong ngày',ds:['Táo','Lê','Nho','Chuối'],ng:'kg'},{t:'môn học yêu thích',ds:['Toán','Tiếng Việt','Mĩ thuật','Âm nhạc'],ng:'học sinh'}];
them(5,64,{id:'th5_quat_doc',ten:'Đọc biểu đồ hình quạt tròn – tính số lượng (có hình)',muc:2,gen(){const c=P(QCT),n=R(3,4);let p=[],du=100;for(let i=0;i<n-1;i++){const x=5*R(2,Math.min(10,du/5-2*(n-1-i)));p.push(x);du-=x}p.push(du);if(du<10||new Set(p).size<n)return null;
 const N=P([40,60,80,100,120,160,180,200,240,300,320,360,400,500,600,800]),cnt=p.map(x=>N*x/100);if(cnt.some(x=>x%1))return null;const ds=c.ds.slice(0,n);const sp='@img:bdtron:'+ds.map((t,i)=>t+'='+p[i]).join(','),sim={id:'th5_quat',v:{tong:N,p1:p[0],p2:p[1],p3:p[2]}};
 const dau=P(['Biểu đồ hình quạt tròn (như hình) cho biết tỉ số phần trăm '+c.t+' của '+vn(N)+' '+c.ng+(c.ng==='học sinh'?' được hỏi':'')+'.','Quan sát biểu đồ hình quạt tròn (như hình) biểu diễn tỉ số phần trăm '+c.t+' của '+vn(N)+' '+c.ng+(c.ng==='học sinh'?' được hỏi':'')+'.']);const k=R(0,2);
 if(k===0){const i=R(0,n-1);return {q:dau+' Hỏi "'+ds[i]+'" có bao nhiêu '+c.ng+'?',a:cnt[i]+' '+c.ng,n:cnt[i],fm:z=>vn(z)+' '+c.ng,opts:U(cnt[i]+' '+c.ng,[p[i]+' '+c.ng,...cnt.filter((x,j)=>j!==i).map(x=>x+' '+c.ng),(N-cnt[i])+' '+c.ng]),g:'"'+ds[i]+'" chiếm '+p[i]+'%.\nSố lượng: '+N+' × '+p[i]+' : 100 = '+cnt[i]+' ('+c.ng+').',_sp:sp,sim}}
 if(k===1){const i=R(0,n-1);let j=R(0,n-1);if(i===j||p[i]===p[j])return null;if(p[i]<p[j])return null;const d=cnt[i]-cnt[j];return {q:dau+' Số '+c.ng+' của "'+ds[i]+'" nhiều hơn số '+c.ng+' của "'+ds[j]+'" là bao nhiêu?',a:d+' '+c.ng,n:d,fm:z=>vn(z)+' '+c.ng,g:'"'+ds[i]+'": '+N+' × '+p[i]+' : 100 = '+cnt[i]+'; "'+ds[j]+'": '+N+' × '+p[j]+' : 100 = '+cnt[j]+'.\nNhiều hơn: '+cnt[i]+' − '+cnt[j]+' = '+d+' ('+c.ng+').',_sp:sp,sim}}
 const imax=p.indexOf(Math.max(...p));return {q:dau+' Lựa chọn nào chiếm nhiều nhất và có bao nhiêu '+c.ng+'?',a:ds[imax]+': '+cnt[imax]+' '+c.ng,opts:U(ds[imax]+': '+cnt[imax]+' '+c.ng,ds.map((t,i)=>t+': '+cnt[i]+' '+c.ng).concat([ds[imax]+': '+p[imax]+' '+c.ng])),g:'Phần lớn nhất trên biểu đồ là "'+ds[imax]+'" ('+p[imax]+'%).\nSố lượng: '+N+' × '+p[imax]+' : 100 = '+cnt[imax]+' ('+c.ng+').',_sp:sp,sim}}},[67,74]);

/* ===== 23) Bài 65 – Tỉ số số lần xuất hiện (bảng kiểm đếm) ===== */
them(5,65,{id:'th5_xs_bang',ten:'Tỉ số số lần xuất hiện của một sự kiện – bảng kết quả (có hình)',muc:2,gen(){const k=R(0,2);
 if(k<2){const n=P([20,24,30,36,40,50,60]);const c=[0,0,0,0,0,0];for(let i=0;i<n;i++)c[R(0,5)]++;const mat=R(1,6),sp='@img:bang:Mặt xúc xắc;1 chấm;2 chấm;3 chấm;4 chấm;5 chấm;6 chấm|Số lần;'+c.join(';'),sim={id:'th5_xucxac',v:{mat}};const t=P(TEN5);
  if(k===0){const a=c[mat-1]+'/'+n;return {q:t+' gieo một con xúc xắc '+n+' lần, kết quả ghi trong bảng (như hình). Viết tỉ số của số lần xuất hiện mặt '+mat+' chấm so với tổng số lần gieo.',a,opts:U(a,[c[mat-1]+'/'+(n-c[mat-1]),(n-c[mat-1])+'/'+n,n+'/'+c[mat-1],'1/6']),g:'Mặt '+mat+' chấm xuất hiện '+c[mat-1]+' lần trong '+n+' lần gieo.\nTỉ số: '+a+(gcd(c[mat-1],n)>1&&c[mat-1]?' (= '+fr(c[mat-1],n)+')':'')+'.',_sp:sp,sim}}
  const ch=c[1]+c[3]+c[5],a=ch+'/'+n;return {q:t+' gieo một con xúc xắc '+n+' lần, kết quả ghi trong bảng (như hình). Viết tỉ số của số lần xuất hiện mặt có số chấm chẵn so với tổng số lần gieo.',a,opts:U(a,[(n-ch)+'/'+n,ch+'/'+(n-ch),(c[1]+c[3])+'/'+n]),g:'Mặt chẵn: 2, 4, 6 chấm xuất hiện '+c[1]+' + '+c[3]+' + '+c[5]+' = '+ch+' (lần).\nTỉ số: '+a+'.',_sp:sp,sim}}
 const n=P([10,12,15,20,25,30]),s=R(2,n-2),ng=n-s,sp='@img:bang:Khả năng;Mặt sấp;Mặt ngửa|Số lần;'+s+';'+ng,hoi=R(0,1);const a=(hoi?ng:s)+'/'+n;
 return {q:'Bạn '+P(TEN5)+' tung một đồng xu '+n+' lần, kết quả ghi trong bảng (như hình). Viết tỉ số của số lần xuất hiện '+(hoi?'mặt ngửa':'mặt sấp')+' so với tổng số lần tung.',a,opts:U(a,[(hoi?s:ng)+'/'+n,(hoi?ng:s)+'/'+(hoi?s:ng),'1/2']),g:'Số lần xuất hiện '+(hoi?'mặt ngửa':'mặt sấp')+': '+(hoi?ng:s)+' trong '+n+' lần tung.\nTỉ số: '+a+'.',_sp:sp}}},[67,74]);

/* ===== 24) Bài 37 – Tỉ lệ bản đồ: độ dài thật (m, km) ===== */
const BDCT=[['quãng đường từ nhà Lan đến trường'],['chiều dài khu vườn hoa'],['quãng đường từ chợ đến bến xe'],['chiều dài sân vận động'],['quãng đường giữa hai thị trấn']];
them(5,37,{id:'th5_bando_tt',ten:'Tỉ lệ bản đồ – tính độ dài thật theo mét, ki-lô-mét (có hình)',muc:2,gen(){const tl=P([500,1000,2000,5000,10000,20000,50000,100000,500000,1000000]),d=P([R(2,12),R6(R(2,11)+0.5)]),cm=R6(d*tl),km=cm>=100000;const v=km?R6(cm/100000):R6(cm/100),dv=km?'km':'m';
 const ct=P(BDCT)[0],sp='@img:n05_bando:'+d+':'+vn(tl),sim={id:'th5_bando',v:{dai:d,k:TILE.indexOf(tl)}};const a=vn(v)+' '+dv;
 return {q:'Trên bản đồ tỉ lệ 1 : '+vn(tl)+', '+ct+' được vẽ thành đoạn thẳng AB dài '+vn(d)+' cm (như hình). Độ dài thật của '+ct+' là bao nhiêu '+(km?'ki-lô-mét':'mét')+'?',a,n:v,fm:z=>vn(z)+' '+dv,opts:U(a,[vn(R6(v*10))+' '+dv,vn(R6(v/10))+' '+dv,vn(cm)+' '+dv,vn(R6(v*100))+' '+dv]),
  g:'Tỉ lệ 1 : '+vn(tl)+' nghĩa là 1 cm trên bản đồ ứng với '+vn(tl)+' cm ngoài thực tế.\nĐộ dài thật: '+vn(d)+' × '+vn(tl)+' = '+vn(cm)+' (cm) = '+a+'.',_sp:sp,sim}}},[44]);

/* ===== 25) Bài 6 – Cộng, trừ phân số khác mẫu (băng giấy) ===== */
const CPCT=[{c:(a,b)=>'Ngày thứ nhất '+P(TEN5)+' đọc được '+a+' quyển sách, ngày thứ hai đọc được '+b+' quyển sách.',hc:'Cả hai ngày đọc được bao nhiêu phần quyển sách?',ht:'Ngày thứ nhất đọc nhiều hơn ngày thứ hai bao nhiêu phần quyển sách?',dv:'quyển sách'},
 {c:(a,b)=>'Giờ thứ nhất vòi nước chảy được '+a+' bể, giờ thứ hai chảy được '+b+' bể.',hc:'Sau hai giờ vòi nước chảy được bao nhiêu phần bể?',ht:'Giờ thứ nhất chảy nhiều hơn giờ thứ hai bao nhiêu phần bể?',dv:'bể'},
 {c:(a,b)=>'Đội công nhân ngày đầu sửa được '+a+' quãng đường, ngày sau sửa được '+b+' quãng đường.',hc:'Cả hai ngày đội sửa được bao nhiêu phần quãng đường?',ht:'Ngày đầu sửa nhiều hơn ngày sau bao nhiêu phần quãng đường?',dv:'quãng đường'}];
them(5,6,{id:'th5_congps_bang',ten:'Cộng, trừ hai phân số khác mẫu số – bài toán có băng giấy (có hình)',muc:2,gen(){const b=R(2,8);let d=R(2,8);if(b===d||lcm(b,d)>24)return null;const a=R(1,b-1),c=R(1,d-1),M=lcm(b,d),A=a*M/b,C=c*M/d,tru=R(0,1),ct=P(CPCT);
 if(gcd(a,b)>1||gcd(c,d)>1)return null;/* phân số đề bài ở dạng tối giản */if(!tru&&A+C>M)return null;if(tru&&A<=C)return null;const kqt=tru?A-C:A+C,ans=fr(kqt,M);
 const sp='@img:th5_congps:'+a+'/'+b+':'+c+'/'+d+':'+(tru?'tru':'cong'),sim={id:'th5_congps',v:{a,b,c,d,phep:tru?1:0}};
 const o=psOpts(ans,[fr(tru?Math.abs(a-c):a+c,tru?Math.abs(b-d)||1:b+d),fr(tru?A+C:Math.abs(A-C),M),fr(a*c,b*d),fr(kqt+1,M),fr(Math.max(1,kqt-1),M)]);
 return {q:ct.c(a+'/'+b,c+'/'+d)+' '+(tru?ct.ht:ct.hc)+' (băng giấy như hình)',a:ans,opts:o||undefined,g:'Quy đồng mẫu số (mẫu số chung '+M+'): '+a+'/'+b+' = '+A+'/'+M+'; '+c+'/'+d+' = '+C+'/'+M+'.\n'+(tru?A+'/'+M+' − '+C+'/'+M:A+'/'+M+' + '+C+'/'+M)+' = '+frd(kqt,M)+' ('+ct.dv+').',_sp:sp,sim}}},[5,9]);

/* ===== 26) Bài 7 – Hỗn số trên hình tròn ===== */
them(5,7,{id:'th5_honso_hinh',ten:'Hỗn số chỉ phần tô màu trên hình (có hình)',muc:1,gen(){const m=R(2,8),q=R(1,4),r=R(1,m-1),t=q*m+r,k=R(0,2),sp='@img:th5_tronps:'+m+':'+t,sim={id:'th5_honso',v:{tu:t,mau:m}};
 const g0='Có '+q+' hình tròn được tô kín và '+r+'/'+m+' hình tròn được tô màu.';
 const nm=P(TEN5),vat=P(['hình tròn','chiếc bánh hình tròn']);if(k===0){const a=q+' '+r+'/'+m;return {q:P(['Bạn '+nm+' tô màu các hình tròn, mỗi hình tròn được chia thành '+m+' phần bằng nhau (như hình). Viết hỗn số chỉ phần đã tô màu.','Mỗi '+vat+' được chia thành '+m+' phần bằng nhau, phần tô màu là phần bạn '+nm+' đã ăn (như hình). Viết hỗn số chỉ số '+vat+' bạn đã ăn.']),a,opts:U(a,[q+' '+(m-r)+'/'+m,(q+1)+' '+r+'/'+m,r+' '+q+'/'+m,q+' '+r+'/'+(m+1)]),g:g0+'\nPhần đã tô màu là '+a+' (đọc: '+q+' và '+r+' phần '+m+').',_sp:sp,sim}}
 if(k===1){const a=t+'/'+m;return {q:'Bạn '+nm+' tô màu các hình tròn, mỗi hình tròn được chia thành '+m+' phần bằng nhau (như hình). Viết phân số chỉ phần đã tô màu.',a,opts:U(a,[(q+r)+'/'+m,t+'/'+(m*(q+1)),r+'/'+m,(t+1)+'/'+m]),g:g0+'\nSố phần đã tô: '+q+' × '+m+' + '+r+' = '+t+' (phần). Phân số: '+a+'.',_sp:sp,sim}}
 return {q:'Mỗi hình tròn được chia thành '+m+' phần bằng nhau. Bạn '+nm+' viết phần đã tô màu (như hình) thành hỗn số. Phần nguyên của hỗn số đó là bao nhiêu?',a:String(q),n:q,fm:String,g:g0+'\nHỗn số: '+q+' '+r+'/'+m+'; phần nguyên là '+q+'.',_sp:sp,sim}}},[9,68]);

/* ==================================================================
   LUẬT GẮN HÌNH (HG) VÀ MÔ PHỎNG (SG) CHO BỘ SINH LỚP 5 CÓ SẴN
   ================================================================== */
if(typeof HG==='undefined'||typeof SG==='undefined')return;
const so2=s=>String(s).replace(/\s/g,'');
/* gắn hình: giữ hình cũ nếu bộ sinh đã có, chỉ bổ sung khi chưa có */
const gan=(id,f)=>{const old=HG[id];HG[id]=it=>{let r='';try{r=old?old(it):''}catch(e){r=''}return r||f(it)}};
/* Đặt tính rồi tính: cộng, trừ, nhân, chia số thập phân – hình đặt tính, kết quả là ô '?' */
const hgDat=it=>{const m=q_(it).match(/^Đặt tính rồi tính: ([\d ,]+) ([+–×:]) ([\d ,]+)$/);if(!m)return '';const p={'+':'cong','–':'tru','×':'nhan',':':'chia'}[m[2]];return '@img:s6_dattinh:'+p+':'+so2(m[1])+':'+so2(m[3])+':an'};
['ctp','ntp','chtp'].forEach(id=>gan(id,hgDat));
/* Nhân, chia nhẩm với 10; 100; 1000 → mô phỏng dịch dấu phẩy */
SG['n10']=it=>{const m=q_(it).match(/^([\d ,]+) ([×:]) (10|100|1000) = \?/);if(!m)return null;const x=num(m[1]),e=String(m[3]).length-1;return x<=10000?{id:'th5_dichphay',v:{so:x,mu:m[2]==='×'?e:-e}}:null};
/* Cộng, trừ phân số khác mẫu */
const psRe=/^Tính: (\d+)\/(\d+) ([+–]) (\d+)\/(\d+)$/;
gan('ps5',it=>{const m=q_(it).match(psRe);if(!m)return '';const [a,b,c,d]=[+m[1],+m[2],+m[4],+m[5]];if(!(a<=b&&c<=d&&b<=12&&d<=12&&lcm(b,d)<=36))return '';if(m[3]==='+'&&a*lcm(b,d)/b+c*lcm(b,d)/d>lcm(b,d))return '';return '@img:th5_congps:'+a+'/'+b+':'+c+'/'+d+':'+(m[3]==='+'?'cong':'tru')});
SG['ps5']=it=>{const m=q_(it).match(psRe);return m&&+m[2]<=12&&+m[5]<=12?{id:'th5_congps',v:{a:+m[1],b:+m[2],c:+m[4],d:+m[5],phep:m[3]==='+'?0:1}}:null};
/* Tỉ số phần trăm */
SG['pt']=it=>{const q=q_(it);let m=q.match(/^Tìm (\d+)% của ([\d ]+)\./);if(m)return {id:'th5_phantram',v:{so:num(m[2]),pt:+m[1]}};m=q.match(/^Lớp em có (\d+) học sinh, trong đó có (\d+) bạn/);if(m){const s=+m[1],d=+m[2],p=d/s*100;return Math.abs(p*2-Math.round(p*2))<1e-9?{id:'th5_phantram',v:{so:s,pt:p}}:null}return null};
{const old=HG['pt'];HG['pt']=it=>{const r=old?old(it):'';if(r)return r;const m=q_(it).match(/^Tìm (\d+)% của ([\d ]+)\./);return m&&+m[1]<=100?'@img:th5_pt100:'+m[1]+'% của '+m[2].trim()+'='+m[1]:''}}
SG['timgtpt5']=it=>{const m=q_(it).match(/^Tìm (\d+)% của ([\d ]+)\./);return m?{id:'th5_phantram',v:{so:num(m[2]),pt:+m[1]}}:null};
SG['timtspt5']=it=>{const m=q_(it).match(/^Tìm tỉ số phần trăm của (\d+) và (\d+)\./);if(!m)return null;const p=+m[1]/+m[2]*100;return Math.abs(p*2-Math.round(p*2))<1e-9?{id:'th5_phantram',v:{so:+m[2],pt:p}}:null};
/* Tổng – tỉ (nâng cao) và tổng/hiệu – tỉ dạng "gấp" */
const n5c=it=>{const q=q_(it);let m=q.match(/^Tổng của hai số là (\d+)\. Tỉ số của hai số là (\d+)\/(\d+)\./);if(m)return {S:+m[1],a:+m[2],b:+m[3],A:'Số thứ nhất',B:'Số thứ hai',dv:''};
 m=q.match(/^(\S+) và (\S+) có tất cả (\d+) quyển vở\. Số vở của \1 bằng (\d+)\/(\d+) số vở của \2\./);if(m)return {S:+m[3],a:+m[4],b:+m[5],A:m[1],B:m[2],dv:' quyển'};
 m=q.match(/^Một lớp học có (\d+) học sinh, số học sinh nam bằng (\d+)\/(\d+) số học sinh nữ\./);if(m)return {S:+m[1],a:+m[2],b:+m[3],A:'Nam',B:'Nữ',dv:' học sinh'};
 m=q.match(/^Hai kho chứa tất cả ([\d ]+) kg gạo\. Số gạo ở kho thứ nhất bằng (\d+)\/(\d+) số gạo ở kho thứ hai\./);if(m)return {S:num(m[1]),a:+m[2],b:+m[3],A:'Kho thứ nhất',B:'Kho thứ hai',dv:' kg'};return null};
gan('nc5c',it=>{const x=n5c(it);return x?'@img:sodo:'+x.A+'='+x.a+':?;'+x.B+'='+x.b+':?;tong='+x.S+x.dv:''});
SG['nc5c']=it=>{const x=n5c(it);return x&&x.S<=10000?{id:'th5_tongti',v:{kieu:0,so:x.S,m:x.a,n:x.b}}:null};
SG['tb5']=it=>{const q=q_(it);let m=q.match(/có tất cả (\d+) quyển truyện\. Số truyện của \S+ gấp (\d+) lần/);if(m)return {id:'th5_tongti',v:{kieu:0,so:+m[1],m:+m[2],n:1}};m=q.match(/nhiều hơn số truyện của \S+ là (\d+) quyển, và gấp (\d+) lần/);return m?{id:'th5_tongti',v:{kieu:1,so:+m[1],m:+m[2],n:1}}:null};
/* Phân số thập phân → lưới 10 / 100 ô */
gan('pstp5',it=>{const m=q_(it).match(/phân số thập phân (\d+)\/(10|100|1000) /);if(!m)return '';const t=+m[1],M=+m[2];if(M===100&&t<100)return '@img:th5_luoi:100:'+t+':?';if(M===10&&t<=30)return '@img:th5_luoi:10:'+t+':?';return ''});
SG['pstp5']=it=>{const m=q_(it).match(/phân số thập phân (\d+)\/(10|100) /);return m&&+m[1]<=+m[2]?{id:'th5_luoi100',v:{tu:+m[1],mau:+m[2]}}:null};
/* Hỗn số */
const hsx=it=>{const q=q_(it);let m=q.match(/^Viết hỗn số (\d+) (\d+)\/(\d+) thành phân số\./);if(m)return {t:+m[1]*+m[3]+ +m[2],m:+m[3]};m=q.match(/^Viết phân số (\d+)\/(\d+) thành hỗn số\./);return m?{t:+m[1],m:+m[2]}:null};
gan('honso5',it=>{if(/^Viết phân số \d+\/\d+ thành hỗn số/.test(q_(it)))return '';const x=hsx(it);return x&&x.m<=12&&Math.ceil(x.t/x.m)<=6?'@img:th5_tronps:'+x.m+':'+x.t:''});
SG['honso5']=it=>{const x=hsx(it);return x&&x.m<=10&&x.t<=40?{id:'th5_honso',v:{tu:x.t,mau:x.m}}:null};
/* Khái niệm số thập phân → bảng hàng, các chữ số phần nguyên là ô '?' */
gan('khainiemstp5',it=>{const m=q_(it).match(/^Số thập phân (\d+),(\d+) có phần nguyên/);if(!m)return '';return '@img:s6_lophang:'+m[1]+','+m[2]+':an='+Array.from({length:m[1].length},(_,i)=>i+1).join(',')});
SG['khainiemstp5']=it=>{const m=q_(it).match(/^Số thập phân (\d+),(\d+) có phần nguyên/);return m?{id:'th5_tiaso',v:{a:num(m[1]+','+m[2]),b:+m[1]}}:null};
/* So sánh số thập phân → mô phỏng tia số + bảng chữ số */
SG['sstp5']=it=>{const m=q_(it).match(/: ([\d,]+) \.\.\. ([\d,]+)$/);return m?{id:'th5_tiaso',v:{a:num(m[1]),b:num(m[2])}}:null};
/* Viết số đo đại lượng dưới dạng số thập phân → băng đo + bảng đơn vị */
const vsx=it=>{const q=q_(it);let m=q.match(/^Viết (\d+) m (\d+) cm dưới dạng/);if(m)return {n:+m[1],r:+m[2],M:100,L:'m',N:'cm',loai:0,tu:5,den:3};m=q.match(/^Viết (\d+) kg (\d+) g dưới dạng/);return m?{n:+m[1],r:+m[2],M:1000,L:'kg',N:'g',loai:1,tu:6,den:3}:null};
gan('vietstp5',it=>{const x=vsx(it);return x&&x.r<x.M?'@img:th5_dodai:'+x.n+':'+x.r+':'+x.M+':'+x.L+':'+x.N+':an':''});
SG['vietstp5']=it=>{const x=vsx(it);return x?{id:'th5_doidv',v:{loai:x.loai,so:x.n*x.M+x.r,tu:x.tu,den:x.den}}:null};
/* Làm tròn số thập phân → tia số giữa hai mốc */
const ltx=it=>{const m=q_(it).match(/^Làm tròn số (\d+),(\d+) đến hàng (phần mười|đơn vị)\./);if(!m)return null;const x=num(m[1]+','+m[2]),h=m[3]==='phần mười'?1:0,st=h?0.01:0.1,lo=h?Math.floor(R6(x*10))/10:Math.floor(x);return {x,h,lo,hi:R6(lo+10*st)}};
gan('lamtronstp5',it=>{const t=ltx(it);return t?'@img:th5_tiaso:'+vn(t.lo)+':'+vn(t.hi)+':10:ghi=dau:diem=M@'+vn(t.x)+':giua':''});
SG['lamtronstp5']=it=>{const t=ltx(it);return t?{id:'th5_lamtron',v:{x:t.x,hang:t.h}}:null};
/* Đơn vị đo diện tích, thể tích → bảng đơn vị + mô phỏng đổi đơn vị */
const DTI={'km²':0,'ha':1,'m²':3,'dm²':4,'cm²':5,'mm²':6};
gan('dvdt5',it=>{const m=q_(it).match(/^Đổi: (\d+) (km²|ha|m²|dm²|cm²) = \? (km²|ha|m²|dm²|cm²|mm²)/);return m?'@img:th5_bangdv:dt:'+m[2]+':'+m[3]:''});
SG['dvdt5']=it=>{const m=q_(it).match(/^Đổi: (\d+) (km²|ha|m²|dm²|cm²) = \? (km²|ha|m²|dm²|cm²|mm²)/);return m?{id:'th5_doidv',v:{loai:2,so:+m[1],tu:DTI[m[2]],den:DTI[m[3]]}}:null};
const k2x=it=>{const q=q_(it);if(/^1 km² bằng bao nhiêu héc-ta/.test(q))return ['km²','ha'];if(/^1 ha bằng bao nhiêu mét vuông/.test(q))return ['ha','m²'];if(/^1 km² bằng bao nhiêu mét vuông/.test(q))return ['km²','m²'];return null};
gan('km2_5',it=>{const x=k2x(it);return x?'@img:th5_bangdv:dt:'+x[0]+':'+x[1]:''});
SG['km2_5']=it=>{const x=k2x(it);return x?{id:'th5_doidv',v:{loai:2,so:1,tu:DTI[x[0]],den:DTI[x[1]]}}:null};
const ttx=it=>{const q=q_(it);if(/^1 dm³ bằng bao nhiêu cm³/.test(q))return ['dm³','cm³',1,2];if(/^1 m³ bằng bao nhiêu dm³/.test(q))return ['m³','dm³',0,1];if(/^1 lít bằng bao nhiêu đề-xi-mét khối/.test(q))return ['dm³','dm³',1,1];return null};
gan('dvtt5',it=>{const x=ttx(it);return x?'@img:th5_bangdv:tt:'+x[0]+':'+x[1]:''});
SG['dvtt5']=it=>{const x=ttx(it);return x?{id:'th5_doidv',v:{loai:3,so:1,tu:x[2],den:x[3]}}:null};
/* Hình tròn: hình có bán kính + mô phỏng */
const htx=it=>{const m=q_(it).match(/hình tròn có bán kính (\d+) cm/);return m?+m[1]:0};
gan('hinhtron5',it=>{const r=htx(it);return r?'@img:n01tron:r:'+r+' cm':''});
SG['hinhtron5']=it=>{const r=htx(it);return r?{id:'th5_hinhtron',v:{d:2*r,vong:1}}:null};
/* Diện tích tam giác, hình thang (đã có hình) → mô phỏng */
const tgx=it=>{const q=q_(it);let m=q.match(/đáy (\d+) (?:cm|dm), chiều cao (\d+) (?:cm|dm)/)||q.match(/độ dài đáy (\d+) cm, chiều cao (\d+) cm/);if(m)return {a:+m[1],h:+m[2]};m=q.match(/diện tích (\d+) cm², độ dài đáy (\d+) cm/);if(m)return {a:+m[2],h:2*m[1]/m[2]};return null};
SG['dttg5']=it=>{const x=tgx(it);return x&&x.a<=30&&x.h<=20?{id:'th5_tamgiac',v:{a:x.a,h:x.h,x:30}}:null};
const thx=it=>{const q=q_(it);let m=q.match(/hai đáy (\d+) cm và (\d+) cm, chiều cao (\d+) cm/)||q.match(/đáy lớn (\d+) m, đáy bé (\d+) m, chiều cao (\d+) m/);return m?{a:+m[1],b:+m[2],h:+m[3]}:null};
SG['dtht5']=it=>{const x=thx(it);return x&&x.a<=30&&x.h<=20?{id:'th5_hinhthang',v:x}:null};
SG['dt5']=it=>{if(/hình thang/.test(q_(it)))return SG['dtht5'](it);return SG['dttg5'](it)};
/* Hình hộp chữ nhật, lập phương → mô phỏng xếp hình, khai triển */
const hopx=it=>{const q=q_(it);let m=q.match(/dài (\d+) cm, rộng (\d+) cm, cao (\d+) cm/);if(m)return [+m[1],+m[2],+m[3]];m=q.match(/lập phương cạnh (\d+) cm/);return m?[+m[1],+m[1],+m[1]]:null};
['sxqhhcn5','sxqlp5','tthhcn5','ttlp5'].forEach(id=>{SG[id]=it=>{const x=hopx(it);return x&&x.every(v=>v>=1&&v<=12)?{id:'th5_hop',v:{a:x[0],b:x[1],c:x[2],lop:x[2]}}:null}});
SG['khaitrien5']=it=>/lập phương/.test(q_(it))?{id:'th5_hop',v:{a:3,b:3,c:3,lop:3}}:{id:'th5_hop',v:{a:5,b:3,c:2,lop:2}};
/* Vận tốc, chuyển động */
SG['vt']=it=>{const q=q_(it);let m=q.match(/vận tốc (\d+) km\/giờ trong (\d+) giờ/);if(m)return {id:'th5_chuyendong',v:{v:+m[1],t:+m[2]}};m=q.match(/quãng đường (\d+) km hết (\d+) giờ/);if(m)return {id:'th5_chuyendong',v:{v:m[1]/m[2],t:+m[2]}};m=q.match(/quãng đường (\d+) km với vận tốc (\d+) km\/giờ/);if(m)return {id:'th5_chuyendong',v:{v:+m[2],t:m[1]/m[2]}};return null};
SG['nc5a']=it=>{const q=q_(it);const S=(q.match(/(?:cách nhau|dài) (\d+) km/)||[])[1],v1=(q.match(/từ (?:thành phố )?A với vận tốc (\d+) km\/giờ/)||[])[1],v2=(q.match(/từ (?:thành phố )?B với vận tốc (\d+) km\/giờ/)||[])[1],t=(q.match(/Sau (\d+) giờ hai xe gặp nhau/)||[])[1];
 let s=+S,a=+v1,b=+v2;if(!s&&a&&b&&t)s=(a+b)*t;if(s&&a&&!b&&t)b=s/t-a;return s&&a&&b?{id:'th5_haixe',v:{kieu:0,s,v1:a,v2:b}}:null};
SG['nc5d']=it=>{const q=q_(it);let m=q.match(/đi trước với vận tốc (\d+) km\/giờ\. Sau đó một người khác đuổi theo với vận tốc (\d+) km\/giờ, lúc xuất phát hai người cách nhau (\d+) km/);if(m)return {id:'th5_haixe',v:{kieu:1,s:+m[3],v1:+m[1],v2:+m[2]}};
 m=q.match(/vận tốc (\d+) km\/giờ, đi trước người thứ hai (\d+) km\. Người thứ hai đuổi theo với vận tốc (\d+) km\/giờ/);if(m)return {id:'th5_haixe',v:{kieu:1,s:+m[2],v1:+m[1],v2:+m[3]}};
 m=q.match(/một xe đi từ A với vận tốc (\d+) km\/giờ\. .*cách A (\d+) km\), đuổi theo cùng chiều với vận tốc (\d+) km\/giờ/);return m?{id:'th5_haixe',v:{kieu:1,s:+m[2],v1:+m[1],v2:+m[3]}}:null};
/* Tỉ lệ bản đồ */
SG['tilebando5']=it=>{const m=q_(it).match(/tỉ lệ 1 : ([\d ]+), một đoạn thẳng dài (\d+) cm/);if(!m)return null;const k=TILE.indexOf(num(m[1]));return k>=0?{id:'th5_bando',v:{dai:+m[2],k}}:null};
/* Biểu đồ hình quạt */
SG['bdquat5']=it=>{const m=q_(it).match(/cho biết (\d+)% trong tổng số (\d+) học sinh/);return m?{id:'th5_quat',v:{tong:+m[2],p1:+m[1],p2:100-m[1],p3:0}}:null};
/* Tỉ số số lần xuất hiện mặt 6 chấm → bảng kết quả + mô phỏng gieo xúc xắc */
gan('xacsuat5',it=>{const m=q_(it).match(/^Gieo một con xúc xắc (\d+) lần thì có (\d+) lần xuất hiện mặt 6 chấm/);return m?'@img:bang:Kết quả;Mặt 6 chấm;Mặt khác;Tổng số lần gieo|Số lần;'+m[2]+';'+(m[1]-m[2])+';'+m[1]:''});
SG['xacsuat5']=it=>/xúc xắc/.test(q_(it))?{id:'th5_xucxac',v:{mat:6}}:null;
/* Cộng số đo thời gian → hai đồng hồ (mô phỏng) */
SG['cttg5']=it=>{const m=q_(it).match(/^Tính: (\d+) giờ (\d+) phút \+ (\d+) giờ (\d+) phút\./);return m?{id:'th5_dongho',v:{gio:+m[1],phut:+m[2],them_gio:+m[3],them_phut:+m[4]}}:null};
/* Giảm giá, tăng giá phần trăm (nâng cao) */
SG['nc5b']=it=>{const q=q_(it);let m=q.match(/giá ([\d ]+) đồng, nay được giảm giá (\d+)%/)||q.match(/giá ([\d ]+) đồng\. Sau đó cửa hàng tăng giá thêm (\d+)%/);return m&&num(m[1])<=1000000?{id:'th5_phantram',v:{so:num(m[1]),pt:+m[2]}}:null};
})();
;
/* sinh_th6.js — BỘ SINH CÂU HỎI TOÁN LỚP 6 CÓ HÌNH + MÔ PHỎNG (tự biên soạn theo DẠNG bài SGK KNTT, không chép sách)
   + luật HG/SG gắn hình tĩnh và nút ▶ Mô phỏng cho các bộ sinh lớp 6 có sẵn (không sửa mã bộ sinh cũ).
   Cần: hinhsgk6.js (bộ vẽ s6_*), dg_th6.js (bộ vẽ th6_*), mophong_tuongtac.js (mô phỏng t6_*), sim_th6.js (mô phỏng th6_*). */
(function(){if(typeof TOAN==='undefined')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const TRON=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
/* số kiểu Việt Nam: 12 345; 2,5; số âm "−" chỉ dùng trong hình, trong chữ dùng "-" như bộ sinh cũ */
const so=x=>{const neg=x<0,a=Math.abs(x);let s=Number.isInteger(a)?String(a):String(Math.round(a*1000)/1000);const [p,q]=s.split('.');return (neg?'-':'')+(p.length>=4?p.replace(/\B(?=(\d{3})+(?!\d))/g,' '):p)+(q?','+q:'')};
const sd=(x,k)=>{const t=x.toFixed(k).split('.');const p=t[0].replace('-','');return (x<0?'-':'')+(p.length>=4?p.replace(/\B(?=(\d{3})+(?!\d))/g,' '):p)+(t[1]?','+t[1]:'')};
const ng=x=>x<0?'('+x+')':String(x);          /* số nguyên trong biểu thức: (-3) */
const fr=(t,m)=>{if(t===0)return '0';const g=gcd(t,m);t/=g;m/=g;return m===1?String(t):t+'/'+m};
const frd=(t,m)=>{const g=gcd(t,m);return g>1?t+'/'+m+' = '+fr(t,m):t+'/'+m};
const SUP=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const TEN=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo','Việt','Quân','Hùng','Trang'];
const hai=()=>{const a=P(TEN);let b=P(TEN);while(b===a)b=P(TEN);return [a,b]};
const ba=()=>TRON(TEN).slice(0,3);
const uniq=a=>[...new Set(a.map(String))];
const psVal=s=>{const m=String(s).match(/^(-?\d+)(?:\/(\d+))?/);return m?+m[1]/(m[2]?+m[2]:1):NaN};
const psOpts=(dung,ds)=>{const out=[dung];for(const d of ds){if(out.length>=4)break;const x=psVal(d);if(!isFinite(x)||out.some(o=>Math.abs(psVal(o)-x)<1e-9))continue;out.push(d)}return out.length>=3?out:null};
const them=(bai,g,them_bai)=>{const lop=6;TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;{const g0=g.gen;g.gen=function(){for(let k=0;k<40;k++){const r=g0.call(this);if(r)return r}return null}}g._lop=lop;TOAN[lop].push(g);
 if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};[bai].concat(them_bai||[]).forEach(b=>{const L=BAITOAN[lop]['Bài '+b]=BAITOAN[lop]['Bài '+b]||[];if(!L.includes(g.id))L.push(g.id)})}
 if(typeof HG!=='undefined')HG[g.id]=it=>it._sp||''};

/* ===== 1) Bài 4 – Phép cộng, phép trừ số tự nhiên trên tia số ===== */
them(4,{id:'th6_tiaso_cong',ten:'Cộng, trừ số tự nhiên trên tia số (có hình)',muc:1,gen(){const k=R(0,4),t=P(TEN);
 if(k<=1){const a=R(1,12),b=R(1,Math.min(9,19-a)),c=a+b,mx=Math.max(c+1,10);const sp=`@img:s6_tsbuoc:0:${mx}:0:+${a},+${b}${k===1?':kq=?':''}:n`,sim={id:'th6_tiacong',v:{a,b,p:0}};
  if(k===0){const o=uniq([`${a} + ${b}`,`${c} − ${b}`,`${b} − ${a}`,`${a} + ${c}`,`${c} + ${b}`].filter(x=>!/− /.test(x)||+x.split(' − ')[0]>=+x.split(' − ')[1]));
   return {q:P([`${t} vẽ hình trên tia số. Hình vẽ minh hoạ phép tính nào?`,`${t} vẽ hai mũi tên liên tiếp trên tia số như hình. Hình vẽ minh hoạ phép tính nào?`,`Quan sát các mũi tên ${t} vẽ trên tia số. Đó là hình minh hoạ cho phép tính nào?`]),a:`${a} + ${b}`,opts:o,g:`Mũi tên thứ nhất đi từ gốc O đến điểm ${a}.\nMũi tên thứ hai đi tiếp sang phải ${b} đơn vị.\nVậy hình minh hoạ phép cộng ${a} + ${b} (= ${c}).`,_sp:sp,sim}}
  return {q:P([`Dựa vào tia số, tìm kết quả của phép tính ${a} + ${b}.`,`${t} minh hoạ phép tính ${a} + ${b} trên tia số như hình. Mũi tên dưới cùng chỉ đến số nào?`,`Quan sát hình và cho biết ${a} + ${b} bằng bao nhiêu.`]),a:String(c),n:c,g:`Từ O đi sang phải ${a} đơn vị đến điểm ${a}.\nĐi tiếp sang phải ${b} đơn vị đến điểm ${c}.\nVậy ${a} + ${b} = ${c}.`,_sp:sp,sim}}
 if(k<=3){const a=R(5,19),b=R(1,a-1),c=a-b,mx=Math.max(a+1,10);const sp=`@img:s6_tsbuoc:0:${mx}:0:+${a},-${b}${k===3?':kq=?':''}:n`,sim={id:'th6_tiacong',v:{a,b,p:1}};
  if(k===2){const o=uniq([`${a} − ${b}`,`${a} + ${b}`,`${a} − ${c}`,`${c} + ${b}`,`${a} + ${c}`]);
   return {q:P([`${t} vẽ hình trên tia số. Hình vẽ minh hoạ phép tính nào?`,`${t} vẽ hai mũi tên trên tia số như hình. Hình vẽ minh hoạ phép tính nào?`]),a:`${a} − ${b}`,opts:o,g:`Mũi tên thứ nhất đi từ O sang phải đến điểm ${a}.\nMũi tên thứ hai quay ngược sang trái ${b} đơn vị.\nVậy hình minh hoạ phép trừ ${a} − ${b} (= ${c}).`,_sp:sp,sim}}
  return {q:P([`Dựa vào tia số, tìm kết quả của phép tính ${a} − ${b}.`,`${t} minh hoạ phép trừ ${a} − ${b} trên tia số như hình. Kết quả là số nào?`]),a:String(c),n:c,g:`Từ O đi sang phải ${a} đơn vị đến điểm ${a}.\nTừ điểm ${a} đi ngược sang trái ${b} đơn vị đến điểm ${c}.\nVậy ${a} − ${b} = ${c}.`,_sp:sp,sim}}
 const a=R(2,8),b=R(a+1,12);return {q:`${t} muốn minh hoạ phép trừ ${a} − ${b} trên tia số như hình (mũi tên thứ hai đi qua bên trái gốc O). Phép trừ ${a} − ${b} có thực hiện được trong tập hợp số tự nhiên không?`,a:'Không',opts:['Có','Không'],g:`Từ điểm ${a} đi sang trái ${b} đơn vị thì vượt qua gốc O (vì ${a} < ${b}).\nTrên tia số không có điểm nào biểu diễn kết quả, nên phép trừ ${a} − ${b} không thực hiện được trong ℕ.`,_sp:`@img:s6_tsbuoc:0:12:0:+${a},-${b}:n`,sim:{id:'th6_tiacong',v:{a,b,p:1}}}}});

/* ===== 2) Bài 5 – Đặt tính chia: thương và số dư ===== */
them(5,{id:'th6_chia_dattinh',ten:'Phép chia có dư – đặt tính (có hình)',muc:2,gen(){const k=R(0,3),nho=R(0,2)===0;
 let b,q,r;if(nho){b=R(3,12);q=R(3,Math.floor(110/b));r=R(0,b-1)}else{b=R(0,1)?R(3,9):R(12,98);q=R(R(0,1)?12:101,b<10?999:R(0,1)?99:999);r=R(0,b-1)}const a=b*q+r;if(a>99999||a<b*2)return null;
 const sp=`@img:s6_dattinh:chia:${a}:${b}:an`,sim=a<=120&&b<=12?{id:'th6_chiadu',v:{a,b}}:null,g=`Đặt tính rồi chia: ${so(a)} : ${b} được thương ${so(q)}, số dư ${r}.\nThử lại: ${b} · ${so(q)} + ${r} = ${so(a)}${r?' (0 < '+r+' < '+b+').':' nên đây là phép chia hết.'}`;
 if(k===0)return {q:P([`Đặt tính như hình rồi tìm thương của phép chia ${so(a)} : ${b}.`,`Quan sát cách đặt tính trong hình. Thương của phép chia ${so(a)} : ${b} là bao nhiêu?`]),a:so(q),n:q,fm:x=>so(x),g,_sp:sp,sim};
 if(k===1)return {q:P([`Đặt tính như hình rồi tìm số dư của phép chia ${so(a)} : ${b}.`,`Phép chia ${so(a)} : ${b} (đặt tính như hình) có số dư là bao nhiêu?`]),a:String(r),n:r,g,_sp:sp,sim};
 if(k===2){const o=uniq([`Thương ${so(q)}, dư ${r}`,`Thương ${so(q+1)}, dư ${r}`,`Thương ${so(q)}, dư ${(r+1)%b}`,`Thương ${so(q-1)}, dư ${r+b}`]);return {q:`Đặt tính như hình rồi tìm thương và số dư của phép chia ${so(a)} : ${b}.`,a:`Thương ${so(q)}, dư ${r}`,opts:o,g,_sp:sp,sim}}
 const ctx=P([['quả trứng','khay',''],['cái bánh','hộp',''],['quyển vở','chồng',''],['chai nước','thùng',''],['bông hoa','bó','']]);
 return {q:`Có ${so(a)} ${ctx[0]}, xếp vào các ${ctx[1]}, mỗi ${ctx[1]} ${b} ${ctx[0]}. Hỏi xếp được nhiều nhất bao nhiêu ${ctx[1]} đầy? (Đặt tính như hình.)`,a:so(q)+' '+ctx[1],n:q,fm:x=>so(x)+' '+ctx[1],g:g+`\nVậy xếp được ${so(q)} ${ctx[1]} đầy`+(r?`, còn thừa ${r} ${ctx[0]}.`:'.'),_sp:sp,sim}}});

/* ===== 3) Bài 5 – Bài toán cần ít nhất bao nhiêu xe/thuyền (chia có dư, làm tròn lên) ===== */
const XE=[['xe ô tô','chỗ ngồi','học sinh','xe'],['chiếc thuyền','người','du khách','thuyền'],['phòng học','chỗ ngồi','thí sinh','phòng'],['chiếc ca nô','người','vận động viên','ca nô'],['hộp','chiếc bút','chiếc bút','hộp'],['túi','quả cam','quả cam','túi']];
them(5,{id:'th6_chia_xe',ten:'Bài toán chia có dư: cần ít nhất bao nhiêu (có hình)',muc:2,gen(){const c=P(XE),nho=R(0,2)===0;const b=nho?R(4,12):P([12,16,25,29,35,40,45,50]);const q=nho?R(3,Math.floor(110/b)):R(3,30);const r=R(0,3)===0?0:R(1,b-1);const a=b*q+r;if(a>99999)return null;
 const can=q+(r?1:0),sim=a<=120&&b<=12?{id:'th6_chiadu',v:{a,b}}:null;
 return {q:`Có ${so(a)} ${c[2]} cần xếp vào các ${c[0]}, mỗi ${c[0]} chứa được nhiều nhất ${b} ${c[1]}. Cần ít nhất bao nhiêu ${c[0]} để xếp hết? (Đặt tính chia như hình.)`,a:so(can)+' '+c[3],n:can,fm:x=>so(x)+' '+c[3],
  g:`${so(a)} : ${b} = ${so(q)}${r?' (dư '+r+')':''}.\n`+(r?`${so(q)} ${c[0]} chỉ chứa ${so(b*q)} ${c[2]}, còn ${r} ${c[2]} nên cần thêm 1 ${c[3]}.\nCần ít nhất ${so(q)} + 1 = ${so(can)} ${c[3]}.`:`Chia hết nên cần đúng ${so(q)} ${c[3]}.`),_sp:`@img:s6_dattinh:chia:${a}:${b}:an`,sim}}});

/* ===== 4) Bài 6 – Lũy thừa qua hình vuông, hình lập phương ghép khối ===== */
them(6,{id:'th6_luythua_hinh',ten:'Lũy thừa: bình phương, lập phương trên hình ghép khối',muc:1,gen(){const k=R(0,2),t=P(TEN);
 if(k===0){const n=R(2,8);return {q:P([`${t} xếp các khối lập phương nhỏ thành một bức tường hình vuông như hình (mỗi hàng ${n} khối, có ${n} hàng). Viết số khối dưới dạng lũy thừa rồi tính.`,`Mặt trước bức tường ${t} xếp gồm ${n} hàng, mỗi hàng ${n} khối như hình. Có tất cả bao nhiêu khối? (Viết dưới dạng lũy thừa của ${n} rồi tính.)`]),a:String(n*n),n:n*n,
  g:`Số khối: ${n} · ${n} = ${n}${SUP(2)} (đọc là "${n} bình phương").\n${n}${SUP(2)} = ${n*n}.`,_sp:`@img:th6_khoi:${Array(n).fill(n).join(',')}:1`,sim:{id:'th6_luythua',v:{a:n,n:2}}}}
 const a=R(2,6);if(k===1)return {q:P([`${t} ghép một khối lập phương lớn từ các khối lập phương nhỏ như hình, mỗi cạnh có ${a} khối nhỏ. Khối lập phương lớn gồm bao nhiêu khối nhỏ?`,`${t} ghép các khối lập phương nhỏ thành khối lập phương lớn (mỗi cạnh ${a} khối) như hình. Viết số khối nhỏ dưới dạng lũy thừa rồi tính.`]),a:String(a**3),n:a**3,
  g:`Mỗi lớp có ${a} · ${a} = ${a*a} khối; có ${a} lớp.\nSố khối nhỏ: ${a} · ${a} · ${a} = ${a}${SUP(3)} = ${a**3}.`,_sp:`@img:th6_khoi:${Array(a).fill(a).join(',')}:${a}`,sim:{id:'th6_luythua',v:{a,n:3}}};
 const c=R(2,4),V=a**3*c**3;return {q:`${t} ghép khối lập phương lớn trong hình từ các khối lập phương nhỏ cạnh ${c} cm (mỗi cạnh ${a} khối). Tính thể tích khối lập phương lớn.`,a:so(V)+' cm³',n:V,fm:x=>so(x)+' cm³',
  g:`Cạnh khối lớn: ${a} · ${c} = ${a*c} (cm).\nThể tích: ${a*c}${SUP(3)} = ${so(V)} (cm³).\n(Cách khác: có ${a}${SUP(3)} = ${a**3} khối nhỏ, mỗi khối ${c}${SUP(3)} = ${c**3} cm³.)`,_sp:`@img:th6_khoi:${Array(a).fill(a).join(',')}:${a}:Mỗi khối nhỏ có cạnh ${c} cm`,sim:{id:'th6_luythua',v:{a,n:3}}}}});

/* ===== 5) Bài 7 – Biểu thức đếm khối lập phương xếp bậc thang ===== */
them(7,{id:'th6_khoi_dem',ten:'Viết biểu thức đếm khối lập phương (có hình)',muc:2,gen(){const k=R(0,2),d=R(1,4);let H;
 if(R(0,1))H=(()=>{const s=R(4,6);return [s,s-1,s-2,s-3].map(x=>Math.max(1,x))})();else H=[R(1,6),R(1,6),R(1,6),R(1,6)];
 const S=H.reduce((p,c)=>p+c,0),N=S*d,sp=`@img:th6_khoi:${H.join(',')}:${d}`+(k===2?'':''),sim={id:'th6_khoi',v:{h1:H[0],h2:H[1],h3:H[2],h4:H[3],d,c:1}};
 const gt=`Mặt trước có ${H.join(' + ')} = ${S} khối.\nHình có ${d} lớp giống nhau xếp theo chiều sâu nên số khối là ${S} · ${d} = ${N}.`;
 const tn=P(TEN);if(k<=1)return {q:P([`${tn} xếp các khối lập phương như hình bên, gồm ${d} lớp giống nhau, mỗi lớp xếp các khối lập phương thành 4 cột cao lần lượt ${H.join(', ')} khối. Viết biểu thức tính số khối lập phương rồi tính giá trị.`,`Đếm số khối lập phương ${tn} đã dùng để xếp hình bên (hình có ${d} lớp như nhau theo chiều sâu; các cột ở mặt trước cao ${H.join(', ')} khối).`]),a:String(N),n:N,g:gt,_sp:sp,sim};
 const c=R(2,5),V=N*c**3;sim.v.c=c;return {q:`Hình bên do ${tn} ghép từ các khối lập phương cạnh ${c} cm (gồm ${d} lớp như nhau; mặt trước có 4 cột cao ${H.join(', ')} khối). Tính thể tích của hình.`,a:so(V)+' cm³',n:V,fm:x=>so(x)+' cm³',g:gt+`\nMỗi khối có thể tích ${c}${SUP(3)} = ${c**3} (cm³).\nThể tích hình: ${N} · ${c**3} = ${so(V)} (cm³).`,_sp:`@img:th6_khoi:${H.join(',')}:${d}:Mỗi khối có cạnh ${c} cm`,sim}}});

/* ===== 6) Bài 10 – Phân tích ra thừa số nguyên tố theo sơ đồ cột / sơ đồ cây ===== */
const mkHop=()=>{const pr=[2,2,2,3,3,5,5,7,11,13];for(let t=0;t<30;t++){const k=R(3,5);let n=1;const f=[];for(let i=0;i<k;i++){const p=P(pr);n*=p;f.push(p)}if(n>=24&&n<=2000)return [n,f.sort((a,b)=>a-b)]}return [360,[2,2,2,3,3,5]]};
const luyThua=f=>{const c={};f.forEach(p=>c[p]=(c[p]||0)+1);return Object.keys(c).map(Number).sort((a,b)=>a-b).map(p=>c[p]>1?p+SUP(c[p]):String(p)).join(' · ')};
them(10,{id:'th6_tsnt_sodo',ten:'Phân tích ra thừa số nguyên tố theo sơ đồ (có hình)',muc:2,gen(){const [n,f]=mkHop(),k=R(0,2);const sim=n<=360?{id:'t6_phantich',v:{n}}:null;
 if(k===0){const rows=[];let x=n;f.forEach(p=>{rows.push([x,p]);x/=p});rows.push([1]);const cells=[];rows.forEach(r=>r.forEach(v=>cells.push(v)));const idx=R(2,cells.length-1);const v=cells[idx-1];
  const isL=(()=>{let c=0;for(const r of rows){for(let j=0;j<r.length;j++){c++;if(c===idx)return j===0}}return true})();if(v===1)return null;
  return {q:`Sơ đồ cột trong hình phân tích số ${so(n)} ra thừa số nguyên tố. Tìm số thích hợp thay cho dấu ? .`,a:String(v),n:v,g:`Mỗi dòng: chia số ở cột trái cho ước nguyên tố nhỏ nhất của nó (ghi ở cột phải).\n`+rows.slice(0,-1).map(r=>`${so(r[0])} : ${r[1]} = ${so(r[0]/r[1])}`).join('\n')+`\nVậy số cần điền là ${v}${isL?'':' (ước nguyên tố nhỏ nhất của số cùng dòng)'}.`,_sp:`@img:s6_cottsnt:${n}:an=${idx}`,sim}}
 const kq=luyThua(f),cnt={};f.forEach(p=>cnt[p]=(cnt[p]||0)+1);const ks=Object.keys(cnt).map(Number);const ve=c=>Object.keys(c).map(Number).filter(p=>c[p]>0).sort((a,b)=>a-b).map(p=>c[p]>1?p+SUP(c[p]):String(p)).join(' · ');
 const d1=Object.assign({},cnt);d1[ks[0]]++;const d2=Object.assign({},cnt);d2[ks[ks.length-1]]=Math.max(0,d2[ks[ks.length-1]]-1);const d3={};ks.forEach(p=>{const q=p===2?3:p===3?5:p===5?7:p+2;d3[q]=(d3[q]||0)+cnt[p]});const d4=Object.assign({},cnt);if(ks.length>1){const t=d4[ks[0]];d4[ks[0]]=d4[ks[1]];d4[ks[1]]=t}
 const o=uniq([kq,ve(d1),ve(d2),ve(d3),ve(d4)]).filter((x,i)=>i===0||x!==kq).slice(0,5);
 if(o.length<3)return null;
 const tn=P(TEN);return {q:k===1?P([`Dựa vào sơ đồ cột trong hình, viết kết quả phân tích số ${so(n)} ra thừa số nguyên tố (dạng lũy thừa).`,`${tn} phân tích số ${so(n)} ra thừa số nguyên tố theo sơ đồ cột như hình. Viết kết quả dưới dạng tích các lũy thừa.`]):P([`Dựa vào sơ đồ cây trong hình, viết kết quả phân tích số ${so(n)} ra thừa số nguyên tố (dạng lũy thừa).`,`${tn} phân tích số ${so(n)} ra thừa số nguyên tố theo sơ đồ cây như hình. Viết kết quả dưới dạng tích các lũy thừa.`]),a:kq,opts:o,g:`Các thừa số nguyên tố (các số ở cột phải / các lá của cây) là: ${f.join(', ')}.\n${so(n)} = ${f.join(' · ')} = ${kq}.`,_sp:k===1?`@img:s6_cottsnt:${n}`:`@img:s6_caytsnt:${n}`,sim}}});

/* ===== 7) Bài 11 – Cắt hai thanh thành các đoạn bằng nhau dài nhất (ƯCLN) ===== */
const THANH=[['thanh gỗ','dm','Thanh gỗ'],['dải ruy băng','dm','Dải'],['sợi dây','m','Sợi dây'],['tấm vải','m','Tấm vải'],['ống nhựa','dm','Ống']];
them(11,{id:'th6_ucln_thanh',ten:'Ước chung lớn nhất: cắt hai thanh thành đoạn bằng nhau (có hình)',muc:2,gen(){const c=P(THANH),g=R(2,12);let x=R(1,6),y=R(2,7);if(x===y||gcd(x,y)!==1)return null;const a=g*x,b=g*y;if(a>60||b>60||a<4)return null;const k=R(0,2),t=P(TEN);
 const sp=`@img:th6_thanhgo:${a}:${b}:${c[1]}:d=?:${c[2]} 1|${c[2]} 2`,sim={id:'th6_thanhgo',v:{a,b,d:1}};
 const g0=`Độ dài mỗi đoạn phải là ước chung của ${a} và ${b} (để cắt vừa hết cả hai).\nĐoạn dài nhất nên độ dài là ƯCLN(${a}, ${b}).\nƯC(${a}, ${b}) = {${(()=>{const u=[];for(let i=1;i<=g;i++)if(a%i===0&&b%i===0)u.push(i);return u.join('; ')})()}} nên ƯCLN(${a}, ${b}) = ${g}.`;
 if(k<=1)return {q:P([`${t} có hai ${c[0]} dài ${a} ${c[1]} và ${b} ${c[1]} (hình bên). ${t} muốn cắt cả hai thành các đoạn bằng nhau, không thừa, và mỗi đoạn dài nhất có thể. Mỗi đoạn dài bao nhiêu ${c[1]}?`,`Cần cắt hai ${c[0]} dài ${a} ${c[1]} và ${b} ${c[1]} như hình thành các đoạn có độ dài bằng nhau (độ dài là số tự nhiên, đơn vị ${c[1]}) sao cho không còn thừa. Độ dài lớn nhất của mỗi đoạn là bao nhiêu?`]),a:g+' '+c[1],n:g,fm:z=>z+' '+c[1],g:g0,_sp:sp,sim};
 return {q:`${t} cắt hai ${c[0]} dài ${a} ${c[1]} và ${b} ${c[1]} (hình bên) thành các đoạn bằng nhau dài nhất có thể, không thừa. Hỏi cắt được bao nhiêu đoạn như vậy?`,a:(x+y)+' đoạn',n:x+y,fm:z=>z+' đoạn',g:g0+`\n${c[0][0].toUpperCase()+c[0].slice(1)} thứ nhất: ${a} : ${g} = ${x} đoạn; thứ hai: ${b} : ${g} = ${y} đoạn.\nSố đoạn cắt được: ${x} + ${y} = ${x+y} (đoạn).`,_sp:sp,sim}}});

/* ===== 8) Bài 12 – Hai sự việc lặp lại, lần trùng tiếp theo (BCNN) ===== */
const LAP=[['Hai xe buýt cùng rời bến lúc 6 giờ sáng. Xe tuyến A cứ','phút lại rời bến một lần, xe tuyến B cứ','phút lại rời bến một lần.','Hỏi sau ít nhất bao nhiêu phút nữa hai xe lại cùng rời bến?','phút','Xe A|Xe B'],
 ['Hai đèn trang trí cùng sáng lúc bắt đầu. Đèn xanh cứ','giây lại sáng một lần, đèn đỏ cứ','giây lại sáng một lần.','Hỏi sau ít nhất bao nhiêu giây hai đèn lại cùng sáng?','giây','Đèn xanh|Đèn đỏ'],
 ['Hôm nay hai bạn cùng trực nhật. Bạn thứ nhất cứ','ngày trực nhật một lần, bạn thứ hai cứ','ngày trực nhật một lần.','Hỏi sau ít nhất bao nhiêu ngày hai bạn lại cùng trực nhật?','ngày','Bạn 1|Bạn 2'],
 ['Hai tàu cùng cập cảng hôm nay. Tàu thứ nhất cứ','ngày cập cảng một lần, tàu thứ hai cứ','ngày cập cảng một lần.','Hỏi sau ít nhất bao nhiêu ngày hai tàu lại cùng cập cảng?','ngày','Tàu 1|Tàu 2']];
them(12,{id:'th6_bcnn_lich',ten:'Bội chung nhỏ nhất: hai sự việc lặp lại (có hình)',muc:2,gen(){const c=P(LAP),a=R(2,15);let b=R(2,15);if(a===b||b%a===0||a%b===0)return null;const L=lcm(a,b);if(L>120||L===a*b&&R(0,2)===0)return null;
 const sp=`@img:th6_lich:${a}:${b}:${c[5]}:${c[4]}`,sim={id:'t6_boichung',v:{a,b}};const bs=(x)=>{const r=[];for(let i=1;i*x<=L;i++)r.push(i*x);return r.join('; ')};
 return {q:`${c[0]} ${a} ${c[1]} ${b} ${c[2]} ${c[3]} (Quan sát sơ đồ.)`,a:L+' '+c[4],n:L,fm:z=>z+' '+c[4],g:`Số ${c[4]} cần tìm là BCNN(${a}, ${b}).\nBội của ${a}: ${bs(a)}; …\nBội của ${b}: ${bs(b)}; …\nBội chung nhỏ nhất khác 0 là ${L}. Vậy sau ít nhất ${L} ${c[4]}.`,_sp:sp,sim}}});

/* ===== 9) Bài 13–14 – Nhiệt kế: đọc nhiệt độ, nhiệt độ tăng giảm ===== */
them(14,{id:'th6_nhietke',ten:'Nhiệt độ âm trên nhiệt kế, tăng giảm nhiệt độ (có hình)',muc:1,gen(){const k=R(0,3),dd=P(['Sa Pa','Mẫu Sơn','một thành phố ở Bắc Âu','một trạm nghiên cứu ở vùng cực','Hà Giang','một thị trấn vùng núi','Mát-xcơ-va','một làng ở Xi-bê-ri','đỉnh Phan-xi-păng','một thành phố ở Ca-na-đa']);
 if(k===0){const t=5*R(-5,8);if(t===0)return null;return {q:P([`Nhiệt kế trong hình đo nhiệt độ ngoài trời ở ${dd}. Nhiệt kế chỉ bao nhiêu độ C?`,`${P(TEN)} đọc nhiệt độ ở ${dd} trên nhiệt kế trong hình. Nhiệt độ lúc đó là bao nhiêu độ C?`,`Quan sát nhiệt kế đo nhiệt độ một buổi ${P(['sáng','trưa','chiều','tối'])} ở ${dd}. Nhiệt kế chỉ bao nhiêu độ C?`]),a:so(t)+' °C',n:t,fm:x=>so(x)+' °C',g:`Mặt chất lỏng trong nhiệt kế ngang vạch ${so(t)}.\n${t<0?'Vạch nằm dưới vạch 0 nên là nhiệt độ âm: ':''}Nhiệt kế chỉ ${so(t)} °C.`,_sp:`@img:s6_nhietke:${t}?`,sim:{id:'th6_nhietke',v:{t0:t,d:0}}}}
 const t0=R(-12,10),d=R(1,15)*(R(0,1)?1:-1),t1=t0+d;if(k<=2){const tg=d>0?'tăng':'giảm';
  return {q:P([`Nhiệt kế trong hình chỉ nhiệt độ buổi sáng ở ${dd}. Đến chiều nhiệt độ ${tg} ${Math.abs(d)} °C. Hỏi nhiệt độ buổi chiều là bao nhiêu?`,`Buổi tối ở ${dd} nhiệt độ như nhiệt kế trong hình. Đến nửa đêm, nhiệt độ ${tg} thêm ${Math.abs(d)} °C. Tính nhiệt độ lúc nửa đêm.`]),a:so(t1)+' °C',n:t1,fm:x=>so(x)+' °C',
   g:`Nhiệt kế chỉ ${so(t0)} °C.\n${tg==='tăng'?'Tăng':'Giảm'} ${Math.abs(d)} °C: ${ng(t0)} ${d>0?'+ '+d:'+ ('+d+')'} = ${so(t1)} (°C).`,_sp:`@img:s6_nhietke:${t0}!`,sim:{id:'th6_nhietke',v:{t0,d}}}}
 const a=R(-15,20),b=R(-20,10);if(a===b)return null;const h=Math.abs(a-b);let d2=P(['Hà Nội','Đà Lạt','Sa Pa','Mát-xcơ-va','Bắc Kinh','Tô-ky-ô','Xơ-un','Ô-xlô','Hen-xin-ki','Hạ Long']);if(d2===dd)return null;return {q:P([`Nhiệt kế a) đo nhiệt độ ở ${dd}, nhiệt kế b) đo nhiệt độ ở ${d2} vào cùng một thời điểm. Nhiệt độ hai nơi chênh lệch nhau bao nhiêu độ C?`,`Cùng một lúc, ${P(TEN)} đọc nhiệt độ ở ${dd} (nhiệt kế a) và ở ${d2} (nhiệt kế b) như hình. Hai nơi chênh lệch nhau bao nhiêu độ C?`]),a:h+' °C',n:h,fm:x=>x+' °C',g:`Nhiệt kế a) chỉ ${so(a)} °C, nhiệt kế b) chỉ ${so(b)} °C.\nChênh lệch: ${ng(Math.max(a,b))} − ${ng(Math.min(a,b))} = ${h} (°C).`,_sp:`@img:s6_nhietke:${a}!,${b}!`,sim:h<=30?{id:'th6_nhietke',v:{t0:Math.min(a,b),d:h}}:null}}});

/* ===== 10) Bài 14 – Độ cao so với mực nước biển ===== */
them(14,{id:'th6_docao',ten:'Độ cao âm, dương so với mực nước biển (có hình)',muc:2,gen(){const k=R(0,2),vat=P(['tàu ngầm','thiết bị lặn','robot thăm dò','tàu thăm dò đáy biển']);const h0=-5*R(4,30),d=5*R(2,24)*(R(0,1)?1:-1),h1=h0+d;if(Math.abs(h1)>200||h1===0)return null;
 const sau=Math.min(h0,h1)-40,dinh=5*R(30,80);const sp=`@img:s6_nhietke:docao:${dinh}:${sau}:diem=A@${h0}`;
 if(k<=1){const tg=d>0?'nổi lên':'lặn xuống';return {q:`Một ${vat} đang ở vị trí A, độ cao ${so(h0)} m so với mực nước biển (hình bên). Sau đó ${vat} ${tg} ${Math.abs(d)} m. Hỏi khi đó ${vat} ở độ cao bao nhiêu mét?`,a:so(h1)+' m',n:h1,fm:x=>so(x)+' m',
  g:`${tg==='nổi lên'?'Nổi lên':'Lặn xuống'} ${Math.abs(d)} m nghĩa là độ cao thay đổi ${d>0?'+'+d:d} m.\nĐộ cao mới: ${ng(h0)} + ${ng(d)} = ${so(h1)} (m).`,_sp:sp,sim:{id:'th6_docao',v:{h:h0,d}}}}
 const ch=dinh-h0;return {q:`Trong hình, đỉnh núi cao ${dinh} m so với mực nước biển, điểm A ở độ cao ${so(h0)} m. Đỉnh núi cao hơn điểm A bao nhiêu mét?`,a:so(ch)+' m',n:ch,fm:x=>so(x)+' m',g:`Chênh lệch độ cao: ${dinh} − ${ng(h0)} = ${dinh} + ${-h0} = ${so(ch)} (m).`,_sp:sp,sim:{id:'th6_docao',v:{h:h0,d:0}}}}});

/* ===== 11) Bài 14 – Cộng hai số nguyên trên trục số ===== */
them(14,{id:'th6_trucso_cong',ten:'Cộng, trừ số nguyên trên trục số (có hình)',muc:1,gen(){let a=R(-9,9),b=R(-9,9);if(!a||!b||(a>0&&b>0))return null;const c=a+b,lo=Math.min(0,a,c)-1,hi=Math.max(0,a,c)+1;if(hi-lo>20)return null;const k=R(0,2);
 const st=x=>(x>0?'+':'')+x;const sp=`@img:s6_tsbuoc:${lo}:${hi}:0:${st(a)},${st(b)}${k===1?':kq=?':''}`,sim={id:'t6_congtru',v:{a,b,p:0}},bt=`${ng(a)} + ${ng(b)}`;
 const gg=`Mũi tên thứ nhất đi từ gốc O ${a>0?'sang phải':'sang trái'} ${Math.abs(a)} đơn vị đến điểm ${so(a)}.\nMũi tên thứ hai đi tiếp ${b>0?'sang phải':'sang trái'} ${Math.abs(b)} đơn vị đến điểm ${so(c)}.\nVậy ${bt} = ${so(c)}.`;
 if(k===0){const o=uniq([bt,`${ng(a)} + ${ng(-b)}`,`${ng(-a)} + ${ng(b)}`,`${ng(b)} + ${ng(c)}`,`${ng(-a)} + ${ng(-b)}`]);const tn=P(TEN);return {q:P([`${tn} vẽ hình trên trục số. Hình vẽ mô phỏng phép tính nào?`,`Hai mũi tên liên tiếp ${tn} vẽ trên trục số trong hình minh hoạ phép cộng nào?`]),a:bt,opts:o,g:gg,_sp:sp,sim}}
 if(k===1)return {q:P([`Dựa vào trục số trong hình, tính ${bt}.`,`Quan sát hình và cho biết kết quả của phép tính ${bt}.`,`${P(TEN)} minh hoạ phép tính ${bt} trên trục số như hình. Kết quả là bao nhiêu?`]),a:so(c),n:c,g:gg,_sp:sp,sim};
 const bb=-b;return {q:P([`Phép trừ ${ng(a)} − ${ng(bb)} được viết thành phép cộng ${bt} và minh hoạ trên trục số như hình. Tính ${ng(a)} − ${ng(bb)}.`,`${P(TEN)} viết phép trừ ${ng(a)} − ${ng(bb)} thành phép cộng ${bt} rồi minh hoạ trên trục số như hình. Tính ${ng(a)} − ${ng(bb)}.`]),a:so(c),n:c,g:`Muốn trừ một số nguyên ta cộng với số đối của nó: ${ng(a)} − ${ng(bb)} = ${bt}.\n`+gg,_sp:`@img:s6_tsbuoc:${lo}:${hi}:0:${st(a)},${st(b)}:kq=?`,sim:{id:'t6_congtru',v:{a,b:bb,p:1}}}}});

/* ===== 12) Bài 16 – Bắn bia có điểm âm (nhân số nguyên) ===== */
const VB=[10,7,3,-1,-3];
them(16,{id:'th6_bia',ten:'Tính điểm bắn bia có điểm âm (có hình)',muc:2,gen(){const nm=ba(),N=nm.map(()=>VB.map(()=>R(0,3)));if(N.some(r=>r.reduce((p,c)=>p+c,0)<3||r.reduce((p,c)=>p+c,0)>8))return null;const T=N.map(r=>r.reduce((p,c,i)=>p+c*VB[i],0));
 const sp=`@img:th6_bia:${VB.join(',')}:`+nm.map((n,i)=>n+'='+N[i].join(',')).join(';'),k=R(0,2),i=R(0,2);
 const ct=j=>VB.map((v,t)=>`${ng(v)} · ${N[j][t]}`).join(' + ')+` = ${so(T[j])}`;
 if(k<=1)return {q:`Ba bạn ${nm.join(', ')} chơi bắn bia. Điểm của từng vòng và số lần trúng mỗi vòng được ghi trong hình. Tính tổng số điểm của ${nm[i]}.`,a:so(T[i])+' điểm',n:T[i],fm:x=>so(x)+' điểm',g:`Tổng điểm của ${nm[i]}:\n${ct(i)} (điểm).`,_sp:sp,sim:{id:'th6_bia',v:{n0:N[i][0],n1:N[i][1],n2:N[i][2],n3:N[i][3],n4:N[i][4]}}};
 const mx=Math.max(...T);if(T.filter(x=>x===mx).length>1)return null;const w=T.indexOf(mx);
 return {q:`Ba bạn ${nm.join(', ')} chơi bắn bia; điểm mỗi vòng và số lần trúng mỗi vòng cho trong hình. Bạn nào đạt điểm cao nhất?`,a:nm[w],opts:nm,g:nm.map((n,j)=>`${n}: ${ct(j)}`).join('\n')+`\nVậy ${nm[w]} đạt điểm cao nhất.`,_sp:sp,sim:{id:'th6_bia',v:{n0:N[w][0],n1:N[w][1],n2:N[w][2],n3:N[w][3],n4:N[w][4]}}}}});

/* ===== 13) Bài 23 – Phân số biểu thị phần tô màu ===== */
them(23,{id:'th6_ps_hinh',ten:'Phân số biểu thị phần tô màu (có hình)',muc:1,gen(){const k=R(0,2);
 if(k<=1){const [r,c]=P([[1,2],[1,3],[1,4],[2,2],[1,5],[2,3],[1,6],[2,4],[1,8],[3,3],[2,5],[3,4],[2,6]]),n=r*c,t=R(1,n-1),hinh=P(['hcn','tron']);if(hinh==='tron'&&n>12)return null;
  const sp=hinh==='tron'?`@img:s6_hinhps:tron:${n}=${t}:nhan=?`:`@img:s6_hinhps:hcn:${r}x${c}=${t}:nhan=?`;const kt=k===0?t:n-t;if(kt===0)return null;
  const o=uniq([`${kt}/${n}`,`${n-kt}/${n}`,kt!==n-kt?`${kt}/${n-kt}`:`${kt}/${n+1}`,`${n}/${kt}`].filter(x=>!/\/0$/.test(x)));
  const tn=P(TEN),vat=hinh==='tron'?P(['chiếc bánh tròn','tấm bìa hình tròn','chiếc bánh pizza']):P(['tấm bìa hình chữ nhật','thanh sô-cô-la','mảnh vườn hình chữ nhật','tờ giấy']);
  return {q:`${tn} chia một ${vat} thành ${n} phần bằng nhau và tô màu ${tn.length%2?'một số phần':'vài phần'} như hình. `+(k===0?P(['Phân số nào biểu thị phần đã tô màu?','Viết phân số biểu thị phần tô màu.']):P(['Phân số nào biểu thị phần KHÔNG tô màu?','Viết phân số biểu thị phần chưa tô màu.'])),a:`${kt}/${n}`,opts:o,
   g:`Hình được chia thành ${n} phần bằng nhau.\n${k===0?'Đã tô':'Không tô'} ${kt} phần.\nPhân số cần tìm: ${kt}/${n}.`,_sp:sp,sim:{id:'t6_phanso',v:{a:kt,b:n}}}}
 const b=P([2,3,4]),a=R(1,b-1),m=P([2,3]),B=b*m;const sp=`@img:s6_hinhps:hcn:1x${b}=${a},1x${B}=0:nhan=0`;
 return {q:`${P(TEN)} tô màu hình a) để biểu diễn phân số ${a}/${b}. Hình b) có cùng kích thước, được chia thành ${B} phần bằng nhau. Cần tô màu bao nhiêu phần của hình b) để phần tô màu bằng phần tô màu của hình a)?`,a:String(a*m)+' phần',n:a*m,fm:x=>x+' phần',
  g:`Hình a) tô ${a}/${b} hình.\nCần ${a}/${b} = ?/${B}; vì ${B} = ${b} · ${m} nên tử số là ${a} · ${m} = ${a*m}.\nVậy tô ${a*m} phần.`,_sp:sp,sim:{id:'t6_psbang',v:{a,b,k:m}}}}});

/* ===== 14) Bài 24 – Hỗn số từ hình tròn ===== */
them(24,{id:'th6_honso_hinh',ten:'Phân số lớn hơn 1 và hỗn số trên hình (có hình)',muc:2,gen(){const b=R(2,8),q=R(1,3),r=R(1,b-1),a=q*b+r,k=R(0,1);
 const sp=`@img:s6_hinhps:tron:`+Array(q).fill(b+'='+b).concat([b+'='+r]).join(',')+':nhan=0',sim={id:'th6_honso',v:{a,b}};
 if(k===0){const o=psOpts(`${a}/${b}`,[`${r}/${b}`,`${a}/${b*(q+1)}`,`${q+r}/${b}`,`${a+1}/${b}`,`${a}/${b+1}`]);if(!o)return null;
  const vb=P(['chiếc bánh tròn','chiếc bánh pizza','chiếc bánh gato','tấm bìa hình tròn']);return {q:`${P(TEN)} có một số ${vb} như nhau, mỗi ${vb.replace(/^(chiếc|tấm) /,'')} được chia thành ${b} phần bằng nhau; phần tô màu trong hình là phần còn lại. Coi mỗi ${vb.replace(/^(chiếc|tấm) /,'')} là 1 đơn vị, phân số nào biểu thị phần còn lại?`,a:`${a}/${b}`,opts:o,g:`Mỗi hình tròn chia ${b} phần bằng nhau, mỗi phần là 1/${b}.\nSố phần tô màu: ${q} · ${b} + ${r} = ${a}.\nPhân số biểu thị phần tô màu: ${a}/${b}.`,_sp:sp,sim}}
 const o=uniq([`${q} ${r}/${b}`,`${q+1} ${r}/${b}`,`${r} ${q}/${b}`,`${q} ${b-r}/${b}`].filter(x=>!/ 0\//.test(x)));
 return {q:P([`Mỗi hình tròn trong hình biểu diễn 1 đơn vị và được chia thành ${b} phần bằng nhau. ${P(TEN)} cần viết hỗn số biểu thị phần tô màu. Hỗn số đó là gì?`,`${P(TEN)} chia mỗi hình tròn (1 đơn vị) thành ${b} phần bằng nhau rồi tô màu như hình. Viết hỗn số biểu thị phần tô màu.`,`Mỗi chiếc bánh tròn là 1 đơn vị, được cắt thành ${b} phần bằng nhau. Phần tô màu là số bánh ${P(TEN)} đã làm. Viết hỗn số biểu thị phần tô màu.`]),a:`${q} ${r}/${b}`,opts:o,g:`Có ${q} hình tròn tô kín (phần nguyên là ${q}) và ${r}/${b} hình tròn.\nPhần tô màu là ${a}/${b} = ${q} ${r}/${b} (vì ${a} : ${b} = ${q} dư ${r}).`,_sp:sp,sim}}});

/* ===== 15) Bài 25 – Cộng, trừ phân số với băng giấy ===== */
const CP=[['Một vòi nước, giờ thứ nhất chảy được','bể, giờ thứ hai chảy được','bể. Hỏi trong hai giờ vòi chảy được bao nhiêu phần bể?','cong','phần bể'],
 ['Một người đi bộ, buổi sáng đi được','quãng đường, buổi chiều đi được','quãng đường. Cả ngày đã đi được bao nhiêu phần quãng đường?','cong','phần quãng đường'],
 ['Lớp 6A trồng cây: ngày đầu trồng được','số cây, ngày thứ hai trồng được','số cây. Cả hai ngày lớp trồng được bao nhiêu phần số cây?','cong','phần số cây'],
 ['Mai đã đọc','cuốn sách, Lan đã đọc','cuốn sách đó. Mai đọc nhiều hơn Lan bao nhiêu phần cuốn sách?','tru','phần cuốn sách'],
 ['Một tấm vải dài 1 đơn vị. Người ta cắt đi','tấm vải để may áo, rồi cắt tiếp','tấm vải để may túi. Hỏi phần may áo nhiều hơn phần may túi bao nhiêu phần tấm vải?','tru','phần tấm vải']];
them(25,{id:'th6_congps_bang',ten:'Cộng, trừ phân số bằng băng giấy (có hình)',muc:2,gen(){const c=P(CP),b=R(2,8),d=R(2,8);if(b===d&&R(0,2)||lcm(b,d)>24)return null;const a=R(1,b-1),cc=R(1,d-1);if(gcd(a,b)>1||gcd(cc,d)>1)return null;const M=lcm(b,d),x=a*M/b,y=cc*M/d;
 if(c[3]==='cong'&&x+y>M)return null;if(c[3]==='tru'&&x<=y)return null;const t=c[3]==='cong'?x+y:x-y,A=fr(t,M);
 const o=psOpts(A,[fr(a+cc,b+d),c[3]==='cong'?fr(Math.abs(x-y),M):fr(x+y,M),fr(t+1,M),fr(Math.max(1,t-1),M),fr(a*cc,b*d)]);if(!o)return null;
 const [n1,n2]=hai();return {q:`${c[0].replace('Mai',n1).replace('Một người đi bộ',n1+' đi bộ').replace('Lớp 6A','Lớp 6'+P(['A','B','C','D','E']))} ${a}/${b} ${c[1].replace('Lan',n2)} ${cc}/${d} ${c[2].replace('Mai',n1).replace('Lan',n2)} (Quan sát băng giấy trong hình.)`,a:A,opts:o,g:`Mẫu chung: BCNN(${b}, ${d}) = ${M}.\n${a}/${b} = ${x}/${M}; ${cc}/${d} = ${y}/${M}.\n${a}/${b} ${c[3]==='cong'?'+':'−'} ${cc}/${d} = ${x}/${M} ${c[3]==='cong'?'+':'−'} ${y}/${M} = ${frd(t,M)} (${c[4]}).`,_sp:`@img:th6_bangps:${a}/${b}:${cc}/${d}:${c[3]}`,sim:{id:'th6_congps',v:{a,b,c:cc,d,p:c[3]==='cong'?0:1}}}}});

/* ===== 16) Bài 27 – Hai bài toán về phân số (sơ đồ đoạn thẳng) ===== */
const PS2=[['Quãng đường từ nhà đến','km','km'],['Số tiền mua sách là','nghìn đồng','nghìn đồng'],['Cuốn truyện có','trang','trang'],['Khối 6 có','học sinh','học sinh'],['Thùng có','lít nước','lít']];
them(27,{id:'th6_ps_cuaso',ten:'Hai bài toán về phân số (sơ đồ đoạn thẳng)',muc:2,gen(){const n=R(2,8),m=R(1,n-1),k=R(0,1),u=P(PS2),t=P(TEN);if(gcd(m,n)>1)return null;
 if(k===0){const T=n*R(2,Math.floor(900/n));const v=T*m/n;const ctx=P([`${t} đã đi được ${m}/${n} quãng đường dài ${so(T)} km. Hỏi ${t} đã đi được bao nhiêu ki-lô-mét?`,`Một cuốn truyện có ${so(T)} trang. ${t} đã đọc ${m}/${n} số trang. Hỏi ${t} đã đọc bao nhiêu trang?`,`Khối 6 có ${so(T)} học sinh, trong đó ${m}/${n} số học sinh thích bóng đá. Hỏi có bao nhiêu học sinh thích bóng đá?`,`Một thùng chứa ${so(T)} lít nước. Người ta đã dùng ${m}/${n} lượng nước. Hỏi đã dùng bao nhiêu lít nước?`]);
  const dv=/km/.test(ctx)?'km':/trang/.test(ctx)?'trang':/học sinh/.test(ctx)?'học sinh':'lít';
  return {q:ctx+' (Sơ đồ trong hình.)',a:so(v)+' '+dv,n:v,fm:x=>so(x)+' '+dv,g:`Cần tìm ${m}/${n} của ${so(T)}.\n${so(T)} · ${m}/${n} = ${so(T)} : ${n} · ${m} = ${so(T/n)} · ${m} = ${so(v)} (${dv}).`,_sp:`@img:th6_doanps:${so(T)} ${dv}:${n}:${m}:?`,sim:{id:'th6_psdoan',v:{T,m,n,kieu:0}}}}
 const X=n*R(2,Math.floor(900/n)),T=X*m/n;const ctx=P([`${t} đã tiết kiệm được ${so(T)} nghìn đồng, bằng ${m}/${n} số tiền cần để mua một chiếc xe đạp. Chiếc xe đạp giá bao nhiêu nghìn đồng?`,`${t} đã đọc ${so(T)} trang, bằng ${m}/${n} số trang của cuốn sách. Cuốn sách có bao nhiêu trang?`,`Một đoàn tàu đã đi được ${so(T)} km, bằng ${m}/${n} quãng đường. Quãng đường dài bao nhiêu ki-lô-mét?`,`Có ${so(T)} học sinh tham gia câu lạc bộ, bằng ${m}/${n} số học sinh của khối 6. Khối 6 có bao nhiêu học sinh?`]);
 const dv=/nghìn đồng/.test(ctx)?'nghìn đồng':/trang/.test(ctx)?'trang':/km/.test(ctx)?'km':'học sinh';
 return {q:ctx+' (Sơ đồ trong hình.)',a:so(X)+' '+dv,n:X,fm:x=>so(x)+' '+dv,g:`${m}/${n} của số cần tìm bằng ${so(T)}.\nSố cần tìm: ${so(T)} : ${m}/${n} = ${so(T)} · ${n}/${m} = ${so(X)} (${dv}).`,_sp:`@img:th6_doanps:?:${n}:${m}:${so(T)} ${dv}`,sim:{id:'th6_psdoan',v:{T,m,n,kieu:1}}}}});

/* ===== 17) Bài 31 – Biểu đồ hình quạt: tìm giá trị phần trăm ===== */
const QUAT=[['Môn thể thao yêu thích của học sinh khối 6',['Bóng đá','Cầu lông','Bơi','Cờ vua','Đá cầu'],'học sinh'],['Phương tiện đến trường của học sinh',['Xe đạp','Đi bộ','Xe buýt','Bố mẹ đưa'],'học sinh'],['Loại quả bán được của một cửa hàng',['Cam','Táo','Xoài','Nho'],'kg'],['Chi tiêu một tháng của gia đình',['Ăn uống','Học tập','Đi lại','Tiết kiệm'],'nghìn đồng']];
them(31,{id:'th6_phantram_quat',ten:'Tỉ số phần trăm trên biểu đồ hình quạt (có hình)',muc:2,gen(){const c=P(QUAT),k=R(3,4),ten=TRON(c[1]).slice(0,k);let p=[];let con=100;for(let i=0;i<k-1;i++){const x=5*R(2,Math.min(10,con/5-2*(k-1-i)));p.push(x);con-=x}p.push(con);if(con<10||p.some(x=>x<10)||new Set(p).size<k)return null;
 const N=(c[2]==='nghìn đồng'?500:20)*R(c[2]==='nghìn đồng'?4:3,c[2]==='nghìn đồng'?24:40);if(N>(c[2]==='nghìn đồng'?12000:2000))return null;const i=R(0,k-1),j=(i+1)%k,kk=R(0,1);const sp='@img:s6_quat:'+ten.map((t,l)=>t+'='+p[l]).join(',')+':pt';
 const v=N*p[i]/100;if(kk===0)return {q:`${c[0]} được cho trong biểu đồ hình quạt. Biết tổng số là ${so(N)} ${c[2]}. Hỏi mục "${ten[i]}" ứng với bao nhiêu ${c[2]}?`,a:so(v)+' '+c[2],n:v,fm:x=>so(x)+' '+c[2],g:`"${ten[i]}" chiếm ${p[i]}%.\n${p[i]}% của ${so(N)} là ${so(N)} · ${p[i]}/100 = ${so(v)} (${c[2]}).`,_sp:sp,sim:N<=2000&&N%10===0?{id:'th6_phantram',v:{p:p[i],T:N}}:null};
 if(p[i]===p[j])return null;const [x,y]=p[i]>p[j]?[i,j]:[j,i];const h=N*(p[x]-p[y])/100;
 return {q:`${c[0]} được cho trong biểu đồ hình quạt, tổng số là ${so(N)} ${c[2]}. Mục "${ten[x]}" nhiều hơn mục "${ten[y]}" bao nhiêu ${c[2]}?`,a:so(h)+' '+c[2],n:h,fm:z=>so(z)+' '+c[2],g:`"${ten[x]}" chiếm ${p[x]}%, "${ten[y]}" chiếm ${p[y]}%; chênh lệch ${p[x]} − ${p[y]} = ${p[x]-p[y]} (%).\n${p[x]-p[y]}% của ${so(N)} là ${so(N)} · ${p[x]-p[y]}/100 = ${so(h)} (${c[2]}).`,_sp:sp,sim:N<=2000&&N%10===0?{id:'th6_phantram',v:{p:p[x]-p[y],T:N}}:null}}});

/* ===== 18) Bài 30 – Làm tròn số thập phân theo sơ đồ quy tắc ===== */
const HANG=[['phanmuoi','hàng phần mười',1,-1],['phantram','hàng phần trăm',2,-2],['donvi','hàng đơn vị',0,0],['chuc','hàng chục',null,1]];
them(30,{id:'th6_lamtron_sd',ten:'Làm tròn số thập phân (có sơ đồ quy tắc)',muc:1,gen(){const h=P(HANG),nho=R(0,2)===0,x=(nho?R(1,19999):R(10000,9999999))/1000;if(h[0]==='chuc'&&x<10)return null;
 const e=h[3],f=Math.pow(10,e),r=Math.round((x+1e-9)/f)*f;const dp=Math.max(0,-e),A=sd(r,dp),xs=sd(x,3);
 const sim=x<=20&&h[2]!=null?{id:'t6_lamtron',v:{x,h:h[2]}}:null;
 const so_sau=(()=>{const n=Math.round(x*1000);const p=3+e-1;return Math.floor(n/Math.pow(10,p))%10})();
 return {q:P([`Làm tròn số ${xs} đến ${h[1]}.`,`Quan sát sơ đồ quy tắc làm tròn trong hình. Làm tròn số ${xs} đến ${h[1]} ta được số nào?`]),a:A,n:+r.toFixed(dp),fm:z=>sd(z,dp),
  g:`Chữ số ngay sau ${h[1]} là ${so_sau}${so_sau>=5?' ≥ 5 nên tăng chữ số hàng làm tròn thêm 1':' < 5 nên giữ nguyên chữ số hàng làm tròn'}; ${dp>0?'bỏ các chữ số phía sau':'bỏ phần thập phân'+(e>0?', thay chữ số hàng đơn vị bởi 0':'')}.\nKết quả: ${A}.`,_sp:`@img:s6_lamtron:${xs.replace(/\s/g,'')}:${h[0]}:an`,sim}}});

/* ===== 19) Bài 20 – Diện tích mảnh vườn có lối đi ===== */
them(20,{id:'th6_vuon',ten:'Diện tích mảnh vườn có lối đi (có hình)',muc:2,gen(){const kieu=R(0,1),w=R(1,3),d=R(10,40),r=R(Math.max(6,Math.ceil(d/3)),Math.min(30,d-2));if(kieu===0&&r<=2*w+2)return null;if(kieu===1&&r<=2*w)return null;const k=R(0,1);
 const tr=kieu===0?(d-2*w)*(r-2*w):(d-w)*(r-w),loi=d*r-tr,sp=`@img:s6_vuon:${d}:${r}:${kieu?'chuthap':'vien'}:${w}:dv=m`,sim={id:'th6_vuon',v:{a:d,b:r,w,kieu}};
 const mt=kieu?`hai lối đi rộng ${w} m cắt nhau hình chữ thập (song song với các cạnh)`:`lối đi rộng ${w} m chạy sát bốn cạnh bên trong vườn`;
 const g0=kieu?`Ghép bốn phần trồng cây lại được hình chữ nhật dài ${d} − ${w} = ${d-w} (m), rộng ${r} − ${w} = ${r-w} (m).\nDiện tích trồng cây: ${d-w} · ${r-w} = ${tr} (m²).`:`Phần trồng cây là hình chữ nhật dài ${d} − 2 · ${w} = ${d-2*w} (m), rộng ${r} − 2 · ${w} = ${r-2*w} (m).\nDiện tích trồng cây: ${d-2*w} · ${r-2*w} = ${tr} (m²).`;
 if(k===0)return {q:`Một mảnh vườn hình chữ nhật dài ${d} m, rộng ${r} m có ${mt} như hình. Phần còn lại dùng để trồng cây. Tính diện tích phần trồng cây.`,a:so(tr)+' m²',n:tr,fm:x=>so(x)+' m²',g:g0,_sp:sp,sim};
 return {q:`Một mảnh vườn hình chữ nhật dài ${d} m, rộng ${r} m có ${mt} như hình. Tính diện tích phần lối đi.`,a:so(loi)+' m²',n:loi,fm:x=>so(x)+' m²',g:`Diện tích cả vườn: ${d} · ${r} = ${d*r} (m²).\n`+g0+`\nDiện tích lối đi: ${d*r} − ${tr} = ${loi} (m²).`,_sp:sp,sim}}});

/* ===== 20) Bài 36 – Đếm góc tạo bởi các tia chung gốc ===== */
const TG6=['x','y','z','t','m','n','p','q'];
them(36,{id:'th6_dem_goc',ten:'Đếm số góc tạo bởi các tia chung gốc (có hình)',muc:2,gen(){const n=R(3,8),k=R(0,2);const sp=`@img:th6_tiagoc:${n}`,sim={id:'th6_tiagoc',v:{n}},C=n*(n-1)/2;
 const ds=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ds.push(TG6[i]+'O'+TG6[j]);
 const t=P(TEN);if(k<=1)return {q:P([`${t} vẽ ${n} tia chung gốc O như hình (không có hai tia nào đối nhau). Có bao nhiêu góc được tạo thành?`,`Trong hình ${t} vẽ có ${n} tia chung gốc O. Có bao nhiêu góc (khác góc bẹt) được tạo thành?`,`Hình ${t} vẽ gồm ${n} tia chung gốc O: ${TG6.slice(0,n).map(x=>'O'+x).join(', ')}. Đếm số góc có đỉnh O trong hình.`]),a:C+' góc',n:C,fm:x=>x+' góc',g:`Mỗi góc tạo bởi hai tia chung gốc O.\nMỗi tia tạo với ${n-1} tia còn lại ${n-1} góc; ${n} tia tạo ${n} · ${n-1} = ${n*(n-1)} góc nhưng mỗi góc được đếm hai lần.\nSố góc: ${n*(n-1)} : 2 = ${C}.`+(n<=4?`\nCác góc: ${ds.join(', ')}.`:''),_sp:sp,sim};
 const tt=TG6[R(0,n-1)];return {q:`${t} vẽ ${n} tia chung gốc O như hình. Có bao nhiêu góc có một cạnh là tia O${tt}?`,a:(n-1)+' góc',n:n-1,fm:x=>x+' góc',g:`Tia O${tt} cùng với mỗi tia trong ${n-1} tia còn lại tạo thành một góc.\nVậy có ${n-1} góc có cạnh O${tt}.`,_sp:sp,sim}}});

/* ===== 21) Bài 37 – Đọc số đo góc trên thước đo góc ===== */
them(37,{id:'th6_thuocdo_goc',ten:'Đọc số đo góc trên thước đo góc (có hình)',muc:1,gen(){const g=5*R(2,35),ben=R(0,1)?'phai':'trai',k=R(0,1),ten=P(['xOy','mOn','aOb','xOz','tOy','uOv','pOq','yOz']);if(k===1&&g===90&&R(0,1))return null;
 const sp=`@img:s6_thuocdo:goc:${g}:${ben}:ten=${ten}:anso`,sim={id:'t6_dogoc',v:{g}},nh=ten[0],nh2=ten[2];
 const g0=`Tâm thước trùng đỉnh O, tia gốc nằm theo vạch 0° ${ben==='phai'?'bên phải (đọc vòng số bắt đầu từ 0 ở bên phải)':'bên trái (đọc vòng số bắt đầu từ 0 ở bên trái)'}.\nTia còn lại đi qua vạch ${g}°. Vậy góc ${ten} = ${g}°.`;
 const t=P(TEN);if(k===0)return {q:P([`${t} đặt thước đo góc như hình để đo góc ${ten}. Góc ${ten} có số đo bằng bao nhiêu độ?`,`Đọc số đo của góc ${ten} mà ${t} đo trên thước đo góc trong hình.`,`Quan sát hình ${t} đo góc ${ten}. Số đo của góc ${ten} là bao nhiêu?`]),a:g+'°',n:g,fm:x=>x+'°',opts:uniq([g+'°',(180-g)+'°',(g+10)+'°',Math.abs(g-10)+'°']).filter(x=>x!=='0°'),g:g0,_sp:sp,sim};
 const L=g<90?'góc nhọn':g===90?'góc vuông':'góc tù';return {q:`${t} dùng thước đo góc như hình để đo góc ${ten}. Góc ${ten} là góc nhọn, góc vuông hay góc tù?`,a:L,opts:['góc nhọn','góc vuông','góc tù','góc bẹt'],g:g0+`\n${g<90?g+'° < 90° nên là góc nhọn.':g===90?'Góc bằng 90° là góc vuông.':'90° < '+g+'° < 180° nên là góc tù.'}`,_sp:sp,sim}}});

/* ===== 22) Bài 43 – Xác suất thực nghiệm từ bảng kết quả ===== */
them(43,{id:'th6_xs_bang',ten:'Xác suất thực nghiệm từ bảng kết quả (có hình)',muc:2,gen(){const k=R(0,2),t=P(TEN);
 if(k===0){const N=10*R(2,8),a=R(Math.ceil(N*0.25),Math.floor(N*0.75)),b=N-a,hoi=R(0,1);if(a>40||b>40)return null;const x=hoi?b:a,mt=hoi?'sấp':'ngửa';
  const o=psOpts(fr(x,N),[fr(N-x,N),fr(x,100),fr(1,2),fr(x,N-x),fr(x+1,N)]);if(!o)return null;
  return {q:`${t} tung một đồng xu ${N} lần và ghi kết quả bằng bảng kiểm đếm như hình. Tính xác suất thực nghiệm của sự kiện "đồng xu xuất hiện mặt ${mt}".`,a:fr(x,N),opts:o,g:`Đếm vạch: mặt ngửa ${a} lần, mặt sấp ${b} lần (tổng ${N} lần).\nXác suất thực nghiệm: ${x}/${N}${gcd(x,N)>1?' = '+fr(x,N):''}.`,_sp:`@img:s6_gachdem:gach:Ngửa=${a},Sấp=${b}:cot=Mặt|Số lần`,sim:{id:'th6_gieo',v:{loai:0,n:N}}}}
 const N=10*R(3,10);let c=[1,1,1,1,1,1];for(let i=6;i<N;i++)c[R(0,5)]++;const sp=`@img:s6_bang:Số chấm|1|2|3|4|5|6;Số lần|${c.join('|')}`;
 if(k===1){const m=R(1,6),x=c[m-1];const o=psOpts(fr(x,N),[fr(1,6),fr(x,6),fr(N-x,N),fr(x+1,N),fr(m,N)]);if(!o)return null;
  return {q:`${t} gieo một con xúc xắc ${N} lần, kết quả ghi trong bảng ở hình. Tính xác suất thực nghiệm của sự kiện "gieo được mặt ${m} chấm".`,a:fr(x,N),opts:o,g:`Mặt ${m} chấm xuất hiện ${x} lần trong ${N} lần gieo.\nXác suất thực nghiệm: ${x}/${N}${gcd(x,N)>1?' = '+fr(x,N):''}.`,_sp:sp,sim:{id:'th6_gieo',v:{loai:1,n:N}}}}
 const ch=R(0,1),x=ch?c[1]+c[3]+c[5]:c[0]+c[2]+c[4];const o=psOpts(fr(x,N),[fr(1,2),fr(N-x,N),fr(x,6),fr(x+1,N),fr(3,N)]);if(!o)return null;
 return {q:`${t} gieo một con xúc xắc ${N} lần, kết quả ghi trong bảng ở hình. Tính xác suất thực nghiệm của sự kiện "số chấm xuất hiện là số ${ch?'chẵn':'lẻ'}".`,a:fr(x,N),opts:o,g:`Số lần xuất hiện mặt ${ch?'2, 4, 6':'1, 3, 5'} chấm: ${ch?c[1]+' + '+c[3]+' + '+c[5]:c[0]+' + '+c[2]+' + '+c[4]} = ${x}.\nXác suất thực nghiệm: ${x}/${N}${gcd(x,N)>1?' = '+fr(x,N):''}.`,_sp:sp,sim:{id:'th6_gieo',v:{loai:1,n:N}}}}});

/* ===== 23) Bài 10 – Đếm số nguyên tố trong bảng số ===== */
const laNT=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
them(10,{id:'th6_snt_bang',ten:'Số nguyên tố trong bảng số (có hình)',muc:2,gen(){const s=R(1,80),e=s+19,k=R(0,2),nt=[];for(let i=s;i<=e;i++)if(laNT(i))nt.push(i);const sim={id:'t6_sang',v:{n:Math.min(360,Math.max(e,20))}};
 if(k===2){const hs=20-nt.length-(s===1?1:0);return {q:P([`Bảng trong hình gồm các số tự nhiên từ ${s} đến ${e}. Trong bảng có bao nhiêu hợp số?`,`${P(TEN)} viết các số tự nhiên từ ${s} đến ${e} vào bảng như hình. Bảng có bao nhiêu hợp số?`]),a:String(hs),n:hs,g:`Các số nguyên tố trong bảng: ${nt.join('; ')||'không có'} (${nt.length} số).`+(s===1?`\nSố 1 không là số nguyên tố, cũng không là hợp số.`:'')+`\nCác số còn lại đều là hợp số: 20 − ${nt.length}${s===1?' − 1':''} = ${hs} (số).`,_sp:`@img:th6_bangso:${s}:${e}`,sim}}
 if(k===0)return {q:P([`Bảng trong hình gồm các số tự nhiên từ ${s} đến ${e}. Trong bảng có bao nhiêu số nguyên tố?`,`${P(TEN)} viết các số tự nhiên từ ${s} đến ${e} vào bảng như hình. Trong bảng có bao nhiêu số nguyên tố?`]),a:String(nt.length),n:nt.length,g:`Loại các số có ước khác 1 và chính nó (chia hết cho 2, 3, 5, 7 mà khác các số đó).\nCác số nguyên tố trong bảng: ${nt.join('; ')||'không có'}.\nCó ${nt.length} số.`,_sp:`@img:th6_bangso:${s}:${e}`,sim};
 const to=TRON(Array.from({length:20},(_,i)=>s+i)).slice(0,4);const p=to.filter(laNT);if(p.length!==1)return null;
 return {q:`Trong bảng số ở hình, có bốn ô được tô màu vàng: ${to.slice().sort((a,b)=>a-b).join('; ')}. Số nào trong các ô đó là số nguyên tố?`,a:String(p[0]),opts:to.map(String),g:to.slice().sort((a,b)=>a-b).map(x=>laNT(x)?`${x} chỉ có hai ước là 1 và ${x} nên là số nguyên tố.`:(x<2?`${x} không là số nguyên tố (số nguyên tố phải lớn hơn 1).`:`${x} có ước ${(()=>{for(let i=2;i<x;i++)if(x%i===0)return i;return 1})()} (khác 1 và ${x}) nên không là số nguyên tố.`)).join('\n'),_sp:`@img:th6_bangso:${s}:${e}:to=${to.join(',')}`,sim}}});

/* ============ LUẬT GẮN HÌNH (HG) + MÔ PHỎNG (SG) CHO BỘ SINH LỚP 6 CÓ SẴN ============ */
if(typeof SG==='undefined'||typeof HG==='undefined')return;
const q_=it=>String(it&&it.q||'');
const N_=s=>+String(s).replace(/\s/g,'');
/* Bài 1 – tập hợp {x ∈ ℕ | a ≤ x ≤ b}: tia số đánh dấu a, b (học sinh tự đếm) */
HG['t6_taphop']=it=>{const m=q_(it).match(/\{x ∈ ℕ \| (\d+) ≤ x ≤ (\d+)\}/);if(!m)return '';const a=+m[1],b=+m[2],lo=Math.max(0,a-1),hi=b+1;return hi-lo<=20?`@img:s6_trucso:${lo}:${hi}:diem=a@${a},b@${b}${lo===0?':tia':''}`:''};
SG['t6_taphop']=it=>{const m=q_(it).match(/\{x ∈ ℕ \| (\d+) ≤ x ≤ (\d+)\}/);return m&&+m[2]<=15?{id:'t6_tiaso',v:{a:+m[1],b:+m[2]}}:null};
/* Bài 4 – cộng, trừ, tìm x: đặt tính ẩn kết quả; tìm x: sơ đồ thành phần */
HG['t6_congtrutn']=it=>{const q=q_(it);let m=q.match(/^Tính: ([\d ]+) \+ ([\d ]+)$/);if(m)return `@img:s6_dattinh:cong:${N_(m[1])}:${N_(m[2])}:an`;m=q.match(/^Tính: ([\d ]+) – ([\d ]+)$/);if(m)return `@img:s6_dattinh:tru:${N_(m[1])}:${N_(m[2])}:an`;
 m=q.match(/^Tìm x, biết: x \+ ([\d ]+) = ([\d ]+)$/);if(m)return `@img:s6_thanhphan:x|+|${N_(m[1])}|=|${N_(m[2])}:Số hạng||Số hạng||Tổng`;return ''};
/* Bài 5 – nhân, chia: đặt tính ẩn kết quả */
HG['t6_nhanchiatn']=it=>{const q=q_(it);let m=q.match(/^Tính: (\d+) × (\d+)$/);if(m)return `@img:s6_dattinh:nhan:${m[1]}:${m[2]}:an`;m=q.match(/^Tính: ([\d ]+) : (\d+)$/);if(m)return `@img:s6_dattinh:chia:${N_(m[1])}:${m[2]}:an`;
 m=q.match(/phép chia ([\d ]+) : (\d+) \(tìm thương/);if(m)return `@img:s6_dattinh:chia:${N_(m[1])}:${m[2]}:an`;return ''};
SG['t6_nhanchiatn']=it=>{const m=q_(it).match(/phép chia ([\d ]+) : (\d+) \(tìm thương/)||q_(it).match(/^Tính: ([\d ]+) : (\d+)$/);if(!m)return null;const a=N_(m[1]),b=+m[2];return a<=120&&b<=12?{id:'th6_chiadu',v:{a,b}}:null};
/* Bài 8 – chia hết: bảng bội số 1–100 */
SG['t6_chiahettc']=it=>{const m=q_(it).match(/^Số (\d+) có chia hết cho (\d+) không\?/);return m&&+m[2]>=2&&+m[2]<=9&&+m[1]<=100?{id:'t6_dauhieu',v:{d:+m[2],n:+m[1]}}:null};
/* Bài 13 – số nguyên: so sánh trên trục số */
HG['t6_songuyen']=it=>{const m=q_(it).match(/^Điền dấu >, <, = : (-?\d+) … (-?\d+)$/);if(!m)return '';const a=+m[1],b=+m[2];if(a===b)return '';const lo=Math.min(a,b,0)-1,hi=Math.max(a,b,0)+1;return hi-lo<=16?`@img:s6_trucso:${lo}:${hi}:diem=a@${a},b@${b}:truc`:''};
SG['t6_songuyen']=it=>{const q=q_(it);let m=q.match(/^Điền dấu >, <, = : (-?\d+) … (-?\d+)$/);if(m&&Math.abs(+m[1])<=10&&Math.abs(+m[2])<=10)return {id:'t6_songuyen',v:{a:+m[1],b:+m[2]}};m=q.match(/^Tìm số đối của (-?\d+)\./);if(m&&Math.abs(+m[1])<=10)return {id:'t6_songuyen',v:{a:+m[1],b:0}};return null};
/* Bài 23 – phân số bằng nhau */
SG['t6_mrps']=it=>{const m=q_(it).match(/^Tìm số nguyên x, biết (\d+)\/(\d+) = (\d+)\/x\./);if(!m)return null;const a=+m[1],b=+m[2],k=+m[3]/a;return a<=7&&b<=8&&Number.isInteger(k)&&k<=5?{id:'t6_psbang',v:{a,b,k}}:null};
/* Bài 6 – lũy thừa: bình phương → bức tường vuông, lập phương → khối lập phương */
HG['t6_luythua']=it=>{const m=q_(it).match(/^(\d)([²³]) = \?$/);if(!m)return '';const a=+m[1];return m[2]==='²'?`@img:th6_khoi:${Array(a).fill(a).join(',')}:1`:(a<=6?`@img:th6_khoi:${Array(a).fill(a).join(',')}:${a}`:'')};
SG['t6_luythua']=it=>{const q=q_(it);let m=q.match(/^(\d)([²³⁴]) = \?$/);if(m){const n={'²':2,'³':3,'⁴':4}[m[2]];return n<=3?{id:'th6_luythua',v:{a:+m[1],n}}:null}m=q.match(/^Viết gọn thành lũy thừa: (\d)((?: × \d)+)$/);if(m){const n=(m[2].match(/×/g)||[]).length+1;return n<=3?{id:'th6_luythua',v:{a:+m[1],n}}:null}return null};
/* Bài 10 – số nguyên tố: sàng Eratosthenes */
SG['t6_snt']=it=>/^Số nào là (số nguyên tố|hợp số)\?/.test(q_(it))?{id:'t6_sang',v:{n:50}}:null;
/* Bài 11, 12 – ƯCLN, BCNN */
const ucSim=(a,b)=>a<=60&&b<=60?{id:'t6_uocchung',v:{a,b}}:(a<=200&&b<=200?{id:'t6_venn',v:{a,b}}:null);
SG['t6_ucln']=it=>{const m=q_(it).match(/^ƯCLN\((\d+), (\d+)\)/);return m?ucSim(+m[1],+m[2]):null};
SG['t6_bcnn']=it=>{const m=q_(it).match(/^BCNN\((\d+), (\d+)\)/);return m&&+m[1]<=15&&+m[2]<=15?{id:'t6_boichung',v:{a:+m[1],b:+m[2]}}:null};
SG['t6_nc2']=it=>{const m=q_(it).match(/có (\d+) bút chì và (\d+) quyển vở/);return m?ucSim(+m[1],+m[2]):null};
/* Bài 14 – cộng, trừ số nguyên trên trục số */
HG['t6_congnguyen']=it=>{const m=q_(it).match(/^\(?(-?\d+)\)? ([+–]) \(?(-?\d+)\)? = \?$/);if(!m)return '';const a=+m[1],b=m[2]==='+'?+m[3]:-m[3],c=a+b;if(Math.abs(a)>20||Math.abs(b)>20)return '';const lo=Math.min(0,a,c)-1,hi=Math.max(0,a,c)+1;if(hi-lo>20)return '';const st=x=>(x>0?'+':'')+x;return `@img:s6_tsbuoc:${lo}:${hi}:0:${st(a)},${st(b)}:kq=?`};
SG['t6_congnguyen']=it=>{const m=q_(it).match(/^\(?(-?\d+)\)? ([+–]) \(?(-?\d+)\)? = \?$/);if(!m)return null;const a=+m[1],b=+m[3];return Math.abs(a)<=10&&Math.abs(b)<=10?{id:'t6_congtru',v:{a,b,p:m[2]==='+'?0:1}}:null};
/* Bài 24, 25, 26 – phân số */
SG['t6_sosanhps']=it=>{const m=q_(it).match(/(\d+)\/(\d+) … (\d+)\/(\d+)/);return m&&+m[1]<=9&&+m[2]<=10&&+m[3]<=9&&+m[4]<=10?{id:'t6_sosanhps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4]}}:null};
HG['t6_congps']=it=>{const m=q_(it).match(/^Tính: (\d+)\/(\d+) ([+–]) (\d+)\/(\d+)$/);if(!m)return '';const a=+m[1],b=+m[2],c=+m[4],d=+m[5];if(a>b||c>d||lcm(b,d)>48)return '';if(m[3]==='–'&&a*d<c*b)return '';if(m[3]==='+'&&a*d+c*b>b*d)return '';return `@img:th6_bangps:${a}/${b}:${c}/${d}:${m[3]==='+'?'cong':'tru'}`};
SG['t6_congps']=it=>{const m=q_(it).match(/^Tính: (\d+)\/(\d+) ([+–]) (\d+)\/(\d+)$/);return m&&[1,2,4,5].every(i=>+m[i]<=12&&+m[i]>=(i%3===2?1:0))?{id:'th6_congps',v:{a:+m[1],b:+m[2],c:+m[4],d:+m[5],p:m[3]==='+'?0:1}}:null};
SG['t6_nhanps']=it=>{const q=q_(it);let m=q.match(/^Tính: (\d+)\/(\d+) × (\d+)\/(\d+)$/);if(m&&+m[1]<=9&&+m[2]<=10&&+m[3]<=9&&+m[4]<=10)return {id:'t6_nhanps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4]}};
 m=q.match(/^Tính: (\d+)\/(\d+) : (\d+)\/(\d+)$/);if(m&&+m[1]<=12&&+m[2]<=6&&+m[3]<=6&&+m[4]<=6)return {id:'t6_chiaps',v:{a:+m[1],b:+m[2],c:+m[3],d:+m[4]}};return null};
SG['t6_ps_tuso']=it=>{const m=q_(it).match(/^Tìm (\d+)\/(\d+) của (\d+)\./);return m&&+m[3]>=1&&+m[3]<=1000&&+m[1]>=1&&+m[1]<=12&&+m[2]>=1&&+m[2]<=12?{id:'th6_psdoan',v:{T:+m[3],m:+m[1],n:+m[2],kieu:0}}:null};
/* Bài 29, 30 – số thập phân: đặt tính, làm tròn */
HG['t6_ctp']=it=>{const m=q_(it).match(/^Tính: ([\d,]+) ([+–]) ([\d,]+)$/);return m?`@img:s6_dattinh:${m[2]==='+'?'cong':'tru'}:${m[1]}:${m[3]}:an`:''};
HG['t6_nhantp']=it=>{const m=q_(it).match(/^Tính: ([\d,]+) ([×:]) (\d+)$/);return m?`@img:s6_dattinh:${m[2]==='×'?'nhan':'chia'}:${m[1]}:${m[3]}:an`:''};
HG['t6_lamtron']=it=>{const m=q_(it).match(/^Làm tròn số ([\d ,]+) đến hàng phần mười\./);return m?`@img:s6_lamtron:${m[1].replace(/\s/g,'')}:phanmuoi:an`:''};
/* Bài 31 – tỉ số phần trăm */
SG['t6_phantram']=it=>{const q=q_(it);let m=q.match(/^Tìm (\d+)% của (\d+)\./);if(m&&+m[2]<=2000&&+m[2]%10===0)return {id:'th6_phantram',v:{p:+m[1],T:+m[2]}};return null};
/* Bài 18–20 – chu vi, diện tích */
SG['t6_chuvi']=it=>{const m=q_(it).match(/hình vuông có cạnh (\d+) cm/);return m&&+m[1]<=9?{id:'t6_hcn',v:{a:+m[1],b:+m[1]}}:null};
SG['t6_hcn']=it=>{const q=q_(it);let m=q.match(/^Hình chữ nhật có chiều dài (\d+) cm, chiều rộng (\d+) cm/);if(m&&+m[1]<=15&&+m[2]<=9)return {id:'t6_hcn',v:{a:+m[1],b:+m[2]}};
 m=q.match(/^Hình bình hành có cạnh đáy (\d+) cm và chiều cao (\d+) cm/);if(m&&+m[1]<=9&&+m[2]<=9)return {id:'t6_hbh',v:{a:+m[1],h:+m[2],s:2}};
 m=q.match(/^Hình thoi có hai đường chéo (\d+) cm và (\d+) cm/);if(m&&+m[1]%2===0&&+m[2]%2===0&&+m[1]<=16&&+m[2]<=10)return {id:'t6_thoi',v:{m:+m[1],n:+m[2]}};return null};
/* Bài 34, 35 – đoạn thẳng, trung điểm */
SG['t6_doandai']=it=>{const m=q_(it).match(/AM = (\d+) cm, MB = (\d+) cm/);return m&&+m[1]+ +m[2]<=20?{id:'th6_doan',v:{ab:+m[1]+ +m[2],am:+m[1]}}:null};
SG['t6_trungdiem']=it=>{const q=q_(it);let m=q.match(/AB = (\d+) cm\. Tính AM/);if(m&&+m[1]<=20)return {id:'th6_doan',v:{ab:+m[1],am:+m[1]/2}};m=q.match(/AM = (\d+) cm\. Tính AB/);if(m&&2*m[1]<=20)return {id:'th6_doan',v:{ab:2*m[1],am:+m[1]}};return null};
/* Bài 37 – góc */
SG['t6_goc']=it=>{const m=q_(it).match(/^Góc có số đo (\d+)°/);return m?{id:'t6_dogoc',v:{g:+m[1]}}:null};
/* Bài 39 – biểu đồ tranh; Bài 43 – xác suất thực nghiệm */
SG['t6_bangtk']=it=>{const m=q_(it).match(/ứng với (\d+) học sinh\. Một hàng có (\d+) biểu tượng/);if(!m)return null;const k=+m[1],s=+m[2];return (k===5||k===10)&&k*s<=60?{id:'t6_bdtranh',v:{k,n0:k*s}}:null};
HG['t6_xacsuat']=it=>{const m=q_(it).match(/^Tung một đồng xu (\d+) lần thì có (\d+) lần xuất hiện mặt ngửa/);if(!m)return '';const n=+m[1],a=+m[2];return a<=40&&n-a<=40?`@img:s6_gachdem:gach:Ngửa=${a},Sấp=${n-a}:cot=Mặt|Số lần`:''};
SG['t6_xacsuat']=it=>{const m=q_(it).match(/^Tung một đồng xu (\d+) lần/);return m&&+m[1]>=10&&+m[1]<=200&&+m[1]%10===0?{id:'th6_gieo',v:{loai:0,n:+m[1]}}:null};
SG['t6_ketqua']=it=>/xúc xắc/.test(q_(it))?{id:'th6_gieo',v:{loai:1,n:10}}:null;
})();
;
